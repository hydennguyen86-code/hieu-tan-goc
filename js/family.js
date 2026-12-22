/* Hosted family mode (served over https by serve-learning.py --family).
 * - The list of learners comes from the server (/api/family): names and grades only, never PINs.
 * - Each learner enters their own PIN once per device; the device then keeps a session token for that learner.
 * - The Parents page of a signed-in learner shows that learner's results only, inside their own account (families who
 *   share the app have no parent account of their own). The manager's parent PIN opens the full page: every learner
 *   (read-only copy of their progress), unlocking, backups, new learners. It is asked on every visit.
 * - Tokens live under their own localStorage key, never in the progress document or its backups.
 * Opened from file:// nothing here changes: the app keeps its offline, per-computer behaviour.
 */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {};
  var KEY = 'kl.family.v1';
  var fam = KL.family = { hosted: false, ai: false, aiLocal: false, learners: [] };   // aiLocal: the server runs a local model (Ollama)

  function read() { try { return JSON.parse(root.localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } }
  function write(v) { try { root.localStorage.setItem(KEY, JSON.stringify(v)); return true; } catch (e) { return false; } }

  fam.token = function (who) { var s = read().sessions || {}; return typeof s[who] === 'string' ? s[who] : null; };
  fam.forget = function (who) { var d = read(); if (d.sessions) { delete d.sessions[who]; write(d); } };
  fam.needsPin = function (pid) { return fam.hosted && !fam.token(pid); };

  function rosterOf(list) {
    return list.map(function (l) { return { id: l.id, name: l.name, grade: l.grade, avatar: KL.gradeAvatar(l.grade) }; });
  }

  /** Called once before the store loads. Resolves when the roster is known (server, else the last cached copy). */
  fam.init = function () {
    if (root.location.protocol !== 'https:' || !root.fetch) return Promise.resolve();
    var controller = new AbortController(), timer = root.setTimeout(function () { controller.abort(); }, 3500);
    return root.fetch('/api/family', { cache: 'no-store', credentials: 'same-origin', signal: controller.signal })
      .then(function (r) { if (!r.ok) { var e = new Error('HTTP ' + r.status); e.status = r.status; throw e; } return r.json(); })
      .then(function (body) {
        if (!body || !Array.isArray(body.learners) || !body.learners.length) throw new Error('roster');
        var d = read(); d.roster = body.learners; d.ai = !!body.ai; d.aiLocal = !!body.aiLocal; write(d);
        return body;
      })
      .catch(function (error) {
        var d = read();
        if (d.roster) return { learners: d.roster, ai: d.ai, aiLocal: d.aiLocal, offline: true };
        // No roster yet and the server did not answer (timeout, network, 5xx): the app falls back to this device
        // only, so say so on the home page. A 404 means the page is not served in family mode: nothing to warn.
        if (error && error.status !== 404) fam.unreachable = true;
        return null;
      })
      .then(function (body) {
        root.clearTimeout(timer);
        if (!body) return;
        fam.hosted = true; fam.ai = !!body.ai; fam.aiLocal = !!body.aiLocal; fam.learners = body.learners;
        KL.store.roster = rosterOf(body.learners);
        KL.store.rosterNames = true;
      });
  };

  /** Resolves { ok:true } or { ok:false, code:'wrong'|'locked'|'offline'|'unknown', left?, minutes? }. */
  fam.login = function (who, pin) {
    return root.fetch('/api/login', { method: 'POST', cache: 'no-store', credentials: 'same-origin',
      headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ who: who, pin: String(pin) }) })
      .then(function (r) {
        return r.json().catch(function () { return {}; }).then(function (body) {
          if (r.ok && typeof body.token === 'string') {
            var d = read(); d.sessions = d.sessions || {}; d.sessions[who] = body.token; write(d);
            return { ok: true };
          }
          if (r.status === 401) return { ok: false, code: 'wrong', left: body.left };
          if (r.status === 423) return { ok: false, code: 'locked', minutes: Math.max(1, Math.ceil((body.seconds || 60) / 60)) };
          if (r.status === 404) return { ok: false, code: 'unknown' };
          return { ok: false, code: 'offline' };
        });
      }, function () { return { ok: false, code: 'offline' }; });
  };

  /** Any session this device holds, preferring the active learner (used for AI calls through the server). */
  fam.anyToken = function () {
    var p = KL.store && KL.store.active();
    return (p && fam.token(p.id)) || fam.token('parent') || Object.keys(read().sessions || {}).map(fam.token).filter(Boolean)[0] || null;
  };

  var ui, h, bi;
  function lazy() { ui = KL.ui; h = ui.h; bi = ui.bi; }
  function msgFor(res) {
    if (res.code === 'wrong') return { vi: 'Sai mã PIN.' + (res.left ? ' Còn ' + res.left + ' lần thử.' : ''), en: 'Wrong PIN.' + (res.left ? ' ' + res.left + ' tries left.' : '') };
    if (res.code === 'locked') return { vi: 'Nhập sai nhiều lần. Thử lại sau ' + res.minutes + ' phút.', en: 'Too many tries. Try again in ' + res.minutes + ' min.' };
    if (res.code === 'unknown') return { vi: 'Tên này không còn trong danh sách. Tải lại trang.', en: 'This name is no longer listed. Reload the page.' };
    return { vi: 'Không kết nối được máy chủ. Kiểm tra mạng rồi thử lại.', en: 'Cannot reach the server. Check the connection and try again.' };
  }

  /** A PIN card. who: learner id or 'parent'. onDone runs after a successful sign-in. note: optional extra line. */
  fam.pinCard = function (main, who, title, onDone, onBack, note) {
    lazy();
    var input = h('input.text-input.pin-input', { type: 'password', inputmode: 'numeric', autocomplete: 'off', maxlength: 6,
      'aria-label': 'PIN', 'data-role': 'family-pin' });
    var msg = h('div', { 'aria-live': 'polite' });
    var busy = false;
    function submit(ev) {
      if (ev) ev.preventDefault();
      if (busy) return;
      if (!/^\d{4,6}$/.test(input.value)) { ui.clear(msg).appendChild(h('div.fb.fb-no', null, bi({ vi: 'Mã PIN gồm 4 đến 6 chữ số.', en: 'The PIN has 4 to 6 digits.' }))); return; }
      busy = true;
      fam.login(who, input.value).then(function (res) {
        busy = false;
        if (res.ok) { onDone(); return; }
        input.value = '';
        ui.clear(msg).appendChild(h('div.fb.fb-no', { 'data-pin-error': res.code }, bi(msgFor(res))));
        input.focus();
      });
    }
    var form = h('form.card.center-col.gate', { 'data-view': 'family-pin', 'data-who': who, onsubmit: submit }, [
      ui.icon('lock', 40), h('h1', { text: title }),
      bi(who === 'parent'
        ? { vi: 'Nhập mã PIN của Bố mẹ.', en: 'Enter the parents’ PIN.' }
        : { vi: 'Nhập mã PIN của ' + title + ' (chỉ cần một lần trên máy này).', en: 'Enter ' + title + '’s PIN (only once on this device).' }, 'p'),
      note ? bi(note, 'p.small') : null,
      input, msg,
      h('div.row', null, [
        h('button.btn.btn-primary', { type: 'submit', 'data-act': 'family-pin-go' }, bi({ vi: 'Vào', en: 'Enter' }, 'span')),
        onBack ? h('button.btn', { type: 'button', onclick: onBack }, bi({ vi: 'Quay lại', en: 'Back' }, 'span')) : null
      ])
    ]);
    ui.clear(main).appendChild(form);
    root.setTimeout(function () { input.focus(); }, 0);
  };

  function createLearner(main) {
    var t = KL.t, plain = KL.i18n.plain;
    var name = h('input.text-input', { id: 'family-new-name', maxlength: 24, required: true });
    var grade = h('select.text-input', { id: 'family-new-grade', required: true }, [
      h('option', { value: '', text: plain(t('learnerChooseGrade')) })
    ].concat(KL.GRADES.map(function (g) {   // every grade 1 to 9; grades without lessons yet are marked "coming soon"
      var soon = KL.graph.forGrade(g).length ? '' : ' (' + plain(t('gradeSoonTag')) + ')';
      return h('option', { value: String(g), text: plain(t('grade', { n: g })) + soon });
    })));
    var pin = h('input.text-input', { id: 'family-new-pin', type: 'password', required: true, pattern: '[0-9]{4,6}', maxlength: 6, inputmode: 'numeric', autocomplete: 'new-password' });
    var feedback = h('p.small', { role: 'alert' });
    var submit = h('button.btn.btn-primary', { type: 'submit' }, bi(t('learnerCreate')));
    function show(message) { ui.clear(feedback).appendChild(bi(message)); }
    var form = h('form.card.profile-create', { 'data-view': 'family-create', onsubmit: async function (event) {
      event.preventDefault();
      if (submit.disabled) return;
      submit.disabled = true;
      try {
        var response = await root.fetch('/api/learners', {
          method: 'POST', credentials: 'same-origin', cache: 'no-store',
          headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + fam.token('parent') },
          body: JSON.stringify({ name: name.value, grade: Number(grade.value), pin: pin.value })
        });
        if (response.status === 201) {
          var body = await response.json(), data = read();
          data.roster = body.learners; write(data);
          fam.learners = body.learners;
          KL.store.roster = rosterOf(body.learners);
          KL.store.load();
          if (form.isConnected) KL.app.route();
          return;
        }
        if (response.status === 409) show({ vi: 'Tên này đã có trong danh sách.', en: 'This name is already in the list.' });
        else if (response.status === 400) show({ vi: 'Kiểm tra tên, lớp và mã PIN rồi thử lại.', en: 'Check the name, grade and PIN, then try again.' });
        else if (response.status === 401 || response.status === 403) show({ vi: 'Phiên hết hạn. Quay lại rồi nhập PIN bố mẹ lần nữa.', en: 'Session expired. Go back and enter the parent PIN again.' });
        else show(msgFor({ code: 'offline' }));
      } catch (error) { show(msgFor({ code: 'offline' })); }
      finally { submit.disabled = false; }
    } }, [
      bi(t('learnerCreate'), 'h1'),
      h('label', { for: name.id }, bi(t('learnerName'))), name,
      h('label', { for: grade.id }, bi(t('learnerGrade'))), grade,
      h('label', { for: pin.id }, bi({ vi: 'PIN của người học (4 đến 6 chữ số)', en: 'Learner PIN (4 to 6 digits)' })), pin,
      feedback,
      h('div.row', null, [submit, ui.button(t('learnerCancel'), { onClick: function () { KL.app.route(); } })])
    ]);
    ui.clear(main).appendChild(form);
    name.focus();
  }

  function changePin(main, p) {
    function field(id, vi, en) {
      return h('label', null, [bi({vi:vi,en:en}), h('input.text-input', {
        id:id, type:'password', inputmode:'numeric', required:true, maxlength:6, pattern:'[0-9]{4,6}',
        autocomplete:id==='pin-old'?'current-password':'new-password'
      })]);
    }
    var msg=h('div',{role:'status'}), save=h('button.btn.btn-primary',{type:'submit'},bi({vi:'Lưu PIN mới',en:'Save new PIN'}));
    function show(text){ msg.replaceChildren(bi(text)); }
    var form=h('form.card.profile-create',{'data-view':'change-pin',onsubmit:async function(ev){
      ev.preventDefault();
      if(save.disabled) return;
      var old=form.querySelector('#pin-old').value, pin=form.querySelector('#pin-new').value;
      if(pin!==form.querySelector('#pin-repeat').value) return show({vi:'Hai lần nhập PIN mới chưa giống nhau.',en:'New PINs do not match.'});
      if(old===pin) return show({vi:'Chọn PIN khác PIN cũ nhé.',en:'Choose a different PIN.'});
      save.disabled=true;
      try {
        var response=await root.fetch('/api/learner-pin',{method:'POST',cache:'no-store',credentials:'same-origin',
          headers:{'Content-Type':'application/json',Authorization:'Bearer '+fam.token(p.id)},
          body:JSON.stringify({current:old,new:pin})});
        var body=await response.json();
        if(response.ok && body.who===p.id && body.token){
          var data=read(); data.sessions=data.sessions||{}; data.sessions[p.id]=body.token; write(data);
          form.reset();
          if(form.isConnected){
            KL.app.route();
            main.prepend(bi({vi:'Đã đổi PIN. Dùng PIN mới khi đăng nhập trên máy khác.',en:'PIN changed. Use your new PIN on other devices.'},'p','card'));
          }
        } else if(response.status===401 && body.error==='Wrong PIN'){
          show(msgFor({code:'wrong',left:body.left}));
        } else if(response.status===423){
          show(msgFor({code:'locked',minutes:Math.ceil(body.seconds/60)}));
        } else if(response.status===401 || response.status===403){
          fam.forget(p.id); root.location.hash='#/';
        } else show({vi:'Chưa đổi được PIN. Hãy thử lại sau.',en:'Could not change PIN. Try again later.'});
      } catch(e){ show(msgFor({code:'offline'})); }
      finally { save.disabled=false; }
    }},[
      bi({vi:'Đổi PIN của '+p.name,en:'Change PIN for '+p.name},'h2'),
      bi({vi:'Chọn mã riêng gồm 4–6 chữ số. Các máy khác sẽ cần nhập lại PIN mới.',en:'Choose a private 4–6 digit PIN. Other devices will need the new PIN.'},'p'),
      field('pin-old','PIN hiện tại','Current PIN'),field('pin-new','PIN mới','New PIN'),field('pin-repeat','Nhập lại PIN mới','Repeat new PIN'),
      msg,save,h('button.btn',{type:'button',onclick:function(){KL.app.route();}},bi({vi:'Quay lại',en:'Back'}))
    ]);
    main.replaceChildren(form);
    form.querySelector('input').focus();
  }

  // Update only the visible picker, never replace a PIN form or in-progress lesson.
  async function refreshRoster(button) {
    if(!button || !button.isConnected || button.disabled || root.document.hidden) return;
    button.disabled=true;
    var status=button.nextElementSibling;
    var ctl=new AbortController(), timer=root.setTimeout(function(){ctl.abort();},6000);
    try {
      var response=await root.fetch('/api/family',{cache:'no-store',credentials:'same-origin',signal:ctl.signal});
      if(!response.ok) throw new Error('offline');
      var rows=(await response.json()).learners;
      if(!button.isConnected || !Array.isArray(rows) || !rows.length) throw new Error('roster');
      if(JSON.stringify(rows)!==JSON.stringify(fam.learners)){
        var data=read(); data.roster=rows; write(data);
        fam.learners=rows; KL.store.roster=rosterOf(rows); KL.store.load(); KL.app.route();
      } else status.replaceChildren(bi({vi:'Danh sách đã cập nhật.',en:'List up to date.'}));
    } catch(e){
      status.replaceChildren(bi({vi:'Đang xem danh sách đã lưu. Kiểm tra mạng rồi thử lại.',en:'Showing the saved list. Check your connection and retry.'}));
    } finally { root.clearTimeout(timer); button.disabled=false; }
  }

  function hook() {
    lazy();
    var V = KL.views;
    var home=V.home;
    V.home=function(main){
      home(main);
      var p=KL.store.active(), hello=main.querySelector('.home-hello') || main.querySelector('.htg-top');   // the HTG 2.0 home has no .home-hello
      if(fam.hosted && p && hello && fam.token(p.id)){
        hello.after(h('div.row',null,ui.button({vi:'Đổi PIN của con',en:'Change my PIN'}, {
          act:'learner-change-pin',onClick:function(){changePin(main,p);}
        })));
      }
    };
    function refreshVisible(){refreshRoster(root.document.querySelector('[data-act="refresh-roster"]'));}
    if(fam.hosted){
      root.addEventListener('online',refreshVisible);
      root.addEventListener('pageshow',refreshVisible);
      root.document.addEventListener('visibilitychange',refreshVisible);
      root.setInterval(refreshVisible,30000);
    }
    var pick = V.pickProfile;
    V.pickProfile = function (p, main) {
      if (!fam.needsPin(p.id)) { pick(p, main); return; }
      fam.pinCard(main, p.id, p.name, function () {
        KL.store.setActive(p.id);
        Promise.resolve(KL.goldSync && KL.goldSync.onOpen()).then(function () { root.location.hash = '#/home'; KL.app.route(); });
      }, function () { KL.app.route(); }, {
        vi:'Sau khi vào, con có thể chọn “Đổi PIN của con” trên trang chủ.',
        en:'Once signed in, choose “Change my PIN” on the home page.'
      });
    };
    var profiles = V.profiles;
    V.profiles = function (main) {
      if(fam.unreachable && !fam.hosted){
        main.replaceChildren(h('section.center-col.card',null,[
          bi({vi:'Chưa tải được danh sách gia đình. Kiểm tra mạng để tìm hồ sơ của con.',en:'Family list unavailable. Check your connection to find your profile.'},'p'),
          ui.button({vi:'Thử lại',en:'Retry'},{onClick:function(){root.location.reload();}})
        ]));
        return;
      }
      profiles(main);
      if (!fam.hosted) return;
      var col = main.querySelector('.center-col') || main;
      var refresh=ui.button({vi:'Cập nhật danh sách',en:'Refresh list'},{act:'refresh-roster',onClick:refreshVisible});
      col.appendChild(h('div.row',null,[refresh,h('span.small',{role:'status'})]));
      refreshRoster(refresh);
      var create = ui.button(KL.t('learnerCreate'), { kind: 'primary', act: 'family-new-learner', onClick: function () {
        fam.pinCard(main, 'parent', KL.i18n.plain(KL.t('learnerCreate')), function () { createLearner(main); }, function () { KL.app.route(); },
          { vi: 'Bước 1: Bố mẹ nhập mã của mình. Bước 2: đặt tên, lớp và mã PIN mới cho bé.', en: 'Step 1: the parent enters their PIN. Step 2: choose the child’s name, grade and new PIN.' });
      } });
      col.appendChild(create);
      col.appendChild(h('div.row.family-parent', null, h('button.btn', { type: 'button', 'data-act': 'family-parent', onclick: function () {
        fam.pinCard(main, 'parent', KL.i18n.plain({ vi: 'Bố mẹ', en: 'Parents' }), function () {
          fam.parentFresh = true;
          if (!KL.store.active()) KL.store.setActive(KL.store.profiles()[0].id);
          root.location.hash = '#/parent';
        }, function () { KL.app.route(); });
      } }, [ui.icon('parent', 18), bi({ vi: 'Bố mẹ', en: 'Parents' }, 'span')])));
    };
    var parent = V.parent;
    V.parent = function (main) {
      if (!fam.hosted) { parent(main); return; }
      function open() {
        V.parentUnlock();
        Promise.resolve(KL.goldSync && KL.goldSync.mirror()).then(function () { ui.clear(main); parent(main); });
      }
      if (fam.parentFresh || (V.parentIsOpen && V.parentIsOpen())) { fam.parentFresh = false; if (V.parentIsOpen && V.parentIsOpen()) parent(main); else open(); return; }
      function admin() { ui.clear(main); fam.pinCard(main, 'parent', KL.i18n.plain({ vi: 'Bố mẹ', en: 'Parents' }), open, function () { KL.app.route(); }); }
      // Shared with other families: the parents of a signed-in child see that child's results inside the child's account,
      // without the manager's parent PIN (which reads every child). Nobody else's data is on this page.
      var me = KL.store.active();
      if (me && fam.token(me.id) && V.parentChild) { V.parentChild(main, me, admin); return; }
      fam.pinCard(main, 'parent', KL.i18n.plain({ vi: 'Bố mẹ', en: 'Parents' }), open, function () { root.history.back(); });
    };
  }
  fam.hook = hook;
})(typeof window !== 'undefined' ? window : globalThis);
