/* Bạn đồng hành (from 06/12/2026): a picture that grows with real learning, so the home page has something kids like to look at.
 * Grades 1–5: a soft round pet (egg → baby → kid → grown) the child picks. Grades 6–9: a blocky avatar on an island that
 * gains one build for every lesson made solid. All art is drawn here as SVG (original, no outside characters).
 * Growth counts only lessons made solid (KL.mastery.isPassed), never raw clicks. The pick is kept in profile.today.buddy,
 * which already travels with backup and family sync.
 */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {};
  var uid = 0;

  var PETS = {
    cat:    { vi: 'Mèo Cam', en: 'Ginger Cat', body: '#f5a04e', light: '#ffd7a8', dark: '#c86f22', belly: '#fff0dc' },
    panda:  { vi: 'Gấu Trúc', en: 'Panda', body: '#f4f4f6', light: '#ffffff', dark: '#c9cbd6', belly: '#ffffff', patch: '#2d2f3a' },
    dragon: { vi: 'Rồng Con', en: 'Little Dragon', body: '#5fc27a', light: '#a8ecb4', dark: '#2f8f4f', belly: '#eaf8c4', horn: '#ffcf5a' },
    bunny:  { vi: 'Thỏ Hồng', en: 'Pink Bunny', body: '#f7b9d0', light: '#ffe2ee', dark: '#d8819f', belly: '#fff3f8', inner: '#ff8fb5' }
  };
  var SHIRTS = {
    red:    { vi: 'Đỏ', en: 'Red', c: '#e5484d' },
    blue:   { vi: 'Xanh dương', en: 'Blue', c: '#3b82f6' },
    green:  { vi: 'Xanh lá', en: 'Green', c: '#22a55a' },
    purple: { vi: 'Tím', en: 'Purple', c: '#8b5cf6' }
  };
  var STAGES = [
    { need: 0, vi: 'Quả trứng', en: 'Egg' },
    { need: 1, vi: 'Em bé', en: 'Baby' },
    { need: 4, vi: 'Lớn dần', en: 'Growing' },
    { need: 10, vi: 'Trưởng thành', en: 'Grown up' }
  ];
  // Island builds, in the order they appear (one per solid lesson). Each is a list of cubes [x, y, z, size, colour].
  var BUILDS = [
    { vi: 'Cây xanh', en: 'A tree', cubes: [[0, 0, 1, 1, '#9a6a3f'], [0, 0, 2, 1, '#3f9b47'], [0, 0, 3, 1, '#57b85d']] },
    { vi: 'Luống hoa', en: 'Flowers', cubes: [[4, 0, 1, 0.5, '#ff6f9c'], [4.5, 0.5, 1, 0.5, '#ffd34d'], [4, 0.5, 1, 0.5, '#ffffff']] },
    { vi: 'Ngôi nhà', en: 'A house', cubes: [[0, 3, 1, 1, '#d9a66b'], [0, 4, 1, 1, '#d9a66b'], [0, 3, 2, 1, '#e0574f'], [0, 4, 2, 1, '#e0574f']] },
    { vi: 'Giếng nước', en: 'A well', cubes: [[3, 1, 1, 1, '#9aa4b2', '#4aa8ff']] },
    { vi: 'Cây thứ hai', en: 'Another tree', cubes: [[4, 4, 1, 1, '#9a6a3f'], [4, 4, 2, 1, '#3f9b47'], [4, 4, 3, 1, '#57b85d']] },
    { vi: 'Tháp đá', en: 'A stone tower', cubes: [[0, 1, 1, 1, '#8f98a8'], [0, 1, 2, 1, '#a3acbb'], [0, 1, 3, 1, '#b7bfcc']] },
    { vi: 'Bí ngô', en: 'A pumpkin', cubes: [[3.2, 3.2, 1, 0.6, '#f28c28']] },
    { vi: 'Rương báu', en: 'A treasure chest', cubes: [[1.2, 1.2, 1, 0.6, '#b8742e', '#f5c542']] },
    { vi: 'Tầng hai cho nhà', en: 'A second floor', cubes: [[0, 3, 3, 1, '#f1f0ea'], [0, 4, 3, 1, '#f1f0ea'], [0, 3, 4, 1, '#3d7bd9'], [0, 4, 4, 1, '#3d7bd9']] },
    { vi: 'Cây thứ ba', en: 'A third tree', cubes: [[2, 4, 1, 1, '#9a6a3f'], [2, 4, 2, 1, '#2f8f4f'], [2, 4, 3, 1, '#7ad17c']] },
    { vi: 'Ngọn hải đăng', en: 'A lighthouse', cubes: [[4.2, 2.2, 1, 0.6, '#f4f4f4'], [4.2, 2.2, 1.6, 0.6, '#e5484d'], [4.2, 2.2, 2.2, 0.6, '#f4f4f4'], [4.2, 2.2, 2.8, 0.6, '#ffd34d']] },
    { vi: 'Khối kim cương', en: 'A diamond block', cubes: [[2.2, 0.2, 1, 0.6, '#57e0e6']] }
  ];

  function solid(profile) {
    return KL.graph.forGrade(profile.grade).filter(function (id) { return KL.mastery.isPassed(profile, id); }).length;
  }
  function streak(profile) {
    var n = 0, d = new Date(KL.now());
    function on(x) { var r = profile.days && profile.days[KL.util.dayKey(x)]; return !!r && (r.reviews + r.steps + r.lessons) > 0; }
    if (!on(d)) d.setDate(d.getDate() - 1);
    while (on(d) && n < 400) { n++; d.setDate(d.getDate() - 1); }
    return n;
  }
  function pick(profile) {
    var t = profile.today && typeof profile.today === 'object' ? profile.today.buddy : null;
    return t && typeof t === 'object' ? t : {};
  }
  function stageOf(n) { var s = 0; STAGES.forEach(function (st, i) { if (n >= st.need) s = i; }); return s; }

  /* ---------- pet art (viewBox 200×200) ---------- */
  function grad(id, c) {
    return '<radialGradient id="' + id + '" cx="38%" cy="30%" r="75%"><stop offset="0" stop-color="' + c.light + '"/>' +
      '<stop offset=".55" stop-color="' + c.body + '"/><stop offset="1" stop-color="' + c.dark + '"/></radialGradient>';
  }
  function petSvg(kind, stage, opts) {
    var c = PETS[kind] || PETS.cat, g = 'bg' + (++uid), o = opts || {};
    var out = ['<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true"><defs>', grad(g, c),
      '<radialGradient id="' + g + 's" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#1b2445" stop-opacity=".22"/><stop offset="1" stop-color="#1b2445" stop-opacity="0"/></radialGradient></defs>',
      '<ellipse cx="100" cy="184" rx="58" ry="10" fill="url(#' + g + 's)"/>'];
    if (stage === 0) {   // egg with the pet's colours as spots
      out.push('<g class="buddy-egg"><path d="M100 40 C140 40 158 104 156 132 C154 166 130 182 100 182 C70 182 46 166 44 132 C42 104 60 40 100 40Z" fill="url(#' + g + ')"/>',
        '<ellipse cx="78" cy="98" rx="11" ry="14" fill="' + c.belly + '" opacity=".9"/><ellipse cx="124" cy="132" rx="14" ry="10" fill="' + c.belly + '" opacity=".9"/>',
        '<ellipse cx="96" cy="158" rx="8" ry="6" fill="' + c.belly + '" opacity=".9"/><ellipse cx="80" cy="70" rx="12" ry="7" fill="#fff" opacity=".55" transform="rotate(-25 80 70)"/></g></svg>');
      return out.join('');
    }
    var sc = [0, 0.74, 0.88, 1][stage], ty = 184 - 184 * sc;   // feet stay on the ground
    out.push('<g transform="translate(' + (100 - 100 * sc) + ' ' + ty + ') scale(' + sc + ')"><g class="buddy-body">');
    // ears / horns behind the head
    if (kind === 'cat') out.push('<path d="M52 62 L58 18 L90 44Z" fill="' + c.body + '"/><path d="M148 62 L142 18 L110 44Z" fill="' + c.body + '"/><path d="M60 50 L62 30 L80 44Z" fill="#ffb8b0"/><path d="M140 50 L138 30 L120 44Z" fill="#ffb8b0"/>');
    if (kind === 'panda') out.push('<circle cx="58" cy="38" r="18" fill="' + c.patch + '"/><circle cx="142" cy="38" r="18" fill="' + c.patch + '"/>');
    if (kind === 'bunny') out.push('<ellipse cx="76" cy="22" rx="14" ry="38" fill="' + c.body + '" transform="rotate(-10 76 22)"/><ellipse cx="124" cy="22" rx="14" ry="38" fill="' + c.body + '" transform="rotate(10 124 22)"/>' +
      '<ellipse cx="76" cy="24" rx="7" ry="28" fill="' + c.inner + '" transform="rotate(-10 76 24)"/><ellipse cx="124" cy="24" rx="7" ry="28" fill="' + c.inner + '" transform="rotate(10 124 24)"/>');
    if (kind === 'dragon') out.push('<path d="M66 40 L56 10 L82 32Z" fill="' + c.horn + '"/><path d="M134 40 L144 10 L118 32Z" fill="' + c.horn + '"/>' +
      '<path d="M150 120 C182 104 186 80 176 70 C172 92 160 104 146 106Z" fill="' + c.dark + '"/><path d="M50 120 C18 104 14 80 24 70 C28 92 40 104 54 106Z" fill="' + c.dark + '"/>');
    // body, feet, arms
    out.push('<ellipse cx="72" cy="176" rx="20" ry="10" fill="' + c.dark + '"/><ellipse cx="128" cy="176" rx="20" ry="10" fill="' + c.dark + '"/>',
      '<ellipse cx="100" cy="140" rx="54" ry="44" fill="url(#' + g + ')"/><ellipse cx="100" cy="148" rx="32" ry="28" fill="' + c.belly + '"/>',
      '<ellipse cx="50" cy="138" rx="13" ry="18" fill="' + (kind === 'panda' ? c.patch : c.body) + '" transform="rotate(25 50 138)"/>',
      '<ellipse cx="150" cy="138" rx="13" ry="18" fill="' + (kind === 'panda' ? c.patch : c.body) + '" transform="rotate(-25 150 138)"/>');
    // head
    out.push('<circle cx="100" cy="76" r="50" fill="url(#' + g + ')"/>');
    if (kind === 'panda') out.push('<ellipse cx="78" cy="78" rx="14" ry="17" fill="' + c.patch + '" transform="rotate(-20 78 78)"/><ellipse cx="122" cy="78" rx="14" ry="17" fill="' + c.patch + '" transform="rotate(20 122 78)"/>');
    // face: big shiny eyes, cheeks, smile
    var eye = kind === 'panda' ? '#ffffff' : '#262b40', shine = kind === 'panda' ? '#262b40' : '#ffffff';
    out.push('<ellipse cx="80" cy="78" rx="8.5" ry="11" fill="' + eye + '"/><ellipse cx="120" cy="78" rx="8.5" ry="11" fill="' + eye + '"/>',
      '<circle cx="83" cy="73" r="3.4" fill="' + shine + '"/><circle cx="123" cy="73" r="3.4" fill="' + shine + '"/>',
      '<ellipse cx="66" cy="96" rx="9" ry="5.5" fill="#ff8a9a" opacity=".55"/><ellipse cx="134" cy="96" rx="9" ry="5.5" fill="#ff8a9a" opacity=".55"/>',
      '<path d="M90 96 Q100 106 110 96" stroke="#262b40" stroke-width="3.5" fill="none" stroke-linecap="round"/>');
    if (kind === 'cat') out.push('<path d="M40 88 L62 92 M40 100 L62 98 M160 88 L138 92 M160 100 L138 98" stroke="' + c.dark + '" stroke-width="2.5" stroke-linecap="round"/>');
    if (kind === 'bunny') out.push('<ellipse cx="100" cy="92" rx="5" ry="3.5" fill="' + c.inner + '"/>');
    if (kind === 'dragon') out.push('<circle cx="92" cy="90" r="2" fill="' + c.dark + '"/><circle cx="108" cy="90" r="2" fill="' + c.dark + '"/>');
    out.push('<ellipse cx="74" cy="46" rx="16" ry="8" fill="#fff" opacity=".45" transform="rotate(-25 74 46)"/>');
    if (stage >= 3) out.push('<path d="M76 30 L80 8 L92 22 L100 2 L108 22 L120 8 L124 30Z" fill="#ffd34d" stroke="#e0a800" stroke-width="2" stroke-linejoin="round"/><circle cx="100" cy="22" r="4" fill="#ff6f9c"/>');
    out.push('</g></g>');
    if (o.sparkle) out.push('<g class="buddy-sparkle" fill="#ffd34d"><path d="M28 50 l4 10 10 4 -10 4 -4 10 -4 -10 -10 -4 10 -4Z"/><path d="M170 36 l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3Z"/><path d="M176 150 l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3Z"/></g>');
    out.push('</svg>');
    return out.join('');
  }

  /* ---------- island art (viewBox 0 0 240 230), isometric cubes ---------- */
  function shade(hex, k) {
    var n = parseInt(hex.slice(1), 16), r = n >> 16, gg = (n >> 8) & 255, b = n & 255;
    function f(v) { return Math.max(0, Math.min(255, Math.round(v * k))); }
    return '#' + ((1 << 24) + (f(r) << 16) + (f(gg) << 8) + f(b)).toString(16).slice(1);
  }
  function P(x, y, z) { return [120 + (x - y) * 20, 96 + (x + y) * 10 - z * 20]; }
  function poly(pts, fill) { return '<polygon points="' + pts.map(function (p) { return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' ') + '" fill="' + fill + '"/>'; }
  function cube(x, y, z, s, col, top) {
    var t = z + s;
    return poly([P(x, y, t), P(x + s, y, t), P(x + s, y + s, t), P(x, y + s, t)], top || col) +
      poly([P(x + s, y, t), P(x + s, y + s, t), P(x + s, y + s, z), P(x + s, y, z)], shade(col, 0.78)) +
      poly([P(x, y + s, t), P(x + s, y + s, t), P(x + s, y + s, z), P(x, y + s, z)], shade(col, 0.62));
  }
  function islandSvg(n, shirt, lit) {
    var cubes = [];
    for (var x = 0; x < 5; x++) for (var y = 0; y < 5; y++) cubes.push([x, y, 0, 1, '#a8703f', '#7ccf5b']);
    BUILDS.slice(0, n).forEach(function (b) { b.cubes.forEach(function (c) { cubes.push(c); }); });
    var sc = (SHIRTS[shirt] || SHIRTS.blue).c;
    cubes.push([2.25, 2.25, 1, 0.5, '#3a4a7a'], [2.2, 2.2, 1.5, 0.6, sc], [2.15, 2.15, 2.1, 0.7, '#f2c29b', '#5b3a24']);
    if (lit) cubes.push([1.4, 0.4, 1, 0.2, '#7a5533'], [1.4, 0.4, 1.2, 0.2, '#7a5533'], [1.4, 0.4, 1.4, 0.2, '#7a5533'], [1.35, 0.35, 1.6, 0.3, '#ff9d2e', '#ffd34d']);
    cubes.sort(function (a, b) { return (a[0] + a[1] + a[3]) - (b[0] + b[1] + b[3]) || a[2] - b[2]; });   // far to near, bottom to top
    var out = ['<svg viewBox="0 0 240 230" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">',
      '<ellipse cx="120" cy="190" rx="118" ry="36" fill="#7cc8f2"/><ellipse cx="120" cy="186" rx="104" ry="28" fill="#a6dcf7"/>'];
    cubes.forEach(function (c) { out.push(cube(c[0], c[1], c[2], c[3], c[4], c[5])); });
    // the avatar's eyes, on its front-left face
    var ey = 2.15 + 0.7, ez = 2.1 + 0.45;
    [2.3, 2.6].forEach(function (ex) { out.push(poly([P(ex, ey, ez), P(ex + 0.12, ey, ez), P(ex + 0.12, ey, ez - 0.15), P(ex, ey, ez - 0.15)], '#1b2445')); });
    if (lit) out.push('<circle cx="' + P(1.5, 0.5, 1.75)[0].toFixed(1) + '" cy="' + P(1.5, 0.5, 1.75)[1].toFixed(1) + '" r="18" fill="#ffd34d" opacity=".25" class="buddy-glow"/>');
    out.push('</svg>');
    return out.join('');
  }

  var buddy = KL.buddy = {
    PETS: PETS, SHIRTS: SHIRTS, STAGES: STAGES, BUILDS: BUILDS,
    petSvg: petSvg, islandSvg: islandSvg, solid: solid, stageOf: stageOf,
    /** Pure summary used by the card and tests. */
    state: function (profile) {
      var n = solid(profile), p = pick(profile), sk = streak(profile);
      if (KL.isPrimary(profile.grade)) {
        var s = stageOf(n), next = STAGES[s + 1];
        return { mode: 'pet', kind: PETS[p.kind] ? p.kind : null, solid: n, stage: s, streak: sk, toNext: next ? next.need - n : 0 };
      }
      return { mode: 'island', shirt: SHIRTS[p.shirt] ? p.shirt : 'blue', solid: n, builds: Math.min(n, BUILDS.length), streak: sk,
        next: n < BUILDS.length ? BUILDS[n] : null };
    },
    choose: function (profile, key, value) {
      if (!profile.today || typeof profile.today !== 'object' || Array.isArray(profile.today)) profile.today = {};
      var b = profile.today.buddy = Object.assign({}, pick(profile));
      b[key] = value;
      KL.store.save();
    },
    /** Home card. */
    card: function (profile) {
      var ui = KL.ui, h = ui.h, bi = ui.bi, st = buddy.state(profile);
      var art = h('button.buddy-art', { type: 'button', 'data-act': 'buddy-poke', 'aria-label': KL.i18n.plain({ vi: 'Chạm để vẫy chào', en: 'Tap to wave' }) });
      var box = h('section.card.buddy-card', { 'data-buddy': st.mode });
      function draw() {
        st = buddy.state(profile);
        art.innerHTML = st.mode === 'pet' ? petSvg(st.kind || 'cat', st.kind ? st.stage : 0, { sparkle: st.streak >= 3 }) : islandSvg(st.builds, st.shirt, st.streak >= 3);
        box.setAttribute('data-stage', st.mode === 'pet' ? String(st.stage) : String(st.builds));
      }
      art.addEventListener('click', function () { art.classList.remove('buddy-hop'); void art.offsetWidth; art.classList.add('buddy-hop'); });
      function choices(list, key, current, swatch) {
        return h('div.buddy-choices', { role: 'group' }, Object.keys(list).map(function (k) {
          var b = h('button.buddy-choice' + (k === current ? '.is-on' : ''), { type: 'button', 'data-act': 'buddy-' + key, 'data-value': k, 'aria-pressed': k === current ? 'true' : 'false', title: KL.i18n.plain(list[k]) });
          b.innerHTML = swatch(k);
          b.appendChild(h('span.sr-only', { text: KL.i18n.plain(list[k]) }));
          b.addEventListener('click', function () { buddy.choose(profile, key, k); KL.app && KL.app.route ? KL.app.route() : draw(); });
          return b;
        }));
      }
      draw();
      var text;
      if (st.mode === 'pet') {
        if (!st.kind) text = [bi({ vi: 'Chọn một bạn đồng hành', en: 'Pick a learning buddy' }, 'h2'),
          bi({ vi: 'Bạn ấy nở ra và lớn dần mỗi khi con học vững bài.', en: 'It hatches and grows each time you make a lesson solid.' }, 'p', 'muted'),
          choices(PETS, 'kind', null, function (k) { return petSvg(k, 2); })];
        else text = [bi({ vi: PETS[st.kind].vi + ' · ' + STAGES[st.stage].vi, en: PETS[st.kind].en + ' · ' + STAGES[st.stage].en }, 'h2'),
          st.toNext > 0 ? bi({ vi: 'Học vững thêm ' + st.toNext + ' bài nữa để bạn ấy ' + (st.stage === 0 ? 'nở ra' : 'lớn thêm') + '.',
            en: 'Make ' + st.toNext + ' more lesson' + (st.toNext > 1 ? 's' : '') + ' solid to ' + (st.stage === 0 ? 'hatch it' : 'help it grow') + '.' }, 'p', 'muted')
            : bi({ vi: 'Bạn ấy đã lớn và đội vương miện rồi!', en: 'All grown up, with a crown!' }, 'p', 'muted'),
          stepsBar(st),
          h('details.buddy-swap', null, [h('summary', null, bi({ vi: 'Đổi bạn khác', en: 'Swap buddy' }, 'span')), choices(PETS, 'kind', st.kind, function (k) { return petSvg(k, 2); })])];
      } else {
        text = [bi({ vi: 'Đảo của con · ' + st.builds + ' công trình', en: 'Your island · ' + st.builds + ' build' + (st.builds === 1 ? '' : 's') }, 'h2'),
          st.next ? bi({ vi: 'Bài vững tiếp theo sẽ xây: ' + st.next.vi + '.', en: 'Your next solid lesson builds: ' + st.next.en.toLowerCase() + '.' }, 'p', 'muted')
            : bi({ vi: 'Đảo đã xây xong! Giữ bài vững để đảo luôn đẹp.', en: 'The island is complete! Keep your lessons solid.' }, 'p', 'muted'),
          st.streak >= 3 ? bi({ vi: 'Đuốc đang cháy: ' + st.streak + ' ngày học liền.', en: 'Torch lit: ' + st.streak + ' days in a row.' }, 'p', 'buddy-torch')
            : bi({ vi: 'Học 3 ngày liền để thắp đuốc.', en: 'Study 3 days in a row to light the torch.' }, 'p', 'muted'),
          h('div.buddy-shirt', null, [bi({ vi: 'Màu áo', en: 'Shirt' }, 'span', 'muted'),
            choices(SHIRTS, 'shirt', st.shirt, function (k) { return '<span class="buddy-dot" style="background:' + SHIRTS[k].c + '"></span>'; })])];
      }
      box.appendChild(art);
      box.appendChild(h('div.buddy-text', null, text));
      return box;
    }
  };
  function stepsBar(st) {
    var h = KL.ui.h;
    return h('ol.buddy-steps', { 'aria-label': KL.i18n.plain({ vi: 'Các giai đoạn', en: 'Stages' }) }, STAGES.map(function (s, i) {
      return h('li' + (i <= st.stage ? '.is-on' : ''), null, KL.ui.bi(s, 'span'));
    }));
  }
})(typeof window !== 'undefined' ? window : globalThis);
