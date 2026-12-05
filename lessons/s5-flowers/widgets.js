(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg;

  function translate(x, y, scale, svg) {
    return '<g transform="translate(' + x + ',' + y + ') scale(' + scale + ')">' + svg + '</g>';
  }

  function flower(x, y, scale, opts) {
    opts = opts || {};
    var markup = '<path d="M0 36 V81 M0 67 Q13 45 33 51 Q24 69 0 71" fill="#65a30d" stroke="#3f6212" stroke-width="5"/>' +
      '<g fill="#f9a8d4" stroke="#be185d" stroke-width="2">' +
      '<ellipse cx="-31" cy="2" rx="33" ry="17" transform="rotate(24 -31 2)"/><ellipse cx="31" cy="2" rx="33" ry="17" transform="rotate(-24 31 2)"/>' +
      '<ellipse cx="0" cy="-6" rx="29" ry="43"/></g>';
    if (opts.kind !== 'female') {
      markup += '<path d="M-24 -13 Q-17 6 -10 23 M24 -13 Q17 6 10 23" fill="none" stroke="#a16207" stroke-width="3"/>' +
        '<ellipse data-part="anther" cx="-25" cy="-15" rx="9" ry="5" fill="#fbbf24" stroke="#a16207" stroke-width="2"/>' +
        '<ellipse data-part="anther" cx="25" cy="-15" rx="9" ry="5" fill="#fbbf24" stroke="#a16207" stroke-width="2"/>';
    }
    if (opts.kind !== 'male') {
      markup += '<path d="M0 -30 V22" stroke="#3f6212" stroke-width="7"/>' +
        '<ellipse data-part="stigma" cy="-32" rx="11" ry="5" fill="#65a30d" stroke="#3f6212" stroke-width="2"/>' +
        '<ellipse data-part="ovary" cy="26" rx="17" ry="16" fill="#d9f99d" stroke="#3f6212" stroke-width="2"/>' +
        [-8, 0, 8].map(function (cx) {
          return '<circle data-part="ovule" cx="' + cx + '" cy="26" r="3" fill="#15803d"/>';
        }).join('');
    }
    if (opts.stage === 'stigma' || opts.stage === 'fertilised') {
      markup += '<circle data-part="pollen" cx="-3" cy="-38" r="4" fill="#f59e0b" stroke="#92400e" stroke-width="1.5"/>';
    }
    if (opts.stage === 'fertilised') {
      markup += '<path data-part="tube" d="M-3 -34 Q3 -26 1 -15 T0 26" fill="none" stroke="#ea580c" stroke-width="2.5"/>';
    }
    return translate(x, y, scale, markup);
  }

  function bee(x, y, scale, loaded) {
    return translate(x, y, scale,
      '<ellipse cx="-7" cy="-15" rx="17" ry="10" transform="rotate(26 -7 -15)" fill="#e0f2fe" stroke="#0369a1" stroke-width="2"/>' +
      '<ellipse rx="31" ry="17" fill="#facc15" stroke="#854d0e" stroke-width="2"/>' +
      '<path d="M-10 -14 L-3 15 M4 -16 L12 14" stroke="#854d0e" stroke-width="5"/>' +
      '<circle cx="22" cy="-4" r="2.8" fill="#1e293b"/>' +
      (loaded ? '<circle data-part="pollen" cx="-13" cy="13" r="5" fill="#ea580c" stroke="#92400e" stroke-width="1.5"/>' : ''));
  }

  function fruit(x, y, scale) {
    return translate(x, y, scale,
      '<path d="M0 -35 Q-2 -55 22 -58" fill="none" stroke="#3f6212" stroke-width="5"/>' +
      '<path data-part="fruit" d="M0 -37 Q49 -49 55 0 Q54 42 0 48 Q-52 42 -55 0 Q-52 -48 0 -37Z" fill="#fde68a" stroke="#ea580c" stroke-width="4"/>' +
      [-24, 0, 24].map(function (cx) {
        return '<ellipse data-part="seed" cx="' + cx + '" cy="9" rx="6" ry="10" fill="#92400e"/>';
      }).join(''));
  }

  var steps = { flower: 'bee', bee: 'stigma', stigma: 'fertilised', fertilised: 'fruit' };
  var actions = { flower: 'stamen', bee: 'stigma', stigma: 'fertilise', fertilised: 'grow' };

  function advance(stage, action) {
    return actions[stage] === action && steps[stage] ? steps[stage] : stage;
  }

  function pollenLab(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi;
    var stage = 'flower', panel = h('div');
    var note = h('div.wk-msg', { 'aria-live': 'polite' });
    var controls = h('div.wk-controls');
    var lab = h('div.s5-pollen');
    KL.ui.addStyle('s5-flowers', '.s5-pollen .wk-btn{min-height:48px}.s5-pollen .wk-controls{display:flex;flex-wrap:wrap;gap:.5rem;margin:.5rem 0}.s5-pollen svg{display:block;width:100%;max-width:400px;margin:auto}');
    host.appendChild(lab);
    lab.append(panel, controls, note);

    var stageText = {
      flower: { vi: 'Ong đến lấy mật. Con chọn chỗ ong chạm để dính hạt phấn.', en: 'The bee comes for nectar. Choose where it can pick up pollen.' },
      bee: { vi: 'Ong đang mang hạt phấn. Con đưa hạt phấn đến hoa cùng loài.', en: 'The bee is carrying pollen. Deliver it to a flower of the same species.' },
      stigma: { vi: 'Hạt phấn đã tới đầu nhuỵ. Hoa vừa được thụ phấn.', en: 'The pollen has reached the stigma. The flower has been pollinated.' },
      fertilised: { vi: 'Ống phấn đưa tế bào đực tới noãn. Tế bào đực kết hợp với tế bào trứng.', en: 'A pollen tube takes a male cell to the ovule. The male cell joins the egg cell.' },
      fruit: { vi: 'Bầu nhuỵ lớn thành quả. Noãn đã thụ tinh phát triển thành hạt.', en: 'The ovary grows into fruit. Fertilised ovules grow into seeds.' }
    };

    function addButton(label, action) {
      controls.appendChild(h('button.wk-btn', { type: 'button', onclick: function () {
        if (action === 'reset') {
          stage = 'flower';
        } else {
          var next = advance(stage, action);
          if (next === stage) {
            message(stage === 'flower' ? { vi: 'Cánh hoa không có bao phấn. Con thử chọn nhị hoa.', en: 'Petals have no anthers. Try the stamen.' } :
              { vi: 'Hạt phấn cần tới đầu nhuỵ. Con thử chỗ khác.', en: 'Pollen needs to reach the stigma. Try another place.' });
            return;
          }
          stage = next;
          ctx.done(stage);
        }
        render();
        controls.firstElementChild.focus();
      } }, bi(label)));
    }

    function message(text) {
      KL.ui.clear(note);
      note.appendChild(bi(text));
    }

    function render() {
      var drawing;
      if (stage === 'flower') {
        drawing = flower(210, 100, 1) + bee(100, 67, .8, false);
      } else if (stage === 'bee') {
        drawing = flower(282, 100, .9) + bee(106, 74, .9, true) + S.arrow(144, 79, 208, 79, '#64748b');
      } else if (stage === 'fruit') {
        drawing = fruit(200, 117, 1.48);
      } else {
        drawing = flower(200, 103, 1.35, { stage: stage });
      }
      panel.innerHTML = S.card(drawing);
      panel.firstElementChild.setAttribute('aria-hidden', 'true');
      KL.ui.clear(controls);
      if (stage === 'flower') {
        addButton({ vi: 'Cánh hoa', en: 'Petal' }, 'petal');
        addButton({ vi: 'Nhị hoa', en: 'Stamen' }, 'stamen');
      } else if (stage === 'bee') {
        addButton({ vi: 'Cánh hoa', en: 'Petal' }, 'petal');
        addButton({ vi: 'Đầu nhuỵ', en: 'Stigma' }, 'stigma');
      } else if (stage === 'stigma') {
        addButton({ vi: 'Xem thụ tinh', en: 'See fertilisation' }, 'fertilise');
      } else if (stage === 'fertilised') {
        addButton({ vi: 'Xem quả và hạt', en: 'See fruit and seeds' }, 'grow');
      } else {
        addButton({ vi: 'Làm lại', en: 'Start again' }, 'reset');
      }
      message(stageText[stage]);
    }

    render();
  }

  pollenLab.model = { advance: advance, draw: { flower: flower, bee: bee, fruit: fruit } };
  KL.registerWidget('s5-flowers/pollen-lab', pollenLab);
})(typeof window !== 'undefined' ? window : globalThis);
