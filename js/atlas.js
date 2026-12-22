/* The overview follows the curriculum. Only manifest prerequisites control locks. */
(function (KL) {
  'use strict';
  var ui = KL.ui, h = ui.h, bi = ui.bi, t = KL.t, M = KL.mastery;
  function label(vi, en, tag, cls) { return bi({ vi: vi, en: en }, tag, cls); }

  function links(id) {
    var steps = KL.lessons[id] && KL.lessons[id].steps;
    if (steps && steps.summary && steps.summary.links) return steps.summary.links;
    var M = KL.lessonMeta && KL.lessonMeta[id];
    return (M && M.links) || [];
  }

  function connections(p, id) {
    var node = KL.nodes[id], after = KL.graph.leadsTo(id);
    var notes = {};
    links(id).forEach(function (edge) { notes[edge.lesson] = edge.note; });
    var related = new Set(KL.graph.relatedOf(id).concat(Object.keys(notes)));
    node.prerequisites.concat(after, [id]).forEach(function (other) { related.delete(other); });
    var missing = M.missingPrereqs(p, id);
    var skills = KL.today.SKILLS.filter(function (s) { return s.lesson === id; });

    function group(title, ids, icon) {
      var rows = ids.filter(function (other) { return KL.nodes[other]; });
      if (!rows.length) return null;
      return h('section.atlas-group', null, [
        h('h4', null, [ui.icon(icon, 18), title]),
        rows.map(function (other) {
          var target = KL.nodes[other];
          var reverse = links(other).find(function (edge) { return edge.lesson === id; });
          var note = notes[other] || (reverse && reverse.note);
          return h('a.atlas-link', { href: '#/lesson/' + other }, [
            h('span.atlas-context', null, [
              KL.views.subjectChip(target.subject),
              target.grade !== node.grade ? bi(t('grade', { n: target.grade })) : null,
              M.isPassed(p, other) ? ui.icon('check', 18) : null
            ]),
            bi(target.title, 'strong'),
            note ? bi(note, 'span', 'atlas-note') : null
          ]);
        })
      ]);
    }

    return [
      group(bi(t('linkBefore')), node.prerequisites, 'up'),
      h('div.atlas-focus', null, [
        ui.statusChip(M.state(p, id)), bi(node.title, 'h3'),
        h('a.btn.btn-primary', { href: '#/lesson/' + id }, [
          missing.length && !M.isUnlocked(p, id) ? label('Cách mở bài', 'How to unlock') :
            label('Vào bài', 'Open lesson'), ui.icon('next', 18)
        ])
      ]),
      skills.map(function (s) { return KL.views.rootCause ? KL.views.rootCause(p, s.id, false) : null; }),
      group(bi(t('linkAfter')), after, 'down'),
      group(label('Kết nối trong môn', 'In this subject'), Array.from(related).filter(function (x) {
        return KL.nodes[x] && KL.nodes[x].subject === node.subject;
      }), 'map'),
      group(label('Liên hệ liên môn', 'Across subjects'), Array.from(related).filter(function (x) {
        return KL.nodes[x] && KL.nodes[x].subject !== node.subject;
      }), 'map'),
      skills.length && KL.skillGraph && KL.views.skillChip ? skillWeb(p, id, skills) : null
    ];
  }


  /* The live skill map of one lesson for the active child: each skill with its status, the skills it is built on and the
   * skills built on it (from js/skill-graph.js), why they are linked, and a button that opens the right practice set or lesson.
   * 'needs' (needed first, a manifest prerequisite) and 'link' (related, not required) are told apart in words. */
  function skillWeb(p, id, skills) {
    var G = KL.skillGraph, V = KL.views;
    function go(sid, from) {
      var tgt = G.target(p, sid), s = KL.today.skill(sid);
      var text = tgt.mode === 'unlock' ? label('Cách mở bài', 'How to unlock') : tgt.mode === 'lesson' ? label('Học bài này', 'Learn it') : label('Luyện', 'Practise');
      return h('a.btn.btn-small', { href: tgt.href, 'data-act': 'web-go', 'data-skill': sid, 'data-mode': tgt.mode }, [ui.icon(tgt.mode === 'unlock' ? 'lock' : tgt.mode === 'lesson' ? 'bulb' : 'play', 16), text]);
    }
    function other(e, sid, dir) {
      var s = KL.today.skill(sid), n = KL.nodes[s.lesson], here = KL.nodes[id];
      var c = KL.courses.ofLesson(s.lesson);
      return h('li.web-edge', { 'data-edge': dir, 'data-edge-kind': e.kind, 'data-other': sid, 'data-cross': e.crossSubject ? 'subject' : e.crossGrade ? 'grade' : '' }, [
        h('div', null, [h('span', { 'aria-hidden': 'true', text: dir === 'in' ? '↑ ' : '↓ ' }), bi(G.KIND[e.kind], 'strong', 'web-kind'),
          n && here && (n.grade !== here.grade || n.subject !== here.subject) ? h('span.skill-tag', null, [ui.icon(c.icon, 14), bi(c.title)]) : null]),
        h('div', null, [bi({ vi: s.name.vi.charAt(0).toUpperCase() + s.name.vi.slice(1), en: s.name.en.charAt(0).toUpperCase() + s.name.en.slice(1) }, 'span'), ' ', V.skillChip(p, sid)]),
        bi(e.why, 'p', 'atlas-note'),
        go(sid)
      ]);
    }
    function fmtShort(iso) { if (!iso) return ''; var d = new Date(iso); return d.getDate() + '/' + (d.getMonth() + 1); }
    function labFor(s) {
      if (!KL.labs || !KL.mastery.isUnlocked(p, s.lesson)) return null;
      var all = KL.labs.all ? KL.labs.all() : [];
      return all.filter(function (x) { return x.skill === s.id && x.kind !== 'teacher'; })[0]
        || (KL.labs.forLesson ? KL.labs.forLesson(s.lesson)[0] : null) || null;
    }
    function evidenceLine(sid) {
      var tr = G.trace(p, sid);
      if (!tr.n && !tr.blanks) return h('p.muted.small.web-evidence', { 'data-evidence': sid }, label('Chưa có câu trả lời nào.', 'No answers recorded yet.', 'span'));
      var vi = [tr.n + ' câu (gần nhất ' + fmtShort(tr.lastAt) + ')'], en = [tr.n + ' answers (last ' + fmtShort(tr.lastAt) + ')'];
      if (tr.recheck && tr.recheck.at) {
        vi.push('ôn lại ngày ' + fmtShort(tr.recheck.at) + ': ' + (tr.recheck.ok ? 'vẫn đúng' : 'còn sai'));
        en.push('re-checked ' + fmtShort(tr.recheck.at) + ': ' + (tr.recheck.ok ? 'still right' : 'still wrong'));
      } else {
        var fu = ((p.today && p.today.followups) || []).filter(function (x) { return x.skill === sid && !x.result; }).pop();
        if (fu) { vi.push('hẹn ôn lại ngày ' + fmtShort(fu.dueAt)); en.push('re-check booked for ' + fmtShort(fu.dueAt)); }
      }
      return h('p.muted.small.web-evidence', { 'data-evidence': sid }, bi({ vi: 'Bằng chứng: ' + vi.join(' · '), en: 'Evidence: ' + en.join(' · ') }, 'span'));
    }
    function actionsOf(s) {
      var lab = labFor(s), lid = lab ? (lab.id || lab.lesson) : null;
      return h('div.row.web-actions', null, [
        go(s.id),
        KL.mastery.isUnlocked(p, s.lesson) ? h('a.btn.btn-small.btn-ghost', { href: '#/lesson/' + s.lesson + '/why', 'data-act': 'web-relearn', 'data-skill': s.id }, [ui.icon('bulb', 16), label('Xem bài giảng', 'Relearn')]) : null,
        lab ? h('a.btn.btn-small.btn-ghost', { href: '#/explore/' + lid, 'data-act': 'web-lab', 'data-lab': lid }, [ui.icon('play', 16), label('Mở mô hình', 'Open model')]) : null
      ]);
    }
    return h('section.atlas-group.skill-web', { 'data-skill-web': id, 'data-profile': p.id }, [
      label('Kỹ năng của ' + p.name + ' trong bài này', p.name + "'s skills in this lesson", 'h4'),
      bi({ vi: '↑ bước nền, ↓ phần dùng tiếp. “Cần học trước” là bài tiền đề; “Liên hệ” chỉ là ý dùng chung, không khoá bài.', en: '↑ earlier step, ↓ used next. "Needed first" is a prerequisite lesson; "Related" is a shared idea, never a lock.' }, 'p', 'muted small'),
      skills.map(function (s) {
        var into = G.into(s.id), out = G.outOf(s.id);
        return h('article.web-skill', { 'data-web-skill': s.id }, [
          h('div.web-head', null, [bi({ vi: s.name.vi.charAt(0).toUpperCase() + s.name.vi.slice(1), en: s.name.en.charAt(0).toUpperCase() + s.name.en.slice(1) }, 'strong'), ' ', V.skillChip(p, s.id)]),
          evidenceLine(s.id),
          actionsOf(s),
          into.length || out.length ? h('ul.web-edges', null, into.map(function (e) { return other(e, e.from, 'in'); }).concat(out.map(function (e) { return other(e, e.to, 'out'); })))
            : bi({ vi: 'Chưa có liên hệ kỹ năng nào được kiểm chứng.', en: 'No checked skill link yet.' }, 'p', 'muted small')
        ]);
      })
    ]);
  }
  /** Small live summary on a lesson row: 5 distinct living states (text + icon, never color alone). */
  function skillSummary(p, id) {
    if (!KL.skillGraph) return null;
    var count = { retained: 0, solid: 0, hint: 0, weak: 0, check: 0 }, any = false;
    KL.today.SKILLS.forEach(function (s) {
      if (s.lesson !== id) return;
      var t = KL.skillGraph.trace(p, s.id);
      if (!t.n && !t.blanks) return;
      any = true;
      var bucket = t.kind === 'retained' ? 'retained' : t.kind === 'solo' ? 'solid' : KL.skillGraph.VERDICT[t.kind];
      count[bucket]++;
    });
    if (!any) return null;
    var parts = [['retained', '🔵', 'còn nhớ sau ôn', 'remembered'], ['solid', '🟢', 'tự làm được', 'on their own'], ['hint', '🟡', 'sau gợi ý', 'after a hint'], ['weak', '🔴', 'cần luyện thêm', 'needs practice'], ['check', '⚪', 'cần kiểm tra', 'to check']]
      .filter(function (x) { return count[x[0]]; });
    return h('span.skill-summary', { 'data-skill-summary': id }, bi({ vi: parts.map(function (x) { return x[1] + ' ' + count[x[0]] + ' ' + x[2]; }).join(' · '),
      en: parts.map(function (x) { return x[1] + ' ' + count[x[0]] + ' ' + x[3]; }).join(' · ') }, 'span'));
  }

  // A curriculum dependency is directional. A shared idea is not a lock.
  // Supplementary examples explain a connection without modifying prerequisites.
  var examples = [
    ['s1-senses','s1-sky','Mắt thấy mây. Tai nghe sấm. Hai giác quan giúp con nhận biết trời sắp mưa.','Eyes see clouds. Ears hear thunder. Both senses help us notice signs of rain.'],
    ['s2-habitats','s2-seasons','Mùa khô, ao có thể cạn nước. Khi đó cá còn bao nhiêu chỗ để sống?','A pond can shrink in the dry season. How much space is left for fish?'],
    ['m5-decimals','m5-area-units','Một khu vườn rộng nửa héc-ta. Viết bằng số thập phân được 0,5 ha, tức 5 000 m².','A half-hectare garden covers 0.5 ha, or 5,000 m².'],
    ['m5-decimals','m5-speed','Đi 1,5 km trong nửa giờ. Vận tốc trung bình là 1,5 : 0,5 = 3 km/h.','Walking 1.5 km in half an hour gives an average speed of 1.5 ÷ 0.5 = 3 km/h.'],
    ['s5-mixtures','s5-soil','Khuấy đất trong nước rồi để yên. Hạt to thường lắng trước hạt nhỏ. Các lớp lắng cho thấy đất là hỗn hợp.','Stir soil in water and let it settle. Large particles usually settle first. The layers reveal a mixture.'],
    ['p6-measuring','p6-spring','Lò xo dài 8 cm khi chưa treo vật và 11 cm khi treo vật. Đo từ cùng một mốc, ta được độ dãn 11 − 8 = 3 cm.','A spring measures 8 cm unloaded and 11 cm loaded. Using the same reference point gives an extension of 3 cm.'],
    ['c6-states','c6-oxygen-air','Nước lạnh ngoài thành cốc từ đâu ra? Hơi nước trong không khí gặp thành cốc lạnh và ngưng tụ thành giọt.','Why does a cold glass get wet outside? Water vapour in the air cools and condenses into drops.'],
    ['p8-density','p8-pressure','Hai khối đặc có cùng thể tích và diện tích đáy. Khối có khối lượng riêng lớn hơn nặng hơn, nên gây áp suất lớn hơn lên bàn ngang.','For solid blocks of equal volume and base area, the denser one weighs more and exerts more pressure on a horizontal table.'],
    ['m9-square-roots','m9-quadratic','Từ x² = 9 suy ra x = 3 hoặc x = −3. Căn bậc hai số học √9 chỉ bằng 3.','The equation x² = 9 has two solutions, 3 and −3. The principal square root √9 is just 3.'],
    ['p9-refraction','p7-reflection','Tại mặt nước, một phần ánh sáng phản xạ trở lại không khí, phần khác truyền vào nước. Cả hai góc đều đo từ pháp tuyến.','At a water surface, some light reflects into air and some enters water. Both angles are measured from the normal.'],
    ['c9-metals','c7-atom','Nguyên tử kim loại có thể nhường electron tạo ion dương. Ví dụ, nguyên tử Na mất một electron thành Na⁺.','A metal atom can lose electrons to form a positive ion. A sodium atom loses one electron to form Na⁺.'],
    ['b9-mendel','b6-cell-division','Thông tin di truyền nằm trong tế bào. Khi tế bào cơ thể nguyên phân bình thường, các tế bào con nhận bản sao thông tin này.','Cells carry hereditary information. During normal mitosis, daughter cells receive copies of this information.']
  ];

  function bridges(grade, course) {
    var seen = new Set(), pairs = [];
    function include(a,b,note) {
      var x=KL.nodes[a], y=KL.nodes[b], key=[a,b].sort().join('/');
      if (!x || !y || a===b || seen.has(key)) return;
      var left=KL.courses.ofLesson(a), right=KL.courses.ofLesson(b);
      var sameSubject = x.subject===y.subject || left.id.replace(/\d+$/,'')===right.id.replace(/\d+$/,'');
      if (course) {
        if (!sameSubject || (left!==course && right!==course)) return;
      } else if (sameSubject || (x.grade!==grade && y.grade!==grade)) return;
      seen.add(key);
      pairs.push({a:a,b:b,note:note});
    }
    KL.nodeOrder.forEach(function(a) {
      links(a).forEach(function(edge) { if(edge.note) include(a,edge.lesson,edge.note); });
    });
    examples.forEach(function(e) { include(e[0],e[1],{vi:e[2],en:e[3]}); });
    KL.atlasModelPairs().forEach(function(e) { include(e[0],e[1]); });
    return pairs.sort(function(x,y) {
      function same(e) { return Number(KL.nodes[e.a].grade===KL.nodes[e.b].grade); }
      return same(y)-same(x);
    });
  }

  function endpoint(p, id) {
    var c = KL.courses.ofLesson(id);
    var link = h('a.route-stop', { href: '#/lesson/' + id, 'data-stop':id }, [
      h('span.atlas-name', null, [ui.icon(c.icon, 20), bi(c.title)]),
      bi(KL.nodes[id].title, 'strong'), ui.statusChip(M.state(p,id))
    ]);
    link.style.setProperty('--course-soft', c.soft);
    link.style.setProperty('--course-color', c.color);
    return link;
  }

  function illustration(id) {
    var L = KL.lessons[id], steps = L && L.steps;
    if (!steps) return null;
    var fig = [steps.hook.figure,steps.apply.figure].find(function (f) { return f && f.svg && f.alt; });
    if (!fig) return null;
    // Each SVG has its own document, so reused gradient and marker IDs cannot collide.
    return h('img.route-picture', { loading:'lazy', alt:KL.i18n.plain(fig.alt),
      src:'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(fig.svg.replace(/<svg(?![^>]*xmlns=)/,'<svg xmlns="http://www.w3.org/2000/svg"')) });
  }

  /** Put the lesson's picture under the title. A lesson not loaded yet is fetched only when its card comes near the screen. */
  function addPicture(el, id) {
    function put() { var pic = illustration(id); if (pic && !el.querySelector('.route-picture')) el.querySelector('strong').after(pic); }
    if (KL.lessons[id] || !KL.loader) { put(); return; }
    function load() { KL.loader.ensureLesson(id).then(function (ok) { if (ok && el.isConnected) put(); }); }
    if (typeof IntersectionObserver !== 'function') { load(); return; }
    var seen = new IntersectionObserver(function (entries) {
      if (!entries.some(function (e) { return e.isIntersecting; })) return;
      seen.disconnect(); load();
    }, { rootMargin: '300px' });
    seen.observe(el);
  }

  // Prompt one observation per discipline. Keep these with the model, never a gate.
  var prompts = {
    's1-sky':['Con thấy gì trên trời đêm?', 'What do you see in the night sky?'],
    'm1-numbers-10':['Con đếm được mấy ngôi sao?', 'How many stars can you count?'],
    's2-habitats':['Con nào sống dưới nước?', 'Which animal lives in water?'],
    'm2-more-less':['Nhóm nào nhiều hơn, hơn mấy con?', 'Which group is larger and by how many?'],
    's3-heat':['Cột đỏ dâng lên khi nhiệt độ thay đổi thế nào?', 'What temperature change makes the red column rise?'],
    'm3-measure':['Hai vạch liền nhau cách nhau bao nhiêu độ?', 'How many degrees separate neighbouring marks?'],
    's3-static':['Vì sao con thấy chớp trước?', 'Why do you see the flash first?'],
    'm3-clock':['Từ lúc thấy chớp đến lúc nghe sấm là mấy giây?', 'How many seconds pass between flash and thunder?'],
    's4-water':['Nước chuyển từ thể nào sang thể nào?', 'Which change of state do you see?'],
    'm4-fractions':['Phần đã tan chiếm bao nhiêu phần của cả khối?', 'What fraction of the original ice has melted?'],
    's5-soil':['Rễ cây có ích gì khi trời mưa?', 'How do roots help when it rains?'],
    'm5-area-units':['Một dải xanh chiếm bao nhiêu héc-ta?', 'How many hectares are in a green strip?'],
    'b6-cell-division':['Một tế bào mẹ tạo ra mấy tế bào con?', 'How many daughters form from each cell?'],
    'm6-powers':['Vì sao số mũ bằng số lần phân chia đồng loạt?', 'Why is the exponent the number of rounds?'],
    'p7-reflection':['Tia phản xạ đổi hướng thế nào khi góc tới tăng?', 'What happens to the reflected ray as incidence increases?'],
    'm7-angles':['Góc vuông được chia thành hai góc bao nhiêu độ?', 'What two angles make up the right angle?'],
    'b7-photosynthesis':['Lá dùng ánh sáng để làm gì?', 'What does the leaf use light for?'],
    'p7-light-shadow':['Tấm chắn ngăn bao nhiêu tia tới lá?', 'How many rays does the screen block?'],
    'p7-speed':['Trong mỗi giây, vật đi được bao xa?', 'How far does the object go each second?'],
    'm7-proportional':['Gấp đôi thời gian thì quãng đường thay đổi ra sao?', 'How does doubling the time change the distance?'],
    'p8-density':['Khối lượng riêng có đổi khi thêm cùng vật liệu?', 'Does adding more of the same material change its density?'],
    'm8-linear-function':['Hệ số 2 trên đồ thị cho biết điều gì?', 'What does the coefficient 2 tell you?'],
    'p9-mechanical-energy':['Tăng tốc độ gấp đôi thì động năng thay đổi ra sao?', 'How does doubling speed change kinetic energy?'],
    'm9-square-roots':['Vì sao lấy căn không âm khi tìm tốc độ?', 'Why take the nonnegative square root for speed?']
  };
  // Pair-keyed prompts for cross-subject models so shared lessons keep distinct questions.
  var pairPrompts = {
    'm3-data-compare|s3-day-night':{
      'm3-data-compare':['Đoạn nào hai thanh cùng màu vàng?', 'Where do the gold bands overlap?'],
      's3-day-night':['Mốc nào cho biết ban ngày bắt đầu?', 'Which event marks the start of daytime?']
    },
    'm3-symmetry|s3-plant-parts':{
      'm3-symmetry':['Chỉ một hàng khít thì đã đủ chưa?', 'Is matching at one row enough?'],
      's3-plant-parts':['Lá bị khuyết có còn gân giữa không?', 'Does the notched leaf still have a midrib?']
    },
    'm3-data-tables|s3-materials':{
      'm3-data-tables':['Vì sao phải ghi lượng nước lúc đầu?', 'Why record the initial amount?'],
      's3-materials':['Điều gì xảy ra nếu nước đổ ra bàn?', 'What if some water spills?']
    },
    'm3-expressions|s3-animal-parts':{
      'm3-expressions':['Hai phép nhân đếm những gì?', 'What do the two products count?'],
      's3-animal-parts':['Vì sao không tính cánh gà vào số chân?', 'Why are wings excluded from the leg count?']
    },
    'm7-angles|p7-magnet':{
      'm7-angles':['Tại sao góc lệch nhỏ không vượt 180°?', 'Why is the smaller angle at most 180°?'],
      'p7-magnet':['Khi nào kim có thể lệch khỏi hướng Bắc?', 'What could deflect the needle from north?']
    },
    'm8-word-problems|p8-circuits':{
      'p8-circuits':['Chi tiết nào có thể đóng hoặc ngắt mạch?', 'Which part opens or closes a circuit?'],
      'm8-word-problems':['Vì sao phải trừ chi phí cố định trước khi chia?', 'Why subtract the fixed cost before dividing?']
    },
    'm5-decimals|s5-soil':{
      's5-soil':['Rễ cây giúp giữ lớp đất mặt thế nào?', 'How do roots help hold topsoil in place?'],
      'm5-decimals':['Phần trống bằng 0,4 của mỗi vườn. Vì sao diện tích khác nhau?', 'Why does 0.4 of each garden give different areas?']
    },
    'm5-decimals|s5-flowers':{
      's5-flowers':['Có phải hoa nào cũng đậu quả?', 'Does every flower set fruit?'],
      'm5-decimals':['Khi B có 8 quả, cây nào có tỉ lệ đậu quả cao hơn?', 'When B has eight fruits, which plant has the higher success rate?']
    },
    'm6-integers|p6-measuring':{
      'p6-measuring':['Vạch nào ứng với số chỉ cuối cùng?', 'Which mark shows the final temperature?'],
      'm6-integers':['Từ −3, đi sang phải 5 đơn vị đến đâu?', 'Move five units right from −3. Where do you land?']
    },
    'm8-slope|p8-density':{
      'p8-density':['Vì sao cùng thể tích mà B nặng hơn A?', 'Why is B heavier for the same volume?'],
      'm8-slope':['Thể tích tăng 1 cm³, đường nào tăng nhiều hơn?', 'Which line rises more for an extra cubic centimetre?']
    },
    'b8-skin-temperature|m8-functions-graphs':{
      'b8-skin-temperature':['Khi nước bay hơi, nhiệt đến từ đâu?', 'Where does the energy for evaporation come from?'],
      'm8-functions-graphs':['Khoảng phút nào đường A tăng nhanh nhất?', 'During which minute does curve A rise fastest?']
    },
    'm8-linear-eq|p8-circuits':{
      'p8-circuits':['Khe hở ở công tắc ảnh hưởng đến đèn thế nào?', 'How does a gap at the switch affect the lamp?'],
      'm8-linear-eq':['Nếu 3 mạch kín thì x + 3 = 4 cho biết gì?', 'If three loops are closed, what does x + 3 = 4 tell us?']
    },
    'm9-quadratic|p9-mechanical-energy':{
      'p9-mechanical-energy':['Giữ nguyên khối lượng và tăng tốc độ gấp đôi thì sao?', 'What if speed doubles at constant mass?'],
      'm9-quadratic':['Vì sao chỉ vẽ nửa bên phải của parabol?', 'Why is only the right half of the parabola shown?']
    },
    'm4-fractions|s4-air':{
      's4-air':['Không khí còn chiếm chỗ nào trong cốc?', 'Where is there still air in the cup?'],
      'm4-fractions':['Hai phần thể tích cộng lại bằng bao nhiêu?', 'What do the two fractions add up to?']
    },
    'm4-angles|s4-wind':{
      's4-wind':['Vì sao đầu nhọn chỉ ngược chiều lá bay?', 'Why does the pointer face against the moving leaves?'],
      'm4-angles':['Từ Bắc quay theo chiều kim đồng hồ đến Tây là mấy góc vuông?', 'How many right angles clockwise from north to west?']
    },
    'm7-data|p7-speed':{
      'p7-speed':['An đi 600 m với tốc độ 60 m/phút. Bình đi 1 200 m. Bình cần đi nhanh bao nhiêu để hai bạn đến cùng lúc?', 'An travels 600 m at 60 m/min. How fast must Bình travel 1,200 m to arrive at the same time?'],
      'm7-data':['Đường trên đồ thị dốc hơn có luôn kết thúc sớm hơn không?', 'Does a steeper distance–time line always end sooner?']
    },
    'm6-fractions|p6-measuring':{
      'p6-measuring':['Thước nào đo được khoảng nhỏ hơn?', 'Which ruler can measure a smaller interval?'],
      'm6-fractions':['Vì sao 3/5 và 6/10 chỉ cùng một điểm?', 'Why do 3/5 and 6/10 mark the same point?']
    },
    'm3-data-tables|s3-plant-parts': {
      's3-plant-parts': ['Ở ngày đang chọn, cây có rễ, thân và mấy lá thật?', 'On the chosen day, how many true leaves do you see beside roots and stem?'],
      'm3-data-tables': ['Hàng ngày đang chọn và cột số lá cắt nhau ở số nào?', 'Which number sits where the chosen day row meets the leaf column?']
    },
    'm3-clock|s3-day-night': {
      's3-day-night': ['Điểm đỏ đang ở nửa sáng hay nửa tối của Trái Đất?', 'Is the red marker on the lit or dark half of Earth?'],
      'm3-clock': ['Vị trí đó ứng với mấy giờ trên đồng hồ 24 giờ?', 'What hour on the 24-hour clock matches that position?']
    },
    'm7-data|p7-methods': {
      'p7-methods': ['Nếu một lần đo lệch hẳn các lần khác, em nên làm gì trước khi kết luận?', 'If one trial stands far apart from the rest, what should you do before concluding?'],
      'm7-data': ['Giá trị lần đo đang chọn là bao nhiêu và chênh lệch bao nhiêu so với 2,5 s?', 'What is the selected reading, and how far is it from 2.5 s?']
    },
    'c7-formula-write|m7-proportion': {
      'c7-formula-write': ['Tổng hoá trị hai nguyên tố có bằng nhau ở công thức này không?', 'Do the total valences of the two elements match in this formula?'],
      'm7-proportion': ['Từ đẳng thức tích x · a = y · b, tỉ số x / y bằng tỉ số nào?', 'From x · a = y · b, what ratio equals x / y?']
    },
    'b7-growth|m7-data-problems': {
      'b7-growth': ['Chiều cao cây tăng lên là biểu hiện của sinh trưởng hay phát triển?', 'Is an increase in plant height an example of growth or development?'],
      'm7-data-problems': ['Tuần nào cây cao nhất, và khoảng tuần nào chiều cao tăng nhiều nhất?', 'Which week has the greatest height, and which week-to-week interval has the largest increase?']
    }
  };
  function bridgeCard(p, edge) {
    var model = KL.atlasFigures(edge);
    var a = endpoint(p, edge.a), b = endpoint(p, edge.b);
    if (model) {
      if (KL.nodes[edge.a].subject !== KL.nodes[edge.b].subject) {
        var pairSet = pairPrompts[[edge.a, edge.b].sort().join('|')];
        [a,b].forEach(function(el) {
          var prompt = (pairSet && pairSet[el.dataset.stop]) || prompts[el.dataset.stop];
          if (prompt) el.querySelector('strong').after(label(prompt[0],prompt[1],'span','route-question'));
        });
      }
      model.appendChild(h('div.model-links',null,[a,h('span.route-arrow',{text:'↔','aria-hidden':'true'}),b]));
      return model;
    }
    [a,b].forEach(function (el,i) {
      addPicture(el, i ? edge.b : edge.a);
    });
    return h('article.route-pair', null, [
      a, h('div.route-why', null, [
        h('span.route-arrow', { text:'↔', 'aria-hidden':'true' }), bi(edge.note)
      ]), b
    ]);
  }

  function gallery(p, pairs) {
    var cards = pairs.map(function (pair) { return bridgeCard(p,pair); });
    var featured = cards.filter(function (el) { return el.matches('.model-card'); });
    var related = cards.filter(function (el) { return el.matches('.route-pair'); });
    if(featured.length<2) return [featured,related];
    var menu=h('details.model-directory');
    var summary=h('summary',null,label('Chọn nhanh · '+featured.length+' mô hình','Jump to a model · '+featured.length));
    menu.appendChild(summary);
    var choices=h('div');
    featured.forEach(function(card){
      var title=card.querySelector('h3');
      title.tabIndex=-1;
      var name=h('span.bi');
      Array.from(title.childNodes).forEach(function(child){name.appendChild(child.cloneNode(true));});
      choices.appendChild(h('button',{type:'button',onclick:function(){
        title.focus({preventScroll:true});
        title.scrollIntoView({block:'center'});
      }},name));
      card.appendChild(h('button.model-return',{type:'button',onclick:function(){
        menu.open=true;
        summary.focus({preventScroll:true});
        menu.scrollIntoView({block:'start'});
      }},label('↑ Chọn mô hình khác','↑ Choose another model')));
    });
    menu.appendChild(choices);
    return [menu,featured,related];
  }

  function subjectMap(p, course, topic) {
    var ids = KL.courses.lessons(course), pairs = bridges(course.grade,course);
    var paths = ids.filter(function (id) { return KL.nodes[id].prerequisites.length; });
    // Join adjacent dependencies only when the next lesson has a single prerequisite.
    // Keep forks and joins explicit so siblings never appear to require one another.
    function children(id) {
      return KL.graph.leadsTo(id).filter(function (other) { return ids.indexOf(other) >= 0; });
    }
    function chain(id) {
      var before = KL.nodes[id].prerequisites;
      if (before.length === 1 && paths.indexOf(before[0]) >= 0 && children(before[0]).length === 1) return null;
      var stops = [h('div.route-sources', null, before.map(function (source) {
        return endpoint(p,source);
      }))];
      while (id) {
        var target = endpoint(p,id);
        var missing = M.missingPrereqs(p,id);
        if (!M.isUnlocked(p,id) && missing.length) {
          target.appendChild(h('span.route-missing',null,[
            label('Cần học trước','Still needed','strong'),
            missing.map(function(source) { return bi(KL.nodes[source].title,'span'); })
          ]));
        } else if (missing.length) {
          target.appendChild(label('Bố mẹ đã mở bài','Opened by a parent'));
        }
        stops.push(h('span.route-arrow', {text:'→','aria-hidden':'true'}), target);
        var next = children(id);
        id = next.length === 1 && KL.nodes[next[0]].prerequisites.length === 1 ? next[0] : null;
      }
      return h('div.route-chain',null,stops);
    }
    var roots = ids.filter(function(id){return !KL.nodes[id].prerequisites.length;});
    var map = h('section.route-map',null,[
      bi(course.full,'h2'),
      KL.synthesisFor(course.id,null,topic),
      h('details.route-paths',{open:true},[
        h('summary',null,label('Nền tảng và cách mở bài','Foundations and unlocking')),
        paths.length ? label('Mũi tên chỉ bài cần học trước. Nếu nhiều bài cùng dẫn vào một bài, con cần đạt tất cả các bài đó.', 'Arrows show prerequisites. When several lessons lead to one, complete all of them.', 'p') :
          label('Con có thể bắt đầu từ bất kỳ bài nào trong môn này.', 'You may start with any lesson in this subject.', 'p'),
        roots.length ? label('Có thể bắt đầu ở đây','Starting points','h3') : null,
        h('div.route-roots',null,roots.map(function(id){return endpoint(p,id);})),
        paths.map(chain)
      ])
    ]);
    var connections = h('section.route-concepts',null,[
      label('Các ý liên hệ với nhau thế nào?', 'How do the ideas connect?', 'h3'),
      label('Các ví dụ giúp con hiểu bài. Con không cần hoàn thành chúng để mở khóa.', 'Explore these examples freely. They are optional.', 'p'),
      gallery(p,pairs)
    ]);
    if (pairs.length) {
      var jump = h('button.btn.btn-ghost',{type:'button',onclick:function(){
        connections.scrollIntoView({block:'start'});
        connections.focus({preventScroll:true});
      }},[ui.icon('map',18),label('Xem '+pairs.length+' liên hệ','Explore '+pairs.length+' connections')]);
      connections.tabIndex=-1;
      map.querySelector('h2').after(jump);
      map.appendChild(connections);
    }
    return map;
  }

  function journey(p, ids, next) {
    var passed = ids.filter(function (id) { return M.isPassed(p,id); }).length;
    var active = ids.filter(function (id) { return M.state(p,id) === 'started'; }).length;
    var retry = ids.filter(function (id) { return M.state(p,id) === 'needs-work'; }).length;
    function stat(n, vi, en) { return h('div', null, [h('strong',{text:String(n)}), label(vi,en)]); }
    return h('section.route-summary', null, [
      label('Hành trình học tập · Lớp ' + p.grade,'Learning journey · Grade ' + p.grade,'h2'),
      h('div.route-stats',null,[
        stat(passed + '/' + ids.length,'Bài đã đạt','Lessons passed'), stat(active,'Đang học','In progress'),
        stat(retry,'Cần luyện thêm','Need practice'),
        h('a',{href:'#/review'},stat(KL.srs.due(p).length,'Thẻ đến hạn ôn','Cards due'))
      ]),
      next ? h('a.route-next',{href:'#/lesson/' + next},[
        ui.icon('play',20),label('Gợi ý tiếp theo','Up next'),bi(KL.nodes[next].title,'strong')
      ]) : null
    ]);
  }

  KL.views.map = function (main, params) {
    var p = KL.store.active(), all = params.all;
    var ids = KL.graph.forGrade(all ? null : p.grade);
    var recommended = M.recommended(p);
    var selected = ids.indexOf(params.focus) >= 0 ? params.focus : recommended || ids[0];
    var subject = params.mode === 'subject', cross = params.mode === 'cross';
    var prefix = '#/map/' + (all ? 'all' : subject ? 'subject' : 'grade') + '/';
    var diagram = h('div.route-diagram');
    function choice(mode, href, vi, en) {
      return h('a', { href:href, 'aria-current': (subject ? 'subject' : cross ? 'cross' : 'journey') === mode ? 'page' : null }, label(vi,en));
    }
    var nav = h('nav.route-nav',null,[
      choice('journey','#/map','Hành trình học tập','Learning journey'),
      choice('subject','#/map/subject/' + (all ? recommended || '' : selected || ''),'Bản đồ từng môn','Subject maps'),
      choice('cross','#/map/cross','Liên hệ liên môn','Across subjects')
    ]);
    var picker = h('div.atlas-courses');
    var panels = h('div.atlas-panels');
    var detail = h('aside.atlas-detail', { id: 'atlas-detail', tabindex: '-1' });
    var menu = h('div.atlas-menu');
    var toggle = h('label.switch', null, [
      h('input', { type: 'checkbox', checked: all, onchange: function () {
        location.hash = all ? '#/map' : '#/map/all';
      } }), bi(t('mapAllGrades'))
    ]);
    var page = h('div.map-page.atlas', null, [
      h('div.atlas-head', null, [bi(t('map'), 'h1'), subject || cross ? null : toggle]), nav,
      menu, picker, diagram, h('div.atlas-body', null, [panels, detail])
    ]);
    main.appendChild(page);
    if (cross) {
      var gradeChoice = Number(params.focus) || p.grade;
      var pairs = bridges(gradeChoice);
      var gradeList = h('div.atlas-menu',null,KL.GRADES.map(function (grade) {
        return h('button',{type:'button','aria-pressed':String(grade === gradeChoice),onclick:function () {
          location.hash = '#/map/cross/' + grade;
        }},bi(t('grade',{n:grade})));
      }));
      page.querySelector('.atlas-body').remove();
      picker.remove();
      ui.add(diagram,[gradeList, KL.synthesisFor(null,gradeChoice,params.topic), label('Một ý, hai môn học','One idea, two subjects','h2'),
        pairs.length ? null : label('Lớp này chưa có liên hệ được giải thích. Con thử chọn lớp khác nhé.', 'No explained connections yet. Try another grade.', 'p'),
        gallery(p,pairs)]);
      return;
    }
    if (!all && !subject) {
      var summary=journey(p,ids,recommended);
      nav.after(summary);
      var library=KL.synthesisIndex(p.grade);
      if(library) summary.after(library);
    }
    if (!selected) { page.appendChild(bi(t('gradeSoon'), 'p')); return; }

    var tabs = [], rows = new Map();
    var compact = window.matchMedia('(max-width: 850px)');
    var expanded = Boolean(params.focus && !subject);
    function inspect(id, navigate) {
      expanded = navigate ? (id !== selected || !expanded) : false;
      selected = id;
      var course = KL.courses.ofLesson(id);
      if (subject && diagram.dataset.course !== course.id) {
        diagram.dataset.course = course.id;
        ui.clear(diagram);
        diagram.appendChild(subjectMap(p,course,params.topic));
      }
      if (!all) nav.children[1].href = '#/map/subject/' + id;
      tabs.forEach(function (item) {
        item.button.hidden = item.course.grade !== course.grade;
        item.button.setAttribute('aria-pressed', String(item.course === course));
        item.panel.hidden = item.course !== course;
        if (!item.panel.hidden && panels.firstChild !== item.panel) panels.prepend(item.panel);
      });
      menu.querySelectorAll('button').forEach(function (button) {
        button.setAttribute('aria-pressed', String(+button.dataset.gradeChoice === course.grade));
      });
      rows.forEach(function (row, key) {
        row.classList.toggle('atlas-current', key === id);
        row.querySelector('button').setAttribute('aria-pressed', String(key === id && (!compact.matches || expanded)));
      });
      page.style.setProperty('--atlas-color', course.color);
      page.style.setProperty('--atlas-soft', course.soft);
      var row = rows.get(id);
      ui.clear(detail);
      ui.add(detail, connections(p, id));
      placeDetail();
      detail.scrollTop = 0;
      if (navigate) {
        history.replaceState(history.state, '', prefix + id);
        if (compact.matches || row.getBoundingClientRect().top > innerHeight) {
          row.scrollIntoView({ block: 'start' });
        } else {
          detail.scrollIntoView({ block: 'nearest' });
        }
      }
    }

    function lessonRow(id) {
      var state = M.state(p, id), node = KL.nodes[id];
      var icon = state === 'locked' ? 'lock' : M.isPassed(p, id) ? 'check' : 'play';
      var row = h('div.atlas-row', null, [
        h('a.map-node', { href: '#/lesson/' + id, 'data-lesson': id, 'data-state': state }, [
          h('span.atlas-dot', null, ui.icon(icon, 18)),
          h('span.atlas-caption', null, [
            bi(node.title, 'strong'),
            h('span.atlas-context', null, [ui.statusChip(state),
              node.foundation ? bi(t('foundation'), 'span', 'chip chip-found') : null,
              id === recommended ? label('Gợi ý hôm nay', 'Suggested today', 'span', 'atlas-tip') : null, skillSummary(p, id)])
          ])
        ]),
        h('button.atlas-inspect', { type: 'button', 'aria-controls': 'atlas-detail', onclick: function () {
          inspect(id, true);
        } }, [ui.icon('map', 18), label('Liên hệ', 'Connections')])
      ]);
      rows.set(id, row);
      return row;
    }

    function placeDetail() {
      detail.hidden = compact.matches && !expanded;
      rows.get(selected).querySelector('button').setAttribute('aria-pressed', String(!detail.hidden));
      var anchor = compact.matches ? rows.get(selected) : panels;
      if (anchor && anchor.nextElementSibling !== detail) anchor.after(detail);
    }
    function show(id) {
      inspect(id, false);
      history.replaceState(history.state, '', prefix + id);
    }
    var grades = all ? KL.GRADES : [p.grade];
    grades.forEach(function (grade) {
      KL.courses.forGrade(grade).forEach(function (course) {
        var lessons = KL.courses.lessons(course);
        if (!lessons.length) return;
        var passed = lessons.filter(function (id) { return M.isPassed(p, id); }).length;
        var focus = ['started', 'needs-work', 'available'].map(function (state) {
          return lessons.find(function (id) { return M.state(p, id) === state; });
        }).find(Boolean) || lessons[0];
        var button = h('button.atlas-course', { 'data-course': course.id, type: 'button', onclick: function () { show(focus); } }, [
          h('span.atlas-name', null, [ui.icon(course.icon, 24), bi(course.title, 'strong')]),
          label(passed + '/' + lessons.length + ' bài đã vững', passed + '/' + lessons.length + ' lessons mastered'),
          h('progress', { value: passed, max: lessons.length, 'aria-hidden': 'true' })
        ]);
        button.style.setProperty('--course-color', course.color);
        button.style.setProperty('--course-soft', course.soft);
        picker.appendChild(button);
        var panel = h('section.atlas-panel', null, KL.courses.chapters(course).map(function (chapter) {
          if (!chapter.ids.length) return null;
          return h('section.atlas-chapter', null, [
            bi(chapter.title, 'h2'), chapter.ids.map(lessonRow)
          ]);
        }));
        panels.appendChild(panel);
        tabs.push({ course: course, button: button, panel: panel, focus: focus });
      });
    });
    if (all) {
      grades.forEach(function (grade) {
        var first = tabs.find(function (item) { return item.course.grade === grade; });
        if (first) menu.appendChild(h('button', { type: 'button', 'data-grade-choice': grade,
          onclick: function () { show(first.focus); } }, bi(t('grade', { n: grade }))));
      });
    }
    inspect(selected, false);
    if (!subject && params.focus === selected) { expanded = true; placeDetail(); }
    if (window.ResizeObserver) {
      var ro = new ResizeObserver(function () { if (!page.isConnected) { ro.disconnect(); return; } placeDetail(); });
      ro.observe(page);
      if (ui.onUnmount) ui.onUnmount(function () { ro.disconnect(); });
    }
  };
})(window.KL);
