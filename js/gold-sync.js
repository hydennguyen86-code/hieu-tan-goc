/* Optional transport for daily summaries. Core lessons continue to work offline. */
(function (root) {
  'use strict';
  var KL = root.KL, ui = KL.ui, h = ui.h, bi = ui.bi;
  var KEY = 'kl.goldSync.v1', profiles = ['p7', 'p3'];
  var timer, sending = false, pending = false, sent = '', revision = 0;

  function config() {
    try { return JSON.parse(root.localStorage.getItem(KEY)) || {}; } catch (e) { return {}; }
  }

  function endpoint(value) {
    var url = new URL(value);
    if (url.protocol !== 'https:' || (url.origin !== root.location.origin && !url.hostname.endsWith('.ts.net')) ||
        url.username || url.password || url.pathname !== '/' || url.search || url.hash) {
      throw new Error('endpoint');
    }
    return url.origin;
  }

  function request(origin, path, token, data, analyze, boot) {
    var controller = new AbortController();
    var expiry = root.setTimeout(function () { controller.abort(); }, boot ? 3500 : analyze ? 85000 : (path.startsWith('/api/progress/') ? 10000 : 8000));
    var headers = { Authorization: 'Bearer ' + token };
    if (data) headers['Content-Type'] = 'application/json';
    return root.fetch(origin + path, {
      method: analyze ? 'POST' : (data ? 'PUT' : 'GET'), headers: headers, body: data,
      signal: controller.signal, cache: 'no-store',
      credentials: origin === root.location.origin ? 'same-origin' : 'omit', redirect: 'error',
      keepalive: Boolean(data && path.startsWith('/api/progress/') && new Blob([data]).size < 60000)
    }).then(function (response) {
      if (!response.ok) throw new Error('HTTP ' + response.status);
      return response.json();
    }).finally(function () { root.clearTimeout(expiry); });
  }

  function schedule() {
    root.clearTimeout(timer);
    timer = root.setTimeout(publish, 750);
  }

  function publish() {
    if (sending) { pending = true; return Promise.resolve(false); }
    var settings = config();
    if (settings.origin === root.location.origin && root.location.protocol === "https:") return Promise.resolve(false);
    if (!settings.origin || !settings.kidToken || profiles.indexOf(settings.profile) < 0 || !KL.gold || !KL.store.state) return Promise.resolve(false);
    var snapshot = KL.gold.snapshot();
    var profile = snapshot.profiles.find(function (item) { return item.id === settings.profile; });
    if (!profile) return Promise.resolve(false);
    var payload = JSON.stringify(profile);
    if (payload === sent) return Promise.resolve(true);
    var current = revision;
    sending = true;
    return request(settings.origin, '/api/gold/' + settings.profile, settings.kidToken, payload).then(function () {
      if (current === revision) sent = payload;
      return true;
    }, function () { return false; }).finally(function () {
      sending = false;
      if (pending) { pending = false; schedule(); }
    });
  }

  function labels(vi, en, tag, cls) { return bi({ vi: vi, en: en }, tag, cls); }

  function panel() {
    if (KL.family && KL.family.hosted) return null;   // hosted family mode: PINs replace the token form
    var settings = config();
    var result = h('div.gold-sync-result');
    var status = h('p.small', { role: 'status' });
    var hosted = root.location.protocol === 'https:';
    var origin = h('input', { type: 'url', required: '', value: settings.origin || (hosted ? root.location.origin : ''), placeholder: 'https://ten-mac.ten-mang.ts.net' });
    var profile = h('select', null, [h('option', { value: '', text: '—' })].concat(profiles.map(function (id) {
      return h('option', { value: id, text: KL.store.profile(id).name });
    })));
    profile.value = settings.profile || '';
    var kid = h('input', { type: 'password', autocomplete: 'off', value: settings.kidToken || '' });
    var parent = h('input', { type: 'password', autocomplete: 'off', value: settings.parentToken || '' });

    function field(vi, en, control) { return h('label.gold-sync-field', null, [labels(vi, en, 'span'), control]); }
    function message(vi, en) { ui.clear(status).appendChild(labels(vi, en, 'span')); }

    function draw(data) {
      var today = KL.gold.snapshot().today;
      var dateSelect = h('input', { type: 'date', value: today, max: today, 'aria-label': KL.i18n.plain({ vi: 'Ngày tổng kết hai máy', en: 'Summary date across Macs' }) });
      var list = h('div');
      function drawDate() {
        ui.clear(list);
        profiles.forEach(function (id) {
          var info = data.profiles.find(function (item) { return item.id === id; });
          var title = h('h3', { text: KL.store.profile(id).name });
          var card = h('section.gold-sync-summary', null, [title]);
          list.appendChild(card);
          if (!info) { card.appendChild(labels('Chưa nhận dữ liệu từ máy này.', 'No data received from this Mac yet.', 'p')); return; }
          var day = info.days[dateSelect.value];
          var medals = day ? day.medals : [];
          var active = day && day.steps + day.reviews + day.lessons + day.answers > 0;
          var target = day && day.target || (dateSelect.value === today ? info.target : null);
          var progress = target ? medals.length + '/' + target : String(medals.length);
          var state = medals.length ? '' : (active ? ' · Có học' : ' · Chưa có hoạt động được gửi');
          var stateEn = medals.length ? '' : (active ? ' · Studied' : ' · No activity received');
          card.appendChild(labels(progress + ' Cúp Vàng' + state, progress + ' gold cups' + stateEn, 'p'));
          if (medals.length) card.appendChild(h('ul', null, medals.map(function (lessonId) {
            return h('li', null, KL.nodes[lessonId] ? bi(KL.nodes[lessonId].title) : lessonId);
          })));
          var stamp = new Date(data.updatedAt[id]);
          if (Number.isFinite(stamp.getTime())) card.appendChild(labels('Cập nhật từ máy lúc ' + stamp.toLocaleString('vi-VN'), 'Last received ' + stamp.toLocaleString('en-GB'), 'small', 'muted'));
        });
      }
      dateSelect.addEventListener('change', drawDate);
      ui.clear(result).appendChild(field('Ngày xem', 'Date', dateSelect));
      result.appendChild(list);
      drawDate();
    }

    var fetchId = 0;
    function refresh() {
      var options = config();
      if (!options.parentToken || !options.origin) return;
      var id = ++fetchId;
      message('Đang tải tổng kết hai máy…', 'Loading the summary from both Macs…');
      request(options.origin, '/api/gold', options.parentToken).then(function (data) {
        if (id !== fetchId) return;
        draw(data);
        message('Đã tải tổng kết.', 'Summary loaded.');
        mirror().then(function (changed) { if (changed && id === fetchId && /^#\/parent/.test(root.location.hash)) KL.app.route(); });
      }).catch(function () {
        if (id === fetchId) message('Chưa tải được tổng kết. Kiểm tra Tailscale, máy nhận và mã Bố mẹ.', 'Could not load the summary. Check Tailscale, the relay Mac and the parent token.');
      });
    }

    var form = h('form.gold-sync-form', { onsubmit: function (event) {
      event.preventDefault();
      var next;
      try {
        next = { origin: endpoint(origin.value.trim()), profile: profile.value, kidToken: kid.value.trim(), parentToken: parent.value.trim() };
        if (Boolean(next.kidToken) !== Boolean(next.profile) || !(next.kidToken || next.parentToken)) throw new Error('config');
        root.localStorage.setItem(KEY, JSON.stringify(next));
      } catch (e) {
        message('Dùng địa chỉ HTTPS của trang này hoặc của Tailscale. Chọn hồ sơ cùng mã máy bé, hoặc nhập mã Bố mẹ.', 'Use this site’s HTTPS address or a Tailscale address. Select a profile with its child token, or enter the parent token.');
        return;
      }
      fetchId++;
      ui.clear(result);
      revision++;
      sent = '';
      message('Đã lưu cấu hình trên trình duyệt này.', 'Settings saved in this browser.');
      if (next.kidToken && next.origin === root.location.origin) { scheduleProgress(0); if (next.parentToken) refresh(); }
      else if (next.kidToken && !next.parentToken) publish().then(function (ok) {
        message(ok ? 'Đã gửi tổng kết của bé.' : 'Chưa gửi được. App sẽ thử lại khi đang mở.', ok ? 'Child summary sent.' : 'Unable to send yet. The app retries while open.');
      });
      else { schedule(); refresh(); }
    } }, [
      field('Địa chỉ nhận tổng kết', 'Summary server address', origin),
      field('Hồ sơ gửi từ máy này', 'Profile reported by this Mac', profile),
      field('Mã máy bé', 'Child token', kid), field('Mã Bố mẹ', 'Parent token', parent),
      h('button.btn', { type: 'submit' }, labels('Lưu và kết nối', 'Save and connect', 'span')),
      h('button.btn', { type: 'button', onclick: refresh }, labels('Tải tổng kết', 'Refresh summary', 'span')),
      h('button.btn', { type: 'button', onclick: function () {
        try { root.localStorage.removeItem(KEY); } catch (e) { return; }
        fetchId++;
        revision++;
        sent = '';
        origin.value = profile.value = kid.value = parent.value = '';
        ui.clear(result);
        message('Đã ngắt kết nối trên trình duyệt này.', 'Disconnected in this browser.');
      } }, labels('Ngắt kết nối', 'Disconnect', 'span'))
    ]);
    var analysis = h('div', { role: 'status' });
    var provider = h('select', null, [
      h('option', { value: 'claude', text: 'Claude API · Sonnet 5.5' }),
      h('option', { value: 'openrouter', text: 'OpenRouter' }),
      h('option', { value: 'ollama', text: 'Ollama · Local' })
    ]);
    var analyzeButton = h('button.btn', { type: 'button', onclick: function () {
      var current = config();
      if (!current.parentToken || current.origin !== root.location.origin) {
        ui.clear(analysis).appendChild(labels('Lưu mã Bố mẹ cho trang này trước.', 'Save the parent token for this site first.', 'p'));
        return;
      }
      analyzeButton.disabled = true;
      ui.clear(analysis).appendChild(labels('Đang tạo tổng kết…', 'Preparing the report…', 'p'));
      request(current.origin, '/api/analysis?provider=' + provider.value, current.parentToken, undefined, true).then(function (report) {
        ui.clear(analysis).appendChild(h('p', { text: report.summary }));
        analysis.appendChild(h('ul', null, report.actions.map(function (item) { return h('li', { text: item }); })));
      }).catch(function (error) {
        ui.clear(analysis).appendChild(error.message === 'HTTP 409'
          ? labels('Chưa có hoạt động được gửi trong bảy ngày gần đây.', 'No recent activity has reached the server.', 'p')
          : labels('Chưa có tổng hợp AI. Kiểm tra mã Bố mẹ và cấu hình dịch vụ AI trên máy chủ.', 'No AI report yet. Check the parent token and AI settings on the server.', 'p'));
      }).finally(function () { analyzeButton.disabled = false; });
    } }, labels('Tổng hợp 7 ngày bằng AI', 'AI seven-day summary', 'span'));
    if (settings.parentToken) refresh();
    return h('details.gold-sync', { open: settings.parentToken ? true : null }, [
      h('summary', null, hosted ? labels('Tổng kết từ các máy', 'Summary from connected devices', 'span') :
        labels('Tổng kết hai máy qua Tailscale', 'Two-Mac summary via Tailscale', 'span')),
      form, status, result, hosted ? h('div', null, [
        field('Dịch vụ AI', 'AI provider', provider),
        labels('Claude và OpenRouter nhận số liệu tổng hợp theo lớp. Chọn Ollama để xử lý trên máy chủ gia đình.',
          'Claude and OpenRouter receive aggregate figures by grade. Choose Ollama for processing on your own server.', 'p'),
        analyzeButton, analysis
      ]) : null
    ]);
  }

  var PROGRESS_FIELDS = ['unlockAll', 'lessons', 'cards', 'days', 'log', 'guard', 'mistakes', 'badges', 'pending', 'drill', 'mock', 'today'];
  var progressTimer, inProgress, again = false, uiState = 'idle';

  function profileData(profile) {
    var result = Object.fromEntries(PROGRESS_FIELDS.map(function (key) { return [key, profile[key]]; }));
    result.guard = Object.fromEntries(Object.entries(result.guard || {}).filter(function (pair) { return pair[1] !== 0; }));
    return result;
  }

  /** Opening the home page alone adds empty containers (today.evidence, mock.exams...): only a stored value counts as learning (0 and false do). */
  function holdsValue(v) {
    if (v == null) return false;
    return typeof v !== 'object' || Object.keys(v).some(function (k) { return holdsValue(v[k]); });
  }
  function hasLearning(profile) {
    return profile.unlockAll || PROGRESS_FIELDS.slice(1).some(function (key) { return holdsValue(profile[key]); });
  }

  // Three-way merge. Keep a lesson, review card or exam attempt atomic: combining
  // two versions of one attempt could create a result the learner never earned.
  function mergeProgress(before, local, remote) {
    if (!before || ![before,local,remote].every(function(p){
      return PROGRESS_FIELDS.every(function(k){ return p[k] != null; }) &&
        Array.isArray(p.log) && Array.isArray(p.mistakes);
    })) return null;
    var same = function (a,b) { return JSON.stringify(a) === JSON.stringify(b); };
    var out = {}, changed = false;
    function choose(b,l,r) {
      if (same(l,r) || same(b,r)) return l;
      if (same(b,l)) return r;
      changed = true;
    }
    function combine(b,l,r,day) {
      var pairs = [];
      new Set(Object.keys(b).concat(Object.keys(l),Object.keys(r))).forEach(function(k){
        var a = b[k], x = l[k], y = r[k], v;
        if(day && x && y && !same(a,x) && !same(a,y)){
          var counts = {};
          if (!Object.keys(x).concat(Object.keys(y),Object.keys(a||{})).every(function(n){
            var start = (a || {})[n] || 0;
            if (!['steps','lessons','reviews'].includes(n) || !Number.isSafeInteger(x[n]) ||
                !Number.isSafeInteger(y[n]) || x[n]<start || y[n]<start) return false;
            counts[n] = x[n]+y[n]-start;
            return true;
          })) changed = true;
          v = counts;
        } else v = choose(a,x,y);
        if (v !== undefined) pairs.push([k,v]);
      });
      return Object.fromEntries(pairs);
    }
    var separateLogs = false;
    ['log','mistakes'].forEach(function(k){
      var b=before[k], l=local[k], r=remote[k];
      if (same(l,r) || same(l,b) || same(r,b)) { out[k]=choose(b,l,r); return; }
      if (!same(l.slice(0,b.length),b) || !same(r.slice(0,b.length),b)) { changed=true; return; }
      var left=l.slice(b.length), right=r.slice(b.length);
      var seen=new Set(left.map(function(e){return JSON.stringify(e);}));
      if (right.some(function(e){return seen.has(JSON.stringify(e));})) { changed=true; return; }
      if(k==='log') separateLogs=true;
      out[k]=b.concat(left.concat(right).sort(function(x,y){return String(x.t).localeCompare(String(y.t));}));
    });
    PROGRESS_FIELDS.forEach(function(k){
      if (k==='log'||k==='mistakes') return;
      if (k==='today') {
        var bt = before.today || {}, lt = local.today || {}, rt = remote.today || {};
        if (lt.labs && rt.labs && !same(bt.labs, lt.labs) && !same(bt.labs, rt.labs)) {
          var prevChanged = changed;
          changed = false;
          var mergedLabs = combine(bt.labs || {}, lt.labs, rt.labs, false);
          var restToday = combine(
            Object.assign({}, bt, { labs: null }),
            Object.assign({}, lt, { labs: null }),
            Object.assign({}, rt, { labs: null }),
            false
          );
          if (!changed) {
            restToday.labs = mergedLabs;
            out.today = restToday;
            changed = prevChanged;
          } else {
            changed = true;
          }
        } else {
          out.today = combine(bt, lt, rt, false);
        }
        return;
      }
      if (['lessons','cards','days','badges','guard','pending','drill','mock'].includes(k)) {
        out[k]=combine(before[k],local[k],remote[k],k==='days' && separateLogs);
      } else out[k]=choose(before[k],local[k],remote[k]);
    });
    return changed ? null : out;
  }

  function remember(storage,key,revision,hash,profile) {
    try { storage.setItem(key,JSON.stringify({revision:revision,hash:hash,baseline:profile})); }
    catch(e) { storage.setItem(key,JSON.stringify({revision:revision,hash:hash})); }
  }

  async function fingerprint(text) {
    var digest = await root.crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
    return Array.from(new Uint8Array(digest), function (byte) { return byte.toString(16).padStart(2, '0'); }).join('');
  }

  function connected() {
    if (KL.family && KL.family.hosted) {
      var active = KL.store.state && KL.store.active(), token = active && KL.family.token(active.id);
      return token ? { origin: root.location.origin, profile: active.id, kidToken: token } : null;
    }
    var settings = config();
    return root.location.protocol === 'https:' && settings.origin === root.location.origin &&
      settings.kidToken && profiles.includes(settings.profile) ? settings : null;
  }

  var messages = {
    idle: ['Tiến độ tự đồng bộ giữa các máy đã kết nối.', 'Progress syncs automatically between linked devices.'],
    sync: ['Đang đồng bộ…', 'Syncing…'],
    saved: ['Tiến độ đã đồng bộ.', 'Progress is synced.'],
    offline: ['Đã giữ trên máy. App sẽ đồng bộ lại khi có mạng.', 'Saved here. The app will sync again when online.'],
    auth: ['Cần nhập lại mã PIN trên máy này.', 'Enter the PIN again on this device.'],
    conflict: ['Hai máy có tiến độ khác nhau. App đã giữ cả hai bản.', 'Both devices have different progress. Both copies were kept.'],
    backupFailed: ['Không lưu được bản sao dự phòng (bộ nhớ đầy). Đã dừng đồng bộ để giữ an toàn dữ liệu — bố mẹ hãy giải phóng dung lượng rồi thử lại.', 'Could not save the recovery backup (storage full). Sync stopped to protect your progress — please free space and try again.'],
    newer: ['Có tiến độ mới trên máy chủ. Về Trang chủ để nhận.', 'New progress is available. Return home to receive it.']
  };
  function needsAction(st) { return st === 'conflict' || st === 'backupFailed'; }
  function paint(state) {
    uiState = state;
    var status = root.document.querySelector('[data-progress-status]');
    if (status) {
      ui.clear(status).appendChild(labels(messages[state][0], messages[state][1], 'span'));
      status.classList.toggle('progress-warn', WARN.indexOf(state) >= 0);
    }
    root.document.querySelectorAll('[data-progress-recovery], [data-progress-keep]').forEach(function (button) {
      button.hidden = !needsAction(state);
    });
    placePanel();
  }

  /** The sync card sits above "Ôn bài / Học bài" while all is well. When the learner must act (two copies differ,
   * PIN needed) it moves to the very top of the home page in warning colours, so it is not missed mid-page. */
  function placePanel() {
    var panel = root.document.querySelector('[data-view="device-progress"]');
    var home = panel && panel.closest('.home');
    if (!home) return;
    var warn = WARN.indexOf(uiState) >= 0;
    panel.classList.toggle('progress-warn-card', warn);
    if (warn) { if (home.firstElementChild !== panel) home.insertBefore(panel, home.firstChild); }
    else {
      var anchor = home.querySelector('.home-top');
      if (anchor && panel.nextElementSibling !== anchor) home.insertBefore(panel, anchor);
    }
  }

  function scheduleProgress(delay) {
    root.clearTimeout(progressTimer);
    progressTimer = root.setTimeout(function () { syncProgress(); }, delay === undefined ? 300 : delay);
  }

  function stampKey(profile) { return KEY + '.progress.' + profile; }

  var queuedOpts = null;
  function hasSavedServerRev(storage, key, rev, remoteText) {
    try {
      var raw = storage.getItem(key);
      if (!raw) return false;
      var parsed = JSON.parse(raw);
      if (!parsed || parsed.revision !== rev) return false;
      if (remoteText != null && parsed.profile && JSON.stringify(profileData(parsed.profile)) !== remoteText) return false;
      return true;
    } catch (e) { return false; }
  }
  function syncProgress(options) {
    options = options || {};
    root.clearTimeout(progressTimer);
    var settings = connected();
    if (!settings || !KL.store.state || !KL.app) return Promise.resolve();
    if (inProgress) {
      if (!options.force) {
        again = true;
        if (options.keepLocal) queuedOpts = Object.assign({}, queuedOpts, { keepLocal: true });
        return inProgress.then(function () { return inProgress || Promise.resolve(); });
      }
      return inProgress.then(function () { return syncProgress(options); });
    }

    var profileId = settings.profile;
    var path = '/api/progress/' + profileId;
    var storage = root.localStorage, base = stampKey(profileId);
    var nextRetryOpts = null;
    function requeueSelf() {
      again = true;
      if (options.force || options.keepLocal) {
        queuedOpts = Object.assign({}, queuedOpts,
          options.force ? { force: true } : {},
          options.keepLocal ? { keepLocal: true } : {});
      }
    }
    inProgress = (async function () {
      try {
        var local = profileData(KL.store.profile(profileId));
        var localText = JSON.stringify(local);
        var persisted = storage.getItem(KL.store.KEY);
        var storedState = JSON.parse(persisted);
        if (storedState && storedState.updatedAt !== KL.store.state.updatedAt) { paint('conflict'); return; }
        var stamp = JSON.parse(storage.getItem(base)) || { revision: 0 };
        var hash = await fingerprint(localText);
        var remote = await request(settings.origin, path, settings.kidToken, null, false, options.boot);
        var current = connected();
        if (!current || current.profile !== profileId || current.kidToken !== settings.kidToken) return;
        var remoteText = remote.profile ? JSON.stringify(profileData(remote.profile)) : null;
        var unchanged = localText === remoteText;
        var newer = remote.revision !== stamp.revision;
        var dirty = stamp.hash ? stamp.hash !== hash : hasLearning(local);
        if (unchanged || (!remote.profile && !dirty) || (!newer && !dirty && !stamp.baseline && !options.force)) {
          remember(storage,base,remote.revision,hash,JSON.parse(localText));
          paint('saved');
          return;
        }
        var remoteData = remote.profile ? profileData(remote.profile) : null;
        var keepLocal = options.keepLocal;
        var merged = null;
        if (dirty && newer && remoteData && !keepLocal && !options.force) {
          // Older clients kept only a hash. A matching server copy can supply that missing base.
          var common = stamp.baseline;
          if (!common && stamp.hash && await fingerprint(remoteText) === stamp.hash) common = remoteData;
          merged = mergeProgress(common, JSON.parse(localText), remoteData);
          if (!merged) {
            var savedServerCopy = hasSavedServerRev(storage, base + '.server', remote.revision, remoteText);
            if (!savedServerCopy) {
              try {
                storage.setItem(base + '.server', JSON.stringify(remote));
                savedServerCopy = true;
              } catch (e) { /* handled fail-closed below */ }
            }
            if (!savedServerCopy) {
              paint('backupFailed');
              return;
            }
            try {
              storage.setItem(base + '.conflict', JSON.stringify({
                at: KL.now().toISOString(), profileId: profileId,
                localRevision: stamp.revision, serverRevision: remote.revision,
                note: { vi: 'Hai máy cùng sửa chung một mục khi ngoại tuyến. Cả hai bản đã được giữ an toàn cho bố mẹ kiểm tra.', en: 'Both devices edited the same item offline. Both copies are kept safely for parents to review.' }
              }));
            } catch (e) { /* server copy is already persisted safely */ }
            paint('conflict');
            return;
          }
          keepLocal = JSON.stringify(merged) === localText;
        }
        if (keepLocal && remoteData) {
          // This device already holds everything on the server (or the learner chose this copy): send it over the
          // server copy instead of stopping at "conflict". The server copy MUST be persisted locally BEFORE overwriting server.
          if (storage.getItem(KL.store.KEY) !== persisted ||
              JSON.stringify(profileData(KL.store.profile(profileId))) !== localText) { requeueSelf(); return; }
          if (!hasSavedServerRev(storage, base + '.server', remote.revision, remoteText)) {
            try {
              storage.setItem(base + '.server', JSON.stringify(remote));
            } catch (e) {
              paint('backupFailed');
              return;
            }
          }
          paint('sync');
          var kept = await request(settings.origin, path, settings.kidToken, JSON.stringify({
            revision: remote.revision, profile: local,
            summary: KL.gold.snapshot().profiles.find(function (item) { return item.id === profileId; })
          }));
          // Always persist stamp for profileId after a successful PUT (keyed by profileId, prevents false conflict next time)
          remember(storage,base,kept.revision,hash,JSON.parse(localText));
          try { storage.removeItem(base + '.conflict'); } catch (e) { /* ignore */ }
          var curAfterKeep = connected();
          if (!curAfterKeep || curAfterKeep.profile !== profileId || curAfterKeep.kidToken !== settings.kidToken) return;
          paint('saved');
          return;
        }
        if ((newer || options.force) && remote.profile) {
          if (dirty && !options.force && !merged) { paint('conflict'); return; }
          var onHome = !root.location.hash || /^#\/(?:home)?$/.test(root.location.hash);
          if (!options.boot && !onHome) { paint('newer'); return; }
          if (JSON.stringify(profileData(KL.store.profile(profileId))) !== localText ||
              storage.getItem(KL.store.KEY) !== persisted) { requeueSelf(); return; }
          var previous = KL.store.exportJSON();
          if (options.force) {
            try {
              storage.setItem(base + '.backup', previous);
            } catch (e) {
              paint('backupFailed');
              return;
            }
          }
          var state = JSON.parse(previous);
          Object.assign(state.profiles[profileId], merged || remoteData);
          var next = KL.store.normalize(state);
          var uploadMerge = merged && JSON.stringify(merged) !== remoteText;
          var receivedHash = await fingerprint(uploadMerge ? remoteText : JSON.stringify(profileData(next.profiles[profileId])));
          if (storage.getItem(KL.store.KEY) !== persisted ||
              JSON.stringify(profileData(KL.store.profile(profileId))) !== localText) { requeueSelf(); return; }
          // Save the combined copy before advancing the base. A failed write must not mark a newer revision as received.
          next.updatedAt = KL.now().toISOString();
          var nextRaw = JSON.stringify(next);
          storage.setItem(KL.store.KEY, nextRaw);
          if (KL.store.adopt) KL.store.adopt(nextRaw, next); else KL.store.state = next;
          remember(storage,base,remote.revision,receivedHash,uploadMerge ? remoteData : profileData(next.profiles[profileId]));
          try { storage.removeItem(base + '.conflict'); } catch (e) { /* ignore */ }
          if (!options.boot) KL.app.route();
          if (uploadMerge) { again=true; paint('sync'); return; }
          paint('saved');
          return;
        }
        if (dirty && !options.force) {
          if (JSON.stringify(profileData(KL.store.profile(profileId))) !== localText ||
              storage.getItem(KL.store.KEY) !== persisted) { again = true; return; }
          paint('sync');
          var summary = KL.gold.snapshot().profiles.find(function (item) { return item.id === profileId; });
          var saved = await request(settings.origin, path, settings.kidToken, JSON.stringify({
            revision: stamp.revision, profile: JSON.parse(localText), summary: summary
          }));
          // Always persist stamp for profileId after a successful PUT (keyed by profileId, prevents false conflict next time)
          remember(storage,base,saved.revision,hash,JSON.parse(localText));
          try { storage.removeItem(base + '.conflict'); } catch (e) { /* ignore */ }
          var curAfterSave = connected();
          if (!curAfterSave || curAfterSave.profile !== profileId || curAfterSave.kidToken !== settings.kidToken) return;
        }
        paint('saved');
      } catch (error) {
        if (error.message === 'HTTP 409' && !options.force && !options.keepLocal && !options.retried) {
          nextRetryOpts = { retried: true };
          again = true;
          return;
        }
        paint(error.message === 'HTTP 409' ? 'conflict' : error.message === 'HTTP 401' || error.message === 'HTTP 404' ? 'auth' : 'offline');
        if (error.message === 'HTTP 401' && KL.family && KL.family.hosted) {
          KL.family.forget(profileId);   // PIN changed or removed on the server: ask for it again
          var active = KL.store.active();
          if (active && active.id === profileId) root.location.hash = '#/';
        }
      }
    })().finally(function () {
      inProgress = null;
      if (again) {
        var mergedOpts = (queuedOpts || nextRetryOpts) ? Object.assign({}, queuedOpts || {}, nextRetryOpts || {}) : undefined;
        again = false;
        nextRetryOpts = null;
        queuedOpts = null;
        syncProgress(mergedOpts);
      }
    });
    return inProgress;
  }

  function syncNow(opts) {
    return syncProgress(opts).then(function drain() {
      if (inProgress) return inProgress.then(drain);
      if (again) { again = false; return syncProgress(opts).then(drain); }
    });
  }

  function syncStatus() {
    var settings = connected();
    var rev = 0;
    if (settings && root.localStorage) {
      try { var s = JSON.parse(root.localStorage.getItem(stampKey(settings.profile))); if (s && typeof s.revision === 'number') rev = s.revision; } catch (e) {}
    }
    return { state: uiState, inProgress: !!inProgress, queued: !!again, revision: rev, profile: settings ? settings.profile : null };
  }

  var WARN = ['conflict', 'auth', 'backupFailed'];
  function progressStatus() { return h('p.small' + (WARN.indexOf(uiState) >= 0 ? '.progress-warn' : ''), { role: 'status', 'data-progress-status': '1' },
    labels(messages[uiState][0], messages[uiState][1], 'span')); }

  function progressPanel(profile) {
    var id = profile.id, storage = root.localStorage;
    var base = stampKey(id);
    var recovery = h('button.btn', { type: 'button', 'data-progress-recovery': '1', hidden: !needsAction(uiState),
      onclick: function () {
        if (root.confirm(KL.i18n.plain({ vi: 'Nhận bản máy chủ và giữ bản hiện tại để tải lại?',
          en: 'Receive the server copy and keep the current copy for download?' }))) syncProgress({ force: true });
      } }, labels('Nhận bản máy chủ', 'Receive server copy', 'span'));
    var keep = h('button.btn.btn-primary', { type: 'button', 'data-progress-keep': '1', hidden: !needsAction(uiState),
      onclick: function () {
        if (root.confirm(KL.i18n.plain({ vi: 'Gửi bản trên máy này lên máy chủ? Bản cũ trên máy chủ vẫn được giữ lại trên máy này.',
          en: 'Send this device’s copy to the server? The old server copy is kept on this device.' }))) syncProgress({ keepLocal: true });
      } }, labels('Giữ bản máy này', 'Keep this device’s copy', 'span'));
    var backup = storage.getItem(base + '.backup');
    var download = backup ? h('button.btn', { type: 'button', onclick: function () {
      var url = URL.createObjectURL(new Blob([backup], { type: 'application/json' }));
      var link = h('a', { href: url, download: 'smartlearn-truoc-khi-nhan.json' });
      root.document.body.appendChild(link);
      link.click();
      link.remove();
      root.setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    } }, labels('Tải bản dự phòng', 'Download previous copy', 'span')) : null;
    var last = Object.keys(profile.lessons).filter(function (lesson) {
      return ((KL.lessonMeta && KL.lessonMeta[lesson]) || KL.lessons[lesson]) && profile.lessons[lesson].status === 'started';
    }).sort(function (left, right) {
      return String(profile.lessons[right].updatedAt).localeCompare(String(profile.lessons[left].updatedAt));
    })[0];
    return h('section.card', { 'data-view': 'device-progress' }, [
      h('div.device-progress-copy', null, [
        labels('Đồng bộ tiến độ', 'Progress sync', 'h2'),
        progressStatus()
      ]),
      h('div.device-progress-actions', null, [
        last ? h('a.btn.btn-primary', { href: '#/lesson/' + last }, [ui.icon('play', 16), bi(KL.nodes[last].title, 'span')]) : null,
        keep, recovery, download
      ])
    ]);
  }

  var showHome = KL.views.home;
  KL.views.home = function (main) {
    showHome(main);
    if (KL.family && KL.family.unreachable) {
      var top = main.querySelector('.home');
      if (top) top.insertBefore(h('section.card.progress-warn-card', { 'data-view': 'family-unreachable', role: 'alert' }, [
        labels('Chưa kết nối được máy chủ. Bài học lúc này chỉ lưu trên máy này, chưa gửi cho bố mẹ.',
          'Cannot reach the server. Learning is only saved on this device for now.', 'p'),
        h('button.btn.btn-primary', { type: 'button', onclick: function () { root.location.reload(); } }, labels('Thử kết nối lại', 'Try again', 'span'))
      ]), top.firstChild);
      root.setTimeout(function () {   // keep the warning first even after other home add-ons insert their cards
        var card = top.querySelector('[data-view="family-unreachable"]');
        if (card && top.firstElementChild !== card) top.insertBefore(card, top.firstChild);
      }, 0);
    }
    var active = KL.store.active(), settings = connected();
    if (!active || !settings || active.id !== settings.profile) return;
    var home = main.querySelector('.home');
    home.insertBefore(progressPanel(active), home.querySelector('.home-top'));
    placePanel();
    root.setTimeout(placePanel, 0);   // other home add-ons insert their cards after this one runs
    scheduleProgress(0);
  };

  var showLesson = KL.views.lesson;
  KL.views.lesson = function (main, params) {
    showLesson(main, params);
    var done = main.querySelector('[data-view="lesson-done"]');
    var active = KL.store.active(), settings = connected();
    if (done && settings && active && settings.profile === active.id) {
      done.appendChild(progressStatus());
      scheduleProgress(0);
    }
  };

  KL.store.onChange(function (_, meta) { if (meta && meta.remoteTab) return; if (connected()) scheduleProgress(); });
  root.addEventListener('online', function () { scheduleProgress(0); });
  root.addEventListener('focus', function () { scheduleProgress(0); });
  root.document.addEventListener('visibilitychange', function () {
    if (!root.document.hidden || connected()) scheduleProgress(0);
  });
  root.setInterval(function () { if (!root.document.hidden && connected()) scheduleProgress(0); }, 12000);

  /* ----- Parent view: a browser holding the parent token receives a read-only copy of the children's progress, so the
   * skills chart, mistake list and AI analysis on the Parents page describe what the children did on THEIR devices.
   * The profile this browser itself reports (child token) is left to syncProgress. Nothing is ever uploaded here. ----- */
  var mirrorKey = KEY + '.mirror.backup', mirroring = null;
  function mirrorTargets() {
    if (KL.family && KL.family.hosted) {
      var parentToken = KL.family.token('parent');
      if (!parentToken || !KL.store.state) return null;
      return { settings: { origin: root.location.origin, parentToken: parentToken },
        ids: KL.store.profiles().map(function (p) { return p.id; }).filter(function (id) { return !KL.family.token(id); }) };
    }
    var settings = config();
    if (root.location.protocol !== 'https:' || settings.origin !== root.location.origin || !settings.parentToken) return null;
    return { settings: settings, ids: profiles.filter(function (id) { return !(settings.kidToken && settings.profile === id); }) };
  }
  function mirror(boot) {
    var plan = mirrorTargets();
    if (!plan || !KL.store.state) return Promise.resolve(false);
    if (mirroring) return mirroring;
    var storage = root.localStorage;
    mirroring = Promise.all(plan.ids.map(function (id) {
      return request(plan.settings.origin, '/api/progress/' + id, plan.settings.parentToken, null, false, boot)
        .then(function (remote) { return { id: id, remote: remote }; }, function (error) {
          if (error.message === 'HTTP 401' && KL.family && KL.family.hosted) KL.family.forget('parent');
          return null;
        });
    })).then(function (rows) {
      var now = mirrorTargets();
      if (!now || now.settings.parentToken !== plan.settings.parentToken) return false;
      var state = JSON.parse(KL.store.exportJSON()), changed = false, hadLocal = false;
      rows.forEach(function (row) {
        if (!row || !row.remote.profile || now.ids.indexOf(row.id) < 0) return;
        var local = profileData(KL.store.profile(row.id));
        if (JSON.stringify(local) === JSON.stringify(profileData(row.remote.profile))) return;
        if (hasLearning(local)) hadLocal = true;
        Object.assign(state.profiles[row.id], profileData(row.remote.profile));
        changed = true;
      });
      if (!changed) return false;
      var next = KL.store.normalize(state);
      if (hadLocal && !storage.getItem(mirrorKey)) storage.setItem(mirrorKey, KL.store.exportJSON());
      next.updatedAt = KL.store.state.updatedAt;
      var mirrorRaw = JSON.stringify(next);
      storage.setItem(KL.store.KEY, mirrorRaw);
      if (KL.store.adopt) KL.store.adopt(mirrorRaw, next); else KL.store.state = next;
      return true;
    }).catch(function () { return false; }).finally(function () { mirroring = null; });
    return mirroring;
  }

  KL.goldSync = { panel: panel, mirror: mirror, mergeProgress: mergeProgress, syncNow: syncNow, status: syncStatus, onOpen: function () {
    return syncProgress({ boot: true }).then(function () { return mirror(true); });
  } };
  KL.store.onChange(function (_, meta) { if (meta && meta.remoteTab) return; schedule(); });
  root.addEventListener('online', schedule);
  root.addEventListener('pageshow', schedule);
  root.setInterval(function () { if (!root.document.hidden) schedule(); }, 20000);
})(window);
