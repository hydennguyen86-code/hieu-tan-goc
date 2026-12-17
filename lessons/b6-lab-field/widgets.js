(function (root) {
  'use strict';

  var KL = root.KL;

  function classify(answers) {
    answers = answers || {};
    if (answers.hasVascular === false) {
      return {
        group: 'moss',
        vi: 'Ngành Rêu (ví dụ: rêu tường)',
        en: 'Mosses (e.g., wall moss)',
        reasonVi: 'Không có mạch dẫn, sinh sản bằng bào tử.',
        reasonEn: 'No vascular tissue; reproduces by spores.',
        color: '#15803d',
        bg: '#f0fdf4'
      };
    }
    if (answers.hasVascular === true && answers.hasSeeds === false) {
      return {
        group: 'fern',
        vi: 'Ngành Dương xỉ (ví dụ: dương xỉ, cỏ bợ)',
        en: 'Ferns (e.g., fern, water clover)',
        reasonVi: 'Có mạch dẫn, chưa có hạt, sinh sản bằng bào tử.',
        reasonEn: 'Has vascular tissue; no seeds; reproduces by spores.',
        color: '#0369a1',
        bg: '#f0f9ff'
      };
    }
    if (answers.hasVascular === true && answers.hasSeeds === true && answers.hasFlowerFruit === false) {
      return {
        group: 'gymnosperm',
        vi: 'Ngành Hạt trần (ví dụ: cây thông)',
        en: 'Gymnosperms (e.g., pine tree)',
        reasonVi: 'Có mạch dẫn và hạt, nhưng chưa có hoa quả (hạt lộ trên nón).',
        reasonEn: 'Has vessels and seeds, no flowers/fruit (naked seeds on cones).',
        color: '#b45309',
        bg: '#fffbeb'
      };
    }
    if (answers.hasVascular === true && answers.hasSeeds === true && answers.hasFlowerFruit === true) {
      return {
        group: 'angiosperm',
        vi: 'Ngành Hạt kín (ví dụ: cây bí ngô)',
        en: 'Angiosperms (e.g., pumpkin)',
        reasonVi: 'Có mạch dẫn, có hoa và quả bảo vệ hạt bên trong.',
        reasonEn: 'Has vessels, flowers, and fruit enclosing seeds.',
        color: '#be185d',
        bg: '#fdf2f8'
      };
    }
    return {
      group: 'pending',
      vi: 'Hãy trả lời câu hỏi Có / Không ở bên dưới để phân loại.',
      en: 'Answer the Yes / No questions below to classify.',
      reasonVi: 'Mỗi bước chia đôi đặc điểm giống khoá lưỡng phân SGK.',
      reasonEn: 'Each step splits a trait like a textbook dichotomous key.',
      color: '#334155',
      bg: '#f8fafc'
    };
  }

  function plantKeyWidget(container, ctx) {
    var ui = KL.ui, h = ui.h, bi = ui.bi, svgApi = KL.svg, el = svgApi.el;
    var ans = { hasVascular: null, hasSeeds: null, hasFlowerFruit: null };
    var foundGroups = {};

    var wrap = h('div', { class: 'wk-wrap' });
    var svg = svgApi.create(400, 165, { alt: { vi: 'Kết quả khoá phân loại 4 ngành thực vật', en: 'Dichotomous key result for 4 plant groups' } });
    wrap.appendChild(svg);

    var msg = h('div', { class: 'wk-msg', style: 'margin:8px 0;font-weight:700;' });
    wrap.appendChild(msg);

    var qBox = h('div', { style: 'display:flex;flex-direction:column;gap:8px;margin-top:8px;' });
    wrap.appendChild(qBox);
    container.appendChild(wrap);

    function makeQRow(viText, enText, key, current) {
      var row = h('div', { style: 'display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 10px;border-radius:10px;border:1.5px solid #cbd5e1;background:#fff;' });
      row.appendChild(bi({ vi: viText, en: enText }, 'span'));
      var btns = h('div', { style: 'display:flex;gap:6px;flex-shrink:0;' });
      var yesBtn = h('button', { type: 'button', class: current === true ? 'btn btn-primary' : 'btn btn-ghost' }, [bi({ vi: 'Có', en: 'Yes' }, 'span')]);
      var noBtn = h('button', { type: 'button', class: current === false ? 'btn btn-primary' : 'btn btn-ghost' }, [bi({ vi: 'Không', en: 'No' }, 'span')]);
      yesBtn.addEventListener('click', function () {
        ans[key] = true;
        if (key === 'hasVascular') { ans.hasSeeds = null; ans.hasFlowerFruit = null; }
        if (key === 'hasSeeds') { ans.hasFlowerFruit = null; }
        render();
      });
      noBtn.addEventListener('click', function () {
        ans[key] = false;
        if (key === 'hasVascular') { ans.hasSeeds = null; ans.hasFlowerFruit = null; }
        if (key === 'hasSeeds') { ans.hasFlowerFruit = null; }
        render();
      });
      btns.appendChild(yesBtn);
      btns.appendChild(noBtn);
      row.appendChild(btns);
      return row;
    }

    function render() {
      var res = classify(ans);
      if (res.group !== 'pending') {
        foundGroups[res.group] = true;
        if (ctx && ctx.done) {
          ctx.done('b6lf-t1');
          if (Object.keys(foundGroups).length >= 4) ctx.done('b6lf-t2');
        }
      }

      var countFound = Object.keys(foundGroups).length;
      while (svg.firstChild) svg.removeChild(svg.firstChild);
      svg.appendChild(el('rect', { x: 4, y: 4, width: 392, height: 157, rx: 12, fill: res.bg, stroke: res.color, 'stroke-width': 2 }));
      svg.appendChild(svgApi.biText(200, 38, {
        vi: res.group === 'pending' ? 'Khoá phân loại thực vật' : res.vi,
        en: res.group === 'pending' ? 'Plant classification key' : res.en
      }, { size: 19, weight: 800, fill: res.color }));
      svg.appendChild(svgApi.biText(200, 108, {
        vi: 'Đã mở khoá: ' + countFound + ' / 4 ngành',
        en: 'Unlocked: ' + countFound + ' / 4 groups'
      }, { size: 19, weight: 700, fill: '#334155' }));

      while (msg.firstChild) msg.removeChild(msg.firstChild);
      msg.appendChild(bi({ vi: res.reasonVi, en: res.reasonEn }, 'span'));

      while (qBox.firstChild) qBox.removeChild(qBox.firstChild);
      qBox.appendChild(makeQRow('1. Thân cây có mạch dẫn không?', '1. Does the stem have vascular tissue?', 'hasVascular', ans.hasVascular));
      if (ans.hasVascular === true) {
        qBox.appendChild(makeQRow('2. Cây có tạo hạt không?', '2. Does the plant produce seeds?', 'hasSeeds', ans.hasSeeds));
      }
      if (ans.hasVascular === true && ans.hasSeeds === true) {
        qBox.appendChild(makeQRow('3. Cây có hoa và hạt nằm trong quả không?', '3. Does it have flowers and fruit enclosing seeds?', 'hasFlowerFruit', ans.hasFlowerFruit));
      }

      var resetBtn = h('button', { type: 'button', class: 'btn btn-ghost', style: 'align-self:flex-start;' }, [
        bi({ vi: 'Thử mẫu khác', en: 'Try another sample' }, 'span')
      ]);
      resetBtn.addEventListener('click', function () {
        ans = { hasVascular: null, hasSeeds: null, hasFlowerFruit: null };
        render();
      });
      qBox.appendChild(resetBtn);
    }

    render();
  }

  plantKeyWidget.model = {
    classify: classify
  };

  KL.registerWidget('b6-lab-field/plant-key', plantKeyWidget);
})(typeof window === 'undefined' ? globalThis : window);
