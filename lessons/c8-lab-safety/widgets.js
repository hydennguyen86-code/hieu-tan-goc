/* Widget for c8-lab-safety: interactive lab safety & chemical label checker. */
(function (root) {
  'use strict';

  var RULES = [
    {
      id: 'pour-label-up',
      category: 'chemical',
      safe: true,
      vi: 'Rót hoá chất lỏng từ lọ với mặt nhãn hướng lên trên.',
      en: 'Pour liquid chemicals from a bottle with the label facing up.',
      whyVi: 'An toàn! Giọt hoá chất nếu chảy dọc cổ lọ sẽ không làm ướt và hỏng nhãn.',
      whyEn: 'Safe! Any drip runs down the opposite side so the label stays readable.'
    },
    {
      id: 'return-leftover',
      category: 'chemical',
      safe: false,
      vi: 'Đổ hoá chất dùng thừa trở lại lọ gốc cho tiết kiệm.',
      en: 'Pour leftover chemical back into the stock bottle to save it.',
      whyVi: 'Không an toàn! Hoá chất thừa dễ làm nhiễm bẩn hoặc gây phản ứng trong lọ gốc; cần xử lí theo hướng dẫn của giáo viên.',
      whyEn: 'Unsafe! Leftovers can contaminate or react inside the stock bottle; dispose of them as the teacher instructs.'
    },
    {
      id: 'heat-away',
      category: 'chemical',
      safe: true,
      vi: 'Kẹp ống nghiệm ở 1/3 từ miệng ống và hướng miệng về phía không có người khi đun.',
      en: 'Clamp the test tube 1/3 from the rim and aim the mouth away from everyone while heating.',
      whyVi: 'An toàn! Nếu dung dịch sôi trào sẽ không bắn vào người xung quanh.',
      whyEn: 'Safe! If liquid boils over, it will not splash anyone nearby.'
    },
    {
      id: 'sniff-direct',
      category: 'chemical',
      safe: false,
      vi: 'Đưa mũi sát miệng lọ mất nhãn để ngửi xem là chất gì.',
      en: 'Put your nose right over an unlabeled bottle to smell what it is.',
      whyVi: 'Không an toàn! Không dùng lọ mất nhãn và tuyệt đối không ngửi trực tiếp miệng lọ hoá chất.',
      whyEn: 'Unsafe! Never use unlabeled chemicals and never sniff directly over a bottle mouth.'
    },
    {
      id: 'dc-led-resistor',
      category: 'electric',
      safe: true,
      vi: 'Cắm dây vào đầu ra DC (đỏ +, đen –) và mắc điện trở bảo vệ nối tiếp đèn LED.',
      en: 'Plug leads into DC output (red +, black –) and wire a protective resistor in series with an LED.',
      whyVi: 'An toàn! KHTN 8 dùng nguồn DC nhỏ, đúng cực và có điện trở bảo vệ giúp LED không bị cháy.',
      whyEn: 'Safe! Grade 8 circuits use low-voltage DC, proper polarity, and a series resistor to protect the LED.'
    },
    {
      id: 'wet-hands-plug',
      category: 'electric',
      safe: false,
      vi: 'Tay còn ướt nước nhưng vẫn cắm nguồn biến áp 220 V vào ổ điện.',
      en: 'Plug the 220 V power supply into the wall outlet while your hands are still wet.',
      whyVi: 'Không an toàn! Nước dẫn điện và điện lưới 220 V rất nguy hiểm; phải lau khô tay và làm theo hướng dẫn giáo viên.',
      whyEn: 'Unsafe! Water conducts electricity and 220 V mains is dangerous; dry your hands and follow teacher guidance.'
    }
  ];

  var LABELS = [
    {
      id: 'naoh',
      name: 'Sodium hydroxide',
      formula: 'NaOH',
      state: { vi: 'Chất rắn (500 g)', en: 'Solid (500 g)' },
      hazard: { vi: 'Ăn mòn', en: 'Corrosive' },
      note: { vi: 'Xúc bằng thìa thuỷ tinh hoặc kim loại, đậy kín lọ ngay.', en: 'Scoop with a glass or metal spatula and recap tightly.' }
    },
    {
      id: 'hcl',
      name: 'Hydrochloric acid',
      formula: 'HCl 37%',
      state: { vi: 'Chất lỏng (dung dịch)', en: 'Liquid (solution)' },
      hazard: { vi: 'Ăn mòn · Kích ứng', en: 'Corrosive · Irritant' },
      note: { vi: 'Lấy lượng nhỏ bằng ống hút nhỏ giọt; rót hướng nhãn lên trên.', en: 'Use a dropper for small amounts; pour with label facing up.' }
    },
    {
      id: 'o2',
      name: 'Oxygen',
      formula: 'O2 (UN 1072)',
      state: { vi: 'Chất khí (25 kg)', en: 'Gas (25 kg)' },
      hazard: { vi: 'Chất oxi hoá', en: 'Oxidizing gas' },
      note: { vi: 'Duy trì sự cháy mạnh; để xa nguồn lửa và nhiệt.', en: 'Supports rapid combustion; keep away from heat and flames.' }
    }
  ];

  function isSafe(id) {
    for (var i = 0; i < RULES.length; i++) {
      if (RULES[i].id === id) return RULES[i].safe;
    }
    return null;
  }

  function readLabel(id) {
    for (var i = 0; i < LABELS.length; i++) {
      if (LABELS[i].id === id) return LABELS[i];
    }
    return null;
  }

  function tasksDone(state) {
    var done = [];
    if (!state) return done;
    if (state.checkedChem >= 1) done.push('chemical');
    if (state.checkedElec >= 1) done.push('electric');
    if (state.correctCount >= 4) done.push('four');
    return done;
  }

  var model = {
    RULES: RULES,
    LABELS: LABELS,
    isSafe: isSafe,
    readLabel: readLabel,
    tasksDone: tasksDone
  };

  function widget(container, ctx) {
    var h = root.KL.ui.h;
    var bi = root.KL.ui.bi;
    var clear = root.KL.ui.clear;

    var state = {
      idx: 0,
      results: {},
      checkedChem: 0,
      checkedElec: 0,
      correctCount: 0,
      lastFeedback: null
    };

    function syncTasks() {
      var chem = 0, elec = 0, total = 0;
      for (var i = 0; i < RULES.length; i++) {
        var r = RULES[i];
        if (state.results[r.id]) {
          total++;
          if (r.category === 'chemical') chem++;
          if (r.category === 'electric') elec++;
        }
      }
      state.checkedChem = chem;
      state.checkedElec = elec;
      state.correctCount = total;
      var done = tasksDone(state);
      for (var j = 0; j < done.length; j++) ctx.done(done[j]);
    }

    function choose(answerSafe) {
      var item = RULES[state.idx];
      var ok = (answerSafe === item.safe);
      if (ok) state.results[item.id] = true;
      state.lastFeedback = {
        ok: ok,
        vi: (ok ? 'Chính xác! ' : 'Chưa đúng. ') + item.whyVi,
        en: (ok ? 'Correct! ' : 'Not quite. ') + item.whyEn
      };
      syncTasks();
      render();
    }

    function render() {
      clear(container);
      var item = RULES[state.idx];

      var nav = h('div', { class: 'wk-row' });
      for (var i = 0; i < RULES.length; i++) {
        (function (k) {
          var r = RULES[k];
          var mark = state.results[r.id] ? ' ✓' : '';
          var btn = h('button', {
            type: 'button',
            class: 'wk-btn' + (k === state.idx ? ' is-active' : ''),
            onClick: function () {
              state.idx = k;
              state.lastFeedback = null;
              render();
            }
          }, [bi({ vi: 'Tình huống ' + (k + 1) + mark, en: 'Case ' + (k + 1) + mark })]);
          nav.appendChild(btn);
        })(i);
      }

      var cardEl = h('div', { class: 'wk-card' }, [
        h('div', { class: 'wk-label' }, [
          bi(item.category === 'chemical'
            ? { vi: 'Nhóm: Hoá chất & dụng cụ', en: 'Group: Chemicals & glassware' }
            : { vi: 'Nhóm: Thiết bị điện DC', en: 'Group: DC electrical equipment' })
        ]),
        h('div', { class: 'wk-value' }, [bi({ vi: item.vi, en: item.en })]),
        h('div', { class: 'wk-row' }, [
          h('button', {
            type: 'button',
            class: 'wk-btn',
            onClick: function () { choose(true); }
          }, [bi({ vi: 'An toàn (Đúng quy tắc)', en: 'Safe (Follows rules)' })]),
          h('button', {
            type: 'button',
            class: 'wk-btn',
            onClick: function () { choose(false); }
          }, [bi({ vi: 'Không an toàn (Sai quy tắc)', en: 'Unsafe (Breaks rules)' })])
        ])
      ]);

      var msg = h('div', { class: 'wk-msg' }, [
        bi(state.lastFeedback
          ? { vi: state.lastFeedback.vi, en: state.lastFeedback.en }
          : {
              vi: 'Đã đánh giá đúng ' + state.correctCount + '/' + RULES.length + ' tình huống. Chọn "An toàn" hoặc "Không an toàn".',
              en: 'Correctly evaluated ' + state.correctCount + '/' + RULES.length + ' cases. Pick Safe or Unsafe.'
            })
      ]);

      container.appendChild(nav);
      container.appendChild(cardEl);
      container.appendChild(msg);
    }

    render();
  }

  widget.model = model;
  root.KL.registerWidget('c8-lab-safety/lab-check', widget);
})(typeof window === 'undefined' ? globalThis : window);
