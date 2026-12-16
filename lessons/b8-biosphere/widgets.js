(function (root) {
  'use strict';
  var KL = root.KL;

  var BIOMES = {
    tundra: {
      id: 'tundra',
      vi: 'Đồng rêu hàn đới',
      en: 'Arctic tundra',
      descVi: 'Vùng cực rất lạnh, đất đóng băng sâu; chủ yếu rêu, địa y và cây bụi thấp.',
      descEn: 'Very cold polar climate with frozen soil; mainly mosses, lichens, and low shrubs.'
    },
    taiga: {
      id: 'taiga',
      vi: 'Rừng lá kim phương bắc',
      en: 'Northern coniferous forest (taiga)',
      descVi: 'Vùng cận cực lạnh, mùa đông dài; đặc trưng bởi rừng thông, vân sam lá kim.',
      descEn: 'Cold subpolar zone with long winters; dominated by needle-leaf pines and spruces.'
    },
    'temperate-forest': {
      id: 'temperate-forest',
      vi: 'Rừng ôn đới',
      en: 'Temperate forest',
      descVi: 'Vùng ôn đới có độ ẩm cao, bốn mùa rõ rệt; nhiều cây lá rộng rụng lá theo mùa.',
      descEn: 'Moist temperate climate with four distinct seasons and broadleaf deciduous trees.'
    },
    'temperate-grassland': {
      id: 'temperate-grassland',
      vi: 'Đồng cỏ ôn đới',
      en: 'Temperate grassland',
      descVi: 'Vùng ôn đới lượng mưa trung bình; chủ yếu thảm cỏ rộng và động vật ăn cỏ.',
      descEn: 'Moderate-rainfall temperate plains covered by grasses and grazing animals.'
    },
    'tropical-rainforest': {
      id: 'tropical-rainforest',
      vi: 'Rừng mưa nhiệt đới',
      en: 'Tropical rainforest',
      descVi: 'Nóng ẩm quanh năm, đa dạng sinh học cao nhất. Việt Nam thuộc khu sinh học này.',
      descEn: 'Warm and wet year-round with highest biodiversity. Vietnam belongs to this biome.'
    },
    savanna: {
      id: 'savanna',
      vi: 'Savan',
      en: 'Savanna',
      descVi: 'Vùng nhiệt đới có mùa khô và mùa mưa rõ; đồng cỏ rộng xen cây gỗ thưa.',
      descEn: 'Tropical region with wet and dry seasons; grasslands dotted with scattered trees.'
    },
    desert: {
      id: 'desert',
      vi: 'Sa mạc',
      en: 'Desert',
      descVi: 'Rất khô hạn, lượng mưa ít; thực vật chịu hạn (xương rồng) và động vật tiết kiệm nước.',
      descEn: 'Very arid with scarce rain; drought-adapted plants (cacti) and water-saving animals.'
    }
  };

  function biomeOf(zone, moisture) {
    if (zone === 'polar') return BIOMES.tundra;
    if (zone === 'subpolar') return BIOMES.taiga;
    if (moisture === 'dry') return BIOMES.desert;
    if (zone === 'temperate') {
      return moisture === 'wet' ? BIOMES['temperate-forest'] : BIOMES['temperate-grassland'];
    }
    return moisture === 'wet' ? BIOMES['tropical-rainforest'] : BIOMES.savanna;
  }

  function marineZone(depthM) {
    if (depthM <= 200) {
      return {
        id: 'surface',
        vi: 'Tầng nước mặt (0 – 200 m)',
        en: 'Surface zone (0 – 200 m)',
        lifeVi: 'Nhiều ánh sáng, giàu sinh vật nổi (tảo, sinh vật phù du) và cá nhỏ.',
        lifeEn: 'Sunlit waters rich in plankton (algae, drifting organisms) and small fish.'
      };
    }
    if (depthM <= 1500) {
      return {
        id: 'middle',
        vi: 'Tầng giữa (200 – 1 500 m)',
        en: 'Middle zone (200 – 1,500 m)',
        lifeVi: 'Ánh sáng yếu dần; chủ yếu các loài sinh vật tự bơi như cá lớn, mực.',
        lifeEn: 'Dim light; mainly active swimmers (nekton) such as large fish and squid.'
      };
    }
    return {
      id: 'bottom',
      vi: 'Tầng đáy (1 500 – 10 000 m)',
      en: 'Bottom zone (1,500 – 10,000 m)',
      lifeVi: 'Tối hoàn toàn, áp suất cao; chủ yếu động vật đáy thích nghi đặc biệt.',
      lifeEn: 'Complete darkness and high pressure; specialized bottom-dwelling animals.'
    };
  }

  function tasksDone(state) {
    var s = state || {};
    var done = [];
    if (s.foundVietnam) done.push('rainforest');
    if (s.foundDryOrPolar) done.push('extreme');
    if (s.checkedDeepOcean) done.push('marine');
    return done;
  }

  function biomeTrek(host, ctx) {
    var h = KL.ui.h;
    var bi = KL.ui.bi;

    var state = {
      mode: 'land',
      zone: 'tropical',
      moisture: 'wet',
      depth: 120,
      foundVietnam: true,
      foundDryOrPolar: false,
      checkedDeepOcean: false
    };

    var infoEl = h('div', { className: 'kl-readout' });
    var ctrlEl = h('div', { className: 'kl-controls' });
    host.appendChild(infoEl);
    host.appendChild(ctrlEl);

    function recordFlags() {
      if (state.mode === 'land') {
        var b = biomeOf(state.zone, state.moisture);
        if (b.id === 'tropical-rainforest') state.foundVietnam = true;
        if (b.id === 'tundra' || b.id === 'desert') state.foundDryOrPolar = true;
      } else {
        if (state.depth > 200) state.checkedDeepOcean = true;
      }
      tasksDone(state).forEach(function (id) {
        if (ctx && ctx.done) ctx.done(id);
      });
    }

    function render() {
      KL.ui.clear(infoEl);
      KL.ui.clear(ctrlEl);

      var modeRow = h('div', { className: 'kl-row' });
      [
        { id: 'land', vi: 'Khu sinh học trên cạn', en: 'Terrestrial biomes' },
        { id: 'marine', vi: 'Khu sinh học biển theo độ sâu', en: 'Marine depth zones' }
      ].forEach(function (m) {
        var btn = h('button', { type: 'button', className: 'kl-btn' + (state.mode === m.id ? ' is-active' : '') });
        btn.appendChild(bi({ vi: m.vi, en: m.en }));
        btn.addEventListener('click', function () {
          state.mode = m.id;
          recordFlags();
          render();
        });
        modeRow.appendChild(btn);
      });
      ctrlEl.appendChild(modeRow);

      if (state.mode === 'land') {
        var zRow = h('div', { className: 'kl-row' });
        [
          { id: 'polar', vi: 'Vùng cực (lạnh nhất)', en: 'Polar (coldest)' },
          { id: 'subpolar', vi: 'Vùng cận cực', en: 'Subpolar' },
          { id: 'temperate', vi: 'Vùng ôn đới', en: 'Temperate' },
          { id: 'tropical', vi: 'Vùng nhiệt đới (nóng)', en: 'Tropical (warm)' }
        ].forEach(function (z) {
          var btn = h('button', { type: 'button', className: 'kl-btn' + (state.zone === z.id ? ' is-active' : '') });
          btn.appendChild(bi({ vi: z.vi, en: z.en }));
          btn.addEventListener('click', function () {
            state.zone = z.id;
            recordFlags();
            render();
          });
          zRow.appendChild(btn);
        });

        var mRow = h('div', { className: 'kl-row' });
        [
          { id: 'wet', vi: 'Độ ẩm cao (mưa nhiều)', en: 'Wet (high rainfall)' },
          { id: 'medium', vi: 'Độ ẩm trung bình', en: 'Moderate moisture' },
          { id: 'dry', vi: 'Khô hạn (mưa ít)', en: 'Arid (dry)' }
        ].forEach(function (mo) {
          var btn = h('button', { type: 'button', className: 'kl-btn' + (state.moisture === mo.id ? ' is-active' : '') });
          btn.appendChild(bi({ vi: mo.vi, en: mo.en }));
          btn.addEventListener('click', function () {
            state.moisture = mo.id;
            recordFlags();
            render();
          });
          mRow.appendChild(btn);
        });

        ctrlEl.appendChild(zRow);
        ctrlEl.appendChild(mRow);
        var b = biomeOf(state.zone, state.moisture);
        infoEl.appendChild(bi({
          vi: b.vi + ': ' + b.descVi,
          en: b.en + ': ' + b.descEn
        }));
      } else {
        var dRow = h('div', { className: 'kl-row' });
        dRow.appendChild(bi({
          vi: 'Độ sâu đại dương: ' + state.depth + ' m',
          en: 'Ocean depth: ' + state.depth + ' m'
        }));
        var slider = h('input', {
          type: 'range',
          min: '0',
          max: '10000',
          step: '100',
          value: String(state.depth),
          style: 'width:100%;max-width:360px'
        });
        slider.addEventListener('input', function () {
          state.depth = Number(slider.value);
          recordFlags();
          render();
        });
        dRow.appendChild(slider);
        ctrlEl.appendChild(dRow);

        var mz = marineZone(state.depth);
        infoEl.appendChild(bi({
          vi: mz.vi + ': ' + mz.lifeVi,
          en: mz.en + ': ' + mz.lifeEn
        }));
      }
    }

    recordFlags();
    render();
  }

  biomeTrek.model = {
    BIOMES: BIOMES,
    biomeOf: biomeOf,
    marineZone: marineZone,
    tasksDone: tasksDone
  };

  KL.registerWidget('b8-biosphere/biome-trek', biomeTrek);
})(typeof window === 'undefined' ? globalThis : window);
