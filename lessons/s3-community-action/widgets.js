/* Widget for s3-community-action: Good Deeds Sorter ("Chọn việc tốt") */
(function () {
  var CARDS = [
    {
      id: 'plant-tree',
      good: true,
      group: 'env',
      vi: 'Trồng cây xanh ở sân trường',
      en: 'Plant trees at school',
      reason: {
        vi: 'Trồng cây giúp sân trường mát và không khí trong lành.',
        en: 'Planting trees adds shade and cleaner air.'
      }
    },
    {
      id: 'sort-trash',
      good: true,
      group: 'env',
      vi: 'Bỏ rác đúng thùng phân loại',
      en: 'Put rubbish in the right bin',
      reason: {
        vi: 'Phân loại rác giúp khu phố sạch và dễ tái chế.',
        en: 'Sorting rubbish keeps streets clean and aids recycling.'
      }
    },
    {
      id: 'donate-books',
      good: true,
      group: 'share',
      vi: 'Tặng sách cũ cho bạn vùng xa',
      en: 'Donate old books to kids',
      reason: {
        vi: 'Sách cũ còn sạch giúp bạn nhỏ khác có thêm bài đọc.',
        en: 'Clean used books help other children read more.'
      }
    },
    {
      id: 'visit-elders',
      good: true,
      group: 'share',
      vi: 'Thăm hỏi cụ già cùng thầy cô',
      en: 'Visit elders with teachers',
      reason: {
        vi: 'Đi cùng thầy cô vừa an toàn vừa mang niềm vui tới các cụ.',
        en: 'Going with teachers is safe and brings joy to elders.'
      }
    },
    {
      id: 'litter-park',
      good: false,
      group: 'env',
      vi: 'Bỏ vỏ bánh trên ghế công viên',
      en: 'Leave snack wrappers in park',
      reason: {
        vi: 'Vứt rác bừa bãi làm bẩn nơi chung và thu hút ruồi kiến.',
        en: 'Littering dirties public spaces and attracts pests.'
      }
    },
    {
      id: 'break-branch',
      good: false,
      group: 'env',
      vi: 'Bẻ cành hoa ven đường về chơi',
      en: 'Break flowers along the street',
      reason: {
        vi: 'Bẻ cành làm hỏng cây xanh chung của cả khu phố.',
        en: 'Breaking branches harms shared neighbourhood plants.'
      }
    },
    {
      id: 'go-alone',
      good: false,
      group: 'safety',
      vi: 'Tự đi theo người lạ làm từ thiện',
      en: 'Follow a stranger alone',
      reason: {
        vi: 'Không bao giờ đi theo người lạ; hoạt động cộng đồng phải có người lớn tin cậy đi cùng.',
        en: 'Never go with strangers; always join with trusted adults.'
      }
    },
    {
      id: 'push-crowd',
      good: false,
      group: 'safety',
      vi: 'Chen lấn khi xếp hàng tặng quà',
      en: 'Push others in a charity line',
      reason: {
        vi: 'Chen lấn dễ làm bạn ngã; xếp hàng ngay ngắn mới an toàn và lịch sự.',
        en: 'Pushing can cause falls; lining up neatly stays safe.'
      }
    }
  ];

  var TASKS = [
    {
      id: 't-good',
      vi: 'Chọn đúng cả 4 việc nên làm cho cộng đồng',
      en: 'Sort all 4 helpful community actions correctly'
    },
    {
      id: 't-bad',
      vi: 'Chọn đúng cả 4 việc chưa nên làm',
      en: 'Sort all 4 unhelpful or unsafe actions correctly'
    },
    {
      id: 't-all',
      vi: 'Phân loại đúng trọn vẹn cả 8 thẻ',
      en: 'Classify all 8 cards correctly'
    }
  ];

  function cards() {
    return CARDS.map(function (c) {
      return {
        id: c.id,
        good: c.good,
        group: c.group,
        vi: c.vi,
        en: c.en,
        reason: { vi: c.reason.vi, en: c.reason.en }
      };
    });
  }

  function isGood(id) {
    for (var i = 0; i < CARDS.length; i++) {
      if (CARDS[i].id === id) return CARDS[i].good;
    }
    return null;
  }

  function check(placement) {
    var map = placement || {};
    var placed = 0;
    var correct = 0;
    var wrong = [];
    var goodCorrect = 0;
    var badCorrect = 0;
    for (var i = 0; i < CARDS.length; i++) {
      var c = CARDS[i];
      var choice = map[c.id];
      if (choice === 'good' || choice === 'bad') {
        placed++;
        var expected = c.good ? 'good' : 'bad';
        if (choice === expected) {
          correct++;
          if (c.good) goodCorrect++;
          else badCorrect++;
        } else {
          wrong.push(c.id);
        }
      }
    }
    return {
      total: CARDS.length,
      placed: placed,
      correct: correct,
      goodCorrect: goodCorrect,
      badCorrect: badCorrect,
      wrong: wrong,
      allPlaced: placed === CARDS.length,
      allCorrect: correct === CARDS.length
    };
  }

  function tasksDone(placement) {
    var r = check(placement);
    var done = [];
    if (r.goodCorrect === 4) done.push('t-good');
    if (r.badCorrect === 4) done.push('t-bad');
    if (r.allCorrect) done.push('t-all');
    return done;
  }

  var model = {
    TASKS: TASKS,
    cards: cards,
    isGood: isGood,
    check: check,
    tasksDone: tasksDone
  };

  function render(root, ctx) {
    if (window.KL && KL.ui && KL.ui.addStyle) KL.ui.addStyle('s3-community-action', 'html[data-lang="both"] .s3ca-w .en{display:block;font-size:.85em;font-weight:500;opacity:.85}');
    var placement = {};
    var lastCard = null;

    root.innerHTML =
      '<div class="kl-w s3ca-w" style="display:flex;flex-direction:column;gap:12px;">' +
      '  <div class="kl-w-bar" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">' +
      '    <div class="s3ca-score" style="font-weight:700;font-size:18px;"></div>' +
      '    <button type="button" class="kl-btn s3ca-reset" style="min-height:44px;padding:8px 14px;font-size:16px;border-radius:8px;border:1px solid #cbd5e1;background:#fff;cursor:pointer;">' +
      '      <span class="vi">Làm lại</span><span class="en">Reset</span>' +
      '    </button>' +
      '  </div>' +
      '  <div class="s3ca-grid" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:10px;"></div>' +
      '  <div class="s3ca-note" style="min-height:44px;padding:10px 12px;border-radius:10px;background:#f8fafc;border:1px solid #e2e8f0;font-size:17px;"></div>' +
      '</div>';

    var scoreEl = root.querySelector('.s3ca-score');
    var gridEl = root.querySelector('.s3ca-grid');
    var noteEl = root.querySelector('.s3ca-note');
    var resetBtn = root.querySelector('.s3ca-reset');

    function paint() {
      var res = check(placement);
      scoreEl.innerHTML =
        '<span class="vi">Đúng: ' + res.correct + ' / ' + res.total + ' thẻ</span>' +
        '<span class="en">Correct: ' + res.correct + ' / ' + res.total + ' cards</span>';

      gridEl.innerHTML = '';
      CARDS.forEach(function (c) {
        var cur = placement[c.id];
        var ok = cur && ((cur === 'good') === c.good);
        var border = !cur ? '#cbd5e1' : (ok ? '#16a34a' : '#dc2626');
        var bg = !cur ? '#ffffff' : (ok ? '#f0fdf4' : '#fef2f2');

        var card = document.createElement('div');
        card.style.cssText =
          'border:2px solid ' + border + ';background:' + bg +
          ';border-radius:12px;padding:10px;display:flex;flex-direction:column;gap:8px;';

        var title = document.createElement('div');
        title.style.cssText = 'font-weight:700;font-size:17px;color:#0f172a;line-height:1.35;';
        title.innerHTML = '<span class="vi">' + c.vi + '</span><span class="en">' + c.en + '</span>';

        var btns = document.createElement('div');
        btns.style.cssText = 'display:flex;gap:6px;';

        var bGood = document.createElement('button');
        bGood.type = 'button';
        bGood.style.cssText =
          'flex:1;min-height:48px;padding:8px 10px;border-radius:10px;cursor:pointer;font-size:16px;font-weight:700;' +
          (cur === 'good'
            ? 'background:#16a34a;color:#fff;border:1px solid #15803d;'
            : 'background:#f8fafc;color:#15803d;border:1px solid #bbf7d0;');
        bGood.innerHTML = '<span class="vi">Nên làm</span><span class="en">Helpful</span>';
        bGood.setAttribute('data-role', 'good-' + c.id);
        bGood.addEventListener('click', function () {
          placement[c.id] = 'good';
          lastCard = c;
          paint();
        });

        var bBad = document.createElement('button');
        bBad.type = 'button';
        bBad.style.cssText =
          'flex:1;min-height:48px;padding:8px 10px;border-radius:10px;cursor:pointer;font-size:16px;font-weight:700;' +
          (cur === 'bad'
            ? 'background:#dc2626;color:#fff;border:1px solid #b91c1c;'
            : 'background:#f8fafc;color:#b91c1c;border:1px solid #fecaca;');
        bBad.innerHTML = '<span class="vi">Chưa nên</span><span class="en">Avoid</span>';
        bBad.setAttribute('data-role', 'bad-' + c.id);
        bBad.addEventListener('click', function () {
          placement[c.id] = 'bad';
          lastCard = c;
          paint();
        });

        btns.appendChild(bGood);
        btns.appendChild(bBad);
        card.appendChild(title);
        card.appendChild(btns);
        gridEl.appendChild(card);
      });

      if (lastCard) {
        var picked = placement[lastCard.id];
        var isRight = (picked === 'good') === lastCard.good;
        var badgeVi = isRight ? 'Chính xác! ' : 'Thử lại nhé: ';
        var badgeEn = isRight ? 'Spot on! ' : 'Try again: ';
        noteEl.innerHTML =
          '<span class="vi"><strong>' + badgeVi + '</strong>' + lastCard.reason.vi + '</span>' +
          '<span class="en"><strong>' + badgeEn + '</strong>' + lastCard.reason.en + '</span>';
      } else {
        noteEl.innerHTML =
          '<span class="vi">Chọn "Nên làm" hoặc "Chưa nên" cho từng thẻ hoạt động.</span>' +
          '<span class="en">Pick "Helpful" or "Avoid" for each community card.</span>';
      }

      if (ctx && typeof ctx.done === 'function') {
        tasksDone(placement).forEach(function (tid) {
          ctx.done(tid);
        });
      }
    }

    resetBtn.addEventListener('click', function () {
      placement = {};
      lastCard = null;
      paint();
    });

    paint();
  }

  render.model = model;
  KL.registerWidget('s3-community-action/good-deeds', render);
})();
