/* Widget for s3-landmarks: Heritage vs Nature Sorter ("Di tích hay thiên nhiên") */
(function () {
  var PLACES = [
    {
      id: 'van-mieu',
      kind: 'heritage',
      vi: 'Văn Miếu – Quốc Tử Giám',
      en: 'Temple of Literature',
      hint: {
        vi: 'Công trình cổ xây dựng từ xưa để thờ các bậc hiền tài và dạy học.',
        en: 'Historic site built centuries ago to honour scholars and learning.'
      }
    },
    {
      id: 'co-do-hue',
      kind: 'heritage',
      vi: 'Cố đô Huế',
      en: 'Hue Imperial City',
      hint: {
        vi: 'Quần thể cung điện, thành quách cổ do con người xây dựng.',
        en: 'Historic palace and citadel complex built by people long ago.'
      }
    },
    {
      id: 'ben-nha-rong',
      kind: 'heritage',
      vi: 'Bến Nhà Rồng',
      en: 'Nha Rong Wharf',
      hint: {
        vi: 'Di tích lịch sử gắn với hành trình ra đi tìm đường cứu nước.',
        en: 'Historic landmark linked to modern Vietnamese history.'
      }
    },
    {
      id: 'pho-co-hoi-an',
      kind: 'heritage',
      vi: 'Phố cổ Hội An',
      en: 'Hoi An Ancient Town',
      hint: {
        vi: 'Khu phố cổ với nhà mái ngói và Chùa Cầu mang giá trị văn hoá.',
        en: 'Old trading town with tiled roofs and historic bridge.'
      }
    },
    {
      id: 'vinh-ha-long',
      kind: 'nature',
      vi: 'Vịnh Hạ Long',
      en: 'Ha Long Bay',
      hint: {
        vi: 'Hàng nghìn đảo đá vôi trên mặt biển xanh do thiên nhiên tạo nên.',
        en: 'Thousands of limestone islands in emerald sea shaped by nature.'
      }
    },
    {
      id: 'phong-nha',
      kind: 'nature',
      vi: 'Động Phong Nha',
      en: 'Phong Nha Cave',
      hint: {
        vi: 'Hang động đá vôi và sông ngầm hình thành tự nhiên qua hàng triệu năm.',
        en: 'Limestone cave and underground river carved naturally over ages.'
      }
    },
    {
      id: 'fansipan',
      kind: 'nature',
      vi: 'Đỉnh Phan-xi-păng',
      en: 'Mount Fansipan',
      hint: {
        vi: 'Đỉnh núi cao hùng vĩ trên dãy Hoàng Liên Sơn.',
        en: 'Towering natural mountain peak in the Hoang Lien Son range.'
      }
    },
    {
      id: 'thac-ban-gioc',
      kind: 'nature',
      vi: 'Thác Bản Giốc',
      en: 'Ban Gioc Waterfall',
      hint: {
        vi: 'Thác nước tự nhiên đổ tầng xuống giữa núi rừng xanh.',
        en: 'Natural multi-tiered waterfall cascading through green hills.'
      }
    }
  ];

  var ACTIONS = [
    {
      id: 'act-bin',
      good: true,
      vi: 'Bỏ rác vào đúng thùng quy định',
      en: 'Put rubbish in the designated bin'
    },
    {
      id: 'act-quiet',
      good: true,
      vi: 'Đi nhẹ, nói khẽ ở nơi tôn nghiêm',
      en: 'Walk gently and speak softly at historic sites'
    },
    {
      id: 'act-carve',
      good: false,
      vi: 'Khắc tên lên tường cổ để làm kỉ niệm',
      en: 'Carve your name on an ancient wall'
    },
    {
      id: 'act-pick',
      good: false,
      vi: 'Bẻ hoa, nhặt đá cảnh mang về nhà',
      en: 'Pick flowers or take rocks home'
    }
  ];

  var TASKS = [
    {
      id: 't-heritage',
      vi: 'Xếp đúng 4 di tích lịch sử – văn hoá',
      en: 'Sort all 4 historical and cultural sites correctly'
    },
    {
      id: 't-nature',
      vi: 'Xếp đúng 4 cảnh quan thiên nhiên',
      en: 'Sort all 4 natural landscapes correctly'
    },
    {
      id: 't-behave',
      vi: 'Chọn đúng 2 việc nên làm khi đi tham quan',
      en: 'Pick exactly the 2 respectful visitor actions'
    }
  ];

  function places() {
    return PLACES.map(function (p) {
      return {
        id: p.id,
        kind: p.kind,
        vi: p.vi,
        en: p.en,
        hint: { vi: p.hint.vi, en: p.hint.en }
      };
    });
  }

  function kindOf(id) {
    for (var i = 0; i < PLACES.length; i++) {
      if (PLACES[i].id === id) return PLACES[i].kind;
    }
    return null;
  }

  function actions() {
    return ACTIONS.map(function (a) {
      return { id: a.id, good: a.good, vi: a.vi, en: a.en };
    });
  }

  function goodActions() {
    return ACTIONS.filter(function (a) { return a.good; }).map(function (a) { return a.id; });
  }

  function check(placement, pickedActions) {
    var map = placement || {};
    var picked = Array.isArray(pickedActions) ? pickedActions : [];
    var heritageCorrect = 0;
    var natureCorrect = 0;
    var wrongPlaces = [];
    for (var i = 0; i < PLACES.length; i++) {
      var p = PLACES[i];
      var choice = map[p.id];
      if (choice === 'heritage' || choice === 'nature') {
        if (choice === p.kind) {
          if (p.kind === 'heritage') heritageCorrect++;
          else natureCorrect++;
        } else {
          wrongPlaces.push(p.id);
        }
      }
    }
    var goodIds = goodActions();
    var actionsOk =
      picked.length === goodIds.length &&
      goodIds.every(function (id) { return picked.indexOf(id) !== -1; });

    return {
      totalPlaces: PLACES.length,
      heritageCorrect: heritageCorrect,
      natureCorrect: natureCorrect,
      correctPlaces: heritageCorrect + natureCorrect,
      wrongPlaces: wrongPlaces,
      actionsOk: actionsOk
    };
  }

  function tasksDone(placement, pickedActions) {
    var r = check(placement, pickedActions);
    var done = [];
    if (r.heritageCorrect === 4) done.push('t-heritage');
    if (r.natureCorrect === 4) done.push('t-nature');
    if (r.actionsOk) done.push('t-behave');
    return done;
  }

  var model = {
    TASKS: TASKS,
    places: places,
    kindOf: kindOf,
    actions: actions,
    goodActions: goodActions,
    check: check,
    tasksDone: tasksDone
  };

  function render(root, ctx) {
    if (window.KL && KL.ui && KL.ui.addStyle) KL.ui.addStyle('s3-landmarks', 'html[data-lang="both"] .s3lm-w .en{display:block;font-size:.85em;font-weight:500;opacity:.85}');
    var placement = {};
    var picked = [];
    var lastPlace = null;

    root.innerHTML =
      '<div class="kl-w s3lm-w" style="display:flex;flex-direction:column;gap:12px;">' +
      '  <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">' +
      '    <div class="s3lm-score" style="font-weight:700;font-size:18px;"></div>' +
      '    <button type="button" class="kl-btn s3lm-reset" style="min-height:44px;padding:8px 14px;font-size:16px;border-radius:8px;border:1px solid #cbd5e1;background:#fff;cursor:pointer;">' +
      '      <span class="vi">Làm lại</span><span class="en">Reset</span>' +
      '    </button>' +
      '  </div>' +
      '  <div class="s3lm-grid" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:10px;"></div>' +
      '  <div class="s3lm-note" style="min-height:40px;padding:10px 12px;border-radius:10px;background:#f8fafc;border:1px solid #e2e8f0;font-size:17px;"></div>' +
      '  <div style="padding:10px 12px;border-radius:12px;background:#fefce8;border:1px solid #fde047;">' +
      '    <div style="font-weight:700;font-size:17px;margin-bottom:8px;color:#854d0e;">' +
      '      <span class="vi">Khi đi tham quan, chọn 2 việc NÊN làm:</span>' +
      '      <span class="en">When visiting, pick the 2 HELPFUL actions:</span>' +
      '    </div>' +
      '    <div class="s3lm-acts" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:8px;"></div>' +
      '  </div>' +
      '</div>';

    var scoreEl = root.querySelector('.s3lm-score');
    var gridEl = root.querySelector('.s3lm-grid');
    var noteEl = root.querySelector('.s3lm-note');
    var actsEl = root.querySelector('.s3lm-acts');
    var resetBtn = root.querySelector('.s3lm-reset');

    function paint() {
      var res = check(placement, picked);
      scoreEl.innerHTML =
        '<span class="vi">Địa điểm đúng: ' + res.correctPlaces + ' / ' + res.totalPlaces + '</span>' +
        '<span class="en">Sites sorted: ' + res.correctPlaces + ' / ' + res.totalPlaces + '</span>';

      gridEl.innerHTML = '';
      PLACES.forEach(function (p) {
        var cur = placement[p.id];
        var ok = cur && cur === p.kind;
        var border = !cur ? '#cbd5e1' : (ok ? '#16a34a' : '#dc2626');
        var bg = !cur ? '#fff' : (ok ? '#f0fdf4' : '#fef2f2');

        var card = document.createElement('div');
        card.style.cssText =
          'border:2px solid ' + border + ';background:' + bg +
          ';border-radius:12px;padding:10px;display:flex;flex-direction:column;gap:8px;';

        var title = document.createElement('div');
        title.style.cssText = 'font-weight:700;font-size:17px;color:#0f172a;';
        title.innerHTML = '<span class="vi">' + p.vi + '</span><span class="en">' + p.en + '</span>';

        var btns = document.createElement('div');
        btns.style.cssText = 'display:flex;gap:6px;';

        var bH = document.createElement('button');
        bH.type = 'button';
        bH.style.cssText =
          'flex:1;min-height:48px;padding:8px 8px;border-radius:10px;cursor:pointer;font-size:16px;font-weight:700;' +
          (cur === 'heritage'
            ? 'background:#b45309;color:#fff;border:1px solid #92400e;'
            : 'background:#fffbeb;color:#92400e;border:1px solid #fcd34d;');
        bH.innerHTML = '<span class="vi">Di tích</span><span class="en">Heritage</span>';
        bH.setAttribute('data-role', 'heritage-' + p.id);
        bH.addEventListener('click', function () {
          placement[p.id] = 'heritage';
          lastPlace = p;
          paint();
        });

        var bN = document.createElement('button');
        bN.type = 'button';
        bN.style.cssText =
          'flex:1;min-height:48px;padding:8px 8px;border-radius:10px;cursor:pointer;font-size:16px;font-weight:700;' +
          (cur === 'nature'
            ? 'background:#0284c7;color:#fff;border:1px solid #0369a1;'
            : 'background:#f0f9ff;color:#0369a1;border:1px solid #7dd3fc;');
        bN.innerHTML = '<span class="vi">Thiên nhiên</span><span class="en">Nature</span>';
        bN.setAttribute('data-role', 'nature-' + p.id);
        bN.addEventListener('click', function () {
          placement[p.id] = 'nature';
          lastPlace = p;
          paint();
        });

        btns.appendChild(bH);
        btns.appendChild(bN);
        card.appendChild(title);
        card.appendChild(btns);
        gridEl.appendChild(card);
      });

      if (lastPlace) {
        var okLast = placement[lastPlace.id] === lastPlace.kind;
        noteEl.innerHTML =
          '<span class="vi"><strong>' + (okLast ? 'Chính xác! ' : 'Xem lại nhé: ') + '</strong>' + lastPlace.hint.vi + '</span>' +
          '<span class="en"><strong>' + (okLast ? 'Correct! ' : 'Look closely: ') + '</strong>' + lastPlace.hint.en + '</span>';
      } else {
        noteEl.innerHTML =
          '<span class="vi">Phân loại mỗi địa điểm thành "Di tích" (do người xưa tạo dựng) hoặc "Thiên nhiên".</span>' +
          '<span class="en">Sort each place into "Heritage" (built by people) or "Nature".</span>';
      }

      actsEl.innerHTML = '';
      ACTIONS.forEach(function (a) {
        var selected = picked.indexOf(a.id) !== -1;
        var btn = document.createElement('button');
        btn.type = 'button';
        var st = selected
          ? (a.good ? 'background:#16a34a;color:#fff;border:2px solid #15803d;' : 'background:#dc2626;color:#fff;border:2px solid #b91c1c;')
          : 'background:#fff;color:#0f172a;border:1px solid #cbd5e1;';
        btn.style.cssText = 'min-height:48px;padding:10px 12px;border-radius:10px;text-align:left;cursor:pointer;font-size:16px;font-weight:600;' + st;
        btn.innerHTML = '<span class="vi">' + a.vi + '</span><span class="en">' + a.en + '</span>';
        btn.setAttribute('data-role', a.id);
        btn.addEventListener('click', function () {
          var idx = picked.indexOf(a.id);
          if (idx === -1) picked.push(a.id);
          else picked.splice(idx, 1);
          paint();
        });
        actsEl.appendChild(btn);
      });

      if (ctx && typeof ctx.done === 'function') {
        tasksDone(placement, picked).forEach(function (tid) {
          ctx.done(tid);
        });
      }
    }

    resetBtn.addEventListener('click', function () {
      placement = {};
      picked = [];
      lastPlace = null;
      paint();
    });

    paint();
  }

  render.model = model;
  KL.registerWidget('s3-landmarks/site-sort', render);
})();
