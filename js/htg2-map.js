/* Hiểu Tận Gốc 2.0 · bản đồ sống trên màn "Hôm nay" (Mau-HTG-2/GIAO-CLAUDE.md, PR C).
 * One skill in focus (the one today's suggestion is about) and at most 2 nearest branches, each read as one short sentence.
 * Every branch comes from js/skill-graph.js: its explanation is the note a lesson already shows (or a rule both lessons state),
 * and its kind is computed there: "Cần học trước" (manifest prerequisite) or "Liên hệ, không bắt buộc". The real-life use is the
 * lab of that lesson (js/labs), when there is one. No branch with a reason → "Cần kiểm tra thêm". A branch never locks anything.
 * Status of every skill: words and a symbol, from that skill's own answers only (skillGraph.trace / LOOK).
 * Tap a skill: what it is, why it is linked, and one way on (worked example, practise, or how to unlock); closing puts the focus
 * back on the same skill. The whole-subject and cross-subject maps (#/map/...) are one link away and unchanged.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.ui || !KL.today || !KL.skillGraph || !KL.htg2) return;
  var ui = KL.ui, h = ui.h, bi = ui.bi, T = KL.today, G = KL.skillGraph, doc = root.document;
  function B(vi, en) { return { vi: vi, en: en }; }
  function cap(t) { var up = function (x) { return x ? x.charAt(0).toUpperCase() + x.slice(1) : x; }; return { vi: up(t.vi), en: up(t.en) }; }
  var GO = { practise: B('Luyện kỹ năng này', 'Practise this skill'), lesson: B('Xem bài mẫu', 'See the worked lesson'), unlock: B('Cách mở khóa bài này', 'How to unlock this lesson') };

  /** Find matching lab for a skill: exact skill match first, else lesson id, else first lab of lesson. */
  function labOfSkill(sk) {
    if (!sk || !KL.labs) return null;
    var all = KL.labs.all ? KL.labs.all() : [];
    var bySkill = all.filter(function (x) { return x.skill === sk.id && x.kind !== 'teacher'; })[0];
    if (bySkill) return bySkill;
    var direct = KL.labs.get && KL.labs.get(sk.lesson);
    if (direct) return direct;
    var byLesson = KL.labs.forLesson ? KL.labs.forLesson(sk.lesson) : [];
    return byLesson[0] || null;
  }
  function labIdOf(lab) { return lab ? (lab.id || lab.lesson) : null; }

  /** The skill the hero is about. */
  function focusOf(p, pl) {
    if (pl.tip && pl.tip.skill && T.skill(pl.tip.skill)) return pl.tip.skill;
    var lab = pl.lesson && KL.labs && KL.labs.get(pl.lab || pl.lesson);
    if (lab) return lab.skill;
    var lesson = pl.lesson || (pl.tip && pl.tip.lesson);
    var s = lesson && T.SKILLS.filter(function (x) { return x.lesson === lesson && !x.fallback; })[0];
    return s ? s.id : null;
  }
  /** Up to 2 branches: what the skill is built on (prerequisites first), then what it leads to. */
  function branches(id) {
    var into = G.into(id).slice().sort(function (a, b) { return (a.kind === 'needs' ? 0 : 1) - (b.kind === 'needs' ? 0 : 1); });
    var out = G.outOf(id);
    var pick = into.slice(0, 1).concat(out.slice(0, 1));
    if (pick.length < 2) pick = into.concat(out).slice(0, 2);
    return pick;
  }
  /** The first sentence of a reason (the whole reason opens with a tap). */
  function first(t) {
    var cut = function (x) { var m = /^(.+?[.!?])(\s|$)/.exec(x || ''); return m ? m[1] : x; };
    return { vi: cut(t.vi), en: cut(t.en) };
  }
  function look(p, id) { var tr = G.trace(p, id); return { trace: tr, look: G.LOOK[tr.kind] || G.LOOK.none }; }
  function status(p, id) {
    var l = look(p, id).look;
    return h('span.htg-status', { 'data-tone': l.tone }, [h('span.htg-status-icon', { 'aria-hidden': 'true', text: l.icon }), bi(B(l.vi, l.en), 'span')]);
  }

  /** Cross-subject branches of a skill: graph edges whose two lessons are in different subjects, and the lab's own
   *  cross-subject link (js/labs/<id>.js `cross`, its rule written in the other lesson too: tests/labs.test.js). */
  function crossOf(id, lab) {
    var out = G.into(id).concat(G.outOf(id)).filter(function (e) { return e.crossSubject; }).map(function (e) {
      return { other: e.to === id ? e.from : e.to, why: e.why, edge: e };
    });
    ((lab && lab.cross) || []).forEach(function (c) {
      if (T.skill(c.skill) && !out.some(function (x) { return x.other === c.skill; })) out.push({ other: c.skill, why: c.why, edge: { why: c.why } });
    });
    return out;
  }
  function subjectName(sid) {
    var c = KL.courses && KL.courses.ofLesson ? KL.courses.ofLesson((T.skill(sid) || {}).lesson) : null;
    return c ? c.full || T.label(c.id) || c.title : null;
  }

  /* Map in the style of the approved Banana picture (Mau-HTG-2/ket-qua-banana/map7-v1.png): one vertical chain
   * "built on → the skill today → used for", each joint one sentence with its kind; the lesson's picture fades behind the cards.
   * Every word, line and status is HTML/CSS; the picture is decoration (alt=""). */
  function card(p, pl) {
    var id = focusOf(p, pl), sk = id && T.skill(id);
    if (!sk) return null;
    var list = branches(id), lab = labOfSkill(sk), lid = labIdOf(lab);
    var cross = crossOf(id, lab), crossList = null, crossBtn = null;
    if (!list.length && !cross.length && !lab) return null;   // most skills outside grades 3 and 7 have no stated link yet: no empty card
    var detail = h('div.htg-detail', { hidden: true, 'aria-live': 'polite' });
    var opened = null, box;
    function show(btn, sid, edge) {
      if (opened === btn && !detail.hidden) { close(); return; }
      Array.prototype.forEach.call(box.querySelectorAll('.htg-node'), function (b) { b.setAttribute('aria-expanded', String(b === btn)); });
      opened = btn;
      var s = T.skill(sid), go = G.target(p, sid), L = KL.nodes[s.lesson];
      ui.clear(detail);
      detail.hidden = false;
      ui.add(detail, [
        bi(cap(s.name), 'h3'),
        L ? bi(B('Trong bài “' + L.title.vi + '”', 'In “' + L.title.en + '”'), 'p', 'htg-muted') : null,
        status(p, sid),
        edge ? bi(edge.why, 'p') : null,
        h('div.htg-detail-actions', null, [
          go ? h('a.htg-go.htg-go-small', { href: go.href, 'data-act': 'map-' + go.mode }, bi(GO[go.mode])) : null,
          go && go.mode === 'practise' ? h('a.htg-link', { href: '#/lesson/' + s.lesson + '/why', 'data-act': 'map-example' }, bi(GO.lesson)) : null,
          h('button.htg-ghost', { type: 'button', 'data-act': 'map-close', onclick: close }, bi(B('Đóng', 'Close')))
        ])
      ]);
    }
    function close() {
      detail.hidden = true;
      Array.prototype.forEach.call(box.querySelectorAll('.htg-node'), function (b) { b.setAttribute('aria-expanded', 'false'); });
      if (opened) opened.focus();
    }
    function node(sid, edge, main) {
      var s = T.skill(sid), btn = h('button.htg-node' + (main ? '.htg-node-main' : ''), { type: 'button', 'aria-expanded': 'false', 'aria-controls': 'htg-detail', 'data-skill': sid,
        onclick: function () { show(btn, sid, edge); } }, [bi(cap(s.name), 'strong'), status(p, sid)]);
      return btn;
    }
    // one joint of the chain: the kind of link and its first sentence, read top to bottom
    function wire(kindKey, kindText, sentence) {
      return h('div.htg-wire', { 'data-kind': kindKey }, [
        h('span.htg-wire-arrow', { 'aria-hidden': 'true', text: '↓' }),
        h('p.htg-edge', null, [h('span.htg-kind', { 'data-kind': kindKey }, bi(kindText)), sentence ? bi(sentence, 'span', 'htg-why-line') : null])
      ]);
    }
    detail.id = 'htg-detail';
    var said = {};
    function short(e) { var t = first(e.why), again = said[t.vi]; said[t.vi] = 1; return again ? null : t; }
    var before = [], after = [];
    list.forEach(function (e) {
      if (e.to === id) {
        var k = e.kind === 'needs' ? B('Cần học trước', 'Needed first') : B('Liên hệ giúp hiểu', 'Helps you understand');
        before.push(h('li.htg-branch', { 'data-kind': e.kind, 'data-side': 'before', 'data-from': e.from, 'data-to': e.to }, [node(e.from, e, false), wire(e.kind, k, short(e))]));
      } else {
        after.push(h('li.htg-branch', { 'data-kind': 'next', 'data-side': 'after', 'data-from': e.from, 'data-to': e.to }, [wire('next', B('Dùng tiếp cho', 'Used next in'), short(e)), node(e.to, e, false)]));
      }
    });
    var apply = lab ? h('li.htg-apply-row', { 'data-kind': 'apply' }, [
      wire('apply', B('Ứng dụng thực tế', 'Real life'), lab.use || null),
      h('a.htg-node.htg-node-apply', { href: '#/explore/' + lid, 'data-act': 'map-lab' }, [bi(lab.hero.question, 'strong'),
        bi(KL.labs.progress(p, lid) >= 3 ? B('Đã thử xong phòng thử', 'Lab done') : B('Thử trên mô hình →', 'Try the model →'), 'span', 'htg-lab-state')])
    ]) : null;
    // two branches on the same side are parallel (each links to the skill on its own), never a chain of their own
    function side(items, name) {
      if (items.length < 2) return items;
      return [h('li.htg-row', { 'data-side': name }, h('ul.htg-par', { 'aria-label': name === 'before' ? 'Hai ý độc lập / Two separate ideas' : 'Hai hướng / Two ways on' }, items))];
    }
    var chain = h('ol.htg-branches', { 'aria-label': 'Chuỗi kiến thức / How the ideas link' },
      side(before, 'before').concat([h('li.htg-focus', null, node(id, null, true))], side(after.concat(apply ? [apply] : []), 'after')));
    var pic = KL.tranh ? KL.tranh.pick({ lesson: sk.lesson, grade: p.grade }) : null;
    var stage = h('div.htg-chain' + (pic && pic.kind === 'img' ? '.htg-chain-pic' : ''), { style: pic ? '--htg-chain:' + pic.bg : null },
      [pic && pic.kind === 'img' ? KL.tranh.el(pic) : null, chain]);
    if (cross.length) {
      crossList = h('ul.htg-cross-list', { id: 'htg-cross', hidden: true }, cross.map(function (c) {
        var sub = subjectName(c.other);
        return h('li.htg-cross', { 'data-skill': c.other }, [
          wire('cross', sub ? B('Liên môn · ' + sub.vi, 'Across subjects · ' + sub.en) : B('Liên môn', 'Across subjects'), first(c.why)),
          node(c.other, c.edge, false)]);
      }));
      crossBtn = h('button.htg-ghost.htg-cross-btn', { type: 'button', 'aria-expanded': 'false', 'aria-controls': 'htg-cross', 'data-act': 'map-cross', onclick: function () {
        crossList.hidden = !crossList.hidden; crossBtn.setAttribute('aria-expanded', String(!crossList.hidden));
      } }, bi(B('Nhánh liên môn (' + cross.length + ')', 'Across subjects (' + cross.length + ')')));
    }
    box = h('section.htg-card.htg-know', { 'data-view': 'htg-know', 'data-skill': id }, [
      h('div.htg-card-head', null, [bi(B('Kiến thức nối với nhau', 'How ideas connect'), 'h2')]),
      bi(B('Chạm từng ý để xem vì sao chúng nối với nhau.', 'Tap an idea to see why they link.'), 'p', 'htg-muted'),
      stage,
      list.length || lab ? null : bi(B('Cần kiểm tra thêm: chưa có liên hệ nào có căn cứ cho kỹ năng này.', 'Needs more checking: no link with a stated reason yet.'), 'p', 'htg-muted'),
      crossBtn, crossList,
      detail,
      h('a.htg-link', { href: '#/map/grade/' + sk.lesson, 'data-act': 'map-open' }, bi(B('Mở bản đồ của con →', 'Open your map →')))
    ]);
    return box;
  }

  var home = KL.views.home;
  KL.views.home = function (main) {
    home.apply(KL.views, arguments);
    var p = KL.store.active(), top = main.querySelector('.htg-top');
    if (!top || !KL.htg2.on(p)) return;
    var hero = top.querySelector('.htg-hero'), course = hero && hero.getAttribute('data-course');
    var c = card(p, KL.htg2.plan(p, course));
    if (c) top.appendChild(c);
  };
  KL.htg2.knowCard = card;
  KL.htg2.focusOf = focusOf;
  KL.htg2.branches = branches;
  KL.htg2.crossOf = crossOf;
  KL.htg2.firstSentence = first;   // the sentence a joint shows (tests compare against it)
})(typeof window !== 'undefined' ? window : globalThis);
