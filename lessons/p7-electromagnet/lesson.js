/* p7-electromagnet: Build a simple electromagnet (KHTN 7 KNTT, Bai 20).
 * Follows p7-magnet. v2 (30/11/2026, upgrade-u2): straight-wire (Oersted) start, current-direction arrows fixed,
 * needle deflection depends on strength, no right-hand rule (not required in KHTN 7), explicit constant-current assumption,
 * safety (short circuit heats the cell), balanced option lengths, real misconceptions as distractors.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var T = KL.svg.t;
  function bi(vi, en) { return { vi: vi, en: en }; }
  function option(vi, en, feedVi, feedEn, correct) {
    return { text: bi(vi, en), feedback: bi(feedVi, feedEn), correct: !!correct };
  }
  function q(id, kind, vi, en, options, whyVi, whyEn) {
    return { id: id, type: 'mcq', kind: kind, prompt: bi(vi, en), options: options, explain: bi(whyVi, whyEn) };
  }
  function card(id, askVi, askEn, answerVi, answerEn) {
    return { id: id, front: bi(askVi, askEn), back: bi(answerVi, answerEn) };
  }
  function svg(content, height) {
    return '<svg viewBox="0 0 640 ' + height + '" xmlns="http://www.w3.org/2000/svg">' +
      '<rect width="640" height="' + height + '" rx="12" fill="#f8fafc"/>' + content + '</svg>';
  }
  function label(x, y, vi, en, color, size) {
    return T(x, y, vi, en, { size: size || 17, fill: color || '#172554', weight: 700 });
  }

  var hookFig = svg(
    '<rect x="60" y="24" width="420" height="14" rx="6" fill="#475569"/>' +
    '<line x1="270" y1="38" x2="270" y2="92" stroke="#475569" stroke-width="4"/>' +
    '<ellipse cx="270" cy="112" rx="64" ry="22" fill="#fbbf24" stroke="#92400e" stroke-width="3"/>' +
    '<ellipse cx="270" cy="112" rx="40" ry="12" fill="none" stroke="#b45309" stroke-width="4"/>' +
    '<rect x="238" y="136" width="10" height="22" rx="4" fill="none" stroke="#475569" stroke-width="2.5"/>' +
    '<rect x="262" y="140" width="10" height="22" rx="4" fill="none" stroke="#475569" stroke-width="2.5"/>' +
    '<rect x="286" y="136" width="10" height="22" rx="4" fill="none" stroke="#475569" stroke-width="2.5"/>' +
    label(270, 196, 'Đĩa nam châm điện hút sắt', 'Electromagnet disc holding steel', '#172554', 16) +
    '<line x1="500" y1="80" x2="500" y2="120" stroke="#1e293b" stroke-width="4"/>' +
    '<line x1="512" y1="90" x2="512" y2="110" stroke="#1e293b" stroke-width="4"/>' +
    '<circle cx="540" cy="100" r="4" fill="#1e293b"/><circle cx="576" cy="100" r="4" fill="#1e293b"/>' +
    '<line x1="540" y1="100" x2="572" y2="82" stroke="#dc2626" stroke-width="4" stroke-linecap="round"/>' +
    label(548, 140, 'Công tắc', 'Switch', '#172554', 15) +
    '<path d="M500 120 L500 170 L334 170 L334 130" fill="none" stroke="#94a3b8" stroke-width="3"/>', 220);

  var mapFig = svg(
    '<rect x="200" y="14" width="240" height="60" rx="12" fill="#dbeafe" stroke="#1d4ed8" stroke-width="3"/>' +
    label(320, 42, 'Nam châm điện', 'Electromagnet', '#1e3a8a', 19) +
    '<path d="M320 74v22M164 96h312M164 96v22M476 96v22M164 214v22M476 214v22" fill="none" stroke="#64748b" stroke-width="3"/>' +
    '<rect x="16" y="118" width="296" height="96" rx="12" fill="#fff" stroke="#94a3b8" stroke-width="3"/>' +
    label(164, 146, 'Cấu tạo', 'Parts', '#172554', 17) +
    label(164, 174, 'Ống dây + lõi sắt non', 'Coil + soft iron core', '#475569', 15) +
    label(164, 198, 'pin + công tắc', 'cells + switch', '#475569', 15) +
    '<rect x="328" y="118" width="296" height="96" rx="12" fill="#fff" stroke="#94a3b8" stroke-width="3"/>' +
    label(476, 146, 'Làm mạnh hơn', 'Make it stronger', '#172554', 17) +
    label(476, 174, 'Thêm vòng dây', 'More turns of wire', '#475569', 15) +
    label(476, 198, 'thêm pin nối tiếp', 'more cells in series', '#475569', 15) +
    '<rect x="16" y="236" width="296" height="96" rx="12" fill="#fff" stroke="#94a3b8" stroke-width="3"/>' +
    label(164, 264, 'Đảo chiều dòng điện', 'Reverse the current', '#172554', 17) +
    label(164, 292, 'Hai cực N, S đổi chỗ', 'N and S swap ends', '#475569', 15) +
    '<rect x="328" y="236" width="296" height="96" rx="12" fill="#fff" stroke="#94a3b8" stroke-width="3"/>' +
    label(476, 264, 'Ngắt dòng điện', 'Switch the current off', '#172554', 17) +
    label(476, 292, 'Hết từ tính, nhả kẹp', 'Magnetism gone, clips fall', '#475569', 15), 348);


  function bar(x, y, width, reverse) {
    var left = reverse ? 'N' : 'S', right = reverse ? 'S' : 'N', colors = { N: '#b91c1c', S: '#1d4ed8' };
    return '<rect x="' + x + '" y="' + y + '" width="' + width / 2 + '" height="38" fill="' + colors[left] + '"/>' +
      '<rect x="' + (x + width / 2) + '" y="' + y + '" width="' + width / 2 + '" height="38" fill="' + colors[right] + '"/>' +
      label(x + width / 4, y + 25, left, left, '#fff', 19) + label(x + 3 * width / 4, y + 25, right, right, '#fff', 19);
  }

  // A live coil acts like a bar magnet: same S and N ends, same field lines outside.
  var coilFig = svg(
    '<defs><marker id="emh" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#0f766e"/></marker></defs>' +
    '<rect x="190" y="72" width="260" height="26" rx="6" fill="#cbd5e1" stroke="#64748b" stroke-width="2"/>' +
    [0, 1, 2, 3, 4, 5].map(function (i) { return '<ellipse cx="' + (212 + i * 43) + '" cy="85" rx="9" ry="30" fill="none" stroke="#b45309" stroke-width="4"/>'; }).join('') +
    '<path d="M450 70C560 4 80 4 190 70" fill="none" stroke="#0f766e" stroke-width="2.5" stroke-dasharray="6 6" marker-end="url(#emh)"/>' +
    label(158, 92, 'S', 'S', '#1d4ed8', 22) + label(482, 92, 'N', 'N', '#b91c1c', 22) +
    label(320, 150, 'Ống dây có dòng điện', 'A coil carrying current', '#172554', 16) +
    label(320, 188, 'cư xử giống', 'behaves like', '#475569', 15) +
    bar(190, 214, 260, false) +
    label(320, 276, 'Thanh nam châm', 'A bar magnet', '#172554', 16), 304);

  KL.registerLesson({
    id: 'p7-electromagnet',
    version: 2,
    minutes: 38,
    summary: bi('Dòng điện làm kim la bàn lệch. Quấn dây quanh lõi sắt non thành nam châm bật tắt được. Đóng mạch thì hút kẹp, ngắt mạch thì nhả.',
      'A current turns a compass needle. Wind wire round a soft iron core for a magnet you can switch: close the circuit and it holds clips, open it and they drop.'),
    terms: [
      { vi: 'nam châm điện', en: 'electromagnet' },
      { vi: 'ống dây', en: 'coil' },
      { vi: 'lõi sắt non', en: 'soft iron core' },
      { vi: 'công tắc', en: 'switch' },
      { vi: 'pin nối tiếp', en: 'cells in series', note: bi('Cực dương của pin này nối với cực âm của pin kia.', 'The positive end of one cell joins the negative end of the next.') },
      { vi: 'tác dụng từ của dòng điện', en: 'magnetic effect of a current', note: bi('Dòng điện chạy trong dây tạo ra từ trường quanh dây.', 'A current in a wire creates a magnetic field around it.') },
      { vi: 'cực từ', en: 'magnetic pole' },
      { vi: 'đoản mạch (nối tắt)', en: 'short circuit', note: bi('Nối hai cực pin bằng dây rất ngắn, dòng điện lớn làm pin và dây nóng lên.', 'Joining the cell terminals with a very short wire: a large current heats the cell and wire.') }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Thầy Nguyễn Chí Sơn', verified: '2026-11-30',
        title: { vi: 'Chế tạo nam châm điện đơn giản', en: 'Building a simple electromagnet' },
        url: 'https://www.youtube.com/watch?v=5SLY7xTtBew' },
      { kind: 'video', lang: 'en', source: 'Cognito', verified: '2026-11-30',
        title: { vi: 'Dòng điện, cuộn dây và nam châm điện', en: 'Current, coils and electromagnets' },
        url: 'https://www.youtube.com/watch?v=LTfP8yPAVFw' },
      { lang: 'vi', kind: 'search', source: 'YouTube', title: bi('Thí nghiệm Oersted: dòng điện làm lệch kim la bàn', 'Oersted experiment in Vietnamese'),
        url: 'https://www.youtube.com/results?search_query=thi+nghiem+Oersted+dong+dien+lam+lech+kim+nam+cham' },
      { lang: 'en', kind: 'search', source: 'YouTube', title: bi('Cần cẩu nam châm điện hoạt động ra sao', 'How a scrap-yard electromagnet crane works'),
        url: 'https://www.youtube.com/results?search_query=how+does+an+electromagnet+crane+work+scrap+yard+explained' }
    ],
    steps: {
      hook: {
        scenario: bi('Ở bãi phế liệu, một cần cẩu nhấc cả đống sắt thép lên, quay sang chỗ khác rồi thả xuống chỉ bằng một nút bấm.',
          'At a scrap yard, a crane lifts a pile of steel, swings it over and drops it at the press of a button.'),
        figure: { svg: hookFig, alt: bi('Cần cẩu có đĩa nam châm điện đang hút các thanh sắt; bên phải là pin và công tắc nối với đĩa.', 'A crane with an electromagnet disc holding steel bars; a battery and switch on the right connect to the disc.') },
        prompt: bi('Làm sao cần cẩu "nhả" sắt đúng lúc người lái bấm nút?', 'How does the crane let go of the steel just when the driver presses the button?'),
        options: [
          { text: bi('Bấm nút để rút nam châm to ra xa đống sắt', 'The button pulls a huge magnet away from the steel') },
          { text: bi('Bấm nút để ngắt dòng điện của nam châm', 'The button cuts the electric current in the magnet') },
          { text: bi('Bấm nút để đổi cực N thành cực S, đẩy sắt ra', 'The button swaps N for S, pushing the steel off') }
        ],
        answer: 1,
        reveal: bi('Cần cẩu dùng nam châm điện. Nam châm này chỉ có từ tính khi có dòng điện chạy trong ống dây. Ngắt công tắc thì từ tính gần như biến mất và sắt rơi xuống. Đổi cực không làm sắt rơi, vì sắt bị cả hai cực hút. Con sẽ tự chế tạo một nam châm như vậy.',
          'The crane uses an electromagnet: it is magnetic only while current flows in its coil. Open the switch and the magnetism almost vanishes, so the steel falls. Swapping poles would not drop it, since steel is drawn by either pole. You will build one yourself.')
      },
      explore: {
        widget: 'p7-electromagnet/bench',
        intro: bi('Ôn nhanh một chút. Dòng điện chỉ chạy khi mạch kín, từ cực dương của pin qua dây, ống dây và công tắc đóng rồi về cực âm. Pin nối tiếp nghĩa là cực dương của pin này nối với cực âm của pin kia. Mỗi lần con chỉ đổi một thứ, và chỉ đóng công tắc vài giây, vì pin nóng dần nếu để lâu (xem thanh Độ nóng).',
          'Quick recap: a current flows only in a closed circuit, from the positive end of the cell through the wire, coil and closed switch to the negative end. Cells in series join the positive end of one to the negative end of the next. Change one thing at a time and close the switch only for a few seconds: the cell heats up if left (watch the heat gauge).'),
        tasks: [
          { id: 'oersted', auto: true, text: bi('Bắt đầu với Dây thẳng. Đóng công tắc và nhìn kim la bàn, rồi ngắt công tắc và nhìn lại. Khi nào kim chỉ Bắc, khi nào kim lệch?', 'Start with the Straight wire. Close the switch and watch the compass, then open it and look again. When does the needle point north, and when does it turn?') },
          { id: 'turns', auto: true, text: bi('Chuyển sang Ống dây quấn với lõi sắt non, công tắc đóng. Kéo Số vòng dây qua ít nhất 3 mức khác nhau. Ở mỗi mức, đếm kẹp giấy và nhìn góc lệch của kim.', 'Switch to the Coil with the soft iron core and the switch closed. Move the turns slider through at least 3 values; count the clips and read the needle angle each time.') },
          { id: 'cells', auto: true, text: bi('Giữ nguyên số vòng và lõi sắt non. Tăng lên 3 pin nối tiếp và so số kẹp với lúc 1 pin.', 'Keep the turns and the iron core fixed. Raise the supply to 3 cells in series and compare the clips with the 1-cell run.') },
          { id: 'core', auto: true, text: bi('Khi đang có dòng điện, con thử lõi gỗ hoặc không lõi, rồi đổi lại lõi sắt non (cùng số vòng, cùng số pin) để so sánh.', 'With the current on: try the wood core or no core, then switch back to soft iron with the same turns and cells to compare.') },
          { id: 'current', auto: true, text: bi('Khi ống dây đang hút được ít nhất một kẹp, bấm Đổi chiều pin và nhìn chữ N, S cùng kim la bàn. Sau đó ngắt công tắc và xem kẹp giấy.', 'Hold at least one clip, press Reverse the battery and watch the N, S letters and the compass; then open the switch and watch the clips.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: bi('Từ dòng điện đến nam châm có công tắc', 'From a current to a magnet with a switch'), items: [
            bi('Dòng điện chạy trong dây thẳng làm kim la bàn lệch khỏi hướng Bắc. Ngắt dòng thì kim lại chỉ Bắc. Vậy dòng điện tạo ra từ trường quanh dây. Đổi chiều dòng thì kim lệch ngược lại.',
              'A current in a straight wire turns a compass needle away from north; cut the current and it points north again. So a current makes a magnetic field around the wire, and reversing it turns the needle the other way.'),
            bi('Một dây thẳng chỉ tạo từ trường yếu. Nếu quấn dây thành nhiều vòng sát nhau, từ trường các vòng sẽ cộng lại trong lòng ống dây. Ống dây có dòng điện giống một thanh nam châm, có hai cực N và S.',
              'One straight wire makes only a weak field. Wind it into many close turns and the turns\' fields add up inside the coil. A coil carrying current acts like a bar magnet with an N and an S pole.'),
            bi('Muốn tìm cực, con đặt la bàn sát một đầu ống dây. Nếu đầu N của kim bị đẩy ra xa thì đầu ống dây đó là cực N. Đổi chiều dòng điện thì hai cực đổi chỗ.',
              'Find the poles with a compass: hold it beside one end of the coil. If the needle\'s N end is pushed away, that end of the coil is an N pole. Reverse the current and the poles swap.'),
            bi('Luồn lõi sắt non vào lòng ống dây. Sắt non bị từ hoá mạnh, và từ trường của nó cộng vào từ trường ống dây. Nhờ vậy nam châm mạnh hơn nhiều so với ống dây không lõi, và hút được nhiều kẹp hơn.',
              'Slide a soft iron core into the coil. The iron magnetises strongly and its field adds to the coil\'s, so the magnet is far stronger than an empty coil and holds more clips.'),
            bi('Ngắt công tắc thì dòng điện bằng 0, từ trường do dòng điện tạo ra biến mất, và lõi sắt non mất gần hết từ tính. Kẹp giấy rơi xuống. Vậy nam châm điện có "công tắc" riêng.',
              'Open the switch: the current is zero, the field made by the current disappears and the soft iron loses almost all its magnetism. The clips fall: the electromagnet has its own switch.')
          ] },
          { type: 'figure', svg: coilFig, alt: bi('Ống dây quấn quanh lõi sắt non, có hai cực S bên trái và N bên phải và đường sức từ đi ra từ N về S; bên dưới là thanh nam châm S, N có cùng dạng.', 'A coil on a soft iron core with S on the left and N on the right and field lines running from N to S; below is a bar magnet with the same S and N.'), caption: bi('Ống dây có dòng điện cư xử như thanh nam châm.', 'A live coil behaves like a bar magnet.') },
          { type: 'callout', kind: 'model', text: bi('Bàn thử dùng quy ước minh hoạ, độ mạnh = hệ số lõi × số vòng × số pin; số kẹp là phần nguyên của độ mạnh chia 20, tối đa 12. La bàn đặt sát ngay dưới dây thẳng nên kim lệch rõ, dù dây thẳng yếu hơn mọi ống dây cùng số pin. Bàn thử giả định dòng điện tăng theo số pin và gần như giữ nguyên khi thêm vài chục vòng (dây ngắn, pin tốt). Thực tế dây dài hơn cản dòng nhiều hơn chút, nên mức tăng thật nhỏ hơn bàn thử.',
            'The bench uses illustrative conventions (the compass sits right under the straight wire, so it turns clearly although a straight wire is weaker than any coil on the same cells): strength = core factor x turns x cells; clips = the whole part of strength / 20, capped at 12. Assumption: the current rises with the number of cells and stays almost the same when a few tens of turns are added (short wire, good cell). In reality longer wire resists the current a bit more, so the real gain is smaller than in the bench.') },
          { type: 'callout', kind: 'myth', text: bi('**"Lõi nào cũng làm nam châm điện mạnh lên."** Không phải. Chỉ vật liệu từ như sắt non mới bị từ hoá mạnh và góp thêm từ trường. Lõi gỗ, nhựa hay không khí gần như không làm từ trường mạnh hơn. Trong bàn thử, lõi gỗ và không lõi hút ít kẹp như nhau, kim cũng lệch rất ít.',
            '**"Any core makes an electromagnet stronger."** Not so. Only a magnetic material like soft iron magnetises strongly and adds to the field. A wood or plastic core, or no core, barely strengthens the field; in the bench, wood and air hold equally few clips and the needle turns very little.') },
          { type: 'chain', title: bi('Vì sao lõi là sắt non, không phải thép cứng?', 'Why a soft iron core and not hard steel?'), items: [
            bi('Cả sắt non và thép cứng đều là vật liệu từ, nhưng sắt non nhiễm từ rất nhanh và mất từ tính gần hết ngay khi ngắt dòng.',
              'Soft iron and hard steel are both magnetic materials, but soft iron magnetises very quickly and loses almost all its magnetism as soon as the current stops.'),
            bi('Thép cứng nhiễm từ khó hơn nhưng giữ từ tính rất lâu, kể cả khi đã ngắt dòng điện.',
              'Hard steel is harder to magnetise but keeps its magnetism for a long time, even after the current stops.'),
            bi('Nam châm điện cần "tắt" được nên lõi là sắt non. Nam châm vĩnh cửu cần giữ từ tính mãi nên làm bằng thép cứng hoặc hợp kim đặc biệt.',
              'An electromagnet must switch off, so its core is soft iron. A permanent magnet must keep its magnetism, so it is made of hard steel or a special alloy.')
          ] },
          { type: 'callout', kind: 'myth', text: bi('**"Đổi chiều dòng điện thì nam châm điện yếu đi."** Không đúng. Đổi chiều chỉ làm hai cực N, S đổi chỗ, độ mạnh giữ nguyên nếu dòng điện lớn như cũ. Đổi chiều không phải là ngắt dòng. Dòng điện vẫn chạy, chỉ chạy theo chiều ngược lại.',
            '**"Reversing the current weakens an electromagnet."** No: reversing only swaps the N and S poles, and the strength stays the same if the current is as large as before. Reversing is not switching off; the current still flows, just the other way.') },
          { type: 'callout', kind: 'warning', text: bi('**An toàn khi tự làm.** Con dùng 1–2 pin kiềm 1,5 V và dây đồng có vỏ cách điện, và làm cùng người lớn. Cuộn dây ngắn nối thẳng vào pin cản dòng rất ít, nên dòng điện lớn và pin, dây nóng nhanh. Vì vậy chỉ đóng mạch vài giây mỗi lần rồi ngắt cho nguội. Thấy nóng thì ngắt ngay. Không nối tắt hai cực pin, và tuyệt đối không cắm dây vào ổ điện gia đình.',
            '**Safety when building at home:** use one or two 1.5 V alkaline cells and insulated copper wire, with an adult. A short coil joined straight to a cell resists the current very little, so the current is large and the cell and wire heat fast: close the circuit only for a few seconds at a time, then open it to cool; if it feels hot, disconnect at once. Never short the cell terminals; never plug the wires into a mains socket.') },
          { type: 'check', question: q('c-off', 'explain', 'Cần cẩu nam châm điện đang hút một tấm sắt. Người lái bấm nút ngắt dòng. Vì sao tấm sắt rơi xuống?',
            'An electromagnet crane is holding a steel plate. The driver presses the button that cuts the current. Why does the plate fall?', [
            option('Hết dòng điện thì từ trường mất, lõi sắt non mất gần hết từ tính', 'No current means no field, and the soft iron loses almost all its magnetism',
              'Sắt non chỉ có từ tính mạnh khi ống dây có dòng điện. Đó là điểm khác với nam châm vĩnh cửu.', 'Soft iron is strongly magnetic only while the coil carries current: that is how it differs from a permanent magnet.', true),
            option('Tấm sắt bị nâng cao nên nhẹ đi và nam châm giữ không nổi', 'The plate is lifted high so it gets lighter and the magnet cannot hold it',
              'Nâng cao không làm sắt nhẹ đi, và sắt cũng không rơi vì độ cao. Bấm nút làm thay đổi dòng điện trong ống dây.', 'Lifting does not make steel lighter, and height is not why it falls. What the button changes is the current in the coil.'),
            option('Dòng điện bị đổi chiều nên cực từ đẩy tấm sắt ra', 'The current is reversed so the pole pushes the plate away',
              'Sắt bị cả cực N lẫn cực S hút, nên đổi chiều không làm sắt rơi. Nút của cần cẩu là ngắt dòng, không phải đổi chiều.', 'Steel is drawn by N and S poles alike, so reversing does not drop it. The crane\'s button cuts the current, not reverses it.')
          ], 'Nam châm điện chỉ mạnh khi có dòng điện. Ngắt dòng là "tắt" lực hút, điều mà nam châm vĩnh cửu không làm được.',
            'An electromagnet is strong only while current flows. Cutting the current switches the pull off: something a permanent magnet cannot do.') },
          { type: 'text', text: bi('**Nam châm vĩnh cửu và nam châm điện.** Nam châm vĩnh cửu luôn có từ tính, không cần nguồn điện, nhưng không tắt được. Nam châm điện chỉ có từ tính khi có dòng điện. Ta có thể bật, tắt, đổi cực và tăng giảm độ mạnh bằng số vòng, số pin. Đổi lại, nó cần nguồn điện và nóng lên khi dòng điện lớn.',
            '**Permanent and electromagnets.** A permanent magnet is always magnetic and needs no power, but it cannot be switched off. An electromagnet is magnetic only with current: you can switch it on and off, swap its poles and change its strength with turns and cells; in return it needs a power source and heats when the current is large.') },
          { type: 'chain', title: bi('Chuông điện: nam châm điện tự bật tắt', 'The electric bell: an electromagnet that switches itself'), items: [
            bi('Đóng công tắc chuông thì dòng điện chạy qua ống dây, lõi sắt non thành nam châm và hút cần búa về phía mình.',
              'Close the bell switch: current runs through the coil, the soft iron becomes a magnet and pulls the hammer arm towards it.'),
            bi('Cần búa bị hút thì gõ vào chuông, đồng thời làm hở tiếp điểm trên đường dây, nên mạch bị ngắt.',
              'Pulled over, the hammer strikes the bell and at the same moment opens a contact in the circuit: the circuit breaks.'),
            bi('Mạch ngắt thì lõi sắt non hết từ tính, lò xo kéo cần búa về, tiếp điểm lại đóng và dòng điện chạy lại. Cứ thế lặp đi lặp lại nên chuông rung liên tục.',
              'With the circuit broken the core loses its magnetism, a spring pulls the arm back, the contact closes again and the current resumes. This repeats, so the bell keeps ringing.')
          ] },
          { type: 'check', question: q('c-needle', 'what-if', 'Hai nam châm điện A và B đặt cách la bàn một khoảng như nhau. Với A, kim lệch 15° khỏi hướng Bắc. Với B, kim lệch 60°. Câu nào đúng?',
            'Electromagnets A and B sit the same distance from a compass. The needle turns 15° from north with A and 60° with B. Which statement is right?', [
            option('Tại chỗ đặt la bàn, B có từ trường mạnh hơn A', 'At the compass, B has a stronger field than A',
              'Từ trường nam châm điện càng mạnh thì càng át từ trường Trái Đất và kéo kim lệch khỏi hướng Bắc càng nhiều.', 'The stronger the electromagnet\'s field, the more it overpowers Earth\'s field and turns the needle from north.', true),
            option('A mạnh hơn, vì kim ít lệch nghĩa là kim bị giữ chặt hơn', 'A is stronger, because a small turn means the needle is held tighter',
              'Kim ít lệch là vì từ trường của A yếu nên từ trường Trái Đất vẫn kéo kim về Bắc.', 'A small turn means A\'s field is weak, so Earth\'s field still holds the needle near north.'),
            option('Hai nam châm mạnh như nhau, kim chỉ lệch thế nào tuỳ may', 'They are equally strong; the turn depends on luck',
              'Cùng khoảng cách mà góc lệch khác nhau thì từ trường khác nhau. Ở bàn thử, góc lệch tăng đều khi thêm vòng và pin.', 'Same distance but different angles means different fields: in the bench the angle grows steadily with more turns and cells.')
          ], 'Kim la bàn cân giữa từ trường Trái Đất và từ trường nam châm điện: nam châm điện càng mạnh, kim càng lệch xa hướng Bắc.',
            'The needle balances Earth\'s field against the electromagnet\'s: the stronger the electromagnet, the farther the needle turns from north.') }
        ]
      },
      summary: {
        figure: { svg: mapFig, alt: bi('Sơ đồ bốn nhánh: cấu tạo gồm ống dây, lõi sắt non, pin, công tắc; thêm vòng hoặc thêm pin nối tiếp thì mạnh hơn; đảo chiều dòng thì N và S đổi chỗ; ngắt dòng thì hết từ tính, nhả kẹp.',
          'Four branches: parts are coil, soft iron core, cells and switch; more turns or more cells in series make it stronger; reversing the current swaps N and S; cutting the current removes the magnetism and drops the clips.') },
        keyPoints: [
          bi('Dòng điện tạo ra từ trường; ống dây có dòng điện giống thanh nam châm, lõi sắt non làm từ trường mạnh hơn nhiều.', 'A current makes a magnetic field; a live coil is like a bar magnet and a soft iron core makes it much stronger.'),
          bi('Mạnh hơn khi thêm pin nối tiếp (dòng lớn hơn) hoặc thêm vòng dây (khi dòng gần như không đổi).', 'It gets stronger with more cells in series (larger current) or more turns (when the current stays about the same).'),
          bi('Đổi chiều dòng điện thì hai cực N, S đổi chỗ, độ mạnh không đổi; tìm cực bằng la bàn.', 'Reversing the current swaps the N and S poles with no change in strength; find the poles with a compass.'),
          bi('Ngắt dòng thì lõi sắt non mất gần hết từ tính. Nam châm điện tắt được, nam châm vĩnh cửu thì không.', 'Cut the current and soft iron loses almost all magnetism: an electromagnet can be switched off, a permanent magnet cannot.'),
          bi('Chỉ đóng mạch vài giây mỗi lần, vì cuộn dây ngắn nối thẳng vào pin cho dòng lớn, làm pin và dây nóng nhanh.', 'Close the circuit only for a few seconds: a short coil straight on a cell gives a large current and heats cell and wire fast.')
        ],
        links: [
          { lesson: 'p7-magnet', note: bi('Ống dây có dòng điện cũng có hai cực N, S, và đường sức đi ra từ N, vào S như thanh nam châm con đã học. Con vẫn dùng la bàn để dò từ trường và cực như ở bài trước. Sắt non chính là vật liệu từ nhiễm từ mạnh mà bài trước đã nhắc.',
            'A live coil has N and S poles and field lines leaving N and entering S, like the bar magnet you studied. You probe its field and poles with a compass as before, and soft iron is the strongly magnetising material mentioned there.') }
        ]
      },
      practice: {
        questions: [
          q('p-turns', 'what-if', 'Giữ nguyên lõi sắt non và số pin, coi như dòng điện gần như không đổi. Con tăng số vòng dây từ 20 lên 60 rồi đóng công tắc. Số kẹp thay đổi thế nào?',
            'Keep the soft iron core and the cells, and treat the current as almost unchanged. Increase the turns from 20 to 60 and close the switch. What happens to the clips?', [
            option('Nhiều kẹp hơn, vì mỗi vòng dây góp thêm từ trường', 'More clips, because each turn adds to the field', 'Cùng dòng điện chạy qua nhiều vòng hơn thì từ trường các vòng cộng lại mạnh hơn.', 'The same current through more turns means more fields adding up.', true),
            option('Ít kẹp hơn, vì dây dài hơn nên cản dòng nhiều hơn', 'Fewer clips, because longer wire resists the current more', 'Dây dài hơn đúng là cản dòng nhiều hơn chút, nhưng đề cho dòng điện gần như không đổi (dây ngắn, pin tốt), nên phần từ trường thêm vào thắng thế.', 'Longer wire does resist a bit more, but the question says the current stays about the same (short wire, good cell), so the extra field wins.'),
            option('Không đổi, vì pin và lõi vẫn như cũ', 'No change, because the cells and core are the same', 'Từ trường còn phụ thuộc số vòng. Ở bàn thử, kéo thanh Số vòng dây và con sẽ thấy số kẹp đổi.', 'The field also depends on the turns. In the bench, move the turns slider and the clip count changes.')
          ], 'Cùng dòng điện và cùng lõi, thêm vòng dây thì từ trường mạnh hơn: hút được nhiều kẹp hơn.',
            'With the same current and core, more turns give a stronger field: more clips.'),
          q('p-cells', 'what-if', 'Cùng một ống dây, cùng lõi sắt non. Thay 1 pin bằng 3 pin nối tiếp. Vì sao nam châm điện hút được nhiều kẹp hơn?',
            'Same coil, same soft iron core. Replace 1 cell with 3 cells in series. Why does the electromagnet hold more clips?', [
            option('Ba pin nối tiếp đẩy dòng điện lớn hơn qua ống dây', 'Three cells in series push a larger current through the coil', 'Nối tiếp thêm pin thì "sức đẩy" dòng điện lớn hơn. Cùng một ống dây, dòng điện lớn hơn thì từ trường mạnh hơn.', 'Extra cells in series raise the push on the current; through the same coil the current is larger and the field stronger.', true),
            option('Dòng điện vẫn như cũ, chỉ là pin dùng được lâu hơn', 'The current is unchanged; the cells just last longer', 'Thêm pin nối tiếp không chỉ để dùng được lâu hơn. Ở bàn thử, số kẹp tăng ngay lúc thêm pin, tức là dòng điện đã lớn hơn.', 'More cells in series do not just last longer: in the bench the clips rise at once when a cell is added, so the current is larger.'),
            option('Ba pin nặng hơn nên ép kẹp vào đầu ống dây chặt hơn', 'Three cells are heavier so they press the clips on harder', 'Pin nằm ở xa, không tì lên kẹp giấy. Điều thay đổi nằm trong mạch điện chứ không phải trọng lượng.', 'The cells sit far away and do not touch the clips. The change is in the circuit, not in the weight.')
          ], 'Cùng một ống dây, thêm pin nối tiếp làm dòng điện lớn hơn, nên từ trường mạnh hơn.',
            'Through the same coil, cells in series give a larger current and a stronger field.'),
          q('p-core', 'explain', 'Cùng số vòng, cùng số pin, lõi sắt non hút nhiều kẹp hơn hẳn lõi gỗ. Vì sao?',
            'Same turns, same cells: the soft iron core holds far more clips than the wood core. Why?', [
            option('Sắt non bị từ hoá mạnh, từ trường của nó cộng vào từ trường ống dây', 'Soft iron magnetises strongly and its field adds to the coil\'s', 'Sắt non là vật liệu từ. Từ trường của ống dây làm nó nhiễm từ, và từ trường của nó cộng vào từ trường chung.', 'Soft iron is a magnetic material: the coil\'s field magnetises it and its field adds to the total.', true),
            option('Sắt dẫn điện tốt hơn gỗ nên dòng điện trong ống dây lớn hơn', 'Iron conducts better than wood so the coil current is larger', 'Dòng điện chạy trong dây đồng đã quấn, còn lõi nằm bên trong và không nối vào mạch. Với lõi gỗ hay sắt, dòng điện vẫn như nhau.', 'The current runs along the wound copper wire and the core is not part of the circuit. With wood or iron the current is the same.'),
            option('Gỗ chắn mất từ trường của dây nên ống dây yếu đi', 'Wood blocks the wire\'s field so the coil gets weaker', 'Gỗ không chắn từ trường, chỉ là không góp thêm từ trường. Từ trường của ống dây vẫn đi qua gỗ gần như nguyên vẹn.', 'Wood does not block the field; it just adds nothing. The coil\'s field passes through wood almost unchanged.')
          ], 'Lõi vật liệu từ như sắt non được từ hoá và làm từ trường mạnh lên nhiều. Gỗ hay không khí thì gần như không.',
            'A core of magnetic material like soft iron is magnetised and greatly strengthens the field; wood or air barely does.'),
          q('p-flip', 'predict', 'Đang đóng công tắc, ống dây hút 6 kẹp. Bấm Đổi chiều pin (mọi thứ khác giữ nguyên). Điều gì xảy ra?',
            'With the switch closed the coil holds 6 clips. Press Reverse the battery (everything else the same). What happens?', [
            option('Vẫn hút 6 kẹp, nhưng hai cực N và S đổi chỗ', 'Still 6 clips, but the N and S poles swap ends', 'Dòng điện lớn như cũ nên độ mạnh không đổi. Chỉ có chiều dòng điện đổi, nên hai cực đổi chỗ.', 'The current is as large as before so the strength is unchanged; only its direction flips, so the poles swap.', true),
            option('Yếu đi, vì dòng điện phải quay đầu nên bị cản', 'It weakens, because the current has to turn round and is held back', 'Đổi chiều pin không cản dòng điện. Ở bàn thử, số kẹp y nguyên, chỉ chữ N, S và kim la bàn đổi.', 'Reversing the battery does not hold the current back: the bench shows the same clips, with only the N, S letters and the needle changing.'),
            option('Kẹp rơi hết, vì dòng điện bị cắt khi đổi chiều', 'All clips fall, because the current is cut when it is reversed', 'Đổi chiều không phải ngắt dòng. Dòng điện vẫn chạy, chỉ chạy theo chiều ngược lại.', 'Reversing is not switching off: current still flows, just the other way.')
          ], 'Đảo chiều dòng điện thì hai cực từ đổi chỗ, từ tính không mất. Độ mạnh giữ nguyên nếu dòng điện lớn như cũ.',
            'Reversing the current swaps the poles without removing the magnetism; the strength stays if the current is as large as before.'),
          q('p-error', 'find-error', 'Bạn của con nói: "Ngắt công tắc rồi lõi sắt vẫn hút kẹp như cũ, vì sắt đã nhiễm từ thì thành nam châm vĩnh cửu." Sai ở đâu?',
            'A friend says: "After opening the switch the iron core still holds clips as before, because once magnetised, iron becomes a permanent magnet." What is wrong?', [
            option('Lõi sắt non mất gần hết từ tính khi ngắt dòng, chỉ thép cứng mới giữ lâu', 'Soft iron loses almost all magnetism when the current stops; only hard steel keeps it', 'Sắt non dễ nhiễm từ và cũng dễ mất từ tính, còn thép cứng mới giữ từ tính như nam châm vĩnh cửu.', 'Soft iron magnetises easily and demagnetises easily; only hard steel keeps magnetism like a permanent magnet.', true),
            option('Lõi vẫn hút nhưng chỉ còn yếu một nửa, vì sắt non giữ lại một nửa từ tính', 'The core still holds but only half as strongly, since soft iron keeps half its magnetism', 'Ở bàn thử, ngắt công tắc thì kẹp rơi hết. Sắt non giữ lại rất ít, không phải một nửa.', 'In the bench, opening the switch drops every clip. Soft iron keeps very little, not half.'),
            option('Bạn đúng, lõi sắt hay thép đã nhiễm từ đều giữ từ tính mãi mãi', 'Your friend is right: any iron or steel core keeps its magnetism for ever once magnetised', 'Con thử xem: hút kẹp, rồi ngắt công tắc và nhìn số kẹp. Kết quả không như bạn nói.', 'Try it: hold some clips, open the switch and watch the count. The result is not what your friend says.')
          ], 'Sắt non được chọn làm lõi vì nó mất từ tính gần như ngay khi ngắt dòng, vì nam châm điện phải "tắt" được.',
            'Soft iron is chosen as the core because it demagnetises almost at once when the current stops: an electromagnet must switch off.'),
          q('p-connect', 'connect', 'Ở bài Nam châm và từ trường, con đã biết bên ngoài nam châm, đường sức từ đi ra từ cực N. Đầu phải của ống dây đang là cực N. Con đặt la bàn trên trục, phía ngoài đầu phải (bỏ qua từ trường Trái Đất). Đầu N của kim chỉ hướng nào?',
            'Recall Magnets and magnetic fields: outside a magnet, field lines leave the N pole. The coil\'s right end is N. A compass sits on the axis beyond that end (ignore Earth\'s field). Where does the needle\'s N end point?', [
            option('Sang phải, ra xa ống dây', 'Right, away from the coil', 'Đường sức đi ra từ N, nên ngay ngoài đầu N trên trục, từ trường hướng ra xa ống dây, và đầu N của kim chỉ theo hướng đó.', 'Field lines leave N, so on the axis beyond the N end the field points away from the coil; the needle\'s N end follows it.', true),
            option('Sang trái, vì đầu N của kim bị hút vào ống dây', 'Left, because the needle\'s N end is drawn into the coil', 'Đầu N của kim bị cực N của ống dây đẩy, chỉ cực S mới hút nó. Từ trường ngoài đầu N hướng ra xa.', 'The needle\'s N end is pushed by the coil\'s N pole; only an S pole would draw it. Beyond N the field points away.'),
            option('Lên trên, vì kim la bàn luôn chỉ Bắc', 'Up, because a compass always points north', 'Đề đã bỏ qua từ trường Trái Đất. Sát ống dây, kim chỉ theo từ trường của ống dây.', 'The question ignores Earth\'s field; close to the coil the needle follows the coil\'s field.')
          ], 'Ống dây có dòng điện cư xử đúng như thanh nam châm đã học. Ngoài cực N, đường sức hướng ra xa, và kim la bàn chỉ theo đường sức.',
            'A live coil behaves exactly like the bar magnet you studied: beyond N the lines point away, and the compass follows them.'),
          { id: 'p-double', type: 'numeric', kind: 'compute',
            prompt: bi('Ở bàn thử (dòng điện tăng theo số pin, lõi sắt non), con tăng gấp đôi số vòng dây và gấp đôi số pin. Độ mạnh của nam châm điện tăng gấp mấy lần?', 'In the bench (current rises with cells, soft iron core) you double the turns and double the cells. By what factor does the strength grow?'),
            hint: bi('Độ mạnh = hệ số lõi × số vòng × số pin.', 'Strength = core factor x turns x cells.'),
            answer: 4, tolerance: 0, unit: bi('lần', 'times'),
            commonErrors: [
              { value: 2, feedback: bi('Con mới tính một trong hai yếu tố. Số vòng gấp đôi và số pin gấp đôi nhân với nhau.', 'You counted only one of the two factors. Doubling the turns and doubling the cells multiply.') },
              { value: 3, feedback: bi('Hai mức tăng nhân với nhau chứ không cộng, nên là 2 × 2.', 'The two increases multiply; they do not add and subtract: 2 x 2.') }
            ],
            wrongFeedback: bi('Con so độ mạnh mới với độ mạnh cũ: (2 × số vòng) × (2 × số pin) so với số vòng × số pin.', 'Write new strength over old: (2 x turns) x (2 x cells) against turns x cells.'),
            explain: bi('Độ mạnh tỉ lệ với số vòng và với số pin, nên gấp đôi cả hai thì gấp 2 × 2 = 4 lần (theo quy ước của bàn thử; thực tế mức tăng nhỏ hơn).', 'Strength is proportional to turns and to cells, so doubling both gives 2 x 2 = 4 times (by the bench convention; in reality the gain is smaller).') },
          { id: 'p-core-class', type: 'classify', kind: 'real-world',
            prompt: bi('Con cần một lõi cho nam châm điện phải "tắt" được. Vật nào phù hợp làm lõi?', 'You need a core for an electromagnet that must switch off. Which objects suit as a core?'),
            buckets: [ { id: 'good', label: bi('Phù hợp làm lõi', 'Suits as a core') }, { id: 'bad', label: bi('Không phù hợp', 'Does not suit') } ],
            items: [
              { text: bi('Thanh sắt non', 'Soft iron bar'), bucket: 'good', feedback: bi('Sắt non nhiễm từ mạnh và mất từ tính nhanh khi ngắt dòng.', 'Soft iron magnetises strongly and loses it quickly when the current stops.') },
              { text: bi('Đinh sắt', 'Iron nail'), bucket: 'good', feedback: bi('Đinh thường là thép mềm, nhiễm từ nhanh và mất từ tính nhanh, đủ tốt cho thí nghiệm ở nhà. Sau khi ngắt, có thể còn dính một kẹp vì còn chút từ tính, như vậy là bình thường.', 'A common nail is mild steel: it magnetises and demagnetises fast, good enough at home. One clip may still cling after switching off from a little leftover magnetism: that is normal.') },
              { text: bi('Thanh gỗ', 'Wooden rod'), bucket: 'bad', feedback: bi('Gỗ không phải vật liệu từ nên không làm từ trường mạnh thêm.', 'Wood is not a magnetic material and adds nothing to the field.') },
              { text: bi('Ống nhựa', 'Plastic tube'), bucket: 'bad', feedback: bi('Nhựa không nhiễm từ, giống như không có lõi.', 'Plastic does not magnetise: the same as no core.') },
              { text: bi('Thanh nhôm', 'Aluminium rod'), bucket: 'bad', feedback: bi('Nhôm không phải vật liệu từ nên không giúp từ trường mạnh lên.', 'Aluminium is not a magnetic material and does not strengthen the field.') },
              { text: bi('Thanh thép cứng của nam châm vĩnh cửu', 'Hard steel bar of a permanent magnet'), bucket: 'bad', feedback: bi('Thép cứng giữ từ tính sau khi ngắt dòng nên nam châm điện không "tắt" được.', 'Hard steel keeps its magnetism after the current stops, so the electromagnet would not switch off.') }
            ],
            explain: bi('Lõi tốt là vật liệu từ, nhiễm từ mạnh nhưng mất từ tính nhanh, tức là sắt non. Thép cứng thì giữ từ tính, còn gỗ, nhựa, nhôm không góp từ trường.', 'A good core is a magnetic material that magnetises strongly but loses it quickly: soft iron. Hard steel keeps its magnetism, while wood, plastic and aluminium add no field.') }
        ]
      },
      apply: {
        intro: bi('Nam châm điện có mặt trong cần cẩu, chuông điện và nhiều máy móc. Con dùng điều vừa học để giải thích chúng và để làm thí nghiệm an toàn.',
          'Electromagnets live inside cranes, electric bells and many machines. Use what you learned to explain them and to experiment safely.'),
        questions: [
          q('a-crane', 'real-world', 'Cần cẩu điện từ ở bãi phế liệu nhấc sắt thép rồi thả vào thùng khác. Thao tác nào giúp nó nhả hàng?',
            'A scrap-yard electromagnet crane lifts steel and drops it into another container. Which action releases the load?', [
            option('Ngắt dòng điện qua ống dây', 'Cut the current through the coil', 'Không còn dòng điện thì lõi sắt non mất gần hết từ tính, lực hút biến mất và hàng rơi xuống.', 'With no current the soft iron loses almost all magnetism, the pull vanishes and the load falls.', true),
            option('Đổi chiều dòng điện để cực N thành cực S', 'Reverse the current so N becomes S', 'Sắt bị cả cực N lẫn cực S hút (vì nó nhiễm từ), nên đổi cực không làm hàng rơi.', 'Steel is drawn by N and S poles alike (it becomes magnetised), so swapping the pole does not drop the load.'),
            option('Nâng cần cẩu cao hơn để lực hút yếu đi', 'Raise the crane higher so the pull weakens', 'Lực hút giữ hàng sát đĩa; nâng cao không làm nó yếu đi, hàng vẫn dính. Chỉ tắt dòng điện mới nhả hàng.', 'The pull holds the load against the disc; lifting does not weaken it and the load stays stuck. Only switching off the current drops it.')
          ], 'Nam châm điện nhả hàng bằng cách ngắt dòng điện. Đó là ưu điểm lớn nhất so với nam châm vĩnh cửu.',
            'An electromagnet releases its load by cutting the current: its biggest advantage over a permanent magnet.'),
          q('a-bell', 'real-world', 'Chuông điện cửa dùng nam châm điện hút một cần búa gõ vào chuông. Vì sao dùng nam châm điện mà không dùng nam châm vĩnh cửu?',
            'An electric doorbell uses an electromagnet to pull a small hammer against the bell. Why an electromagnet rather than a permanent magnet?', [
            option('Dòng điện đóng ngắt liên tục nên cần búa bị hút rồi nhả, gõ liên tục', 'The current keeps switching so the hammer is pulled and released, striking again and again', 'Chuông cần lực hút bật tắt được. Có dòng thì hút, ngắt dòng thì nhả, nên cần búa rung và gõ liên tục.', 'A bell needs a pull that can switch: pull with current, release without, so the hammer keeps striking.', true),
            option('Nam châm điện luôn mạnh hơn nam châm vĩnh cửu nên tiếng chuông to hơn', 'An electromagnet is always stronger than a permanent magnet so the bell is louder', 'Nó không phải lúc nào cũng mạnh hơn. Điều chuông cần là lực hút bật tắt được theo dòng điện.', 'Not always stronger; what a bell needs is a pull that switches with the current.'),
            option('Nam châm vĩnh cửu mất từ tính sau vài lần gõ nên phải thay', 'A permanent magnet loses its magnetism after a few strikes and would need replacing', 'Nam châm vĩnh cửu giữ từ tính rất lâu, nhưng nó hút đều không đổi nên cần búa sẽ dính luôn, không gõ lại được.', 'A permanent magnet keeps its magnetism for long, but its pull never changes so the hammer would just stick and not strike again.')
          ], 'Đóng ngắt dòng điện làm cần búa chuyển động lặp đi lặp lại, điều mà một lực hút không đổi không làm được.',
            'Switching the current creates the hammer\'s repeated motion: something a constant pull cannot do.'),
          q('a-safe', 'real-world', 'Con tự quấn một ống dây ngắn quanh đinh sắt và nối với 1 pin AA qua công tắc. Cách làm nào an toàn?',
            'You wind a short coil round an iron nail and connect it to one AA cell through a switch. Which way of working is safe?', [
            option('Đóng công tắc vài giây rồi ngắt, đợi pin và dây nguội mới thử tiếp', 'Close the switch for a few seconds, open it, and let cell and wire cool before the next try', 'Cuộn ngắn cản dòng rất ít nên dòng điện lớn. Đóng mạch ngắn rồi cho nguội thì pin và dây không quá nóng.', 'A short coil resists the current very little so it is large; short closings with cooling keep cell and wire from overheating.', true),
            option('Giữ công tắc đóng cho đến khi hút đủ kẹp, vì một pin AA không gây hại', 'Keep the switch closed until enough clips are held, since one AA cell is harmless', 'Dòng lớn trong cuộn ngắn làm pin và dây nóng dần, có thể gây bỏng, dù chỉ là một pin nhỏ.', 'The large current in a short coil heats the cell and wire steadily and can cause burns, even from one small cell.'),
            option('Nếu pin ấm lên thì cứ đóng tiếp vì nóng nghĩa là nam châm đang mạnh', 'If the cell warms up keep going, since heat means the magnet is getting stronger', 'Nóng là dấu hiệu dòng lớn đang sinh nhiệt, không làm nam châm mạnh thêm. Thấy nóng phải ngắt ngay.', 'Heat shows a large current wasting energy; it does not make the magnet stronger. If it is hot, disconnect at once.')
          ], 'Chỉ đóng mạch vài giây mỗi lần, dùng pin nhỏ và dây có vỏ cách điện, ngắt ngay khi thấy nóng.',
            'Close the circuit only a few seconds at a time, use small cells and insulated wire, and disconnect at once if it is hot.'),
          { id: 'a-order', type: 'order', kind: 'real-world',
            prompt: bi('Con chế tạo nam châm điện ở nhà. Sắp xếp các bước theo đúng thứ tự an toàn.', 'You build an electromagnet at home. Put the steps in the right, safe order.'),
            items: [
              { text: bi('Quấn dây đồng có vỏ cách điện quanh đinh sắt, chừa hai đầu dây', 'Wind insulated copper wire round an iron nail, leaving two free ends') },
              { text: bi('Cạo sạch lớp sơn cách điện ở hai đầu dây', 'Scrape the insulating varnish from the two wire ends') },
              { text: bi('Nối hai đầu dây với pin qua công tắc đang ngắt', 'Connect the ends to the cell through an open switch') },
              { text: bi('Đóng công tắc vài giây để thử hút kẹp giấy', 'Close the switch for a few seconds to try picking up clips') },
              { text: bi('Ngắt công tắc, đợi nguội rồi mới thay đổi thử tiếp', 'Open the switch, let it cool, then change something and try again') }
            ],
            wrongFeedback: bi('Phải quấn dây và cạo sơn đầu dây trước, nối mạch khi công tắc còn ngắt, và luôn ngắt cho nguội trước khi đổi gì.', 'Wind the wire and scrape the ends first, join the circuit with the switch still open, and always open it to cool before changing anything.'),
            explain: bi('Làm xong phần cơ khí trước, nối mạch khi công tắc ngắt, đóng ngắn để thử, rồi ngắt cho nguội. Làm vậy vừa an toàn vừa cho kết quả đáng tin.', 'Finish the mechanical work first, join the circuit with the switch open, close it briefly to test, then open it to cool: safe and reliable.') },
          q('a-compass', 'real-world', 'Con muốn dùng một la bàn để so xem nam châm điện nào mạnh hơn. Cách làm nào công bằng nhất?',
            'You want to use one compass to see which of two electromagnets is stronger. Which way is a fair test?', [
            option('Đặt la bàn ở cùng khoảng cách và cùng hướng với mỗi ống dây', 'Put the compass at the same distance and orientation from each coil', 'Chỉ đổi nam châm điện, giữ nguyên khoảng cách và hướng, nên góc lệch của kim so sánh được.', 'Only the electromagnet changes, with distance and orientation fixed, so the needle angles can be compared.', true),
            option('Đặt la bàn sát ống dây yếu hơn cho kim dễ thấy', 'Put the compass closer to the weaker coil so the needle is easy to see', 'Đổi khoảng cách làm góc lệch thay đổi theo, nên không biết do ống dây hay do khoảng cách.', 'Changing the distance changes the angle too, so you cannot tell whether the coil or the distance caused it.'),
            option('Dùng hai la bàn khác nhau, mỗi la bàn một ống dây', 'Use two different compasses, one per coil', 'Hai la bàn có thể nhạy khác nhau, nên khác biệt có thể đến từ la bàn chứ không phải từ ống dây.', 'Two compasses may differ in sensitivity, so the difference could come from the compass rather than the coil.')
          ], 'Muốn so sánh công bằng, chỉ đổi một yếu tố (nam châm điện) và giữ nguyên các điều kiện còn lại.',
            'For a fair comparison change one factor (the electromagnet) and keep every other condition the same.')
        ],
        mission: bi('Con cùng người lớn chế tạo nam châm điện. Quấn 20–50 vòng dây đồng có vỏ sơn cách điện quanh một đinh sắt, cạo sạch sơn ở hai đầu dây, rồi nối với 1 pin AA kiềm 1,5 V (không dùng pin sạc dung lượng lớn) qua công tắc. Mỗi lần chỉ đóng công tắc vài giây rồi ngắt cho pin và dây nguội; đếm kẹp giấy hút được. Quấn thêm vòng rồi so lại. Sau khi ngắt, đinh có thể còn giữ một kẹp, vì đinh thường là thép mềm chứ không phải sắt non thật. Như vậy là bình thường. Không nối tắt hai cực pin, và thấy nóng thì ngắt ngay.',
          'With an adult, build an electromagnet: wind 20–50 turns of varnish-insulated copper wire round an iron nail, scrape the varnish from the two ends, and connect it to one 1.5 V alkaline AA cell (not a high-capacity rechargeable) through a switch. Close the switch for only a few seconds at a time, then open it so the cell and wire cool; count the clips held. Add turns and compare. After switching off, one clip may stay on the nail because a common nail is mild steel, not true soft iron: that is normal. Never short the cell terminals; if it feels hot, disconnect at once.')
      },
      review: {
        cards: [
          card('r-build', 'Nam châm điện đơn giản gồm những bộ phận nào?', 'What parts make up a simple electromagnet?',
            'Ống dây quấn quanh lõi sắt non, nối với pin qua công tắc.', 'A coil wound on a soft iron core, connected to cells through a switch.'),
          card('r-oersted', 'Dòng điện chạy trong một dây thẳng có tác dụng gì lên kim la bàn?', 'What does a current in a straight wire do to a compass needle?',
            'Làm kim lệch khỏi hướng Bắc vì dòng điện tạo ra từ trường. Ngắt dòng thì kim chỉ Bắc trở lại.', 'It turns the needle from north because a current makes a field; cut the current and it points north again.'),
          card('r-on', 'Ống dây có dòng điện chạy qua giống gì?', 'What does a coil carrying current behave like?',
            'Giống một thanh nam châm: hai đầu là hai cực N và S, quanh nó có từ trường.', 'Like a bar magnet: its ends are N and S poles, with a magnetic field around it.'),
          card('r-poles', 'Làm sao biết đầu nào của ống dây là cực N?', 'How can you tell which end of a coil is the N pole?',
            'Đặt la bàn sát đầu đó. Nếu đầu N của kim bị đẩy ra xa thì đó là cực N. Đổi chiều dòng thì hai cực đổi chỗ.', 'Put a compass beside that end: if the needle\'s N end is pushed away, it is N. Reverse the current and the poles swap.'),
          card('r-turns', 'Giữ nguyên pin và lõi, thêm vòng dây thì lực hút thế nào?', 'With cells and core fixed, what does adding turns do to the pull?',
            'Mạnh hơn, vì từ trường các vòng cộng lại (khi dòng điện gần như không đổi; dây dài quá thì dòng điện giảm bớt).', 'Stronger: the turns\' fields add up (when the current stays about the same; very long wire cuts the current a bit).'),
          card('r-cells', 'Cùng một dây, thêm pin nối tiếp thì sao?', 'With the same wire, what do extra cells in series do?',
            'Dòng điện lớn hơn, từ trường mạnh hơn, hút nhiều kẹp hơn.', 'A larger current, a stronger field, more clips held.'),
          card('r-core', 'Vì sao dùng lõi sắt non mà không dùng lõi gỗ?', 'Why a soft iron core rather than a wooden one?',
            'Sắt non là vật liệu từ, bị từ hoá mạnh và góp thêm từ trường, còn gỗ gần như không làm từ trường mạnh lên.', 'Soft iron is a magnetic material that magnetises strongly and adds to the field; wood barely strengthens it.'),
          card('r-soft', 'Vì sao lõi nam châm điện là sắt non, không phải thép cứng?', 'Why is an electromagnet\'s core soft iron and not hard steel?',
            'Sắt non mất từ tính gần hết khi ngắt dòng nên nam châm "tắt" được; thép cứng giữ từ tính lâu.', 'Soft iron loses almost all magnetism when the current stops so the magnet switches off; hard steel keeps it.'),
          card('r-off', 'Ngắt công tắc thì lõi sắt non thế nào?', 'What happens to the soft iron core when the switch opens?',
            'Mất gần hết từ tính, kẹp giấy rơi xuống. Đó là cách "tắt" nam châm điện.', 'It loses almost all magnetism and the clips fall. That is how an electromagnet is switched off.'),
          card('r-safe', 'Vì sao khi thí nghiệm chỉ được đóng mạch vài giây mỗi lần?', 'Why close the circuit for only a few seconds at a time?',
            'Cuộn dây ngắn nối thẳng pin cho dòng lớn nên pin và dây nóng nhanh, có thể gây bỏng.', 'A short coil on a cell gives a large current, so cell and wire heat fast and can burn.')
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
