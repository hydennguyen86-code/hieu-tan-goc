/* [Fable] Lesson schema validator (SPEC.md section 3). Pure functions, no DOM.
 * Used by tests/lessons.test.js (must return [] for every lesson) and by the parent page
 * ("Content issues") so authors see problems in the running app too.
 */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {};

  var Q_TYPES = ['mcq', 'multi', 'order', 'numeric', 'classify', 'open'];
  var Q_KINDS = ['explain', 'find-error', 'what-if', 'real-world', 'connect', 'predict', 'compute'];
  var CALLOUTS = ['model', 'tip', 'warning', 'myth', 'real'];
  var BLOCKS = ['text', 'figure', 'callout', 'chain', 'check', 'widget'];
  var VI_CHARS = /[ăâđêôơưàảãáạằẳẵắặầẩẫấậèẻẽéẹềểễếệìỉĩíịòỏõóọồổỗốộờởỡớợùủũúụừửữứựỳỷỹýỵ]/i;
  var YT_VIDEO = /^https:\/\/(www\.youtube\.com\/watch\?v=[\w-]{11}([&#].*)?|youtu\.be\/[\w-]{11}([?#].*)?)$/;
  /* the one allowed picture tag: <image href="img/ai|commons/<lesson-id>/<name>.jpg" x y width height [preserveAspectRatio]/> */
  var KL_IMAGE = /^<image href="img\/(?:ai|commons)\/[a-z0-9]+(?:-[a-z0-9]+)*\/[a-z0-9]+(?:-[a-z0-9]+)*\.jpg"(?:\s+(?:x|y|width|height)="[\d.]+"|\s+preserveAspectRatio="[a-zA-Z ]+")*\s*\/>$/;
  var YT_SEARCH = /^https:\/\/www\.youtube\.com\/results\?search_query=[^\s]+$/;

  function validateLesson(lesson, opts) {
    opts = opts || {};
    var errs = [];
    var widgets = opts.widgets || KL.widgets || {};
    var nodes = opts.nodes || KL.nodes || {};
    function err(path, msg) { errs.push((lesson && lesson.id ? lesson.id : '?') + ' ' + path + ': ' + msg); }

    function bi(v, path, maxLen) {
      if (!KL.util.isBi(v)) { err(path, 'must be { vi, en } with non-empty strings'); return false; }
      if (v.vi === v.en && VI_CHARS.test(v.vi)) err(path, 'en is a copy of the Vietnamese text');
      if (VI_CHARS.test(v.en) && !opts.allowViInEn) err(path, 'en contains Vietnamese characters');
      if (maxLen && (v.vi.length > maxLen)) err(path, 'vi is longer than ' + maxLen + ' characters (' + v.vi.length + ')');
      if (v.say !== undefined && !KL.util.isBi(v.say)) err(path + '.say', 'spoken text (read aloud instead of the shown text) must be { vi, en }');
      return true;
    }
    function arr(v, path, min, max) {
      if (!Array.isArray(v)) { err(path, 'must be an array'); return false; }
      if (min != null && v.length < min) err(path, 'needs at least ' + min + ' items (has ' + v.length + ')');
      if (max != null && v.length > max) err(path, 'allows at most ' + max + ' items (has ' + v.length + ')');
      return true;
    }
    function uniqueIds(list, path) {
      var seen = {};
      list.forEach(function (it, i) {
        if (!it || typeof it.id !== 'string' || !/^[a-z0-9][a-z0-9-]*$/.test(it.id)) err(path + '[' + i + '].id', 'must be a kebab-case string');
        else if (seen[it.id]) err(path + '[' + i + '].id', 'duplicate id "' + it.id + '"');
        else seen[it.id] = true;
      });
    }
    function widgetName(name, path) {
      if (typeof name !== 'string' || !name) { err(path, 'widget name missing'); return; }
      if (name.indexOf(lesson.id + '/') !== 0 && name.indexOf('shared/') !== 0) err(path, 'widget "' + name + '" must be named "' + lesson.id + '/..." or "shared/..."');
      if (!opts.skipWidgetLookup && !widgets[name]) err(path, 'widget "' + name + '" is not registered');
    }
    /** Bi, or a picture card { text: Bi, svg, alt } (picture first, few words: grade 3 reads less). */
    function picItem(it, path, max) {
      if (it && typeof it === 'object' && it.text !== undefined) {
        bi(it.text, path + '.text', max);
        figure({ svg: it.svg, alt: it.alt }, path, true);
      } else bi(it, path, max);
    }
    function figure(f, path, required) {
      if (!f) { if (required) err(path, 'figure is required'); return; }
      var hasSvg = typeof f.svg === 'string', hasW = typeof f.widget === 'string';
      if (hasSvg === hasW) err(path, 'needs exactly one of svg / widget');
      if (hasSvg) {
        if (!/^\s*<svg[\s>]/.test(f.svg)) err(path + '.svg', 'must start with <svg');
        if (!/viewBox=/.test(f.svg)) err(path + '.svg', 'needs a viewBox (responsive scaling)');
        // Pictures only from our own folder (img/ai or img/commons), as a plain <image href="…jpg" …/>.
        var rest = f.svg.replace(/<image\s[^>]*>/gi, function (tag) { return KL_IMAGE.test(tag) ? '' : '<image'; });
        if (/<script|\son\w+=|javascript:|<foreignObject|<image|href=["']https?:/i.test(rest)) err(path + '.svg', 'no scripts, event attributes, external images or external links in SVG');
      }
      if (hasW) widgetName(f.widget, path + '.widget');
      bi(f.alt, path + '.alt');
      if (f.caption !== undefined) bi(f.caption, path + '.caption');
    }
    /** Optional picture on an answer: { text, svg, alt } (grades 1–2 answer by picture). */
    function optPic(o, path) { if (o && o.svg !== undefined) figure({ svg: o.svg, alt: o.alt }, path, true); }
    function question(q, path, scored) {
      if (!q || typeof q !== 'object') { err(path, 'question missing'); return; }
      if (Q_TYPES.indexOf(q.type) < 0) { err(path + '.type', 'must be one of ' + Q_TYPES.join(', ')); return; }
      if (grade === 1 && q.type !== 'mcq') err(path + '.type', 'grade 1 answers with two big buttons: use "mcq" (no typing, no sorting)');
      if (scored && Q_KINDS.indexOf(q.kind) < 0) err(path + '.kind', 'must be one of ' + Q_KINDS.join(', '));
      bi(q.prompt, path + '.prompt');
      bi(q.explain, path + '.explain');
      if (q.hint !== undefined) bi(q.hint, path + '.hint');
      if (q.figure !== undefined) figure(q.figure, path + '.figure');
      if (q.skills !== undefined) {   // optional: which of the six skills this question trains (default: derived, see KL.guard.skillsOf)
        var ids = ['concept', 'reason', 'apply', 'visual', 'compute'];
        if (!Array.isArray(q.skills) || !q.skills.length || q.skills.length > 2 || q.skills.some(function (x) { return ids.indexOf(x) < 0; })) err(path + '.skills', 'must be 1-2 of ' + ids.join(', '));
      }
      if (q.variants !== undefined) { // optional (mcq only): alternative wordings used after a wrong answer
        if (q.type !== 'mcq' || !Array.isArray(q.variants) || !q.variants.length) err(path + '.variants', 'must be a non-empty array on an mcq question');
        else q.variants.forEach(function (v, vi) {
          var vp = path + '.variants[' + vi + ']';
          bi(v.prompt, vp + '.prompt'); bi(v.explain, vp + '.explain');
          if (arr(v.options, vp + '.options', mcqMin, mcqMax)) {
            v.options.forEach(function (o, i) { bi(o.text, vp + '.options[' + i + '].text'); bi(o.feedback, vp + '.options[' + i + '].feedback'); });
            if (v.options.filter(function (o) { return o.correct; }).length !== 1) err(vp + '.options', 'needs exactly one correct option');
          }
        });
      }
      if (q.type === 'mcq' || q.type === 'multi') {
        if (!arr(q.options, path + '.options', q.type === 'mcq' ? mcqMin : 4, q.type === 'mcq' ? mcqMax : 5)) return;
        var nCorrect = 0;
        q.options.forEach(function (o, i) {
          bi(o.text, path + '.options[' + i + '].text');
          optPic(o, path + '.options[' + i + ']');
          bi(o.feedback, path + '.options[' + i + '].feedback');
          if (o.correct) nCorrect++;
          if (o.gate !== undefined) {   // optional authored "why was this wrong?" check for a wrong mcq option
            bi(o.gate.prompt, path + '.options[' + i + '].gate.prompt');
            if (arr(o.gate.options, path + '.options[' + i + '].gate.options', 2, 4)) {
              o.gate.options.forEach(function (g, k) { bi(g.text, path + '.options[' + i + '].gate.options[' + k + '].text'); });
              if (o.gate.options.filter(function (g) { return g.correct; }).length !== 1) err(path + '.options[' + i + '].gate.options', 'needs exactly one correct option');
            }
          }
        });
        if (q.type === 'mcq' && nCorrect !== 1) err(path + '.options', 'mcq needs exactly one correct option (has ' + nCorrect + ')');
        if (q.type === 'multi' && (nCorrect < 2 || nCorrect >= q.options.length)) err(path + '.options', 'multi needs at least 2 correct options and at least 1 wrong one');
      } else if (q.type === 'order') {
        if (arr(q.items, path + '.items', 3, 6)) q.items.forEach(function (it, i) { bi(it.text, path + '.items[' + i + '].text'); });
        bi(q.wrongFeedback, path + '.wrongFeedback');
      } else if (q.type === 'numeric') {
        if (typeof q.answer !== 'number' || !isFinite(q.answer)) err(path + '.answer', 'must be a finite number');
        if (q.tolerance !== undefined && !(typeof q.tolerance === 'number' && q.tolerance >= 0)) err(path + '.tolerance', 'must be a number >= 0');
        if (q.unit !== undefined) bi(q.unit, path + '.unit');
        bi(q.wrongFeedback, path + '.wrongFeedback');
        if (q.commonErrors !== undefined && arr(q.commonErrors, path + '.commonErrors')) {
          q.commonErrors.forEach(function (c, i) {
            if (typeof c.value !== 'number') err(path + '.commonErrors[' + i + '].value', 'must be a number');
            bi(c.feedback, path + '.commonErrors[' + i + '].feedback');
          });
        }
      } else if (q.type === 'open') {   // free answer in the child's own words: 2–3 key points to tick + a model answer
        if (arr(q.points, path + '.points', 2, 3)) q.points.forEach(function (pt, i) { bi(pt, path + '.points[' + i + ']', 90); });
        bi(q.model, path + '.model', 280);
      } else if (q.type === 'classify') {
        var ids = {};
        if (arr(q.buckets, path + '.buckets', 2, 4)) q.buckets.forEach(function (b, i) {
          if (typeof b.id !== 'string') err(path + '.buckets[' + i + '].id', 'missing'); else ids[b.id] = true;
          bi(b.label, path + '.buckets[' + i + '].label');
        });
        if (arr(q.items, path + '.items', 4, 8)) q.items.forEach(function (it, i) {
          bi(it.text, path + '.items[' + i + '].text');
          bi(it.feedback, path + '.items[' + i + '].feedback');
          if (!ids[it.bucket]) err(path + '.items[' + i + '].bucket', 'unknown bucket "' + it.bucket + '"');
        });
      }
    }

    if (!lesson || typeof lesson !== 'object') return ['lesson is not an object'];
    var node = nodes[lesson.id];
    // Grade 1: exactly two big answer buttons per question. Grade 2: two to five. Grades 3+: three to five (unchanged).
    var grade = node ? node.grade : null, mcqMin = KL.isEarly(grade) ? 2 : 3, mcqMax = grade === 1 ? 2 : 5;
    if (!node) err('id', 'not found in lessons/manifest.js');
    if (!(lesson.version >= 1)) err('version', 'must be an integer >= 1');
    bi(lesson.summary, 'summary', 160);
    if (arr(lesson.terms, 'terms', 3, 12)) lesson.terms.forEach(function (t, i) {
      bi(t, 'terms[' + i + ']');
      if (t.note !== undefined) bi(t.note, 'terms[' + i + '].note');
    });

    // videos
    if (arr(lesson.videos, 'videos', 2, 6)) {
      var langs = {};
      lesson.videos.forEach(function (v, i) {
        var p = 'videos[' + i + ']';
        bi(v.title, p + '.title');
        if (['vi', 'en'].indexOf(v.lang) < 0) err(p + '.lang', 'must be "vi" or "en"'); else langs[v.lang] = true;
        if (typeof v.source !== 'string' || !v.source) err(p + '.source', 'channel / source name is required');
        if (v.kind === 'video') {
          if (!YT_VIDEO.test(v.url || '')) err(p + '.url', 'must be https://www.youtube.com/watch?v=<id> or https://youtu.be/<id>');
          if (!/^\d{4}-\d{2}-\d{2}$/.test(v.verified || '')) err(p + '.verified', 'kind "video" needs verified: "YYYY-MM-DD" (the day the link was checked with WebSearch/WebFetch)');
        } else if (v.kind === 'search') {
          if (!YT_SEARCH.test(v.url || '')) err(p + '.url', 'must be https://www.youtube.com/results?search_query=...');
        } else err(p + '.kind', 'must be "video" or "search"');
      });
      if (!langs.vi) err('videos', 'needs at least one Vietnamese entry');
      if (!langs.en) err('videos', 'needs at least one English entry');
    }

    var s = lesson.steps;
    if (!s || typeof s !== 'object') { err('steps', 'missing'); return errs; }
    KL.STEPS.forEach(function (name) { if (!s[name]) err('steps.' + name, 'missing'); });
    Object.keys(s).forEach(function (name) { if (KL.STEPS.indexOf(name) < 0) err('steps.' + name, 'unknown step'); });

    // 1 hook
    if (s.hook) {
      bi(s.hook.scenario, 'steps.hook.scenario');
      bi(s.hook.prompt, 'steps.hook.prompt');
      bi(s.hook.reveal, 'steps.hook.reveal');
      if (s.hook.figure !== undefined) figure(s.hook.figure, 'steps.hook.figure');
      if (arr(s.hook.options, 'steps.hook.options', 2, grade === 1 ? 2 : 4)) s.hook.options.forEach(function (o, i) { bi(o.text, 'steps.hook.options[' + i + '].text'); optPic(o, 'steps.hook.options[' + i + ']'); });
      if (s.hook.answer !== undefined && !(s.hook.answer >= 0 && s.hook.options && s.hook.answer < s.hook.options.length)) err('steps.hook.answer', 'must be an index into options');
    }
    // 2 explore
    if (s.explore) {
      bi(s.explore.intro, 'steps.explore.intro');
      widgetName(s.explore.widget, 'steps.explore.widget');
      if (arr(s.explore.tasks, 'steps.explore.tasks', 2, 5)) {
        uniqueIds(s.explore.tasks, 'steps.explore.tasks');
        s.explore.tasks.forEach(function (t, i) { bi(t.text, 'steps.explore.tasks[' + i + '].text'); });
      }
      if (s.explore.phet !== undefined) {
        var ph = s.explore.phet;
        if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(ph.sim || '')) err('steps.explore.phet.sim', 'must be the PhET sim slug, e.g. "build-an-atom"');
        if (['vi', 'en'].indexOf(ph.locale) < 0) err('steps.explore.phet.locale', 'must be "vi" or "en" (checked that the file exists)');
        bi(ph.title, 'steps.explore.phet.title');
        bi(ph.task, 'steps.explore.phet.task');
      }
    }
    // 3 why
    if (s.why) {
      if (arr(s.why.blocks, 'steps.why.blocks', 3, 14)) {
        var nChain = 0, nCheck = 0, checkIds = [];
        s.why.blocks.forEach(function (b, i) {
          var p = 'steps.why.blocks[' + i + ']';
          if (!b || BLOCKS.indexOf(b.type) < 0) { err(p + '.type', 'must be one of ' + BLOCKS.join(', ')); return; }
          if (b.type === 'text') bi(b.text, p + '.text', 420);
          else if (b.type === 'figure') figure(b, p, true);
          else if (b.type === 'callout') { if (CALLOUTS.indexOf(b.kind) < 0) err(p + '.kind', 'must be one of ' + CALLOUTS.join(', ')); bi(b.text, p + '.text', 420); }
          else if (b.type === 'chain') {
            nChain++;
            if (b.title !== undefined) bi(b.title, p + '.title');
            if (arr(b.items, p + '.items', 2, 6)) b.items.forEach(function (it, k) { picItem(it, p + '.items[' + k + ']', 300); });
          } else if (b.type === 'check') { nCheck++; question(b.question, p + '.question', false); if (b.question) checkIds.push(b.question); }
          else if (b.type === 'widget') widgetName(b.widget, p + '.widget');
        });
        if (nChain < 1) err('steps.why.blocks', 'needs at least one "chain" block (reasoning from first principles)');
        if (nCheck < 1) err('steps.why.blocks', 'needs at least one "check" block');
        uniqueIds(checkIds, 'steps.why checks');
      }
    }
    // 4 summary
    if (s.summary) {
      figure(s.summary.figure, 'steps.summary.figure', true);
      if (arr(s.summary.keyPoints, 'steps.summary.keyPoints', 3, 6)) s.summary.keyPoints.forEach(function (k, i) { picItem(k, 'steps.summary.keyPoints[' + i + ']', 200); });
      if (s.summary.links !== undefined && arr(s.summary.links, 'steps.summary.links')) s.summary.links.forEach(function (l, i) {
        if (!nodes[l.lesson]) err('steps.summary.links[' + i + '].lesson', 'unknown lesson "' + l.lesson + '"');
        bi(l.note, 'steps.summary.links[' + i + '].note');
      });
      if (node && s.summary.links) {
        var linked = s.summary.links.map(function (l) { return l.lesson; });
        node.prerequisites.forEach(function (p) { if (linked.indexOf(p) < 0) err('steps.summary.links', 'must explain the link to prerequisite "' + p + '"'); });
      } else if (node && node.prerequisites.length) err('steps.summary.links', 'required because the lesson has prerequisites');
    }
    // 5 practice + 6 apply
    var scored = [];
    if (s.practice && arr(s.practice.questions, 'steps.practice.questions', 4, 8)) {
      s.practice.questions.forEach(function (q, i) { question(q, 'steps.practice.questions[' + i + ']', true); scored.push(q); });
      var kinds = s.practice.questions.map(function (q) { return q && q.kind; });
      if (kinds.indexOf('find-error') < 0) err('steps.practice.questions', 'needs at least one kind "find-error"');
      if (kinds.indexOf('what-if') < 0) err('steps.practice.questions', 'needs at least one kind "what-if"');
      if (kinds.filter(function (k) { return k === 'compute'; }).length > 2) err('steps.practice.questions', 'at most 2 "compute" questions: practice is qualitative');
    }
    if (s.apply) {
      bi(s.apply.intro, 'steps.apply.intro');
      if (s.apply.figure !== undefined) figure(s.apply.figure, 'steps.apply.figure');
      if (s.apply.mission !== undefined) bi(s.apply.mission, 'steps.apply.mission');
      // 2–5 questions, plus at most one own-words question (type 'open'), which is an extra layer and not counted
      var nOpen = Array.isArray(s.apply.questions) ? s.apply.questions.filter(function (q) { return q && q.type === 'open'; }).length : 0;
      if (nOpen > 1) err('steps.apply.questions', 'at most one own-words question (type "open")');
      if (arr(s.apply.questions, 'steps.apply.questions', 2, 5 + Math.min(nOpen, 1))) s.apply.questions.forEach(function (q, i) { question(q, 'steps.apply.questions[' + i + ']', true); scored.push(q); });
    }
    uniqueIds(scored.filter(Boolean), 'scored questions (practice + apply)');
    if (node && node.prerequisites.length && scored.length && !scored.some(function (q) { return q && q.kind === 'connect'; })) {
      err('steps.practice/apply', 'lesson has prerequisites, so at least one question must be kind "connect"');
    }
    // 7 review
    if (s.review && arr(s.review.cards, 'steps.review.cards', 5, 10)) {
      uniqueIds(s.review.cards, 'steps.review.cards');
      s.review.cards.forEach(function (c, i) {
        bi(c.front, 'steps.review.cards[' + i + '].front', 200);
        bi(c.back, 'steps.review.cards[' + i + '].back', 320);
        if (c.figure !== undefined) figure(c.figure, 'steps.review.cards[' + i + '].figure');
      });
    }
    return errs;
  }

  function validateManifest() {
    var errs = [];
    if (!KL.manifest) return ['manifest not defined'];
    KL.nodeOrder.forEach(function (id) {
      var n = KL.nodes[id];
      if (!/^[a-z]\d{1,2}-[a-z0-9-]+$/.test(id)) errs.push(id + ': id must look like "c7-atom"');
      if (!KL.util.isBi(n.title)) errs.push(id + ': title must be bilingual');
      if (!KL.isGrade(n.grade)) errs.push(id + ': grade must be one of ' + KL.GRADES.join(', '));
      if (!KL.SUBJECTS[n.subject]) errs.push(id + ': unknown subject ' + n.subject);
      if (!KL.util.isBi(n.ref)) errs.push(id + ': ref must be bilingual');
      n.prerequisites.forEach(function (p) {
        if (!KL.nodes[p]) errs.push(id + ': unknown prerequisite ' + p);
        else if (KL.nodes[p].grade !== n.grade) errs.push(id + ': prerequisite ' + p + ' is in another grade (use "related")');
        else if (KL.nodeOrder.indexOf(p) > KL.nodeOrder.indexOf(id)) errs.push(id + ': prerequisite ' + p + ' must be listed earlier in the manifest');
      });
      n.related.forEach(function (p) { if (!KL.nodes[p]) errs.push(id + ': unknown related ' + p); });
      try { KL.graph.depth(id); } catch (e) { errs.push(id + ': ' + e.message); }
    });
    return errs;
  }

  KL.validate = { lesson: validateLesson, manifest: validateManifest, Q_TYPES: Q_TYPES, Q_KINDS: Q_KINDS, IMAGE: KL_IMAGE };
})(typeof window !== 'undefined' ? window : globalThis);
