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

  /** The skill the hero is about. */
  function focusOf(p, pl) {
    if (pl.tip && pl.tip.skill && T.skill(pl.tip.skill)) return pl.tip.skill;
    var lab = pl.lesson && KL.labs && KL.labs.get(pl.lesson);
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

  function card(p, pl) {
    var id = focusOf(p, pl), sk = id && T.skill(id);
    if (!sk) return null;
    var list = branches(id), lab = KL.labs && KL.labs.get(sk.lesson);
    var detail = h('div.htg-detail', { hidden: true, 'aria-live': 'polite' });
    var opened = null;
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
    detail.id = 'htg-detail';
    var said = {};
    var rows = list.map(function (e) {
      var before = e.to === id, other = before ? e.from : e.to;
      var kind = !before ? B('Dùng tiếp cho', 'Used next in') : e.kind === 'needs' ? B('Cần học trước', 'Needed first') : B('Liên hệ giúp hiểu', 'Helps you understand');
      var short = first(e.why), again = said[short.vi];
      said[short.vi] = 1;
      return h('li.htg-branch', { 'data-kind': before ? e.kind : 'next', 'data-from': e.from, 'data-to': e.to }, [
        h('p.htg-edge', null, h('span.htg-kind', { 'data-kind': before ? e.kind : 'next' }, bi(kind))),
        node(other, e, false),
        again ? null : bi(short, 'p', 'htg-why-line')
      ]);
    });
    var box = h('section.htg-card.htg-know', { 'data-view': 'htg-know', 'data-skill': id }, [
      bi(B('Kiến thức nối với nhau', 'How ideas connect'), 'h2'),
      node(id, null, true),
      rows.length ? h('ul.htg-branches', null, rows) : bi(B('Cần kiểm tra thêm: chưa có liên hệ nào có căn cứ cho kỹ năng này.', 'Needs more checking: no link with a stated reason yet.'), 'p', 'htg-muted'),
      lab ? h('p.htg-edge.htg-apply', null, [h('span.htg-kind', { 'data-kind': 'apply' }, bi(B('Ứng dụng thực tế', 'Real life'))), bi(lab.hero.question, 'span')]) : null,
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
})(typeof window !== 'undefined' ? window : globalThis);
