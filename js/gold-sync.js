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

  function request(origin, path, token, data, analyze) {
    var controller = new AbortController();
    var expiry = root.setTimeout(function () { controller.abort(); }, analyze ? 85000 : (path.startsWith('/api/progress/') ? 25000 : 8000));
    var headers = { Authorization: 'Bearer ' + token };
    if (data) headers['Content-Type'] = 'application/json';
    return root.fetch(origin + path, {
      method: analyze ? 'POST' : (data ? 'PUT' : 'GET'), headers: headers, body: data,
      signal: controller.signal, cache: 'no-store',
      credentials: origin === root.location.origin ? 'same-origin' : 'omit', redirect: 'error'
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
          card.appendChild(labels(progress + ' Vàng' + state, progress + ' Gold' + stateEn, 'p'));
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
      if (next.kidToken && !next.parentToken) publish().then(function (ok) {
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
      h('option', { value: 'claude', text: 'Claude API' }),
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

  var PROGRESS_FIELDS = ['unlockAll', 'lessons', 'cards', 'days', 'log', 'guard', 'mistakes', 'badges', 'pending', 'drill'];

  function profileData(profile) {
    return Object.fromEntries(PROGRESS_FIELDS.map(function (key) { return [key, profile[key]]; }));
  }

  async function fingerprint(data) {
    var digest = await root.crypto.subtle.digest('SHA-256', new TextEncoder().encode(JSON.stringify(data)));
    return Array.from(new Uint8Array(digest), function (byte) { return byte.toString(16).padStart(2, '0'); }).join('');
  }

  function progressPanel(profileId) {
    var storage = root.localStorage, base = KEY + '.progress.' + profileId;
    var status = h('p', { role: 'status' }), buttons = [];
    var path = '/api/progress/' + profileId;
    function message(vi, en) { ui.clear(status).appendChild(labels(vi, en, 'span')); }

    function currentData() {
      var local = profileData(KL.store.profile(profileId));
      var stored = JSON.parse(storage.getItem(KL.store.KEY));
      if (stored && stored.updatedAt !== KL.store.state.updatedAt) {
        throw new Error('stale-tab');
      }
      return local;
    }

    function latestBackup() { return storage.getItem(base + '.backup'); }
    function downloadBackup() {
      var text = latestBackup();
      if (!text) { message('Chưa có bản dự phòng trên máy này.', 'No previous copy on this device.'); return; }
      var url = URL.createObjectURL(new Blob([text], { type: 'application/json' }));
      var link = h('a', { href: url, download: 'smartlearn-truoc-khi-nhan.json' });
      root.document.body.appendChild(link);
      link.click();
      link.remove();
      root.setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    }

    async function transfer(upload) {
      var settings = config();
      if (settings.profile !== profileId || !settings.kidToken || settings.origin !== root.location.origin) {
        message('Cần mã thiết bị của hồ sơ này trong trang Bố mẹ.', 'Set up this learner’s device token in the parent page.');
        return;
      }
      buttons.forEach(function (button) { button.disabled = true; });
      message('Đang kết nối…', 'Connecting…');
      try {
        var local = currentData();
        var persisted = storage.getItem(KL.store.KEY);
        var stamp = JSON.parse(storage.getItem(base)) || { revision: 0 };
        var hash = await fingerprint(local);
        if (upload) {
          var summary = KL.gold.snapshot().profiles.find(function (item) { return item.id === profileId; });
          var saved = await request(settings.origin, path, settings.kidToken, JSON.stringify({
            revision: stamp.revision, profile: local, summary: summary
          }));
          storage.setItem(base, JSON.stringify({ revision: saved.revision, hash: hash }));
          message('Đã gửi. Sang thiết bị kia và chọn Nhận tiến độ.', 'Saved. On the other device, choose Receive progress.');
          return;
        }
        var remote = await request(settings.origin, path, settings.kidToken);
        if (!remote.profile) { message('Máy chủ chưa có tiến độ. Hãy gửi từ máy đang học trước.', 'Nothing saved yet. Send from the learning device first.'); return; }
        if (hash !== await fingerprint(currentData()) || persisted !== storage.getItem(KL.store.KEY)) {
          throw new Error('stale-tab');
        }
        var hasLearning = Object.keys(local.lessons).length || Object.keys(local.cards).length ||
          Object.keys(local.days).length || Object.keys(local.badges).length || local.mistakes.length || local.log.length;
        if (hash !== stamp.hash && hasLearning && !root.confirm(KL.i18n.plain({
          vi: 'Máy này có dữ liệu chưa gửi. Nhận bản từ máy chủ và giữ bản hiện tại để tải lại?',
          en: 'This device has unsent changes. Receive the server copy and keep the current copy for download?'
        }))) {
          message('Đã giữ tiến độ trên máy này.', 'The local progress was kept.'); return;
        }
        var previous = KL.store.exportJSON();
        storage.setItem(base + '.backup', previous);
        var state = JSON.parse(previous);
        Object.assign(state.profiles[profileId], profileData(remote.profile));
        var next = KL.store.normalize(state);
        var receivedHash = await fingerprint(profileData(next.profiles[profileId]));
        if (hash !== await fingerprint(currentData()) || persisted !== storage.getItem(KL.store.KEY)) {
          throw new Error('stale-tab');
        }
        storage.setItem(KL.store.KEY, JSON.stringify(next));
        KL.store.state = next;
        storage.setItem(base, JSON.stringify({ revision: remote.revision, hash: receivedHash }));
        KL.app.route();
        var newStatus = root.document.querySelector('[data-view="device-progress"] [role="status"]');
        if (newStatus) newStatus.appendChild(labels('Đã nhận tiến độ. Mở bài để học tiếp.',
          'Progress received. Open a lesson to continue.', 'span'));
      } catch (e) {
        if (e.message === 'HTTP 409') {
          message('Máy chủ đã có bản khác. Dữ liệu hai bên vẫn giữ nguyên. Hãy kiểm tra trước khi nhận bản mới.',
            'The server has a different version. Both copies are unchanged. Check before receiving.');
        } else if (e.message === 'stale-tab') {
          message('Tiến độ vừa thay đổi. Tải lại trang trước khi thử lại.', 'Progress changed. Reload before retrying.');
        } else {
          message('Chưa chuyển được tiến độ. Kiểm tra kết nối, mã thiết bị và dung lượng trình duyệt.',
            'Could not transfer progress. Check your connection, device token and browser storage.');
        }
      } finally {
        buttons.forEach(function (button) { button.disabled = false; });
      }
    }

    function action(vi, en, id, click) {
      return h('button.btn', { type: 'button', 'data-act': id, onclick: click }, labels(vi, en, 'span'));
    }
    buttons = [
      action('Gửi tiến độ', 'Send progress', 'progress-push', function () { return transfer(true); }),
      action('Nhận tiến độ', 'Receive progress', 'progress-pull', function () { return transfer(false); }),
      action('Tải bản trước khi nhận', 'Download previous copy', 'progress-backup', downloadBackup)
    ];
    return h('section.card', { 'data-view': 'device-progress' }, [
      labels('Học tiếp trên máy khác', 'Continue on another device', 'h2'),
      labels('Gửi khi học xong ở máy này. Nhận trước khi bắt đầu ở máy kia.',
        'Send when you finish here. Receive before starting on the other device.', 'p'),
      h('div.row', null, buttons), status
    ]);
  }

  var showHome = KL.views.home;
  KL.views.home = function (main) {
    showHome(main);
    var active = KL.store.active(), settings = config();
    if (root.location.protocol !== 'https:' || settings.origin !== root.location.origin ||
        !settings.kidToken || !active || active.id !== settings.profile) return;
    var home = main.querySelector('.home');
    home.insertBefore(progressPanel(active.id), home.firstChild);
  };

  KL.goldSync = { panel: panel };
  KL.store.onChange(schedule);
  root.addEventListener('online', schedule);
  root.addEventListener('pageshow', schedule);
  root.setInterval(function () { if (!root.document.hidden) schedule(); }, 20000);
})(window);
