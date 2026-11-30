/* [Fable] p7-friction - GOLD-STANDARD lesson. Copy the structure, not the words.
 * Content only: graph data (title, grade, prerequisites) lives in lessons/manifest.js.
 * All explanations, questions and figures here are original (no textbook text or pictures).
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t;
  var INK = '#1e293b', BLUE = '#2563eb', RED = '#dc2626', GREEN = '#15803d', MUTED = '#64748b';

  /* ---------- small SVG string helpers (static figures) ---------- */
  function arrow(x1, y1, x2, y2, color, id) {
    return '<defs><marker id="' + id + '" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="' + color + '"/></marker></defs>' +
      '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + color + '" stroke-width="6" stroke-linecap="round" marker-end="url(#' + id + ')"/>';
  }
  function box(x, y, w, h, fill, stroke) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2.5"/>';
  }
  function jag(x0, x1, y, amp, step, phase) {
    var d = 'M' + x0 + ',' + y, i = 0;
    for (var x = x0; x <= x1; x += step, i++) d += ' L' + x + ',' + (y + ((i + phase) % 2 ? amp : -amp));
    return d;
  }

  /* Figure 1: what "smooth" looks like when magnified */
  var figZoom = '<svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg">' +
    '<rect width="640" height="300" fill="#f8fafc"/>' +
    // left: what the eye sees
    '<rect x="40" y="170" width="200" height="16" fill="#b7791f"/>' +
    '<rect x="90" y="110" width="100" height="60" rx="8" fill="#fb923c" stroke="#9a3412" stroke-width="3"/>' +
    '<circle cx="140" cy="170" r="26" fill="none" stroke="' + INK + '" stroke-width="3"/>' +
    '<line x1="160" y1="188" x2="232" y2="236" stroke="' + INK + '" stroke-width="3" stroke-dasharray="6 5"/>' +
    T(140, 60, 'Nhìn bằng mắt: phẳng lì', 'To the eye: perfectly flat', { size: 17, weight: 700, fill: INK }) +
    // right: magnified view inside a big lens
    '<circle cx="440" cy="165" r="118" fill="#ffffff" stroke="' + INK + '" stroke-width="4"/>' +
    '<clipPath id="fz-clip"><circle cx="440" cy="165" r="116"/></clipPath>' +
    '<g clip-path="url(#fz-clip)">' +
      '<path d="' + jag(310, 580, 150, 13, 22, 0) + ' L580,40 L310,40 Z" fill="#fdba74" stroke="#9a3412" stroke-width="3" stroke-linejoin="round"/>' +
      '<path d="' + jag(310, 580, 168, 13, 22, 1) + ' L580,300 L310,300 Z" fill="#e7c08a" stroke="#92400e" stroke-width="3" stroke-linejoin="round"/>' +
    '</g>' +
    T(440, 92, 'đáy hộp', 'bottom of the box', { size: 15, fill: '#7c2d12', weight: 700 }) +
    T(440, 232, 'mặt bàn', 'table top', { size: 15, fill: '#7c2d12', weight: 700 }) +
    T(440, 22, 'Phóng to: gồ ghề, cài vào nhau', 'Magnified: bumpy and interlocked', { size: 17, weight: 700, fill: INK }) +
    '</svg>';

  /* Figure 2: friction can push you FORWARD */
  var figWalk = '<svg viewBox="0 0 640 280" xmlns="http://www.w3.org/2000/svg">' +
    '<rect width="640" height="280" fill="#f8fafc"/>' +
    '<rect x="0" y="190" width="640" height="90" fill="#d6d3d1"/>' +
    '<path d="' + jag(0, 640, 190, 3, 10, 0) + '" fill="none" stroke="#78716c" stroke-width="3"/>' +
    // shoe pushing off
    '<path d="M250,186 L250,150 Q252,128 276,130 L304,134 Q318,150 352,160 Q378,166 378,186 Z" fill="#334155" stroke="#0f172a" stroke-width="3" stroke-linejoin="round"/>' +
    '<rect x="250" y="180" width="128" height="8" fill="#facc15"/>' +
    '<path d="M262,128 L262,60 L300,60 L300,132" fill="#93c5fd" stroke="#1e40af" stroke-width="3"/>' +
    arrow(470, 46, 590, 46, GREEN, 'fw-go') + T(530, 76, 'Hướng con đi', 'You walk this way', { size: 15, fill: GREEN, weight: 700 }) +
    arrow(300, 222, 180, 222, BLUE, 'fw-push') + T(150, 250, 'Chân đạp mặt đất về phía SAU', 'Foot pushes the ground BACKWARD', { size: 15, fill: BLUE, weight: 700 }) +
    arrow(330, 204, 450, 204, RED, 'fw-fric') + T(500, 232, 'Ma sát nghỉ đẩy chân về phía TRƯỚC', 'Static friction pushes the foot FORWARD', { size: 15, fill: RED, weight: 700 }) +
    '</svg>';

  /* Figure 3 (summary): one-picture map of the lesson */
  var figMap = '<svg viewBox="0 0 760 470" xmlns="http://www.w3.org/2000/svg">' +
    '<rect width="760" height="470" fill="#f8fafc"/>' +
    '<g stroke="#94a3b8" stroke-width="3" fill="none">' +
      '<path d="M380,176 L128,128"/><path d="M380,176 L380,128"/><path d="M380,176 L632,128"/>' +
      '<path d="M380,290 L190,330"/><path d="M380,290 L570,330"/>' +
    '</g>' +
    box(205, 176, 350, 114, '#dbeafe', BLUE) +
    T(380, 208, 'LỰC MA SÁT', 'FRICTION', { size: 22, weight: 800, fill: '#1e3a8a' }) +
    T(380, 258, 'chống lại sự trượt giữa hai mặt tiếp xúc', 'resists sliding between two touching surfaces', { size: 13.5, fill: INK }) +
    box(10, 26, 236, 102, '#ffffff', MUTED) +
    T(128, 56, 'Ma sát nghỉ', 'Static friction', { size: 17, weight: 800, fill: INK }) +
    T(128, 100, 'bằng đúng lực kéo, tới mức tối đa', 'equals the pull, up to a limit', { size: 12.5, fill: INK }) +
    box(262, 26, 236, 102, '#ffffff', MUTED) +
    T(380, 56, 'Ma sát trượt', 'Sliding friction', { size: 17, weight: 800, fill: INK }) +
    T(380, 100, 'nhỏ hơn mức tối đa của ma sát nghỉ', 'below the static limit', { size: 12.5, fill: INK }) +
    box(514, 26, 236, 102, '#ffffff', MUTED) +
    T(632, 56, 'Ma sát lăn', 'Rolling friction', { size: 17, weight: 800, fill: INK }) +
    T(632, 100, 'nhỏ hơn ma sát trượt rất nhiều', 'far smaller than sliding friction', { size: 12.5, fill: INK }) +
    box(20, 330, 340, 124, '#fef3c7', '#b45309') +
    T(190, 356, 'Lớn hay nhỏ là do đâu?', 'What makes it big or small?', { size: 16, weight: 800, fill: '#78350f' }) +
    T(190, 394, 'CÓ: mặt nhám hơn, ép mạnh hơn', 'YES: rougher surface, harder pressing', { size: 13.5, fill: INK }) +
    T(190, 428, 'GẦN NHƯ KHÔNG: diện tích tiếp xúc', 'ALMOST NOT: contact area', { size: 13.5, fill: INK }) +
    box(400, 330, 340, 124, '#dcfce7', GREEN) +
    T(570, 356, 'Có lợi hay có hại?', 'Helpful or harmful?', { size: 16, weight: 800, fill: '#14532d' }) +
    T(570, 394, 'Lợi (đi, cầm, phanh): làm nhám, ép mạnh', 'Helpful (walk, grip, brake): roughen, press', { size: 13, fill: INK }) +
    T(570, 428, 'Hại (mòn, nóng): bôi trơn, dùng bánh xe', 'Harmful (wear, heat): oil it, use wheels', { size: 13, fill: INK }) +
    '</svg>';

  /* Figure 4 (apply): braking on a dry and a wet road */
  var figBrake = '<svg viewBox="0 0 640 256" xmlns="http://www.w3.org/2000/svg">' +
    '<rect width="640" height="256" fill="#f8fafc"/>' +
    [0, 1].map(function (i) {
      var y = 30 + i * 118, len = i ? 430 : 250, col = i ? '#93c5fd' : '#d6d3d1';
      return '<rect x="20" y="' + (y + 34) + '" width="600" height="16" fill="' + col + '"/>' +
        '<circle cx="62" cy="' + (y + 24) + '" r="11" fill="none" stroke="' + INK + '" stroke-width="4"/><circle cx="104" cy="' + (y + 24) + '" r="11" fill="none" stroke="' + INK + '" stroke-width="4"/>' +
        '<path d="M62,' + (y + 24) + ' L78,' + (y + 4) + ' L98,' + (y + 4) + ' L104,' + (y + 24) + ' M78,' + (y + 4) + ' L86,' + (y + 24) + ' L62,' + (y + 24) + '" fill="none" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' +
        '<line x1="118" y1="' + (y + 58) + '" x2="' + (118 + len) + '" y2="' + (y + 58) + '" stroke="' + RED + '" stroke-width="5"/>' +
        '<line x1="118" y1="' + (y + 50) + '" x2="118" y2="' + (y + 66) + '" stroke="' + RED + '" stroke-width="4"/><line x1="' + (118 + len) + '" y1="' + (y + 50) + '" x2="' + (118 + len) + '" y2="' + (y + 66) + '" stroke="' + RED + '" stroke-width="4"/>' +
        T(118 + len / 2, y + 80, i ? 'Đường ướt: quãng đường phanh dài hơn' : 'Đường khô: quãng đường phanh ngắn', i ? 'Wet road: longer braking distance' : 'Dry road: short braking distance', { size: 14, fill: RED, weight: 700 });
    }).join('') +
    '</svg>';

  KL.registerLesson({
    id: 'p7-friction',
    version: 2,
    minutes: 30,
    summary: { vi: 'Vì sao tủ nặng đẩy mãi không đi, và vì sao không có ma sát thì con không thể bước nổi một bước.', en: 'Why a heavy cupboard refuses to move, and why you could not take one step without friction.' },

    terms: [
      { vi: 'lực ma sát', en: 'friction' },
      { vi: 'ma sát nghỉ', en: 'static friction' },
      { vi: 'ma sát trượt', en: 'sliding friction', note: { vi: 'sách tiếng Anh còn gọi là kinetic friction', en: 'also called kinetic friction' } },
      { vi: 'ma sát lăn', en: 'rolling friction' },
      { vi: 'bề mặt tiếp xúc', en: 'contact surface' },
      { vi: 'lực ép', en: 'pressing force', note: { vi: 'lực vật ép vuông góc lên mặt đỡ', en: 'how hard the object presses straight into the surface' } },
      { vi: 'lực kéo', en: 'pulling force' },
      { vi: 'bôi trơn', en: 'lubrication' },
      { vi: 'quãng đường phanh', en: 'braking distance' }
    ],

    videos: [
      { kind: 'search', lang: 'vi', source: 'YouTube',
        title: { vi: 'Bài giảng Lực ma sát (KHTN 6): ma sát nghỉ, ma sát trượt', en: 'Vietnamese lessons on friction (Science 6): static and sliding friction' },
        url: 'https://www.youtube.com/results?search_query=l%E1%BB%B1c+ma+s%C3%A1t+KHTN+6+ma+s%C3%A1t+ngh%E1%BB%89+ma+s%C3%A1t+tr%C6%B0%E1%BB%A3t+th%C3%AD+nghi%E1%BB%87m' },
      { kind: 'video', lang: 'en', source: 'Khan Academy', verified: '2026-11-28',
        title: { vi: 'Ví dụ về ma sát nghỉ và ma sát trượt (nâng cao, có tính toán)', en: 'Static and kinetic friction example (more advanced, with numbers)' },
        url: 'https://www.youtube.com/watch?v=ZA_D4O6l1lo' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Video tiếng Anh dễ hiểu về các loại ma sát', en: 'Friendly English videos on the types of friction' },
        url: 'https://www.youtube.com/results?search_query=friction+static+sliding+rolling+explained+for+middle+school' }
    ],

    steps: {
      /* 1 ---------------------------------------------------------------- */
      hook: {
        scenario: { vi: 'Con giúp bố đẩy một tủ sách nặng. Đẩy nhẹ: tủ không nhúc nhích. Đẩy mạnh hơn một chút: vẫn không nhúc nhích. Lạ thật: con có đẩy thật mà tủ cứ đứng im, vậy phải có một lực nào đó đang chống lại con.', en: 'You help Dad push a heavy bookcase. A gentle push: it does not budge. A slightly harder push: still nothing. Strange: you really are pushing, yet it stays put, so some force must be pushing back.' },
        prompt: { vi: 'Lúc tủ còn đứng yên, lực ma sát của sàn nhà tác dụng lên tủ lớn bao nhiêu?', en: 'While the bookcase stays still, how big is the friction from the floor on it?' },
        options: [
          { text: { vi: 'Bằng 0, vì tủ có chuyển động đâu mà có ma sát.', en: 'Zero, because nothing is moving so there is no friction.' } },
          { text: { vi: 'Đúng bằng lực con đẩy. Con đẩy mạnh hơn thì nó cũng lớn hơn.', en: 'Exactly equal to your push. Push harder and it gets bigger too.' } },
          { text: { vi: 'Đúng bằng trọng lượng của tủ, dù con đẩy nhẹ hay đẩy mạnh.', en: 'Exactly equal to the weight of the bookcase, however gently or hard you push.' } }
        ],
        answer: 1,
        reveal: { vi: 'Khi tủ đứng yên, lực ma sát nghỉ đúng bằng lực con đẩy và ngược hướng với nó. Con đẩy 20 N, sàn "đẩy lại" 20 N; con đẩy 50 N, sàn đẩy lại 50 N. Chỉ khi con đẩy vượt qua mức lớn nhất mà ma sát nghỉ chịu được thì tủ mới bắt đầu trượt.', en: 'While the bookcase is still, static friction is exactly equal to your push and points the opposite way. Push with 20 N and the floor pushes back with 20 N; push with 50 N and it pushes back with 50 N. Only when your push beats the largest static friction does the bookcase start to slide.' }
      },

      /* 2 ---------------------------------------------------------------- */
      explore: {
        intro: { vi: 'Đây là phòng thí nghiệm của con: một khối hộp, một lực kế lò xo và bốn loại mặt sàn. Mũi tên **xanh** là lực con kéo, mũi tên **đỏ** là lực ma sát. Hãy kéo thật chậm và để ý xem mũi tên đỏ làm gì. Lưu ý: các con số lực trong phòng thí nghiệm này chỉ là số minh hoạ, mặt sàn thật có thể cho số khác.', en: 'This is your lab: a block, a spring scale and four kinds of floor. The **blue** arrow is your pull and the **red** arrow is friction. Pull slowly and watch what the red arrow does. Note: the forces in this lab are illustrative numbers; real floors can give different values.' },
        widget: 'p7-friction/pull-lab',
        tasks: [
          { id: 'hold', auto: true, text: { vi: 'Kéo nhẹ (khoảng 2 N) và giữ nguyên. Khối chưa đi: mũi tên đỏ dài bằng mũi tên xanh không?', en: 'Pull gently (about 2 N) and hold. The block stays: is the red arrow as long as the blue one?' } },
          { id: 'slip', auto: true, text: { vi: 'Tăng lực kéo từ từ đến khi khối bắt đầu trượt. Ngay lúc đó, mũi tên đỏ thay đổi thế nào?', en: 'Slowly increase the pull until the block starts sliding. What happens to the red arrow at that moment?' } },
          { id: 'compare', auto: true, text: { vi: 'Đổi mặt sàn hoặc khối lượng rồi tìm lại lực làm khối bắt đầu trượt. So sánh trong sổ ghi.', en: 'Change the floor or the mass and find the pull that starts the slide again. Compare in the notebook.' } },
          { id: 'area', auto: true, text: { vi: 'Giữ nguyên mặt sàn và khối lượng, thử cả hai cách đặt: nằm và dựng. Lực cần để trượt có khác nhau không?', en: 'Keep the floor and mass the same and try both placements: flat and upright. Does the pull needed to slide change?' } },
          { id: 'wheels', auto: true, text: { vi: 'Lắp bánh xe rồi kéo. Cần bao nhiêu niutơn thì khối chạy?', en: 'Put it on wheels and pull. How many newtons does it take to get going?' } }
        ],
        phet: {
          sim: 'forces-and-motion-basics', locale: 'vi',
          title: { vi: 'Lực và chuyển động: Phần cơ bản', en: 'Forces and Motion: Basics' },
          task: { vi: 'Chọn màn **Ma sát** (Friction). Đẩy thùng gỗ, rồi kéo thanh "Ma sát" về gần mức "Không có". Khi đã đang chạy mà con ngừng đẩy thì thùng còn đi được bao xa?', en: 'Open the **Friction** screen. Push the crate, then slide the "Friction" control down towards "None". Once it is moving and you stop pushing, how far does the crate keep going?' }
        }
      },

      /* 3 ---------------------------------------------------------------- */
      why: {
        blocks: [
          { type: 'text', text: { vi: 'Nhắc lại: **lực** là sự đẩy hoặc kéo, đo bằng niutơn (N). Ta vẽ lực bằng mũi tên: mũi tên chỉ hướng của lực, mũi tên càng dài thì lực càng mạnh. Trong thí nghiệm, con đã thấy một lực không ai tạo ra bằng tay mà vẫn xuất hiện: lực ma sát. Nó từ đâu ra?', en: 'Recall: a **force** is a push or a pull, measured in newtons (N). We draw it as an arrow: the arrow shows the direction, and a longer arrow means a stronger force. In the lab you saw a force that nobody applied by hand, yet it appeared: friction. Where does it come from?' } },
          { type: 'figure', svg: figZoom,
            alt: { vi: 'Bên trái: hộp trên mặt bàn trông phẳng. Bên phải: phóng to chỗ tiếp xúc, hai mặt lởm chởm như răng cưa cài vào nhau.', en: 'Left: a box on a table that looks flat. Right: the contact magnified, two jagged surfaces interlocking like saw teeth.' },
            caption: { vi: 'Mặt nào trông nhẵn đến đâu thì phóng to lên cũng gồ ghề.', en: 'However smooth a surface looks, it is bumpy when magnified.' } },
          { type: 'chain', title: { vi: 'Vì sao có lực ma sát?', en: 'Why does friction exist?' }, items: [
            { vi: 'Nhìn bằng mắt, mặt bàn phẳng lì. Nhưng phóng to lên rất nhiều lần thì mặt nào cũng lồi lõm như một dãy núi tí hon.', en: 'To the eye a table top is flat. Magnified many times, every surface is as bumpy as a tiny mountain range.' },
            { vi: 'Khi hai mặt áp vào nhau, chỗ lồi của mặt này cài vào chỗ lõm của mặt kia. Ở những điểm chạm nhau thật sự, hai mặt còn bám dính vào nhau một chút.', en: 'When two surfaces touch, the bumps of one fit into the dips of the other. At the points of real contact the two surfaces also stick together a little.' },
            { vi: 'Muốn mặt này trượt trên mặt kia, con phải kéo cho các chỗ cài và chỗ dính ấy bật ra. Hai mặt chống lại việc đó. Sự chống lại ấy chính là **lực ma sát**.', en: 'To make one surface slide over the other you must tear those interlocked and sticky spots apart. The surfaces resist. That resistance is **friction**.' },
            { vi: 'Ép mạnh hơn (vật nặng hơn) thì hai mặt cài vào nhau sâu hơn, ở nhiều chỗ hơn: ma sát lớn hơn. Mặt nhám hơn thì núi cao hơn: ma sát cũng lớn hơn. Đúng như sổ ghi của con.', en: 'Press harder (a heavier object) and the surfaces interlock more deeply, in more places: more friction. A rougher surface has taller mountains: more friction too. Just like your notebook showed.' }
          ] },
          { type: 'callout', kind: 'model', text: { vi: 'Hình "núi cài vào nhau" là một mô hình đơn giản hoá. Các nhà khoa học thấy rằng phần lớn ma sát đến từ lực hút giữa các nguyên tử ở những điểm hai mặt chạm nhau thật sự. Vì vậy hai tấm kim loại cực nhẵn và sạch áp vào nhau lại có thể ma sát rất lớn. Với bài này, mô hình gồ ghề là đủ để dự đoán đúng.', en: 'The "interlocking mountains" picture is a simplified model. Scientists find that most friction comes from attraction between atoms at the points of real contact. That is why two extremely smooth, clean metal plates can have very high friction. For this lesson the bumpy model predicts things well enough.' } },
          { type: 'chain', title: { vi: 'Ba kiểu ma sát con vừa gặp', en: 'The three kinds of friction you just met' }, items: [
            { vi: '**Ma sát nghỉ**: xuất hiện khi con kéo mà vật chưa trượt. Nó không có một giá trị cố định: con kéo bao nhiêu, nó chống lại đúng bấy nhiêu, nên vật đứng yên. Nhưng nó có một mức lớn nhất.', en: '**Static friction** appears when you pull and the object has not slid yet. It has no fixed value: it resists exactly as hard as you pull, so the object stays still. But it has a largest possible value.' },
            { vi: '**Ma sát trượt**: khi lực kéo vượt mức lớn nhất ấy, vật bắt đầu trượt. Lúc này lực ma sát gần như không đổi và nhỏ hơn một chút so với mức lớn nhất của ma sát nghỉ. Vì thế làm cho tủ bắt đầu đi thì khó, giữ cho nó đi tiếp lại dễ hơn.', en: '**Sliding friction**: once the pull beats that largest value, the object slides. Friction is now roughly constant and a little smaller than the largest static friction. That is why getting a cupboard moving is hard but keeping it moving is easier.' },
            { vi: '**Ma sát lăn**: khi vật lăn trên bánh xe, hai mặt không bị kéo trượt qua nhau. Lực cản lúc này chủ yếu do bánh xe và mặt đường hơi lún, bẹp xuống ở chỗ tiếp xúc (nói đơn giản), và nó nhỏ hơn ma sát trượt rất nhiều. Đó là lí do con người phát minh ra bánh xe.', en: '**Rolling friction**: when something rolls on wheels, the surfaces are not dragged across each other. The resistance now comes mainly from the wheel and the road squashing slightly where they touch (put simply), and it is far smaller than sliding friction. That is why people invented the wheel.' }
          ] },
          { type: 'check', question: { id: 'c-static', type: 'mcq',
            prompt: { vi: 'Con đẩy ngang một thùng hàng với lực 50 N, thùng không nhúc nhích. Lực ma sát nghỉ của sàn lên thùng lúc này là bao nhiêu?', en: 'You push a crate sideways with 50 N and it does not budge. How big is the static friction from the floor on the crate right now?' },
            options: [
              { text: { vi: '0 N', en: '0 N' }, feedback: { vi: 'Nếu ma sát bằng 0 thì chỉ còn mỗi lực đẩy 50 N của con, và thùng đã phải chuyển động rồi. Thùng đứng yên nghĩa là có một lực khác cân bằng với lực đẩy.', en: 'If friction were zero, your 50 N push would be the only sideways force and the crate would already be moving. Staying still means another force balances your push.' } },
              { text: { vi: '50 N', en: '50 N' }, correct: true, feedback: { vi: 'Thùng đứng yên nên hai lực ngang phải cân bằng: ma sát nghỉ 50 N, ngược hướng lực đẩy.', en: 'The crate is at rest, so the sideways forces balance: 50 N of static friction, opposite to your push.' } },
              { text: { vi: 'Lớn hơn 50 N', en: 'More than 50 N' }, feedback: { vi: 'Nếu ma sát lớn hơn lực đẩy thì thùng sẽ bị đẩy ngược về phía con! Ma sát nghỉ không bao giờ "thắng" lực kéo, nó chỉ hoà.', en: 'If friction were larger than your push, the crate would move back towards you! Static friction never "wins" against the pull; it only ties.' } }
            ],
            explain: { vi: 'Vật đứng yên thì các lực tác dụng lên nó cân bằng nhau. Ma sát nghỉ tự điều chỉnh để bằng đúng lực kéo, cho tới mức lớn nhất của nó.', en: 'An object at rest has balanced forces. Static friction adjusts itself to equal the pull, up to its largest value.' } } },
          { type: 'callout', kind: 'myth', text: { vi: '**"Ma sát luôn cản trở chuyển động."** Chưa đúng. Ma sát chống lại sự *trượt giữa hai bề mặt*, chứ không phải chống lại mọi chuyển động. Khi bước đi, bàn chân con đạp mặt đất về phía sau. Mặt đất không cho đế giày trượt, nên ma sát nghỉ đẩy bàn chân con về phía **trước**. Chính ma sát làm con tiến lên.', en: '**"Friction always opposes motion."** Not quite. Friction opposes *sliding between two surfaces*, not all motion. When you walk, your foot pushes the ground backward. The ground will not let your sole slide, so static friction pushes your foot **forward**. Friction is what moves you ahead.' } },
          { type: 'figure', svg: figWalk,
            alt: { vi: 'Một chiếc giày đang đạp trên mặt đất. Mũi tên xanh dương: chân đạp đất về phía sau. Mũi tên đỏ: ma sát nghỉ của mặt đất đẩy chân về phía trước, cùng hướng con đi. Mũi tên xanh lá: hướng con đi.', en: 'A shoe pushing off the ground. Blue arrow: the foot pushes the ground backward. Red arrow: static friction from the ground pushes the foot forward, the way you walk. Green arrow: the way you walk.' },
            caption: { vi: 'Trên băng trơn, ma sát quá nhỏ: chân trượt ra sau còn người thì không tiến lên được.', en: 'On slippery ice friction is too small: the foot slides back and you go nowhere.' } },
          { type: 'check', question: { id: 'c-truck', type: 'mcq',
            prompt: { vi: 'Một thùng hàng đặt trên sàn xe tải. Xe tăng tốc về phía trước, thùng không trượt mà đi cùng xe. Lực ma sát của sàn xe tác dụng lên thùng hướng về đâu?', en: 'A crate sits on the floor of a truck. The truck speeds up forward and the crate does not slide; it goes along. Which way does friction from the truck floor act on the crate?' },
            options: [
              { text: { vi: 'Về phía trước, cùng hướng xe chạy', en: 'Forward, the way the truck moves' }, correct: true, feedback: { vi: 'Nếu không có ma sát, sàn xe sẽ chạy đi còn thùng ở lại và trượt về phía đuôi xe. Ma sát chống lại sự trượt đó nên nó kéo thùng về phía trước.', en: 'Without friction the floor would drive away and leave the crate sliding towards the back. Friction opposes that sliding, so it pulls the crate forward.' } },
              { text: { vi: 'Về phía sau, ngược hướng xe chạy', en: 'Backward, against the motion' }, feedback: { vi: 'Đây là suy nghĩ "ma sát luôn ngược hướng chuyển động". Nhưng nếu lực duy nhất theo phương ngang hướng về phía sau thì thùng không thể tăng tốc về phía trước cùng xe được.', en: 'This is the "friction always points against motion" idea. But if the only sideways force pointed backward, the crate could not speed up forward with the truck.' } },
              { text: { vi: 'Không có ma sát vì thùng không trượt', en: 'There is no friction because the crate is not sliding' }, feedback: { vi: 'Không trượt chính là nhờ có ma sát nghỉ. Thùng đang tăng tốc nên phải có lực đẩy nó: đó là ma sát nghỉ.', en: 'Not sliding is exactly what static friction achieves. The crate is speeding up, so something must push it: static friction.' } }
            ],
            explain: { vi: 'Muốn biết hướng của ma sát, hãy hỏi: "Nếu trơn tuột thì bề mặt này sẽ trượt về phía nào?" Ma sát hướng ngược lại với phía đó.', en: 'To find the direction of friction, ask: "If it were perfectly slippery, which way would this surface slide?" Friction points the opposite way.' } } },
          { type: 'callout', kind: 'myth', text: { vi: '**"Diện tích tiếp xúc càng lớn thì ma sát càng lớn."** Với các vật rắn, khô thì gần như không. Đặt khối hộp nằm: diện tích rộng nhưng lực ép bị dàn mỏng ra. Dựng đứng lên: diện tích hẹp nhưng mỗi chỗ bị ép mạnh hơn. Hai điều này bù trừ nhau, nên lực ma sát gần như không đổi. (Vật mềm như cao su lốp xe thì phức tạp hơn.)', en: '**"A bigger contact area means more friction."** For dry, solid objects: almost not at all. Lay the block flat: a wide area, but the pressing force is spread thin. Stand it upright: a narrow area, but each spot is pressed harder. The two effects cancel, so friction stays about the same. (Soft materials such as tyre rubber are more complicated.)' } },
          { type: 'text', text: { vi: 'Vậy ma sát là bạn hay thù? Cả hai. **Có lợi** khi ta cần bám: đi bộ, cầm bút, phanh xe, đinh nằm chắc trong tường. Muốn tăng thì làm mặt nhám hơn hoặc ép mạnh hơn. **Có hại** khi nó làm mòn, làm nóng máy và bắt ta tốn sức. Muốn giảm thì làm nhẵn, bôi trơn bằng dầu mỡ, hoặc đổi trượt thành lăn bằng bánh xe, ổ bi.', en: 'So is friction a friend or an enemy? Both. It is **helpful** when we need grip: walking, holding a pen, braking, a nail staying in a wall. To increase it, make surfaces rougher or press harder. It is **harmful** when it wears parts out, heats machines and wastes effort. To reduce it, smooth the surfaces, lubricate with oil or grease, or swap sliding for rolling with wheels and ball bearings.' } }
        ]
      },

      /* 4 ---------------------------------------------------------------- */
      summary: {
        figure: { svg: figMap,
          alt: { vi: 'Sơ đồ: Lực ma sát ở giữa, nối tới ba loại (nghỉ, trượt, lăn), tới các yếu tố ảnh hưởng (độ nhám, lực ép; gần như không phụ thuộc diện tích) và tới mặt lợi, mặt hại.', en: 'Diagram: friction in the centre, linked to its three kinds (static, sliding, rolling), to what affects it (roughness, pressing force; almost not area) and to its helpful and harmful sides.' },
          caption: { vi: 'Cả bài trong một hình.', en: 'The whole lesson in one picture.' } },
        keyPoints: [
          { vi: 'Lực ma sát xuất hiện ở chỗ hai bề mặt tiếp xúc và chống lại sự trượt giữa chúng.', en: 'Friction appears where two surfaces touch and resists sliding between them.' },
          { vi: 'Ma sát nghỉ tự điều chỉnh: bằng đúng lực kéo, cho tới một mức lớn nhất.', en: 'Static friction adjusts itself: equal to the pull, up to a largest value.' },
          { vi: 'Ma sát trượt nhỏ hơn mức lớn nhất của ma sát nghỉ; ma sát lăn nhỏ hơn rất nhiều.', en: 'Sliding friction is below the static limit; rolling friction is far smaller.' },
          { vi: 'Ma sát lớn hơn khi mặt nhám hơn hoặc lực ép mạnh hơn; gần như không phụ thuộc diện tích tiếp xúc.', en: 'Friction grows with rougher surfaces or harder pressing; it hardly depends on contact area.' },
          { vi: 'Ma sát không phải lúc nào cũng cản chuyển động: nhờ nó ta đi được và xe phanh được.', en: 'Friction does not always oppose motion: it lets us walk and lets vehicles brake.' }
        ],
        links: [
          { lesson: 'p7-braking', note: { vi: 'Quãng đường phanh dài hay ngắn là do ma sát giữa lốp và mặt đường.', en: 'Braking distance is set by the friction between tyres and road.' } }
        ]
      },

      /* 5 ---------------------------------------------------------------- */
      practice: {
        questions: [
          { id: 'p-slope', type: 'mcq', kind: 'explain',
            prompt: { vi: 'Quyển sách nằm yên trên mặt bàn hơi nghiêng mà không tuột xuống. Lực nào giữ nó lại, và lực đó hướng về đâu?', en: 'A book rests on a slightly tilted desk without sliding down. Which force holds it, and which way does that force point?' },
            options: [
              { text: { vi: 'Ma sát nghỉ, hướng dọc mặt bàn lên phía trên dốc', en: 'Static friction, pointing up the slope along the desk' }, correct: true, feedback: { vi: 'Nếu trơn tuột, sách sẽ trượt xuống dốc. Ma sát chống lại sự trượt đó nên hướng lên dốc.', en: 'If it were slippery the book would slide down the slope. Friction resists that slide, so it points up the slope.' } },
              { text: { vi: 'Ma sát trượt, hướng xuống dưới dốc', en: 'Sliding friction, pointing down the slope' }, feedback: { vi: 'Sách chưa trượt nên chưa có ma sát trượt. Và một lực hướng xuống dốc sẽ kéo sách tuột nhanh hơn chứ không giữ nó lại.', en: 'The book is not sliding, so there is no sliding friction. And a force pointing down the slope would pull the book down faster, not hold it.' } },
              { text: { vi: 'Không cần lực nào, vật đứng yên thì không có lực', en: 'No force is needed; things at rest have no forces on them' }, feedback: { vi: 'Trọng lực vẫn đang kéo sách xuống dốc. Sách đứng yên vì có lực khác cân bằng lại, chứ không phải vì không có lực.', en: 'Gravity is still pulling the book down the slope. It stays because another force balances that pull, not because there are no forces.' } }
            ],
            explain: { vi: 'Đứng yên không có nghĩa là không có lực, mà là các lực cân bằng nhau. Ở đây ma sát nghỉ cân bằng với phần trọng lực kéo sách xuống dốc.', en: 'At rest does not mean no forces; it means balanced forces. Here static friction balances the part of gravity pulling the book down the slope.' } },

          { id: 'p-error', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Nam đẩy thùng hàng mà thùng không đi. Nam nói: "Thùng không nhúc nhích vì lực ma sát **lớn hơn** lực đẩy của tớ." Câu nói sai ở đâu?', en: 'Nam pushes a crate and it does not move. He says: "It won\'t budge because friction is **bigger than** my push." What is wrong with that?' },
            options: [
              { text: { vi: 'Thùng đứng yên thì ma sát nghỉ đúng bằng lực đẩy, không lớn hơn', en: 'A still crate means static friction equals the push, not exceeds it' }, correct: true, feedback: { vi: 'Nếu ma sát lớn hơn lực đẩy thì tổng lực sẽ hướng về phía Nam và thùng phải chạy ngược lại, điều chưa ai thấy bao giờ.', en: 'If friction were bigger than the push, the net force would point back at Nam and the crate would move towards him, which nobody has ever seen.' } },
              { text: { vi: 'Không sai: ma sát phải lớn hơn lực đẩy thì thùng mới đứng yên được', en: 'Nothing wrong: friction must be bigger than the push for the crate to stay still' }, feedback: { vi: 'Nghe thì hợp lí, nhưng hãy thử nghĩ: nếu một lực lớn hơn lực kia thì vật có đứng yên được không?', en: 'It sounds reasonable, but think: if one force were bigger than the other, could the object stay at rest?' } },
              { text: { vi: 'Vật đứng yên thì không có ma sát, vì ma sát chỉ xuất hiện khi vật đang trượt', en: 'An object at rest has no friction, because friction only appears while sliding' }, feedback: { vi: 'Nếu không có ma sát thì lực đẩy của Nam đã làm thùng chuyển động rồi. Vậy ma sát nghỉ đang làm gì để thùng đứng yên?', en: 'With no friction, Nam\'s push would already have moved the crate. So what is static friction doing to keep it still?' } },
              { text: { vi: 'Thùng không đi là vì trọng lực chứ không liên quan đến ma sát', en: 'The crate stays because of gravity, nothing to do with friction' }, feedback: { vi: 'Trọng lực hướng thẳng xuống, không thể cân bằng với một lực đẩy theo phương ngang. Vậy lực ngang nào cân bằng với lực đẩy, và nó lớn cỡ nào?', en: 'Gravity points straight down and cannot balance a sideways push. Which sideways force balances the push, and how big is it?' } }
            ],
            explain: { vi: 'Thùng không đi vì lực đẩy **chưa vượt qua mức lớn nhất** của ma sát nghỉ. Còn tại lúc đó, hai lực bằng nhau.', en: 'The crate stays because the push **has not beaten the largest value** static friction can reach. At that moment the two forces are equal.' } },

          { id: 'p-double', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Cần kéo 6 N thì một thùng bắt đầu trượt trên sàn gỗ. Nếu chồng thêm một thùng y hệt lên trên (lực ép gấp đôi), cần kéo khoảng bao nhiêu để cả chồng bắt đầu trượt?', en: 'It takes a 6 N pull to start one box sliding on a wooden floor. If you stack an identical box on top (double the pressing force), about how much pull starts the stack sliding?' },
            options: [
              { text: { vi: 'Khoảng 12 N', en: 'About 12 N' }, correct: true, feedback: { vi: 'Lực ép gấp đôi thì hai mặt cài vào nhau nhiều gấp đôi, ma sát nghỉ lớn nhất cũng khoảng gấp đôi.', en: 'Double the pressing force and the surfaces grip about twice as much, so the largest static friction roughly doubles.' } },
              { text: { vi: 'Vẫn 6 N, vì mặt sàn và đáy thùng không đổi', en: 'Still 6 N, because the floor and the box bottom are unchanged' }, feedback: { vi: 'Hai mặt vẫn thế, nhưng chúng bị ép vào nhau mạnh hơn. Trong thí nghiệm, khối 2 kg cần lực kéo lớn hơn khối 1 kg trên cùng mặt sàn.', en: 'The surfaces are the same, but they are pressed together harder. In the lab the 2 kg block needed a bigger pull than the 1 kg block on the same floor.' } },
              { text: { vi: 'Khoảng 3 N, vì thùng nặng hơn thì dễ trượt hơn', en: 'About 3 N, because heavier things slide more easily' }, feedback: { vi: 'Ngược lại: nặng hơn thì ép mạnh hơn, khó trượt hơn. Kéo một chiếc ghế trống dễ hơn nhiều so với khi có người ngồi trên.', en: 'The opposite: heavier means pressed harder and harder to slide. An empty chair is far easier to drag than one with someone sitting on it.' } }
            ],
            explain: { vi: 'Với cùng hai bề mặt, lực ma sát tăng theo lực ép: ép mạnh gấp đôi thì ma sát cũng khoảng gấp đôi.', en: 'For the same pair of surfaces friction grows with the pressing force: twice the pressing, about twice the friction.' } },

          { id: 'p-area', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Một viên gạch đang nằm (mặt rộng tiếp xúc với sàn). Con dựng nó đứng lên mặt hẹp nhất rồi kéo. So với lúc nằm, lực cần để viên gạch bắt đầu trượt sẽ thế nào?', en: 'A brick lies flat (its widest face on the floor). You stand it on its narrowest face and pull. Compared with lying flat, the pull needed to start it sliding is...' },
            options: [
              { text: { vi: 'Gần như không đổi', en: 'About the same' }, correct: true, feedback: { vi: 'Viên gạch vẫn nặng như cũ. Diện tích nhỏ đi nhưng mỗi chỗ tiếp xúc bị ép mạnh hơn, hai điều bù nhau.', en: 'The brick weighs the same. The area is smaller but each contact spot is pressed harder, and the two effects cancel.' } },
              { text: { vi: 'Nhỏ hơn nhiều, vì diện tích tiếp xúc nhỏ hơn', en: 'Much smaller, because the contact area is smaller' }, feedback: { vi: 'Đây là ngộ nhận phổ biến nhất về ma sát. Hãy xem lại sổ ghi: cùng sàn, cùng khối lượng, đổi cách đặt thì lực kéo lúc trượt được ghi thế nào?', en: 'This is the most common misconception about friction. Check your notebook: same floor, same mass — what pull was logged for each placement?' } },
              { text: { vi: 'Lớn hơn nhiều, vì viên gạch cao hơn', en: 'Much larger, because the brick is taller' }, feedback: { vi: 'Chiều cao làm viên gạch dễ đổ hơn, nhưng không làm hai bề mặt bám nhau hơn. Lực ép lên sàn vẫn bằng trọng lượng viên gạch.', en: 'Height makes the brick easier to tip over, but it does not make the surfaces grip more. The pressing force is still the brick\'s weight.' } }
            ],
            explain: { vi: 'Với vật rắn khô, ma sát phụ thuộc vào loại bề mặt và lực ép, gần như không phụ thuộc diện tích tiếp xúc.', en: 'For dry solid objects friction depends on the kind of surfaces and the pressing force, and hardly at all on contact area.' } },

          { id: 'p-number', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Một hộp nằm trên sàn. Kéo 3 N: hộp đứng yên. Kéo 5 N: vẫn đứng yên. Kéo 6,5 N: hộp bắt đầu trượt. Khi con đang kéo 5 N, lực ma sát tác dụng lên hộp là bao nhiêu niutơn?', en: 'A box sits on the floor. Pull with 3 N: it stays. Pull with 5 N: it still stays. Pull with 6.5 N: it starts sliding. While you pull with 5 N, how many newtons of friction act on the box?' },
            answer: 5, tolerance: 0, unit: { vi: 'N', en: 'N' },
            commonErrors: [
              { value: 6.5, feedback: { vi: '6,5 N là mức lớn nhất mà ma sát nghỉ đạt được. Khi con mới kéo 5 N, nó chưa cần lớn tới mức đó.', en: '6.5 N is the largest value static friction can reach. While you pull with only 5 N it does not need to be that big.' } },
              { value: 0, feedback: { vi: 'Nếu ma sát bằng 0 thì lực kéo 5 N đã làm hộp chuyển động rồi.', en: 'If friction were zero, the 5 N pull would already have moved the box.' } },
              { value: 3, feedback: { vi: '3 N là ma sát lúc con kéo 3 N. Giờ con kéo 5 N, ma sát nghỉ đã tự lớn lên theo.', en: '3 N was the friction when you pulled with 3 N. Now you pull with 5 N and static friction has grown to match.' } }
            ],
            wrongFeedback: { vi: 'Hộp đang đứng yên. Vậy lực ma sát phải thế nào so với lực kéo 5 N?', en: 'The box is at rest. So how must friction compare with the 5 N pull?' },
            explain: { vi: 'Hộp đứng yên nên ma sát nghỉ đúng bằng lực kéo: 5 N. Không cần công thức, chỉ cần lí lẽ "đứng yên thì lực cân bằng".', en: 'The box is at rest, so static friction equals the pull: 5 N. No formula needed, only the reasoning "at rest means balanced forces".' } },

          { id: 'p-order', type: 'order', kind: 'explain',
            prompt: { vi: 'Sắp xếp theo lực kéo cần dùng, từ NHỎ NHẤT đến LỚN NHẤT (các thùng giống hệt nhau):', en: 'Put these in order of the pull needed, from SMALLEST to LARGEST (all boxes are identical):' },
            items: [
              { text: { vi: 'Một thùng đặt trên xe đẩy có bánh, trên sàn gạch', en: 'One box on a wheeled trolley, on a tiled floor' } },
              { text: { vi: 'Một thùng trượt trên sàn gạch nhẵn', en: 'One box sliding on a smooth tiled floor' } },
              { text: { vi: 'Một thùng trượt trên thảm nhám', en: 'One box sliding on a rough carpet' } },
              { text: { vi: 'Hai thùng chồng lên nhau, trượt trên thảm nhám', en: 'Two stacked boxes sliding on a rough carpet' } }
            ],
            wrongFeedback: { vi: 'Hãy so từng cặp: lăn hay trượt? Mặt nào nhám hơn? Trường hợp nào ép lên sàn mạnh hơn?', en: 'Compare in pairs: rolling or sliding? Which surface is rougher? Which case presses harder on the floor?' },
            explain: { vi: 'Lăn nhỏ hơn trượt rất nhiều; cùng là trượt thì mặt nhám hơn cho ma sát lớn hơn; cùng mặt thì ép mạnh hơn cho ma sát lớn hơn.', en: 'Rolling is far below sliding; when sliding, a rougher surface gives more friction; on the same surface, pressing harder gives more friction.' } },

          { id: 'p-sort', type: 'classify', kind: 'real-world',
            prompt: { vi: 'Ở mỗi chỗ sau, ma sát là có lợi (người ta muốn nó lớn) hay có hại (người ta tìm cách giảm)?', en: 'In each place, is friction helpful (people want more of it) or harmful (people try to reduce it)?' },
            buckets: [ { id: 'good', label: { vi: 'Có lợi: muốn lớn', en: 'Helpful: want more' } }, { id: 'bad', label: { vi: 'Có hại: muốn giảm', en: 'Harmful: want less' } } ],
            items: [
              { text: { vi: 'Đế giày và mặt đường', en: 'Shoe sole and road' }, bucket: 'good', feedback: { vi: 'Không có ma sát ở đây thì chân trượt ra sau và con không bước tới được.', en: 'Without friction here your foot slips backward and you cannot step forward.' } },
              { text: { vi: 'Má phanh và vành bánh xe', en: 'Brake pad and wheel rim' }, bucket: 'good', feedback: { vi: 'Phanh làm xe chậm lại nhờ ma sát. Phanh dính dầu là rất nguy hiểm.', en: 'Brakes slow the bike by friction. Oily brakes are very dangerous.' } },
              { text: { vi: 'Bàn tay và nắp chai cần vặn', en: 'Hand and a bottle cap you twist' }, bucket: 'good', feedback: { vi: 'Tay ướt và trơn thì vặn mãi không được: ta cần ma sát để nắm chặt.', en: 'With wet, slippery hands the cap will not turn: we need friction to grip.' } },
              { text: { vi: 'Trục bánh xe và ổ trục', en: 'Wheel axle and its bearing' }, bucket: 'bad', feedback: { vi: 'Ma sát ở trục làm bánh quay nặng và mòn trục, nên người ta dùng ổ bi và tra dầu mỡ.', en: 'Friction at the axle makes the wheel hard to turn and wears it out, so people use ball bearings and grease.' } },
              { text: { vi: 'Các mắt xích xe đạp', en: 'Links of a bicycle chain' }, bucket: 'bad', feedback: { vi: 'Xích khô thì kêu, mòn nhanh và đạp nặng. Tra dầu là để giảm ma sát ở đây.', en: 'A dry chain squeaks, wears quickly and makes pedalling hard. Oiling it reduces friction here.' } },
              { text: { vi: 'Đáy tủ và sàn khi cần dời tủ', en: 'Cupboard base and floor when moving it' }, bucket: 'bad', feedback: { vi: 'Lúc cần dời tủ, ma sát bắt ta tốn sức và làm xước sàn. Người ta lót vải hoặc lắp bánh xe.', en: 'When moving a cupboard friction wastes effort and scratches the floor. People put cloth or wheels underneath.' } }
            ],
            explain: { vi: 'Cùng một lực ma sát, ở chỗ cần bám thì nó là bạn, ở chỗ cần chuyển động trơn tru thì nó là thứ phải giảm.', en: 'The same friction is a friend where we need grip and something to reduce where we need smooth motion.' } }
        ]
      },

      /* 6 ---------------------------------------------------------------- */
      apply: {
        intro: { vi: 'Ma sát quyết định chuyện an toàn trên đường. Xe chỉ dừng được nhờ ma sát giữa lốp và mặt đường. Từ lúc bóp phanh đến lúc dừng hẳn, xe còn đi thêm một đoạn gọi là **quãng đường phanh**: ma sát càng nhỏ thì đoạn này càng dài.', en: 'Friction decides how safe we are on the road. A vehicle can stop only because of friction between tyres and road. From braking until fully stopped it travels a further stretch called the **braking distance**: the smaller the friction, the longer this stretch.' },
        figure: { svg: figBrake,
          alt: { vi: 'Hai chiếc xe đạp cùng tốc độ bóp phanh: trên đường khô quãng đường phanh ngắn, trên đường ướt quãng đường phanh dài hơn nhiều.', en: 'Two bicycles braking from the same speed: a short braking distance on a dry road, a much longer one on a wet road.' },
          caption: { vi: 'Cùng tốc độ, cùng xe, chỉ khác mặt đường.', en: 'Same speed, same bike, only the road surface differs.' } },
        questions: [
          { id: 'a-rain', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Vì sao khi trời mưa, người lái xe phải đi chậm hơn và giữ khoảng cách với xe trước xa hơn?', en: 'Why must drivers go slower and keep a bigger gap to the vehicle ahead when it rains?' },
            options: [
              { text: { vi: 'Nước làm giảm ma sát giữa lốp và đường nên xe dừng xa hơn', en: 'Water lowers friction between tyre and road, so the vehicle stops further away' }, correct: true, feedback: { vi: 'Nước lấp vào các chỗ gồ ghề và ngăn bớt cao su chạm vào mặt đường, giống như một lớp bôi trơn.', en: 'Water fills the bumps and keeps some rubber from touching the road, acting like a lubricant.' } },
              { text: { vi: 'Mưa làm xe nặng hơn nhiều, nên xe cần quãng đường dài hơn để dừng lại', en: 'Rain makes the vehicle much heavier, so it needs a longer distance to stop' }, feedback: { vi: 'Vài giọt nước không làm xe nặng thêm bao nhiêu. Và nếu chỉ nặng hơn thì lực ép và ma sát cũng tăng theo.', en: 'A few drops barely add weight. And extra weight alone would also raise the pressing force and the friction.' } },
              { text: { vi: 'Mưa làm ma sát tăng lên nên xe dễ bị khựng lại đột ngột và lật nhào', en: 'Rain increases friction, so the vehicle jerks to a sudden stop and tips over' }, feedback: { vi: 'Ngược lại: đường ướt trơn hơn, tức là ma sát giảm. Hãy nhớ lúc con bước trên nền nhà tắm ướt.', en: 'The opposite: a wet road is more slippery, meaning less friction. Remember walking on a wet bathroom floor.' } }
            ],
            explain: { vi: 'Nước đóng vai trò chất bôi trơn giữa lốp và đường. Ma sát nhỏ hơn thì cần quãng đường dài hơn mới dừng được, nên phải đi chậm và giữ khoảng cách xa.', en: 'Water acts as a lubricant between tyre and road. With less friction it takes a longer distance to stop, hence slower speeds and bigger gaps.' } },

          { id: 'a-tread', type: 'mcq', kind: 'explain',
            prompt: { vi: 'Lốp xe có các rãnh (gai lốp). Lốp mòn nhẵn hết rãnh nguy hiểm nhất khi nào, và vì sao?', en: 'Tyres have grooves (tread). When is a tyre worn completely smooth most dangerous, and why?' },
            options: [
              { text: { vi: 'Đường ướt, xe chạy nhanh: hết rãnh thoát nước, nước kẹt dưới lốp', en: 'Wet road, fast vehicle: no grooves to drain water, so it is trapped under the tyre' }, correct: true, feedback: { vi: 'Rãnh lốp là đường thoát nước. Mất rãnh, lốp như lướt trên một màng nước và mất bám rất nhiều (hiện tượng trượt nước; ở tốc độ thấp lốp mòn trên đường ướt vẫn bám, chỉ kém đi).', en: 'The grooves are drains. Without them the tyre rides on a film of water and loses much of its grip (aquaplaning; at low speed a worn tyre on a wet road still grips, only worse).' } },
              { text: { vi: 'Khi đường khô: lốp nhẵn tiếp xúc với đường ít hơn lốp có rãnh nên dễ trơn', en: 'On dry roads: a smooth tyre touches less of the road than a grooved one, so it slips' }, feedback: { vi: 'Trên đường khô, lốp nhẵn vẫn chạm mặt đường rất nhiều; nó không tự nhiên trơn hẳn đi. Chỗ nguy hiểm thật sự là khi có nước.', en: 'On a dry road a smooth tyre still touches plenty of road; it does not suddenly become slippery. The real danger is when there is water.' } },
              { text: { vi: 'Lúc nào cũng như nhau, vì rãnh lốp chỉ để cho lốp trông đẹp và chạy êm', en: 'It never matters, because the grooves are only for looks and a quiet ride' }, feedback: { vi: 'Rãnh lốp có nhiệm vụ rõ ràng: dẫn nước ra khỏi chỗ lốp chạm đường. Luật giao thông nhiều nước còn quy định độ sâu rãnh tối thiểu.', en: 'The grooves have a clear job: carrying water out from under the tyre. Traffic law in many countries sets a minimum groove depth.' } }
            ],
            explain: { vi: 'Muốn có ma sát thì cao su phải chạm được vào mặt đường. Rãnh lốp giúp đẩy nước đi để việc đó xảy ra.', en: 'For friction the rubber has to reach the road. Tread grooves push the water away so that it can.' } },

          { id: 'a-lock', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Bóp phanh quá gấp có thể làm bánh xe bị khoá cứng và trượt lết trên đường. Trên đường nhựa, so với phanh vừa đủ để bánh vẫn lăn mà không trượt, điều gì xảy ra?', en: 'Braking too hard can lock the wheels so they skid along the road. On tarmac, compared with braking just enough that the wheels keep rolling without slipping, what happens?' },
            options: [
              { text: { vi: 'Xe dừng xa hơn và khó lái, vì ma sát trượt nhỏ hơn mức tối đa của ma sát nghỉ', en: 'The vehicle stops further and is hard to steer, because sliding friction is below the maximum static friction' }, correct: true, feedback: { vi: 'Bánh còn lăn thì chỗ lốp chạm đường không trượt: đường tác dụng ma sát nghỉ, có thể đạt mức lớn nhất. Bánh trượt lết thì chỉ còn ma sát trượt, nhỏ hơn.', en: 'While the wheel rolls, the patch touching the road does not slide: the road supplies static friction, which can reach its largest value. A skidding wheel gets only sliding friction, which is smaller.' } },
              { text: { vi: 'Xe dừng nhanh hơn, vì bánh đã ngừng quay nên không còn gì kéo xe đi tiếp', en: 'It stops sooner, because the wheels have stopped turning so nothing pulls the vehicle on' }, feedback: { vi: 'Bánh ngừng quay không có nghĩa là xe ngừng đi. Thứ làm xe chậm lại là lực ma sát của mặt đường, và khi trượt lết lực này nhỏ đi.', en: 'Wheels that stop turning do not mean the vehicle stops moving. What slows it is friction from the road, and in a skid that force gets smaller.' } },
              { text: { vi: 'Không khác gì, vì cùng loại lốp và cùng mặt đường nên lực của đường lên xe vẫn như nhau', en: 'No difference, since the tyres and road are the same so the force of the road on the vehicle is the same' }, feedback: { vi: 'Cùng hai bề mặt nhưng hai loại ma sát khác nhau. Hãy nhớ lại thí nghiệm: lúc khối bắt đầu trượt, mũi tên đỏ thay đổi thế nào?', en: 'Same surfaces, but two different kinds of friction. Recall the lab: what did the red arrow do when the block began to slide?' } }
            ],
            explain: { vi: 'Đây là lí do xe hiện đại có hệ thống chống bó cứng phanh (ABS): nó nhả rồi bóp phanh rất nhanh để bánh không bị trượt lết.', en: 'This is why modern vehicles have anti-lock brakes (ABS): they release and reapply the brake very quickly so the wheels never skid.' } },

          { id: 'a-increase', type: 'multi', kind: 'real-world',
            prompt: { vi: 'Những việc nào sau đây nhằm làm TĂNG ma sát?', en: 'Which of these are done to INCREASE friction?' },
            options: [
              { text: { vi: 'Rải cát lên đoạn đường đóng băng hoặc dính dầu', en: 'Spreading sand on an icy or oily stretch of road' }, correct: true, feedback: { vi: 'Cát tạo ra một bề mặt nhám để lốp và đế giày bám vào.', en: 'Sand makes a rough surface for tyres and soles to grip.' } },
              { text: { vi: 'Làm đế giày thể thao có nhiều rãnh và gai', en: 'Giving sports shoes grooved, studded soles' }, correct: true, feedback: { vi: 'Đế có gai bám mặt sân tốt hơn, giúp chạy và đổi hướng không bị trượt.', en: 'Studded soles grip the ground better so you can run and turn without slipping.' } },
              { text: { vi: 'Vận động viên xoa bột phấn vào tay trước khi lên xà', en: 'Gymnasts rubbing chalk on their hands before the bar' }, correct: true, feedback: { vi: 'Bột phấn hút mồ hôi, tay khô thì bám xà chắc hơn.', en: 'Chalk soaks up sweat, and dry hands grip the bar more firmly.' } },
              { text: { vi: 'Tra dầu vào bản lề cửa', en: 'Oiling a door hinge' }, feedback: { vi: 'Dầu là chất bôi trơn: nó làm giảm ma sát để cửa quay nhẹ và hết kêu.', en: 'Oil is a lubricant: it reduces friction so the door swings easily and stops squeaking.' } },
              { text: { vi: 'Lắp bánh xe dưới đáy vali', en: 'Fitting wheels under a suitcase' }, feedback: { vi: 'Bánh xe đổi ma sát trượt thành ma sát lăn, nhỏ hơn rất nhiều, tức là giảm ma sát.', en: 'Wheels swap sliding friction for rolling friction, which is far smaller, so this reduces friction.' } }
            ],
            explain: { vi: 'Tăng ma sát: làm nhám, làm khô, ép mạnh hơn. Giảm ma sát: làm nhẵn, bôi trơn, đổi trượt thành lăn.', en: 'More friction: rougher, drier, pressed harder. Less friction: smoother, lubricated, rolling instead of sliding.' } }
        ],
        mission: { vi: 'Buộc một sợi dây thun vào quyển sách dày rồi kéo ngang trên mặt bàn. Dây thun giãn dài bao nhiêu lúc sách bắt đầu trượt? Thử lại khi: (1) chồng thêm một quyển sách lên trên; (2) lót vài cây bút chì tròn bên dưới. Dây thun giãn càng dài nghĩa là lực kéo càng lớn.', en: 'Tie a rubber band to a thick book and pull it sideways across a table. How far does the band stretch when the book starts to slide? Try again with (1) a second book stacked on top; (2) a few round pencils underneath. A longer stretch means a bigger pull.' }
      },

      /* 7 ---------------------------------------------------------------- */
      review: {
        cards: [
          { id: 'what', front: { vi: 'Lực ma sát là gì? Nó xuất hiện ở đâu?', en: 'What is friction? Where does it appear?' },
            back: { vi: 'Là lực xuất hiện ở chỗ hai bề mặt tiếp xúc nhau, chống lại sự trượt giữa hai bề mặt đó.', en: 'A force that appears where two surfaces touch and resists sliding between them.' } },
          { id: 'static-size', front: { vi: 'Con đẩy tủ 30 N mà tủ đứng yên. Ma sát nghỉ là bao nhiêu? Vì sao?', en: 'You push a cupboard with 30 N and it stays still. How big is the static friction? Why?' },
            back: { vi: '30 N. Vật đứng yên thì các lực cân bằng; ma sát nghỉ tự điều chỉnh để bằng đúng lực đẩy.', en: '30 N. At rest the forces balance; static friction adjusts itself to equal the push.' } },
          { id: 'three-kinds', front: { vi: 'Xếp ba loại ma sát theo thứ tự từ lớn đến nhỏ (cùng vật, cùng mặt sàn; với ma sát nghỉ, tính mức lớn nhất của nó).', en: 'Put the three kinds of friction in order from largest to smallest (same object, same floor; for static friction, use its largest value).' },
            back: { vi: 'Mức tối đa của ma sát nghỉ là lớn nhất, rồi ma sát trượt (nhỏ hơn một chút), rồi ma sát lăn (nhỏ hơn rất nhiều).', en: 'The largest value static friction can reach is biggest, then sliding friction (a little smaller), then rolling friction (far smaller).' } },
          { id: 'depends', front: { vi: 'Lực ma sát lớn hay nhỏ phụ thuộc vào những gì?', en: 'What does the size of friction depend on?' },
            back: { vi: 'Loại bề mặt (nhám hay nhẵn, khô hay ướt) và lực ép hai mặt vào nhau. Gần như không phụ thuộc diện tích tiếp xúc.', en: 'The kind of surfaces (rough or smooth, dry or wet) and how hard they are pressed together. Hardly at all on contact area.' } },
          { id: 'why', front: { vi: 'Vì sao có ma sát? Giải thích bằng hình ảnh phóng to.', en: 'Why does friction exist? Explain with the magnified picture.' },
            back: { vi: 'Phóng to lên, mặt nào cũng gồ ghề. Các chỗ lồi lõm cài vào nhau và bám dính ở điểm chạm; muốn trượt phải làm chúng bật ra. (Đây là mô hình đơn giản hoá.)', en: 'Magnified, every surface is bumpy. The bumps interlock and stick at the contact points; sliding means tearing them apart. (This is a simplified model.)' },
            figure: { svg: figZoom, alt: { vi: 'Hai bề mặt gồ ghề cài vào nhau khi phóng to.', en: 'Two bumpy surfaces interlocking when magnified.' } } },
          { id: 'direction', front: { vi: 'Đúng hay sai: "Ma sát luôn ngược hướng chuyển động của vật." Cho một ví dụ.', en: 'True or false: "Friction always points against an object\'s motion." Give an example.' },
            back: { vi: 'Sai. Ma sát chống lại sự trượt giữa hai mặt. Khi đi bộ, chân đạp đất ra sau và ma sát nghỉ đẩy chân về phía trước.', en: 'False. Friction resists sliding between surfaces. When walking, the foot pushes the ground back and static friction pushes the foot forward.' } },
          { id: 'change', front: { vi: 'Nêu hai cách tăng và hai cách giảm ma sát.', en: 'Give two ways to increase friction and two ways to reduce it.' },
            back: { vi: 'Tăng: làm mặt nhám hơn, ép mạnh hơn. Giảm: bôi trơn bằng dầu mỡ, đổi trượt thành lăn (bánh xe, ổ bi).', en: 'Increase: rougher surfaces, pressing harder. Reduce: lubricate with oil or grease, replace sliding by rolling (wheels, bearings).' } },
          { id: 'wet-road', front: { vi: 'Vì sao đường ướt thì phải đi chậm và giữ khoảng cách xa hơn?', en: 'Why go slower and keep a bigger gap on a wet road?' },
            back: { vi: 'Nước làm giảm ma sát giữa lốp và mặt đường, nên quãng đường phanh dài hơn.', en: 'Water lowers the friction between tyres and road, so the braking distance is longer.' } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
