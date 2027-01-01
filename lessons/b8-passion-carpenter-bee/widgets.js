/* b8-passion-carpenter-bee/lab — interactive games for passion flower pollination */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function q(vi, en) { return { vi: vi, en: en }; }

  var NEED = 4;

  var GAMES = [
    {
      id: 'yield',
      task: 'b8lk-t1',
      name: q('Giàn đậu trái ít hơn hay nhiều hơn?', 'Fewer fruits or more on the trellis?'),
      rule: q(
        'Mỗi câu giả sử thay đổi một việc quanh giàn chanh dây giống vỏ vàng. Con đoán số trái đậu sẽ đổi ra sao.',
        'Each case supposes one change around a yellow passion fruit trellis. Guess how fruit set will change.'
      ),
      choices: [
        q('Ít hơn', 'Fewer fruits'),
        q('Gần như vẫn thế', 'Much the same'),
        q('Nhiều hơn', 'More fruits')
      ],
      cases: [
        {
          id: 'y1',
          label: q('Sơn cọc', 'Paint posts'),
          ask: q(
            'Giả sử người ta sơn lại các cọc giàn từ nâu sang xanh lá, còn hoa và ong vẫn như cũ. Số trái đậu sẽ ra sao?',
            'Suppose people repaint the trellis posts from brown to green while flowers and bees stay the same. How will fruit set change?'
          ),
          answer: 1,
          why: q(
            'Màu sơn của cọc giàn không làm đổi số hoa mở hay số ong bầu chở phấn, nên số trái đậu gần như vẫn thế.',
            'Post paint does not change open flowers or carpenter bees moving pollen, so fruit set stays much the same.'
          ),
          kind: 'paint'
        },
        {
          id: 'y2',
          label: q('Trùm lưới', 'Net trellis'),
          ask: q(
            'Giả sử trùm lưới kín cả giàn chanh dây vỏ vàng suốt buổi trưa lúc hoa mở cánh. Số trái đậu sẽ ra sao?',
            'Suppose fine netting covers the yellow passion fruit trellis all midday while flowers open. How will fruit set change?'
          ),
          answer: 0,
          why: q(
            'Lưới kín chặn ong bầu bay vào hoa lúc nở, nên phấn cây khác không tới được đầu nhuỵ và trái đậu ít hẳn.',
            'Tight netting blocks carpenter bees during midday bloom, so pollen from another plant cannot reach the stigma and fewer fruits form.'
          ),
          kind: 'net'
        },
        {
          id: 'y3',
          label: q('Hết ong bầu', 'No big bees'),
          ask: q(
            'Giả sử ong bầu bỏ đi hết, trên giàn chanh dây vỏ vàng chỉ còn ong mật tới lấy phấn và mật. Số trái đậu sẽ ra sao?',
            'Suppose carpenter bees leave and only honeybees visit the yellow passion flowers for food. How will fruit set change?'
          ),
          answer: 0,
          why: q(
            'Ong mật thân nhỏ nên thường lấy phấn và mật phía dưới mà lưng ít chạm đầu nhuỵ cao, khiến số trái đậu giảm mạnh.',
            'Honeybees are small and usually take pollen and nectar below without brushing the high stigma, so far fewer fruits form.'
          ),
          kind: 'smallonly'
        },
        {
          id: 'y4',
          label: q('Quẹt tay', 'Hand brush'),
          ask: q(
            'Giả sử ngoại dùng tăm bông quẹt phấn từ cây chanh dây vỏ vàng khác sang từng hoa mới nở. Số trái đậu sẽ ra sao?',
            'Suppose Grandma uses a cotton bud to brush pollen from another yellow passion plant onto each fresh flower. How will fruit set change?'
          ),
          answer: 2,
          why: q(
            'Quẹt phấn từ cây khác thẳng lên đầu nhuỵ giúp nhiều hoa thụ phấn thành công hơn, nên số trái đậu tăng lên.',
            'Brushing pollen from another plant directly onto the stigma helps many more flowers set fruit.'
          ),
          kind: 'hand'
        },
        {
          id: 'y5',
          label: q('Thêm ong', 'More bees'),
          ask: q(
            'Giả sử quanh vườn có thêm nhiều ong bầu bay qua lại giữa các cây chanh dây vỏ vàng đang nở. Số trái đậu sẽ ra sao?',
            'Suppose more carpenter bees fly back and forth between blooming yellow passion plants. How will fruit set change?'
          ),
          answer: 2,
          why: q(
            'Nhiều ong bầu bay giữa các cây khác nhau hơn giúp nhiều hoa nhận được phấn phù hợp, nên số trái đậu nhiều hơn.',
            'More carpenter bees moving between different plants bring compatible pollen to more flowers, increasing fruit set.'
          ),
          kind: 'morebees'
        },
        {
          id: 'y6',
          label: q('Bảng tên', 'Name sign'),
          ask: q(
            'Giả sử người ta treo thêm bảng ghi tên giống chanh dây vỏ vàng lên đầu giàn cho dễ nhớ. Số trái đậu sẽ ra sao?',
            'Suppose someone hangs a name sign for the yellow passion variety on the trellis post. How will fruit set change?'
          ),
          answer: 1,
          why: q(
            'Bảng tên chỉ giúp người trồng ghi nhớ, không thay đổi hoa hay ong chở phấn, nên số trái đậu gần như vẫn thế.',
            'A name sign only helps the grower remember and does not affect flowers or pollinators, so fruit set stays much the same.'
          ),
          kind: 'sign'
        }
      ]
    },
    {
      id: 'visitor',
      task: 'b8lk-t2',
      name: q('Ai làm gì ở hoa này?', 'Who does what at this flower?'),
      rule: q(
        'Đọc kĩ hành vi của từng con vật quanh bông chanh dây rồi đoán vai trò của nó.',
        'Read what each animal does around the passion flower, then guess its role.'
      ),
      choices: [
        q('Chở phấn giúp hoa', 'Moves pollen for flower'),
        q('Lấy phấn, mật mà ít giúp', 'Takes food, little help'),
        q('Tới rình mồi', 'Waits for prey')
      ],
      cases: [
        {
          id: 'v1',
          label: q('Ong bầu', 'Big bee'),
          ask: q(
            'Một con ong bầu đen to chui vào uống mật, lưng cọ trúng bao phấn lẫn đầu nhuỵ rồi bay sang hoa cây khác.',
            'A large black carpenter bee crawls in for nectar, brushes both anthers and stigma, then flies to another plant.'
          ),
          answer: 0,
          why: q(
            'Ong bầu đủ cao để lưng dính phấn ở cây này rồi quẹt trúng đầu nhuỵ cây khác, nên nó chở phấn giúp hoa.',
            'The carpenter bee is tall enough to pick up pollen on its back and brush the stigma on another plant.'
          ),
          kind: 'carpenter'
        },
        {
          id: 'v2',
          label: q('Nhện hoa', 'Spider'),
          ask: q(
            'Một con nhện nằm im dưới cánh hoa, không ăn phấn cũng không uống mật mà chờ ruồi nhỏ đậu xuống.',
            'A spider sits still under a petal, taking neither pollen nor nectar, waiting for small flies to land.'
          ),
          answer: 2,
          why: q(
            'Nhện không ăn mật hoa; nó dùng bông hoa làm chỗ nấp để rình bắt côn trùng nhỏ ghé qua.',
            'The spider does not feed on nectar; it uses the flower as a hiding place to ambush visiting insects.'
          ),
          kind: 'spider'
        },
        {
          id: 'v3',
          label: q('Bọ ngựa', 'Mantis'),
          ask: q(
            'Một con bọ ngựa bám sát cuống hoa, giơ hai càng trước lên chờ bắt những con ong bay tới.',
            'A praying mantis clings beside the flower stalk with front legs raised, waiting to grab arriving bees.'
          ),
          answer: 2,
          why: q(
            'Bọ ngựa là động vật săn mồi; nó chờ gần hoa vì hoa thu hút nhiều côn trùng bay tới.',
            'The mantis is a predator; it waits near flowers because blooms attract plenty of flying insect prey.'
          ),
          kind: 'mantis'
        },
        {
          id: 'v4',
          label: q('Ong mật', 'Honeybee'),
          ask: q(
            'Một con ong mật nhỏ luồn dưới vòng mật lấy phấn và mật, nhưng lưng quá thấp nên hầu như không chạm đầu nhuỵ.',
            'A small honeybee slips underneath to collect pollen and nectar, but its back is too low to touch the stigma.'
          ),
          answer: 1,
          why: q(
            'Ong mật lấy được phấn và mật cho tổ nhưng thân nhỏ quá nên ít đưa phấn lên tới đầu nhuỵ hoa chanh dây.',
            'Honeybees gather pollen and nectar for their hive, yet their small bodies rarely reach the high passion flower stigma.'
          ),
          kind: 'honeybee'
        },
        {
          id: 'v5',
          label: q('Cắn hông', 'Side bite'),
          ask: q(
            'Một con ong nhỏ cắn thủng bên hông đài hoa để hút mật từ ngoài vào, không hề chui qua tán bao phấn và đầu nhuỵ.',
            'A tiny bee bites a hole in the side of the flower base to drink nectar from outside without passing the anthers or stigma.'
          ),
          answer: 1,
          why: q(
            'Con ong này chỉ lấy mật qua lỗ bên hông mà không chạm bao phấn hay đầu nhuỵ, nên hầu như không giúp thụ phấn.',
            'This bee takes nectar through a side hole without touching anthers or stigma, so it gives almost no pollination help.'
          ),
          kind: 'robber'
        },
        {
          id: 'v6',
          label: q('Ong to', 'Other bee'),
          ask: q(
            'Một loài ong to khác có phần ngực cao chui vào uống mật, lưng phủ đầy phấn vàng rồi quẹt trúng đầu nhuỵ cây khác.',
            'Another large bee with a tall thorax drinks nectar, coats its back with yellow pollen, and brushes another plant’s stigma.'
          ),
          answer: 0,
          why: q(
            'Loài ong có thân đủ cao để chạm cả bao phấn lẫn đầu nhuỵ giữa các cây khác nhau đều giúp hoa thụ phấn tốt.',
            'Any bee tall enough to brush both anthers and stigmas across different plants helps pollinate the flower well.'
          ),
          kind: 'otherbig'
        }
      ]
    }
  ];

  function drawScene(c) {
    var k = c.kind;
    var g = '<rect x="14" y="14" width="176" height="148" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>';
    if (k === 'paint' || k === 'net' || k === 'smallonly' || k === 'hand' || k === 'morebees' || k === 'sign') {
      var postCol = k === 'paint' ? '#16a34a' : '#92400e';
      g += '<rect x="28" y="42" width="10" height="106" rx="3" fill="' + postCol + '"/>';
      g += '<rect x="166" y="42" width="10" height="106" rx="3" fill="' + postCol + '"/>';
      g += '<rect x="24" y="34" width="156" height="10" rx="3" fill="' + postCol + '"/>';
      g += '<path d="M38 46 Q74 68 102 52 Q132 68 166 46" fill="none" stroke="#15803d" stroke-width="3.5"/>';
      [62, 102, 142].forEach(function (fx) {
        g += '<circle cx="' + fx + '" cy="76" r="13" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>';
        g += '<circle cx="' + fx + '" cy="76" r="5" fill="#7c3aed"/>';
      });
      if (k === 'net') {
        g += '<rect x="26" y="34" width="152" height="114" rx="5" fill="#e2e8f0" fill-opacity="0.45" stroke="#475569" stroke-width="2" stroke-dasharray="6 4"/>';
        g += '<line x1="76" y1="34" x2="76" y2="148" stroke="#64748b" stroke-width="1.5" stroke-dasharray="4 4"/>';
        g += '<line x1="128" y1="34" x2="128" y2="148" stroke="#64748b" stroke-width="1.5" stroke-dasharray="4 4"/>';
      } else if (k === 'smallonly') {
        [68, 108, 138].forEach(function (bx) {
          g += '<ellipse cx="' + bx + '" cy="100" rx="7" ry="4" fill="#f59e0b" stroke="#78350f" stroke-width="1.5"/>';
        });
      } else if (k === 'hand') {
        g += '<line x1="136" y1="136" x2="104" y2="82" stroke="#64748b" stroke-width="3.5" stroke-linecap="round"/>';
        g += '<circle cx="103" cy="80" r="6" fill="#fde047" stroke="#ca8a04" stroke-width="2"/>';
      } else if (k === 'morebees') {
        [62, 102, 142].forEach(function (bx) {
          g += '<ellipse cx="' + bx + '" cy="112" rx="12" ry="7" fill="#1e293b"/>';
          g += '<circle cx="' + bx + '" cy="107" r="3.5" fill="#facc15"/>';
        });
      } else if (k === 'sign') {
        g += '<rect x="114" y="106" width="46" height="28" rx="4" fill="#ffffff" stroke="#0f172a" stroke-width="2"/>';
        g += '<line x1="122" y1="118" x2="152" y2="118" stroke="#334155" stroke-width="2.5"/>';
        g += '<line x1="122" y1="126" x2="144" y2="126" stroke="#94a3b8" stroke-width="2"/>';
      } else if (k === 'paint') {
        g += '<rect x="78" y="114" width="34" height="28" rx="4" fill="#16a34a" stroke="#14532d" stroke-width="2"/>';
        g += '<line x1="114" y1="124" x2="142" y2="108" stroke="#92400e" stroke-width="3.5" stroke-linecap="round"/>';
      }
    } else {
      g += '<rect x="28" y="122" width="148" height="14" rx="5" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>';
      g += '<rect x="96" y="54" width="12" height="68" rx="4" fill="#65a30d"/>';
      g += '<line x1="102" y1="60" x2="62" y2="70" stroke="#4d7c0f" stroke-width="3.5"/>';
      g += '<line x1="102" y1="60" x2="142" y2="70" stroke="#4d7c0f" stroke-width="3.5"/>';
      g += '<circle cx="58" cy="72" r="7" fill="#16a34a"/>';
      g += '<circle cx="146" cy="72" r="7" fill="#eab308"/>';
      if (k === 'carpenter' || k === 'otherbig') {
        var col = k === 'carpenter' ? '#0f172a' : '#7c2d12';
        g += '<ellipse cx="68" cy="98" rx="22" ry="18" fill="' + col + '"/>';
        g += '<ellipse cx="68" cy="82" rx="11" ry="4" fill="#fde047"/>';
      } else if (k === 'honeybee') {
        g += '<ellipse cx="68" cy="112" rx="12" ry="7" fill="#f59e0b" stroke="#78350f" stroke-width="1.8"/>';
        g += '<line x1="65" y1="106" x2="65" y2="118" stroke="#0f172a" stroke-width="2"/>';
        g += '<line x1="71" y1="106" x2="71" y2="118" stroke="#0f172a" stroke-width="2"/>';
      } else if (k === 'robber') {
        g += '<ellipse cx="42" cy="130" rx="10" ry="6" fill="#334155"/>';
        g += '<circle cx="54" cy="130" r="2.5" fill="#dc2626"/>';
      } else if (k === 'spider') {
        g += '<circle cx="152" cy="144" r="8" fill="#475569"/>';
        g += '<line x1="140" y1="138" x2="164" y2="150" stroke="#475569" stroke-width="2"/>';
        g += '<line x1="140" y1="150" x2="164" y2="138" stroke="#475569" stroke-width="2"/>';
      } else if (k === 'mantis') {
        g += '<line x1="164" y1="142" x2="146" y2="108" stroke="#15803d" stroke-width="4" stroke-linecap="round"/>';
        g += '<line x1="146" y1="108" x2="134" y2="118" stroke="#15803d" stroke-width="3" stroke-linecap="round"/>';
        g += '<circle cx="144" cy="102" r="5" fill="#16a34a"/>';
      }
    }
    return g;
  }

  function draw(gi, ci, shown) {
    var g = GAMES[gi];
    var c = g.cases[ci];
    var t = KL.svg.t;
    var body = '<rect width="400" height="232" rx="14" fill="#f1f5f9"/>';
    body += drawScene(c);
    body += KL.svg.arrow(194, 88, 214, 88, '#0284c7', 4);
    if (!shown) {
      body += '<rect x="218" y="14" width="168" height="148" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="2" stroke-dasharray="6 4"/>';
      body += t(302, 98, '?', '?', { size: 38, weight: 800, fill: '#dc2626' });
    } else {
      var shortVi, shortEn;
      if (gi === 0) {
        shortVi = c.answer === 0 ? 'Ít hơn' : (c.answer === 1 ? 'Vẫn thế' : 'Nhiều hơn');
        shortEn = c.answer === 0 ? 'Fewer' : (c.answer === 1 ? 'Same' : 'More');
      } else {
        shortVi = c.answer === 0 ? 'Chở phấn' : (c.answer === 1 ? 'Ít giúp' : 'Rình mồi');
        shortEn = c.answer === 0 ? 'Pollinates' : (c.answer === 1 ? 'Little help' : 'Ambushes');
      }
      body += '<rect class="found" x="218" y="14" width="168" height="148" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="2.5"/>';
      body += t(302, 82, shortVi, shortEn, { size: 22, weight: 700, fill: '#14532d' });
    }
    body += t(200, 192, c.label.vi, c.label.en, { size: 22, weight: 700, fill: '#0f172a' });
    return body;
  }

  function mount(host, ctx) {
    var h = KL.ui.h;
    var bi = KL.ui.bi;
    var clear = KL.ui.clear;

    var gi = 0;
    var ci = 0;
    var won = GAMES.map(function () { return {}; });
    var lock = GAMES.map(function () { return {}; });
    var seen = GAMES.map(function () { return {}; });
    var done = GAMES.map(function () { return false; });
    var msg = null;

    var modeRow = h('div.wk-seg', { 'data-role': 'mode' });
    var caseRow = h('div.wk-seg', { 'data-role': 'case' });
    var ruleEl = h('div.wk-readout', { 'data-role': 'rule' });
    var askEl = h('div.wk-readout', { 'data-role': 'ask' });
    var pic = KL.svg.create(400, 232, {
      alt: q('Hình của câu đang chọn. Kết quả chỉ hiện sau khi con đoán.', 'Picture for the chosen case. The result shows only after the guess.')
    });
    pic.setAttribute('data-role', 'picture');
    var pickRow = h('div.wk-seg', { 'data-role': 'pick' });
    var outEl = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });

    var modeBtns = GAMES.map(function (g, i) {
      var b = h('button', {
        type: 'button',
        'data-value': String(i),
        onclick: function () {
          gi = i;
          ci = 0;
          msg = null;
          render();
        }
      }, bi(g.name));
      modeRow.appendChild(b);
      return b;
    });

    var caseBtns = [0, 1, 2, 3, 4, 5].map(function (i) {
      var b = h('button', {
        type: 'button',
        'data-value': String(i),
        onclick: function () {
          ci = i;
          msg = null;
          render();
        }
      }, String(i + 1));
      caseRow.appendChild(b);
      return b;
    });

    var pickBtns = [0, 1, 2].map(function (p) {
      var b = h('button', {
        type: 'button',
        'data-value': String(p),
        onclick: function () {
          choose(p);
        }
      }, '');
      pickRow.appendChild(b);
      return b;
    });

    function unlocked(gIdx) {
      var g = GAMES[gIdx];
      return g.cases.some(function (c) { return !won[gIdx][c.id] && !lock[gIdx][c.id]; });
    }

    function unlockAll(gIdx) {
      var keys = Object.keys(lock[gIdx]);
      lock[gIdx] = {};
      keys.forEach(function (k) { delete seen[gIdx][k]; });
      return keys.length > 0;
    }

    function choose(p) {
      var g = GAMES[gi];
      var c = g.cases[ci];
      var id = c.id;
      if (seen[gi][id]) {
        msg = q(
          'Câu này đã hiện kết quả. Con chọn câu khác để đoán lần đầu.',
          'This case already shows its result. Pick another case for a first guess.'
        );
        render();
        return;
      }
      if (lock[gi][id]) {
        msg = q(
          'Câu này đang khoá tạm. Con đoán đúng một câu khác để mở lại.',
          'This case is paused. Get another case right to reopen it.'
        );
        render();
        return;
      }
      seen[gi][id] = true;
      if (p === c.answer) {
        won[gi][id] = true;
        var reopened = unlockAll(gi);
        var count = Object.keys(won[gi]).length;
        if (count >= NEED && !done[gi]) {
          done[gi] = true;
          ctx.done(g.task);
        }
        msg = q(
          (reopened ? 'Đúng ngay lần đầu; các câu trước đã mở lại. ' : 'Đúng ngay lần đầu. ') + c.why.vi,
          (reopened ? 'Right on the first try; paused cases reopened. ' : 'Right on the first try. ') + c.why.en
        );
      } else {
        lock[gi][id] = true;
        var allBlocked = !unlocked(gi);
        if (allBlocked) {
          unlockAll(gi);
          seen[gi] = {};
          Object.keys(won[gi]).forEach(function (k) { seen[gi][k] = true; });
          msg = q(
            'Chưa đúng. Các câu sai đã mở lại, con bấm thử lại nhé. ' + c.why.vi,
            'Not quite. Missed cases have reopened; try again. ' + c.why.en
          );
        } else {
          msg = q('Chưa đúng. ' + c.why.vi, 'Not quite. ' + c.why.en);
        }
      }
      render();
    }

    function render() {
      var g = GAMES[gi];
      var c = g.cases[ci];
      modeBtns.forEach(function (b, i) {
        b.setAttribute('aria-pressed', String(i === gi));
        b.setAttribute('data-mark', done[i] ? 'ok' : '');
      });
      caseBtns.forEach(function (b, i) {
        var cc = g.cases[i];
        clear(b);
        b.appendChild(bi(cc.label));
        b.setAttribute('aria-pressed', String(i === ci));
        var mk = won[gi][cc.id] ? 'ok' : (lock[gi][cc.id] ? 'lock' : '');
        b.setAttribute('data-mark', mk);
      });
      pickBtns.forEach(function (b, p) {
        clear(b);
        b.appendChild(bi(g.choices[p]));
        b.setAttribute('aria-pressed', 'false');
        b.setAttribute('data-mark', '');
      });
      clear(ruleEl);
      ruleEl.appendChild(bi(g.rule));
      clear(askEl);
      askEl.appendChild(bi(c.ask));
      pic.innerHTML = draw(gi, ci, !!seen[gi][c.id]);
      clear(outEl);
      if (msg) {
        outEl.appendChild(bi(msg));
      } else {
        outEl.appendChild(bi(q(
          'Con chọn một đáp án bên trên để xem kết quả (' + Object.keys(won[gi]).length + '/' + NEED + ' câu đúng lần đầu).',
          'Pick an answer above to reveal the result (' + Object.keys(won[gi]).length + '/' + NEED + ' right on first try).'
        )));
      }
    }

    clear(host);
    host.appendChild(modeRow);
    host.appendChild(caseRow);
    host.appendChild(ruleEl);
    host.appendChild(askEl);
    host.appendChild(pic);
    host.appendChild(pickRow);
    host.appendChild(outEl);
    render();
  }

  mount.model = { GAMES: GAMES, NEED: NEED, draw: draw };
  KL.registerWidget('b8-passion-carpenter-bee/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
