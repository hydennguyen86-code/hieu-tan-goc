/* [Qoder] p7-electromagnet: Build a simple electromagnet (KHTN 7 KNTT, Bai 20).
 * Follows p7-magnet. The bench widget's conventions are stated in the "model" callout.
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

  KL.registerLesson({
    id: 'p7-electromagnet',
    version: 1,
    minutes: 28,
    summary: bi('Quấn dây dẫn quanh lõi sắt non rồi nối với pin qua công tắc: đóng dòng, ống dây thành nam châm; ngắt dòng, nó gần như hết từ tính và nhả kẹp giấy.',
      'Wind wire around a soft iron core and connect it to cells through a switch: with current the coil is a magnet; switch off and it loses almost all magnetism, dropping the clips.'),
    terms: [
      bi('nam châm điện', 'electromagnet'), bi('ống dây', 'coil'), bi('lõi sắt non', 'soft iron core'),
      bi('công tắc', 'switch'), bi('cực từ', 'magnetic pole'), bi('quy tắc nắm tay phải', 'right-hand grip rule')
    ],
    videos: [
      { lang: 'vi', kind: 'search', source: 'YouTube', title: bi('Chế tạo nam châm điện đơn giản KHTN 7', 'Build a simple electromagnet in Vietnamese'),
        url: 'https://www.youtube.com/results?search_query=KHTN+7+Ket+noi+tri+thuc+che+tao+nam+cham+dien+don+gian' },
      { lang: 'en', kind: 'search', source: 'YouTube', title: bi('Thí nghiệm nam châm điện quấn đinh sắt', 'Nail-and-wire electromagnet experiment'),
        url: 'https://www.youtube.com/results?search_query=simple+electromagnet+nail+wire+battery+school+experiment' }
    ],
    steps: {
      hook: {
        scenario: bi('Ở bãi phế liệu, một cần cẩu nhấc cả đống sắt thép lên, quay sang chỗ khác rồi thả xuống chỉ bằng một nút bấm. Nam châm vĩnh cửu hút chặt sắt thì phải gỡ bằng tay mới nhả.',
          'At a scrap yard, a crane lifts a pile of steel, swings it over and drops it at the press of a button. A permanent magnet holds steel so tightly that you must pry it off by hand.'),
        figure: { svg: hookFig, alt: bi('Cần cẩu có đĩa nam châm điện đang hút các thanh sắt; bên phải là pin và công tắc nối với đĩa.', 'A crane with an electromagnet disc holding steel bars; a battery and switch on the right connect to the disc.') },
        prompt: bi('Muốn "tắt" lực hút của nam châm bằng một nút bấm, cần cẩu phải dùng loại nam châm nào?', 'To switch a magnet\'s pull off with a button, what kind of magnet must the crane use?'),
        options: [
          { text: bi('Nam châm điện: ngắt dòng điện là nhả sắt', 'An electromagnet: cut the current and the steel drops') },
          { text: bi('Nam châm vĩnh cửu thật to', 'A very large permanent magnet') },
          { text: bi('Nam châm được hơ nóng trước khi nhấc', 'A magnet heated before each lift') }
        ],
        answer: 0,
        reveal: bi('Nam châm điện chỉ có từ tính khi có dòng điện chạy trong ống dây. Ngắt công tắc, từ tính gần như biến mất và sắt rơi xuống — đó là "nút bấm" của cần cẩu.',
          'An electromagnet is magnetic only while current flows in its coil. Open the switch and the magnetism almost vanishes, so the steel falls — that is the crane\'s button.')
      },
      explore: {
        widget: 'p7-electromagnet/bench',
        intro: bi('Mỗi lần chỉ đổi một thứ: số vòng, số pin, lõi, chiều dòng hoặc công tắc. Nhìn số kẹp giấy và kim la bàn sau mỗi lần đổi.',
          'Change one thing at a time: turns, cells, core, current direction or the switch. Watch the paper clips and the compass after each change.'),
        tasks: [
          { id: 'turns', auto: true, text: bi('Giữ lõi sắt non và công tắc đóng. Kéo thanh Số vòng dây qua ít nhất 3 mức khác nhau, đếm kẹp giấy ở mỗi mức.', 'Keep the soft iron core and the switch closed. Move the turns slider through at least 3 different values and count the clips each time.') },
          { id: 'cells', auto: true, text: bi('Giữ nguyên số vòng và lõi sắt non, công tắc đóng. Tăng lên 3 pin nối tiếp và so số kẹp với lúc 1 pin.', 'Keep the turns and the iron core fixed, switch closed. Raise the supply to 3 cells in series and compare the clips with the 1-cell run.') },
          { id: 'core', auto: true, text: bi('Đang đóng dòng: thử lõi gỗ hoặc không lõi, rồi đổi lại lõi sắt non với cùng số vòng và số pin để so sánh.', 'With the current on: try the wood core or no core, then switch back to soft iron with the same turns and cells to compare.') },
          { id: 'flip', auto: true, text: bi('Đóng công tắc, bấm Đổi chiều pin và nhìn chữ N, S ở hai đầu cùng đầu đỏ của kim la bàn.', 'Close the switch, press Reverse the battery and watch the N and S labels at the two ends and the red end of the compass needle.') },
          { id: 'off', auto: true, text: bi('Sau khi hút được ít nhất một kẹp, ngắt công tắc và xem điều gì xảy ra với kẹp giấy.', 'After holding at least one clip, open the switch and see what happens to the paper clips.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: bi('Từ dòng điện đến nam châm có công tắc', 'From a current to a magnet with a switch'), items: [
            bi('Dòng điện chạy trong dây dẫn tạo ra từ trường quanh dây: đặt la bàn gần dây đang có dòng, kim lệch khỏi hướng Bắc. Không có dòng, kim lại chỉ Bắc.',
              'A current in a wire creates a magnetic field around it: a compass near a live wire turns away from north. With no current, the needle points north again.'),
            bi('Quấn dây thành nhiều vòng sát nhau, từ trường của các vòng cộng lại dọc lòng ống dây. Ống dây có dòng điện giống một thanh nam châm: hai đầu là hai cực N và S.',
              'Wind the wire into many close turns and their fields add up along the coil. A coil carrying current acts like a bar magnet: its two ends are an N pole and an S pole.'),
            bi('Luồng lõi sắt non vào lòng ống dây. Sắt non bị từ hoá mạnh, từ trường mạnh hơn nhiều so với ống dây không lõi, nên hút được nhiều kẹp giấy hơn.',
              'Slide a soft iron core into the coil. The iron becomes strongly magnetised, the field is much stronger than with an empty coil, and it holds more paper clips.'),
            bi('Ngắt công tắc: dòng điện bằng 0, từ trường do dòng điện biến mất, lõi sắt non mất gần hết từ tính. Kẹp giấy rơi xuống: nam châm điện có "công tắc" riêng.',
              'Open the switch: the current is zero, the field made by the current disappears and the soft iron loses almost all its magnetism. The clips fall — the electromagnet has its own switch.')
          ] },
          { type: 'callout', kind: 'model', text: bi('Bàn thử dùng quy ước minh hoạ: cùng một dây nên điện trở coi như không đổi, thêm pin nối tiếp là tăng dòng điện; "độ mạnh" = hệ số lõi × số vòng × số pin, một đơn vị quy ước chỉ để so sánh các lần thử; số kẹp hút được là phần nguyên của độ mạnh chia 20, tối đa 12. Lõi gỗ và không khí cùng hệ số nhỏ; lõi sắt non ngắt dòng là hết từ tính.',
            'The bench uses illustrative conventions: the same wire means constant resistance, so cells in series raise the current; "strength" = core factor x turns x cells, an arbitrary unit used only to compare runs; clips held = the whole part of strength / 20, capped at 12. Wood and air share the same small factor; soft iron loses its magnetism when the current is off.') },
          { type: 'callout', kind: 'myth', text: bi('**"Lõi nào cũng làm nam châm điện mạnh lên."** Không phải. Chỉ vật liệu sắt từ như sắt non mới bị từ hoá mạnh và góp thêm từ trường. Lõi gỗ, nhựa hay không khí gần như không làm từ trường mạnh hơn; trong bàn thử, lõi gỗ và không lõi hút ít kẹp như nhau.',
            '**"Any core makes an electromagnet stronger."** Not so. Only ferromagnetic materials like soft iron magnetise strongly and add to the field. A wood or plastic core, or no core at all, barely strengthens the field; in the bench, wood and air hold equally few clips.') },
          { type: 'callout', kind: 'warning', text: bi('**An toàn khi tự làm ở nhà:** chỉ dùng 1–2 pin nhỏ 1,5 V và dây đồng có vỏ bọc, làm cùng người lớn. Không nối dây trực tiếp giữa hai cực pin (đoản mạch): dây và pin có thể nóng lên, gây bỏng hoặc hỏng pin. Dây ấm lên thì ngắt ngay. Tuyệt đối không cắm dây thí nghiệm vào ổ điện gia đình.',
            '**Safety when building at home:** use only one or two small 1.5 V cells and insulated copper wire, with an adult. Never connect a wire straight across the cell terminals (a short circuit): wire and cell can heat up, causing burns or damage. If the wire feels warm, disconnect at once. Never plug experiment wires into a mains socket.') },
          { type: 'chain', title: bi('Tìm cực bằng quy tắc nắm tay phải', 'Finding the poles with the right-hand grip rule'), items: [
            bi('Nắm bàn tay phải ôm lấy ống dây sao cho bốn ngón tay khum theo chiều dòng điện chạy trong các vòng dây.',
              'Grip the coil with your right hand so the four curled fingers follow the direction of the current around the turns.'),
            bi('Ngón cái choãi ra dọc theo ống dây chỉ về phía cực N của nam châm điện.',
              'The stretched thumb, pointing along the coil, points towards the electromagnet\'s N pole.'),
            bi('Đổi chiều dòng điện thì chiều khum của các ngón tay đổi theo, ngón cái chỉ về đầu kia: hai cực N và S đổi chỗ.',
              'Reverse the current and the fingers curl the other way, so the thumb points to the other end: N and S swap places.')
          ] },
          { type: 'check', question: q('c-off', 'explain', 'Cần cẩu nam châm điện đang hút một tấm sắt. Người lái bấm nút ngắt dòng. Vì sao tấm sắt rơi xuống?',
            'An electromagnet crane is holding a steel plate. The driver presses the button that cuts the current. Why does the plate fall?', [
            option('Dòng điện bằng 0 thì từ trường của ống dây biến mất, lõi sắt non mất gần hết từ tính', 'With zero current the coil\'s field disappears and the soft iron loses almost all its magnetism',
              'Sắt non chỉ giữ từ tính khi có dòng điện nuôi ống dây — đó là điểm khác nam châm vĩnh cửu.', 'Soft iron keeps its magnetism only while the coil is fed with current — that is how it differs from a permanent magnet.', true),
            option('Vì tấm sắt tự đẩy nam châm khi bị nhấc lên cao', 'Because the plate repels the magnet once lifted high',
              'Độ cao không đổi tính chất của sắt. Con hãy nghĩ: thứ gì tạo ra từ tính của cần cẩu, và nút bấm đã tắt thứ gì?', 'Height does not change the steel. Think: what creates the crane\'s magnetism, and what did the button switch off?'),
            option('Vì nam châm vĩnh cửu trong cần cẩu đã yếu đi', 'Because the permanent magnet inside the crane has weakened',
              'Cần cẩu này không dùng nam châm vĩnh cửu. Hãy xem lại: từ tính của nó đến từ đâu?', 'This crane uses no permanent magnet. Look again: where does its magnetism come from?')
          ], 'Nam châm điện chỉ mạnh khi có dòng điện. Ngắt dòng là "tắt" lực hút — điều nam châm vĩnh cửu không làm được.',
            'An electromagnet is strong only while current flows. Cutting the current switches the pull off — something a permanent magnet cannot do.') }
        ]
      },
      summary: {
        figure: { svg: mapFig, alt: bi('Sơ đồ bốn nhánh: cấu tạo gồm ống dây, lõi sắt non, pin, công tắc; thêm vòng hoặc thêm pin nối tiếp thì mạnh hơn; đảo chiều dòng thì N và S đổi chỗ; ngắt dòng thì hết từ tính, nhả kẹp.',
          'Four branches: parts are coil, soft iron core, cells and switch; more turns or more cells in series make it stronger; reversing the current swaps N and S; cutting the current removes the magnetism and drops the clips.') },
        keyPoints: [
          bi('Ống dây có dòng điện có từ trường giống thanh nam châm; lõi sắt non làm từ trường mạnh hơn nhiều.', 'A coil carrying current has a field like a bar magnet; a soft iron core makes it much stronger.'),
          bi('Cùng một dây: thêm vòng hoặc thêm pin nối tiếp thì nam châm điện mạnh hơn.', 'With the same wire: more turns or more cells in series make the electromagnet stronger.'),
          bi('Đổi chiều dòng điện thì hai cực N, S đổi chỗ (quy tắc nắm tay phải).', 'Reversing the current swaps the N and S poles (right-hand grip rule).'),
          bi('Ngắt dòng, lõi sắt non mất gần hết từ tính: nam châm điện "tắt" được, nam châm vĩnh cửu thì không.', 'Cut the current and soft iron loses almost all magnetism: an electromagnet can be switched off, a permanent magnet cannot.')
        ],
        links: [
          { lesson: 'p7-magnet', note: bi('Ống dây có dòng điện cũng có hai cực N, S và đường sức từ đi ra từ N, vào S như thanh nam châm đã học; dùng la bàn dò hướng từ trường y như bài trước.',
            'A live coil has N and S poles and field lines leaving N and entering S, just like the bar magnet you studied; probe its field with a compass exactly as in that lesson.') }
        ]
      },
      practice: {
        questions: [
          q('p-turns', 'what-if', 'Giữ nguyên lõi sắt non và số pin. Tăng số vòng dây từ 20 lên 60 rồi đóng công tắc. Số kẹp giấy hút được thay đổi thế nào?',
            'Keep the soft iron core and the cells fixed. Increase the turns from 20 to 60 and close the switch. What happens to the number of clips held?', [
            option('Nhiều kẹp hơn', 'More clips', 'Mỗi vòng dây góp thêm từ trường; nhiều vòng hơn thì từ trường trong ống dây mạnh hơn.', 'Each turn adds to the field; more turns mean a stronger field inside the coil.', true),
            option('Ít kẹp hơn vì dây dài hơn, nặng hơn', 'Fewer clips, because the wire is longer and heavier', 'Dây dài hơn không kéo kẹp xuống. Hãy so từ trường của 20 vòng với 60 vòng khi cùng một dòng điện chạy qua.', 'A longer wire does not pull clips down. Compare the field of 20 turns with 60 turns carrying the same current.'),
            option('Không đổi vì pin không đổi', 'Unchanged, because the cells are unchanged', 'Pin giữ dòng điện như cũ, nhưng từ trường còn phụ thuộc số vòng dây. Trong bàn thử, con kéo thanh Số vòng dây và xem số kẹp.', 'The cells keep the current the same, but the field also depends on the number of turns. In the bench, move the turns slider and watch the clips.')
          ], 'Cùng dòng điện và cùng lõi, thêm vòng dây thì từ trường mạnh hơn: nam châm điện hút được nhiều kẹp hơn.',
            'With the same current and core, more turns give a stronger field: the electromagnet holds more clips.'),
          q('p-cells', 'what-if', 'Cùng một dây quấn, cùng lõi sắt non. Thay 1 pin bằng 3 pin ghép nối tiếp. Vì sao nam châm điện hút được nhiều kẹp hơn?',
            'Same winding, same soft iron core. Replace 1 cell with 3 cells in series. Why does the electromagnet hold more clips?', [
            option('Pin nối tiếp làm dòng điện trong dây lớn hơn, từ trường mạnh hơn', 'Cells in series drive a larger current through the wire, so the field is stronger', 'Thêm pin nối tiếp là tăng "sức đẩy" dòng điện; cùng một dây thì dòng điện lớn hơn.', 'Cells in series raise the push on the current; through the same wire, the current is larger.', true),
            option('Vì 3 pin nặng hơn nên ép kẹp chặt hơn', 'Because 3 cells are heavier and press the clips harder', 'Trọng lượng của pin không tác dụng lên kẹp giấy ở đầu ống dây. Điều thay đổi nằm trong mạch điện.', 'The weight of the cells does not act on the clips at the coil tip. The change is inside the circuit.'),
            option('Vì nhiều pin hơn thì số vòng dây tự tăng lên', 'Because more cells automatically add more turns', 'Số vòng dây do con quấn, pin không tự quấn thêm dây. Hãy nghĩ xem pin nối tiếp làm đổi đại lượng nào của dòng điện.', 'You wind the turns; cells cannot wind more wire. Think about which quantity of the current the series cells change.')
          ], 'Với cùng một dây (điện trở như cũ), thêm pin nối tiếp làm dòng điện lớn hơn, từ trường mạnh hơn.',
            'Through the same wire (same resistance), cells in series give a larger current and a stronger field.'),
          q('p-core', 'explain', 'Cùng số vòng, cùng số pin, lõi sắt non hút nhiều kẹp hơn hẳn lõi gỗ. Vì sao?',
            'Same turns, same cells: the soft iron core holds far more clips than the wood core. Why?', [
            option('Sắt non bị từ hoá mạnh, góp thêm từ trường với ống dây', 'Soft iron magnetises strongly and adds its field to the coil\'s', 'Sắt non là vật liệu sắt từ: từ trường của ống dây làm nó nhiễm từ, và từ trường của nó cộng vào từ trường chung.', 'Soft iron is ferromagnetic: the coil\'s field magnetises it, and its field adds to the total.', true),
            option('Vì sắt nặng hơn gỗ nên hút khoẻ hơn', 'Because iron is heavier than wood, so it pulls harder', 'Cân nặng của lõi không quyết định lực hút. Hãy nghĩ xem vật liệu nào bị từ trường làm cho nhiễm từ.', 'The core\'s weight does not set the pull. Think about which materials a field can magnetise.'),
            option('Vì gỗ chắn mất từ trường của dây', 'Because wood blocks the wire\'s field', 'Gỗ không chắn từ trường; nó chỉ không góp thêm từ trường. Từ trường của ống dây vẫn đi qua gỗ gần như nguyên vẹn.', 'Wood does not block the field; it simply adds nothing. The coil\'s field passes through wood almost unchanged.')
          ], 'Lõi sắt từ như sắt non được từ hoá và làm từ trường mạnh lên nhiều; gỗ hay không khí thì gần như không.',
            'A ferromagnetic core like soft iron is magnetised and greatly strengthens the field; wood or air barely does.'),
          q('p-flip', 'predict', 'Đang đóng công tắc, ống dây hút 6 kẹp. Bấm Đổi chiều pin (giữ nguyên mọi thứ khác). Điều gì xảy ra?',
            'With the switch closed the coil holds 6 clips. Press Reverse the battery (everything else stays the same). What happens?', [
            option('Vẫn hút 6 kẹp, nhưng hai cực N và S đổi chỗ', 'Still 6 clips, but the N and S poles swap ends', 'Độ mạnh không đổi vì dòng điện lớn như cũ; chỉ chiều dòng đổi nên cực đổi theo quy tắc nắm tay phải.', 'The strength is unchanged because the current is as large as before; only its direction flips, so the poles swap by the right-hand rule.', true),
            option('Kẹp rơi hết vì từ tính bị triệt tiêu', 'All clips fall because the magnetism cancels out', 'Đổi chiều không phải là ngắt dòng: dòng điện vẫn chạy, chỉ chạy theo chiều ngược lại.', 'Reversing is not switching off: current still flows, just the other way.'),
            option('Hút 12 kẹp vì hai chiều cộng lại', '12 clips, because the two directions add up', 'Chỉ có một chiều dòng điện tại mỗi thời điểm; chiều cũ không còn để cộng thêm.', 'There is only one current direction at a time; the old direction is gone, not added.')
          ], 'Đảo chiều dòng điện đảo hai cực từ chứ không làm mất từ tính; độ mạnh giữ nguyên nếu dòng điện lớn như cũ.',
            'Reversing the current swaps the poles without removing the magnetism; the strength stays if the current is as large as before.'),
          q('p-error', 'find-error', 'Bạn của con nói: "Ngắt công tắc rồi lõi sắt vẫn hút kẹp như cũ, vì sắt đã bị nhiễm từ thì thành nam châm vĩnh cửu." Sai ở đâu?',
            'A friend says: "After opening the switch the iron core still holds clips as before, because once magnetised, iron becomes a permanent magnet." What is wrong?', [
            option('Lõi sắt non mất gần hết từ tính khi ngắt dòng, nên kẹp rơi', 'Soft iron loses almost all magnetism when the current stops, so the clips fall', 'Sắt non dễ nhiễm từ nhưng cũng dễ mất từ tính; chỉ thép cứng mới giữ từ tính lâu như nam châm vĩnh cửu.', 'Soft iron magnetises easily but also demagnetises easily; only hard steel keeps magnetism like a permanent magnet.', true),
            option('Không sai: mọi lõi sắt đều giữ từ tính mãi mãi', 'Nothing: every iron core keeps its magnetism forever', 'Con hãy thử trong bàn thử: hút kẹp rồi ngắt công tắc và nhìn số kẹp. Kết quả có như bạn nói không?', 'Try it in the bench: hold some clips, open the switch and watch the count. Does the result match your friend?'),
            option('Sai ở chỗ ngắt công tắc thì pin hết điện ngay', 'The error is that opening the switch drains the cell at once', 'Ngắt công tắc chỉ cắt dòng điện, pin vẫn còn điện. Điều cần xét là từ tính của lõi khi không còn dòng điện.', 'Opening the switch only cuts the current; the cell still has charge. What matters is the core\'s magnetism with no current.')
          ], 'Sắt non được chọn làm lõi chính vì nó mất từ tính gần như ngay khi ngắt dòng — nam châm điện phải "tắt" được.',
            'Soft iron is chosen as the core precisely because it demagnetises almost immediately — an electromagnet must be switchable off.'),
          q('p-connect', 'connect', 'Nhớ bài Nam châm và từ trường: bên ngoài nam châm, đường sức từ đi ra từ cực N. Đầu phải ống dây đang là cực N. Đặt la bàn trên trục, phía ngoài đầu phải (bỏ qua từ trường Trái Đất). Đầu N của kim chỉ hướng nào?',
            'Recall Magnets and magnetic fields: outside a magnet, field lines leave the N pole. The coil\'s right end is N. A compass sits on the axis beyond that end (ignore Earth\'s field). Where does the needle\'s N end point?', [
            option('Sang phải, ra xa ống dây', 'Right, away from the coil', 'Đường sức đi ra từ N, nên ngay ngoài đầu N trên trục, từ trường hướng ra xa ống dây; đầu N kim chỉ theo hướng đó.', 'Field lines leave N, so on the axis beyond the N end the field points away from the coil; the needle\'s N end follows it.', true),
            option('Sang trái, chĩa vào ống dây', 'Left, into the coil', 'Hướng chĩa vào ống dây là hướng đi vào cực S. Hãy nhớ đường sức bên ngoài đi ra từ cực nào.', 'Pointing into the coil is the direction that enters an S pole. Remember which pole the outside lines leave.'),
            option('Lên trên vì kim la bàn luôn chỉ Bắc', 'Up, because a compass always points north', 'Đề bài đã bỏ qua từ trường Trái Đất; gần ống dây, kim chỉ theo từ trường của ống dây.', 'The question ignores Earth\'s field; near the coil the needle follows the coil\'s field.')
          ], 'Ống dây có dòng điện cư xử đúng như thanh nam châm đã học: ngoài cực N, đường sức hướng ra xa, và kim la bàn chỉ theo đường sức.',
            'A live coil behaves exactly like the bar magnet you studied: beyond N the lines point away, and the compass follows them.'),
          q('p-rule', 'explain', 'Dùng quy tắc nắm tay phải cho ống dây: bốn ngón tay khum theo chiều dòng điện trong các vòng dây. Ngón cái choãi ra chỉ về đâu?',
            'Apply the right-hand grip rule to the coil: the four fingers curl with the current around the turns. Where does the stretched thumb point?', [
            option('Cực N của nam châm điện', 'To the electromagnet\'s N pole', 'Quy ước của quy tắc: bốn ngón khum theo chiều dòng điện, ngón cái chỉ cực N.', 'The rule\'s convention: fingers curl with the current, the thumb points to N.', true),
            option('Cực S của nam châm điện', 'To the electromagnet\'s S pole', 'Quy tắc này gắn ngón cái với một cực xác định. Hãy xem lại chuỗi lập luận "Tìm cực bằng quy tắc nắm tay phải" trong bài.', 'The rule ties the thumb to one specific pole. Re-read the chain "Finding the poles with the right-hand grip rule" in this lesson.'),
            option('Chiều dòng điện chạy trong dây', 'Along the current in the wire', 'Chiều dòng điện là chiều khum của bốn ngón tay, không phải hướng ngón cái.', 'The current\'s direction is the curl of the four fingers, not the thumb\'s direction.')
          ], 'Quy tắc nắm tay phải: bốn ngón khum theo chiều dòng điện, ngón cái chỉ cực N. Đổi chiều dòng thì ngón cái chỉ đầu kia.',
            'Right-hand grip rule: fingers curl with the current, thumb points to N. Reverse the current and the thumb points to the other end.')
        ]
      },
      apply: {
        intro: bi('Nam châm điện có mặt trong cần cẩu, chuông điện và nhiều máy móc. Con dùng điều vừa học để giải thích chúng.',
          'Electromagnets live inside cranes, electric bells and many machines. Use what you learned to explain them.'),
        questions: [
          q('a-crane', 'real-world', 'Cần cẩu điện từ ở bãi phế liệu nhấc sắt thép rồi thả vào thùng khác. Thao tác nào giúp nó nhả hàng?',
            'A scrap-yard electromagnet crane lifts steel and drops it into another container. Which action releases the load?', [
            option('Ngắt công tắc cho dòng điện qua ống dây bằng 0', 'Open the switch so the coil current is zero', 'Không còn dòng điện thì lõi sắt non mất gần hết từ tính, lực hút biến mất và hàng rơi xuống.', 'With no current the soft iron loses almost all magnetism, the pull vanishes and the load falls.', true),
            option('Cho cần cẩu quay thật nhanh để văng sắt ra', 'Spin the crane fast to fling the steel off', 'Quay nhanh không làm mất lực hút, lại nguy hiểm. Lực hút biến mất khi thứ nuôi nó bị tắt.', 'Spinning does not remove the pull and is dangerous. The pull vanishes when its source is switched off.'),
            option('Úp thêm tấm gỗ vào mặt nam châm', 'Press a wooden board against the magnet face', 'Gỗ mỏng không chặn được từ trường; tấm sắt vẫn bị hút qua gỗ.', 'Thin wood does not block the field; the steel is still pulled through it.')
          ], 'Nam châm điện nhả hàng bằng cách ngắt dòng — ưu điểm lớn nhất so với nam châm vĩnh cửu.',
            'An electromagnet releases its load by cutting the current — its biggest advantage over a permanent magnet.'),
          q('a-bell', 'real-world', 'Chuông điện cửa có nam châm điện hút một cần búa gõ vào chuông. Vì sao dùng nam châm điện mà không dùng nam châm vĩnh cửu?',
            'An electric doorbell uses an electromagnet to pull a small hammer against the bell. Why an electromagnet rather than a permanent magnet?', [
            option('Vì đóng ngắt dòng điện liên tục làm cần búa bị hút rồi nhả, gõ đi gõ lại', 'Because switching the current on and off pulls and releases the hammer again and again', 'Chuông cần lực hút bật tắt được: hút khi có dòng, nhả khi ngắt dòng, cần búa rung và gõ liên tục.', 'A bell needs a pull that can be switched: pull with current, release without it, so the hammer vibrates and strikes repeatedly.', true),
            option('Vì nam châm điện luôn hút mạnh hơn nam châm vĩnh cửu', 'Because an electromagnet always pulls harder than a permanent magnet', 'Không phải lúc nào cũng mạnh hơn; điều chuông cần là lực hút bật tắt được theo dòng điện.', 'Not always stronger; what the bell needs is a pull that switches with the current.'),
            option('Vì nam châm vĩnh cửu không hút được kim loại', 'Because a permanent magnet cannot attract metal', 'Nam châm vĩnh cửu vẫn hút sắt. Hãy nghĩ chuông cần lực hút thay đổi thế nào để gõ liên tục.', 'A permanent magnet does attract iron. Think about how the pull must change for repeated strikes.')
          ], 'Đóng ngắt dòng điện tạo ra chuyển động lặp lại của cần búa — điều một lực hút không đổi không làm được.',
            'Switching the current creates the hammer\'s repeated motion — something a constant pull cannot do.'),
          q('a-sort', 'real-world', 'Một bãi phế liệu lẫn lộn kẹp sắt và mảnh nhôm. Đưa cần cẩu nam châm điện lướt qua đống phế liệu, chuyện gì xảy ra?',
            'A scrap pile mixes steel clips and aluminium pieces. An electromagnet crane sweeps over the pile. What happens?', [
            option('Kẹp sắt bị hút lên, mảnh nhôm ở lại', 'The steel clips are lifted; the aluminium stays', 'Sắt là vật liệu sắt từ nên bị hút rõ; nhôm không bị nam châm hút rõ trong phép thử này.', 'Steel is ferromagnetic and is clearly attracted; aluminium shows no obvious attraction in this test.', true),
            option('Cả sắt và nhôm cùng bị hút vì đều là kim loại', 'Both are lifted, since both are metals', 'Nhôm không phải vật liệu sắt từ. Con thử nhớ lại: nam châm hút rõ những kim loại nào?', 'Aluminium is not ferromagnetic. Recall: which metals does a magnet clearly attract?'),
            option('Nhôm bị hút còn sắt ở lại vì nhôm nhẹ hơn', 'The aluminium is lifted and the steel stays, because aluminium is lighter', 'Nhẹ hay nặng không quyết định việc bị nam châm hút; vật liệu mới quyết định.', 'Light or heavy does not decide attraction to a magnet; the material does.')
          ], 'Nam châm hút rõ vật liệu sắt từ như sắt, thép; nhôm không bị hút rõ — nhờ đó tách được hai loại phế liệu.',
            'Magnets clearly attract ferromagnetic materials like iron and steel, not aluminium — which is how the two scraps get separated.'),
          q('a-safe', 'real-world', 'Khi tự quấn nam châm điện ở nhà, cách làm nào an toàn?',
            'When winding your own electromagnet at home, which setup is safe?', [
            option('Dùng 1–2 pin nhỏ 1,5 V, dây có vỏ bọc, có công tắc và làm cùng người lớn', 'One or two small 1.5 V cells, insulated wire, a switch, and an adult nearby', 'Nguồn nhỏ, dây bọc cách điện và công tắc giúp dòng điện luôn trong tầm kiểm soát.', 'A small supply, insulated wire and a switch keep the current under control.', true),
            option('Nối thẳng hai đầu dây vào ổ điện tường cho mạnh', 'Plug the wire ends straight into a wall socket for more strength', 'Điện gia đình nguy hiểm chết người, tuyệt đối không dùng cho thí nghiệm này.', 'Mains electricity can kill; never use it for this experiment.'),
            option('Nối dây trực tiếp hai cực pin, không qua công tắc, để dòng lớn nhất', 'Connect the wire straight across the cell terminals, no switch, for maximum current', 'Đó là đoản mạch: dây và pin nóng lên nhanh, có thể gây bỏng và hỏng pin.', 'That is a short circuit: wire and cell heat up fast, risking burns and damage.')
          ], 'Thí nghiệm chỉ dùng pin nhỏ và dây có vỏ bọc; ngắt công tắc khi nghỉ và nhờ người lớn giám sát.',
            'Use only small cells and insulated wire; open the switch when resting and work with an adult.')
        ],
        mission: bi('Cùng người lớn chế tạo nam châm điện: quấn 20–50 vòng dây đồng có vỏ bọc quanh một đinh sắt, nối với 1 pin 1,5 V qua công tắc. Đóng công tắc, đếm số kẹp giấy hút được; quấn thêm vòng rồi đếm lại. Ngắt công tắc và quan sát kẹp rơi. Không nối tắt hai cực pin; thấy dây ấm thì ngắt ngay.',
          'With an adult, build an electromagnet: wind 20–50 turns of insulated copper wire around an iron nail and connect it to one 1.5 V cell through a switch. Close the switch and count the clips held; add turns and count again. Open the switch and watch the clips fall. Never short the cell terminals; disconnect at once if the wire feels warm.')
      },
      review: {
        cards: [
          card('r-build', 'Nam châm điện đơn giản gồm những bộ phận nào?', 'What parts make up a simple electromagnet?',
            'Ống dây quấn quanh lõi sắt non, nối với nguồn pin qua công tắc.', 'A coil wound on a soft iron core, connected to cells through a switch.'),
          card('r-on', 'Ống dây có dòng điện chạy qua giống gì?', 'What does a coil carrying current behave like?',
            'Giống một thanh nam châm: hai đầu là hai cực N và S, quanh nó có từ trường.', 'Like a bar magnet: its ends are N and S poles, with a magnetic field around it.'),
          card('r-off', 'Ngắt công tắc thì lõi sắt non thế nào?', 'What happens to the soft iron core when the switch opens?',
            'Mất gần hết từ tính, kẹp giấy rơi xuống. Đó là cách "tắt" nam châm điện.', 'It loses almost all magnetism and the clips fall. That is how an electromagnet is switched off.'),
          card('r-turns', 'Giữ nguyên pin và lõi, thêm vòng dây thì lực hút thế nào?', 'With cells and core fixed, what does adding turns do to the pull?',
            'Mạnh hơn: từ trường các vòng cộng lại, nhiều vòng hơn thì hút nhiều kẹp hơn.', 'Stronger: the turns\' fields add up, so more turns hold more clips.'),
          card('r-cells', 'Cùng một dây, thêm pin nối tiếp thì sao?', 'With the same wire, what do extra cells in series do?',
            'Dòng điện lớn hơn, từ trường mạnh hơn, hút nhiều kẹp hơn.', 'A larger current, a stronger field, more clips held.'),
          card('r-core', 'Vì sao dùng lõi sắt non mà không dùng lõi gỗ?', 'Why a soft iron core rather than a wooden one?',
            'Sắt non bị từ hoá mạnh, góp thêm từ trường; gỗ gần như không làm từ trường mạnh lên.', 'Soft iron magnetises strongly and adds to the field; wood barely strengthens it.'),
          card('r-poles', 'Đổi chiều dòng điện thì hai cực từ thế nào?', 'What happens to the poles when the current is reversed?',
            'N và S đổi chỗ; độ mạnh không đổi nếu dòng điện lớn như cũ.', 'N and S swap ends; the strength stays if the current is as large as before.'),
          card('r-rule', 'Quy tắc nắm tay phải: ngón cái chỉ gì?', 'In the right-hand grip rule, what does the thumb show?',
            'Cực N của ống dây, khi bốn ngón tay khum theo chiều dòng điện trong các vòng dây.', 'The coil\'s N pole, when the four fingers curl with the current around the turns.')
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);