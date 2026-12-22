/* [Fable] Optional Claude API integration (SPEC.md section 16). OFF unless a parent pastes a key on the Parents page.
 * - The key lives ONLY in localStorage under "kl.ai" on this computer: never in the progress document (kl.v1),
 *   never in exports, achievement codes or logs.
 * - Only anonymous learning data is sent (grade, lesson/question text, wrong choices, counts). Never a name.
 * - Daily call limit + cache. Every feature has a local rule-based fallback, so the app works with no key / no network.
 * Verified against the official docs on 2026-11-28: base URL https://api.anthropic.com, POST /v1/messages,
 * headers x-api-key + anthropic-version + content-type, model id "claude-sonnet-5-5".
 * NOT confirmed by the docs pages we could read: browser (CORS) calls and the "anthropic-dangerous-direct-browser-access"
 * header, and whether a file:// page (origin "null") is accepted. Hence the "test connection" button and start scripts.
 */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {};
  var KEY = 'kl.ai', CACHE = 'kl.ai.cache';
  var DEFAULTS = { key: '', model: 'claude-sonnet-5-5', version: '2023-06-01', workspace: '', gradeExplain: false, dailyLimit: 20, engine: 'auto' };   // engine (family server only): auto = local model first, local, claude
  var URL_ = 'https://api.anthropic.com/v1/messages';

  function be() { if (ai.backend) return ai.backend; try { return root.localStorage || null; } catch (e) { return null; } }
  function read(k, dflt) { try { var raw = be() && be().getItem(k); return raw ? JSON.parse(raw) : dflt; } catch (e) { return dflt; } }
  function write(k, v) { try { if (be()) be().setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } }
  function hash(str) { var h = 5381; for (var i = 0; i < str.length; i++) h = ((h << 5) + h + str.charCodeAt(i)) >>> 0; return h.toString(36); }
  function fail(code, vi, en) { var e = new Error(en); e.code = code; e.bi = { vi: vi, en: en }; return e; }

  var ai = {
    backend: null, fetch: null, URL: URL_, DEFAULTS: DEFAULTS,

    settings: function () { var s = read(KEY, {}), out = {}; Object.keys(DEFAULTS).forEach(function (k) { out[k] = s[k] === undefined ? DEFAULTS[k] : s[k]; }); return out; },
    save: function (patch) { var s = ai.settings(); Object.keys(patch).forEach(function (k) { if (k in DEFAULTS) s[k] = patch[k]; }); return write(KEY, s); },
    clearKey: function () { ai.save({ key: '' }); try { be().removeItem(CACHE); be().removeItem('kl.ai.child'); } catch (e) { /* ignore */ } },
    /** Hosted family mode: the Claude key lives in a text file on the server and calls go through /api/ai. */
    hosted: function () { return !!(KL.family && KL.family.hosted); },
    configured: function () { return ai.hosted() ? !!KL.family.ai : !!ai.settings().key; },
    /** "sk-ant-...abcd" style display; the full key is never rendered back. */
    maskedKey: function () { var k = ai.settings().key; return k ? k.slice(0, 7) + '…' + k.slice(-4) : ''; },

    usage: function () {
      var c = read(CACHE, {}), day = KL.util.dayKey(KL.now());
      if (c.day !== day) { c = { day: day, count: 0, items: c.items || {} }; }
      if (!c.items) c.items = {};
      return c;
    },

    /** Low-level call. opts: { system, user, maxTokens, cacheKey?, noCount? }. Resolves to the text. Rejects with err.bi (friendly, bilingual). */
    call: function (opts) {
      var s = ai.settings(), f = ai.fetch || root.fetch;
      if (ai.hosted()) return ai._callServer(opts, f);
      if (!s.key) return Promise.reject(fail('nokey', 'Chưa có API key.', 'No API key set.'));
      if (!f) return Promise.reject(fail('nofetch', 'Trình duyệt này không gọi được mạng.', 'This browser cannot make network calls.'));
      var u = ai.usage();
      if (opts.cacheKey && u.items[opts.cacheKey]) return Promise.resolve(u.items[opts.cacheKey].text);
      if (u.count >= s.dailyLimit) return Promise.reject(fail('limit', 'Hôm nay đã dùng hết ' + s.dailyLimit + ' lượt gọi AI. Mai thử lại nhé.', 'Today\'s limit of ' + s.dailyLimit + ' AI calls is used up. Try again tomorrow.'));
      var headers = { 'content-type': 'application/json', 'x-api-key': s.key, 'anthropic-version': s.version, 'anthropic-dangerous-direct-browser-access': 'true' };
      if (s.workspace) headers['anthropic-workspace-id'] = s.workspace;
      var body = { model: s.model, max_tokens: opts.maxTokens || 700, system: opts.system, messages: [{ role: 'user', content: opts.user }] };
      u.count++; write(CACHE, u);
      return f(URL_, { method: 'POST', headers: headers, body: JSON.stringify(body) }).then(function (res) {
        if (!res.ok) {
          return res.json().catch(function () { return {}; }).then(function (j) {
            var detail = j && j.error && j.error.message ? ' (' + String(j.error.message).slice(0, 140) + ')' : '';
            if (res.status === 401 || res.status === 403) throw fail('auth', 'API key không đúng hoặc không có quyền.' + detail, 'The API key is wrong or lacks permission.' + detail);
            if (res.status === 404) throw fail('model', 'Không tìm thấy model "' + s.model + '". Hãy kiểm tra model id.' + detail, 'Model "' + s.model + '" was not found. Check the model id.' + detail);
            if (res.status === 429) throw fail('rate', 'Key đang bị giới hạn tốc độ hoặc hết hạn mức.' + detail, 'The key is rate-limited or out of budget.' + detail);
            throw fail('http', 'Máy chủ AI trả lỗi ' + res.status + '.' + detail, 'The AI server returned error ' + res.status + '.' + detail);
          });
        }
        return res.json().then(function (j) {
          var text = (j.content || []).filter(function (b) { return b.type === 'text'; }).map(function (b) { return b.text; }).join('\n').trim();
          if (!text) throw fail('empty', 'AI không trả về nội dung.', 'The AI returned no text.');
          if (opts.cacheKey) { var c = ai.usage(); c.items[opts.cacheKey] = { t: KL.now().toISOString(), text: text }; var keys = Object.keys(c.items); if (keys.length > 40) delete c.items[keys[0]]; write(CACHE, c); }
          return text;
        });
      }, function () {
        throw fail('network', 'Không kết nối được tới máy chủ AI. Kiểm tra mạng. Nếu đang mở app bằng cách bấm đúp file, hãy thử mở bằng start.command (macOS) hoặc start.bat (Windows).',
          'Could not reach the AI server. Check the internet. If you opened the app by double-clicking the file, try start.command (macOS) or start.bat (Windows).');
      });
    },

    _callServer: function (opts, f) {
      var s = ai.settings(), u = ai.usage(), token = KL.family.anyToken();
      if (!KL.family.ai) return Promise.reject(fail('nokey', 'Chưa có API key trên máy chủ. Dán key vào file API-KEY.txt rồi tải lại trang.', 'No API key on the server yet. Paste it into API-KEY.txt and reload.'));
      if (!token) return Promise.reject(fail('auth', 'Cần nhập mã PIN trước.', 'Enter a PIN first.'));
      if (opts.cacheKey && u.items[opts.cacheKey]) return Promise.resolve(u.items[opts.cacheKey].text);
      var localOnly = KL.family.aiLocal && s.engine === 'local';   // the home model costs nothing: no daily quota
      if (!localOnly && u.count >= s.dailyLimit) return Promise.reject(fail('limit', 'Hôm nay đã dùng hết ' + s.dailyLimit + ' lượt gọi AI. Mai thử lại nhé.', 'Today\'s limit of ' + s.dailyLimit + ' AI calls is used up. Try again tomorrow.'));
      if (!localOnly) { u.count++; write(CACHE, u); }
      return f('/api/ai', { method: 'POST', cache: 'no-store', credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token },
        body: JSON.stringify({ system: opts.system, user: opts.user, max_tokens: Math.min(1000, opts.maxTokens || 700), engine: KL.family.aiLocal ? s.engine : 'claude' }) })
        .then(function (res) {
          return res.json().catch(function () { return {}; }).then(function (j) {
            if (res.ok && typeof j.text === 'string') {
              if (opts.cacheKey) { var c = ai.usage(); c.items[opts.cacheKey] = { text: j.text, t: KL.now().toISOString() }; write(CACHE, c); }
              return j.text;
            }
            if (j.error === 'local' || j.error === 'nolocal') throw fail('local', 'AI trong máy chưa trả lời được (Ollama chưa chạy?). Thử lại sau, hoặc chọn "Claude dự phòng" ở trang Bố mẹ.', 'The local AI did not answer (is Ollama running?). Try again later or allow the Claude fallback on the Parents page.');
            if (j.error === 'nokey') throw fail('nokey', 'Chưa có API key trên máy chủ. Dán key vào file API-KEY.txt.', 'No API key on the server yet.');
            if (j.error === 'auth') throw fail('auth', 'API key trong file API-KEY.txt không đúng hoặc hết hạn.', 'The API key in API-KEY.txt is wrong or expired.');
            if (res.status === 429 || j.error === 'rate' || j.error === 'limit') throw fail('rate', 'AI đang bận hoặc đã dùng hết lượt hôm nay. Thử lại sau.', 'The AI is busy or today\'s calls are used up. Try later.');
            if (res.status === 401) throw fail('auth', 'Cần nhập lại mã PIN.', 'Enter the PIN again.');
            throw fail('http', 'Máy chủ AI trả lỗi ' + res.status + '.', 'The AI server returned error ' + res.status + '.');
          });
        }, function () { throw fail('net', 'Không kết nối được máy chủ.', 'Cannot reach the server.'); });
    },

    /** The AI's friendly note for the child lives under its own key so the result cache can never evict it. */
    setChildAdvice: function (pid, text) { var m = read('kl.ai.child', {}); m[pid] = { t: KL.now().toISOString(), text: String(text).slice(0, 600) }; write('kl.ai.child', m); },
    childAdvice: function (pid) { return read('kl.ai.child', {})[pid] || null; },
    /** Remove the learners' names from free text before it leaves the computer. */
    scrub: function (text) {
      var out = String(text);
      try { KL.store.profiles().forEach(function (p) { p.name.split(/\s+/).concat([p.name]).forEach(function (w) { if (w.length >= 2) out = out.split(w).join('[tên]'); }); }); } catch (e) { /* no store in some tests */ }
      return out;
    },

    testConnection: function () { return ai.call({ system: 'Reply with the single word OK.', user: 'ping', maxTokens: 10 }); },

    /** Anonymous snapshot of one learner for the model. No name, no dates beyond "days ago". */
    payload: function (profile) {
      var G = KL.guard, sm = G.summary(profile), rd = G.radar(profile), skills = {};
      G.SKILLS.forEach(function (s) { skills[s.id] = rd[s.id].score == null ? null : Math.round(rd[s.id].score * 100); });
      return { grade: profile.grade,
        effort: { blindClickRate: sm.fastRate == null ? null : Math.round(sm.fastRate * 100), understoodAnalysisFirstTime: sm.gateRate == null ? null : Math.round(sm.gateRate * 100), mistakesRepaired: sm.fixedRate == null ? null : Math.round(sm.fixedRate * 100) },
        skillsPercent: skills,
        mistakes: G.groups(profile).filter(function (g) { return G.findQuestion(g.lesson, g.q); }).slice(0, 12).map(function (g) {   // skip a lesson that could not be loaded
          var hit = G.findQuestion(g.lesson, g.q), q = hit.q;
          return { lessonId: g.lesson, lesson: KL.sourceNode(g.lesson).title.vi, step: g.step, question: (q ? q.prompt : hit.card.front).vi, timesWrong: g.count, notRepaired: g.open, blindClicks: g.fast,
            wrongChoices: q && q.options ? Object.keys(g.opts).filter(function (i) { return G.optionOf(q, i); }).map(function (i) { return G.optionOf(q, i).text.vi; }) : [] };
        }) };
    },

    /** Rule-based analysis, always available. Same shape as the AI result. */
    localAnalysis: function (profile) {
      var G = KL.guard, sm = G.summary(profile), rd = G.radar(profile), weak = G.weakest(rd), lessons = G.byLesson(profile).slice(0, 3);
      var causes = [], actions = [];
      if (sm.fastRate != null && sm.fastRate > 0.15) { causes.push('Hay bấm trước khi đọc hết câu hỏi (' + Math.round(sm.fastRate * 100) + '% lượt bấm).'); actions.push('Ngồi cạnh con 10 phút, yêu cầu con đọc to câu hỏi rồi mới chọn.'); }
      if (sm.gateRate != null && sm.gateRate < 0.6) { causes.push('Đọc lướt phần phân tích khi sai (chỉ ' + Math.round(sm.gateRate * 100) + '% lần hiểu ngay).'); actions.push('Khi con sai, nhờ con kể lại bằng lời vì sao lựa chọn đó sai.'); }
      if (weak && weak !== 'care') { var sk = G.SKILLS.filter(function (s) { return s.id === weak; })[0]; causes.push('Kĩ năng yếu nhất hiện tại: ' + sk.vi + ' (' + Math.round(rd[weak].score * 100) + '%).'); }
      lessons.forEach(function (L) { if (L.open) actions.push('Cho con bấm "Luyện lại" bài "' + KL.sourceNode(L.lesson).title.vi + '" (còn ' + L.open + ' lỗi chưa sửa).'); });
      if (!causes.length) causes.push(lessons.length ? 'Chưa thấy khuôn mẫu rõ; lỗi rải ở vài câu riêng lẻ.' : 'Chưa đủ dữ liệu để nhận định.');
      while (actions.length < 3) actions.push(['Giữ nhịp học ngắn mỗi ngày thay vì dồn một buổi dài.', 'Làm một nhiệm vụ "Thử ở nhà" cùng con trong tuần này.', 'Ôn thẻ ghi nhớ đúng ngày app nhắc.'][actions.length % 3]);
      return { source: 'local', parent: { rootCauses: causes.slice(0, 3), actions: actions.slice(0, 3), reviewLessons: lessons.map(function (L) { return KL.sourceNode(L.lesson).title.vi; }) },
        child: lessons.length ? 'Con đã rất cố gắng. Tuần này mình sửa lại bài "' + KL.sourceNode(lessons[0].lesson).title.vi + '" nhé: đọc chậm câu hỏi, và khi sai thì đọc kĩ phần phân tích.' : 'Con đang làm tốt. Cứ đọc kĩ câu hỏi rồi mới chọn nhé!' };
    },

    /** AI analysis of the mistake log. Falls back to localAnalysis on any failure. Resolves { source, parent:{rootCauses,actions,reviewLessons}, child, error? }. */
    analyze: function (profile) {
      var local = ai.localAnalysis(profile);
      if (!ai.configured()) return Promise.resolve(local);
      var data = JSON.stringify(ai.payload(profile));
      var system = 'Bạn là chuyên gia sư phạm khoa học và toán. Bạn nhận dữ liệu học tập ẩn danh của MỘT học sinh Việt Nam (lớp ghi trong dữ liệu) từ một app học theo kiểu hiểu bản chất. ' +
        'Chỉ dựa vào dữ liệu được đưa, không bịa. Các con số phần trăm kĩ năng là do app tính: KHÔNG được sửa hay tự đưa ra con số khác. ' +
        'Trả lời bằng tiếng Việt, DUY NHẤT một đối tượng JSON, không có chữ nào ngoài JSON, đúng dạng: ' +
        '{"rootCauses":["tối đa 3 nhận định ngắn về ngộ nhận hoặc thói quen gốc"],"actions":["đúng 3 việc bố mẹ nên làm tuần này, cụ thể"],"reviewLessons":["tên bài nên ôn, lấy từ dữ liệu"],"child":"2-3 câu lời khuyên thân thiện, khích lệ, nói trực tiếp với học sinh và gọi học sinh là con"} ' +
        'Viết tiếng Việt tự nhiên như người Việt nói với trẻ, không văn dịch từ tiếng Anh: câu ngắn, mỗi câu một ý, từ ngữ quen thuộc, dùng đúng thuật ngữ SGK Kết nối tri thức và giải thích bằng lời thường. Phần child phải hợp với tuổi của học sinh (lớp 3 là 8 tuổi, lớp 7 là 12 tuổi).';
      return ai.call({ system: system, user: data, maxTokens: 900, cacheKey: 'an:' + hash(data) }).then(function (text) {
        var m = text.match(/\{[\s\S]*\}/), j = JSON.parse(m ? m[0] : text);
        var arr = function (x) { return Array.isArray(x) ? x.filter(function (s) { return typeof s === 'string' && s.trim(); }).map(function (s) { return s.trim().slice(0, 400); }) : []; };
        var out = { source: 'ai', parent: { rootCauses: arr(j.rootCauses).slice(0, 3), actions: arr(j.actions).slice(0, 3), reviewLessons: arr(j.reviewLessons).slice(0, 5) }, child: typeof j.child === 'string' ? j.child.trim().slice(0, 600) : local.child };
        if (!out.parent.actions.length) throw new Error('bad shape');
        return out;
      }).catch(function (e) { local.error = e.bi || { vi: 'AI trả lời không đúng định dạng; đang dùng phân tích cục bộ.', en: 'The AI reply was malformed; showing the local analysis.' }; return local; });
    },

    /** Optional: short feedback on the child's own 1-2 sentence explanation of why their choice was wrong. Resolves text or rejects. */
    /** Type 'open' questions: comment on the child's own answer against the author's key points (never a score). */
    gradeOpen: function (ctx) {
      var system = 'Bạn là giáo viên kiên nhẫn. Học sinh lớp ' + ctx.grade + ' vừa tự trả lời một câu hỏi bằng lời của mình. ' +
        'Hãy phản hồi tối đa 3 câu ngắn, nói trực tiếp với học sinh và gọi học sinh là "con". ' +
        'Câu 1: khen MỘT ý chính mà câu trả lời của con thật sự có (so từng ý chính với đúng chữ con viết). Nếu con chưa có ý chính nào đúng, chỉ khen con đã chịu khó tự viết, KHÔNG khen nội dung. ' +
        'Câu 2–3: nếu con viết sai điều gì thì nói nhẹ nhàng chỗ sai; rồi gợi ý MỘT ý chính con còn thiếu. Không nhắc ý con chưa viết như thể con đã viết. ' +
        'Viết tiếng Việt tự nhiên như người Việt nói với trẻ, câu ngắn, từ quen thuộc, đúng thuật ngữ SGK Kết nối tri thức. Không chấm điểm. Chỉ dựa vào các ý chính và câu mẫu được cung cấp. Viết văn bản thuần (viết hoa đầu câu như bình thường), không dùng dấu ** hay ký hiệu định dạng, không quá 60 từ.';
      var user = JSON.stringify({ question: ctx.question, keyPoints: ctx.points, modelAnswer: ctx.model, studentAnswer: ai.scrub(String(ctx.text).slice(0, 600)) });
      return ai.call({ system: system, user: user, maxTokens: 220 });
    },
    gradeExplanation: function (ctx) {
      var system = 'Bạn là giáo viên kiên nhẫn. Học sinh lớp ' + ctx.grade + ' vừa chọn sai, đã đọc phần phân tích, rồi tự giải thích lại bằng lời vì sao lựa chọn của mình sai. ' +
        'Hãy phản hồi tối đa 2 câu ngắn, nói trực tiếp với học sinh và gọi học sinh là "con": cho con biết con đã nắm được ý chính chưa, thiếu ý nào thì bổ sung một ý. ' +
        'Viết tiếng Việt tự nhiên như người Việt nói với trẻ, không văn dịch từ tiếng Anh: câu ngắn, mỗi câu một ý, từ ngữ quen thuộc, dùng đúng thuật ngữ SGK Kết nối tri thức và giải thích bằng lời thường. ' +
        'TUYỆT ĐỐI KHÔNG nói ra đáp án đúng hay lý do đúng của câu hỏi (con sẽ phải tự chọn lại): chỉ nói lựa chọn của con sai ở đâu và gợi con nghĩ theo hướng nào. ' +
        'Chỉ khen điều con thật sự viết. Nếu con viết "không biết" hoặc quá ngắn, không khen nội dung: chỉ động viên và gợi con đọc lại phần phân tích. ' +
        'Chỉ dựa vào phần phân tích được cung cấp. Viết văn bản thuần (viết hoa đầu câu như bình thường), không dùng dấu ** hay ký hiệu định dạng.';
      var user = JSON.stringify({ question: ctx.question, chosenWrong: ctx.chosen, analysis: ctx.analysis, studentExplanation: ai.scrub(String(ctx.text).slice(0, 400)) });
      return ai.call({ system: system, user: user, maxTokens: 160 });
    }
  };

  KL.ai = ai;
})(typeof window !== 'undefined' ? window : globalThis);
