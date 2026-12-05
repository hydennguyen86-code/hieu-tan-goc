(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg;

  // Each profile uses the same height and baseline. Shapes illustrate typical
  // terrain, not numerical cutoffs or a particular place.
  var profiles = {
    mountain: {
      name: { vi: 'Núi', en: 'Mountain' },
      note: { vi: 'Núi cao. Sườn thường dốc.', en: 'A mountain rises high, often with steep slopes.' },
      path: 'M30 151 L103 134 L193 33 L214 53 L228 47 L325 137 L370 151',
      top: 33,
      flat: false
    },
    hill: {
      name: { vi: 'Đồi', en: 'Hill' },
      note: { vi: 'Đồi thường thấp hơn núi và có đỉnh tròn.', en: 'A hill is usually lower than a mountain and has a rounded top.' },
      path: 'M30 151 C105 151 131 93 194 93 C265 93 278 151 370 151',
      top: 93,
      flat: false
    },
    plain: {
      name: { vi: 'Đồng bằng', en: 'Plain' },
      note: { vi: 'Đồng bằng rộng, thấp và khá phẳng.', en: 'A plain is a broad, low, fairly flat area.' },
      path: 'M30 151 L370 151',
      top: 151,
      flat: true
    },
    plateau: {
      name: { vi: 'Cao nguyên', en: 'Plateau' },
      note: { vi: 'Cao nguyên ở trên cao và có mặt khá phẳng.', en: 'A plateau is higher up and has a fairly flat top.' },
      path: 'M30 151 L91 145 L109 75 H287 L305 140 L370 151',
      top: 75,
      flat: true
    }
  };

  var waters = {
    river: {
      name: { vi: 'Sông', en: 'River' },
      note: { vi: 'Nước sông chảy theo dòng.', en: 'A river flows along a channel.' },
      path: 'M84 0 C30 68 273 90 212 139 S182 177 300 219',
      enclosed: false, flowing: true, openSea: false
    },
    lake: {
      name: { vi: 'Hồ', en: 'Lake' },
      note: { vi: 'Hồ nằm trong vùng đất bao quanh.', en: 'Land surrounds a lake.' },
      path: 'M89 113 C69 77 104 64 144 67 C193 69 194 42 252 56 C332 74 335 144 292 165 C245 188 112 168 89 113Z',
      enclosed: true, flowing: false, openSea: false
    },
    sea: {
      name: { vi: 'Biển', en: 'Sea' },
      note: { vi: 'Biển có nước mặn và thường thông ra đại dương.', en: 'A sea is salty and usually joins the ocean.' },
      path: 'M171 0 C205 56 253 34 242 83 C227 144 159 119 174 165 C185 189 186 205 194 220 H400 V0Z',
      enclosed: false, flowing: false, openSea: true
    }
  };

  var OCEAN_PERCENT = 71;
  function oceanShare(width) { return width * OCEAN_PERCENT / 100; }

  function terrainShape(id) {
    var profile = profiles[id];
    return '<path data-part="terrain" d="' + profile.path + ' V172 H30Z" fill="#86b864" stroke="#3f6212" stroke-width="3" stroke-linejoin="round"/>';
  }

  function terrain(id, labeled) {
    var profile = profiles[id];
    var graphic = '<path d="M30 172 H370" stroke="#94a3b8" stroke-width="3"/>' + terrainShape(id);
    if (labeled === false) return S.card(graphic, 190);
    return S.card(graphic +
      S.t(200, 202, profile.name.vi, profile.name.en, { size: 22, weight: 800, fill: '#1e293b' }), 238);
  }

  function water(id) {
    var feature = waters[id];
    var path = '<path data-part="water" d="' + feature.path + '" ' +
      (feature.flowing ? 'fill="none" stroke="#0284c7" stroke-width="26"' : 'fill="#0284c7"') + '/>';
    var arrow = feature.flowing ? S.arrow(221, 115, 215, 132, '#fff', 3) : '';
    return S.card('<defs><clipPath id="s3-landforms-clip"><rect width="400" height="220" rx="16"/></clipPath></defs>' +
      '<g clip-path="url(#s3-landforms-clip)"><rect width="400" height="220" rx="16" fill="#d9f1aa"/>' + path + arrow + '</g>');
  }

  function world() {
    // Original simplified schematic. The equatorial Pacific wraps across the
    // left and right edges. Relative areas are shown separately in the bar.
    var parts = [
      ['americas', 'M36 44 L52 33 L86 29 L117 40 L126 55 L108 65 L102 83 L93 84 L91 99 L101 108 L116 108 L144 125 L145 137 L134 149 L126 170 L109 181 L110 162 L103 147 L100 123 L90 113 L76 105 L69 91 L53 83 L44 68Z'],
      ['europe', 'M179 67 L187 59 L181 52 L190 44 L202 38 L219 42 L232 48 L225 61 L207 63 L195 70Z'],
      ['africa', 'M189 79 L206 73 L225 79 L232 91 L239 102 L228 112 L223 135 L212 151 L200 141 L195 120 L181 108 L175 91Z'],
      ['asia', 'M227 42 L262 32 L294 37 L326 30 L368 41 L371 52 L345 65 L338 77 L322 81 L311 96 L307 109 L320 117 L319 124 L302 119 L297 109 L287 103 L279 119 L272 100 L250 91 L239 90 L228 74 L215 68 L225 61Z'],
      ['oceania', 'M305 152 L312 139 L331 134 L355 145 L367 161 L354 174 L328 168 L312 172Z M375 175 L384 164 L389 174 L382 183Z'],
      ['antarctica', 'M16 196 L47 188 L63 192 L103 189 L161 198 L189 194 L232 191 L257 198 L302 199 L353 189 L384 194 V210 H16Z']
    ];
    return '<rect x="16" y="21" width="368" height="189" rx="12" fill="#7dd3fc"/>' +
      '<path d="M119 25 L133 25 L145 34 L136 56 L128 53 L120 41Z M328 118 L339 121 L336 127 L325 124Z" fill="#a3bb72"/>' +
      parts.map(function (part) {
        return '<path data-continent="' + part[0] + '" d="' + part[1] + '" fill="#a3bb72" stroke="#4d7c0f" stroke-width="1.5"/>';
      }).join('');
  }

  function shareBar() {
    var width = 330, ocean = oceanShare(width);
    return '<rect x="35" y="229" width="' + width + '" height="18" rx="6" fill="#a3bb72"/>' +
      '<rect data-part="ocean-share" x="35" y="229" width="' + ocean + '" height="18" rx="6" fill="#0284c7"/>' +
      S.t(143, 281, 'Đại dương', 'Ocean', { size: 22, weight: 800, fill: '#0369a1' }) +
      S.t(311, 281, 'Đất liền', 'Land', { size: 22, weight: 800, fill: '#3f6212' });
  }

  function surfaceLab(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi;
    var seen = {};
    var image = h('div');
    var caption = h('div.wk-msg', { 'aria-live': 'polite' });
    var controls = h('div.wk-controls');
    var buttons = {};
    KL.ui.addStyle('s3-landforms', '.s3-surface .wk-btn{min-height:48px}.s3-surface .wk-controls{display:flex;flex-wrap:wrap;gap:.5rem;margin:.5rem 0}.s3-surface svg{display:block;width:100%;max-width:400px;margin:auto}');
    var lab = h('div.s3-surface');
    lab.append(image, controls, caption);
    host.appendChild(lab);

    function choose(id, touch) {
      var feature = profiles[id] || waters[id];
      image.innerHTML = id === 'world' ? S.card(world() + shareBar(), 316) : profiles[id] ? terrain(id) : water(id);
      image.firstElementChild.setAttribute('aria-hidden', 'true');
      KL.ui.clear(caption);
      caption.appendChild(bi(feature ? feature.note : {
        vi: 'Phần xanh nước biển rộng hơn phần đất liền. Hình dùng lược đồ đơn giản.',
        en: 'The blue ocean covers more area than the land. This is a simplified map.'
      }));
      Object.keys(buttons).forEach(function (key) { buttons[key].setAttribute('aria-pressed', String(id === key)); });
      if (!touch) return;
      seen[id] = true;
      if (id === 'world') ctx.done('world');
      if (seen.mountain && seen.hill) ctx.done('slopes');
      if (seen.plateau && seen.plain) ctx.done('flat');
      if (seen.river && seen.lake && seen.sea) ctx.done('water');
    }

    function add(id, name) {
      buttons[id] = h('button.wk-btn', { type: 'button', onclick: function () { choose(id, true); } }, bi(name));
      controls.appendChild(buttons[id]);
    }

    add('world', { vi: 'Cả Trái Đất', en: 'Whole Earth' });
    Object.keys(profiles).forEach(function (id) { add(id, profiles[id].name); });
    Object.keys(waters).forEach(function (id) { add(id, waters[id].name); });
    choose('plain');
  }

  surfaceLab.model = {
    profiles: profiles, waters: waters, oceanShare: oceanShare,
    draw: { world: world, shareBar: shareBar, terrain: terrain, terrainShape: terrainShape, water: water }
  };
  KL.registerWidget('s3-landforms/surface-lab', surfaceLab);
})(typeof window !== 'undefined' ? window : globalThis);
