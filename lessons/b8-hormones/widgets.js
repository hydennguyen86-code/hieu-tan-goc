/* b8-hormones/endocrine-lab. Version 6: four games, guess first and only then see the result
 *   predict - two signals sent together (4 cases x 4 choices); compare - who handles this everyday job, nerves, a hormone or both;
 *   glands  - which gland; glucose - what the liver or the pancreas does next (insulin and glucagon are NOT named here: b8-hm-p3 asks).
 * Only the first guess of a case counts. No state may show the answers of b8-hm-p1 (digestive juice), p2 (glucose for muscles),
 * p5 (growing taller) or of the stage question (adrenaline fading slowly).
 * Body map seen from the front: the person's right is on the left of the picture. Drawing helpers are shared with lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;

  var INK = '#1e293b', MUTED = '#475569', SKIN = '#fde8d0', SKIN_EDGE = '#d6a77a',
    BLOOD = '#b91c1c', BLOOD_SOFT = '#fee2e2', NERVE = '#1d4ed8', NERVE_SOFT = '#dbeafe',
    HORMONE = '#6d28d9', HORMONE_SOFT = '#ede9fe', LIVER = '#7c2d12', PANC = '#92400e', GREEN = '#15803d';

  var GLANDS = [
    { id: 'pituitary', at: [98, 83], y: 40, name: { vi: 'Tuyến yên', en: 'Pituitary' }, hormone: 'GH, TSH',
      obs: { vi: 'Nằm ở đáy não; tiết hormone giúp cơ thể lớn lên và hormone điều khiển tuyến khác.', en: 'Sits at the base of the brain; releases a growth hormone and hormones that control other glands.' } },
    { id: 'thyroid', at: [108, 130], y: 100, name: { vi: 'Tuyến giáp', en: 'Thyroid' }, hormone: 'Thyroxine (TH)',
      obs: { vi: 'Nằm phía trước cổ; tiết hormone TH, giúp điều hoà tốc độ trao đổi chất.', en: 'Sits at the front of the neck; releases the hormone TH, which helps set the metabolic rate.' } },
    { id: 'adrenal', at: [138, 202], y: 172, name: { vi: 'Tuyến trên thận', en: 'Adrenals' }, hormone: 'Adrenaline',
      obs: { vi: 'Hai tuyến nhỏ nằm trên đỉnh hai quả thận; tiết adrenaline khi hồi hộp.', en: 'Two small glands on top of the kidneys; they release adrenaline when you are nervous.' } },
    { id: 'pancreas', at: [132, 226], y: 234, name: { vi: 'Tuyến tuỵ', en: 'Pancreas' }, hormone: 'Insulin, glucagon',
      obs: { vi: 'Nằm sau dạ dày; tiết insulin và glucagon vào máu.', en: 'Lies behind the stomach; releases insulin and glucagon into the blood.' } },
    { id: 'gonads', at: [116, 320], y: 300, name: { vi: 'Tuyến sinh dục', en: 'Gonads' }, hormone: 'Testosterone / Estrogen',
      obs: { vi: 'Góp phần tạo ra những thay đổi ở tuổi dậy thì; mỗi bạn bắt đầu vào một lúc khác nhau.', en: 'Help bring about the changes of puberty, which start at a different age for each person.' } }
  ];

  var SIGNALS = {
    nervous: { id: 'nervous', path: 'nerve', speed: 'fast', duration: 'short' },
    hormonal: { id: 'hormonal', path: 'blood', speed: 'slow', duration: 'long' }
  };

  var model = {
    GLANDS: GLANDS,
    SIGNALS: SIGNALS,
    glandIds: function () { return GLANDS.map(function (g) { return g.id; }); },
    signalInfo: function (kind) { return SIGNALS[kind] || null; },
    glucoseState: function (state) {
      if (state === 'high') return { state: 'high', hormone: 'insulin', liverAction: 'store_glycogen', bloodResult: 'normal' };
      if (state === 'low') return { state: 'low', hormone: 'glucagon', liverAction: 'release_glucose', bloodResult: 'normal' };
      return null;
    }
  };

  function q(vi, en) { return { vi: vi, en: en }; }
  function T(x, y, vi, en, size, fill, anchor) {
    return KL.svg.t(x, y, vi, en, { size: size || 23, weight: 700, fill: fill || INK, anchor: anchor || 'middle' });
  }
  function arrow(x1, y1, x2, y2, color, w) { return KL.svg.arrow(x1, y1, x2, y2, color, w || 4); }
  function shape(d, fill, stroke, w, extra) {
    return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || 'none') + '" stroke-width="' + (w || 2.5) + '" stroke-linecap="round" stroke-linejoin="round"' + (extra || '') + '/>';
  }

  /* Nerve fibre vs blood vessel (400 x 300). o: { fired: bool, top, bottom: the line under each track } */
  function compareSvg(o) {
    o = o || {};
    var fired = !!o.fired, top = o.top || q('Rất nhanh, ngắn', 'Very fast, brief'), low = o.bottom || q('Chậm hơn, kéo dài', 'Slower, lasting');
    var s = '';
    /* Top track: nerve cell + fibre with its sheath + muscle */
    s += T(24, 30, 'Dây thần kinh', 'Nerve pathway', 23, NERVE, 'start');
    s += '<circle cx="48" cy="88" r="16" fill="' + NERVE_SOFT + '" stroke="' + NERVE + '" stroke-width="3"/>';
    s += '<line x1="64" y1="88" x2="328" y2="88" stroke="' + NERVE + '" stroke-width="6"/>';
    [94, 152, 210, 268].forEach(function (mx) {
      s += '<rect x="' + mx + '" y="78" width="42" height="20" rx="8" fill="' + NERVE_SOFT + '" stroke="' + NERVE + '" stroke-width="2"/>';
    });
    s += '<ellipse cx="354" cy="88" rx="24" ry="16" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="2.5"/>';
    if (fired) {
      s += arrow(76, 88, 322, 88, NERVE, 5);
      s += T(200, 126, top.vi, top.en, 23, NERVE);
    } else {
      s += T(200, 130, '?', null, 32, MUTED);
    }

    /* Bottom track: gland + blood vessel + organ */
    s += T(24, 174, 'Đường máu (hormone)', 'Blood (hormone)', 23, BLOOD, 'start');
    s += '<circle cx="46" cy="222" r="15" fill="' + HORMONE_SOFT + '" stroke="' + HORMONE + '" stroke-width="3"/>';
    s += '<rect x="66" y="208" width="262" height="28" fill="' + BLOOD_SOFT + '" stroke="' + BLOOD + '" stroke-width="2.5"/>';
    s += '<ellipse cx="354" cy="222" rx="24" ry="15" fill="#fef3c7" stroke="#b45309" stroke-width="2.5"/>';
    if (fired) {
      [160, 208, 256, 304].forEach(function (cx) {
        s += '<circle class="hormone-dot" cx="' + cx + '" cy="222" r="6" fill="' + HORMONE + '" stroke="#fff" stroke-width="1.5"/>';
      });
      s += arrow(72, 222, 138, 222, HORMONE, 4);
      s += T(200, 262, low.vi, low.en, 23, HORMONE);
    } else {
      s += T(200, 268, '?', null, 32, MUTED);
    }
    return s;
  }

  /* A kidney whose hollow faces the middle of the body. d = 1: kidney on the left of the picture */
  function kidney(x, y, d) {
    function P(a, b) { return (x + a * d * 0.62).toFixed(1) + ',' + (y + b * 0.62).toFixed(1); }
    return shape('M' + P(12, -34) + ' C' + P(-34, -46) + ' ' + P(-38, 46) + ' ' + P(12, 34) + ' C' + P(28, 28) + ' ' + P(10, 12) + ' ' + P(10, 0) + ' C' + P(10, -12) + ' ' + P(28, -28) + ' ' + P(12, -34) + ' Z',
      '#fecaca', BLOOD, 2, ' class="kidney"');
  }

  /* Body map of 5 endocrine glands (400 x 352). o: { active: glandId | null } */
  function glandsSvg(o) {
    var act = (o && o.active) || null;
    var s = shape('M92,24 C58,24 50,60 56,82 C60,102 72,112 76,116 L76,136 C42,142 14,148 8,172 L8,340 L176,340 L176,172 C170,148 142,142 108,136 L108,116 C112,112 126,102 128,82 C134,56 126,24 92,24 Z', SKIN, SKIN_EDGE, 2.5, ' class="body"');
    /* brain; the pituitary hangs at its base */
    s += '<ellipse class="brain" cx="92" cy="56" rx="30" ry="22" fill="' + HORMONE_SOFT + '" stroke="#a78bfa" stroke-width="2"/>';
    s += kidney(54, 232, 1) + kidney(130, 228, -1);

    var shapes = {
      pituitary: '<circle cx="92" cy="83" r="6"/>',
      thyroid: '<path d="M79,122 Q74,134 84,136 Q92,130 100,136 Q110,134 105,122 Q98,130 92,128 Q86,130 79,122 Z"/>',
      adrenal: '<path d="M44,210 L56,198 L66,210 Z"/><path d="M118,206 L128,194 L140,206 Z"/>',
      pancreas: '<path d="M64,238 C74,224 88,232 108,222 C120,216 128,216 132,222 C126,236 100,240 88,246 C74,250 64,248 64,238 Z"/>',
      gonads: '<circle cx="78" cy="320" r="9"/><circle cx="106" cy="320" r="9"/>'
    };
    function draw(gl) {
      var on = gl.id === act;
      return '<g class="gland" data-gland="' + gl.id + '" fill="' + (on ? HORMONE : '#f59e0b') + '" stroke="' + (on ? '#3b0764' : PANC) + '" stroke-width="' + (on ? 3 : 2) + '">' + shapes[gl.id] + '</g>';
    }
    GLANDS.forEach(function (gl) { s += draw(gl); });
    /* the stomach (see-through) lies IN FRONT of the pancreas */
    s += shape('M88,190 C118,184 124,206 114,222 C106,236 90,240 84,232 C98,224 94,206 88,190 Z', '#fff7ed', SKIN_EDGE, 2, ' class="stomach" fill-opacity="0.45" stroke-dasharray="4 4"');
    GLANDS.forEach(function (gl) {
      var on = gl.id === act;
      s += '<line x1="' + gl.at[0] + '" y1="' + gl.at[1] + '" x2="178" y2="' + (gl.y - 4) + '" stroke="' + (on ? HORMONE : MUTED) + '" stroke-width="' + (on ? 3 : 1.8) + '"/>';
      s += T(188, gl.y + 4, gl.name.vi, gl.name.en, 22, on ? HORMONE : INK, 'start');
    });
    return s;
  }

  /* Blood glucose (400 x 288). The hormone goes pancreas -> blood -> liver. The hormone is named only when o.name is given.
   * state: 'high' | 'low' | 'back' (glucose is back to its usual level, less hormone is released). o: { closed: before the guess, when, name } */
  function glucoseSvg(state, o) {
    o = o || {};
    var high = state === 'high', low = state === 'low', s = '', i, open = !o.closed, when = o.when || (high ? q('Sau bữa ăn', 'After a meal') : low ? q('Lúc đói', 'When hungry') : q('Mức quen', 'Usual level'));
    /* seen from the front: liver on the left of the picture, pancreas towards the other side */
    s += T(76, 24, 'Gan', 'Liver', 23, LIVER);
    s += shape('M20,70 C24,58 60,56 132,64 C150,66 148,74 128,80 C96,88 84,112 50,112 C22,112 16,90 20,70 Z', '#c2703d', LIVER, 2.5, ' class="liver"');
    s += T(316, 24, 'Tuyến tuỵ', 'Pancreas', 23, PANC);
    s += shape('M262,80 C270,68 290,70 300,76 C320,78 344,64 368,62 C380,62 382,72 370,78 C346,90 318,98 296,102 C272,106 256,96 262,80 Z', '#fbbf24', PANC, 2.5, ' class="pancreas"');
    s += '<rect class="vessel" x="0" y="176" width="400" height="46" fill="' + BLOOD_SOFT + '" stroke="' + BLOOD + '" stroke-width="2.5"/>';
    var n = high ? 9 : low ? 3 : 6;
    for (i = 0; i < n; i++) {
      s += '<rect class="glucose" x="' + Math.round(200 + (i - (n - 1) / 2) * (high ? 41 : low ? 120 : 62) - 7) + '" y="192" width="14" height="14" rx="3" fill="#fff" stroke="' + INK + '" stroke-width="2"/>';
    }
    if (open && (high || low)) {
      s += '<g class="hormone-in">' + arrow(316, 108, 316, 170, HORMONE, 5) + '</g>' + T(300, 146, o.name || 'Hormone', null, 23, HORMONE, 'end');
      [[296, 184], [240, 214], [180, 184], [112, 214]].forEach(function (p) { s += '<circle class="hormone-dot" cx="' + p[0] + '" cy="' + p[1] + '" r="4.5" fill="' + HORMONE + '"/>'; });
      s += '<g class="liver-' + (high ? 'in' : 'out') + '">' + (high ? arrow(70, 170, 70, 118, GREEN, 5) : arrow(70, 118, 70, 170, '#c2410c', 5)) + '</g>';
      s += T(86, 136, high ? 'Cất vào' : 'Đưa ra', high ? 'Store' : 'Release', 23, high ? GREEN : '#c2410c', 'start');
    } else if (open) {
      s += '<circle class="hormone-dot" cx="296" cy="184" r="4.5" fill="' + HORMONE + '"/>' + T(290, 146, 'Bớt hormone', 'Less hormone', 23, HORMONE);
    } else {
      s += T(200, 152, '?', null, 36, HORMONE);
    }
    s += '<rect x="20" y="240" width="14" height="14" rx="3" fill="#fff" stroke="' + INK + '" stroke-width="2"/>' + T(42, 254, 'glucose', null, 21, MUTED, 'start') + T(196, 254, 'Máu', 'Blood', 23, BLOOD);
    s += T(388, 254, when.vi, when.en, 23, INK, 'end');
    return s;
  }

  /* An everyday scene above, the two roads below (400 x 292). lit: 'nerve' | 'hormone' | 'both' | null (before the guess) */
  function jobSvg(scene, lit) {
    function row(y, vi, en, key, color) {
      var on = lit === key || lit === 'both';
      return T(18, y + 7, vi, en, 23, color, 'start') +
        '<line class="road" data-road="' + key + '" data-on="' + (lit ? on : '') + '" x1="226" y1="' + y + '" x2="326" y2="' + y + '" stroke="' + (on ? color : '#94a3b8') + '" stroke-width="' + (on ? 9 : 3) + '" stroke-linecap="round"' + (on ? '' : ' stroke-dasharray="4 9"') + '/>' +
        T(362, y + 9, lit ? (on ? '✓' : '✗') : '?', null, 28, on ? GREEN : MUTED);
    }
    return SCENES[scene]() + row(172, 'Dây thần kinh', 'Nerves', 'nerve', NERVE) + row(238, 'Máu (hormone)', 'Blood (hormone)', 'hormone', BLOOD);
  }
  function dot(x, y, r, f, st, w) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + f + '" stroke="' + (st || 'none') + '" stroke-width="' + (w || 0) + '"/>'; }
  var WOOD = '#92400e';
  var SCENES = {
    pen: function () {
      return shape('M60,66 H232 V78 H60 Z', '#fcd34d', WOOD, 2.5) + shape('M78,78 V134 M214,78 V134', 'none', WOOD, 6) +
        shape('M250,46 L276,92', 'none', '#2563eb', 10) + shape('M277,94 L282,104', 'none', INK, 4) + shape('M240,38 Q256,26 270,38', 'none', MUTED, 3, ' stroke-dasharray="4 6"') +
        shape('M362,96 H334 C322,82 306,82 300,90 L318,100 L298,102 C296,110 304,114 316,113 L304,120 C310,130 328,130 340,124 H362 Z', SKIN, SKIN_EDGE, 2.5);
    },
    peak: function () {
      return shape('M40,134 L140,24 L204,96 L254,50 L350,134 Z', '#94a3b8', '#475569', 2.5) + shape('M140,24 L116,50 L132,46 L144,56 L166,53 Z', '#fff', '#475569', 2) +
        shape('M232,134 V108 H278 V134 Z', '#fde68a', WOOD, 2.5) + shape('M224,110 L255,88 L286,110 Z', '#dc2626', '#7f1d1d', 2.5) + shape('M248,134 V118 H262 V134', '#fff', WOOD, 2);
    },
    meal: function () {
      return shape('M140,70 H260 C258,108 236,126 224,128 H176 C164,126 142,108 140,70 Z', '#bfdbfe', '#1e40af', 3) + shape('M146,70 C158,46 242,46 254,70 Z', '#fff', MUTED, 2.5) +
        shape('M236,58 L320,24 M244,64 L326,38', 'none', WOOD, 5) + shape('M178,40 Q172,30 180,20 M204,38 Q198,28 206,18', 'none', '#94a3b8', 3);
    },
    song: function () {
      return dot(112, 98, 11, INK) + dot(158, 90, 11, INK) + shape('M121,98 V44 L167,36 V90', 'none', INK, 5) +
        shape('M206,122 H372', 'none', WOOD, 6) + shape('M352,60 C318,56 292,60 284,72 L250,94 M286,78 L262,108 M298,84 L282,114 M352,96 C334,98 318,96 306,88', 'none', SKIN_EDGE, 9) +
        shape('M236,104 L228,96 M246,116 L238,112', 'none', NERVE, 3);
    },
    dog: function () {
      return [48, 82, 116].map(function (x) { return shape('M' + x + ',28 V134', 'none', '#64748b', 7); }).join('') + shape('M34,52 H130 M34,112 H130', 'none', '#64748b', 5) +
        shape('M176,48 C182,34 236,34 244,52 L276,66 C284,72 282,84 272,86 L246,90 L272,98 C268,112 244,116 228,110 C206,124 178,116 174,96 Z', '#d6a77a', '#78350f', 3) +
        shape('M178,46 C160,48 156,78 168,90 C180,84 186,64 188,48 Z', '#92400e', '#78350f', 2.5) + dot(222, 60, 4.5, INK) + dot(276, 70, 6, INK) +
        shape('M302,66 L330,54 M306,84 H338 M302,102 L330,114', 'none', '#dc2626', 5);
    },
    rest: function () {
      return shape('M150,40 V134 M150,100 H222 V134', 'none', WOOD, 7) + dot(184, 38, 16, SKIN, SKIN_EDGE, 2.5) + shape('M182,60 L180,88', 'none', '#2563eb', 20) +
        shape('M182,92 L222,92 L224,128', 'none', '#334155', 12) + shape('M290,30 C296,52 318,62 312,88 C308,106 272,108 266,88 C262,74 274,70 276,58 C284,64 286,50 290,30 Z', '#fdba74', '#c2410c', 3) +
        shape('M289,72 C298,84 298,94 289,96 C280,94 280,84 289,72 Z', '#fef08a', '#c2410c', 1.5);
    }
  };

  model.draw = { compareSvg: compareSvg, glandsSvg: glandsSvg, glucoseSvg: glucoseSvg, jobSvg: jobSvg, kidney: kidney };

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

  /* ---------- game 1: one nerve impulse and one hormone sent together ---------- */
  var WHICH = { nerve: q('Xung thần kinh', 'The nerve impulse'), hormone: q('Hormone', 'The hormone'), both: q('Cả hai', 'Both'), none: q('Không cái nào', 'Neither') };
  var RACE = [
    { id: 'first', name: q('Ai tới trước?', 'Who is first?'), order: ['hormone', 'both', 'nerve', 'none'], result: 'nerve',
      say: q('Não phát một xung, tuyến thả một hormone, cùng một lúc. Cái nào tới đích trước?', 'The brain fires an impulse and a gland releases a hormone at the same moment. Which one arrives first?'),
      top: q('Tới gần như ngay', 'Arrives almost at once'), bottom: q('Trôi theo máu, tới sau', 'Drifts in blood, later'),
      why: q('Xung chạy thẳng theo dây. Hormone phải trôi theo dòng máu.', 'An impulse runs straight along the nerve. A hormone has to drift with the blood.') },
    { id: 'last', name: q('Ai còn lâu?', 'Who lasts?'), order: ['hormone', 'nerve', 'none', 'both'], result: 'hormone',
      say: q('Giờ não và tuyến đều ngừng gửi. Tác dụng của cái nào còn lại lâu hơn?', 'Now the brain and the gland both stop sending. Whose effect lasts longer?'),
      top: q('Dứt là hết', 'Ends with the signal'), bottom: q('Còn trong máu một lúc', 'Stays in blood a while'),
      why: q('Xung dứt thì tác dụng dứt nhanh. Hormone đã vào máu thì còn làm việc thêm.', 'When impulses stop, their effect ends quickly. A hormone already in the blood goes on working.') },
    { id: 'heart', name: q('Ai giục tim?', 'Who speeds the heart?'), order: ['nerve', 'none', 'hormone', 'both'], result: 'both',
      say: q('Con sắp thi chạy. Cái nào có thể giục tim đập nhanh lên?', 'You are about to race. Which one can make the heart beat faster?'),
      top: q('Giục được tim', 'Speeds the heart'), bottom: q('Cũng giục được tim', 'Speeds the heart too'),
      why: q('Tim nhận lệnh từ cả hai. Hai hệ cùng phối hợp để điều khiển cơ thể.', 'The heart takes orders from both. The two systems work together to run the body.') },
    { id: 'oxygen', name: q('Ai chở oxygen?', 'Who carries oxygen?'), order: ['both', 'none', 'nerve', 'hormone'], result: 'none',
      say: q('Cơ đang làm việc cần thêm oxygen. Cái nào chở oxygen tới cho cơ?', 'Working muscles need more oxygen. Which one carries oxygen to them?'),
      top: q('Chỉ là tín hiệu', 'Only a signal'), bottom: q('Cũng chỉ là tín hiệu', 'Only a signal too'),
      why: q('Hồng cầu mới chở oxygen. Xung thần kinh và hormone chỉ mang lời nhắn.', 'Red blood cells carry oxygen. Impulses and hormones only carry messages.') }
  ];

  /* ---------- game 2: who handles this everyday job? ---------- */
  var ROAD = { nerve: q('Dây thần kinh', 'Nerves'), hormone: q('Hormone trong máu', 'Hormones in blood'), both: q('Cả hai cùng lo', 'Both together') };
  var JOBS = [
    { id: 'pen', name: q('Bút rơi', 'A falling pen'), order: ['nerve', 'hormone', 'both'], result: 'nerve',
      say: q('Cây bút lăn khỏi mặt bàn. Tay con chộp lấy ngay. Tín hiệu nào điều khiển cú chộp ấy?', 'A pen rolls off the table and your hand grabs it at once. Which signal drives the grab?'),
      why: q('Bút rơi chưa tới một giây là chạm đất. Việc gấp thế này phải nhờ xung thần kinh.', 'The pen hits the floor in under a second. A job this urgent needs nerve impulses.') },
    { id: 'peak', name: q('Lên núi cao', 'High mountains'), order: ['both', 'nerve', 'hormone'], result: 'hormone',
      say: q('Một gia đình dọn lên núi rất cao, không khí loãng. Sau một thời gian, máu của họ có thêm hồng cầu. Tín hiệu nào báo cho cơ thể làm thêm?', 'A family moves to very high mountains, where the air is thin. After a while their blood has more red cells. Which signal tells the body to make them?'),
      why: q('Thận nhận ra máu thiếu oxygen và thả một hormone vào máu. Hormone ấy giục cơ thể làm hồng cầu, nhiều ngày liền.', 'The kidneys notice the lack of oxygen and release a hormone into the blood. It urges the body to make red cells, day after day.') },
    { id: 'meal', name: q('Bữa cơm', 'A meal'), order: ['nerve', 'hormone', 'both'], result: 'both',
      say: q('Con gắp thức ăn rồi nhai. Lát sau, đường từ thức ăn vào máu và được giữ ở mức vừa phải. Tín hiệu nào lo cả chuyện này?', 'You pick up food and chew. Later, sugar from the food enters the blood and is kept at a suitable level. Which signals handle all of this?'),
      why: q('Tay gắp, miệng nhai là nhờ thần kinh. Giữ đường trong máu là nhờ hormone của tuyến tuỵ.', 'Nerves move your hand and jaw. Hormones from the pancreas look after the sugar in the blood.') },
    { id: 'song', name: q('Gõ theo nhạc', 'Tapping along'), order: ['both', 'nerve', 'hormone'], result: 'nerve',
      say: q('Con gõ ngón tay theo bài hát. Nhạc dừng, tay dừng luôn. Tín hiệu nào điều khiển ngón tay?', 'You tap your fingers to a song. The music stops and so do they. Which signal moves your fingers?'),
      why: q('Mỗi cú gõ là một lệnh ngắn. Lệnh dứt thì ngón tay dừng.', 'Each tap is one short order. When the orders end, the fingers stop.') },
    { id: 'dog', name: q('Chó sủa', 'A barking dog'), order: ['hormone', 'both', 'nerve'], result: 'both',
      say: q('Con chó sau cổng bỗng sủa to. Chân con nhảy lùi, rồi cả người sẵn sàng chạy. Tín hiệu nào lo cả hai việc?', 'A dog behind a gate suddenly barks. Your legs jump back, then your whole body is ready to run. Which signals handle both?'),
      why: q('Chân nhảy lùi nhờ xung thần kinh. Adrenaline theo máu giúp cả người sẵn sàng.', 'Nerve impulses make your legs jump. Adrenaline in the blood gets the whole body ready.') },
    { id: 'rest', name: q('Ngồi yên', 'Sitting still'), order: ['hormone', 'both', 'nerve'], result: 'hormone',
      say: q('Ngồi yên, cơ thể vẫn đốt năng lượng để giữ ấm, ngày này qua ngày khác. Tín hiệu nào chỉnh mức đốt ấy nhanh hay chậm?', 'Even when you sit still, your body burns energy to stay warm, day after day. Which signal sets how fast it burns?'),
      why: q('Đó là việc của hormone tuyến giáp. Việc kéo dài, không gấp thì hormone rất hợp.', 'That is the job of the thyroid hormone. Hormones suit long, unhurried jobs.') }
  ];

  /* ---------- game 3: which gland? ---------- */
  var NAME = {};
  GLANDS.forEach(function (g) { NAME[g.id] = g.name; });
  var CLUES = [
    { id: 'pea', name: q('Nhỏ xíu', 'Tiny'), order: ['thyroid', 'pituitary', 'adrenal'], result: 'pituitary',
      say: q('Tuyến này chỉ nhỏ cỡ hạt đậu, treo ngay dưới não. Đó là tuyến nào?', 'This gland is only the size of a bean and hangs right under the brain. Which one is it?') },
    { id: 'board', name: q('Hồi hộp', 'Nervous'), order: ['adrenal', 'pancreas', 'thyroid'], result: 'adrenal',
      say: q('Cô gọi tên con lên bảng. Con thấy hồi hộp. Tuyến nào tăng tiết hormone lúc ấy?', 'The teacher calls you to the board and you feel nervous. Which gland releases more hormone just then?') },
    { id: 'butterfly', name: q('Con bướm', 'A butterfly'), order: ['thyroid', 'pituitary', 'gonads'], result: 'thyroid',
      say: q('Tuyến này có hình con bướm, ôm phía trước khí quản. Đó là tuyến nào?', 'This gland is shaped like a butterfly and wraps the front of the windpipe. Which one is it?') },
    { id: 'hidden', name: q('Nằm khuất', 'Hidden'), order: ['gonads', 'adrenal', 'pancreas'], result: 'pancreas',
      say: q('Tuyến này nằm khuất sau dạ dày và lo cho đường trong máu. Đó là tuyến nào?', 'This gland hides behind the stomach and looks after the sugar in the blood. Which one is it?') },
    { id: 'teen', name: q('Tuổi dậy thì', 'Puberty'), order: ['pancreas', 'thyroid', 'gonads'], result: 'gonads',
      say: q('Tới tuổi dậy thì, tuyến này làm việc mạnh hơn trước và cơ thể dần đổi khác. Đó là tuyến nào?', 'At puberty this gland works harder than before and the body slowly changes. Which one is it?') },
    { id: 'boss', name: q('Ai ra lệnh?', 'Who gives orders?'), order: ['gonads', 'pituitary', 'pancreas'], result: 'pituitary',
      say: q('Tuyến giáp làm việc nhiều hay ít là theo lệnh của một tuyến khác. Tuyến nào ra lệnh?', 'How hard the thyroid works depends on orders from another gland. Which gland gives them?') }
  ];
  CLUES.forEach(function (c) { c.why = GLANDS.filter(function (g) { return g.id === c.result; })[0].obs; });
  CLUES[3].why = q('Tuyến này có hai hormone chỉnh đường trong máu, thả thẳng vào mạch máu.', 'It has two hormones that adjust the sugar in the blood, released straight into the vessels.');
  CLUES[5].why = q('Tuyến này gửi một hormone theo máu tới tuyến giáp. Hormone ấy bảo tuyến giáp làm việc.', 'It sends a hormone in the blood to the thyroid, telling it to work.');

  /* ---------- game 4: the next move of the liver or the pancreas ---------- */
  var MOVE = {
    store: q('Cất bớt glucose', 'Store some glucose'), release: q('Đưa glucose ra máu', 'Release glucose'), idle: q('Không làm gì', 'Do nothing'),
    down: q('Thả hormone hạ đường', 'A sugar-lowering hormone'), up: q('Thả hormone nâng đường', 'A sugar-raising hormone'), none: q('Không thả gì', 'Release nothing'),
    less: q('Tiết ít đi', 'Release less'), more: q('Tiết nhiều thêm', 'Release more'), same: q('Tiết đều như cũ', 'Release the same')
  };
  var SUGAR = [
    { id: 'banana', name: q('Ăn chuối', 'Bananas'), state: 'high', order: ['release', 'store', 'idle'], result: 'store', when: q('Ăn chuối', 'Bananas'),
      say: q('Con vừa ăn hai quả chuối chín. Glucose vào máu nhiều. Tuyến tuỵ báo tin cho gan. Gan làm gì?', 'You have just eaten two ripe bananas. A lot of glucose enters the blood. The pancreas sends word to the liver. What does the liver do?'),
      why: q('Glucose đang thừa thì gan cất vào kho, để dành cho lúc đói.', 'When there is plenty of glucose, the liver puts some in store for hungry times.') },
    { id: 'settled', name: q('Đã ổn lại', 'Settled'), state: 'back', order: ['more', 'less', 'same'], result: 'less', when: q('Đã ổn lại', 'Settled'),
      say: q('Một lúc sau, glucose đã hạ về mức quen. Tuyến tuỵ làm gì với hormone hạ đường?', 'A while later, glucose is back to its usual level. What does the pancreas do with the sugar-lowering hormone?'),
      why: q('Xong việc thì giảm bớt. Cứ tiết mãi, đường huyết sẽ tụt quá thấp.', 'The job is done, so it eases off. If it kept going, blood sugar would fall too low.') },
    { id: 'bike', name: q('Đạp xe lâu', 'A long ride'), state: 'low', order: ['release', 'idle', 'store'], result: 'release', when: q('Đạp xe lâu', 'Long ride'),
      say: q('Con đạp xe cả buổi chiều. Cơ dùng nhiều glucose, đường huyết giảm dần. Gan làm gì?', 'You cycle all afternoon. Your muscles use a lot of glucose and blood sugar slowly falls. What does the liver do?'),
      why: q('Gan lấy glucose đã cất đem ra bù cho máu.', 'The liver takes glucose out of store to top up the blood.') },
    { id: 'late', name: q('Trễ bữa', 'A late lunch'), state: 'low', order: ['up', 'none', 'down'], result: 'up', when: q('Trễ bữa', 'Late lunch'),
      say: q('Tan học muộn, quá trưa con vẫn chưa ăn. Đường huyết hơi giảm. Tuyến tuỵ làm gì?', 'School ends late and you still have not had lunch. Blood sugar dips a little. What does the pancreas do?'),
      why: q('Hormone này bảo gan đưa glucose ra máu. Nhờ vậy não vẫn đủ năng lượng tới bữa sau.', 'This hormone tells the liver to let glucose out, so the brain has energy until the next meal.') },
    { id: 'cane', name: q('Nước mía', 'Cane juice'), state: 'high', order: ['none', 'up', 'down'], result: 'down', when: q('Nước mía', 'Cane juice'),
      say: q('Con uống một cốc nước mía. Đường huyết tăng nhanh. Tuyến tuỵ làm gì?', 'You drink a glass of sugar-cane juice. Blood sugar climbs quickly. What does the pancreas do?'),
      why: q('Tuyến tuỵ có hai hormone kéo về hai phía. Đường cao thì nó thả loại kéo xuống.', 'The pancreas has two hormones that pull in opposite directions. When sugar is high, it releases the one that pulls down.') },
    { id: 'eaten', name: q('Đã ăn trưa', 'After lunch'), state: 'back', order: ['same', 'more', 'less'], result: 'less', when: q('Đã ăn trưa', 'Lunch eaten'),
      say: q('Lúc đói, tuyến tuỵ đã thả hormone nâng đường. Giờ con ăn trưa, đường huyết lên lại rồi. Nó làm gì với hormone ấy?', 'While you were hungry, the pancreas released the sugar-raising hormone. Now you have eaten and blood sugar is up again. What does it do with that hormone?'),
      why: q('Không cần nâng nữa thì giảm hormone nâng đường. Cơ thể chỉnh được cả hai chiều.', 'No more raising is needed, so there is less of that hormone. The body can adjust both ways.') }
  ];

  var GAMES = {
    compare: { task: 'predict', need: 3, list: RACE, labels: WHICH, height: 300, tab: q('1. Hai tín hiệu', '1. Two signals'), pickCase: q('Chọn câu', 'Pick a question'),
      draw: function (c, open) { return compareSvg(open ? { fired: true, top: c.top, bottom: c.bottom } : {}); },
      alt: q('Hai đường truyền: dây thần kinh ở trên, mạch máu ở dưới; đoán xong mới hiện tín hiệu', 'Two pathways: a nerve above, a blood vessel below; the signals show only after the guess') },
    jobs: { task: 'compare', need: 4, list: JOBS, labels: ROAD, height: 284, tab: q('2. Ai lo việc này?', '2. Who handles it?'), pickCase: q('Chọn chuyện', 'Pick a story'),
      draw: function (c, open) { return jobSvg(c.id, open ? c.result : null); },
      alt: q('Một cảnh đời thường, bên dưới là dây thần kinh và đường máu; đoán xong mới biết đường nào làm việc', 'An everyday scene above a nerve and a blood road; which one works shows only after the guess') },
    glands: { task: 'glands', need: 4, list: CLUES, labels: NAME, height: 352, tab: q('3. Tuyến nào?', '3. Which gland?'), pickCase: q('Chọn manh mối', 'Pick a clue'),
      draw: function (c, open) { return glandsSvg({ active: open ? c.result : null }); },
      alt: q('Bản đồ 5 tuyến nội tiết trên cơ thể, nhìn từ phía trước; đoán xong mới tô đậm một tuyến', 'A map of 5 endocrine glands in the body, seen from the front; one is highlighted only after the guess') },
    glucose: { task: 'glucose', need: 4, list: SUGAR, labels: MOVE, height: 288, tab: q('4. Đường huyết', '4. Blood sugar'), pickCase: q('Chọn lúc', 'Pick a moment'),
      draw: function (c, open) { return glucoseSvg(c.state, { closed: !open, when: c.when }); },
      alt: q('Tuyến tuỵ, gan và mạch máu có glucose; đoán xong mới hiện hormone và mũi tên', 'The pancreas, the liver and a vessel with glucose; the hormone and arrows show only after the guess') }
  };

  function endocrineLab(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear, S = KL.svg;
    KL.ui.addStyle('b8-hormones', '.hm8-lab .kl-svg{max-width:440px;display:block;margin:.6rem auto}.hm8-lab .wk-seg{flex-wrap:wrap}.hm8-lab .wk-seg button{min-height:46px;min-width:48px}.hm8-lab .wk-group{margin-top:.6rem}');
    var wrap = h('div.hm8-lab'), redraw = [], mode = 'compare';
    host.appendChild(wrap);

    function seg(role, label, values, look, press) {
      var btns = values.map(function (v) { return { v: v, was: '', el: h('button', { type: 'button', 'data-value': String(v), onclick: function () { press(v); render(); } }) }; });
      redraw.push(function () {
        btns.forEach(function (b) {
          var o = look(b.v);
          b.el.setAttribute('aria-pressed', o.pressed ? 'true' : 'false');
          b.el.setAttribute('data-mark', o.mark || '');
          if (b.was !== o.label.vi) { clear(b.el).appendChild(bi(o.label)); b.was = o.label.vi; }
        });
      });
      return h('div.wk-group', null, [h('span.wk-label', null, [bi(label)]), h('div.wk-seg', { role: 'group', 'data-role': role, 'aria-label': label.vi + ' / ' + label.en }, btns.map(function (b) { return b.el; }))]);
    }

    wrap.appendChild(seg('view', q('Chọn phần', 'Choose a part'), Object.keys(GAMES), function (v) { return { pressed: mode === v, label: GAMES[v].tab }; }, function (v) { mode = v; }));

    Object.keys(GAMES).forEach(function (key) {
      var g = GAMES[key], st = { at: 0, pick: null, seen: null, note: null }, b = marks(g.list.map(function (c) { return c.id; }));
      var WAIT = q('Câu này đang để sau. Con đoán đúng một câu mới đã.', 'This one is waiting. Get a new one right first.');
      function now() { return g.list[st.at]; }
      function full(c) { var l = g.labels[c.result]; return q(l.vi + '. ' + c.why.vi, l.en + '. ' + c.why.en); }
      var pic = S.create(400, g.height, { alt: g.alt });
      pic.setAttribute('data-role', 'picture');
      var ask = h('div.wk-readout', { 'data-role': 'ask-' + key }), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg-' + key });
      var panel = h('div', { 'data-role': 'panel-' + key }, [
        seg(key + '-case', g.pickCase, g.list.map(function (_, i) { return i; }), function (i) {
          var c = g.list[i], m = b.ok[c.id] ? 'ok' : b.lock[c.id] ? 'lock' : '', t = m === 'ok' ? ' ✓' : m ? ' ✗' : '';
          return { pressed: st.at === i, mark: m, label: q(c.name.vi + t, c.name.en + t) };
        }, function (i) {
          st.at = i; st.pick = null; st.note = null; st.seen = null;
          if (b.ok[now().id]) { st.seen = now().id; st.note = full(now()); }
          if (b.lock[now().id]) st.note = WAIT;
        }),
        ask, pic,
        seg(key + '-pick', q('Con đoán', 'Your guess'), g.list[0].order.map(function (_, i) { return i; }), function (i) { return { pressed: st.pick === i, label: g.labels[now().order[i]] }; }, function (i) {
          var c = now(), right = c.order[i] === c.result, res, f = full(c), tail;
          if (b.lock[c.id]) { st.note = WAIT; return; }
          if (b.ok[c.id]) { st.note = q('Câu này con đã đoán đúng. Con chọn câu khác nhé.', 'You already have this one. Pick another.'); return; }
          res = b.guess(c.id, right); st.pick = i; st.seen = c.id;
          tail = right ? (res.freed ? q(' Câu sai lúc trước đã mở lại.', ' The one you missed is open again.') : q('', ''))
            : res.reopened ? q(' Con được thử lại các câu còn lại.', ' You can try the remaining ones again.') : q(' Con đoán đúng một câu mới rồi quay lại câu này.', ' Get a new one right, then come back to this one.');
          st.note = q((right ? 'Đúng. ' : 'Chưa đúng. ') + f.vi + tail.vi, (right ? 'Right. ' : 'Not yet. ') + f.en + tail.en);
          if (b.count() >= g.need) ctx.done(g.task);
        }),
        msg]);
      wrap.appendChild(panel);
      var was = '';
      redraw.push(function () {
        var c = now();
        panel.hidden = mode !== key;
        pic.innerHTML = g.draw(c, st.seen === c.id);
        if (was !== c.id) { clear(ask).appendChild(bi(c.say)); was = c.id; }
        clear(msg).appendChild(bi(st.note || q('Đoán trước, rồi mới thấy kết quả. Đã đúng ' + b.count() + ' câu.', 'Guess first, then see the result. Right so far: ' + b.count() + '.')));
      });
    });
    function render() { redraw.forEach(function (f) { f(); }); }
    render();
    return { destroy: function () {} };
  }

  model.marks = marks;
  model.GAMES = GAMES;
  endocrineLab.model = model;
  KL.registerWidget('b8-hormones/endocrine-lab', endocrineLab);
})(typeof window !== 'undefined' ? window : globalThis);
