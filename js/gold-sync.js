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
    var expiry = root.setTimeout(function () { controller.abort(); }, analyze ? 85000 : 8000);
    var headers = { Authorization: 'Bearer ' + token };
    if (data) headers['Content-Type'] = 'application/json';
    return root.fetch(origin + path, {
      method: analyze ? 'POST' : (data ? 'PUT' : 'GET'), headers: headers, body: data,
      signal: controller.signal, cache: 'no-store',
      credentials: origin === root.location.origin ? 'same-origin' : 'omit', redirect: 'error'
    }).then(function (response) {
      if (!response.ok) throw new Error('HTTP ' + response.status);
      return data ? null : response.json();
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

  KL.goldSync = { panel: panel };
  KL.store.onChange(schedule);
  root.addEventListener('online', schedule);
  root.addEventListener('pageshow', schedule);
  root.setInterval(function () { if (!root.document.hidden) schedule(); }, 20000);
})(window);
