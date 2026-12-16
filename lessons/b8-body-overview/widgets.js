(function (root) {
  'use strict';
  var KL = root.KL;

  var SYSTEMS = [
    { id: 'movement', vi: 'Hệ vận động', en: 'Musculoskeletal system', roleVi: 'Định hình cơ thể, bảo vệ nội quan và cử động', roleEn: 'Shapes body, protects organs, and enables movement' },
    { id: 'circulation', vi: 'Hệ tuần hoàn', en: 'Circulatory system', roleVi: 'Vận chuyển chất dinh dưỡng, O2, hormone và chất thải', roleEn: 'Transports nutrients, O2, hormones, and wastes' },
    { id: 'respiration', vi: 'Hệ hô hấp', en: 'Respiratory system', roleVi: 'Lấy O2 từ không khí và thải CO2 ra ngoài', roleEn: 'Takes in O2 from air and releases CO2' },
    { id: 'digestion', vi: 'Hệ tiêu hoá', en: 'Digestive system', roleVi: 'Biến đổi thức ăn thành chất dinh dưỡng và thải bã', roleEn: 'Breaks food into absorbable nutrients and removes waste' },
    { id: 'excretion', vi: 'Hệ bài tiết', en: 'Excretory system', roleVi: 'Lọc chất thải có hại từ máu và thải ra ngoài', roleEn: 'Filters harmful wastes from blood and excretes them' },
    { id: 'nervous', vi: 'Hệ thần kinh', en: 'Nervous system', roleVi: 'Thu nhận kích thích, điều khiển và điều hoà cơ thể', roleEn: 'Receives stimuli and directs body responses' },
    { id: 'endocrine', vi: 'Hệ nội tiết', en: 'Endocrine system', roleVi: 'Điều hoà hoạt động các cơ quan qua hormone', roleEn: 'Regulates organ activity through hormones' },
    { id: 'reproductive', vi: 'Hệ sinh dục', en: 'Reproductive system', roleVi: 'Thực hiện chức năng sinh sản, duy trì nòi giống', roleEn: 'Enables reproduction to continue the species' }
  ];

  var ORGANS = [
    { id: 'brain', vi: 'Não bộ', en: 'Brain', system: 'nervous', cavity: 'head', cx: 110, cy: 32 },
    { id: 'lungs', vi: 'Hai lá phổi', en: 'Lungs', system: 'respiration', cavity: 'thoracic', cx: 92, cy: 102 },
    { id: 'heart', vi: 'Tim', en: 'Heart', system: 'circulation', cavity: 'thoracic', cx: 120, cy: 108 },
    { id: 'stomach', vi: 'Dạ dày', en: 'Stomach', system: 'digestion', cavity: 'abdominal', cx: 122, cy: 152 },
    { id: 'pancreas', vi: 'Tuyến tuỵ', en: 'Pancreas', system: 'endocrine', cavity: 'abdominal', cx: 104, cy: 164 },
    { id: 'kidneys', vi: 'Thận', en: 'Kidneys', system: 'excretion', cavity: 'abdominal', cx: 88, cy: 174 },
    { id: 'femur', vi: 'Xương và cơ đùi', en: 'Thigh bone & muscle', system: 'movement', cavity: 'limb', cx: 95, cy: 235 },
    { id: 'gonads', vi: 'Cơ quan sinh dục', en: 'Reproductive organs', system: 'reproductive', cavity: 'abdominal', cx: 110, cy: 196 }
  ];

  var CAVITY_LABELS = {
    head: { vi: 'Phần đầu (hộp sọ)', en: 'Head (cranium)' },
    thoracic: { vi: 'Khoang ngực (trên cơ hoành)', en: 'Thoracic cavity (above diaphragm)' },
    abdominal: { vi: 'Khoang bụng (dưới cơ hoành)', en: 'Abdominal cavity (below diaphragm)' },
    limb: { vi: 'Phần chi (tay, chân)', en: 'Limbs (arms and legs)' }
  };

  function systemOf(organId) {
    var o = ORGANS.find(function (x) { return x.id === organId; });
    return o ? o.system : null;
  }

  function cavityOf(organId) {
    var o = ORGANS.find(function (x) { return x.id === organId; });
    return o ? o.cavity : null;
  }

  function diaphragmSeparates() {
    return { above: 'thoracic', below: 'abdominal' };
  }

  function tasksDone(state) {
    var matched = (state && state.matched) || {};
    var keys = Object.keys(matched);
    var done = [];
    if (keys.some(function (id) { return cavityOf(id) === 'thoracic'; })) done.push('thoracic');
    if (keys.some(function (id) { return cavityOf(id) === 'abdominal'; })) done.push('abdominal');
    if (keys.length >= 4) done.push('four');
    return done;
  }

  function organMatch(host, ctx) {
    var h = KL.ui.h;
    var bi = KL.ui.bi;

    var state = {
      selected: 'heart',
      matched: {},
      feedback: null
    };

    var stageEl = h('div', { className: 'kl-stage' });
    var infoEl = h('div', { className: 'kl-readout' });
    var ctrlEl = h('div', { className: 'kl-controls' });
    host.appendChild(stageEl);
    host.appendChild(infoEl);
    host.appendChild(ctrlEl);

    function drawBody() {
      var sel = ORGANS.find(function (x) { return x.id === state.selected; }) || ORGANS[0];
      var dots = ORGANS.map(function (o) {
        var isSel = o.id === sel.id;
        var isDone = Boolean(state.matched[o.id]);
        var fill = isDone ? '#15803d' : (isSel ? '#c2410c' : '#2563eb');
        var r = isSel ? 8 : 6;
        return '<circle cx="' + o.cx + '" cy="' + o.cy + '" r="' + r + '" fill="' + fill + '" stroke="#ffffff" stroke-width="2" />';
      }).join('');

      stageEl.innerHTML = '<svg viewBox="0 0 220 275" width="100%" style="max-width:220px;background:#f8fafc;border:1px solid #cbd5e1;border-radius:10px">' +
        '<circle cx="110" cy="34" r="20" fill="#ffedd5" stroke="#9a3412" stroke-width="1.5" />' +
        '<rect x="102" y="53" width="16" height="14" rx="4" fill="#ffedd5" stroke="#9a3412" stroke-width="1.2" />' +
        '<rect x="68" y="67" width="84" height="138" rx="22" fill="#f1f5f9" stroke="#475569" stroke-width="1.5" />' +
        '<rect x="74" y="74" width="72" height="54" rx="12" fill="#dbeafe" stroke="#3b82f6" stroke-width="1" />' +
        '<path d="M74 132 Q110 122 146 132" fill="none" stroke="#b91c1c" stroke-width="3" />' +
        '<rect x="74" y="136" width="72" height="62" rx="12" fill="#fef3c7" stroke="#d97706" stroke-width="1" />' +
        '<rect x="46" y="72" width="18" height="96" rx="9" fill="#ffedd5" stroke="#9a3412" stroke-width="1.2" />' +
        '<rect x="156" y="72" width="18" height="96" rx="9" fill="#ffedd5" stroke="#9a3412" stroke-width="1.2" />' +
        '<rect x="78" y="205" width="24" height="60" rx="10" fill="#ffedd5" stroke="#9a3412" stroke-width="1.2" />' +
        '<rect x="118" y="205" width="24" height="60" rx="10" fill="#ffedd5" stroke="#9a3412" stroke-width="1.2" />' +
        dots + '</svg>';
    }

    function render() {
      drawBody();
      KL.ui.clear(infoEl);
      KL.ui.clear(ctrlEl);

      var sel = ORGANS.find(function (x) { return x.id === state.selected; }) || ORGANS[0];
      var cav = CAVITY_LABELS[sel.cavity];

      if (state.feedback) {
        infoEl.appendChild(bi({ vi: state.feedback.vi, en: state.feedback.en }));
      } else {
        var n = Object.keys(state.matched).length;
        infoEl.appendChild(bi({
          vi: 'Đang chọn: ' + sel.vi + ' (' + cav.vi + '). Đã ghép đúng ' + n + '/8 cơ quan.',
          en: 'Selected: ' + sel.en + ' (' + cav.en + '). Matched ' + n + '/8 organs.'
        }));
      }

      var row1 = h('div', { className: 'kl-row' });
      row1.appendChild(bi({ vi: 'Cơ quan:', en: 'Organ:' }));
      ORGANS.forEach(function (o) {
        var done = Boolean(state.matched[o.id]);
        var btn = h('button', { type: 'button', className: 'kl-btn' + (o.id === sel.id ? ' is-active' : '') });
        btn.appendChild(bi({ vi: (done ? '✓ ' : '') + o.vi, en: (done ? '✓ ' : '') + o.en }));
        btn.addEventListener('click', function () {
          state.selected = o.id;
          state.feedback = null;
          render();
        });
        row1.appendChild(btn);
      });
      ctrlEl.appendChild(row1);

      var row2 = h('div', { className: 'kl-row' });
      row2.appendChild(bi({ vi: 'Hệ cơ quan:', en: 'Organ system:' }));
      SYSTEMS.forEach(function (s) {
        var btn = h('button', { type: 'button', className: 'kl-btn' });
        btn.appendChild(bi({ vi: s.vi, en: s.en }));
        btn.addEventListener('click', function () {
          if (sel.system === s.id) {
            state.matched[sel.id] = s.id;
            state.feedback = {
              vi: 'Đúng! ' + sel.vi + ' thuộc ' + s.vi + ': ' + s.roleVi + '.',
              en: 'Correct! ' + sel.en + ' belongs to the ' + s.en + ': ' + s.roleEn + '.'
            };
          } else {
            state.feedback = {
              vi: 'Chưa đúng. ' + s.vi + ' có vai trò: ' + s.roleVi + '. Thử chọn lại cho ' + sel.vi + '.',
              en: 'Not quite. The ' + s.en + ' ' + s.roleEn.toLowerCase() + '. Try again for ' + sel.en + '.'
            };
          }
          tasksDone(state).forEach(function (id) {
            if (ctx && ctx.done) ctx.done(id);
          });
          render();
        });
        row2.appendChild(btn);
      });
      ctrlEl.appendChild(row2);
    }

    render();
  }

  organMatch.model = {
    SYSTEMS: SYSTEMS,
    ORGANS: ORGANS,
    systemOf: systemOf,
    cavityOf: cavityOf,
    diaphragmSeparates: diaphragmSeparates,
    tasksDone: tasksDone
  };

  KL.registerWidget('b8-body-overview/organ-match', organMatch);
})(typeof window === 'undefined' ? globalThis : window);
