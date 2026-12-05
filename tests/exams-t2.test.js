'use strict';
const assert = require('node:assert/strict');
const { test } = require('node:test');
const { load } = require('./helpers');

const { KL } = load({ lessons: true, exams: true });
const { get, items, validate, grade } = KL.mockExams;
const LANGS = ['vi', 'en'];
const VI_DIACRITICS = /[ăâđêôơưàảãáạằẳẵắặầẩẫấậèẻẽéẹềểễếệìỉĩíịòỏõóọồổỗốộờởỡớợùủũúụừửữứựỳỷỹýỵ]/i;
const MARK_LEVELS = {
  vi: ['Đúng hết', 'Đúng một phần', 'Chưa đúng'],
  en: ['All right', 'Partly right', 'Not yet right']   // same words as the self-marking buttons
};
const sum = (values) => values.reduce((total, value) => total + value, 0);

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

for (const [id, schoolGrade] of [['toan3-t2', 3], ['tnxh3-t2', 3], ['toan7-t2', 7], ['khtn7-t2', 7]]) {
  const exam = get(id);
  assert.ok(exam, `missing exam ${id}`);
  const questions = items(exam);
  const written = exam.written || [];
  const writtenPoints = schoolGrade === 3 ? 0 : 3;

  test(`${id}: validates and has the required questions, figures, and written points`, () => {
    assert.deepEqual(Array.from(validate(exam)), []);
    assert.equal(exam.grade, schoolGrade);
    const [min, max] = schoolGrade === 3 ? [15, 20] : [20, 25];
    assert.ok(questions.length >= min && questions.length <= max,
      `expected ${min}–${max} questions, got ${questions.length}`);
    if (schoolGrade === 3) {
      assert.equal(written.length, 0);
      const illustrated = questions.filter(({ question }) => question?.figure).length;
      assert.ok(illustrated * 3 >= questions.length, `only ${illustrated}/${questions.length} questions have figures`);
    } else {
      assert.ok(written.length >= 2 && written.length <= 3, `expected 2–3 written problems, got ${written.length}`);
    }
    assert.equal(sum(written.map(({ points }) => points)), writtenPoints);
  });

  test(`${id}: options and feedback are bilingual and choices are unique`, () => {
    checkEnglish(exam, id);
    for (const { key, lesson, question } of questions) {
      assert.equal(question?.type, 'mcq', key);
      assert.equal(question.options.filter((option) => option.correct === true).length, 1,
        `${key} must have exactly one correct option`);
      for (const lang of LANGS) {
        const seen = new Set();
        for (const [index, option] of question.options.entries()) {
          for (const field of ['text', 'feedback']) {
            const value = option[field]?.[lang];
            assert.ok(typeof value === 'string' && value.trim(), `${key} option ${index + 1} needs ${field}.${lang}`);
          }
          const label = option.text[lang].trim().normalize('NFC');
          assert.ok(!seen.has(label), `${key} repeats ${lang} option ${label}`);
          seen.add(label);
        }
      }
      if (lesson) checkEnglish(question, key);
    }
  });

  test(`${id}: correct options are uniquely longest in at most 40% of MCQs`, () => {
    // Match the eligibility and tie rules in option-balance.test.js.
    const eligible = questions.filter(({ question }) => question?.type === 'mcq' &&
      question.options.length >= 3 && question.options.filter((option) => option.correct).length === 1);
    for (const lang of LANGS) {
      const hits = eligible.filter(({ question }) => {
        const correct = question.options.find((option) => option.correct);
        return question.options.every((option) => option === correct || option.text[lang].length < correct.text[lang].length);
      });
      assert.ok(hits.length <= 0.4 * eligible.length,
        `${lang}: ${hits.length}/${eligible.length} uniquely longest correct options (limit 40%): ${hits.map(({ key }) => key).join(', ')}`);
    }
  });

  test(`${id}: grading all correct, unanswered, and full written marks`, () => {
    const picks = Object.fromEntries(questions.map(({ key, question }) =>
      [key, question.options.findIndex((option) => option.correct === true)]));
    const fullMarks = Object.fromEntries(written.map(({ id }) => [id, 'full']));
    assert.equal(grade(exam, picks).score10, 10 - writtenPoints);
    assert.equal(grade(exam, {}).score10, 0);
    assert.equal(grade(exam, picks, fullMarks).score10, 10);
  });

  if (schoolGrade === 7) {
    test(`${id}: each written solution has all three self-marking levels in both languages`, () => {
      const missing = [];
      for (const problem of written) {
        for (const lang of LANGS) {
          for (const level of MARK_LEVELS[lang]) {
            if (!problem.solution[lang].includes(level)) missing.push(`${problem.id} solution.${lang} is missing "${level}"`);
          }
        }
      }
      assert.deepEqual(missing, []);
    });
  }
}

function questionById(examId) {
  const byKey = new Map(items(get(examId)).map(({ key, question }) => [key, question]));
  return (key) => {
    const question = byKey.get(key);
    assert.ok(question, `${examId} is missing ${key}`);
    return question;
  };
}

function correctText(question, lang = 'vi') {
  const option = question.options.find((option) => option.correct === true);
  assert.ok(option, `${question.id} has no correct option`);
  return option.text[lang];
}

function checkChoices(question, isAnswer) {
  for (const lang of LANGS) {
    const matches = question.options.filter((option) => isAnswer(option.text[lang].trim(), lang));
    const labels = matches.map((option) => option.text[lang]);
    assert.equal(matches.length, 1,
      `${question.id} (${lang}) must have exactly one answer that satisfies the check, found ${JSON.stringify(labels)}`);
    assert.equal(matches[0].correct, true,
      `${question.id} (${lang}) marks "${correctText(question, lang)}" instead of "${labels[0]}"`);
  }
}

const INTEGER = '[+−-]?(?:\\d{1,3}(?:[ ,\\u00a0\\u202f]\\d{3})+|\\d+)';
const QUANTITY = new RegExp(`^(${INTEGER})(?:\\s+(\\S+))?$`);

function readInteger(token) {
  return Number(token.replace(/[\s,]/g, '').replaceAll('−', '-'));
}

function promptNumbers(question, count) {
  const numbers = question.prompt.vi.match(new RegExp(INTEGER, 'g')) || [];
  assert.equal(numbers.length, count, `${question.id} prompt must give ${count} numbers`);
  return numbers.map(readInteger);
}

function checkQuantity(question, expected, unit = '') {
  checkChoices(question, (label, lang) => {
    const quantity = QUANTITY.exec(label);
    const expectedUnit = typeof unit === 'string' ? unit : unit[lang];
    return quantity && readInteger(quantity[1]) === expected && (quantity[2] || '') === expectedUnit;
  });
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
  })).filter((text) => !text.class?.split(/\s+/).includes('en'));
}

const math3 = questionById('toan3-t2');
const math7 = questionById('toan7-t2');
const nature = questionById('tnxh3-t2');
const science = questionById('khtn7-t2');

const CELL_SIZE = 30;
const BLUE_CELL = '#93c5fd';
const PINK_CELL = '#fca5a5';

function checkCells(question, fill, expectedCount, expectedPerimeter) {
  const cells = svgElements(svgOf(question), 'rect').filter((rect) => rect.fill === fill &&
    Number(rect.width) === CELL_SIZE && Number(rect.height) === CELL_SIZE);
  const coords = cells.map(({ x, y }) => [Number(x), Number(y)]);
  const occupied = new Set(coords.map(([x, y]) => `${x},${y}`));
  assert.equal(cells.length, expectedCount, `${question.id} ${fill} drawn cells`);
  assert.equal(occupied.size, cells.length, `${question.id} ${fill} cells overlap`);
  const neighbours = [[CELL_SIZE, 0], [-CELL_SIZE, 0], [0, CELL_SIZE], [0, -CELL_SIZE]];
  const perimeter = sum(coords.map(([x, y]) =>
    neighbours.filter(([dx, dy]) => !occupied.has(`${x + dx},${y + dy}`)).length));
  assert.equal(perimeter, expectedPerimeter, `${question.id} ${fill} boundary edges`);
  return { area: cells.length, perimeter };
}

test('toan3-t2: count grid areas and boundary edges independently', () => {
  const grid = math3('t3-area-grid');
  const { area, perimeter } = checkCells(grid, BLUE_CELL, 10, 14);
  checkQuantity(grid, area * promptNumbers(grid, 1)[0], 'cm²');
  const distractor = grid.options.find((option) => option.text.vi === `${perimeter} cm²`);
  assert.ok(distractor && distractor.correct !== true, `t3-area-grid needs the ${perimeter} cm² distractor`);
  assert.match(distractor.feedback.vi, new RegExp(`\\b${perimeter} cm(?!²)`),
    't3-area-grid feedback must report the drawn perimeter in cm');

  const compare = math3('t3-area-compare');
  const a = checkCells(compare, BLUE_CELL, 5, 12);
  const b = checkCells(compare, PINK_CELL, 9, 12);
  const larger = a.area > b.area ? 'A' : 'B';
  checkChoices(compare, (label, lang) => label === (lang === 'vi' ? `Hình ${larger}` : `Shape ${larger}`));
});

for (const [id, sides] of [['t3-per-tri', [7, 6, 5]], ['t3-per-quad', [7, 5, 6, 4]]]) {
  test(`${id}: perimeter and polygon sides agree with the centimetre labels`, () => {
    const question = math3(id);
    const svg = svgOf(question);
    const polygons = svgElements(svg, 'polygon');
    assert.equal(polygons.length, 1, `${id} needs one polygon`);
    const points = polygons[0].points.trim().split(/\s+/).map((pair) => pair.split(',').map(Number));
    assert.equal(points.length, sides.length, `${id} polygon vertex count`);
    assert.ok(points.every((point) => point.length === 2 && point.every(Number.isFinite)), `${id} invalid polygon points`);
    const labels = svgLabels(svg).map(({ label }) => label);
    assert.deepEqual(labels, sides.map((side) => `${side} cm`), `${id} needs one label per side in polygon order`);
    const lengths = points.map(([x, y], i) => {
      const [nextX, nextY] = points[(i + 1) % points.length];
      return Math.hypot(nextX - x, nextY - y);
    });
    const scale = sum(lengths) / sum(sides);
    assert.ok(scale > 0, `${id} polygon needs positive side lengths`);
    for (const [i, side] of sides.entries()) {
      const expected = side * scale;
      assert.ok(Math.abs(lengths[i] - expected) <= expected * 0.01,
        `${id} side ${i + 1} labelled ${side} cm is ${lengths[i]} px, expected ${expected} px within 1%`);
    }
    checkQuantity(question, sum(sides), 'cm');
  });
}

const CM_PER_UNIT = { cm: 1, dm: 10, m: 100 };

for (const [id, labels, answerUnit] of [
  ['t3-per-rect', ['8 cm', '5 cm'], 'cm'],
  ['t3-per-square', ['9 cm'], 'cm'],
  ['t3-fence', ['25 m', '15 m'], 'm'],
  ['t3-area-rect', ['9 cm', '4 cm'], 'cm²'],
  ['t3-area-square', ['7 cm'], 'cm²'],
  ['t3-area-units', ['2 dm', '8 cm'], 'cm²']
]) {
  test(`${id}: rectangular dimensions, SVG proportions, and computed answer agree`, () => {
    const question = math3(id);
    const svg = svgOf(question);
    const dimensionLabels = (text) => text.match(/\d+\s+(?:cm|dm|m)\b/g);
    assert.deepEqual(dimensionLabels(question.figure.alt.vi), labels, `${id} alt text dimensions`);
    if (id === 't3-area-units') {
      assert.deepEqual(dimensionLabels(question.prompt.vi), labels, `${id} prompt dimensions`);
    }
    assert.deepEqual(svgLabels(svg).map(({ label }) => label), labels, `${id} SVG dimensions`);
    const [length, width = length] = labels.map((label) => {
      const [value, unit] = label.split(' ');
      return Number(value) * CM_PER_UNIT[unit];
    });
    const rects = svgElements(svg, 'rect').filter(({ stroke }) => stroke === '#1d4ed8');
    assert.equal(rects.length, 1, `${id} needs one diagram rectangle`);
    const { width: drawnWidth, height: drawnHeight } = rects[0];
    assert.ok(Number(drawnWidth) > 0 && Number(drawnHeight) > 0, `${id} rectangle needs positive dimensions`);
    assert.equal(Number(drawnWidth) * width, Number(drawnHeight) * length, `${id} SVG aspect ratio`);
    const unitScale = CM_PER_UNIT[answerUnit.replace('²', '')];
    const answer = answerUnit.endsWith('²')
      ? (length / unitScale) * (width / unitScale)
      : 2 * (length + width) / unitScale;
    checkQuantity(question, answer, answerUnit);
  });
}

test('toan3-t2: recompute arithmetic using the numbers in each prompt', () => {
  for (const [id, operation, unit] of [
    ['t3-add', (a, b) => a + b],
    ['t3-sub', (a, b) => a - b],
    ['t3-library', (a, b) => a - b, { vi: 'quyển', en: 'books' }],
    ['t3-missing', (a, b) => a + b],
    ['t3-mul', (a, b) => a * b],
    ['t3-div', (a, b) => a / b]
  ]) {
    const question = math3(id);
    checkQuantity(question, operation(...promptNumbers(question, 2)), unit);
  }

  const question = math3('t3-div-rem');
  const [dividend, divisor] = promptNumbers(question, 2);
  const quotient = Math.floor(dividend / divisor);
  const remainder = dividend - quotient * divisor;
  checkChoices(question, (label, lang) => {
    const parts = label.split(lang === 'vi' ? /\s+dư\s+/ : /\s+r\s+/);
    if (parts.length !== 2 || !parts.every((part) => new RegExp(`^${INTEGER}$`).test(part))) return false;
    const [q, r] = parts.map(readInteger);
    return q === quotient && r === remainder && r >= 0 && r < divisor;
  });
});

test('t3-trucks: count the trucks and recompute the total load', () => {
  const question = math3('t3-trucks');
  const svg = svgOf(question);
  const trucks = svgElements(svg, 'rect').filter(({ width, height }) => Number(width) === 140 && Number(height) === 60);
  assert.equal(trucks.length, 3, 't3-trucks drawn truck count');
  const labels = svgLabels(svg).map(({ label }) => label);
  assert.deepEqual(labels, ['1 250 kg', '1 250 kg', '1 250 kg'], 't3-trucks drawn load labels');
  const [loadPerTruck] = promptNumbers(question, 1);
  assert.ok(labels.every((label) => readInteger(QUANTITY.exec(label)[1]) === loadPerTruck),
    't3-trucks drawn load must match the prompt');
  checkQuantity(question, trucks.length * loadPerTruck, 'kg');
});

// Coefficients are in ascending power order. The zero polynomial is [].
function trim(poly) {
  while (poly.at(-1) === 0) poly.pop();
  return poly;
}

const degree = (poly) => poly.length - 1;

function add(left, right) {
  return trim(Array.from({ length: Math.max(left.length, right.length) },
    (_, i) => (left[i] ?? 0) + (right[i] ?? 0)));
}

function sub(left, right) {
  return add(left, right.map((coefficient) => -coefficient));
}

function mul(left, right) {
  if (!left.length || !right.length) return [];
  const product = Array(left.length + right.length - 1).fill(0);
  for (const [i, a] of left.entries()) {
    for (const [j, b] of right.entries()) product[i + j] += a * b;
  }
  return trim(product);
}

function divide(dividend, divisor) {
  assert.ok(divisor.length, 'cannot divide by the zero polynomial');
  const quotient = Array(Math.max(0, dividend.length - divisor.length + 1)).fill(0);
  let remainder = dividend.slice();
  while (degree(remainder) >= degree(divisor)) {
    const power = degree(remainder) - degree(divisor);
    const coefficient = remainder.at(-1) / divisor.at(-1);
    quotient[power] = coefficient;
    const term = [...Array(power).fill(0), coefficient];
    remainder = sub(remainder, mul(term, divisor));
    assert.ok(degree(remainder) < power + degree(divisor), 'long division must cancel the leading term');
  }
  return { quotient: trim(quotient), remainder };
}

function evaluate(poly, x) {
  return poly.reduceRight((value, coefficient) => value * x + coefficient, 0);
}

const samePolynomial = (left, right) =>
  left.length === right.length && left.every((coefficient, i) => coefficient === right[i]);

const SUPERSCRIPTS = '⁰¹²³⁴⁵⁶⁷⁸⁹';

// Read just the exam's expression syntax. Substitution uses constant polynomials.
function parsePolynomial(expression, variables = { x: [0, 1] }) {
  const source = expression.replace(/(?<=\d),(?=\d{3}(?!\d))/g, '').replace(/\s/g, '').replaceAll('−', '-')
    .replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g, (digits) => '^' + Array.from(digits, (digit) => SUPERSCRIPTS.indexOf(digit)).join(''));
  const tokens = source.match(/\d+|[abxy()+^·-]/g) || [];
  const context = `invalid polynomial expression "${expression}"`;
  assert.ok(tokens.length && tokens.join('') === source, context);
  let index = 0;

  function readFactor() {
    const token = tokens[index++];
    let factor;
    if (token === '(') {
      factor = readSum();
      assert.equal(tokens[index++], ')', context);
    } else if (/^\d+$/.test(token)) {
      factor = trim([Number(token)]);
    } else {
      assert.ok(Object.hasOwn(variables, token), context);
      factor = variables[token];
    }

    if (tokens[index] === '^') {
      index++;
      const exponent = tokens[index++];
      assert.match(exponent ?? '', /^\d+$/, context);
      let power = [1];
      for (let i = 0; i < Number(exponent); i++) power = mul(power, factor);
      return power;
    }
    return factor;
  }

  function readProduct() {
    let product = readFactor();
    while (index < tokens.length && /^[·(abxy]/.test(tokens[index])) {
      if (tokens[index] === '·') index++;
      product = mul(product, readFactor());
    }
    return product;
  }

  function readSum() {
    let result = [];
    do {
      const sign = tokens[index];
      if (sign === '+' || sign === '-') index++;
      const term = readProduct();
      result = sign === '-' ? sub(result, term) : add(result, term);
    } while (tokens[index] === '+' || tokens[index] === '-');
    return result;
  }

  const result = readSum();
  assert.equal(index, tokens.length, context);
  return result;
}

function checkPolynomialChoices(id, expected) {
  checkChoices(math7(id), (label) => samePolynomial(parsePolynomial(label), expected));
}

test('toan7-t2: evaluate polynomials, simplify, and find degree, coefficients, and roots', () => {
  checkQuantity(math7('m7-value'), evaluate([1, -2, 3], -2));
  checkQuantity(math7('m7-value-two'), evaluate([0, -2, 1], 3) * -1);

  const simplified = add([4, 0, -1, 2], [0, 3, 0, -2]);
  checkChoices(math7('m7-degree'), (label, lang) =>
    label === `${lang === 'vi' ? 'Bậc' : 'Degree'} ${degree(simplified)}`);

  const q = add([5, 0, -3], [0, -2, 0, 0, 1]);
  checkChoices(math7('m7-coefficients'), (label, lang) => {
    const parts = label.split(lang === 'vi' ? /\s+và\s+/ : /\s+and\s+/);
    return parts.length === 2 && samePolynomial(parts.map(readInteger), [q.at(-1), q[0]]);
  });

  const unordered = add([-7, 3], [0, 0, -2, 1]);
  checkChoices(math7('m7-arrange'), (label) => {
    const powers = label.replace(/\s/g, '').match(/[+−-]?[^+−-]+/g).map((term) => degree(parsePolynomial(term)));
    return samePolynomial(parsePolynomial(label), unordered) && powers.every((power, i) => i === 0 || powers[i - 1] > power);
  });

  checkChoices(math7('m7-root'), (label) => evaluate(parsePolynomial(label), 2) === 0);
});

test('toan7-t2: recompute polynomial sums, differences, and products', () => {
  const p = [1, -3, 2];
  const q = [-4, 5, -1];
  for (const [id, expected] of Object.entries({
    'm7-add': add(p, q),
    'm7-sub': sub(p, q),
    'm7-find-r': sub([-1, 1, 3], [0, -2, 1]),
    'm7-mono-mul': mul([0, 0, 0, 2], [0, 0, -3]),
    'm7-distribute': mul([0, -2], [1, -3, 1]),
    'm7-binomial': mul([-2, 1], [3, 1]),
    'm7-area-expr': mul([1, 2], [-1, 1])
  })) checkPolynomialChoices(id, expected);
});

test('toan7-t2: recompute polynomial quotients and remainders', () => {
  for (const [id, dividend, divisor] of [
    ['m7-mono-div', [0, 0, 0, 0, 0, 12], [0, 0, 4]],
    ['m7-poly-div-mono', [0, 0, 3, -9, 6], [0, 0, 3]]
  ]) {
    const { quotient, remainder } = divide(dividend, divisor);
    assert.deepEqual(remainder, [], `${id} is an exact division`);
    checkPolynomialChoices(id, quotient);
  }

  const { quotient, remainder } = divide([-4, 3, 2], [2, 1]);
  checkChoices(math7('m7-long-div'), (label, lang) => {
    const parts = label.split(lang === 'vi' ? /,\s*dư\s+/ : /,\s*r\s+/);
    return parts.length === 2 && samePolynomial(parsePolynomial(parts[0]), quotient) &&
      samePolynomial(parsePolynomial(parts[1]), remainder);
  });

  checkChoices(math7('m7-divisible'), (label) => {
    const option = new RegExp(`^a\\s*=\\s*(${INTEGER})$`).exec(label);
    return option && divide([readInteger(option[1]), -3, 1], [-1, 1]).remainder.length === 0;
  });
});

test('toan7-t2: evaluate each two-variable choice at several inputs', () => {
  const samples = [[2, 3], [5, 2], [4, 7]];
  for (const [id, [first, second], intended] of [
    ['m7-perimeter-expr', ['a', 'b'], (a, b) => a + b + a + b],
    ['m7-words-expr', ['x', 'y'], (x, y) => x + y ** 2],
    ['m7-tickets', ['x', 'y'], (x, y) => 60000 * x + 40000 * y]
  ]) {
    checkChoices(math7(id), (label) => samples.map(([a, b]) => {
      const value = parsePolynomial(label, { [first]: [a], [second]: [b] });
      return evaluate(value, 0) === intended(a, b);
    }).every(Boolean));
  }
});

test('toan7-t2: recompute the highlighted final answers in both written solutions', () => {
  const written = get('toan7-t2').written;
  const total = add([-5, 1, -2, 3], [-2, 0, 4, -3]);
  const product = mul([3, 1], [1, -1, 2]);
  const { quotient, remainder } = divide([3, 7, 2], [3, 1]);
  assert.deepEqual(remainder, [], 'w3 area divides exactly by its width');
  for (const [id, expected] of Object.entries({
    w1: [total, [evaluate(total, 2)]],
    w2: [product],
    w3: [quotient, [evaluate(quotient, 4)]]
  })) {
    const problem = written.find((problem) => problem.id === id);
    assert.ok(problem, `toan7-t2 is missing ${id}`);
    for (const lang of LANGS) {
      const finalAnswers = Array.from(problem.solution[lang].matchAll(/\*\*([^*]+)\*\*/g), ([, answer]) => answer);
      const context = `toan7-t2 ${id} ${lang} final answers`;
      assert.equal(finalAnswers.length, expected.length, `${context} must list all answers`);
      for (const [i, answer] of finalAnswers.entries()) {
        assert.deepEqual(parsePolynomial(answer), expected[i], `${context}: "${answer}" is incorrect`);
      }
    }
  }
});

test('tnxh3-t2: digestive system badges, stomach, and food path', () => {
  for (const id of ['n3-stomach', 'n3-order']) {
    const svg = svgOf(nature(id));
    const numbers = svgLabels(svg).filter(({ label }) => /^\d+$/.test(label));
    assert.deepEqual(numbers.map(({ label }) => Number(label)).sort((a, b) => a - b),
      [1, 2, 3, 4, 5, 6], `${id} needs each number badge exactly once`);
    const badges = svgElements(svg, 'circle').filter(({ fill }) => fill === '#fff');
    assert.equal(badges.length, numbers.length, `${id} needs one circle per badge`);
    for (const { label, x, y } of numbers) {
      assert.equal(badges.filter(({ cx, cy, r }) => Number(cx) === Number(x) &&
        Math.abs(Number(cy) - Number(y)) < Number(r)).length, 1, `${id} number ${label} needs a circle`);
    }
  }
  checkChoices(nature('n3-stomach'), (label, lang) => label === (lang === 'vi' ? 'Dạ dày' : 'Stomach'));
  const path = {
    vi: ['miệng', 'thực quản', 'dạ dày', 'ruột non'],
    en: ['mouth', 'food pipe', 'stomach', 'small intestine']
  };
  checkChoices(nature('n3-order'), (label, lang) => label.toLowerCase().split(/\s*→\s*/).join('|') === path[lang].join('|'));
});

function checkKeywords(questionFor, checks) {
  for (const [id, keyword] of Object.entries(checks)) {
    assert.match(correctText(questionFor(id)), keyword, id);
  }
}

test('tnxh3-t2: correct answers match plant, animal, and digestion concepts', () => {
  checkKeywords(nature, {
    'n3-wood-part': /Thân/,
    'n3-wool': /cừu/,
    'n3-small-int': /^Ruột non$/,
    'n3-waste': /ruột già/i,
    'n3-gullet': /^Thực quản$/
  });
});

test('khtn7-t2: correct answers match photosynthesis and respiration concepts', () => {
  checkKeywords(science, {
    'k7-light': /^Ánh sáng$/,
    'k7-oxygen': /^Oxygen$/,
    'k7-mito': /^Ti thể$/,
    'k7-iodine': /vàng nâu/i,
    'k7-starch': /\bB\b/,
    'k7-limewater': /\bA\b/,
    'k7-cycle': /carbon dioxide/i,
    'k7-fridge': /thấp/
  });

  checkChoices(science('k7-resp-eq'), (label, lang) => {
    const sides = label.toLowerCase().split('→').map((side) => side.trim().split(/\s*\+\s*/).sort().join('|'));
    const products = lang === 'vi' ? ['nước', 'carbon dioxide', 'năng lượng'] : ['water', 'carbon dioxide', 'energy'];
    return sides.length === 2 && sides[0] === 'glucose|oxygen' && sides[1] === products.sort().join('|');
  });
});

test('k7-splint: an extinguished flame establishes insufficient oxygen for burning', () => {
  const question = science('k7-splint');
  const marked = LANGS.map((lang) => correctText(question, lang)).join(' / ');
  assert.doesNotMatch(marked, /dùng hết oxygen|used up the oxygen|all (?:the )?oxygen/i,
    'k7-splint marks complete oxygen depletion as correct, but the splint can go out while oxygen remains');
  const insufficient = { vi: /(?:thiếu|không đủ) oxygen/i, en: /(?:too little|insufficient|not enough) oxygen/i };
  checkChoices(question, (label, lang) => insufficient[lang].test(label));
});

function labelX(svg, label, id) {
  const labels = svgLabels(svg).filter((text) => text.label === label);
  assert.equal(labels.length, 1, `${id} needs one label ${label}`);
  const x = Number(labels[0].x);
  assert.ok(Number.isFinite(x), `${id} label ${label} needs an x coordinate`);
  return x;
}

test('k7-heat: thermometer A has the taller red liquid column', () => {
  const svg = svgOf(science('k7-heat'));
  const columns = svgElements(svg, 'rect').filter(({ fill, width }) => fill === '#dc2626' && Number(width) === 6);
  assert.equal(columns.length, 2, 'k7-heat needs two red liquid columns');
  const aX = labelX(svg, 'A', 'k7-heat');
  const bX = labelX(svg, 'B', 'k7-heat');
  assert.notEqual(aX, bX, 'k7-heat needs separate A and B labels');
  const split = (aX + bX) / 2;
  const aIsLeft = aX < bX;
  const a = columns.filter(({ x }) => (Number(x) + 3 < split) === aIsLeft);
  const b = columns.filter((column) => !a.includes(column));
  assert.equal(a.length, 1, 'k7-heat needs one liquid column in A');
  assert.ok(Number(a[0].height) > Number(b[0].height) && Number(b[0].height) > 0,
    `k7-heat column A (${a[0].height}) must be taller than column B (${b[0].height})`);
});

test('k7-limewater: jar A contains sprouts and jar B contains none', () => {
  const svg = svgOf(science('k7-limewater'));
  const sprouts = svgElements(svg, 'path').filter(({ stroke }) => stroke === '#15803d');
  const jars = svgElements(svg, 'rect').filter(({ width, height }) => Number(width) === 128 && Number(height) === 140);
  assert.equal(jars.length, 2, 'k7-limewater needs two jars');
  const counts = ['A', 'B'].map((label) => {
    const centre = labelX(svg, label, 'k7-limewater');
    const jar = jars.find((rect) => Number(rect.x) + Number(rect.width) / 2 === centre);
    assert.ok(jar, `k7-limewater needs a jar at label ${label}`);
    return sprouts.filter(({ d }) => {
      const start = /^M\s*(-?\d+(?:\.\d+)?)[,\s]+(-?\d+(?:\.\d+)?)/.exec(d);
      assert.ok(start, `k7-limewater invalid sprout path ${d}`);
      const [x, y] = start.slice(1).map(Number);
      const left = Number(jar.x), top = Number(jar.y);
      return x >= left && x <= left + Number(jar.width) && y >= top && y <= top + Number(jar.height);
    }).length;
  });
  assert.ok(counts[0] > 0, 'k7-limewater jar A must contain sprouts');
  assert.equal(counts[1], 0, 'k7-limewater jar B must contain no sprouts');
  assert.equal(sum(counts), sprouts.length, 'k7-limewater all sprouts must be inside a jar');
});

/* "Lỗi hay sai" and "Luyện lại" show one question on its own (guard.findQuestion), so no question may lean on another one:
 * every prompt, option, feedback and explanation must make sense without the question before it. Checks every registered exam. */
const OTHER_QUESTION = {
  vi: /câu (?:trên|trước|vừa rồi|kế trên|bên trên|\d+)|như câu|như trên|ở trên đã/i,
  en: /(?:previous|above|last|earlier|preceding) question|question \d+|questions \d+|same [A-Z]\([a-z]\)|as above/i
};
for (const exam of KL.mockExams.all()) {
  test(`${exam.id}: every question stands on its own (no "câu trên" / "previous question")`, () => {
    const found = [];
    for (const { key, question } of items(exam)) {
      const texts = [['prompt', question.prompt], ['explain', question.explain], ['figure.alt', question.figure?.alt],
        ...question.options.flatMap((option, i) => [[`options[${i}].text`, option.text], [`options[${i}].feedback`, option.feedback]])];
      for (const [where, value] of texts) {
        for (const lang of LANGS) {
          if (value && OTHER_QUESTION[lang].test(value[lang])) found.push(`${key} ${where}.${lang}: ${value[lang]}`);
        }
      }
    }
    assert.deepEqual(found, [], 'questions that depend on another question');
  });
}
