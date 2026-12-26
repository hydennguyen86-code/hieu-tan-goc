/* Widget for b8-voice: (1) one thing changes in the throat, does the voice get higher, lower or louder; (2) which part (lungs, vocal folds, mouth) makes the difference.
 * Every guess comes before its result; only the first guess of a case counts. People are made up; waves and folds are drawn to show more or less, not measured.
 * The drawing functions are pure (SVG strings) and are used by lesson.js too, so pictures and game match. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function q(vi, en) { return { vi: vi, en: en }; }

  /** First tries of a group of cases. A miss locks the case until a NEW case is right the first time;
   *  when every case left is locked, all of them open again. */
  function marks(ids) {
    var ok = {}, lock = {};
    return {
      ok: ok, lock: lock,
      count: function () { return Object.keys(ok).length; },
      guess: function (id, right) {
        var out = { reopened: false, freed: false };
        if (ok[id] || lock[id]) return out;
        if (right) {
          ok[id] = true; out.freed = Object.keys(lock).length > 0;
          Object.keys(lock).forEach(function (k) { delete lock[k]; });
        } else {
          lock[id] = true;
          if (ids.every(function (k) { return ok[k] || lock[k]; })) {
            out.reopened = true;
            Object.keys(lock).forEach(function (k) { delete lock[k]; });
          }
        }
        return out;
      }
    };
  }

  /* ---------- drawings ---------- */
  var LINE = '#334155', AIR = '#0369a1', PINK = '#fecdd3', FOLD = '#fef3c7', SORE = '#f87171';
  function path(d, stroke, w, more) { return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '"' + (more || '') + '/>'; }
  function shape(d, fill, stroke, w, cls) { return '<path' + (cls ? ' class="' + cls + '"' : '') + ' d="' + d + '" fill="' + fill + '" stroke="' + (stroke || LINE) + '" stroke-width="' + (w || 2.5) + '"/>'; }
  function put(x, y, k, art) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">' + art + '</g>'; }
  /** Two lungs with the windpipe, centre 0,0, about 130 wide. */
  function lungs(fill) {
    return shape('M-12,-28 Q-46,-54 -62,-8 Q-74,34 -62,54 Q-36,50 -12,36 Z', fill || PINK, '#e11d48', 3) + shape('M12,-28 Q46,-54 62,-8 Q74,34 62,54 Q36,50 12,36 Z', fill || PINK, '#e11d48', 3) + path('M0,-66 V-22 L-32,6 M0,-22 L32,6', AIR, 9);
  }
  /** The voice box seen from above, centre 0,0, radius 56. kind: open (breathing), shut (speaking), sore (swollen, closing badly). */
  function above(kind) {
    var g = kind === 'open' ? 24 : 1.5, col = kind === 'sore' ? SORE : FOLD, inner = kind === 'sore' ? ' Q-9,-22 -1,-2 Q0,4 -2,10 Q-10,24 -5,40' : ' L' + (-g) + ',40';
    var left = 'M0,-42' + inner + ' L-34,34 Q-' + (kind === 'sore' ? 42 : 34) + ',-14 0,-42 Z';
    return '<circle cx="0" cy="0" r="56" fill="' + PINK + '" stroke="#9f1239" stroke-width="3"/>' + shape('M0,-42 L30,40 H-30 Z', '#1e293b', '#1e293b', 2, 'hole') + shape(left, col, LINE, 2.5, 'fold') + '<g transform="scale(-1 1)">' + shape(left, col, LINE, 2.5, 'fold') + '</g>';
  }
  /** The same folds cut from the front, centre 0,0, 112 wide, 120 high; air comes from below. gap = half the opening, th = thickness, push = width of the air arrow (0 = none). */
  function section(gap, th, push, sore) {
    var d = 'M-56,' + (-th - 6) + ' Q' + (-gap - 14) + ',' + (-th) + ' ' + (-gap) + ',' + (-th * 0.5) + ' V' + (th * 0.5) + ' Q' + (-gap - 16) + ',' + th + ' -56,' + (th + 10) + ' Z', f = shape(d, sore ? SORE : FOLD, LINE, 2.5, 'fold');
    return '<rect x="-56" y="-60" width="112" height="120" fill="#f0f9ff" stroke="#f0f9ff" stroke-width="1"/>' + f + '<g transform="scale(-1 1)">' + f + '</g>' + path('M-56,-60 V60 M56,-60 V60', '#9f1239', 5) +
      (push ? path('M0,60 V' + (th * 0.5 + 24), AIR, push) + shape('M' + (-push - 3) + ',' + (th * 0.5 + 24) + ' H' + (push + 3) + ' L0,' + (th * 0.5 + 8) + ' Z', AIR, AIR, 1) : '');
  }
  /** A face from the front with the mouth open by `o`. */
  function mouth(o) {
    return '<circle cx="0" cy="0" r="50" fill="#f5d0b0" stroke="' + LINE + '" stroke-width="2.5"/>' + shape('M-50,-6 Q-50,-50 0,-52 Q50,-50 50,-6 Q0,-32 -50,-6 Z', '#292524') + path('M-20,-4 v1 M20,-4 v1', '#0f172a', 8, ' stroke-linecap="round"') +
      '<ellipse class="lips" cx="0" cy="25" rx="18" ry="' + o + '" fill="#7f1d1d" stroke="#be123c" stroke-width="4"/>' + (o > 8 ? '<ellipse cx="0" cy="' + (25 + o * 0.45) + '" rx="10" ry="' + (o * 0.35).toFixed(1) + '" fill="#fb7185" stroke="#fb7185" stroke-width="1"/>' : '');
  }
  /** A sound wave from x to x + w: n full swings, height amp; rough = uneven swings. */
  function wave(x, y, w, n, amp, col, rough) {
    var d = '', i, m = 120;
    for (i = 0; i <= m; i++) { var a = 2 * Math.PI * n * i / m, k = rough ? 0.72 + 0.28 * Math.sin(a * 0.37 + 1) + 0.22 * Math.sin(a * 3.3) : 1; d += (i ? ' L' : 'M') + (x + w * i / m).toFixed(1) + ',' + (y - amp * k * Math.sin(a)).toFixed(1); }
    return '<path class="wave" data-n="' + n + '" data-amp="' + amp + '" d="' + d + '" fill="none" stroke="' + col + '" stroke-width="4"/>';
  }

  /* ---------- cases ---------- */
  var OUT = { high: q('Cao hơn', 'Higher'), low: q('Trầm hơn', 'Lower'), loud: q('To hơn', 'Louder') };
  var BASE = { n: 5, amp: 13 };   // the wave "before"
  var AFTER = { high: { n: 8, amp: 13 }, low: { n: 3, amp: 13 }, loud: { n: 5, amp: 26 } };
  function pitch(id, art, cause, keys, answer, ask, why) { return { id: id, art: art, cause: cause, keys: keys, opts: keys.map(function (k) { return OUT[k]; }), answer: answer, ask: ask, why: why }; }
  var PITCH = [
    pitch('v1', 'tight', 'high', ['loud', 'low', 'high'], 2, q('Mi đang ngân chữ “a”. Mi kéo hai dây thanh căng hơn, hơi thở vẫn như cũ. Tiếng ngân đổi thế nào?', 'Mi is holding the sound “ah”. Mi stretches the two vocal folds tighter and breathes out just as before. How does the sound change?'), q('Căng hơn thì rung nhanh hơn, giống dây đàn được vặn căng.', 'Tighter folds vibrate faster, like a guitar string wound tighter.')),
    pitch('v2', 'push', 'loud', ['loud', 'high', 'low'], 0, q('Vẫn chữ “a”, dây thanh căng như cũ. Lần này Mi đẩy hơi từ phổi lên mạnh hơn. Tiếng ngân đổi thế nào?', 'Still “ah”, and the folds are just as tight. This time Mi pushes air up from the lungs harder. How does the sound change?'), q('Hơi mạnh làm hai dây thanh bật ra xa hơn, nên sóng trên hình nhô lên nhiều hơn.', 'Stronger air throws the folds further apart, so the wave in the picture gets taller.')),
    pitch('v3', 'slack', 'low', ['low', 'loud', 'high'], 0, q('Mi thả cho hai dây thanh chùng xuống, hơi thở vẫn như cũ. Tiếng ngân đổi thế nào?', 'Mi lets the two folds go slack and breathes out just as before. How does the sound change?'), q('Chùng hơn thì mỗi giây rung được ít lần hơn.', 'Slacker folds vibrate fewer times each second.')),
    pitch('v4', 'wide', 'loud', ['high', 'loud', 'low'], 1, q('Dây thanh và hơi thở của Mi giữ y nguyên. Mi chỉ há miệng to hơn. Tiếng ngân đổi thế nào?', 'Mi keeps the folds and the breath exactly the same and only opens the mouth wider. How does the sound change?'), q('Miệng há to thì tiếng thoát ra dễ hơn. Dây thanh vẫn rung nhanh như cũ.', 'With a wide mouth the sound gets out more easily. The folds still vibrate just as fast.')),
    pitch('v5', 'child', 'high', ['low', 'high', 'loud'], 1, q('Em Bo 5 tuổi có dây thanh ngắn và mỏng hơn của bố. Hai bố con cùng nói “a”. So với giọng bố, giọng Bo thế nào?', 'Bo is 5, and Bo’s vocal folds are shorter and thinner than Dad’s. Both say “ah”. How does Bo’s voice compare with Dad’s?'), q('Dây ngắn, mỏng và nhẹ thì rung nhanh.', 'Short, thin, light folds vibrate fast.')),
    pitch('v6', 'sore', 'low', ['high', 'loud', 'low'], 2, q('Mi bị cảm, hai dây thanh sưng nên dày và nặng thêm. Hơi thở vẫn như cũ. Tiếng ngân đổi thế nào?', 'Mi has a cold. The folds are swollen, so they are thicker and heavier. The breath is as before. How does the sound change?'), q('Nặng hơn thì rung chậm hơn. Sóng còn gồ ghề, nên nghe rè.', 'Heavier folds vibrate more slowly. The wave is also uneven, so it sounds rough.'))
  ];
  var PART = { lungs: q('Phổi', 'The lungs'), folds: q('Dây thanh', 'The vocal folds'), mouth: q('Lưỡi và môi', 'Tongue and lips') };
  function part(id, cause, keys, answer, ask, why) { return { id: id, cause: cause, keys: keys, opts: keys.map(function (k) { return PART[k]; }), answer: answer, ask: ask, why: why }; }
  var PARTS = [
    part('i1', 'mouth', ['mouth', 'folds', 'lungs'], 0, q('Vy hát liền ba chữ “a, i, u” trên cùng một nốt, to đều nhau. Chữ thay đổi là nhờ bộ phận nào?', 'Vy sings “ah, ee, oo” in one go, on the same note and equally loud. Which part changes one vowel into the next?'), q('Con thử làm theo sẽ thấy lưỡi và môi đổi chỗ, còn nốt thì giữ nguyên.', 'Try it: the tongue and lips move while the note stays the same.')),
    part('i2', 'lungs', ['folds', 'lungs', 'mouth'], 1, q('Trước khi đọc một câu thật dài, Vy hít thật sâu nên đọc được liền mạch tới hết câu. Bộ phận nào giúp Vy đọc được dài hơn?', 'Before a very long sentence Vy takes a deep breath and then reads to the end without stopping. Which part lets Vy go on for longer?'), q('Có nhiều hơi để đẩy ra thì tiếng kéo dài được lâu.', 'With more air to push out, the sound can last longer.')),
    part('i3', 'folds', ['lungs', 'folds', 'mouth'], 1, q('Vy ngân mãi một chữ “a”, đi từ nốt thấp lên nốt cao. Miệng Vy giữ nguyên. Bộ phận nào đổi nhiều nhất?', 'Vy holds one “ah” and slides from a low note to a high one. Vy’s mouth stays the same. Which part changes most?'), q('Muốn lên nốt cao thì phải kéo cho chỗ rung căng ra.', 'To reach a high note, the part that vibrates must be pulled tighter.')),
    part('i4', 'mouth', ['folds', 'lungs', 'mouth'], 2, q('Khám răng xong, miệng Huy còn tê. Huy nói bị ngọng, nhưng giọng vẫn to và trong như mọi ngày. Bộ phận nào chưa làm việc được như thường?', 'After the dentist Huy’s mouth is still numb. The words come out slurred, but the voice is as loud and clear as ever. Which part is not yet working as usual?'), q('Tiếng vẫn tốt, chỉ có chữ là chưa rõ.', 'The sound is fine; only the words are unclear.')),
    part('i5', 'lungs', ['folds', 'mouth', 'lungs'], 2, q('Vừa chạy một vòng sân, Huy nói cứ hai chữ lại ngừng. Giọng vẫn trong, chữ vẫn rõ. Huy phải ngừng vì bộ phận nào?', 'Just after a lap of the field, Huy stops after every two words. The voice is clear and so are the words. Which part makes Huy stop?'), q('Phổi đang bận thở gấp nên còn ít hơi dành cho câu nói.', 'The lungs are busy with fast breathing, so little air is left for talking.')),
    part('i6', 'folds', ['folds', 'mouth', 'lungs'], 0, q('Hôm nay Huy nói rõ từng chữ, thở khoẻ, chạy khoẻ, chỉ có tiếng là rè. Con nghĩ tới bộ phận nào trước?', 'Today Huy pronounces every word clearly, breathes well and runs well, but the sound is rough. Which part would you think of first?'), q('Chữ rõ, hơi đủ, vậy chỗ khác thường là chỗ làm ra tiếng.', 'The words are clear and there is enough air, so the odd one is the part that makes the sound.'))
  ];
  var GAMES = [
    { id: 'pitch', task: 'b8vo-t1', name: q('Giọng đổi thế nào?', 'How does the voice change?'), rule: q('Đường sóng cho thấy tiếng. Sóng càng sít nhau thì tiếng càng cao. Sóng càng nhô nhiều thì tiếng càng to.', 'The wavy line shows the sound. Closer waves mean a higher voice, taller waves a louder one.'), cases: PITCH },
    { id: 'parts', task: 'b8vo-t2', name: q('Bộ phận nào làm?', 'Which part does it?'), rule: q('Phổi đẩy hơi lên, dây thanh rung thành tiếng, lưỡi và môi nặn tiếng thành chữ.', 'The lungs push air up, the vocal folds vibrate into sound, the tongue and lips shape it into words.'), cases: PARTS }
  ];
  var NEED = 4;

  function big(x, y, s) { return KL.svg.t(x, y, s, s, { size: 48, weight: 800, fill: '#b45309' }); }
  function label(x, y, vi, en, fill) { return KL.svg.t(x, y, vi, en, { size: 22, weight: 700, fill: fill || LINE, anchor: 'start' }); }
  var ART = {
    tight: function () { return put(92, 102, 1.2, section(3, 8, 7)); },
    push: function () { return put(92, 102, 1.2, section(9, 18, 15)); },
    slack: function () { return put(92, 102, 1.2, section(3, 32, 7)); },
    wide: function () { return put(92, 102, 1.3, mouth(20)); },
    child: function () { return put(92, 102, 0.75, section(3, 13, 7)); },
    sore: function () { return put(92, 102, 1.2, section(5, 32, 7, true)); }
  };
  function drawPitch(c, open) {
    var a = AFTER[c.cause], kid = c.art === 'child', s = ART[c.art]() + label(178, 62, kid ? 'bố' : 'trước', kid ? 'Dad' : 'before') + wave(256, 55, 130, BASE.n, BASE.amp, '#64748b');
    if (!open) return s + big(320, 160, '?');
    return s + label(178, 152, kid ? 'Bo' : 'sau', kid ? 'Bo' : 'after', '#b91c1c') + '<g class="found" data-cause="' + c.cause + '">' + wave(256, 145, 130, a.n, a.amp, '#b91c1c', c.art === 'sore') + '</g>';
  }
  var SPOT = { mouth: [70, 0.62, function () { return mouth(12); }], folds: [200, 0.72, function () { return section(3, 18, 7); }], lungs: [330, 0.72, function () { return lungs(); }] };
  function drawPart(c, open) {
    var s = Object.keys(SPOT).map(function (k) {
      var p = SPOT[k], on = open && k === c.cause;
      return '<rect' + (on ? ' class="found" data-cause="' + k + '"' : '') + ' x="' + (p[0] - 58) + '" y="' + (on ? 24 : 34) + '" width="116" height="' + (on ? 118 : 108) + '" rx="12" fill="' + (on ? '#dcfce7' : '#ffffff') + '" stroke="' + (on ? '#15803d' : '#cbd5e1') + '" stroke-width="' + (on ? 6 : 2) + '"/>' + put(p[0], 90, p[1], p[2]());
    }).join('');
    return s + (open ? path('M' + (SPOT[c.cause][0] - 16) + ',172 l12,12 l22,-26', '#15803d', 7) : big(200, 190, '?'));
  }
  function draw(c, open) { return '<rect width="400" height="204" rx="16" fill="#f8fafc"/>' + (c.id.charAt(0) === 'v' ? drawPitch(c, open) : drawPart(c, open)); }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b8-voice-w', '.b8vo .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b8vo .wk-seg{flex-wrap:wrap}.b8vo .wk-seg button{min-height:46px;min-width:48px}.b8vo .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b8vo'), redraw = [];
    container.appendChild(wrap);

    /** A labelled group of buttons, made once; look(value) is read again after each press. */
    function seg(role, label, values, look, press) {
      var btns = values.map(function (v) { return { v: v, was: '', el: h('button', { type: 'button', 'data-value': String(v), onclick: function () { press(v); render(); } }) }; });
      redraw.push(function () {
        btns.forEach(function (b) {
          var o = look(b.v), key = o.label.vi + '|' + o.label.en;
          b.el.setAttribute('aria-pressed', o.pressed ? 'true' : 'false');
          b.el.setAttribute('data-mark', o.mark || '');
          if (b.was !== key) { clear(b.el).appendChild(bi(o.label)); b.was = key; }
        });
      });
      return h('div.wk-group', null, [h('span.wk-label', null, [bi(label)]), h('div.wk-seg', { role: 'group', 'data-role': role }, btns.map(function (b) { return b.el; }))]);
    }
    var pic = KL.svg.create(400, 204, { alt: q('Hình của câu đang chọn. Kết quả chỉ hiện sau khi con đoán.', 'Picture for the chosen case. The result shows only after the guess.') });
    pic.setAttribute('data-role', 'picture');
    var rule = h('div.wk-readout', { 'data-role': 'rule' });
    var say = h('div.wk-readout', { 'data-role': 'ask' }), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });

    wrap.appendChild(seg('mode', q('Con chọn trò nào?', 'Which game?'), [0, 1], function (i) { return { pressed: st.game === i, label: GAMES[i].name }; }, function (i) { st.game = i; }));
    wrap.appendChild(seg('case', q('Câu số', 'Case'), [0, 1, 2, 3, 4, 5], function (i) {
      var b = book[st.game], id = GAMES[st.game].cases[i].id, m = b.ok[id] ? 'ok' : b.lock[id] ? 'lock' : '', t = String(i + 1) + (m === 'ok' ? ' ✓' : m ? ' ✗' : '');
      return { pressed: st.at[st.game] === i, mark: m, label: q(t, t) };
    }, function (i) {
      var g = st.game, id = GAMES[g].cases[i].id;
      st.at[g] = i;
      st.shown[g] = book[g].ok[id] || book[g].lock[id] ? { id: id, old: true } : null;
    }));
    wrap.appendChild(rule);
    wrap.appendChild(say);
    wrap.appendChild(pic);
    wrap.appendChild(seg('pick', q('Con đoán', 'Your guess'), [0, 1, 2], function (i) {
      var s = st.shown[st.game];
      return { pressed: !!s && s.pick === i, label: now().opts[i] };
    }, function (i) {
      var g = st.game, c = now();
      if (st.shown[g]) { st.shown[g].late = true; return; }   // a result is on screen: choose a case first
      var right = i === c.answer;
      st.shown[g] = { id: c.id, pick: i, right: right, res: book[g].guess(c.id, right) };
      if (book[g].count() >= NEED) ctx.done(GAMES[g].task);
    }));
    wrap.appendChild(msg);

    function note() {
      var g = st.game, s = st.shown[g], n = book[g].count(), c = now();
      if (!s) return q('Đã đúng ' + n + ' trên ' + NEED + ' câu cần có.', 'Right so far: ' + n + ' of the ' + NEED + ' you need.');
      if (s.late) return q('Câu này đã hiện kết quả. Con chọn một câu khác nhé.', 'This one already shows its result. Pick another one.');
      if (s.old) return book[g].ok[s.id] ? join(q('Câu này con đã đoán đúng. ', 'You got this one right. '), c.why) : join(c.why, AGAIN);
      return join(join(s.right ? q('Đúng. ', 'Right. ') : q('Chưa đúng. ', 'Not yet. '), c.why), s.right ? (s.res.freed ? FREED : null) : s.res.reopened ? REOPEN : AGAIN);
    }
    function render() {
      redraw.forEach(function (f) { f(); });
      clear(rule).appendChild(bi(GAMES[st.game].rule));
      clear(say).appendChild(bi(now().ask));
      pic.innerHTML = draw(now(), !!st.shown[st.game]);
      clear(msg).appendChild(bi(note()));
    }
    render();
  }

  mount.model = { marks: marks, OUT: OUT, PART: PART, PITCH: PITCH, PARTS: PARTS, GAMES: GAMES, NEED: NEED, draw: { lungs: lungs, above: above, section: section, mouth: mouth, wave: wave } };
  KL.registerWidget('b8-voice/voice-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
