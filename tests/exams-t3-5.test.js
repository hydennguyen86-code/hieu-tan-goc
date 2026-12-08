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

const exams = [3, 4, 5].flatMap((month) =>
  [['toan3', 3], ['tnxh3', 3], ['toan7', 7], ['khtn7', 7]].map(([course, schoolGrade]) =>
    [`${course}-t${month}`, schoolGrade]));

for (const [id, schoolGrade] of exams) {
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
      const illustrated = questions.filter(({ question }) => question?.figure?.svg).length;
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
      const fields = [['prompt', question.prompt], ['explain', question.explain]];
      if (question.figure) fields.push(['figure.alt', question.figure.alt]);
      if (question.figure?.caption !== undefined) fields.push(['figure.caption', question.figure.caption]);
      if (question.hint !== undefined) fields.push(['hint', question.hint]);
      for (const [field, value] of fields) {
        for (const lang of LANGS) {
          assert.ok(typeof value?.[lang] === 'string' && value[lang].trim(), `${key} needs ${field}.${lang}`);
        }
      }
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
const QUANTITY = new RegExp(`^(${INTEGER})(?:\\s+(.+))?$`);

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

function svgLabels(svg, includeEnglish = false) {
  return Array.from(svg.matchAll(/<text\b([^>]*)>([\s\S]*?)<\/text>/g), ([, attrs, label]) => ({
    ...attributes(attrs), label: label.replace(/<[^>]+>/g, '').trim()
  })).filter((text) => includeEnglish || !hasClass(text, 'en'));
}

const OTHER_QUESTION = {
  vi: /câu (?:trên|trước|vừa rồi|kế trên|bên trên|\d+)|như câu|như trên|ở trên đã/i,
  en: /(?:previous|above|last|earlier|preceding) question|question above|question \d+|questions \d+|same [A-Z]\([a-z]\)|as above/i
};
for (const [id] of exams) {
  const exam = get(id);
  test(`${exam.id}: every question stands on its own (no "câu trên" / "previous question")`, () => {
    const found = [];
    for (const { key, question } of items(exam)) {
      const texts = [['prompt', question.prompt], ['explain', question.explain], ['hint', question.hint],
        ['figure.alt', question.figure?.alt], ['figure.caption', question.figure?.caption],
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

const hasClass = (element, name) => element.class?.split(/\s+/).includes(name);
const withClass = (svg, tag, name) => svgElements(svg, tag).filter((element) => hasClass(element, name));

function only(values, context) {
  assert.equal(values.length, 1, context);
  return values[0];
}

for (const [id, schoolGrade] of exams) {
  test(`${id}: SVG text sizes and text/circle coordinates fit the viewBox`, () => {
    const issues = [];
    for (const { key, question } of items(get(id))) {
      if (!question?.figure?.svg) continue;
      const svg = svgOf(question);
      const { viewBox } = only(svgElements(svg, 'svg'), `${key} needs one SVG root`);
      assert.ok(viewBox, `${key} needs a viewBox`);
      const bounds = viewBox.trim().split(/[\s,]+/).map(Number);
      assert.ok(bounds.length === 4 && bounds.every(Number.isFinite) && bounds[2] > 0 && bounds[3] > 0,
        `${key} has invalid viewBox "${viewBox}"`);
      const [left, top, width, height] = bounds;
      const inBounds = (x, y) => x >= left && x <= left + width && y >= top && y <= top + height;
      const minSize = schoolGrade === 3 ? 22 : 16;
      for (const label of svgLabels(svg, true)) {
        if (!inBounds(Number(label.x), Number(label.y))) {
          issues.push(`${key} text "${label.label}" at (${label.x}, ${label.y}) is outside ${viewBox}`);
        }
        if ((width === 400 || schoolGrade === 7) && !hasClass(label, 'en') && !(Number(label['font-size']) >= minSize)) {
          issues.push(`${key} text "${label.label}" uses font-size ${label['font-size']}, expected ≥ ${minSize}`);
        }
      }
      for (const { cx, cy } of svgElements(svg, 'circle')) {
        if (!inBounds(Number(cx ?? 0), Number(cy ?? 0))) {
          issues.push(`${key} circle at (${cx}, ${cy}) is outside ${viewBox}`);
        }
      }
    }
    assert.deepEqual(issues, []);
  });
}

const math33 = questionById('toan3-t3');
const math34 = questionById('toan3-t4');
const math35 = questionById('toan3-t5');
const nature3 = questionById('tnxh3-t3');
const nature4 = questionById('tnxh3-t4');
const nature5 = questionById('tnxh3-t5');
const math73 = questionById('toan7-t3');
const math74 = questionById('toan7-t4');
const math75 = questionById('toan7-t5');
const science3 = questionById('khtn7-t3');
const science4 = questionById('khtn7-t4');
const science5 = questionById('khtn7-t5');

const INK = '#1e293b';
const RED = '#dc2626';
const BLUE = '#1d4ed8';
const numberList = (text) => Array.from(text.matchAll(new RegExp(INTEGER, 'g')), ([token]) => readInteger(token));
const sameValues = (a, b) => a.length === b.length && a.every((value, i) => value === b[i]);
const ascending = (a, b) => a - b;
const subtract = (a, b) => a - b;
const multiply = (a, b) => a * b;
const divide = (a, b) => a / b;
const product = (numbers) => numbers.reduce(multiply, 1);
const sign = (a, b) => a < b ? '<' : a > b ? '>' : '=';
const labelNumbers = (svg) => svgLabels(svg).filter(({ label }) => new RegExp(`^${INTEGER}$`).test(label));

function checkLabel(question, vi, en = vi) {
  checkChoices(question, (label, lang) => label === (lang === 'vi' ? vi : en));
}

function checkArithmetic(questionFor, cases) {
  for (const [id, count, calculate, unit] of cases) {
    const question = questionFor(id);
    checkQuantity(question, calculate(...promptNumbers(question, count)), unit);
  }
}

function checkDistractor(question, value, feedback) {
  for (const lang of LANGS) {
    const option = only(question.options.filter((option) =>
      numberList(option.text[lang])[0] === value), `${question.id} (${lang}) needs distractor ${value}`);
    assert.notEqual(option.correct, true, `${question.id} marks distractor ${value} correct`);
    assert.match(option.feedback[lang], feedback[lang], `${question.id} (${lang}) distractor ${value}`);
  }
}

// Model the same column operations a student uses, with selected carries suppressed.
function columnArithmetic(left, right, combine, skipCarry) {
  const digits = (number) => Array.from(String(number), Number).reverse();
  const a = digits(left), b = digits(right);
  let carry = 0, result = 0;
  for (let i = 0; i < Math.max(a.length, b.length); i++) {
    const column = combine(a[i] ?? 0, b[i] ?? 0) + carry;
    result += ((column % 10 + 10) % 10) * 10 ** i;
    carry = skipCarry(i) ? 0 : Math.floor(column / 10);
  }
  return result + carry * 10 ** Math.max(a.length, b.length);
}

function digitDifference(a, b) {
  return columnArithmetic(a, b, (x, y) => Math.abs(x - y), () => true);
}

// Read the number-word forms used by the two five-digit place-value questions.
function readNumberWords(phrase, lang) {
  const vi = lang === 'vi';
  const digits = vi ? 'không một hai ba bốn năm sáu bảy tám chín' : 'zero one two three four five six seven eight nine';
  const tens = vi ? [] : ['twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
  let thousands = 0, group = 0;
  for (const word of phrase.toLowerCase().split(/[\s-]+/)) {
    if (word === (vi ? 'nghìn' : 'thousand')) {
      thousands = group * 1000;
      group = 0;
    } else if (word === (vi ? 'trăm' : 'hundred')) {
      group *= 100;
    } else if (word === 'mươi') {
      group += (group % 10) * 9;
    } else if (word !== (vi ? 'linh' : 'and')) {
      const digit = digits.split(' ').indexOf(word);
      assert.ok(digit >= 0 || tens.includes(word), `unknown number word "${word}" in "${phrase}"`);
      group += digit >= 0 ? digit : (tens.indexOf(word) + 2) * 10;
    }
  }
  return thousands + group;
}

function arrowTip(svg, color = RED) {
  const { d } = only(svgElements(svg, 'path').filter((path) =>
    path.stroke === color && /^M[^ML]+ L[^ML]+ M/.test(path.d)), `needs one ${color} arrow`);
  return d.match(/^M[^L]+L\s*([^\s]+)\s+M/)[1].split(',').map(Number);
}

function near(actual, expected, tolerance, context) {
  assert.ok(Math.abs(actual - expected) <= tolerance,
    `${context}: got ${actual}, expected ${expected} ± ${tolerance}`);
}

test('toan3-t3: digit cards and the numbered tick reconstruct the marked values', () => {
  const cards = math33('t3-cards5');
  const svg = svgOf(cards);
  const labels = labelNumbers(svg).map(({ label }) => readInteger(label));
  const faces = svgElements(svg, 'rect').filter(({ height, rx }) => height === '44' && rx === '8');
  assert.equal(faces.length, labels.length, 'one label per card');
  assert.deepEqual(labels.sort(ascending), [1, 1, 1, 1, 1, 100, 100, 1000, 1000, 1000, 1000, 10000, 10000, 10000]);
  checkQuantity(cards, sum(labels));

  const line = math33('t3-line5');
  const diagram = svgOf(line);
  const ticks = withClass(diagram, 'line', 'tick').map(({ x1, x2 }) => {
    assert.equal(x1, x2, 'number-line tick is vertical');
    return Number(x1);
  }).sort(ascending);
  assert.equal(ticks.length, 7);
  const step = (ticks.at(-1) - ticks[0]) / (ticks.length - 1);
  assert.ok(step > 0);
  ticks.forEach((x, i) => near(x, ticks[0] + i * step, 0.01, `number-line tick ${i}`));
  const [x] = arrowTip(diagram);
  assert.equal(ticks.indexOf(x), 4, 'arrow is four intervals after the first tick');
  const [first, last] = labelNumbers(diagram);
  assert.deepEqual([Number(first.x), Number(last.x)], [ticks[0], ticks.at(-1)]);
  assert.deepEqual([readInteger(first.label), readInteger(last.label)], [30000, 36000]);
  checkQuantity(line, readInteger(first.label) + ticks.indexOf(x) *
    (readInteger(last.label) - readInteger(first.label)) / (ticks.length - 1));
});

for (const place of [1000, 10000]) {
  test(`toan3-t3: rounding to ${place} agrees with the red point and the labelled scale`, () => {
    const question = math33(`t3-round${place}`);
    const [value] = promptNumbers(question, 1);
    const svg = svgOf(question);
    const dot = only(withClass(svg, 'circle', 'value'), 'needs one value point');
    assert.equal(dot.fill, RED);
    const labels = labelNumbers(svg);
    assert.equal(labels.length, 4);
    const [lo, mid, hi, point] = labels;
    const first = readInteger(lo.label), last = readInteger(hi.label);
    assert.equal(last - first, place);
    assert.equal(readInteger(mid.label), (first + last) / 2);
    assert.equal(readInteger(point.label), value);
    assert.equal(Number(point.x), Number(dot.cx));
    near(Number(dot.cx), Number(lo.x) + (Number(hi.x) - Number(lo.x)) * (value - first) / (last - first),
      0.01, question.id);
    checkQuantity(question, Math.round(value / place) * place);
  });
}

test('toan3-t3: scaled week bars and the largest store', () => {
  const weeks = math33('t3-weeks');
  const svg = svgOf(weeks);
  const [first, extra] = Array.from(weeks.prompt.vi.matchAll(new RegExp(`(${INTEGER}) cái áo`, 'g')),
    ([, value]) => readInteger(value));
  assert.deepEqual(labelNumbers(svg).map(({ label }) => readInteger(label)), [first, extra]);
  const bars = ['week1', 'week2', 'extra'].map((name) =>
    only(withClass(svg, 'rect', name).filter((bar) => hasClass(bar, 'bar')), name));
  const [week1, week2, extension] = bars.map(({ width }) => Number(width));
  assert.ok(week1 > 0 && extension > 0);
  assert.equal(week2, week1);
  near(extension, week1 * extra / first, 0.01, 'extra width');
  assert.equal(Number(bars[2].x), Number(bars[1].x) + week2);
  checkQuantity(weeks, first + (first + extra), { vi: 'cái áo', en: 'shirts' });

  const stores = math33('t3-stores');
  const storeSvg = svgOf(stores);
  const labels = svgLabels(storeSvg).filter(({ label }) => /^[ABC]$/.test(label));
  const amounts = labelNumbers(storeSvg);
  assert.equal(labels.length, 3);
  assert.equal(amounts.length, 3);
  const largest = amounts.reduce((best, entry) => readInteger(entry.label) > readInteger(best.label) ? entry : best);
  const { label } = only(labels.filter(({ x }) => x === largest.x), 'store with the largest quantity');
  checkLabel(stores, `Kho ${label}`, `Store ${label}`);
});

test('toan3-t3: place value, comparison, and arithmetic from the prompts', () => {
  const write = math33('t3-write5');
  const [vi, en] = LANGS.map((lang) => readNumberWords(write.prompt[lang].match(/"([^"]+)"/)[1], lang));
  assert.equal(vi, en, 'both prompts name the same number');
  checkQuantity(write, vi);

  const digit = math33('t3-digit');
  const [value, target] = promptNumbers(digit, 2);
  const index = String(value).indexOf(String(target));
  assert.ok(index >= 0, 'target digit occurs in the number');
  checkQuantity(digit, target * 10 ** (String(value).length - 1 - index));

  const expand = math33('t3-expand5');
  const digits = String(promptNumbers(expand, 1)[0]);
  const terms = Array.from(digits, (d, i) => Number(d) * 10 ** (digits.length - 1 - i)).filter(Boolean);
  checkChoices(expand, (label) => sameValues(label.split(' + ').map(readInteger), terms));

  checkQuantity(math33('t3-largest'), Math.max(...promptNumbers(math33('t3-largest'), 4)));
  checkLabel(math33('t3-compare5'), sign(...promptNumbers(math33('t3-compare5'), 2)));
  const [a, b, c] = promptNumbers(math33('t3-sign-sum'), 3);
  checkLabel(math33('t3-sign-sum'), sign(a + b, c));
  checkArithmetic(math33, [
    ['t3-next', 1, (value) => value + 1],
    ['t3-add5', 2, (a, b) => a + b],
    ['t3-sub5', 2, subtract],
    ['t3-mental', 2, (a, b) => a + b],
    ['t3-missing5', 2, (addend, total) => total - addend],
    ['t3-rice', 2, subtract, 'kg']
  ]);
  assert.deepEqual(svgLabels(svgOf(math33('t3-rice'))).flatMap(({ label }) => numberList(label)),
    promptNumbers(math33('t3-rice'), 2), 'rice diagram weights match the prompt');
});

test('toan3-t3: carry and borrow distractors match their feedback', () => {
  const noBorrow = { vi: /quên (?:cộng|nhớ)/i, en: /forgot to borrow|never added the borrowed/i };
  const flipped = { vi: /lớn trừ chữ số bé/i, en: /smaller digit from the bigger/i };
  const add = math33('t3-add5');
  const [a, b] = promptNumbers(add, 2);
  checkDistractor(add, columnArithmetic(a, b, (x, y) => x + y, () => true),
    { vi: /không nhớ lần nào/i, en: /never carried/i });
  checkDistractor(add, columnArithmetic(a, b, (x, y) => x + y, (i) => i === 0),
    { vi: /quên nhớ 1 từ hàng đơn vị/i, en: /forgot to carry 1 from the ones/i });

  const sub = math33('t3-sub5');
  const [left, right] = promptNumbers(sub, 2);
  checkDistractor(sub, digitDifference(left, right), flipped);
  checkDistractor(sub, columnArithmetic(left, right, subtract, () => true), noBorrow);
  const rice = math33('t3-rice');
  checkDistractor(rice, columnArithmetic(...promptNumbers(rice, 2), subtract, () => true), noBorrow);
  const missing = math33('t3-missing5');
  const [addend, total] = promptNumbers(missing, 2);
  checkDistractor(missing, columnArithmetic(total, addend, subtract, () => true), noBorrow);
});

const centre = ({ cx, cy }) => [Number(cx), Number(cy)];
const anchor = ({ x, y }) => [Number(x), Number(y)];
const start = ({ x1, y1 }) => [Number(x1), Number(y1)];
const end = ({ x2, y2 }) => [Number(x2), Number(y2)];
const vector = (a, b) => [b[0] - a[0], b[1] - a[1]];
const length = (v) => Math.hypot(...v);
const distance = (a, b) => length(vector(a, b));
const degrees = (radians) => radians * 180 / Math.PI;
const clockwise = (a, b) => (degrees(Math.atan2(b[0] - a[0], a[1] - b[1])) + 360) % 360;

function clockTime(origin, hourHand, minuteHand) {
  const hourAngle = clockwise(origin, hourHand);
  const minuteAngle = clockwise(origin, minuteHand);
  const minute = Math.round(minuteAngle / 6) % 60;
  const hour = (Math.round((hourAngle - minute / 2) / 30) + 12) % 12;
  const angularError = (actual, expected) => (actual - expected + 540) % 360 - 180;
  near(angularError(minuteAngle, minute * 6), 0, 0.05, 'minute hand angle');
  near(angularError(hourAngle, hour * 30 + minute / 2), 0, 0.05, 'hour hand angle');
  return [hour, minute];
}

function drawnTimes(question) {
  const svg = svgOf(question);
  const dials = svgElements(svg, 'circle').filter(({ r }) => Number(r) >= 80 && Number(r) <= 100)
    .sort((a, b) => Number(a.cx) - Number(b.cx));
  return dials.map((dial) => {
    const origin = centre(dial);
    const hands = ['hand-hour', 'hand-minute'].map((name) => {
      const hand = only(withClass(svg, 'line', name).filter((line) => sameValues(start(line), origin)),
        `${question.id} needs ${name} from the dial centre`);
      assert.ok(distance(origin, end(hand)) > 0);
      return end(hand);
    });
    return clockTime(origin, ...hands);
  });
}

test('toan3-t4: analogue and digital clocks give the correct times', () => {
  const kem = math34('t3-clock-kem');
  const times = drawnTimes(kem);
  assert.deepEqual(times, [[8, 50]], 'clock with minutes to the hour');
  const [[hour, minute]] = times;
  checkLabel(kem, `${hour + 1} giờ kém ${60 - minute} phút`, `${60 - minute} minutes to ${hour + 1}`);

  const duration = math34('t3-clock-duration');
  const [first, second] = drawnTimes(duration);
  assert.deepEqual([first, second], [[3, 10], [3, 45]], 'start and finish times');
  const minutes = ([h, m]) => h * 60 + m;
  checkQuantity(duration, minutes(second) - minutes(first), { vi: 'phút', en: 'minutes' });

  const digital = math34('t3-clock-digital');
  const { label } = only(svgLabels(svgOf(digital)).filter(({ label }) => /^\d{2}:\d{2}$/.test(label)),
    'digital clock needs an HH:MM display');
  assert.ok(LANGS.every((lang) => digital.prompt[lang].includes(label)));
  const [h24, m] = label.split(':').map(Number);
  assert.deepEqual([h24, m], [19, 45]);
  checkLabel(digital, `${h24 - 12} giờ ${m} phút tối`, `${h24 - 12}:${m} in the evening`);
});

test('toan3-t4: calendar columns and answers match Gregorian dates', () => {
  const columns = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];
  const weekdays = {
    vi: ['Chủ nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'],
    en: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
  };
  const year = 2027, march = 2;
  for (const [id, month, day] of [['t3-cal-8', march, 8], ['t3-cal-apr', march + 1, 1]]) {
    const question = math34(id);
    const svg = svgOf(question);
    const labels = svgLabels(svg);
    const headers = labels.filter(({ label }) => columns.includes(label)).sort((a, b) => Number(a.x) - Number(b.x));
    assert.deepEqual(headers.map(({ label }) => label), columns, `${id} weekday headers`);
    const days = labelNumbers(svg);
    assert.deepEqual(days.map(({ label }) => Number(label)).sort(ascending),
      Array.from({ length: new Date(year, march + 1, 0).getDate() }, (_, i) => i + 1));
    for (const { label, x } of days) {
      const mondayFirst = (new Date(year, march, Number(label)).getDay() + 6) % 7;
      assert.equal(x, headers[mondayFirst].x, `${id} March ${label} is in ${columns[mondayFirst]}`);
    }
    const weekday = new Date(year, month, day).getDay();
    checkLabel(question, weekdays.vi[weekday], weekdays.en[weekday]);
  }
  const monthLengths = Array.from({ length: 12 }, (_, i) => new Date(year, i + 1, 0).getDate());
  const month30 = math34('t3-month30');
  checkQuantity(month30, monthLengths.filter((days) => days === promptNumbers(month30, 1)[0]).length,
    { vi: 'tháng', en: 'months' });
  const august = math34('t3-august');
  checkQuantity(august, monthLengths[promptNumbers(august, 1)[0] - 1], { vi: 'ngày', en: 'days' });
});

function rectContains(rect, [x, y]) {
  const left = Number(rect.x), top = Number(rect.y);
  return x >= left && x <= left + Number(rect.width) && y >= top && y <= top + Number(rect.height);
}

test('toan3-t4: count the wallet notes and recompute change, tickets, and tank capacity', () => {
  const money = { vi: 'đồng', en: 'dong' };
  const wallet = math34('t3-wallet');
  const svg = svgOf(wallet);
  const labels = labelNumbers(svg);
  const notes = withClass(svg, 'rect', 'note');
  assert.equal(notes.length, 5);
  assert.equal(labels.length, notes.length);
  const amounts = notes.map((note) =>
    readInteger(only(labels.filter((label) => rectContains(note, anchor(label))), 'one amount inside each note').label));
  assert.deepEqual(amounts.slice().sort(ascending), [2000, 2000, 5000, 10000, 20000]);
  checkQuantity(wallet, sum(amounts), money);

  const change = math34('t3-change');
  const changeSvg = svgOf(change);
  const note = only(withClass(changeSvg, 'rect', 'note'), 'one note used to pay');
  const [price, paid] = labelNumbers(changeSvg).map(({ label }) => readInteger(label));
  assert.equal(paid, promptNumbers(change, 1)[0]);
  const paidLabel = only(labelNumbers(changeSvg).filter((label) => rectContains(note, anchor(label))), 'amount paid');
  assert.equal(readInteger(paidLabel.label), paid);
  checkQuantity(change, paid - price, money);
  checkDistractor(change, columnArithmetic(paid, price, subtract, () => true),
    { vi: /quên nhớ 1/i, en: /forgot to borrow/i });
  checkDistractor(change, digitDifference(paid, price), { vi: /8 − 0/, en: /8 − 0/ });
  checkArithmetic(math34, [['t3-tickets', 2, multiply, money]]);

  const tanks = math34('t3-tanks');
  const tankSvg = svgOf(tanks);
  const count = withClass(tankSvg, 'rect', 'tank').length;
  const [perTank] = promptNumbers(tanks, 1);
  assert.equal(count, 4);
  assert.deepEqual(svgLabels(tankSvg).flatMap(({ label }) => numberList(label)), Array(count).fill(perTank));
  checkQuantity(tanks, count * perTank, 'l');
  checkDistractor(tanks, columnArithmetic(perTank, 0, (digit) => digit * count, (i) => i === 1),
    { vi: /quên nhớ 2/i, en: /forgot to carry the 2/i });
});

test('toan3-t4: recompute multiplication, exact division, and division with remainder', () => {
  checkArithmetic(math34, [
    ['t3-mul5', 2, multiply],
    ['t3-div5', 2, divide],
    ['t3-seedlings', 2, divide, { vi: 'cây', en: 'seedlings' }]
  ]);
  const mul = math34('t3-mul5');
  const [multiplicand, multiplier] = promptNumbers(mul, 2);
  const wrongProduct = (skip) => columnArithmetic(multiplicand, 0, (digit) => digit * multiplier, skip);
  checkDistractor(mul, wrongProduct(() => true), { vi: /quên nhớ cả hai/i, en: /forgot both carries/i });
  checkDistractor(mul, wrongProduct((i) => i === 0), { vi: /quên nhớ 2/i, en: /forgot to carry the 2/i });

  const rem = math34('t3-div-rem5');
  const [dividend, divisor] = promptNumbers(rem, 2);
  const quotient = Math.floor(dividend / divisor);
  checkChoices(rem, (label, lang) => {
    const parts = label.split(lang === 'vi' ? /\s+dư\s+/ : /\s+r\s+/);
    return parts.length === 2 && parts.every((part) => new RegExp(`^${INTEGER}$`).test(part)) &&
      sameValues(parts.map(readInteger), [quotient, dividend % divisor]);
  });

  const verify = math34('t3-check-div');
  const [total, by, given] = promptNumbers(verify, 3);
  assert.equal(total / by, given, 'the stated quotient is correct');
  checkChoices(verify, (label) => {
    const factors = label.split(' × ').map(readInteger);
    return sameValues(factors, [given, by]) && product(factors) === total;
  });
});

function checkBorrowed(examId, lesson, refs) {
  const resolved = items(get(examId)).filter((item) => item.lesson);
  assert.deepEqual(Array.from(resolved, ({ key }) => key).sort(), refs.map((ref) => `${lesson}/${ref}`).sort());
  const steps = KL.lessons[lesson].steps;
  const source = [...steps.practice.questions, ...steps.apply.questions];
  for (const { key, question } of resolved) {
    assert.equal(question?.type, 'mcq', key);
    assert.equal(question, source.find(({ id }) => key === `${lesson}/${id}`), key);
  }
}

test('toan3-t4: both borrowed clock MCQs resolve and have the correct times', () => {
  checkBorrowed('toan3-t4', 'm3-clock', ['p-read', 'a-film']);
  const read = math34('m3-clock/p-read');
  const svg = svgOf(read);
  const dial = only(svgElements(svg, 'circle').filter(({ r, stroke }) => Number(r) >= 100 && stroke === INK),
    'borrowed clock dial');
  const hands = svgElements(svg, 'line').filter((line) => sameValues(start(line), centre(dial)))
    .sort((a, b) => distance(centre(dial), end(a)) - distance(centre(dial), end(b)));
  assert.equal(hands.length, 2);
  const [hour, minute] = clockTime(centre(dial), ...hands.map(end));
  checkLabel(read, `${hour} giờ ${minute} phút`, `${hour}:${String(minute).padStart(2, '0')}`);

  const film = math34('m3-clock/a-film');
  const [startHour, hours, minutes] = promptNumbers(film, 3);
  checkLabel(film, `Hết lúc ${startHour + hours} giờ ${minutes} phút chiều`,
    `It ends at ${startHour + hours}:${minutes} p.m.`);
});

// Match table cells to their column headings by the drawn x coordinate.
function tableValues(question, isHeading, isValue, count) {
  const labels = svgLabels(svgOf(question));
  const headings = labels.filter(({ label }) => isHeading.test(label));
  const values = labels.filter(({ label }) => isValue.test(label));
  assert.equal(headings.length, count, `${question.id} needs ${count} headings`);
  assert.equal(values.length, count, `${question.id} needs ${count} cells`);
  const rows = headings.map((heading) => {
    const cell = only(values.filter(({ x }) => x === heading.x), `${question.id} cell for ${heading.label}`);
    assert.ok(Number(cell.y) > Number(heading.y), `${question.id} cell is below its heading`);
    return [heading.label, numberList(cell.label)[0]];
  });
  assert.equal(new Set(rows.map(([heading]) => heading)).size, count, `${question.id} has distinct headings`);
  return Object.fromEntries(rows);
}

test('toan3-t5: read the tree tables, count tally lines, and count blue toys', () => {
  const trees = (id) => tableValues(math35(id), /^3[A-D]$/, /^\d+$/, 4);
  const counts = trees('t3-trees-most');
  const largest = Math.max(...Object.values(counts));
  const [classId] = only(Object.entries(counts).filter(([, count]) => count === largest), 'class with most trees');
  checkLabel(math35('t3-trees-most'), `Lớp ${classId}`, `Class ${classId}`);
  const treeUnit = { vi: 'cây', en: 'trees' };
  checkQuantity(math35('t3-trees-total'), sum(Object.values(trees('t3-trees-total'))), treeUnit);
  const difference = trees('t3-trees-diff');
  const classes = math35('t3-trees-diff').prompt.vi.match(/\b3[A-D]\b/g);
  checkQuantity(math35('t3-trees-diff'), difference[classes[0]] - difference[classes[1]], treeUnit);

  const tally = math35('t3-tally');
  const rows = Array.from(svgOf(tally).matchAll(/<g\b([^>]*)>(.*?)<\/g>/g), ([, attrs, body]) =>
    [attributes(attrs), body]).filter(([attrs]) => hasClass(attrs, 'tally-row'));
  assert.equal(rows.length, 3);
  const marks = Object.fromEntries(rows.map(([attrs, body]) =>
    [attrs['data-color'], withClass(body, 'line', 'tally').length]));
  assert.deepEqual(marks, { red: 6, blue: 8, yellow: 4 });
  checkQuantity(tally, marks.blue, { vi: 'bạn', en: 'children' });

  const toys = math35('t3-toys');
  const toySvg = svgOf(toys);
  const balls = withClass(toySvg, 'circle', 'toy');
  const cubes = withClass(toySvg, 'rect', 'toy');
  assert.equal(balls.length + cubes.length, 10);
  assert.deepEqual([balls, cubes].map((shapes) => shapes.filter((toy) => toy['data-color'] === 'blue').length), [2, 4]);
  checkQuantity(toys, [...balls, ...cubes].filter((toy) => toy['data-color'] === 'blue').length);
});

function colorsOfMarbles(question) {
  return withClass(svgOf(question), 'circle', 'marble').map(({ 'data-color': color, fill }) => {
    assert.equal(fill, { red: '#ef4444', blue: '#3b82f6' }[color], `${question.id} marble fill`);
    return color;
  });
}

test('toan3-t5: certain, impossible, and possible events follow from the marbles', () => {
  for (const [id, target, contents] of [
    ['t3-certain', 'red', ['red', 'red', 'red', 'red', 'red']],
    ['t3-impossible', 'yellow', ['blue', 'blue', 'red', 'red', 'red']],
    ['t3-possible', 'blue', ['blue', 'blue', 'red', 'red', 'red']]
  ]) {
    const question = math35(id);
    const colors = colorsOfMarbles(question);
    assert.deepEqual(colors.slice().sort(), contents, id);
    const matching = colors.filter((color) => color === target).length;
    const labels = matching === 0 ? ['Không thể', 'Impossible']
      : matching === colors.length ? ['Chắc chắn', 'Certain'] : ['Có thể', 'Possible'];
    checkLabel(question, ...labels);
  }
});

test('toan3-t5: place value, ordering, operations, and measurements', () => {
  const read = math35('t3-read-num');
  const number = promptNumbers(read, 1)[0];
  checkChoices(read, (label, lang) => readNumberWords(label, lang) === number);

  const order = math35('t3-order5');
  const sorted = promptNumbers(order, 3).sort(ascending);
  checkChoices(order, (label) => sameValues(label.split(/;\s*/).map(readInteger), sorted));
  checkArithmetic(math35, [
    ['t3-prev', 1, (a) => a - 1],
    ['t3-expr', 3, (a, b, c) => a + b * c],
    ['t3-notebooks', 2, divide, { vi: 'gói', en: 'packs' }]
  ]);

  const area = math35('t3-area-review');
  const areaSvg = svgOf(area);
  const [l, w] = svgLabels(areaSvg).flatMap(({ label }) => numberList(label));
  const rectangle = only(svgElements(areaSvg, 'rect').filter(({ stroke }) => stroke === BLUE), area.id);
  assert.equal(Number(rectangle.width) * w, Number(rectangle.height) * l, 'rectangle to scale');
  checkQuantity(area, l * w, 'cm²');

  const square = math35('t3-square-review');
  const squareSvg = svgOf(square);
  const side = only(svgLabels(squareSvg).flatMap(({ label }) => numberList(label)), square.id);
  const shape = only(svgElements(squareSvg, 'rect').filter(({ stroke }) => stroke === BLUE), square.id);
  assert.equal(shape.width, shape.height);
  checkQuantity(square, 4 * side, 'cm');

  const bottles = math35('t3-bottles');
  const bottleSvg = svgOf(bottles);
  const count = withClass(bottleSvg, 'path', 'bottle').length;
  const volumes = svgLabels(bottleSvg).flatMap(({ label }) => numberList(label));
  assert.equal(count, 3);
  assert.deepEqual(volumes, Array(count).fill(500));
  checkQuantity(bottles, count * volumes[0], 'ml');
});

test('toan3-t5: the borrowed fruit table has the correct morning apple count', () => {
  checkBorrowed('toan3-t5', 'm3-data-tables', ['p-apple']);
  const question = math35('m3-data-tables/p-apple');
  const labels = svgLabels(svgOf(question));
  const apples = only(labels.filter(({ label }) => label === 'Táo'), 'apples row');
  const morning = only(labels.filter(({ label }) => label === 'Sáng'), 'morning column');
  const column = labelNumbers(svgOf(question)).filter(({ x }) => x === morning.x);
  const cell = column.sort((a, b) => Math.abs(Number(a.y) - Number(apples.y)) -
    Math.abs(Number(b.y) - Number(apples.y)))[0];
  assert.ok(cell, 'needs a morning column of counts');
  checkQuantity(question, Number(cell.label), { vi: 'quả', en: 'apples' });
});

function checkKeywords(questionFor, checks) {
  for (const [id, vi, en] of checks) {
    checkChoices(questionFor(id), (label, lang) => (lang === 'vi' ? vi : en).test(label));
  }
}

function textLabel(svg, label) {
  return only(svgLabels(svg).filter((text) => text.label === label), `figure needs one "${label}" label`);
}

function numberedBadges(svg, count) {
  const badges = withClass(svg, 'circle', 'badge').sort((a, b) => Number(a['data-n']) - Number(b['data-n']));
  assert.deepEqual(badges.map(({ 'data-n': n }) => Number(n)), Array.from({ length: count }, (_, i) => i + 1));
  for (const badge of badges) {
    const text = textLabel(svg, badge['data-n']);
    assert.ok(distance(centre(badge), anchor(text)) < Number(badge.r), `label inside badge ${badge['data-n']}`);
  }
  return badges;
}

function leaderTip(svg, badge) {
  const leader = only(svgElements(svg, 'line').filter((element) =>
    distance(start(element), centre(badge)) <= Number(badge.r) + 2), `badge ${badge['data-n']} needs one leader`);
  return end(leader);
}

const interpolate = (a, b, t) => a.map((value, i) => value + (b[i] - value) * t);
const dot = (a, b) => sum(a.map((value, i) => value * b[i]));
const cross = ([a, b], [c, d]) => a * d - b * c;

function distanceToSegment(point, a, b) {
  const along = vector(a, b);
  const squaredLength = dot(along, along);
  if (squaredLength === 0) return distance(point, a);
  const fraction = dot(vector(a, point), along) / squaredLength;
  return distance(point, interpolate(a, b, Math.max(0, Math.min(1, fraction))));
}

function pathCommands(d) {
  return Array.from(d.matchAll(/([A-Za-z])([^A-Za-z]*)/g), ([, command, args]) =>
    [command, (args.match(/-?\d+(?:\.\d+)?/g) || []).map(Number)]);
}

// Sample the straight and cubic segments used by the labelled organ and landform paths.
function pathPolylines(d) {
  const lines = [];
  let line;
  for (const [command, args] of pathCommands(d)) {
    if (command === 'M') {
      line = [args];
      lines.push(line);
    } else if (command === 'L') {
      line.push(args);
    } else if (command === 'Z') {
      line.push(line[0]);
    } else {
      assert.equal(command, 'C', `unsupported diagram path: ${d}`);
      const [a, b, c, e] = [line.at(-1), args.slice(0, 2), args.slice(2, 4), args.slice(4)];
      for (let i = 1; i <= 40; i++) {
        const t = i / 40;
        const ab = interpolate(a, b, t), bc = interpolate(b, c, t), ce = interpolate(c, e, t);
        line.push(interpolate(interpolate(ab, bc, t), interpolate(bc, ce, t), t));
      }
    }
  }
  return lines;
}

function segments(points) {
  return points.slice(1).map((point, i) => [points[i], point]);
}

function pathDistance(point, path) {
  return Math.min(...pathPolylines(path.d).flatMap((line) =>
    segments(line).map(([a, b]) => distanceToSegment(point, a, b))));
}

function insidePath(point, path) {
  const [x, y] = point;
  const crossings = pathPolylines(path.d).flatMap(segments).filter(([[ax, ay], [bx, by]]) =>
    (ay > y) !== (by > y) && x < ax + (bx - ax) * (y - ay) / (by - ay));
  return crossings.length % 2 === 1 || pathDistance(point, path) <= Number(path['stroke-width'] ?? 0) / 2 + 0.1;
}

test('tnxh3-t3: circulation badges point to the heart and a blood vessel', () => {
  const failures = [];
  for (const id of ['n3-circ-1', 'n3-circ-2']) {
    const svg = svgOf(nature3(id));
    const [one, two] = numberedBadges(svg, 2);
    const heart = only(withClass(svg, 'path', 'heart'), 'one heart');
    const [[, [heartX]]] = pathCommands(heart.d);
    const body = only(svgElements(svg, 'circle').filter(({ r }) => r === '32'), 'body midline from the head');
    assert.equal(Number(body.cx), 200);
    assert.ok(heartX > Number(body.cx), 'heart centre is on the person’s left');
    assert.ok(insidePath(leaderTip(svg, one), heart), `${id} badge 1 ends on the heart`);
    const tip = leaderTip(svg, two);
    const gap = Math.min(...withClass(svg, 'path', 'vessel').map((path) =>
      pathDistance(tip, path) - Number(path['stroke-width']) / 2));
    if (gap > 0.1) failures.push(`${id} badge 2 ends at (${tip.join(', ')}), ${gap.toFixed(1)} px from the nearest vessel stroke`);
  }
  const svg = svgOf(nature3('n3-heart-arrow'));
  const heart = only(withClass(svg, 'path', 'heart'), 'one heart');
  const tip = arrowTip(svg);
  const arrow = only(svgElements(svg, 'path').filter(({ stroke }) => stroke === RED), 'one red heart arrow');
  const gap = pathDistance(tip, heart) - (Number(heart['stroke-width']) + Number(arrow['stroke-width'])) / 2;
  if (!insidePath(tip, heart) && gap > 0.1) {
    failures.push(`n3-heart-arrow tip at (${tip.join(', ')}) is ${gap.toFixed(1)} px from the heart after accounting for both strokes`);
  }
  assert.deepEqual(failures, []);
});

test('tnxh3-t3: nervous-system badges point to the brain, spinal cord, and nerve', () => {
  const svg = svgOf(nature3('n3-nerve-2'));
  const [one, two, three] = numberedBadges(svg, 3);
  const brain = only(withClass(svg, 'path', 'brain'), 'one brain');
  const cord = only(withClass(svg, 'line', 'cord'), 'one spinal cord');
  const nerve = only(withClass(svg, 'path', 'nerve'), 'one outline of the nerves');
  const checks = [
    [1, insidePath(leaderTip(svg, one), brain), 'brain'],
    [2, distanceToSegment(leaderTip(svg, two), start(cord), end(cord)) <= Number(cord['stroke-width']) / 2, 'spinal cord'],
    [3, pathDistance(leaderTip(svg, three), nerve) <= Number(nerve['stroke-width']) / 2 + 0.1, 'nerve']
  ];
  assert.deepEqual(checks.filter(([, aligned]) => !aligned).map(([n, , part]) => `badge ${n} misses the ${part}`), []);
});

test('tnxh3-t3: the answer key matches circulation, nerves, and healthy habits', () => {
  checkKeywords(nature3, [
    ['n3-circ-1', /^Tim$/, /heart/i],
    ['n3-circ-2', /^Mạch máu$/, /^Blood vessels$/i],
    ['n3-circ-parts', /tim và các mạch máu/i, /heart and blood vessels/i],
    ['n3-heart-arrow', /^Tim$/, /heart/i],
    ['n3-heart-job', /co bóp.*đẩy máu/i, /squeezes.*push blood/i],
    ['n3-pulse', /đếm.*mạch/i, /count the pulse/i],
    ['n3-run', /^Nhanh hơn$/, /^Faster$/i],
    ['n3-circ-good', /thể thao vừa sức/i, /exercise that suits you/i],
    ['n3-tight', /máu khó đi qua/i, /blood cannot flow easily/i],
    ['n3-nerve-2', /^Tuỷ sống$/i, /spinal cord/i],
    ['n3-nerve-parts', /não.*tuỷ sống.*dây thần kinh/i, /brain.*spinal cord.*nerves/i],
    ['n3-brain-safe', /hộp sọ/i, /skull/i],
    ['n3-hot-cup', /^Cơ quan thần kinh$/i, /^The nervous system$/i],
    ['n3-nerve-which', /^Tuỷ sống$/i, /spinal cord/i],
    ['n3-night', /^Bạn A.*đi ngủ đúng giờ/i, /^A,.*sleep on time/i],
    ['n3-helmet', /che chở đầu và não/i, /protects the head and brain/i],
    ['n3-study-rest', /học xen kẽ với nghỉ ngơi/i, /mix study with rest/i]
  ]);
});

function globeGeometry(question) {
  const svg = svgOf(question);
  const globe = only(svgElements(svg, 'circle').filter(({ r }) => Number(r) >= 80), 'one globe');
  const [cx, cy] = centre(globe);
  const r = Number(globe.r);
  const equator = only(withClass(svg, 'line', 'equator'), 'one equator');
  assert.deepEqual([start(equator), end(equator)], [[cx - r, cy], [cx + r, cy]], `${question.id} equator is a diameter`);
  return { svg, cx, cy, r };
}

test('tnxh3-t4: five symmetric climate bands and Viet Nam’s position', () => {
  globeGeometry(nature4('n3-equator'));
  for (const id of ['n3-zones', 'n3-vn-hemi']) {
    const question = nature4(id);
    const { svg, cx, cy, r } = globeGeometry(question);
    const zones = withClass(svg, 'path', 'zone');
    assert.deepEqual(zones.map((zone) => zone['data-zone']), ['cold', 'temperate', 'hot', 'temperate', 'cold']);
    const bounds = zones.map(({ d }) => {
      const [[move, [leftTop, top]], [line, [rightTop, sameTop]], [arc, [...lowerArc]],
        [bottomLine, [leftBottom, bottom]]] = pathCommands(d);
      assert.deepEqual([move, line, arc, bottomLine], ['M', 'L', 'A', 'L']);
      assert.equal(top, sameTop);
      assert.equal(bottom, lowerArc.at(-1));
      assert.ok(bottom > top);
      for (const [x, y] of [[leftTop, top], [rightTop, top], [leftBottom, bottom], lowerArc.slice(-2)]) {
        near(distance([cx, cy], [x, y]), r, 0.02, 'band corner lies on the globe');
      }
      return [top, bottom];
    });
    for (const [i, [top, bottom]] of bounds.entries()) {
      near(top, i === 0 ? cy - r : bounds[i - 1][1], 0.01, `zone ${i + 1} begins at the previous boundary`);
      near(top + bounds.at(-i - 1)[1], 2 * cy, 0.01, `zone ${i + 1} mirrors across the equator`);
      assert.ok(bottom > top);
    }
    if (id === 'n3-zones') {
      checkQuantity(question, zones.length, { vi: 'đới', en: 'zones' });
    } else {
      const [x, y] = centre(only(withClass(svg, 'circle', 'vietnam'), 'one Viet Nam dot'));
      assert.ok(y < cy, 'Viet Nam is north of the equator');
      assert.ok(y > bounds[2][0] && y < bounds[2][1] && distance([cx, cy], [x, y]) < r,
        'Viet Nam is inside the hot band');
      checkLabel(question, 'Bán cầu Bắc', 'The Northern Hemisphere');
    }
  }
});

test('tnxh3-t4: map positions and the compass needle agree with cardinal directions', () => {
  const map = nature4('n3-map');
  const svg = svgOf(map);
  const market = only(withClass(svg, 'rect', 'market'), 'one market');
  const [home, school] = ['#fef3c7', '#dbeafe'].map((fill) =>
    only(svgElements(svg, 'rect').filter((rect) => rect.fill === fill), `one building with fill ${fill}`));
  assert.ok(Number(market.x) > Number(home.x) + Number(home.width), 'market is east of home');
  assert.ok(Number(school.y) + Number(school.height) < Number(home.y), 'school is north of home');
  const compass = svgOf(nature4('n3-compass'));
  const [pole, right, left] = pathCommands(only(withClass(compass, 'path', 'needle-red'), 'one red needle').d)
    .slice(0, 3).map(([, coords]) => coords);
  const hub = interpolate(right, left, 0.5);
  assert.equal(pole[0], hub[0]);
  assert.ok(pole[1] < hub[1], 'red compass tip points up');
  checkLabel(map, 'Phía Đông', 'East');
  checkLabel(nature4('n3-compass'), 'Phương Bắc', 'North');
});

test('tnxh3-t4: the answer key matches health, compass, and climate concepts', () => {
  checkKeywords(nature4, [
    ['n3-smoke-heart', /hại cả tim và mạch máu/i, /harms the heart and vessels/i],
    ['n3-passive', /^Có.*hít phải khói/i, /^Yes.*breathing.*smoke/i],
    ['n3-alcohol', /tiêu hoá, tuần hoàn và thần kinh/i, /digestion, circulation and nerves/i],
    ['n3-stranger', /từ chối và báo ngay/i, /say no and tell/i],
    ['n3-organs-abc', /^Hình B$/, /^Picture B$/],
    ['n3-blood-food', /máu chảy trong mạch máu/i, /blood carries.*blood vessels/i],
    ['n3-sunrise', /Đông/i, /^East$/i],
    ['n3-arms', /Bắc/i, /^North$/i],
    ['n3-sunset', /Tây/i, /^West$/i],
    ['n3-globe', /mô hình thu nhỏ.*Trái Đất/i, /small model.*Earth/i],
    ['n3-equator', /xích đạo/i, /equator/i],
    ['n3-vn-zone', /^Đới nóng$/i, /^The hot zone$/i],
    ['n3-pole-cold', /nắng chiếu xiên/i, /sunlight comes in at a slant/i],
    ['n3-bear', /^Đới lạnh$/i, /cold zone/i]
  ]);
});

test('tnxh3-t5: count the eight planets and locate Earth by the red arrow', () => {
  const question = nature5('n3-third');
  const svg = svgOf(question);
  const planets = withClass(svg, 'circle', 'planet').sort((a, b) => Number(a.cx) - Number(b.cx));
  assert.deepEqual(planets.map((planet) => Number(planet['data-order'])), [1, 2, 3, 4, 5, 6, 7, 8]);
  assert.ok(planets.slice(1).every(({ cx }, i) => Number(cx) > Number(planets[i].cx)));
  const [x, y] = arrowTip(svg);
  const index = planets.findIndex(({ cx, cy, r }) => Number(cx) === x && y < Number(cy) - Number(r));
  assert.equal(index + 1, 3);
  checkLabel(question, 'Thứ ba', 'The third');
});

test('tnxh3-t5: the three landform leaders identify the mountain, hill, and plain', () => {
  const question = nature5('n3-landform-2');
  const svg = svgOf(question);
  const [one, two, three] = numberedBadges(svg, 3);
  const mountain = only(withClass(svg, 'path', 'mountain'), 'one mountain');
  const hill = only(withClass(svg, 'path', 'hill'), 'one hill');
  const plain = only(withClass(svg, 'rect', 'plain'), 'one plain');
  checkLabel(question, 'Đồi', 'A hill');
  assert.ok(insidePath(leaderTip(svg, one), mountain), 'landform badge 1 ends on the mountain');
  assert.ok(rectContains(plain, leaderTip(svg, three)), 'landform badge 3 ends on the plain');
  const tip = leaderTip(svg, two);
  assert.ok(insidePath(tip, hill),
    `landform badge 2 ends at (${tip.join(', ')}), ${pathDistance(tip, hill).toFixed(1)} px from the hill outline`);
});

test('tnxh3-t5: the spin arrow is anticlockwise and the three day/night MCQs resolve', () => {
  const svg = svgOf(nature5('n3-earth-moves'));
  const spin = only(withClass(svg, 'path', 'spin'), 'one Earth spin arc');
  const [, [command, [, , , , sweep, x, y]]] = pathCommands(spin.d);
  assert.equal(command, 'A');
  assert.equal(sweep, 0, 'sweep flag for anticlockwise motion in screen coordinates');
  assert.deepEqual(arrowTip(svg, spin.stroke), [x, y], 'arrowhead at the end of the spin arc');
  checkBorrowed('tnxh3-t5', 's3-day-night', ['p-cause', 'p-error', 'p-noon']);
  checkKeywords(nature5, [
    ['s3-day-night/p-cause', /tự quay quanh trục/i, /spins on its own axis/i],
    ['s3-day-night/p-error', /quay sang nửa không có nắng/i, /turns to the half with no sunlight/i],
    ['s3-day-night/p-noon', /nửa đêm/i, /midnight/i],
    ['n3-land-water', /biển và đại dương/i, /seas and oceans/i],
    ['n3-mountain', /cao hơn.*đỉnh nhọn.*sườn dốc/i, /higher.*pointed top.*steep sides/i],
    ['n3-plain', /^Đồng bằng$/i, /^A plain$/i],
    ['n3-plateau', /cao nguyên ở cao hơn/i, /plateau is much higher/i],
    ['n3-river-lake', /^Chỗ B$/, /^B$/],
    ['n3-planet', /một hành tinh/i, /^A planet$/i],
    ['n3-earth-moves', /tự quay.*quay quanh Mặt Trời/i, /spins.*goes round the Sun/i],
    ['n3-spin-dir', /từ tây sang đông/i, /from west to east/i],
    ['n3-moon', /^Quay quanh Trái Đất$/i, /round the Earth/i],
    ['n3-north-to-eq', /lạnh.*ôn hoà.*nóng/i, /cold.*temperate.*hot/i],
    ['n3-back-sun', /Tây/i, /^West$/i]
  ]);
});

function probability(label, lang) {
  const source = label.replace(lang === 'vi' ? /^Lớn hơn / : /^More than /, '');
  const fraction = /^(\d+)\s*\/\s*(\d+)$/.exec(source);
  if (fraction) {
    assert.ok(Number(fraction[2]) > 0, `positive denominator in "${label}"`);
    return Number(fraction[1]) / Number(fraction[2]);
  }
  assert.match(source, lang === 'vi' ? /^\d+(?:,\d+)?%?$/ : /^\d+(?:\.\d+)?%?$/, `probability option "${label}"`);
  return Number(source.replace('%', '').replace(',', '.')) / (source.endsWith('%') ? 100 : 1);
}

function checkProbability(question, satisfies) {
  checkChoices(question, (label, lang) => {
    const value = probability(label, lang);
    const lowerBound = /^(?:Lớn hơn|More than) /.test(label);
    return !lowerBound && satisfies(value);
  });
}

function checkSidesToScale(measured, lengths, id) {
  const scale = sum(measured) / sum(lengths);
  assert.ok(scale > 0, id);
  for (const [i, expected] of lengths.entries()) {
    near(measured[i], expected * scale, expected * scale * 0.01, `${id} side ${i + 1}`);
  }
}

function pointsOf({ points }) {
  return points.trim().split(/\s+/).map((pair) => pair.split(',').map(Number));
}

function triangleSides([a, b, c]) {
  return [distance(a, b), distance(b, c), distance(c, a)];
}

function angleAt(before, vertex, after) {
  const a = distance(before, vertex), b = distance(after, vertex), c = distance(before, after);
  assert.ok(a > 0 && b > 0 && c > 0, 'angle needs three distinct vertices');
  return degrees(Math.acos((a ** 2 + b ** 2 - c ** 2) / (2 * a * b)));
}

function assertOnLine(point, a, b, context, tolerance = 0.05) {
  const direction = vector(a, b);
  assert.ok(length(direction) > 0, context);
  near(Math.abs(cross(direction, vector(a, point))) / length(direction), 0, tolerance, context);
}

function assertPerpendicular([a, b], [c, d], context) {
  const u = vector(a, b), v = vector(c, d);
  assert.ok(length(u) > 0 && length(v) > 0, context);
  near(degrees(Math.acos(dot(u, v) / (length(u) * length(v)))), 90, 0.05, context);
}

test('toan7-t3: the spinner has five equal, adjoining sectors and the requested probabilities', () => {
  const die = [1, 2, 3, 4, 5, 6];
  for (const id of ['m7-p-spinner', 'm7-ev-spinner']) {
    const question = math73(id);
    const svg = svgOf(question);
    const sectors = withClass(svg, 'path', 'sector');
    assert.equal(sectors.length, 5);
    const drawnNumbers = labelNumbers(svg).map(({ label }) => Number(label));
    assert.deepEqual(drawnNumbers, [1, 2, 3, 4, 5]);
    const hub = centre(only(svgElements(svg, 'circle'), 'spinner hub'));
    const arcs = sectors.map(({ d }) => {
      const [[move, origin], [line, left], [arc, [rx, ry, rotation, large, sweep, x, y]], [close]] = pathCommands(d);
      const right = [x, y];
      assert.deepEqual([move, line, arc, close], ['M', 'L', 'A', 'Z']);
      assert.deepEqual(origin, hub);
      assert.deepEqual([ry, rotation, large, sweep], [rx, 0, 0, 1]);
      near(distance(hub, left), rx, 0.02, 'sector start on circle');
      near(distance(hub, right), rx, 0.02, 'sector end on circle');
      near((clockwise(hub, right) - clockwise(hub, left) + 360) % 360, 360 / sectors.length, 0.05, 'sector angle');
      return [left, right];
    });
    for (const [i, [, right]] of arcs.entries()) {
      assert.deepEqual(right, arcs[(i + 1) % arcs.length][0], `sector ${i + 1} shares its next boundary`);
    }
    if (id === 'm7-p-spinner') {
      const [count, target] = promptNumbers(question, 2);
      assert.equal(count, sectors.length);
      checkProbability(question, (p) => p === drawnNumbers.filter((n) => n === target).length / count);
    } else {
      const [limit] = promptNumbers(question, 1);
      assert.equal(drawnNumbers.filter((n) => n > limit).length, 0);
      checkLabel(question, 'Biến cố không thể', 'Impossible');
    }
  }
  const groups = math73('m7-p-groups');
  const [slips] = promptNumbers(groups, 5);
  for (const [question, expected] of [
    [math73('m7-p-die'), 1 / die.length],
    [math73('m7-p-streak'), 1 / 2],
    [math73('m7-p-even'), die.filter((n) => n % 2 === 0).length / die.length],
    [groups, 1 / slips],
    [math73('m7-p-sure'), die.length / die.length]
  ]) checkProbability(question, (p) => p === expected);
  checkProbability(math73('m7-p-not'), (p) => p < 0 || p > 1);

  const marbles = math73('m7-p-marbles');
  const colors = colorsOfMarbles(marbles).sort();
  assert.deepEqual(colors, ['blue', 'red', 'red', 'red', 'red']);
  assert.ok(colors.filter((color) => color === 'red').length > colors.filter((color) => color === 'blue').length);
  checkLabel(marbles, 'Lấy được bi đỏ', 'Getting a red marble');
});

test('toan7-t3: event classifications follow from the possible outcomes', () => {
  const die = [1, 2, 3, 4, 5, 6];
  const events = {
    0: ['Biến cố không thể', 'Impossible'],
    1: ['Biến cố chắc chắn', 'Certain']
  };
  const sure = math73('m7-ev-sure');
  const [count, ...cards] = promptNumbers(sure, 6);
  assert.equal(cards.length, count);
  const seven = math73('m7-ev-seven');
  const twelve = math73('m7-ev-twelve');
  const diceSums = die.flatMap((a) => die.map((b) => a + b));
  for (const [question, outcomes, predicate] of [
    [sure, cards, (n) => n % 2 === 0],
    [seven, die, (n) => n === promptNumbers(seven, 1)[0]],
    [twelve, diceSums, (n) => n === promptNumbers(twelve, 1)[0]]
  ]) {
    const chance = outcomes.filter(predicate).length / outcomes.length;
    checkLabel(question, ...(events[chance] || ['Biến cố ngẫu nhiên', 'Random']));
  }
  const choices = [
    { vi: /^Tung đồng xu.*mặt ngửa/, en: /coin lands heads/, probability: 1 / 2 },
    { vi: /^Gieo xúc xắc/, en: /dice shows/, probability: die.filter((n) => n < 7).length / die.length },
    { vi: /^Hộp toàn bi xanh/, en: /only blue marbles/, probability: Number('blue' === 'red') }
  ];
  checkChoices(math73('m7-ev-which'), (label, lang) => {
    const { probability: chance } = only(choices.filter((entry) => entry[lang].test(label)), label);
    return chance > 0 && chance < 1;
  });
});

const opposite = (vertices, vertex) => Array.from(vertices).filter((name) => name !== vertex).join('');
const byValue = (entries) => Object.entries(entries).sort(([, a], [, b]) => a - b).map(([key]) => key);
const anglesInPrompt = (question) => Array.from(question.prompt.vi.matchAll(/∠[A-Z]+\s*=\s*(\d+)°/g),
  ([, angle]) => Number(angle));

test('toan7-t3: triangular side lengths and opposite angles agree with the answer key', () => {
  const triangle = math73('m7-tri-angle');
  const svg = svgOf(triangle);
  const points = pointsOf(only(withClass(svg, 'polygon', 'tri'), 'one triangle'));
  const [a, b, c] = points;
  assert.equal(points.length, 3);
  const expected = promptNumbers(triangle, 3);
  assert.deepEqual(svgLabels(svg).flatMap(({ label }) => numberList(label)).sort(ascending), expected.slice().sort(ascending));
  checkSidesToScale(triangleSides(points), expected, triangle.id);
  const angles = { A: angleAt(b, a, c), B: angleAt(a, b, c), C: angleAt(a, c, b) };
  const largest = byValue(angles).at(-1);
  assert.equal(largest, 'A');
  checkLabel(triangle, `∠${largest}`);

  const side = math73('m7-tri-side');
  const [m, n] = anglesInPrompt(side);
  const p = 180 - m - n;
  assert.equal(p, 60);
  checkLabel(side, opposite('MNP', byValue({ M: m, N: n, P: p }).at(-1)));
  checkLabel(math73('m7-tri-right'), opposite('ABC', 'A'));

  const order = math73('m7-tri-order');
  const [de, ef, df] = promptNumbers(order, 3);
  checkLabel(order, byValue({ D: ef, E: df, F: de }).map((name) => `∠${name}`).join(' < '));

  const iso = math73('m7-tri-iso');
  const [baseAngle] = promptNumbers(iso, 1);
  checkLabel(iso, `AB ${sign(baseAngle, 180 - 2 * baseAngle)} BC`);
});

test('toan7-t3: AH is perpendicular to the canal bank and the shortest drawn path', () => {
  const question = math73('m7-canal');
  const svg = svgOf(question);
  const lines = svgElements(svg, 'line');
  const bank = only(lines.filter(({ stroke }) => stroke === BLUE), 'canal bank d');
  const a = centre(only(svgElements(svg, 'circle'), 'point A'));
  const paths = ['H', 'M', 'N'].map((label) => {
    const { x } = textLabel(svg, label);
    const segment = only(lines.filter((line) => line.x2 === x && sameValues(start(line), a)), `path A${label}`);
    assertOnLine(end(segment), start(bank), end(bank), `${label} lies on d`);
    return segment;
  });
  assertPerpendicular([a, end(paths[0])], [start(bank), end(bank)], 'AH ⟂ d');
  const [ah, am, an] = paths.map((path) => distance(a, end(path)));
  assert.ok(ah < am && ah < an, 'AH is shortest');
  checkLabel(question, 'Đường AH', 'Path AH');
  checkLabel(math73('m7-perp'), `AH ${sign(ah, am)} AM`);
  checkKeywords(math73, [
    ['m7-distance', /độ dài đoạn vuông góc AH/i, /length of the perpendicular AH/i]
  ]);
  const oblique = math73('m7-oblique');
  const [minimum] = promptNumbers(oblique, 1);
  checkChoices(oblique, (label) => numberList(label)[0] > minimum);
});

function writtenProblem(examId, id) {
  return only(get(examId).written.filter((problem) => problem.id === id), `${examId} written ${id}`);
}

function checkWritten(examId, id, expected) {
  const { solution } = writtenProblem(examId, id);
  for (const lang of LANGS) {
    const terms = Array.from(solution[lang].matchAll(/\*\*([^*]+)\*\*/g), ([, label]) => label);
    let previous = -1;
    for (const answer of expected) {
      const match = answer instanceof RegExp ? answer : answer[lang];
      const index = terms.findIndex((term) => match.test(term));
      assert.equal(terms.filter((term) => match.test(term)).length, 1,
        `${examId} ${id} (${lang}) needs one highlighted ${match}; got ${terms.join(' | ')}`);
      assert.ok(index > previous, `${examId} ${id} (${lang}) has ${match} out of order`);
      previous = index;
    }
  }
}

const exact = (text) => new RegExp(`^${text}$`);

test('toan7-t3: independently check the three written solutions', () => {
  const id = 'toan7-t3';
  const { prompt } = writtenProblem(id, 'w1');
  const colors = prompt.vi.match(/mỗi quả một màu: ([^.]+)/)[1].split(/,\s*/);
  const answers = [
    colors.filter((color) => color === 'đen').length,
    colors.length / colors.length,
    `${colors.filter((color) => color === 'đỏ').length}/${colors.length}`
  ];
  checkWritten(id, 'w1', answers.map(exact));
  for (const lang of LANGS) {
    const { solution } = writtenProblem(id, 'w1');
    assert.match(solution[lang], lang === 'vi' ? /A là biến cố không thể.*B là biến cố ngẫu nhiên.*C là biến cố chắc chắn/
      : /A impossible.*B random.*C certain/);
  }
  const [a, b] = anglesInPrompt(writtenProblem(id, 'w2'));
  const c = 180 - a - b;
  const order = byValue({ A: a, B: b, C: c }).map((v) => opposite('ABC', v)).join(' < ');
  checkWritten(id, 'w2', [exact(`${c}°`), exact(order)]);
  // The two hypotenuses grow strictly as the leg on AC grows from AM to AC.
  const adjacentSide = 3, inside = 2, full = 5;
  checkWritten(id, 'w3', [
    exact(`BA ${sign(adjacentSide, Math.hypot(adjacentSide, inside))} BM`),
    exact(`BM ${sign(Math.hypot(adjacentSide, inside), Math.hypot(adjacentSide, full))} BC`)
  ]);
});

function formsTriangle(sides) {
  const [a, b, c] = sides.slice().sort(ascending);
  return sides.length === 3 && a > 0 && a + b > c;
}

function integerThirdSides(a, b) {
  return Array.from({ length: a + b - 1 }, (_, i) => i + 1).filter((c) => formsTriangle([a, b, c]));
}

test('toan7-t4: triangle inequalities decide every candidate and agree with the towns’ scale', () => {
  checkChoices(math74('m7-ineq-which'), (label) => {
    const sides = numberList(label);
    assert.equal(sides.length, 3, label);
    return formsTriangle(sides);
  });
  for (const id of ['m7-ineq-third', 'm7-ineq-towns']) {
    const question = math74(id);
    const given = promptNumbers(question, 2);
    checkChoices(question, (label) => formsTriangle([...given, ...numberList(label)]));
    if (id === 'm7-ineq-towns') {
      const svg = svgOf(question);
      const lines = svgElements(svg, 'line');
      const [ab, bc, ac] = lines;
      assert.equal(lines.length, 3);
      assert.deepEqual(end(ab), start(bc));
      assert.deepEqual(start(ab), start(ac));
      assert.deepEqual(end(bc), end(ac));
      checkSidesToScale(lines.map((line) => distance(start(line), end(line))), [...given, 60], id);
    }
  }

  const count = math74('m7-ineq-count');
  checkQuantity(count, integerThirdSides(...promptNumbers(count, 2)).length, { vi: 'giá trị', en: 'values' });
  const iso = math74('m7-ineq-iso');
  const sides = promptNumbers(iso, 2);
  const [triangle] = [sides.concat(sides[0]), sides.concat(sides[1])].filter(formsTriangle);
  checkQuantity(iso, sum(triangle), 'cm');
  const flat = math74('m7-ineq-flat');
  const [a, b, c] = promptNumbers(flat, 3).sort(ascending);
  assert.equal(a + b, c);
  checkKeywords(math74, [
    ['m7-ineq-flat', /thẳng hàng.*không thành tam giác/i, /straight line: no triangle/i],
    ['m7-ineq-quick', /lớn nhất.*tổng hai độ dài kia/i, /longest.*sum of the other two/i]
  ]);
});

function triangleVertices(svg) {
  const vertices = pointsOf(only(svgElements(svg, 'polygon'), 'one triangle'));
  assert.equal(vertices.length, 3);
  for (const [i, label] of ['A', 'B', 'C'].entries()) {
    const position = anchor(textLabel(svg, label));
    assert.ok(vertices.every((vertex, j) => i === j || distance(vertices[i], position) < distance(vertex, position)),
      `${label} is beside its vertex`);
  }
  return vertices;
}

function redPoint(svg, label) {
  const point = centre(only(svgElements(svg, 'circle').filter(({ fill }) => fill === RED), `the red point ${label}`));
  assert.ok(distance(point, anchor(textLabel(svg, label))) <= 30, `label ${label} near the point`);
  return point;
}

test('toan7-t4: G is the vertex average and divides all three medians in a 2:1 ratio', () => {
  for (const id of ['m7-centroid', 'm7-centroid-ag']) {
    const svg = svgOf(math74(id));
    const vertices = triangleVertices(svg);
    const g = redPoint(svg, 'G');
    const average = [0, 1].map((axis) => sum(vertices.map((vertex) => vertex[axis])) / 3);
    near(distance(g, average), 0, 0.02, `${id} G equals the vertex average`);
    const medians = withClass(svg, 'line', 'median');
    assert.equal(medians.length, 3);
    for (const [i, vertex] of vertices.entries()) {
      const line = only(medians.filter((median) => sameValues(start(median), vertex)), `median from vertex ${i + 1}`);
      const midpoint = interpolate(vertices[(i + 1) % 3], vertices[(i + 2) % 3], 0.5);
      const m = end(line);
      near(distance(m, midpoint), 0, 0.02, 'median ends at midpoint');
      assertOnLine(g, vertex, m, 'G lies on median');
      near(distance(vertex, g), 2 / 3 * distance(vertex, m), 0.02, 'vertex to G is 2/3 of the median');
    }
  }
});

function checkPerpendicularFoot(line, from, side, name) {
  near(distance(start(line), from), 0, 0.02, `${name} starts at the correct point`);
  assertOnLine(end(line), ...side, `${name} foot lies on the side line`);
  assertPerpendicular([start(line), end(line)], side, `${name} is perpendicular`);
}

test('toan7-t4: incenter distances are equal and perpendicular to their respective sides', () => {
  const question = math74('m7-incenter-dist');
  const svg = svgOf(question);
  const [a, b, c] = triangleVertices(svg);
  const i = redPoint(svg, 'I');
  const radii = withClass(svg, 'line', 'radius');
  assert.equal(radii.length, 3);
  const distances = [[b, c], [c, a], [a, b]].map(([u, v], j) => {
    const [suffix, dx, dy] = [['D', 0, 22], ['E', 16, -4], ['F', -16, -4]][j];
    const [x, y] = anchor(textLabel(svg, suffix));
    const radius = only(radii.filter((line) => distance(end(line), [x - dx, y - dy]) <= 0.1), `radius I${suffix}`);
    checkPerpendicularFoot(radius, i, [u, v], `I${suffix}`);
    return distance(i, end(radius));
  });
  near(Math.max(...distances) - Math.min(...distances), 0, 0.5, 'ID = IE = IF');
  checkQuantity(question, promptNumbers(question, 1)[0], 'cm');
});

test('toan7-t4: orthocentre H lies on all three drawn altitudes', () => {
  const svg = svgOf(math74('m7-alt-concur'));
  const [a, b, c] = triangleVertices(svg);
  const h = redPoint(svg, 'H');
  const altitudes = withClass(svg, 'line', 'altitude');
  assert.equal(altitudes.length, 2);
  for (const [name, from, side] of [['AD', a, [b, c]], ['BE', b, [c, a]], ['CF', c, [a, b]]]) {
    const line = name === 'CF' ? only(withClass(svg, 'line', 'line-ch'), name)
      : only(altitudes.filter((entry) => sameValues(start(entry), from)), name);
    checkPerpendicularFoot(line, from, side, name);
    assertOnLine(h, start(line), end(line), `H lies on ${name}`);
  }
  checkKeywords(math74, [['m7-alt-concur', /^CH vuông góc với AB$/i, /^CH is perpendicular to AB$/i]]);
});

test('toan7-t4: recompute centre distances and verify the geometric definitions', () => {
  checkArithmetic(math74, [
    ['m7-centroid-ag', 1, (am) => am * 2 / 3, 'cm'],
    ['m7-centroid-gm', 1, (gm) => gm * 3, 'cm'],
    ['m7-centroid-bg', 1, (bg) => bg / 2, 'cm'],
    ['m7-circum-dist', 1, (oa) => oa, 'cm']
  ]);
  checkKeywords(math74, [
    ['m7-centroid', /^Trọng tâm/i, /centroid/i],
    ['m7-median-def', /nối A với trung điểm của BC/i, /from A to the midpoint of BC/i],
    ['m7-incenter-equal', /^Ba cạnh/i, /^The three sides$/i],
    ['m7-well', /giao điểm ba đường trung trực/i, /where the perpendicular bisectors.*meet/i],
    ['m7-alt-def', /từ A vuông góc với đường thẳng BC/i, /from A perpendicular to line BC/i],
    ['m7-ortho-right', /^Tại đỉnh A$/i, /^At vertex A$/i],
    ['m7-ortho-obtuse', /^Nằm ngoài tam giác$/i, /^Outside the triangle$/i],
    ['m7-equilateral', /trùng nhau tại một điểm/i, /same point/i],
    ['m7-inside', /^Trọng tâm$/i, /centroid/i]
  ]);
});

test('toan7-t4: written triangle, median, and altitude results', () => {
  const id = 'toan7-t4';
  const [ab, bc] = Array.from(writtenProblem(id, 'w1').prompt.vi.matchAll(/(\d+) cm/g), ([, n]) => Number(n));
  const ac = only(integerThirdSides(ab, bc), 'one possible integer AC');
  assert.equal(ac, bc, 'isosceles at C');
  checkWritten(id, 'w1', [exact(`AC = ${ac} cm`), { vi: /^cân tại C$/, en: /^isosceles at C$/ },
    exact(`${ab + bc + ac} cm`)]);
  const [am, bn] = Array.from(writtenProblem(id, 'w2').prompt.vi.matchAll(/(\d+) cm/g), ([, n]) => Number(n));
  checkWritten(id, 'w2', [am * 2 / 3, am / 3, bn * 2 / 3, bn / 3].map((n) => exact(`${n} cm`)));
  const [bac] = anglesInPrompt(writtenProblem(id, 'w3'));
  const abd = 90 - bac;
  const bhc = 180 - (90 - abd);
  checkWritten(id, 'w3', [exact('AH ⊥ BC'), exact(`${abd}°`), exact(`${bhc}°`)]);
});

const lateralBox = (a, b, h) => 2 * (a + b) * h;
const totalBox = (a, b, h) => lateralBox(a, b, h) + 2 * a * b;
const dimensions = (svg) => svgLabels(svg).flatMap(({ label }) => numberList(label));

test('toan7-t5: cuboid and prism dimensions, volumes, and surface areas', () => {
  for (const id of ['m7-box-volume', 'm7-box-lateral']) {
    const question = math75(id);
    const [a, h, b] = dimensions(svgOf(question));
    const lateral = lateralBox(a, b, h);
    const total = totalBox(a, b, h);
    const volume = id === 'm7-box-volume';
    checkQuantity(question, volume ? a * b * h : lateral, volume ? 'cm³' : 'cm²');
    checkDistractor(question, total, volume ? { vi: /tổng diện tích sáu mặt/i, en: /area of the six faces/i }
      : { vi: /thêm hai mặt đáy/i, en: /added the two bases/i });
    if (!volume) {
      checkDistractor(question, (a + b) * h, { vi: /quên nhân 2/i, en: /forgot to double/i });
    }
  }

  for (const id of ['m7-prism-lateral', 'm7-prism-volume']) {
    const question = math75(id);
    const [a, b, c, h] = dimensions(svgOf(question));
    assert.equal(a ** 2 + b ** 2, c ** 2, 'triangular base is right-angled');
    const base = a * b / 2;
    const lateral = (a + b + c) * h;
    const volume = id === 'm7-prism-volume';
    checkQuantity(question, volume ? base * h : lateral, volume ? 'cm³' : 'cm²');
    if (volume) {
      checkDistractor(question, a * b * c * h,
        { vi: /nhân cả ba cạnh đáy/i, en: /multiplied all three base sides/i });
    } else {
      checkDistractor(question, lateral + 2 * base, { vi: /thêm hai mặt đáy/i, en: /added the two bases/i });
    }
  }

  checkArithmetic(math75, [
    ['m7-cube-volume', 1, (edge) => edge ** 3, 'cm³'],
    ['m7-cube-lateral', 1, (edge) => 4 * edge ** 2, 'cm²'],
    ['m7-cube-double', 1, (factor) => factor ** 3, { vi: 'lần', en: 'times' }],
    ['m7-tank', 3, (a, b, h) => a * b * h / 10 ** 3, 'l'],
    ['m7-quad-prism', 3, (a, b, h) => a * b * h, 'cm³']
  ]);
  checkQuantity(math75('m7-box-edges'), 4 * 2 + 4, { vi: 'cạnh', en: 'edges' });
  checkQuantity(math75('m7-prism-faces'), 2 + 3, { vi: 'mặt', en: 'faces' });
  checkLabel(math75('m7-prism-side'), 'Hình chữ nhật', 'A rectangle');

  const tent = math75('m7-tent');
  const [b, h, l] = Array.from(tent.prompt.vi.matchAll(/(\d+(?:,\d+)?) m\b/g),
    ([, token]) => Number(token.replace(',', '.')));
  const capacity = b * h * l / 2;
  checkChoices(tent, (label, lang) => {
    const match = /^(\d+(?:[.,]\d+)?) m³$/.exec(label);
    return match && probability(match[1], lang) === capacity;
  });
});

// These polynomials use only signed integer monomials in x of degree at most two.
function evaluatePolynomial(expression, x) {
  const source = expression.replace(/\s/g, '').replaceAll('−', '-');
  const terms = source.match(/[+-]?[^+-]+/g) || [];
  assert.ok(terms.length && terms.join('') === source, `invalid polynomial "${expression}"`);
  return sum(terms.map((term) => {
    const match = /^([+-]?)(\d*)(x²|x)?$/.exec(term);
    assert.ok(match && (match[2] || match[3]), `invalid polynomial term "${term}"`);
    const [, sign, coefficient, variable] = match;
    const factor = variable === 'x²' ? x ** 2 : variable === 'x' ? x : 1;
    return (sign === '-' ? -1 : 1) * Number(coefficient || 1) * factor;
  }));
}

test('toan7-t5: solve the proportion, substitute in the polynomial, and recompute review answers', () => {
  const proportion = math75('m7-rv-prop');
  const [denominator, numerator, other] = promptNumbers(proportion, 3);
  checkChoices(proportion, (label, lang) => label.startsWith('x = ') &&
    probability(label.slice(4), lang) / denominator === numerator / other);
  const direct = math75('m7-rv-direct');
  const [x, y] = promptNumbers(direct, 2);
  checkChoices(direct, (label, lang) => label.startsWith('k = ') && x * probability(label.slice(4), lang) === y);
  checkArithmetic(math75, [
    ['m7-rv-inverse', 3, (people, hours, fewerPeople) => people * hours / fewerPeople, { vi: 'giờ', en: 'hours' }],
    ['m7-rv-centroid', 1, (ag) => ag * 3 / 2, 'cm']
  ]);
  const share = math75('m7-rv-share');
  const [total, a, b] = promptNumbers(share, 5);
  checkChoices(share, (label) => sameValues(numberList(label), [a, b].map((part) => total * part / (a + b))));

  const value = math75('m7-rv-value');
  const [, expression, argument] = value.prompt.vi.match(/P\(x\) = (.+) tại x = (.+)\.$/);
  checkQuantity(value, evaluatePolynomial(expression, readInteger(argument)));
  const simplify = math75('m7-rv-collect');
  const [, polynomial] = simplify.prompt.vi.match(/Thu gọn đa thức (.+)\.$/);
  checkChoices(simplify, (label) => [-3, -1, 0, 2, 5].every((x) =>
    evaluatePolynomial(label, x) === evaluatePolynomial(polynomial, x)));

  const chance = math75('m7-rv-prob');
  const [count] = promptNumbers(chance, 5);
  checkProbability(chance, (p) => p === 1 / count);
  const triangle = math75('m7-rv-angle');
  const [, shortest] = triangle.prompt.vi.match(/\b([ABC]{2})\s*</);
  const angle = Array.from('ABC').find((vertex) => !shortest.includes(vertex));
  checkLabel(triangle, `∠${angle}`);
});

test('toan7-t5: written surface areas, volumes, and proportional shares', () => {
  const id = 'toan7-t5';
  const cm = (problem) => Array.from(writtenProblem(id, problem).prompt.vi.matchAll(/(\d+) cm/g), ([, n]) => Number(n));
  const [a, b, h] = cm('w1');
  checkWritten(id, 'w1', [exact(`${a * b * h} cm³`), exact(`${totalBox(a, b, h)} cm²`)]);
  const [p, q, r, height] = cm('w2');
  assert.equal(p ** 2 + q ** 2, r ** 2);
  checkWritten(id, 'w2', [exact(`${(p + q + r) * height} cm²`), exact(`${p * q * height / 2} cm³`)]);
  const { prompt } = writtenProblem(id, 'w3');
  const [, total, first, second, third] = prompt.vi.match(/tất cả (\d+) cây.*tỉ lệ với (\d+); (\d+); (\d+)/);
  const parts = [first, second, third].map(Number);
  const [aa, bb, cc] = parts.map((part) => Number(total) * part / sum(parts));
  checkWritten(id, 'w3', [exact(`a = ${aa}, b = ${bb}, c = ${cc}`)]);
});

test('khtn7-t3: answers match gas exchange, water transport, and nutrition concepts', () => {
  checkKeywords(science3, [
    ['k7-stoma', /^Khí khổng$/i, /stoma/i],
    ['k7-co2-in', /^Carbon dioxide$/i, /^Carbon dioxide$/i],
    ['k7-stoma-close', /cây thiếu nước/i, /plant is short of water/i],
    ['k7-fish', /^Mang$/i, /^Gills$/i],
    ['k7-insect', /hệ thống ống khí/i, /air tubes.*tracheae/i],
    ['k7-worm', /khí thấm qua da ẩm/i, /gases pass through moist skin/i],
    ['k7-water-role', /hoà tan và vận chuyển/i, /dissolving and carrying/i],
    ['k7-energy', /tinh bột, đường/i, /starch and sugars/i],
    ['k7-nitrogen', /lá vàng.*chậm lớn/i, /yellow leaves.*slow growth/i],
    ['k7-sweat', /bù lượng nước.*mồ hôi/i, /replace water lost as sweat/i],
    ['k7-root-hair', /^Lông hút$/i, /root hair/i],
    ['k7-xylem', /mạch gỗ/i, /xylem/i],
    ['k7-phloem', /mạch rây/i, /phloem/i],
    ['k7-celery', /chấm đỏ.*mạch gỗ/i, /red dots.*xylem/i],
    ['k7-bags', /lá thoát hơi nước/i, /leaves give off water vapour/i],
    ['k7-transpire', /kéo nước lên.*làm mát lá/i, /pulls water up.*cools the leaves/i],
    ['k7-dry-day', /nắng.*khô hanh.*gió/i, /sunny.*dry.*windy/i],
    ['k7-absorb', /^Ruột non$/i, /small intestine/i],
    ['k7-carry', /máu trong hệ tuần hoàn/i, /blood in the vessels/i],
    ['k7-water-out', /nước tiểu, mồ hôi, hơi thở và phân/i, /urine, sweat, breath and faeces/i],
    ['k7-urine', /An đang thiếu nước/i, /An is short of water/i],
    ['k7-colon', /hấp thụ lại nước/i, /taking back water/i]
  ]);
  checkWritten('khtn7-t3', 'w1', [
    { vi: /^lông hút$/, en: /^root hairs$/ },
    { vi: /^mạch gỗ$/, en: /^xylem$/ },
    { vi: /^khí khổng$/, en: /^stomata$/ },
    /^oxygen$/
  ]);
  checkWritten('khtn7-t3', 'w2', [
    { vi: /^ngả màu$/, en: /^take on the colour$/ },
    { vi: /^chấm màu$/, en: /^coloured dots$/ },
    { vi: /vận chuyển trong thân theo mạch gỗ/, en: /carried up the stem in the xylem/ }
  ]);
});

test('khtn7-t3: celery shows six red xylem dots and only the leafy bag has drops', () => {
  const celery = svgOf(science3('k7-celery'));
  const dots = withClass(celery, 'circle', 'xylem-dot');
  assert.equal(dots.length, 6);
  const section = only(svgElements(celery, 'path').filter(({ fill }) => fill === '#d9f99d'), 'celery cross-section');
  for (const entry of dots) {
    assert.equal(entry.fill, RED);
    assert.ok(insidePath(centre(entry), section), 'red xylem dot is in the cross-section');
  }

  const bags = svgOf(science3('k7-bags'));
  const ax = Number(textLabel(bags, 'A').x), bx = Number(textLabel(bags, 'B').x);
  assert.ok(ax < bx);
  const leaves = svgElements(bags, 'ellipse');
  assert.ok(leaves.length > 0 && leaves.every(({ cx }) => Number(cx) < (ax + bx) / 2));
  const drops = withClass(bags, 'path', 'drop');
  assert.equal(drops.length, 6);
  assert.ok(drops.every(({ d }) => pathCommands(d)[0][1][0] < (ax + bx) / 2), 'all drops are in bag A');
});

test('khtn7-t4: answers match responses, plant growth, and development concepts', () => {
  checkKeywords(science4, [
    ['k7-response', /tiếp nhận và phản ứng.*kích thích/i, /detecting and reacting to stimuli/i],
    ['k7-phototropism', /hướng sáng/i, /phototropism/i],
    ['k7-hydrotropism', /hướng nước/i, /hydrotropism/i],
    ['k7-tendril', /hướng tiếp xúc/i, /thigmotropism/i],
    ['k7-mimosa', /cảm ứng.*va chạm/i, /responding to touch/i],
    ['k7-no-nerves', /cây vẫn có cảm ứng/i, /plants do respond/i],
    ['k7-innate', /nhện tự chăng tơ/i, /spider spinning a web/i],
    ['k7-learned', /cá nghe tiếng vỗ tay thì bơi lại/i, /fish swimming over when hands clap/i],
    ['k7-light-trap', /côn trùng.*bay về phía ánh đèn/i, /pests fly towards light/i],
    ['k7-growth-def', /tăng kích thước và khối lượng/i, /increase in body size and mass/i],
    ['k7-development', /lúa trổ bông/i, /rice plant forming ears/i],
    ['k7-apical', /thân và rễ dài ra/i, /stems and roots longer/i],
    ['k7-lateral', /hai lá mầm.*thân to ra/i, /dicots.*thicken the stem/i],
    ['k7-intercalary', /cây mía/i, /sugar cane/i],
    ['k7-nail', /^Vẫn ở khoảng 1,5 m$/i, /^Still at about 1\.5 m$/i],
    ['k7-pupa', /^Nhộng$/i, /^Pupa$/i],
    ['k7-unlike', /nòng nọc khác hẳn ếch/i, /tadpole is unlike a frog/i],
    ['k7-tilapia', /sống được nhưng lớn chậm hơn so với ở 30 °C/i, /live but grow slower than they do at 30 °C/i],
    ['k7-dark', /thân dài, mảnh, lá vàng nhạt/i, /long, thin stems with pale yellow leaves/i],
    ['k7-flood', /rễ thiếu oxygen.*chậm lớn/i, /starves roots of oxygen/i],
    ['k7-cover', /giữ ấm/i, /keeping them warm/i],
    ['k7-mosquito', /mất chỗ đẻ trứng.*bọ gậy không sống/i, /lose places to lay eggs and larvae die/i]
  ]);
  const { solution } = writtenProblem('khtn7-t4', 'w1');
  assert.match(solution.vi, /b\) Đây là \*\*tập tính học được\*\*.*lặp lại.*thức ăn/);
  assert.match(solution.en, /b\) \*\*Learned\*\*.*clapping comes with food many times/);
  checkWritten('khtn7-t4', 'w2', [
    { vi: /^Sinh trưởng$/, en: /^Growth$/ },
    { vi: /^Phát triển$/, en: /^Development$/ },
    { vi: /^cắt đứt vòng đời$/, en: /^breaks the life cycle$/ }
  ]);
});

test('khtn7-t4: tilapia curve peaks at the 30 °C mark with temperatures in order', () => {
  const question = science4('k7-tilapia');
  const svg = svgOf(question);
  const curve = only(withClass(svg, 'path', 'curve'), 'one curve');
  const marks = withClass(svg, 'line', 'mark');
  assert.equal(marks.length, 3);
  const xs = [5.6, 30, 42].map((t) => {
    const mark = only(marks.filter(({ 'data-t': value }) => Number(value) === t), `one mark at ${t} °C`);
    const vi = textLabel(svg, String(t).replace('.', ','));
    assert.equal(Number(vi.x), Number(mark.x1), `temperature label at ${t}`);
    return Number(mark.x1);
  });
  const [lo, peak, hi] = xs;
  assert.ok(lo < peak && peak < hi, 'temperature increases from left to right');
  near(peak, lo + (hi - lo) * (30 - 5.6) / (42 - 5.6), 0.02, 'temperature axis scale');
  assert.equal(Number(curve['data-peak']), peak);
  const [[, begin], [, rise], [, fall]] = pathCommands(curve.d);
  assert.deepEqual([begin[0], rise.at(-2), fall.at(-2)], xs, 'curve starts, peaks and ends at its marks');
  const peakY = rise.at(-1);
  assert.equal(fall.at(-1), begin[1], 'the curve returns to baseline at the upper limit');
  assert.ok(begin[1] > peakY && [...rise, ...fall].filter((_, i) => i % 2 === 1).every((y) => y >= peakY),
    'the joint at 30 °C is the highest point on the drawn curve');
  const [asked] = promptNumbers(question, 1);
  assert.ok(asked > 30 && asked < 42, 'the asked temperature lies on the descending side within the range');
});

test('khtn7-t4: the butterfly badges sit by eggs, caterpillar, pupa, and adult in order', () => {
  const svg = svgOf(science4('k7-pupa'));
  const badges = numberedBadges(svg, 4);
  const eggs = svgElements(svg, 'ellipse').filter(({ fill }) => fill === '#fef3c7').map(centre);
  const larva = svgElements(svg, 'circle').filter(({ fill }) => fill === '#84cc16').map(centre);
  const pupa = only(svgElements(svg, 'path').filter(({ fill }) => fill === '#d6b98c'), 'pupa');
  const butterfly = only(svgElements(svg, 'path').filter(({ fill }) => fill === '#fb923c'), 'adult butterfly');
  assert.equal(eggs.length, 3);
  assert.equal(larva.length, 6);
  const average = (points) => [0, 1].map((axis) => sum(points.map((p) => p[axis])) / points.length);
  const [, pupaTop] = pathCommands(pupa.d)[0];
  const [, pupaBottom] = pathCommands(pupa.d)[1];
  const stages = [average(eggs), average(larva), interpolate(pupaTop, pupaBottom.slice(-2), 0.5),
    pathCommands(butterfly.d)[0][1]];
  for (const [i, badge] of badges.entries()) {
    const distances = stages.map((point) => distance(centre(badge), point));
    assert.equal(distances.indexOf(Math.min(...distances)), i, `badge ${i + 1} is nearest its own stage`);
    assert.ok(distances[i] < 75, `badge ${i + 1} is close to its stage`);
  }
});

test('khtn7-t5: answers match reproduction, pollination, and coordination concepts', () => {
  checkKeywords(science5, [
    ['k7-fair-test', /giống nhau mọi thứ, chỉ khác ánh sáng/i, /same in every way except light/i],
    ['k7-asexual', /không có kết hợp giao tử đực và cái/i, /no joining of male and female gametes/i],
    ['k7-kalanchoe', /sinh sản sinh dưỡng/i, /vegetative reproduction/i],
    ['k7-hydra', /^Nảy chồi$/i, /^Budding$/i],
    ['k7-starfish', /^Phân mảnh$/i, /^Fragmentation$/i],
    ['k7-drone', /^Trinh sản$/i, /^Parthenogenesis$/i],
    ['k7-cassava', /giâm đoạn thân có mắt/i, /planting stem pieces with buds/i],
    ['k7-keep-variety', /chiết cành hoặc ghép/i, /layering or grafting/i],
    ['k7-flower-3', /^Bầu nhuỵ$/i, /ovary/i],
    ['k7-ovule', /^Hạt$/i, /^A seed$/i],
    ['k7-fruit', /^Bầu nhuỵ$/i, /ovary/i],
    ['k7-pollination', /hạt phấn tiếp xúc với đầu nhuỵ/i, /pollen landing on the stigma/i],
    ['k7-bisexual', /cả nhị và nhuỵ/i, /both stamens and a pistil/i],
    ['k7-internal', /^Gà$/i, /^Chicken$/i],
    ['k7-sexual-adv', /cả bố và mẹ/i, /both parents/i],
    ['k7-dragonfruit', /^Ánh sáng$/i, /^Light$/i],
    ['k7-spray', /không giết ong, bướm thụ phấn/i, /avoid killing the bees that pollinate/i],
    ['k7-hand-pollinate', /tăng số hoa được thụ phấn.*nhiều quả, hạt/i, /more flowers pollinated.*more fruit and seeds/i],
    ['k7-run', /các cơ quan phối hợp/i, /organs work together/i],
    ['k7-drought', /chậm lớn, ít hoa, ít quả/i, /slow growth, fewer flowers and fruit/i]
  ]);
  const carp = science5('k7-carp');
  const [threshold, pond] = promptNumbers(carp, 2);
  assert.ok(pond > threshold);
  checkLabel(carp, `Có thể, vì nước đã trên ${threshold} °C`, `Yes, the water is above ${threshold} °C`);
  checkWritten('khtn7-t5', 'w1', [
    { vi: /^Vô tính$/, en: /^Asexual$/ },
    { vi: /^Hữu tính$/, en: /^Sexual$/ },
    { vi: /giữ nguyên đặc điểm tốt/, en: /keep the parent’s good traits/ }
  ]);
  const seeds = Number(writtenProblem('khtn7-t5', 'w2').prompt.vi.match(/(\d+) hạt/)[1]);
  checkWritten('khtn7-t5', 'w2', [
    { vi: /tạo giao tử → thụ phấn → thụ tinh → hình thành quả và hạt/i,
      en: /gamete formation → pollination → fertilisation → fruit and seeds/i },
    { vi: /^Bầu nhuỵ$/, en: /^ovary$/ },
    { vi: /^noãn$/, en: /^ovules$/ },
    { vi: exact(`${seeds} noãn`), en: exact(`${seeds} ovules`) }
  ]);
});

test('khtn7-t5: the bean table gives the change in height from day 2 to day 6', () => {
  const question = science5('k7-bean-table');
  const heights = tableValues(question, /^\d+$/, /^\d+ cm$/, 3);
  assert.deepEqual(Object.keys(heights).map(Number), [2, 4, 6]);
  const [first, last] = promptNumbers(question, 2);
  checkQuantity(question, heights[last] - heights[first], 'cm');
});

test('khtn7-t5: hydra has a drawn bud attached to its side', () => {
  const svg = svgOf(science5('k7-hydra'));
  const bud = only(withClass(svg, 'path', 'bud'), 'one hydra bud');
  const body = only(svgElements(svg, 'path').filter(({ fill }) => fill === '#fdba74'), 'hydra body');
  assert.ok(insidePath(pathCommands(bud.d)[0][1], body), 'bud grows from the body');
});

function ellipseContains(ellipse, point) {
  const [dx, dy] = vector(centre(ellipse), point);
  const outline = Number(ellipse['stroke-width'] ?? 0) / 2;
  return (dx / (Number(ellipse.rx) + outline)) ** 2 + (dy / (Number(ellipse.ry) + outline)) ** 2 <= 1;
}

test('khtn7-t5: all flower leaders end on the parts described in the alt text', () => {
  const question = science5('k7-flower-3');
  const svg = svgOf(question);
  const badges = numberedBadges(svg, 4);
  const tips = badges.map((badge) => leaderTip(svg, badge));
  const anthers = svgElements(svg, 'ellipse').filter(({ fill }) => fill === '#facc15');
  assert.equal(anthers.length, 2);
  const stigma = only(svgElements(svg, 'ellipse').filter(({ fill }) => fill === '#22c55e'), 'stigma');
  const ovary = only(withClass(svg, 'ellipse', 'ovary'), 'ovary');
  const petals = only(svgElements(svg, 'path').filter(({ fill }) => fill === '#f9a8d4'), 'petals');
  const checks = [
    ['1 (anther)', anthers.some((anther) => ellipseContains(anther, tips[0]))],
    ['2 (stigma)', ellipseContains(stigma, tips[1])],
    ['3 (ovary)', ellipseContains(ovary, tips[2])],
    ['4 (petal)', insidePath(tips[3], petals)]
  ];
  assert.deepEqual(checks.filter(([, hits]) => !hits).map(([name]) => `leader ${name} misses its flower part`), []);
});

/* Xem lại bài (added by Opus with the review links): every link opens a lesson of the same grade and subject area,
 * and the new lessons for these chapters are linked from the questions that use them. */
const SUBJECTS = { toan3: ['math'], toan7: ['math'], tnxh3: ['science'], khtn7: ['biology', 'physics', 'chemistry', 'science'] };
const EXPECTED_LINKS = {
  'toan3-t3': ['m3-numbers-100000', 'm3-ops-100000'], 'toan3-t4': ['m3-ops-10000', 'm3-clock', 'm3-money'],
  'toan3-t5': ['m3-numbers-100000', 'm3-ops-10000', 'm3-data-tables', 'm3-perimeter-area'],
  'tnxh3-t3': [], 'tnxh3-t4': ['s3-climate-zones', 's3-digestion'], 'tnxh3-t5': ['s3-climate-zones', 's3-day-night'],
  'toan7-t3': ['m7-probability', 'm7-triangle-sides'], 'toan7-t4': ['m7-triangle-sides'],
  'toan7-t5': ['m7-proportion', 'm7-proportional', 'm7-polynomial', 'm7-probability', 'm7-triangle-sides'],
  'khtn7-t3': ['b7-plant-transport'], 'khtn7-t4': ['b7-responses', 'b7-growth'], 'khtn7-t5': ['b7-growth', 'b7-reproduction']
};
/* Toán 3 tháng 4: Phần 4 (Bài 70–72) now links to the lesson "Nhân, chia trong phạm vi 100 000" (own line, so other PRs editing the table above do not clash). */
EXPECTED_LINKS['toan3-t4'] = ['m3-muldiv-100000', 'm3-clock', 'm3-money'];
/* Toán 3 tháng 5: t3-notebooks (36 540 : 6 = 6 090, thương có chữ số 0) is Bài 71, so it links to the same lesson. */
EXPECTED_LINKS['toan3-t5'] = ['m3-numbers-100000', 'm3-muldiv-100000', 'm3-data-tables', 'm3-perimeter-area'];
/* Toán 3 tháng 5, Phần 2 (khả năng xảy ra: t3-certain, t3-impossible, t3-possible) links to the lesson "Chắc chắn, có thể, không thể". */
EXPECTED_LINKS['toan3-t5'] = EXPECTED_LINKS['toan3-t5'].concat('m3-chance');
/* m3-data-compare (bài mới): 3 câu t3-dc-* của đề tháng 5. */
EXPECTED_LINKS['toan3-t5'] = EXPECTED_LINKS['toan3-t5'].concat('m3-data-compare');
/* TN&XH 3 (07/12/2026): tháng 3 links circulation and the new nervous-system lesson; tháng 4 adds the harmful-things and directions lessons. */
EXPECTED_LINKS['tnxh3-t3'] = ['s3-circulation', 's3-nervous'];
EXPECTED_LINKS['tnxh3-t4'] = ['s3-climate-zones', 's3-digestion', 's3-harmful', 's3-directions'];
for (const [id] of exams) {
  test(`${id}: "Xem lại bài" links open lessons of the same grade and subject`, () => {
    const exam = get(id);
    const own = items(exam).filter(({ lesson, review }) => !lesson && review);
    for (const { key, review } of own) {
      const node = KL.nodes[review];
      assert.ok(node && KL.lessons[review], `${key} links to a missing lesson ${review}`);
      assert.equal(node.grade, exam.grade, `${key} → ${review}`);
      assert.ok(SUBJECTS[exam.course].includes(node.subject), `${key} → ${review} is ${node.subject}`);
    }
    const linked = [...new Set(own.map(({ review }) => review))].sort();
    assert.deepEqual(linked, [...EXPECTED_LINKS[id]].sort());
  });
}

/* Review of PR #12: the well must be drawn where the three perpendicular bisectors meet, inside an acute triangle. */
test('toan7-t4: the well is equally far from the three houses, inside an acute triangle', () => {
  const svg = svgOf(math74('m7-well'));
  const houses = svgElements(svg, 'rect').filter((rect) => rect.class === 'house')
    .map((rect) => [Number(rect.x) + Number(rect.width) / 2, Number(rect.y) + Number(rect.height) / 2]);
  assert.equal(houses.length, 3);
  const well = only(svgElements(svg, 'circle').filter((circle) => circle.class === 'well'), 'the well');
  const O = [Number(well.cx), Number(well.cy)];
  const d = houses.map(([x, y]) => Math.hypot(x - O[0], y - O[1]));
  assert.ok(Math.max(...d) - Math.min(...d) < 0.5, 'distances ' + d.map((v) => v.toFixed(2)).join(', '));
  houses.forEach((P, i) => {
    const Q = houses[(i + 1) % 3], R = houses[(i + 2) % 3];
    assert.ok((Q[0] - P[0]) * (R[0] - P[0]) + (Q[1] - P[1]) * (R[1] - P[1]) > 0, 'angle at house ' + i + ' is acute');
  });
  // inside: same side of every edge as the opposite vertex
  const side = (P, Q, X) => Math.sign((Q[0] - P[0]) * (X[1] - P[1]) - (Q[1] - P[1]) * (X[0] - P[0]));
  houses.forEach((P, i) => {
    const Q = houses[(i + 1) % 3], R = houses[(i + 2) % 3];
    assert.equal(side(P, Q, O), side(P, Q, R), 'the well is inside the triangle');
  });
});

/* 3 câu của bài m3-data-compare trong đề tháng 5 (Gemini soạn, Claude rà): tính lại đáp án từ số trong hình và trong đề. */
test('toan3-t5: m3-data-compare questions (fewest crayons, what the table cannot tell, savings total)', () => {
  const right = (q) => q.options.find((o) => o.correct).text.vi;
  const fewest = math35('t3-dc-fewest');
  const nums = Array.from(svgOf(fewest).matchAll(/>(\d+)<\/text>/g), (m) => +m[1]);
  assert.deepEqual(nums, [12, 17, 9, 14]);
  const names = ['Đỏ', 'Xanh', 'Vàng', 'Tím'];
  assert.equal(right(fewest), names[nums.indexOf(Math.min(...nums))]);
  const conclude = math35('t3-dc-conclude');
  assert.equal(22 - 16, 6); assert.equal(18 + 22 + 16, 56);
  assert.match(right(conclude), /học sinh/);
  assert.equal(right(math35('t3-dc-savings')), (15000 + 20000 + 25000).toLocaleString('fr-FR').replace(/ | /g, ' ') + ' đồng');
  ['t3-dc-fewest', 't3-dc-conclude', 't3-dc-savings'].forEach((id) => assert.equal(math35(id).review, 'm3-data-compare'));
});
