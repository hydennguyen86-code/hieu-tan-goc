/* [Gemini] s1-community widgets (grade 1, Tự nhiên và Xã hội).
 * "helpers": interactive village/town map with 4 shared places (clinic, market, post office, park),
 * each showing a worker who activates and explains how they help when the child taps the right place.
 * Plus a "Predict" tab asking what happens to the market if nobody cleans up rubbish for a day.
 * Pure model: KL.widgets['s1-community/helpers'].model (s1-community.test.js).
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var PLACES = [
    { id: 'clinic', vi: 'Trạm y tế', en: 'Health clinic',
      helperVi: 'Cô chú y tế khám bệnh và băng vết trầy giúp mọi người.',
      helperEn: 'The clinic worker checks aches and puts on bandages.' },
    { id: 'market', vi: 'Chợ nhỏ', en: 'Local market',
      helperVi: 'Cô chú bán hàng chuẩn bị rau củ, trái cây tươi cho cả khu.',
      helperEn: 'The stall seller prepares fresh greens and fruit for everyone.' },
    { id: 'post', vi: 'Bưu điện', en: 'Post office',
      helperVi: 'Người làm ở bưu điện giúp chuyển thư và quà đi khắp nơi.',
      helperEn: 'Staff at the post office send letters and parcels to homes.' },
    { id: 'park', vi: 'Công viên', en: 'Public park',
      helperVi: 'Cô chú chăm cây giữ công viên xanh mát cho mọi người đi dạo.',
      helperEn: 'The park worker cares for trees so everyone can enjoy walks.' }
  ];

  var NEEDS = [
    { id: 'cough', place: 'clinic',
      vi: 'Con bị ho, người lớn đưa con đi khám.',
      en: 'You have a cough and a grown-up takes you for a check-up.' },
    { id: 'letter', place: 'post',
      vi: 'Bà muốn gửi lá thư cho bác ở xa.',
      en: 'Grandma wants to post a letter to a relative far away.' },
    { id: 'veg', place: 'market',
      vi: 'Cả nhà cần mua bó rau tươi nấu canh.',
      en: 'The family needs fresh greens to cook soup.' },
    { id: 'walk', place: 'park',
      vi: 'Buổi chiều cả nhà ra chỗ nhiều cây xanh đi dạo.',
      en: 'In the afternoon the family walks among shady trees.' },
    { id: 'parcel', place: 'post',
      vi: 'Gửi hộp quà nhỏ tới nhà người thân ở tỉnh khác.',
      en: 'Send a small parcel to family in another town.' },
    { id: 'bandaid', place: 'clinic',
      vi: 'Bạn nhỏ bị trầy đầu gối nhẹ cần băng dán.',
      en: 'A child has a scraped knee and needs a plaster.' }
  ];

  var model = {
    PLACES: PLACES,
    NEEDS: NEEDS,
    /** Pure lookup: returns the unique place id for a need id, or null if unknown. */
    where: function (needId) {
      for (var i = 0; i < NEEDS.length; i++) {
        if (NEEDS[i].id === needId) return NEEDS[i].place;
      }
      return null;
    },
    /** Pure outcome for the Predict tab: without rubbish collection, the market gets messy. */
    predictOutcome: function () { return 'messy'; }
  };

  function worker(x, y, s, shirt, active) {
    var skin = '#fcd9b6', line = '#9a3412', ink = '#1e293b';
    var glow = active ? '<circle cx="0" cy="4" r="34" fill="#fef08a" opacity="0.65"/>' : '';
    var armR = active ? '<line x1="14" y1="6" x2="28" y2="-10" stroke="' + skin + '" stroke-width="6" stroke-linecap="round"/>'
                      : '<line x1="14" y1="6" x2="24" y2="20" stroke="' + skin + '" stroke-width="6" stroke-linecap="round"/>';
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' + glow +
      '<rect x="-10" y="26" width="8" height="16" rx="3" fill="#334155"/><rect x="2" y="26" width="8" height="16" rx="3" fill="#334155"/>' +
      '<rect x="-14" y="0" width="28" height="28" rx="7" fill="' + shirt + '" stroke="#1e293b" stroke-width="2"/>' +
      '<line x1="-14" y1="6" x2="-24" y2="20" stroke="' + skin + '" stroke-width="6" stroke-linecap="round"/>' + armR +
      '<circle cx="0" cy="-14" r="14" fill="' + skin + '" stroke="' + line + '" stroke-width="2.5"/>' +
      '<path d="M-14,-16 Q-10,-32 0,-30 Q10,-32 14,-16 Q7,-23 0,-23 Q-7,-23 -14,-16 Z" fill="#1e293b"/>' +
      '<circle cx="-5" cy="-15" r="2.2" fill="' + ink + '"/><circle cx="5" cy="-15" r="2.2" fill="' + ink + '"/>' +
      '<path d="M-5,-8 Q0,-3 5,-8" stroke="' + line + '" stroke-width="2" fill="none" stroke-linecap="round"/></g>';
  }

  function mapScene(activePlace) {
    var T = KL.svg.t;
    var out = '<rect width="400" height="290" rx="16" fill="#ecfdf5"/>';
    /* Simple cross road */
    out += '<rect x="184" y="8" width="32" height="274" fill="#e2e8f0"/><rect x="8" y="133" width="384" height="28" fill="#e2e8f0"/>';
    /* 1. Clinic (top-left) */
    var cStroke = activePlace === 'clinic' ? '#0284c7' : '#94a3b8';
    out += '<g data-place="clinic"><rect x="14" y="12" width="164" height="116" rx="12" fill="#fff" stroke="' + cStroke + '" stroke-width="3"/>' +
      '<rect x="26" y="24" width="56" height="44" rx="6" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.5"/>' +
      '<rect x="49" y="32" width="10" height="28" fill="#16a34a"/><rect x="40" y="41" width="28" height="10" fill="#16a34a"/>' +
      worker(134, 48, 0.72, '#0ea5e9', activePlace === 'clinic') +
      T(96, 100, 'Trạm y tế', 'Clinic', { size: 22, weight: 800, fill: '#1e293b' }) + '</g>';
    /* 2. Market (top-right) */
    var mStroke = activePlace === 'market' ? '#ea580c' : '#94a3b8';
    out += '<g data-place="market"><rect x="222" y="12" width="164" height="116" rx="12" fill="#fff" stroke="' + mStroke + '" stroke-width="3"/>' +
      '<path d="M232,42 L292,42 L286,24 L238,24 Z" fill="#f97316" stroke="#c2410c" stroke-width="2.5"/>' +
      '<rect x="236" y="42" width="52" height="26" fill="#fef3c7" stroke="#c2410c" stroke-width="2"/>' +
      '<circle cx="248" cy="54" r="6" fill="#22c55e"/><circle cx="262" cy="54" r="6" fill="#ef4444"/><circle cx="276" cy="54" r="6" fill="#facc15"/>' +
      worker(342, 48, 0.72, '#f97316', activePlace === 'market') +
      T(304, 100, 'Chợ nhỏ', 'Market', { size: 22, weight: 800, fill: '#1e293b' }) + '</g>';
    /* 3. Post office (bottom-left) */
    var pStroke = activePlace === 'post' ? '#ca8a04' : '#94a3b8';
    out += '<g data-place="post" transform="translate(0 20)"><rect x="14" y="146" width="164" height="116" rx="12" fill="#fff" stroke="' + pStroke + '" stroke-width="3"/>' +
      '<rect x="26" y="160" width="58" height="38" rx="6" fill="#fef08a" stroke="#ca8a04" stroke-width="2.5"/>' +
      '<path d="M26,162 L55,182 L84,162" fill="none" stroke="#ca8a04" stroke-width="2.5"/>' +
      worker(134, 180, 0.72, '#eab308', activePlace === 'post') +
      T(96, 234, 'Bưu điện', 'Post', { size: 22, weight: 800, fill: '#1e293b' }) + '</g>';
    /* 4. Park (bottom-right) */
    var kStroke = activePlace === 'park' ? '#16a34a' : '#94a3b8';
    out += '<g data-place="park" transform="translate(0 20)"><rect x="222" y="146" width="164" height="116" rx="12" fill="#fff" stroke="' + kStroke + '" stroke-width="3"/>' +
      '<rect x="252" y="182" width="10" height="22" fill="#92400e"/><circle cx="257" cy="172" r="18" fill="#22c55e" stroke="#15803d" stroke-width="2.5"/>' +
      worker(342, 180, 0.72, '#16a34a', activePlace === 'park') +
      T(304, 234, 'Công viên', 'Park', { size: 22, weight: 800, fill: '#1e293b' }) + '</g>';
    return out;
  }

  function predictScene(revealed) {
    var out = '<rect width="400" height="200" rx="16" fill="#fffbeb"/>';
    /* Market awning */
    out += '<path d="M70,66 L330,66 L316,32 L84,32 Z" fill="#f97316" stroke="#c2410c" stroke-width="3"/>';
    out += '<rect x="92" y="66" width="216" height="76" fill="#fff" stroke="#cbd5e1" stroke-width="3"/>';
    out += '<rect x="16" y="142" width="368" height="44" rx="8" fill="#e2e8f0"/>';
    if (!revealed) {
      out += KL.svg.t(200, 114, '?', '?', { size: 46, weight: 800, fill: '#9a3412' });
    } else {
      /* Piles of bags, peels and wavy odour lines */
      out += [[112, 160, 0.8], [150, 166, 0.6], [246, 160, 0.8], [286, 166, 0.6]].map(function (b) {
        return '<path transform="translate(' + b[0] + ' ' + b[1] + ') scale(' + b[2] + ')" d="M-20,-8 Q-20,-30 -9,-30 Q-8,-14 0,-14 Q8,-14 9,-30 Q20,-30 20,-8 L23,24 Q0,30 -23,24 Z" fill="#94a3b8" stroke="#475569" stroke-width="3" stroke-linejoin="round"/>';
      }).join('') +
        '<rect x="184" y="150" width="26" height="18" rx="4" fill="#fbbf24" stroke="#92400e" stroke-width="2"/>' +
        '<path d="M126,134 q-6,-10 0,-20 M200,134 q-6,-10 0,-20 M260,134 q-6,-10 0,-20" stroke="#64748b" stroke-width="3" fill="none" stroke-linecap="round"/>';
    }
    return out;
  }

  function helpersWidget(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, S = KL.svg;
    KL.ui.addStyle('s1-community',
      '.cm{display:flex;flex-direction:column;gap:.7rem}' +
      '.cm-tabs,.cm-grid,.cm-row{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:.6rem}' +
      '.cm .wk-btn{min-height:56px;font-size:1.05rem;font-weight:800}' +
      '.cm .wk-btn[aria-pressed="true"]{background:var(--primary);color:#fff;border-color:var(--primary)}' +
      '.cm .wk-btn[aria-pressed="true"] *{color:#fff !important}' +
      '.cm-need{padding:.75rem 1rem;border-radius:12px;background:#fef3c7;border:2px solid #f59e0b;font-weight:800;font-size:1.05rem}' +
      '.cm svg{width:100%;height:auto;display:block}' +
      '.cm-pane{display:grid;gap:.6rem}' +
      '.cm-pane[hidden]{display:none}'
    );

    var st = { tab: 'map', needIdx: 0, activePlace: null, solved: [], guess: null, revealed: false };
    var wrap = h('div.cm');
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'cm-msg' });

    function showMsg(b, speakNow) {
      KL.ui.clear(msg).appendChild(bi(b));
      if (speakNow && KL.speak) KL.speak.say(b);
    }

    var tabMap = h('button.wk-btn', { type: 'button', 'data-role': 'tab-map', onclick: function () {
      st.tab = 'map';
      render(false);
      var n = NEEDS[st.needIdx];
      showMsg({ vi: n.vi + ' Con chọn nơi cần đến nhé.', en: n.en + ' Choose the place to go.' }, true);
    } }, bi({ vi: 'Bản đồ', en: 'Map' }));

    var tabPred = h('button.wk-btn', { type: 'button', 'data-role': 'tab-predict', onclick: function () {
      st.tab = 'predict';
      render(false);
      showMsg({ vi: 'Nếu một ngày không ai dọn rác ở chợ thì chợ sẽ ra sao?', en: 'If nobody cleans market rubbish for one day, what happens?' }, true);
    } }, bi({ vi: 'Đoán trước', en: 'Predict' }));

    /* ---- Tab 1: Map ---- */
    var mapPane = h('div.cm-pane', { 'data-role': 'pane-map' });
    var needBox = h('div.cm-need', { 'data-role': 'need-box' });
    var mapSvg = S.create(400, 290, { alt: { vi: 'Bản đồ có bốn nơi: trạm y tế, chợ nhỏ, bưu điện, công viên và người đang làm việc.', en: 'A map with four places: clinic, market, post office, park and helpers working.' } });
    mapSvg.setAttribute('data-role', 'map-svg');

    var placeBtns = {};
    var placeBtnList = PLACES.map(function (p) {
      var b = h('button.wk-btn', { type: 'button', 'data-role': 'place-' + p.id, onclick: function () {
        var cur = NEEDS[st.needIdx];
        var right = model.where(cur.id);
        if (p.id === right) {
          st.activePlace = p.id;
          if (st.solved.indexOf(cur.id) < 0) st.solved.push(cur.id);
          render(false);
          showMsg({ vi: 'Đúng rồi! ' + p.helperVi, en: 'Right! ' + p.helperEn }, true);
          if (st.solved.length >= 1) ctx.done('visit-one');
          if (st.solved.length >= 2) ctx.done('visit-two');
        } else {
          st.activePlace = null;
          render(false);
          showMsg({ vi: p.vi + ' chưa hợp với việc này. Con nghe lại việc cần làm nhé.', en: p.en + ' does not match this job. Listen to the need again.' }, true);
        }
      } }, bi({ vi: p.vi, en: p.en }));
      placeBtns[p.id] = b;
      return b;
    });

    var nextNeedBtn = h('button.wk-btn', { type: 'button', 'data-role': 'next-need', onclick: function () {
      st.needIdx = (st.needIdx + 1) % NEEDS.length;
      st.activePlace = null;
      render(false);
      var n = NEEDS[st.needIdx];
      showMsg({ vi: 'Việc mới: ' + n.vi, en: 'New job: ' + n.en }, true);
    } }, bi({ vi: 'Việc tiếp theo', en: 'Next job' }));

    mapPane.appendChild(needBox);
    mapPane.appendChild(mapSvg);
    mapPane.appendChild(h('div.cm-grid', null, placeBtnList));
    mapPane.appendChild(nextNeedBtn);

    /* ---- Tab 2: Predict ---- */
    var predPane = h('div.cm-pane', { 'data-role': 'pane-predict' });
    var predSvg = S.create(400, 200, { alt: { vi: 'Gian chợ nhỏ trước và sau khi không có người dọn rác.', en: 'A local market before and after rubbish is left uncleaned.' } });
    predSvg.setAttribute('data-role', 'pred-svg');

    var guessMessy = h('button.wk-btn', { type: 'button', 'data-role': 'guess-messy', onclick: function () {
      st.guess = 'messy';
      st.revealed = false;
      render(false);
      showMsg({ vi: 'Con đoán chợ sẽ đầy rác, có mùi. Bấm Xem thử nhé.', en: 'You guessed the market gets messy. Press Check to see.' }, true);
    } }, bi({ vi: 'Rác bừa, có mùi', en: 'Messy and smelly' }));

    var guessClean = h('button.wk-btn', { type: 'button', 'data-role': 'guess-clean', onclick: function () {
      st.guess = 'clean';
      st.revealed = false;
      render(false);
      showMsg({ vi: 'Con đoán chợ vẫn sạch như cũ. Bấm Xem thử nhé.', en: 'You guessed it stays clean. Press Check to see.' }, true);
    } }, bi({ vi: 'Vẫn sạch như cũ', en: 'Still clean' }));

    var checkBtn = h('button.wk-btn', { type: 'button', 'data-role': 'pred-check', onclick: function () {
      if (!st.guess) {
        showMsg({ vi: 'Con chọn một ô để đoán trước đã nhé.', en: 'Choose a guess first.' }, true);
        return;
      }
      st.revealed = true;
      render(false);
      if (st.guess === model.predictOutcome()) {
        showMsg({ vi: 'Đúng rồi! Rác chất đống và có mùi. Việc dọn chợ giúp ích cho mọi người.', en: 'Right! Rubbish piles up and smells. Cleaning the market helps everyone.' }, true);
      } else {
        showMsg({ vi: 'Nhìn kìa! Một ngày không ai dọn, rác nằm khắp lối đi ở chợ.', en: 'Look! After a day with no cleaning, rubbish lies all over the path.' }, true);
      }
      ctx.done('predict');
    } }, bi({ vi: 'Xem thử', en: 'Check' }));

    predPane.appendChild(predSvg);
    predPane.appendChild(h('div.cm-row', null, [guessMessy, guessClean]));
    predPane.appendChild(checkBtn);

    function render(initial) {
      mapPane.hidden = st.tab !== 'map';
      predPane.hidden = st.tab !== 'predict';
      tabMap.setAttribute('aria-pressed', st.tab === 'map' ? 'true' : 'false');
      tabPred.setAttribute('aria-pressed', st.tab === 'predict' ? 'true' : 'false');
      var cur = NEEDS[st.needIdx];
      KL.ui.clear(needBox).appendChild(bi({ vi: cur.vi, en: cur.en }));
      mapSvg.innerHTML = mapScene(st.activePlace);
      mapSvg.setAttribute('data-need', cur.id);
      mapSvg.setAttribute('data-active', st.activePlace || '');
      PLACES.forEach(function (p) {
        placeBtns[p.id].setAttribute('aria-pressed', st.activePlace === p.id ? 'true' : 'false');
      });
      predSvg.innerHTML = predictScene(st.revealed);
      predSvg.setAttribute('data-revealed', st.revealed ? '1' : '0');
      guessMessy.setAttribute('aria-pressed', st.guess === 'messy' ? 'true' : 'false');
      guessClean.setAttribute('aria-pressed', st.guess === 'clean' ? 'true' : 'false');
      checkBtn.disabled = !st.guess;
      if (initial) {
        showMsg({ vi: 'Nghe việc cần làm rồi chạm đúng nơi trên bản đồ nhé.', en: 'Read the job and tap the matching place on the map.' }, false);
      }
    }

    wrap.appendChild(h('div.cm-tabs', null, [tabMap, tabPred]));
    wrap.appendChild(mapPane);
    wrap.appendChild(predPane);
    wrap.appendChild(msg);
    host.appendChild(wrap);
    render(true);
    return { destroy: function () {} };
  }

  helpersWidget.model = model;
  KL.registerWidget('s1-community/helpers', helpersWidget);
})(typeof window !== 'undefined' ? window : globalThis);
