'use strict';
const assert = require('node:assert/strict');
const { test } = require('node:test');
const { load } = require('./helpers');

const { KL } = load({ lessons: true, exams: true });
const { get, items, validate, grade } = KL.mockExams;
const VI_DIACRITICS = /[ăâđêôơưàảãáạằẳẵắặầẩẫấậèẻẽéẹềểễếệìỉĩíịòỏõóọồổỗốộờởỡớợùủũúụừửữứựỳỷỹýỵ]/i;

function checkEnglish(value, path) {
  if (!value || typeof value !== 'object') return;
  for (const [key, child] of Object.entries(value)) {
    const field = `${path}.${key}`;
    if (key === 'en' && typeof child === 'string') {
      assert.doesNotMatch(child.normalize('NFC'), VI_DIACRITICS, field);
    } else {
      checkEnglish(child, field);
    }
  }
}

for (const [id, schoolGrade] of [['toan3-t1', 3], ['tnxh3-t1', 3], ['toan7-t1', 7], ['khtn7-t1', 7]]) {
  const exam = get(id);
  assert.ok(exam, `missing exam ${id}`);
  const questions = items(exam);
  const written = exam.written || [];
  const writtenPoints = schoolGrade === 3 ? 0 : 3;

  test(`${id}: validates and has the required questions and written points`, () => {
    assert.deepEqual(Array.from(validate(exam)), []);
    assert.equal(exam.grade, schoolGrade);
    const [min, max] = schoolGrade === 3 ? [15, 20] : [20, 25];
    assert.ok(questions.length >= min && questions.length <= max, `expected ${min}–${max} questions, got ${questions.length}`);
    if (schoolGrade === 3) {
      assert.equal(written.length, 0);
    } else {
      assert.ok(written.length >= 2 && written.length <= 3, `expected 2–3 written problems, got ${written.length}`);
    }
    assert.equal(written.reduce((sum, problem) => sum + problem.points, 0), writtenPoints);
  });

  test(`${id}: options and feedback are bilingual and choices are unique`, () => {
    checkEnglish(exam, id);
    for (const { key, lesson, question } of questions) {
      assert.equal(question?.type, 'mcq', key);
      assert.equal(question.options.filter((option) => option.correct === true).length, 1, `${key} must have exactly one correct option`);
      const seen = new Set();
      for (const [index, option] of question.options.entries()) {
        for (const field of ['text', 'feedback']) {
          for (const lang of ['vi', 'en']) {
            const value = option[field]?.[lang];
            assert.ok(typeof value === 'string' && value.trim(), `${key} option ${index + 1} needs ${field}.${lang}`);
          }
        }
        const label = option.text.vi.trim().normalize('NFC');
        assert.ok(!seen.has(label), `${key} repeats option ${label}`);
        seen.add(label);
      }
      if (lesson) checkEnglish(question, key);
    }
  });

  test(`${id}: correct options are uniquely longest in at most 40% of MCQs`, () => {
    // Match the eligibility and tie rules in option-balance.test.js.
    const eligible = questions.filter(({ question }) => question?.type === 'mcq' &&
      question.options.length >= 3 && question.options.filter((option) => option.correct).length === 1);
    const hits = eligible.filter(({ question }) => {
      const lengths = question.options.map((option) => option.text.vi.length);
      const max = Math.max(...lengths);
      const correct = question.options.findIndex((option) => option.correct);
      return lengths[correct] === max && lengths.filter((length) => length === max).length === 1;
    });
    assert.ok(hits.length <= 0.4 * eligible.length,
      `${hits.length}/${eligible.length} uniquely longest correct options (limit 40%): ${hits.map(({ key }) => key).join(', ')}`);
  });

  test(`${id}: grading all correct, unanswered, and full written marks`, () => {
    const picks = Object.fromEntries(questions.map(({ key, question }) =>
      [key, question.options.findIndex((option) => option.correct === true)]));
    const fullMarks = Object.fromEntries(written.map(({ id }) => [id, 'full']));
    assert.equal(grade(exam, picks).score10, 10 - writtenPoints);
    assert.equal(grade(exam, {}).score10, 0);
    assert.equal(grade(exam, picks, fullMarks).score10, 10);
  });
}

function questionById(examId) {
  const byKey = new Map(items(get(examId)).map(({ key, question }) => [key, question]));
  return (key) => {
    const question = byKey.get(key);
    assert.ok(question, `${examId} is missing ${key}`);
    return question;
  };
}

function correctText(question) {
  const option = question.options.find((option) => option.correct === true);
  assert.ok(option, `${question.id} has no correct option`);
  return option.text.vi;
}

function checkChoices(question, isAnswer) {
  const matches = question.options.filter((option) => isAnswer(option.text.vi));
  assert.equal(matches.length, 1,
    `${question.id} must have exactly one answer that satisfies the check, found ${JSON.stringify(matches.map((option) => option.text.vi))}`);
  assert.equal(correctText(question), matches[0].text.vi, `${question.id} marks the wrong answer`);
}

const fraction = (numerator, denominator = 1) => [numerator, denominator];

function equalFractions([a, b], [c, d]) {
  return b !== 0 && d !== 0 && a * d === b * c;
}

// Read Vietnamese numeric tokens as integer pairs, including grouped digits and decimal commas.
function fractions(text) {
  const tokens = text.match(/[+−-]?(?:\d{1,3}(?:[ .\u00a0\u202f]\d{3})+|\d+)(?:,\d+|\s*\/\s*[+−-]?\d+)?/g) || [];
  return tokens.map((token) => {
    const compact = token.replace(/[\s.]/g, '').replaceAll('−', '-');
    if (compact.includes('/')) return compact.split('/').map(Number);
    const places = compact.split(',')[1]?.length || 0;
    return fraction(Number(compact.replace(',', '')), 10 ** places);
  });
}

function checkNumbers(actual, expected, context) {
  assert.equal(actual.length, expected.length, `${context} has the wrong number of values`);
  return actual.every((value, i) => equalFractions(value, expected[i]));
}

function checkNumericChoices(question, ...expected) {
  checkChoices(question, (label) => checkNumbers(fractions(label), expected, `${question.id} option ${label}`));
}

function svgOf(question) {
  assert.equal(typeof question.figure?.svg, 'string', `${question.id} needs an SVG figure`);
  return question.figure.svg;
}

function attributes(source) {
  return Object.fromEntries(Array.from(source.matchAll(/([\w:-]+)\s*=\s*(["'])(.*?)\2/g),
    ([, name, , value]) => [name, value]));
}

function svgElements(svg, tag) {
  return Array.from(svg.matchAll(new RegExp(`<${tag}\\b([^>]*)>`, 'g')), ([, attrs]) => attributes(attrs));
}

function svgLabels(svg) {
  return Array.from(svg.matchAll(/<text\b([^>]*)>([^<]*)<\/text>/g), ([, attrs, label]) => ({
    ...attributes(attrs), label: label.trim()
  })).filter((text) => text.class !== 'en');
}

function rectCount(svg, width, height, style, value) {
  return svgElements(svg, 'rect').filter((rect) =>
    Number(rect.width) === width && Number(rect.height) === height && rect[style] === value).length;
}

const ROMAN_DIGITS = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 };
const ROMAN_TOKENS = [[1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'],
  [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']];

function readRoman(numeral) {
  const digits = Array.from(numeral, (digit) => ROMAN_DIGITS[digit]);
  return digits.reduce((sum, digit, i) => sum + (digit < digits[i + 1] ? -digit : digit), 0);
}

function writeRoman(number) {
  let result = '';
  for (const [value, token] of ROMAN_TOKENS) {
    result += token.repeat(Math.floor(number / value));
    number %= value;
  }
  return result;
}

const roundHalfUp = (value, place) => Math.floor((value + place / 2) / place) * place;
const sum = (values) => values.reduce((total, value) => total + value, 0);
const math3 = questionById('toan3-t1');
const math7 = questionById('toan7-t1');

test('toan3-t1: place value, comparison, rounding, and mass answers', () => {
  for (const [id, value] of Object.entries({
    't3-blocks': 2 * 1000 + 3 * 100 + 0 * 10 + 5,
    't3-write': 5 * 1000 + 6 * 10 + 3,
    't3-expand': 8000 + 400 + 9,
    't3-next': 9999 + 1,
    't3-biggest': Math.max(...math3('t3-biggest').options.map((option) => {
      const values = fractions(option.text.vi);
      assert.equal(values.length, 1, `t3-biggest option ${option.text.vi}`);
      return values[0][0] / values[0][1];
    })),
    't3-roman-read': readRoman('XIV'),
    't3-round-ten': roundHalfUp(1236, 10),
    't3-round-half': roundHalfUp(4350, 100),
    't3-round-farm': roundHalfUp(2847, 100),
    't3-scale': 1000 + 1000 + 500
  })) {
    checkNumericChoices(math3(id), fraction(value));
  }
  const sign = { '-1': '<', 0: '=', 1: '>' }[Math.sign(6890 - 6908)];
  checkChoices(math3('t3-compare'), (label) => label.trim() === sign);
  const sorted = [2506, 2065, 2650].sort((a, b) => a - b);
  checkNumericChoices(math3('t3-order'), ...sorted.map((value) => fraction(value)));
  checkChoices(math3('t3-roman-write'), (label) => label.trim() === writeRoman(19));
});

test('toan3-t1: the drawings show the right blocks, digit cards, notes, and weights', () => {
  const blocks = svgOf(math3('t3-blocks'));
  assert.equal(rectCount(blocks, 52, 52, 'fill', '#dbeafe'), 2, 't3-blocks thousand cubes');
  assert.equal(rectCount(blocks, 50, 50, 'fill', '#fde68a'), 3, 't3-blocks hundred flats');
  assert.equal(rectCount(blocks, 14, 14, 'fill', '#bbf7d0'), 5, 't3-blocks unit cubes');

  const digits = [0, 3, 7, 9];
  const cards = svgOf(math3('t3-digits'));
  assert.equal(rectCount(cards, 70, 96, 'stroke', '#7c3aed'), digits.length, 't3-digits card count');
  const drawnDigits = svgLabels(cards).filter(({ label }) => /^\d$/.test(label)).map(({ label }) => Number(label));
  assert.deepEqual(drawnDigits.sort((a, b) => a - b), digits, 't3-digits card labels');
  const greatest = Number(digits.slice().sort((a, b) => b - a).join(''));
  checkNumericChoices(math3('t3-digits'), fraction(greatest));

  const money = svgOf(math3('t3-money'));
  const notes = svgLabels(money).flatMap(({ label }) => fractions(label));
  assert.equal(notes.length, 3, 't3-money note labels');
  assert.equal(svgElements(money, 'rect').filter(({ width, height }) => width === '150' && height === '70').length,
    notes.length, 't3-money drawn notes');
  checkNumericChoices(math3('t3-money'), fraction(sum(notes.map(([n, d]) => n / d))));

  const weights = svgLabels(svgOf(math3('t3-scale'))).map(({ label }) => label);
  assert.deepEqual(weights.sort(), ['1 kg', '1 kg', '500 g'], 't3-scale drawn weights');
});

for (const [id, hours, minutes] of [['t3-roman-clock', 9, 0], ['t3-roman-half', 4, 30]]) {
  test(`${id}: the drawn hands and correct choice give ${hours}:${String(minutes).padStart(2, '0')}`, () => {
    const question = math3(id);
    const hands = svgElements(svgOf(question), 'line').filter((line) => Number(line.x1) === 200 && Number(line.y1) === 118);
    assert.equal(hands.length, 2, `${id} needs two hands from the centre`);
    for (const [width, expected] of [[9, 30 * hours + minutes / 2], [5, 6 * minutes]]) {
      const hand = hands.find((line) => Number(line['stroke-width']) === width);
      assert.ok(hand, `${id} is missing the hand with stroke width ${width}`);
      const dx = Number(hand.x2) - 200;
      const dy = Number(hand.y2) - 118;
      assert.ok(Math.hypot(dx, dy) > 0, `${id} hand must extend from the centre`);
      const angle = Math.atan2(dx, -dy) * 180 / Math.PI;
      const error = Math.abs((angle - expected + 540) % 360 - 180);
      assert.ok(error < 0.05, `${id} hand ${width} is at ${(angle + 360) % 360}°, expected ${expected}°`);
    }
    checkNumericChoices(question, ...(minutes ? [fraction(hours), fraction(minutes)] : [fraction(hours)]));
  });
}

test('toan7-t1: each proportion question has exactly one true choice', () => {
  for (const id of ['m7-is-prop', 'm7-from-product']) {
    checkChoices(math7(id), (label) => {
      const ratios = label.trim().split(/\s*(?:và|=)\s*/);
      assert.ok(ratios.length === 2 && ratios.every((ratio) => /^[−-]?\d+\s*\/\s*[−-]?\d+$/.test(ratio)),
        `${id} option ${label} needs two ratios`);
      return equalFractions(...ratios.map((ratio) => fractions(ratio)[0]));
    });
  }
});

test('toan7-t1: recompute proportional quantities with exact fractions', () => {
  const answers = {
    'm7-find-x': [fraction(4 * 9, 6)],
    'm7-solve-dec': [fraction(4 * 5, 10 * 2)],
    'm7-lemonade': [fraction(15 * 2, 5)],
    'm7-books': [4, 5, 6].map((part) => fraction(150 * part, 4 + 5 + 6)),
    'm7-ages': [fraction(6 * 5, 5 - 3)],
    'm7-k-direct': [fraction(10, 4)],
    'm7-table': [fraction(-6 * 5, 2)],
    'm7-oranges': [fraction(75000 * 5, 3)],
    'm7-cakes': [fraction(30 * 50000, 20000 + 30000 + 50000)],
    'm7-iron': [fraction(15 * 5, 2)],
    'm7-k-inverse': [fraction(3 * 8)],
    'm7-inverse-y': [fraction(4 * 15, 6)],
    'm7-workers': [fraction(6 * 10, 15)],
    'm7-car': [fraction(40 * 3, 60)],
    'm7-gears': [fraction(20 * 10, 40)]
  };
  for (const [id, expected] of Object.entries(answers)) checkNumericChoices(math7(id), ...expected);
});

test('m7-sum and m7-diff: both variables have the correct values', () => {
  const answers = {
    'm7-sum': [3, 5].map((part) => fraction(32 * part, 3 + 5)),
    'm7-diff': [7, 4].map((part) => fraction(9 * part, 7 - 4))
  };
  for (const [id, [x, y]] of Object.entries(answers)) {
    checkChoices(math7(id), (label) => {
      const pair = /^x\s*=\s*(.+?),\s+y\s*=\s*(.+)$/.exec(label.trim());
      assert.ok(pair, `${id} option ${label} needs values for x and y`);
      const xMatches = checkNumbers(fractions(pair[1]), [x], `${id} x in ${label}`);
      const yMatches = checkNumbers(fractions(pair[2]), [y], `${id} y in ${label}`);
      return xMatches && yMatches;
    });
  }
});

test('m7-chain: substituting x = 2k, y = 3k, z = 4k for k = 5 identifies one true choice', () => {
  const k = 5;
  const values = { x: 2 * k, y: 3 * k, z: 4 * k };
  checkChoices(math7('m7-chain'), (label) => {
    const equation = /^([xyz])\/(\d+)=\(([xyz](?:[+−·-][xyz])*)\)\/(\d+)$/.exec(label.replace(/\s/g, ''));
    assert.ok(equation, `m7-chain cannot read option ${label}`);
    const [, variable, leftDenominator, numerator, rightDenominator] = equation;
    const terms = numerator.replaceAll('−', '-').match(/[+-]?[xyz](?:·[xyz])*/g);
    const rightNumerator = sum(terms.map((term) => {
      const sign = term.startsWith('-') ? -1 : 1;
      return term.replace(/^[+-]/, '').split('·').reduce((product, factor) => product * values[factor], sign);
    }));
    return equalFractions(fraction(values[variable], Number(leftDenominator)), fraction(rightNumerator, Number(rightDenominator)));
  });
});

test('m7-gears: the SVG draws 20 teeth on A and 40 on B', () => {
  const svg = svgOf(math7('m7-gears'));
  const byCentre = new Map();
  for (const { transform } of svgElements(svg, 'rect')) {
    if (!transform?.startsWith('rotate(')) continue;
    const [angle, x, y] = transform.slice(7, -1).trim().split(/[\s,]+/).map(Number);
    assert.ok([angle, x, y].every(Number.isFinite), `m7-gears invalid tooth transform ${transform}`);
    const centre = `${x} ${y}`;
    byCentre.set(centre, (byCentre.get(centre) || 0) + 1);
  }
  assert.equal(byCentre.size, 2, 'm7-gears needs two rotation centres');
  for (const [gear, count] of [['A', 20], ['B', 40]]) {
    const label = svgLabels(svg).find((text) => text.label === gear);
    assert.ok(label, `m7-gears is missing gear label ${gear}`);
    const teeth = Array.from(byCentre).filter(([centre]) => Number(centre.split(' ')[0]) === Number(label.x));
    assert.equal(teeth.length, 1, `m7-gears needs one rotation centre under label ${gear}`);
    assert.equal(teeth[0][1], count, `m7-gears tooth count for gear ${gear}`);
  }
});

test('toan7-t1: the highlighted final answers in the written solutions are correct', () => {
  const written = get('toan7-t1').written;
  const answers = {
    w1: [fraction(36 * 5, 24)],
    w2: [3, 4, 5].map((part) => fraction(180 * part, 3 + 4 + 5)),
    w3: [fraction(12 * 15 - 12 * 9, 9)]
  };
  for (const [id, expected] of Object.entries(answers)) {
    const problem = written.find((problem) => problem.id === id);
    assert.ok(problem, `toan7-t1 is missing ${id}`);
    for (const lang of ['vi', 'en']) {
      const finalAnswers = Array.from(problem.solution[lang].matchAll(/\*\*([^*]+)\*\*/g), ([, answer]) => answer);
      const numbers = finalAnswers.flatMap((answer) => fractions(lang === 'en' ? answer.replace(/(\d)\.(?=\d)/g, '$1,') : answer));
      const context = `toan7-t1 ${id} ${lang} final answer`;
      assert.ok(checkNumbers(numbers, expected, context), `${context} is incorrect: ${finalAnswers.join(', ')}`);
    }
  }
});

function checkBorrowedItems(examId, expectedLessons) {
  const exam = get(examId);
  const resolved = new Map(items(exam).map((item) => [item.key, item]));
  const references = exam.groups.flatMap((group) => group.items.filter(({ ref }) => ref));
  assert.deepEqual(new Set(Array.from(references, ({ lesson }) => lesson)), new Set(expectedLessons));
  for (const { lesson, ref } of references) {
    const key = `${lesson}/${ref}`;
    const steps = KL.lessons[lesson]?.steps;
    assert.ok(steps, `missing lesson ${lesson}`);
    const original = [...steps.practice.questions, ...steps.apply.questions].find((question) => question.id === ref);
    assert.equal(original?.type, 'mcq', `${key} must reference a real lesson MCQ`);
    assert.equal(resolved.get(key)?.lesson, lesson, `${key} has the wrong source lesson`);
    assert.equal(resolved.get(key)?.question, original, `${key} must resolve to the original question`);
  }
}

test('khtn7-t1: borrowed MCQs resolve and science answers match the concepts', () => {
  checkBorrowedItems('khtn7-t1', ['p7-magnet', 'p7-electromagnet']);
  const science = questionById('khtn7-t1');
  for (const [id, keywords] of Object.entries({
    'k7-break': [/hai cực/i, /\bN\b/, /\bS\b/],
    'k7-materials': [/sắt/i],
    'k7-line-dir': [/ra từ cực N/, /vào cực S/],
    'k7-strong': [/\bA\b/],
    'k7-ps-in': [/nước/i, /carbon dioxide/i],
    'k7-ps-energy': [/quang năng thành hoá năng/i],
    'k7-ps-stoma': [/khí khổng/i],
    'k7-ps-organelle': [/lục lạp/i]
  })) {
    for (const keyword of keywords) assert.match(correctText(science(id)), keyword, id);
  }
  const equation = correctText(science('k7-ps-eq'));
  const products = equation.split('→')[1];
  assert.ok(products, 'k7-ps-eq needs products after the arrow');
  assert.match(products, /\bglucose\b/i, 'k7-ps-eq glucose belongs on the product side');
  assert.match(products, /\boxygen\b/i, 'k7-ps-eq oxygen belongs on the product side');
});

test('tnxh3-t1: borrowed MCQs resolve, at least a third have figures, and answers match the concepts', () => {
  checkBorrowedItems('tnxh3-t1', ['s3-plant-parts']);
  const questions = items(get('tnxh3-t1'));
  const illustrated = questions.filter(({ question }) => question?.figure).length;
  assert.ok(illustrated * 3 >= questions.length, `only ${illustrated}/${questions.length} questions have figures`);
  const nature = questionById('tnxh3-t1');
  for (const [id, expected] of Object.entries({
    'n3-root-type': 'Cây B',
    'n3-stem-type': 'Cây A',
    'n3-fin': 'Vây',
    'n3-wing': 'Chim sẻ'
  })) {
    assert.equal(correctText(nature(id)), expected, id);
  }
  assert.match(correctText(nature('n3-frog')), /chân sau/i, 'n3-frog');
});
