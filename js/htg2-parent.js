/* Hiểu Tận Gốc 2.0 · trang Bố mẹ: kết quả phòng thử của từng bé (Mau-HTG-2/GIAO-CLAUDE.md, PR C).
 * Same data as everything else: profile.today.labs (js/labs.js) and the skill evidence it left (js/today.js).
 * For each lab the child opened: the guess and the result, how the new questions went (on their own / after a hint),
 * and whether the later re-check with another question was done. Nothing is concluded from a guess.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.ui || !KL.views || !KL.labs || !KL.today) return;
  var ui = KL.ui, h = ui.h, bi = ui.bi, T = KL.today;
  function B(vi, en) { return { vi: vi, en: en }; }
  function fmt(iso) { var d = new Date(iso); return d.getDate() + '/' + (d.getMonth() + 1); }

  function rows(p) {
    return KL.labs.all().filter(function (lab) { var s = p.today && p.today.labs && p.today.labs[lab.lesson]; return s && (s.predict != null || s.shown || s.tried); }).map(function (lab) {
      var s = KL.labs.state(p, lab.lesson), step = KL.labs.progress(p, lab.lesson), qs = lab.transfer;
      var bits = [];
      if (s.predict != null) bits.push(s.predict === lab.predict.answer ? B('đoán đúng từ đầu', 'guessed right at the start') : B('đoán “' + lab.predict.options[s.predict].vi + '”, rồi tự thấy kết quả khác', 'guessed “' + lab.predict.options[s.predict].en + '”, then saw a different result'));
      else bits.push(B('xem minh họa, không đoán', 'watched the demo, no guess'));
      if (step === 3) {
        var solo = qs.every(function (q) { return s.answers[q.id].first; });
        bits.push(solo ? B('tự làm đúng ngay ' + qs.length + ' câu mới', 'got the ' + qs.length + ' new questions right on their own') : B('làm đúng câu mới sau gợi ý', 'got the new questions right after a hint'));
        var f = ((p.today && p.today.followups) || []).filter(function (x) { return x.skill === lab.skill && x.fixedAt >= (s.recorded || ''); })[0];
        if (f && f.result) bits.push(f.result.first ? B('ngày ' + fmt(f.result.at) + ' hỏi lại câu khác: vẫn đúng', 'asked again on ' + fmt(f.result.at) + ' with another question: still right') : B('ngày ' + fmt(f.result.at) + ' hỏi lại câu khác: còn sai', 'asked again on ' + fmt(f.result.at) + ' with another question: still wrong'));
        else if (f) bits.push(B('hẹn hỏi lại câu khác ngày ' + fmt(f.dueAt), 'another question booked for ' + fmt(f.dueAt)));
      } else bits.push(B('chưa làm xong câu mới', 'new questions not finished yet'));
      var sk = T.skill(lab.skill);
      return h('li', { 'data-lab-report': lab.lesson, 'data-step': step }, [bi(lab.hero.question, 'strong'),
        h('div.muted.small', null, bi(B((sk ? sk.name.vi + ' · ' : '') + bits.map(function (b) { return b.vi; }).join(' · '), (sk ? sk.name.en + ' · ' : '') + bits.map(function (b) { return b.en; }).join(' · ')), 'span'))]);
    });
  }
  var showParent = KL.views.parent;
  KL.views.parent = function (main) {
    showParent.apply(KL.views, arguments);
    Array.prototype.slice.call(main.querySelectorAll('.parent-profile[data-profile]')).forEach(function (box) {
      var p = KL.store.profile(box.getAttribute('data-profile')), list = p ? rows(p) : [];
      if (!list.length) return;
      box.appendChild(h('div.htg-parent-labs', { 'data-parent-labs': p.id }, [bi(B('Phòng thử: con đoán, thử rồi tự giải', 'Try-it labs: guess, test, then solve'), 'h3'),
        h('ul.today-skills', null, list),
        bi(B('Đoán sai không phải lỗi. Chỉ câu mới con tự giải mới được tính là bằng chứng, và phải đúng lại với câu khác sau vài ngày.', 'A wrong guess is not a mistake. Only the new questions count as evidence, and they must hold up with another question days later.'), 'p', 'muted small')]));
    });
  };
  KL.htg2Parent = { rows: rows };
})(typeof window !== 'undefined' ? window : globalThis);
