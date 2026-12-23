/* b7-sting-insects/insect-guard: 2-tab interactive explorer.
 * Tab 1: Night study room (screen, curtain, lamp -> assumed rove beetle count).
 * Tab 2: Wasp near a nest (stand still vs swat -> wasp count & alarm pheromone waves).
 * Pure model exposed on mount.model for deterministic testing.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  function T(x, y, vi, en, opts) {
    var o = opts || {};
    var fs = o.size || 21;
    var enFs = o.enSize || Math.max(18, fs - 3);
    var gap = Math.max(25, Math.ceil(fs * 1.15));
    var anc = o.anchor || 'middle';
    var w = o.weight || 700;
    var fill = o.fill || '#1e293b';
    return '<g class="bi-svg"><text class="vi" x="' + x + '" y="' + y + '" text-anchor="' + anc + '" font-size="' + fs + '" font-weight="' + w + '" fill="' + fill + '">' + vi + '</text>' +
      '<text class="en" x="' + x + '" y="' + (y + gap) + '" text-anchor="' + anc + '" font-size="' + enFs + '" font-weight="700" fill="' + fill + '" opacity="0.88">' + en + '</text></g>';
  }

  function setBi(el, bi) {
    el.innerHTML = '';
    el.appendChild(KL.i18n.node(bi));
  }

  function normRoom(st) {
    st = st || {};
    return {
      screen: Boolean(st.screen),
      curtain: Boolean(st.curtain),
      lamp: st.lamp === undefined ? true : Boolean(st.lamp)
    };
  }

  /* Pure model: assumed indoor rove beetle count based on 3 controls */
  function beetlesInRoom(st) {
    var r = normRoom(st);
    if (r.screen) return 0;
    if (r.lamp && !r.curtain) return 6;
    if (r.lamp && r.curtain) return 3;
    if (!r.lamp && !r.curtain) return 2;
    return 0;
  }

  /* Pure model: wasp defensive response near a nest */
  function waspResponse(action) {
    if (action === 'still') {
      return {
        action: 'still',
        wasps: 1,
        pheromone: false,
        safe: true,
        note: {
          vi: 'Đứng yên rồi đi chậm ra xa tổ: không phát mùi báo động, ong tự bay đi.',
          en: 'Stand still then walk slowly from the nest: no alarm scent, the wasp leaves.'
        }
      };
    }
    return {
      action: 'swat',
      wasps: 4,
      pheromone: true,
      safe: false,
      note: {
        vi: 'Đập ong gần tổ: ong dễ tiết mùi báo động gọi thêm ong từ tổ lao tới (một con đơn lẻ xa tổ ít khi gọi cả đàn nhưng vẫn dễ đốt).',
        en: 'Swatting near a nest can release alarm scent recruiting nestmates (a lone wasp far from its nest rarely summons a swarm, yet may still sting).'
      }
    };
  }

  /* dark = lamp off: a light outline keeps the black body visible on the dark wall */
  function drawBeetle(x, y, dark) {
    var st = dark ? ' stroke="#fde68a" stroke-width="1"' : '';
    return '<g data-role="beetle" transform="translate(' + x + ' ' + y + ')">' +
      '<ellipse cx="-7" cy="0" rx="5" ry="3.2" fill="#1e293b"' + st + '/>' +
      '<rect x="-2" y="-3.2" width="6" height="6.4" rx="2" fill="#ea580c"' + st + '/>' +
      '<ellipse cx="8" cy="0" rx="5.5" ry="3.2" fill="#1e293b"' + st + '/>' +
      '</g>';
  }

  function drawWasp(x, y) {
    return '<g data-role="wasp" transform="translate(' + x + ' ' + y + ')">' +
      '<ellipse cx="-2" cy="-8" rx="9" ry="4" fill="#e0f2fe" stroke="#64748b" stroke-width="1.2"/>' +
      '<ellipse cx="4" cy="-7" rx="8" ry="3.5" fill="#e0f2fe" stroke="#64748b" stroke-width="1.2"/>' +
      '<ellipse cx="0" cy="0" rx="13" ry="6.5" fill="#facc15" stroke="#1e293b" stroke-width="1.8"/>' +
      '<line x1="-5" y1="-6" x2="-5" y2="6" stroke="#1e293b" stroke-width="2.5"/>' +
      '<line x1="2" y1="-6" x2="2" y2="6" stroke="#1e293b" stroke-width="2.5"/>' +
      '<circle cx="13" cy="0" r="4" fill="#1e293b"/>' +
      '</g>';
  }

  var BEETLE_POS = [
    [136, 98], [168, 122], [204, 96], [238, 124], [156, 152], [220, 150]
  ];
  var WASP_POS = [
    [214, 124], [276, 98], [306, 138], [262, 160]
  ];

  function drawRoom(st) {
    var r = normRoom(st);
    var n = beetlesInRoom(r);
    var bg = r.lamp ? '#fef9c3' : '#1e293b';
    var winBg = '#0f172a';
    var s = '<svg viewBox="0 0 400 220" xmlns="http://www.w3.org/2000/svg">' +
      '<rect width="400" height="220" rx="14" fill="' + bg + '"/>' +
      '<rect x="18" y="68" width="90" height="114" rx="6" fill="' + winBg + '" stroke="#475569" stroke-width="3"/>';

    if (r.screen) {
      for (var sx = 30; sx < 106; sx += 12) {
        s += '<line x1="' + sx + '" y1="68" x2="' + sx + '" y2="182" stroke="#94a3b8" stroke-width="1.2"/>';
      }
      for (var sy = 80; sy < 180; sy += 12) {
        s += '<line x1="18" y1="' + sy + '" x2="108" y2="' + sy + '" stroke="#94a3b8" stroke-width="1.2"/>';
      }
    }
    if (r.curtain) {
      s += '<rect x="18" y="68" width="38" height="114" rx="4" fill="#6366f1" fill-opacity="0.82"/>' +
        '<rect x="70" y="68" width="38" height="114" rx="4" fill="#6366f1" fill-opacity="0.82"/>';
    }

    s += '<rect x="290" y="168" width="68" height="12" rx="4" fill="#475569"/>' +
      '<line x1="324" y1="168" x2="324" y2="108" stroke="#475569" stroke-width="5"/>' +
      '<circle cx="324" cy="98" r="' + (r.lamp ? 24 : 14) + '" fill="' + (r.lamp ? '#fde047' : '#64748b') + '" stroke="#a16207" stroke-width="2"/>';

    for (var i = 0; i < n; i++) {
      s += drawBeetle(BEETLE_POS[i][0], BEETLE_POS[i][1], !r.lamp);
    }

    var badgeFill = n === 0 ? '#dcfce7' : '#fee2e2';
    var badgeStroke = n === 0 ? '#15803d' : '#dc2626';
    s += '<rect x="14" y="8" width="372" height="56" rx="10" fill="' + badgeFill + '" stroke="' + badgeStroke + '" stroke-width="2"/>' +
      T(200, 31, 'Giả sử: ' + n + ' kiến bay vào', 'Model: ' + n + ' beetles inside', { size: 21, weight: 700, fill: badgeStroke });

    s += '</svg>';
    return s;
  }

  function drawWaspScene(action) {
    var res = waspResponse(action);
    var s = '<svg viewBox="0 0 400 220" xmlns="http://www.w3.org/2000/svg">' +
      '<rect width="400" height="220" rx="14" fill="#f0fdf4"/>' +
      '<rect x="10" y="176" width="380" height="34" rx="8" fill="#bbf7d0"/>' +
      /* branch and hanging wasp nest on top right */
      '<line x1="312" y1="68" x2="390" y2="68" stroke="#78350f" stroke-width="4" stroke-linecap="round"/>' +
      '<ellipse data-role="nest" cx="352" cy="88" rx="22" ry="16" fill="#d97706" stroke="#78350f" stroke-width="2"/>' +
      /* calm kid silhouette on left */
      '<circle cx="88" cy="112" r="16" fill="#fde68a" stroke="#b45309" stroke-width="2"/>' +
      '<rect x="74" y="130" width="28" height="46" rx="8" fill="#2563eb"/>';

    if (res.pheromone) {
      s += '<circle data-role="pheromone-wave" cx="214" cy="124" r="34" fill="none" stroke="#dc2626" stroke-width="2.5" stroke-dasharray="6 5"/>' +
        '<circle data-role="pheromone-wave" cx="214" cy="124" r="56" fill="none" stroke="#ef4444" stroke-width="2" stroke-dasharray="6 5"/>';
    }

    for (var i = 0; i < res.wasps; i++) {
      s += drawWasp(WASP_POS[i][0], WASP_POS[i][1]);
    }

    var badgeFill = res.safe ? '#dcfce7' : '#fee2e2';
    var badgeStroke = res.safe ? '#15803d' : '#dc2626';
    var viTxt = res.safe ? 'Gần tổ, đứng yên: 1 ong' : 'Đập gần tổ: ' + res.wasps + ' ong tới';
    var enTxt = res.safe ? 'Near nest, still: 1 wasp' : 'Swat near nest: ' + res.wasps + ' wasps';
    s += '<rect x="14" y="8" width="372" height="56" rx="10" fill="' + badgeFill + '" stroke="' + badgeStroke + '" stroke-width="2"/>' +
      T(200, 31, viTxt, enTxt, { size: 21, weight: 700, fill: badgeStroke });

    s += '</svg>';
    return s;
  }

  function mount(host, ctx) {
    var tab = 'room';
    var roomState = { screen: false, curtain: false, lamp: true };
    var waspAction = 'swat';

    var wrap = document.createElement('div');
    wrap.className = 'b7si-widget';

    var tabBar = document.createElement('div');
    tabBar.setAttribute('data-role', 'tab-bar');
    tabBar.style.display = 'flex';
    tabBar.style.gap = '8px';
    tabBar.style.marginBottom = '10px';

    var btnTabRoom = document.createElement('button');
    btnTabRoom.type = 'button';
    btnTabRoom.setAttribute('data-role', 'tab-room');
    setBi(btnTabRoom, { vi: '1. Phòng học ban đêm', en: '1. Night study room' });
    btnTabRoom.onclick = function () { tab = 'room'; render(); };

    var btnTabWasp = document.createElement('button');
    btnTabWasp.type = 'button';
    btnTabWasp.setAttribute('data-role', 'tab-wasp');
    setBi(btnTabWasp, { vi: '2. Ong gần tổ', en: '2. Wasp near nest' });
    btnTabWasp.onclick = function () { tab = 'wasp'; render(); };

    tabBar.appendChild(btnTabRoom);
    tabBar.appendChild(btnTabWasp);

    var stage = document.createElement('div');
    stage.setAttribute('data-role', 'stage');

    var controls = document.createElement('div');
    controls.setAttribute('data-role', 'controls');
    controls.style.display = 'flex';
    controls.style.flexWrap = 'wrap';
    controls.style.gap = '6px';
    controls.style.margin = '8px 0';

    var noteBox = document.createElement('div');
    noteBox.setAttribute('data-role', 'note');
    noteBox.style.marginTop = '8px';

    function makeBtn(role, bi, fn) {
      var b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('data-role', role);
      setBi(b, bi);
      b.onclick = fn;
      return b;
    }

    function render() {
      btnTabRoom.setAttribute('aria-pressed', tab === 'room' ? 'true' : 'false');
      btnTabWasp.setAttribute('aria-pressed', tab === 'wasp' ? 'true' : 'false');
      controls.innerHTML = '';

      if (tab === 'room') {
        stage.innerHTML = drawRoom(roomState);
        var bScreen = makeBtn('toggle-screen',
          roomState.screen ? { vi: 'Cửa lưới: Đóng', en: 'Screen: Closed' } : { vi: 'Cửa lưới: Mở', en: 'Screen: Open' },
          function () {
            roomState.screen = !roomState.screen;
            if (beetlesInRoom(roomState) === 0 && ctx && typeof ctx.done === 'function') ctx.done('task-room-zero');
            render();
          });
        var bCurtain = makeBtn('toggle-curtain',
          roomState.curtain ? { vi: 'Rèm: Đã kéo', en: 'Curtain: Pulled' } : { vi: 'Rèm: Đang mở', en: 'Curtain: Open' },
          function () {
            roomState.curtain = !roomState.curtain;
            if (beetlesInRoom(roomState) === 0 && ctx && typeof ctx.done === 'function') ctx.done('task-room-zero');
            render();
          });
        var bLamp = makeBtn('toggle-lamp',
          roomState.lamp ? { vi: 'Đèn cửa sổ: Bật', en: 'Window lamp: On' } : { vi: 'Đèn cửa sổ: Tắt', en: 'Window lamp: Off' },
          function () {
            roomState.lamp = !roomState.lamp;
            if (beetlesInRoom(roomState) === 0 && ctx && typeof ctx.done === 'function') ctx.done('task-room-zero');
            render();
          });
        controls.appendChild(bScreen);
        controls.appendChild(bCurtain);
        controls.appendChild(bLamp);

        var count = beetlesInRoom(roomState);
        setBi(noteBox, count === 0
          ? { vi: 'An toàn: không còn kiến ba khoang bay vào phòng (số giả sử).', en: 'Safe: zero rove beetles enter the room (model count).' }
          : { vi: 'Ánh đèn lọt ra ngoài vẫn thu hút kiến ba khoang. Hãy đóng cửa lưới hoặc giảm ánh sáng hắt ra cửa.', en: 'Light escaping outside still attracts rove beetles. Close the screen or block window light.' });
      } else {
        stage.innerHTML = drawWaspScene(waspAction);
        var bSwat = makeBtn('wasp-swat', { vi: 'Khua tay đập gần tổ', en: 'Swat near nest' }, function () {
          waspAction = 'swat';
          render();
        });
        var bStill = makeBtn('wasp-still', { vi: 'Đứng yên, đi chậm ra xa', en: 'Stand still, walk away' }, function () {
          waspAction = 'still';
          if (ctx && typeof ctx.done === 'function') ctx.done('task-wasp-calm');
          render();
        });
        bSwat.setAttribute('aria-pressed', waspAction === 'swat' ? 'true' : 'false');
        bStill.setAttribute('aria-pressed', waspAction === 'still' ? 'true' : 'false');
        controls.appendChild(bSwat);
        controls.appendChild(bStill);
        setBi(noteBox, waspResponse(waspAction).note);
      }
    }

    wrap.appendChild(tabBar);
    wrap.appendChild(stage);
    wrap.appendChild(controls);
    wrap.appendChild(noteBox);
    host.appendChild(wrap);
    render();
  }

  mount.model = {
    normRoom: normRoom,
    beetlesInRoom: beetlesInRoom,
    waspResponse: waspResponse,
    drawRoom: drawRoom,
    drawWaspScene: drawWaspScene
  };

  KL.registerWidget('b7-sting-insects/insect-guard', mount);
})(typeof window !== 'undefined' ? window : globalThis);
