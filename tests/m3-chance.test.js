'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const id = 'm3-chance';
const examId = 'toan3-t5';
const widget = id + '/marble-box';
const { KL, run } = load({ lessons: [id], exams: [examId] });
run('js/skill-map.js');
const model = KL.widgets[widget].model;
const lesson = KL.lessons[id];
const { hook, explore, why, summary, practice, apply, review } = lesson.steps;
const questions = [...why.blocks.filter((b) => b.type === 'check').map((b) => b.question),
  ...practice.questions, ...apply.questions];
const question = (qid) => questions.find((q) => q.id === qid);
const colors = ['red', 'blue', 'yellow'];
const kinds = ['certain', 'possible', 'impossible'];
const languages = ['vi', 'en'];

function* boxes() {
  for (let red = 0; red <= 10; red++) {
    for (let blue = 0; blue <= 10 - red; blue++) {
      for (let yellow = 0; yellow <= 10 - red - blue; yellow++) {
        yield [...Array(red).fill('red'), ...Array(blue).fill('blue'), ...Array(yellow).fill('yellow')];
      }
    }
  }
}

function kindByDefinition(box, color) {
  if (!box.length) return null;
  if (!box.includes(color)) return 'impossible';
  return box.every((marble) => marble === color) ? 'certain' : 'possible';
}

function assertBilingual(text, label) {
  for (const lang of languages) {
    assert.equal(typeof text?.[lang], 'string', label + ' ' + lang);
    assert.ok(text[lang].trim(), label + ' ' + lang);
  }
}

test('m3-chance: lesson version', () => {
  assert.equal(lesson.version, 5);
});

test('kind and diagnose agree with the definition for every box of up to ten marbles', () => {
  for (const box of boxes()) {
    for (const color of colors) {
      const truth = kindByDefinition(box, color);
      const label = `[${box}] drawing ${color}`;
      assert.equal(model.kind(box, color), truth, label);
      const hits = box.filter((marble) => marble === color).length;
      const others = box.length - hits;
      for (const guess of box.length ? kinds : [null]) {
        const diagnosis = model.diagnose(box, color, guess);
        const context = `${label}, guessed ${guess}`;
        if (guess === truth) {
          assert.equal(diagnosis, null, context);
        } else {
          const expected = truth === 'impossible' ? 'not-there' : truth === 'certain' ? 'only'
            : guess === 'impossible' ? (hits < others ? 'few' : 'there')
            : hits > others ? 'many' : 'other';
          assert.equal(diagnosis?.kind, expected, context);
          assertBilingual(diagnosis, context);
        }
      }
    }
  }
});

test('the three build-a-box jobs accept exactly the valid boxes and name each error', () => {
  const jobs = [
    { color: 'blue', want: 'certain', errors: { impossible: 'none', possible: 'others' } },
    { color: 'yellow', want: 'impossible', errors: { possible: 'has', certain: 'has' } },
    { color: 'red', want: 'possible', errors: { impossible: 'none', certain: 'only' } }
  ];
  assert.deepEqual(Array.from(model.JOBS, ({ color, want }) => ({ color, want })),
    jobs.map(({ color, want }) => ({ color, want })));
  // review of PR #45: every job starts from a box that does NOT do it yet, so "Kiểm tra" without a change is never right
  model.JOBS.forEach((job, i) => {
    const start = model.make(job.start);
    assert.ok(start.length > 0, 'job ' + i + ' starts with marbles');
    assert.notEqual(model.checkJob(start, job), null, 'job ' + i + ' start box must fail');
  });
  for (const box of boxes()) {
    jobs.forEach(({ color, want, errors }, i) => {
      const truth = kindByDefinition(box, color);
      const result = model.checkJob(box, model.JOBS[i]);
      const context = `job ${i}, [${box}]`;
      if (truth === want) {
        assert.equal(result, null, context);
      } else {
        assert.equal(result?.kind, truth === null ? 'empty' : errors[truth], context);
        assertBilingual(result, context);
      }
    });
  }
});

function marks(svg, element, className) {
  return Array.from(svg.matchAll(new RegExp('<' + element + '\\b[^>]*>', 'g')), ([tag]) => tag)
    .filter((tag) => tag.match(/\bclass="([^"]+)"/)?.[1].split(/\s+/).includes(className));
}
const attr = (tag, name) => tag.match(new RegExp('\\s' + name + '="([^"]+)"'))?.[1];
const colored = (svg, element, cls) => marks(svg, element, cls).map((tag) => attr(tag, 'data-color'));

function picture(svg) {
  return {
    marbles: colored(svg, 'circle', 'marble'),
    sectors: colored(svg, 'path', 'sector'),
    cards: marks(svg, 'g', 'ncard').map((tag) => Number(attr(tag, 'data-value')))
  };
}

function marbleCounts(marbles) {
  for (const color of marbles) assert.ok(colors.includes(color), 'unrecognized marble color ' + color);
  return colors.map((color) => marbles.filter((marble) => marble === color).length);
}

function* figures(value) {
  if (!value || typeof value !== 'object') return;
  if (typeof value.svg === 'string') yield value;
  for (const child of Object.values(value)) yield* figures(child);
}

const [classification, transfer] = why.blocks.filter((b) => b.type === 'chain');
const transformation = why.blocks.find((b) => b.type === 'figure');
const [certainPoint, possiblePoint, impossiblePoint, fewerPoint] = summary.keyPoints;

// Counts in red, blue, yellow order. The apply questions with pictures share the fair illustration.
const questionPictures = {
  'c-kind': { box: [2, 3, 0] },
  'c-make': { box: [3, 2, 0] },
  'm3-ch-whatif-one-blue': { box: [4, 5, 0], groups: [[2, 3, 0], [2, 2, 0]], out: ['blue'] },   // before → after, 1 blue taken out
  'c-spin': { spinner: ['blue', 'blue', 'blue', 'blue'] },
  'p-kind': { box: [3, 1, 0] },
  'p-few': { box: [4, 1, 0] },
  'p-spin': { spinner: ['red', 'blue', 'yellow'] },
  'p-cards': { cards: [2, 5, 8, 9] },
  'p-sort': { box: [3, 2, 0] },
  'p-make': { box: [3, 2, 0] },
  'p-whatif': { box: [5, 0, 0] },
  'p-remove': { box: [3, 2, 0] },
  'a-prize': { box: [4, 2, 0], balls: true },   // its own picture draws the same 4 red, 2 blue box as the shared one
  'a-yellow': { shared: true },
  'a-fair': { box: [4, 2, 0], balls: true },
  'a-self': { box: [4, 0, 0], balls: true },
  'a-bag-sort': null,   // drag game: each card has its own bag picture, checked below
  'a-own': { drawn: true }   // own-words question (type 'open'): candy picture checked below
};

const colorWords = {
  vi: ['đỏ', 'xanh', 'vàng'],
  en: colors
};
function statedCounts(text, lang, balls) {
  return colorWords[lang].map((word) => {
    const noun = lang === 'vi' ? `(?:${balls ? 'bóng' : 'bi'} )?` : '';
    const plural = lang === 'en' ? 's?' : '';
    const regex = new RegExp(`(\\d+) ${noun}${word}${plural}(?![\\p{L}])`, 'iu');
    return Number(text.match(regex)?.[1] || 0);
  });
}

function checkPicture(fig, expected, label) {
  assert.ok(fig?.svg, label + ' has an SVG');
  assertBilingual(fig.alt, label + ' alt');
  const { marbles, sectors, cards } = picture(fig.svg);
  assert.deepEqual(marbleCounts(marbles), expected.box || [0, 0, 0], label + ' marbles');
  assert.deepEqual(sectors, expected.spinner || [], label + ' sectors');
  assert.deepEqual(cards, expected.cards || [], label + ' cards');

  for (const lang of languages) {
    const alt = fig.alt[lang];
    if (expected.box && !expected.alt && !expected.groups) {
      assert.deepEqual(statedCounts(alt, lang, label === 'apply' || expected.balls), expected.box, label + ' alt ' + lang);
    }
    if (expected.alt) assert.match(alt, expected.alt[lang], label + ' alt ' + lang);
    if (expected.spinner) {
      assert.match(alt, new RegExp(`\\b${sectors.length}\\b`), label + ' sector count in ' + lang + ' alt');
      if (new Set(sectors).size > 1) {
        const listed = alt.split(':')[1].split('.')[0].trim().split(/,\s*/);
        assert.deepEqual(listed, sectors.map((c) => colorWords[lang][colors.indexOf(c)]), label + ' sector colors in ' + lang + ' alt');
      } else {
        assert.ok(alt.includes(colorWords[lang][colors.indexOf(sectors[0])]), label + ' sector color in ' + lang + ' alt');
      }
    }
    if (expected.cards) {
      const listed = alt.match(/\d+(?:, \d+)+/)[0].split(', ').map(Number);
      assert.deepEqual(listed, cards, label + ' card numbers in ' + lang + ' alt');
    }
  }
  if (expected.groups) {
    const groups = Array.from(fig.svg.matchAll(/<g transform="[^"]+">([\s\S]*?)<\/g>/g),
      ([, group]) => marbleCounts(picture(group).marbles));
    assert.deepEqual(groups, expected.groups, label + ' boxes in reading order');
  }
  if (expected.cards) {
    const printed = Array.from(fig.svg.matchAll(/<g\b[^>]*class="ncard"[^>]*>[\s\S]*?<text\b[^>]*>(\d+)<\/text>/g),
      ([, number]) => Number(number));
    assert.deepEqual(printed, cards, label + ' numbers printed on the cards');
  }
  assert.deepEqual(colored(fig.svg, 'circle', 'missing'), expected.crossed || [], label + ' crossed-out colors');
  assert.deepEqual(colored(fig.svg, 'circle', 'out'), expected.out || [], label + ' marbles taken out of a box');
}

test('every lesson SVG agrees with the marble colors, sectors or card values in its description', () => {
  const absent = { box: [3, 2, 0], crossed: ['yellow'], alt: { vi: /không có bi vàng/i, en: /no yellow/i } };
  // the taken-out blues lie outside the boxes (class "out"), not crossed: a cross means "this colour is not in the box"
  const removed = { box: [6, 2, 0], groups: [[3, 2, 0], [3, 0, 0]], out: ['blue', 'blue'] };
  const entries = [
    ['hook', hook.figure, { box: [4, 1, 0] }],
    ['why impossible', classification.items[0], { box: [3, 2, 0], crossed: ['yellow'] }],
    ['why certain', classification.items[1], { box: [5, 0, 0], alt: { vi: /5 bi, cả 5 đều đỏ/, en: /5 marbles, all red/ } }],
    ['why possible', classification.items[2], { box: [3, 2, 0] }],
    ['why box change', transformation, { ...removed, alt: { vi: /3 bi đỏ, 2 bi xanh.*chỉ còn 3 bi đỏ/, en: /3 red and 2 blue.*only 3 red.*2 blue marbles/ } }],
    ['why spinner', transfer.items[0], { spinner: ['red', 'blue', 'red', 'blue'], crossed: ['yellow'] }],
    ['why cards', transfer.items[1], { cards: [2, 5, 8, 9] }],
    ['summary', summary.figure, { box: [11, 4, 0], groups: [[5, 0, 0], [3, 2, 0], [3, 2, 0]],
      alt: { vi: /5 bi đỏ.*3 đỏ 2 xanh.*3 đỏ 2 xanh/, en: /5 red.*3 red and 2 blue.*3 red and 2 blue/ } }],
    ['key point certain', certainPoint, { box: [5, 0, 0] }],
    ['key point possible', possiblePoint, { box: [3, 2, 0] }],
    ['key point impossible', impossiblePoint, absent],
    ['key point fewer', fewerPoint, { box: [4, 1, 0] }],
    ['apply', apply.figure, { box: [4, 2, 0] }],
    ['why scale', why.blocks[why.blocks.length - 1], { box: [7, 5, 0], groups: [[4, 0, 0], [3, 1, 0], [0, 4, 0]],
      alt: { vi: /4 bi đỏ; 3 bi đỏ và 1 bi xanh; 4 bi xanh/, en: /4 red; 3 red and 1 blue; 4 blue/ } }]
  ];
  const cards = {
    'r-certain': { box: [5, 0, 0] },
    'r-impossible': absent,
    'r-possible': { box: [2, 2, 0] },   // added picture: a bag of 2 red, 2 blue
    'r-few': { box: [4, 1, 0] },
    'r-many': { box: [4, 1, 0] },
    'r-make': { ...removed, alt: { vi: /Bỏ 2 bi xanh.*chỉ còn bi đỏ/i, en: /2 blues taken out.*only reds/i } }
  };
  assert.deepEqual(Array.from(review.cards, (card) => card.id).sort(), Object.keys(cards).sort());
  for (const card of review.cards) {
    if (cards[card.id]) entries.push([card.id, card.figure, cards[card.id]]);
    else assert.equal(card.figure, undefined, card.id);
  }

  assert.deepEqual(questions.map((q) => q.id).sort(), Object.keys(questionPictures).sort());
  for (const q of questions) {
    const expected = questionPictures[q.id];
    if (expected && !expected.shared && !expected.drawn) entries.push([q.id, q.figure, expected]);
    else if (!expected?.drawn) assert.equal(q.figure, undefined, q.id);
  }
  // a-fair picture options start from the same 4 red, 2 blue box; balls taken out lie outside it (class "out")
  const fairOptions = {
    'Bỏ hết 2 bóng xanh ra': { box: [4, 0, 0], out: ['blue', 'blue'], alt: { vi: /4 bóng đỏ, 2 bóng xanh bỏ ra/, en: /4 red balls with 2 blue balls taken outside/ } },
    'Thêm thật nhiều bóng đỏ': { box: [8, 2, 0], alt: { vi: /8 bóng đỏ và vẫn còn 2 bóng xanh/, en: /8 red balls and 2 blue balls/ } },
    'Bỏ 1 bóng xanh ra': { box: [4, 1, 0], out: ['blue'], alt: { vi: /4 bóng đỏ và 1 bóng xanh, 1 bóng xanh bỏ ra/, en: /4 red balls and 1 blue ball with 1 blue ball outside/ } }
  };
  for (const o of question('a-fair').options) if (o.svg) entries.push(['a-fair option ' + o.text.vi, { svg: o.svg, alt: o.alt }, fairOptions[o.text.vi]]);
  for (const [label, fig, expected] of entries) checkPicture(fig, expected, label);

  // Pictures added with the drag game and the own-words question draw plain circles (no class markers):
  // count the outlined circles by their fill colour and check them against the words.
  const drawn = [];
  const outlined = (svg) => Array.from(svg.matchAll(/<circle\b[^>]*\bstroke="[^"]+"[^>]*>/g), ([tag]) => attr(tag, 'fill'));
  const FILL = { '#dc2626': 'red', '#2563eb': 'blue', '#eab308': 'yellow' };
  const bagSort = question('a-bag-sort');
  const bucketKind = Object.fromEntries(bagSort.buckets.map((b) => [b.id, b.label.en.toLowerCase()]));
  for (const [i, item] of bagSort.items.entries()) {
    const label = 'a-bag-sort card ' + i;
    assertBilingual(item.alt, label + ' alt');
    const marbles = outlined(item.svg).map((fill) => FILL[fill]);
    const counts = marbleCounts(marbles);
    for (const lang of languages) {
      assert.deepEqual(statedCounts(item.text[lang], lang), counts, label + ' ' + lang);
      assert.deepEqual(statedCounts(item.alt[lang].replace(/viên /g, ''), lang), counts, label + ' alt ' + lang);
    }
    assert.equal(model.kind(marbles, 'red'), bucketKind[item.bucket], label + ' bucket');
    drawn.push(item.svg);
  }
  const own = question('a-own');
  const candies = outlined(own.figure.svg);
  const [strawberry, orange] = own.prompt.vi.match(/(\d+) kẹo dâu, (\d+) kẹo cam/).slice(1).map(Number);
  assert.deepEqual([candies.filter((c) => c === '#db2777').length, candies.filter((c) => c === '#ea580c').length, candies.length],
    [strawberry, orange, strawberry + orange], 'a-own candies');
  assert.match(own.figure.alt.vi, new RegExp(`${strawberry} kẹo hồng và ${orange} kẹo cam`));
  assert.match(own.figure.alt.en, new RegExp(`${strawberry} pink candies and ${orange} orange candy`));
  drawn.push(own.figure.svg);
  assert.deepEqual([...figures(lesson)].map((f) => f.svg).sort(), [...entries.map(([, f]) => f.svg), ...drawn].sort());

  for (const [text, q] of [[hook.scenario, hook], [question('c-kind').prompt, question('c-kind')],
    [question('c-make').prompt, question('c-make')], [question('p-whatif').prompt, question('p-whatif')],
    [question('p-whatif').variants[0].prompt, question('p-whatif')],
    ...review.cards.filter((card) => ['r-few', 'r-make'].includes(card.id)).map((card) => [card.front, card])]) {
    const startBox = picture(q.figure.svg).marbles;
    const expected = q.id === 'r-make' ? [3, 2, 0] : marbleCounts(startBox);
    for (const lang of languages) assert.deepEqual(statedCounts(text[lang].split('.')[0], lang), expected);
  }
  const hookBox = picture(hook.figure.svg).marbles;
  assert.equal(model.kind(hookBox, 'red'), 'possible');
  assert.equal(model.kind(hookBox, 'blue'), 'possible');
  assert.match(hook.options[hook.answer].text.vi, /Chưa đúng, vì có thể lấy phải bi xanh/);
});

const labels = {
  certain: { vi: 'chắc chắn', en: 'certain' },
  possible: { vi: 'có thể', en: 'possible' },
  impossible: { vi: 'không thể', en: 'impossible' }
};

// Map "this outcome satisfies the event" to a color so kind can classify card predicates and
// events such as red OR blue, including absent colors like purple which the box model never holds.
const eventKind = (outcomes, matches) => model.kind(outcomes.map((value) => matches(value) ? 'red' : 'blue'), 'red');
const is = (value) => (outcome) => outcome === value;
const redOrBlue = (color) => color === 'red' || color === 'blue';

function remove(color, limit = Infinity) {
  return (box) => {
    let leftToRemove = limit;
    return box.filter((marble) => marble !== color || leftToRemove-- <= 0);
  };
}
const add = (color, n) => (box) => [...box, ...Array(n).fill(color)];

const removeAllBlue = ['Bỏ hết 2 bi xanh ra', 'Take out both blues', remove('blue')];
const removeOneBlue = ['Bỏ 1 bi xanh ra', 'Take out 1 blue', remove('blue', 1)];

// Each row gives the outcomes, the event (in both prompts), and any change to the outcomes.
// Variant rows use the base illustration, which stays on screen when the prompt changes.
const events = {
  'c-kind': [{ source: 'marbles', vi: /Lấy được bi đỏ/, en: /Getting red/, matches: is('red') }],
  'c-make': [{ source: 'marbles', vi: /bi đỏ là chắc chắn/, en: /getting red certain/, matches: is('red'), want: 'certain',
    edits: [removeAllBlue, ['Thêm 3 bi đỏ nữa', 'Add 3 more reds', add('red', 3)], removeOneBlue] }],
  'c-spin': [{ source: 'sectors', vi: /Kim dừng ở màu xanh/, en: /Landing on blue/, matches: is('blue') }],
  'p-kind': [
    { source: 'marbles', vi: /Lấy được bi xanh là/, en: /Getting blue is/, matches: is('blue') },
    { source: 'marbles', vi: /Lấy được bi vàng là/, en: /Getting yellow is/, matches: is('yellow') },
    { source: 'marbles', vi: /Lấy được bi đỏ hoặc bi xanh/, en: /Getting red or blue/, matches: redOrBlue }
  ],
  'p-few': [
    { source: 'marbles', vi: /không thể lấy được bi xanh/, en: /getting blue is impossible/, matches: is('blue'),
      wording: { vi: (k) => `Còn 1 bi xanh nên vẫn ${labels[k].vi} lấy được`, en: (k) => `There is 1 blue, so it is still ${k}` } },
    { source: 'marbles', vi: /chắc chắn lấy được bi đỏ/, en: /getting red is certain/, matches: is('red'),
      wording: { vi: (k) => `Còn bi xanh nên chỉ là ${labels[k].vi}`, en: (k) => `There is a blue, so it is only ${k}` } }
  ],
  'p-spin': [
    { source: 'sectors', vi: /Kim dừng ở màu vàng/, en: /Landing on yellow/, matches: is('yellow') },
    { source: 'sectors', vi: /Kim dừng ở màu tím/, en: /Landing on purple/, matches: is('purple') }
  ],
  'p-cards': [
    { source: 'cards', vi: /số bé hơn 10/, en: /number less than 10/, matches: (n) => n < 10 },
    { source: 'cards', vi: /thẻ số 7/, en: /Getting 7/, matches: is(7) },
    { source: 'cards', vi: /thẻ số 8/, en: /Getting 8/, matches: is(8) }
  ],
  'p-make': [
    { source: 'marbles', vi: /bi vàng là có thể/, en: /getting yellow to be possible/, matches: is('yellow'), want: 'possible',
      edits: [['Thêm 1 bi vàng vào hộp', 'Put 1 yellow in', add('yellow', 1)],
        ['Bỏ bớt 1 bi đỏ ra', 'Take out 1 red', remove('red', 1)], ['Lắc thật kĩ chiếc hộp', 'Shake the box well', (box) => box]] },
    { source: 'marbles', vi: /bi xanh là không thể/, en: /getting blue to be impossible/, matches: is('blue'), want: 'impossible',
      edits: [removeAllBlue, removeOneBlue, ['Thêm thật nhiều bi đỏ', 'Add lots of reds', add('red', 5)]] }
  ],
  'p-whatif': [
    { source: 'marbles', vi: /Bỏ thêm 1 bi xanh.*Lấy được bi đỏ/, en: /Put 1 blue in.*getting red/, matches: is('red'), change: add('blue', 1) },
    { source: 'marbles', vi: /Lấy được bi xanh là không thể.*Bỏ thêm 1 bi xanh/, en: /blue is impossible.*Put 1 blue in/, matches: is('blue'), change: add('blue', 1) }
  ],
  'm3-ch-whatif-one-blue': [{ source: 'marbles', vi: /bớt 1 bi xanh, lấy được bi đỏ/, en: /Take out 1 blue\. Getting red/, matches: is('red'),
    wording: { vi: (k) => 'Vẫn ' + labels[k].vi, en: (k) => 'Still ' + k } }],
  'a-prize': [{ source: 'marbles', vi: /Hà nhận được kẹo/, en: /Winning a sweet/, matches: is('red') }],
  'a-yellow': [{ source: 'marbles', vi: /Bình bốc được bóng vàng/, en: /Getting a yellow ball/, matches: is('yellow') }],
  'a-fair': [{ source: 'marbles', vi: /chắc chắn nhận được kẹo/, en: /certain of a sweet/, matches: is('red'), want: 'certain',
    edits: [['Bỏ hết 2 bóng xanh ra', 'Take out both blue balls', remove('blue')],
      ['Thêm thật nhiều bóng đỏ', 'Add lots of red balls', add('red', 4)], ['Bỏ 1 bóng xanh ra', 'Take out 1 blue ball', remove('blue', 1)]] }]
};

test('every pictured MCQ and variant marks the answer supported by the pictured outcomes and event', () => {
  assert.match(apply.intro.vi, /bóng đỏ thì nhận kẹo, bóng xanh thì nhận bút chì/);
  assert.match(apply.intro.en, /red ball wins a sweet, a blue ball wins a pencil/);
  assert.deepEqual(questions.filter((q) => q.type === 'mcq').map((q) => q.id).sort(), Object.keys(events).sort());
  for (const [qid, rows] of Object.entries(events)) {
    const q = question(qid);
    const variants = [q, ...(q.variants || [])];
    assert.equal(variants.length, rows.length, qid);
    for (const [i, row] of rows.entries()) {
      const item = variants[i];
      const context = i ? `${qid} variant ${i}` : qid;
      const fig = item.figure || q.figure || (questionPictures[qid].shared && apply.figure);
      const outcomes = picture(fig.svg)[row.source];
      assert.ok(outcomes.length, context);
      for (const lang of languages) assert.match(item.prompt[lang], row[lang], context);
      const correct = Array.from(item.options).filter((option) => option.correct === true);
      assert.equal(correct.length, 1, context);
      const before = eventKind(outcomes, row.matches);

      if (row.edits) {
        assert.equal(item.options.length, row.edits.length, context);
        for (const [vi, en, edit] of row.edits) {
          const option = item.options.find((o) => o.text.vi === vi);
          assert.equal(option?.text.en, en, context + ' ' + vi);
          assert.equal(option.correct === true, eventKind(edit(outcomes), row.matches) === row.want, context + ' ' + vi);
        }
      } else {
        const right = correct[0].text;
        for (const lang of languages) {
          const expected = row.change
            ? (lang === 'vi' ? 'từ ' : 'from ') + labels[before][lang] +
                (lang === 'vi' ? ' thành ' : ' to ') + labels[eventKind(row.change(outcomes), row.matches)][lang]
            : row.wording ? row.wording[lang](before) : labels[before][lang];
          assert.equal(right[lang].toLowerCase(), expected.toLowerCase(), context + ' ' + lang);
        }
      }
    }
  }
});

test('the numeric answers and common errors follow from the balls in each question', () => {
  const removeQuestion = question('p-remove');
  const initial = picture(removeQuestion.figure.svg).marbles;
  const reds = initial.filter(is('red'));
  const others = initial.filter((color) => color !== 'red');
  // review of PR #45: one reading only. The child LOOKS and CHOOSES what to take out ("bỏ ra"), so the answer is the 2 blues,
  // not 3 (the blind "draw until you surely have a red" puzzle); the 3 is answered as exactly that misreading.
  assert.match(removeQuestion.prompt.vi, /được nhìn và chọn bi để bỏ ra khỏi hộp\. Phải bỏ ra ít nhất.*bi đỏ là chắc chắn/);
  assert.match(removeQuestion.prompt.en, /look and choose which marbles to take out.*At least.*take out.*getting red is certain/);
  assert.doesNotMatch(removeQuestion.prompt.vi, /lấy ra/);
  assert.equal(model.kind(reds, 'red'), 'certain');
  assert.equal(model.kind([...reds, others[0]], 'red'), 'possible');
  assert.equal(removeQuestion.answer, others.length);
  assert.deepEqual(Array.from(removeQuestion.commonErrors, ({ value }) => value),
    [others.length - 1, others.length + 1, initial.length, 0]); // one blue left, the blind-draw reading, emptying the box, nothing
  const blind = removeQuestion.commonErrors.find((e) => e.value === others.length + 1).feedback;
  assert.match(blind.vi, /bốc không nhìn/); assert.match(blind.vi, /được chọn/);
  assert.match(blind.en, /blind/); assert.match(blind.en, /choose/);

  const buildQuestion = question('a-self');
  // its own picture (the shared apply picture has 4 red and 2 blue): another box with only red balls
  const vi = buildQuestion.prompt.vi.match(/hộp khác\. Hộp này chỉ có (\d+) bóng đỏ như hình\. Thêm ít nhất.*bóng xanh là có thể/);
  const en = buildQuestion.prompt.en.match(/another box\. It has only (\d+) red balls, as in the picture\. At least.*blue balls.*getting blue is possible/);
  assert.deepEqual(marbleCounts(picture(buildQuestion.figure.svg).marbles), [Number(vi && vi[1]), 0, 0]);
  assert.ok(vi && en, buildQuestion.id);
  assert.equal(vi[1], en[1]);
  const redCount = Number(vi[1]);
  const redOnly = Array(redCount).fill('red');
  const firstPossible = Array.from({ length: 11 - redCount }, (_, n) => n)
    .find((n) => model.kind(add('blue', n)(redOnly), 'blue') === 'possible');
  assert.equal(buildQuestion.answer, firstPossible);
  assert.deepEqual(Array.from(buildQuestion.commonErrors, ({ value }) => value),
    [0, redCount, redCount + 1]); // adding none, matching the red count, or outnumbering the reds
  for (const q of [removeQuestion, buildQuestion]) {
    assert.equal(q.type, 'numeric');
    assert.equal(q.tolerance, 0);
    assert.ok(q.commonErrors.every((error) => error.value !== q.answer), q.id);
  }
});

test('p-sort puts each stated event in the bucket determined by the picture', () => {
  const q = question('p-sort');
  const { marbles } = picture(q.figure.svg);
  const prompts = [
    ['Lấy được bi đỏ', 'Getting red', is('red')],
    ['Lấy được bi xanh', 'Getting blue', is('blue')],
    ['Lấy được bi vàng', 'Getting yellow', is('yellow')],
    ['Lấy được bi đỏ hoặc bi xanh', 'Getting red or blue', redOrBlue]
  ];
  assert.equal(q.type, 'classify');
  assert.deepEqual(Array.from(q.buckets, ({ id }) => id).sort(), [...kinds].sort());
  assert.equal(q.items.length, prompts.length);
  for (const [vi, en, matches] of prompts) {
    const item = q.items.find((o) => o.text.vi === vi);
    assert.equal(item?.text.en, en);
    assert.equal(item.bucket, eventKind(marbles, matches), vi);
  }
});

test('all MCQ options have bilingual feedback and each distractor has its own feedback', () => {
  for (const id of ['p-kind', 'p-few', 'p-spin', 'p-cards', 'p-make', 'p-whatif']) {
    assert.ok(question(id).variants?.length, id);
  }
  for (const q of questions.filter((q) => q.type === 'mcq')) {
    for (const [i, item] of [q, ...(q.variants || [])].entries()) {
      const context = i ? `${q.id} variant ${i}` : q.id;
      for (const opt of item.options) assertBilingual(opt.feedback, context);
      const wrong = item.options.filter((opt) => !opt.correct);
      for (const lang of languages) {
        assert.equal(new Set(wrong.map((opt) => opt.feedback[lang].trim().replace(/\s+/g, ' '))).size, wrong.length,
          context + ' ' + lang + ' distractor feedback');
      }
    }
  }
});

test('the Toán 3 chapter, automatic tasks, skills and May exam link to the lesson', () => {
  assert.deepEqual(Array.from(KL.validate.lesson(lesson)), []);
  assert.equal(KL.nodes[id].grade, 3);
  assert.equal(KL.nodes[id].subject, 'math');
  assert.deepEqual([...KL.nodes[id].prerequisites], []);
  assert.equal(KL.mastery.state({ lessons: {} }, id), 'available');
  const chapter = KL.courses.get('toan3').chapters.find((c) => c.title.vi === 'Thống kê và xác suất');
  assert.deepEqual([...chapter.ids], ['m3-data-tables', 'm3-data-compare', id]);

  assert.equal(explore.widget, widget);
  assert.deepEqual(Array.from(explore.tasks, ({ id }) => id), ['certain', 'impossible', 'possible', 'draw', 'self']);
  assert.ok(explore.tasks.every((task) => task.auto === true));
  assert.match(explore.tasks.find((task) => task.id === 'draw').text.vi, new RegExp(`\\b${model.DRAWS_FOR_TASK} lần\\b`));
  assert.deepEqual(Array.from(model.BOXES, ({ id, box }) => [id, marbleCounts(box)]),
    [['A', [5, 0, 0]], ['B', [3, 2, 0]], ['C', [4, 1, 0]]]);
  const mixed = model.make({ blue: 2, red: 3 });
  assert.deepEqual([...mixed], ['red', 'red', 'red', 'blue', 'blue']);
  assert.deepEqual({ ...model.describe(mixed) }, { vi: '3 bi đỏ và 2 bi xanh', en: '3 red and 2 blue' });

  const skills = KL.skillMap.toan3.filter((skill) => skill.lesson === id);
  assert.deepEqual(Array.from(skills, ({ id }) => id).sort(), ['ch-kind', 'ch-make']);
  assert.deepEqual(Array.from(skills).flatMap((skill) => [...skill.qs]).sort(), questions.map((q) => q.id).sort());

  const items = KL.mockExams.items(KL.mockExams.get(examId));
  for (const key of ['t3-certain', 't3-impossible', 't3-possible']) {
    assert.equal(items.find((item) => item.key === key)?.review, id, key);
    assert.equal(KL.skillMap.tags['exam:' + examId][key], 'ch-kind', key);
  }
});

test('the spinner pointer sits in the middle of a part, never on a border', () => {
  for (const sectors of [['red', 'blue', 'yellow'], ['red', 'blue', 'red', 'blue'], ['blue', 'blue', 'blue', 'blue']]) {
    const svg = model.spinnerSvg(sectors, { cx: 200, cy: 118, r: 84 });
    const n = sectors.length;
    // the first part spans -180/n .. 180/n degrees around the pointer at 0 degrees (straight up)
    const first = marks(svg, 'path', 'sector')[0];
    const d = attr(first, 'd');
    const pts = Array.from(d.matchAll(/(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/g), ([, x, y]) => [Number(x), Number(y)]);
    const [p0, p1] = [pts[1], pts[pts.length - 1]];
    const deg = ([x, y]) => (Math.atan2(x - 200, 118 - y) * 180 / Math.PI);
    assert.ok(Math.abs(deg(p0) + 180 / n) < 0.5, n + ' parts: first edge at ' + deg(p0));
    assert.ok(Math.abs(deg(p1) - 180 / n) < 0.5, n + ' parts: second edge at ' + deg(p1));
  }
});

test('m3-chance: SVG text fits enclosing rect (Rule 91)', () => {
  function checkSvgTextInBox(svg) {
    const num = (s, k) => +(s.match(new RegExp('\\b' + k + '="([\\d.]+)"')) || [])[1];
    const rects = [...svg.matchAll(/<rect\b[^>]*>/g)]
      .map((m) => ({ x: num(m[0], 'x') || 0, y: num(m[0], 'y') || 0, w: num(m[0], 'width'), h: num(m[0], 'height') }))
      .filter((r) => r.w && r.h);
    const errs = [];
    let viFs = 0;   // size of the last VI (non-en) line; KL.svg.t draws its EN line right after it at 0.8x
    for (const m of svg.matchAll(/<text\b([^>]*)>([^<]+)<\/text>/g)) {
      const a = m[1], tx = num(a, 'x'), ty = num(a, 'y'), fs = num(a, 'font-size') || 18, txt = m[2].trim();
      const isEn = /\bclass="[^"]*\ben\b/.test(a);
      // A class="en" line already drawn smaller than its VI line has its real size in font-size: no extra factor.
      // Only a full-size en-swap label (EN as big as its VI line) gets 0.8 for the narrower English letters.
      const factor = isEn && fs >= viFs - 0.5 ? 0.8 : 1;
      if (!isEn) viFs = fs;
      if (!txt || Number.isNaN(tx) || Number.isNaN(ty)) continue;
      const box = rects.filter((r) => tx >= r.x && tx <= r.x + r.w && ty >= r.y && ty <= r.y + r.h)
        .sort((p, q) => p.w * p.h - q.w * q.h)[0];
      if (!box) continue;
      const est = txt.length * 0.55 * fs * factor;
      if (est >= box.w - 16) errs.push(`"${txt}" est=${est.toFixed(1)} >= boxW-16=${box.w - 16}`);
    }
    return errs;
  }
  const bad = '<svg viewBox="0 0 400 100"><rect x="10" y="10" width="80" height="50"/><text x="50" y="40" font-size="20">CHỮ RẤT DÀI TRÀN KHUNG</text></svg>';
  assert.ok(checkSvgTextInBox(bad).length > 0, 'negative self-test must catch overflowing text');
  const svgs = [...figures(lesson)].map((f) => f.svg);
  assert.ok(svgs.length > 0);
  svgs.forEach((s, i) => [...s.matchAll(/<text\b([^>]*)>/g)].filter((m) => !/\bclass="[^"]*\ben\b/.test(m[1])).forEach((m) => {
    const f = +(m[1].match(/\bfont-size="([\d.]+)"/) || [])[1];
    assert.ok(f >= 18, 'svg #' + i + ': VI figure text must be >= 18: ' + m[0]);
  }));
  svgs.forEach((s, i) => assert.deepEqual(checkSvgTextInBox(s), [], 'svg #' + i));
});
