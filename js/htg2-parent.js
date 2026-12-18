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

  /** Each activity is read under its own id (lab.id): a lesson may have a try-it lab AND a "Con thử làm thầy cô" activity,
   *  with different questions (Codex 18/12). lab.lesson is only the way back to the lesson. Engines without ids use the lesson. */
  function idOf(lab) { return lab.id || lab.lesson; }
  /** The re-check that belongs to this activity: booked from one of its own questions (afterSession keeps it as `from`).
   *  If another activity or a drill of the same skill booked the re-check, it is shown as the skill's re-check, never as this one's. */
  function recheck(p, lab, s) {
    var own = lab.transfer.map(function (q) { return q.id; }), list = (p.today && p.today.followups) || [];
    var mine = list.filter(function (x) { return x.skill === lab.skill && own.indexOf(x.from) >= 0 && x.fixedAt >= (s.recorded || ''); }).pop();
    if (mine) return { f: mine, own: true };
    // another one of the skill: still waiting (it will test the skill after this activity), or answered after it was done
    var skill = s.recorded && list.filter(function (x) { return x.skill === lab.skill && (x.result ? (x.result.at || '') >= s.recorded : true); }).pop();
    return skill ? { f: skill, own: false } : null;
  }
  function rows(p) {
    return KL.labs.all().filter(function (lab) { var s = p.today && p.today.labs && p.today.labs[idOf(lab)]; return s && (s.predict != null || s.shown || s.tried); }).map(function (lab) {
      var id = idOf(lab), s = KL.labs.state(p, id), step = KL.labs.progress(p, id), qs = lab.transfer;
      var bits = [], opt = s.predict != null && lab.predict.options[s.predict];
      if (opt) bits.push(s.predict === lab.predict.answer ? B('đoán đúng từ đầu', 'guessed right at the start') : B('đoán “' + opt.vi + '”, rồi tự thấy kết quả khác', 'guessed “' + opt.en + '”, then saw a different result'));
      else bits.push(B('xem minh họa, không đoán', 'watched the demo, no guess'));
      if (step === 3) {
        var solo = qs.every(function (q) { return s.answers[q.id] && s.answers[q.id].first; });
        bits.push(solo ? B('tự làm đúng ngay ' + qs.length + ' câu mới', 'got the ' + qs.length + ' new questions right on their own') : B('làm đúng câu mới sau gợi ý', 'got the new questions right after a hint'));
        var r = recheck(p, lab, s), f = r && r.f;
        if (f && r.own) bits.push(f.result ? (f.result.first ? B('ngày ' + fmt(f.result.at) + ' hỏi lại câu khác: vẫn đúng', 'asked again on ' + fmt(f.result.at) + ' with another question: still right')
          : B('ngày ' + fmt(f.result.at) + ' hỏi lại câu khác: còn sai', 'asked again on ' + fmt(f.result.at) + ' with another question: still wrong'))
          : B('hẹn hỏi lại câu khác ngày ' + fmt(f.dueAt), 'another question booked for ' + fmt(f.dueAt)));
        else if (f) bits.push(f.result ? (f.result.first ? B('kỹ năng này được hỏi lại ngày ' + fmt(f.result.at) + ': vẫn đúng', 'this skill was asked again on ' + fmt(f.result.at) + ': still right')
          : B('kỹ năng này được hỏi lại ngày ' + fmt(f.result.at) + ': còn sai', 'this skill was asked again on ' + fmt(f.result.at) + ': still wrong'))
          : B('kỹ năng này đã hẹn hỏi lại ngày ' + fmt(f.dueAt), 'this skill already has a re-check on ' + fmt(f.dueAt)));
      } else bits.push(B('chưa làm xong câu mới', 'new questions not finished yet'));
      var sk = T.skill(lab.skill), title = lab.kind === 'teacher' ? B('Con thử làm thầy cô · ' + lab.hero.question.vi, 'You be the teacher · ' + lab.hero.question.en) : lab.hero.question;
      return h('li', { 'data-lab-report': id, 'data-lesson': lab.lesson, 'data-step': step }, [bi(title, 'strong'),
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
  KL.htg2Parent = { rows: rows, recheck: recheck };
})(typeof window !== 'undefined' ? window : globalThis);
