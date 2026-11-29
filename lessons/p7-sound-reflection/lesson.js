(function (root) {
  'use strict';
  var KL = root.KL;
  function b(vi, en) { return { vi: vi, en: en }; }
  function option(text, feedback) { return { text: text, feedback: feedback }; }
  function question(id, kind, prompt, right, wrongA, wrongB, explain) {
    right.correct = true;
    return { id: id, type: 'mcq', kind: kind, prompt: prompt, options: [right, wrongA, wrongB], explain: explain };
  }
  function card(id, front, back) { return { id: id, front: front, back: back }; }
  function search(lang, title, query) {
    return { kind: 'search', lang: lang, source: 'YouTube', title: title,
      url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent(query) };
  }

  var t = KL.svg.t;
  var ink = '#172554';
  var map = '<svg viewBox="0 0 720 355" xmlns="http://www.w3.org/2000/svg">' +
    '<rect width="720" height="355" rx="18" fill="#f8fafc"/>' +
    '<rect x="215" y="20" width="290" height="61" rx="14" fill="#e0f2fe" stroke="#075985" stroke-width="2"/>' +
    t(360, 46, 'Âm gặp bề mặt', 'Sound meets a surface', { size: 19, weight: 800, fill: ink }) +
    '<path d="M360 81v26H181v27m179-27h179v27" fill="none" stroke="#475569" stroke-width="2.5"/>' +
    '<path d="m174 126 7 11 7-11m344 0 7 11 7-11" fill="#475569"/>' +
    '<rect x="31" y="138" width="300" height="182" rx="13" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2"/>' +
    '<rect x="389" y="138" width="300" height="182" rx="13" fill="#fff7ed" stroke="#9a3412" stroke-width="2"/>' +
    t(181, 168, 'Một phần dội lại', 'Some sound reflects', { size: 18, weight: 800, fill: ink }) +
    t(539, 168, 'Một phần bị hấp thụ', 'Some sound is absorbed', { size: 18, weight: 800, fill: ink }) +
    '<path d="M67 223h229" stroke="#1d4ed8" stroke-width="7"/><path d="M115 248h177" stroke="#9a3412" stroke-width="6" stroke-dasharray="10 6"/>' +
    '<path d="M429 223h220" stroke="#1d4ed8" stroke-width="7"/><path d="M477 248h177" stroke="#9a3412" stroke-width="3" stroke-dasharray="10 6"/>' +
    t(181, 282, 'Tường cứng: dội lại nhiều âm hơn', 'Hard wall: more sound comes back', { size: 14, fill: ink }) +
    t(539, 282, 'Hấp thụ nhiều → dội yếu hơn', 'More absorption → weaker return', { size: 14, fill: ink }) +
    t(360, 339, 'Cũng có âm truyền qua một số bề mặt.', 'Some sound can also pass through a surface.', { size: 12, fill: '#475569' }) +
    '</svg>';
  var figure = { svg: map, alt: b('Sơ đồ: một phần âm dội lại, một phần bị hấp thụ. Nét đứt dày là phần dội mạnh từ tường cứng, nét đứt mảnh là phần dội yếu khi có lớp hấp thụ; cả hai đều bắt đầu sau nét liền của âm trực tiếp.',
    'Diagram: some sound reflects, some is absorbed. The thick dashed bar is the strong return from a hard wall, the thin dashed bar the weak return with an absorptive layer; both start after the solid bar of the direct sound.') };

  KL.registerLesson({
    id: 'p7-sound-reflection',
    version: 1,
    minutes: 23,
    summary: b('Vì sao cùng một tiếng vỗ có thể nghe khác nhau ở hành lang và phòng có đồ mềm?',
      'Why can the same clap sound different in a corridor and in a room with soft furnishings?'),
    terms: [
      b('âm tới', 'incident sound'),
      b('âm phản xạ', 'reflected sound'),
      b('tiếng vang', 'echo'),
      b('hấp thụ âm', 'sound absorption'),
      b('ô nhiễm tiếng ồn', 'noise pollution')
    ],
    videos: [
      search('vi', b('Phản xạ âm và chống ô nhiễm tiếng ồn lớp 7', 'Vietnamese lessons on sound reflection and noise control'),
        'KHTN 7 phản xạ âm chống ô nhiễm tiếng ồn thí nghiệm'),
      search('en', b('Tiếng vang và sự hấp thụ âm bằng hình', 'Visual lessons on echoes and sound absorption'),
        'sound reflection echo absorption middle school visual explanation')
    ],
    steps: {
      hook: {
        scenario: b('Hành lang đang trống. Con vỗ nhẹ một cái. Âm còn nghe được một lát dù hai bàn tay đã tách ra.',
          'The corridor is empty. You clap softly once. You can still hear the sound briefly after your hands separate.'),
        prompt: b('Âm nghe thêm có thể đến từ đâu?', 'Where might the extra sound come from?'),
        options: [
          { text: b('Từ tiếng vỗ dội lại trên các bề mặt.', 'From the clap bouncing off surfaces.') },
          { text: b('Từ bàn tay tiếp tục phát âm dù đã tách.', 'From your hands making sound after separating.') },
          { text: b('Từ không khí tự tạo tiếng vỗ thứ hai.', 'From the air making a second clap by itself.') }
        ],
        answer: 0,
        reveal: b('Tiếng vỗ truyền qua không khí. Một phần gặp tường, sàn hoặc trần rồi dội về tai.',
          'The clap travels through the air. Some of it meets walls, the floor or the ceiling and returns to your ear.')
      },
      explore: {
        intro: b('So nét đứt với nét liền trên thước thời gian. Đổi mỗi lần một yếu tố. Hình mô phỏng không phát âm.',
          'Compare the dashed and solid bars on the timeline. Change one factor at a time. The model plays no sound.'),
        widget: 'p7-sound-reflection/echo-lab',
        tasks: [
          { id: 'compare-distance', auto: true, text: b('Giữ tường cứng. So Gần và Xa: nét đứt bắt đầu sớm hay muộn hơn?',
            'Keep the hard wall. Compare Near and Far. Does the dashed bar start earlier or later?') },
          { id: 'compare-panel', auto: true, text: b('Giữ tường ở Xa. Đổi sang tấm tiêu âm: nét đứt mảnh đi hay dịch chỗ?',
            'Keep the wall Far. Switch to the acoustic panel. Does the dashed bar get thinner or shift?') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: b('Dõi theo một tiếng vỗ', 'Follow one clap'), items: [
            b('Bàn tay làm không khí dao động. Sóng âm truyền ra xung quanh.', 'Your hands set the air vibrating. Sound waves spread outward.'),
            b('Một phần âm đến tai trực tiếp. Phần đi tới tường có quãng đường dài hơn.', 'Some sound reaches your ear directly. The part that goes to the wall travels farther.'),
            b('Một phần dội từ tường về tai. Nếu âm dội đủ rõ và đến đủ muộn, con nghe một tiếng vang riêng.', 'Some sound returns from the wall to your ear. If the return is strong and late enough, you hear a separate echo.')
          ] },
          { type: 'callout', kind: 'model', text: b('Hình đặt nguồn sát tai và giữ một đường dội vuông góc với tường. Âm đi ở 343 m/s, gần đúng cho không khí ở 20 °C. Vạch dài 60 ms chỉ là tín hiệu mẫu.',
            'The model places the source beside the ear and shows one perpendicular bounce. Sound travels at 343 m/s, about its speed in air at 20 °C. The 60 ms bars are sample signals.') },
          { type: 'callout', kind: 'model', text: b('Độ đậm nét đứt minh hoạ phần năng lượng dội tại tường, chưa tính âm lan rộng. Âm thật còn dội ở nhiều mặt. Hai vạch tách nhau trong hình chưa chắc nghe thành tiếng vang riêng: tai thường cần âm dội đến muộn hơn khoảng 0,1 s.',
            'Dashed line thickness illustrates the energy reflected at the wall, ignoring spreading. Real sound bounces off several surfaces. Two bars separating in the picture do not guarantee a separate echo: the ear usually needs the return about 0.1 s later.') },
          { type: 'text', text: b('Tiếng ồn là âm không mong muốn. Tiếng ồn lớn hoặc kéo dài có thể cản trở học, ngủ và gây hại thính giác. Ta có thể giảm âm ở nguồn, cản đường truyền hoặc bảo vệ tai.',
            'Noise is unwanted sound. Loud or persistent noise can disrupt study and sleep and can harm hearing. We can reduce sound at the source, block its path or protect our ears.') },
          { type: 'check', question: question('c-delay', 'explain', b('Tường giữ nguyên chỗ. Thêm tấm tiêu âm như trong hình. Nét đứt thay đổi thế nào?',
            'The wall stays put. Add the acoustic panel from the model. How does the dashed bar change?'),
            option(b('Mảnh hơn, bắt đầu cùng chỗ.', 'Thinner, starting at the same point.'), b('Độ dày và vị trí biểu diễn hai điều khác nhau.', 'Thickness and position show different things.')),
            option(b('Dịch sang phải, dày như cũ.', 'It moves right and stays as thick.'), b('Dịch phải là đến muộn hơn. Hãy xem đường đi có dài thêm không.', 'Moving right means arriving later. Check whether the path grew longer.')),
            option(b('Dày hơn, bắt đầu cùng chỗ.', 'Thicker, starting at the same point.'), b('Nét dày hơn có nghĩa là năng lượng dội tăng. Hãy xét tấm tiêu âm giữ lại gì.', 'A thicker bar means more energy is reflected. Think about what the panel takes up.')),
            b('Tấm tiêu âm làm phần âm dội yếu đi. Trong mô hình, đường đi giữ nguyên nên độ trễ giữ nguyên.',
              'The panel weakens the return. In the model, the path stays the same, so the delay stays the same.')) }
        ]
      },
      summary: {
        figure: figure,
        keyPoints: [
          b('Âm có thể dội khi gặp bề mặt.', 'Sound can reflect when it meets a surface.'),
          b('Đường dội dài hơn làm âm về muộn hơn trong cùng môi trường.', 'A longer reflected path gives a later return in the same medium.'),
          b('Âm dội có thể hoà với âm gốc hoặc nghe thành tiếng vang riêng.', 'A return may blend into the original sound or be heard as a separate echo.'),
          b('Muốn nghe tiếng vang riêng, âm dội thường phải đến muộn hơn khoảng 0,1 s: tường cách chừng 17 m trở lên (âm đi khoảng 340 m/s).', 'To hear a separate echo the return usually must arrive about 0.1 s later: a wall roughly 17 m away or more (sound travels at about 340 m/s).'),
          b('Tấm tiêu âm giúp giảm tiếng dội. Giảm âm ngay tại nguồn giúp người xung quanh bớt ồn.', 'An acoustic panel reduces reflected sound. Reducing sound at the source helps people around it.')
        ],
        links: [{ lesson: 'p7-sound', note: b('Sóng âm truyền qua không khí. Bài này theo dõi điều xảy ra khi sóng gặp bề mặt.',
          'Sound waves travel through air. This lesson follows what happens when a wave meets a surface.') }]
      },
      practice: { questions: [
        question('p-wave', 'connect', b('Nhớ bài Sóng âm. Khi tiếng vỗ đi tới tường rồi dội về, điều gì truyền đi?',
          'Think back to Sound Waves. When a clap reaches a wall and reflects, what travels?'),
          option(b('Dao động truyền qua không khí.', 'A disturbance passes through the air.'), b('Không khí truyền dao động từ chỗ này tới chỗ khác.', 'The air passes the disturbance from place to place.')),
          option(b('Khối không khí từ tay chạy tới tường rồi quay về.', 'A block of air runs from your hands to the wall and back.'), b('Hình mũi tên dễ gợi một vật đang bay. Hãy nhớ cách từng phần không khí chuyển động quanh vị trí của nó.', 'Arrows can look like flying objects. Recall how each part of the air moves around its own position.')),
          option(b('Chỉ có tường dao động. Không khí đứng yên suốt.', 'Only the wall vibrates. The air is still the whole time.'), b('Giữa tay và tường vẫn có một khoảng không khí. Hãy xét cách âm vượt qua khoảng đó.', 'There is air between your hands and the wall. Think about how the sound crosses that gap.')),
          b('Các phần không khí dao động quanh vị trí của chúng trong khi sóng âm truyền đi.',
            'Parts of the air vibrate around their positions while the sound wave travels.')),
        question('p-farther', 'what-if', b('Cùng kiểu tường, cùng không khí. Dời tường ra xa nguồn và tai thì âm dội về lúc nào?',
          'Keep the wall surface and the air the same. Move the wall farther from source and ear. When does the return arrive?'),
          option(b('Muộn hơn.', 'Later.'), b('Xét cả đoạn đi và đoạn về.', 'Consider both the outward and the return path.')),
          option(b('Sớm hơn.', 'Earlier.'), b('Đoạn xa hơn không làm sóng đi nhanh hơn trong mô hình.', 'Moving the wall farther does not make sound travel faster in this model.')),
          option(b('Cùng lúc như trước.', 'At the same time as before.'), b('Hãy so tổng quãng đường đi và về trước và sau khi dời tường.', 'Compare the total out-and-back distance before and after moving the wall.')),
          b('Cả đoạn đi và đoạn về dài thêm. Sóng đi với cùng tốc độ nên âm dội đến muộn hơn.',
            'Both legs of the trip get longer. At the same wave speed, the return arrives later.')),
        question('p-close', 'find-error', b('An nói: “Không nghe tiếng vang riêng thì không có âm dội”. Điều gì bác bỏ câu đó?',
          'An says, “If I hear no separate echo, no sound reflected.” What is a counterexample?'),
          option(b('Âm dội đến gần lúc âm trực tiếp nên hai âm nghe hoà vào nhau.', 'The return arrives close to the direct sound, so they blend.'), b('Hai tín hiệu có thể chồng thời gian.', 'Two signals can overlap in time.')),
          option(b('Mọi âm trong phòng đều do tường phát ra.', 'Every sound in the room is made by the wall.'), b('Tiếng vỗ có nguồn phát xác định. Chưa có lí do để bỏ đường truyền trực tiếp.', 'A clap has a clear source. There is no reason to discard the direct path.')),
          option(b('Hai âm cứ dội là nghe thành hai tiếng.', 'Any reflection always creates a second sound you can hear separately.'), b('Cách nói này chưa xét khoảng cách về thời gian giữa hai lần âm tới tai.', 'That claim leaves out the time gap between the two arrivals.')),
          b('Có âm phản xạ không có nghĩa tai tách được hai tiếng. Âm dội rất yếu cũng có thể khó nhận ra.',
            'A reflection need not be heard separately. A very weak return can also be hard to notice.')),
        question('p-surface', 'predict', b('Giữ nguyên phòng và nguồn. Thay mảng tường trống bằng tấm tiêu âm phù hợp. Điều gì xảy ra với phần âm dội từ mảng đó?',
          'Keep the room and source the same. Put a suitable acoustic panel over a bare patch. What happens to the return from that patch?'),
          option(b('Phần âm dội yếu đi.', 'The return gets weaker.'), b('Tấm được chọn để lấy bớt năng lượng từ sóng âm tới.', 'The panel is selected to absorb some energy from the incoming wave.')),
          option(b('Âm dội mạnh hơn vì mặt tấm dày.', 'The return gets stronger because the panel is thick.'), b('Độ dày riêng không cho biết bao nhiêu năng lượng dội lại.', 'Thickness alone does not tell you how much energy reflects.')),
          option(b('Tường làm mọi tần số phát ra từ nguồn đổi đi.', 'The wall changes every frequency made by the source.'), b('Nguồn vẫn hoạt động như cũ. Hãy tách điều xảy ra ở nguồn và ở mặt tường.', 'The source still works as before. Separate what happens at the source from what happens at the wall.')),
          b('Tấm tiêu âm phù hợp hấp thụ thêm năng lượng từ sóng tới, làm phần dội từ mảng đó yếu đi.',
            'A suitable panel absorbs more energy from the incoming sound, weakening the return from that patch.')),
        question('p-timeline', 'explain', b('Trên cùng một thước thời gian, hai nét đứt bắt đầu tại 175 ms. Nét A dày hơn nét B. Hình cho biết điều gì?',
          'On the same timeline, both dashed bars start at 175 ms. A is thicker than B. What does the model show?'),
          option(b('Cùng độ trễ, A biểu diễn phần dội mạnh hơn.', 'Same delay, with a stronger return shown by A.'), b('Đọc vị trí trước, rồi đọc độ dày nét.', 'Read the position first, then the thickness.')),
          option(b('A đến sớm hơn vì nét A dày hơn.', 'A arrives earlier because its bar is thicker.'), b('Độ dày và vị trí bắt đầu là hai dấu hiệu khác nhau.', 'Thickness and starting position are different clues.')),
          option(b('B đi xa hơn vì nét B mảnh hơn.', 'B traveled farther because its bar is thinner.'), b('Mô hình biểu diễn đường vòng qua thời gian trên trục ngang.', 'The model represents the round trip by the time along the horizontal axis.')),
          b('Mốc bắt đầu cho biết độ trễ. Độ dày nét đứt chỉ phần năng lượng phản xạ minh hoạ.',
            'The starting point indicates delay. The dashed line thickness illustrates reflected energy.')),
        question('p-source', 'real-world', b('Một loa mở lớn trong phòng. Việc nào giảm âm ngay tại nguồn?',
          'A speaker is playing loudly in a room. Which action reduces sound at the source?'),
          option(b('Vặn loa nhỏ xuống.', 'Turn the speaker down.'), b('Loa sẽ phát ít năng lượng âm hơn.', 'The speaker puts out less sound energy.')),
          option(b('Chèn kín khe dưới cửa.', 'Seal the gap under the door.'), b('Khe cửa thuộc đường truyền sang bên ngoài phòng. Loa có thể vẫn phát như trước.', 'The gap is part of the route out of the room. The speaker can still produce the same sound.')),
          option(b('Đeo nút tai cho riêng con.', 'Wear earplugs yourself.'), b('Nút tai tác động ở tai người đeo. Người bên cạnh vẫn có thể nghe loa như cũ.', 'Earplugs act at the ear of the person wearing them. Someone nearby can still hear the speaker the same way.')),
          b('Giảm mức phát của loa là tác động ngay nơi tạo âm.',
            'Turning down the speaker acts at the place where the sound is made.')),
        question('p-room', 'explain', b('Phòng có nhiều mặt cứng. Sau khi ngừng nói vẫn nghe tiếng kéo dài một lát. Điều gì giải thích được?',
          'A room has many hard surfaces. After you stop speaking, the sound seems to linger. What explains this?'),
          option(b('Âm dội nhiều lần và đến tai theo các đường dài khác nhau.', 'Sound reflects more than once and reaches the ear along paths of different lengths.'), b('Các lần âm về có thể chồng lên nhau.', 'Successive returns can overlap.')),
          option(b('Sóng âm đứng yên giữa phòng rồi phát lại.', 'A sound wave stops halfway across the room and later plays again.'), b('Mô tả này bỏ qua việc âm vẫn truyền trong không khí.', 'That picture leaves out sound continuing to travel through the air.')),
          option(b('Tiếng nói kéo dài vì mọi mặt cứng sinh ra tiếng mới.', 'Speech lasts longer because each hard surface creates new speech.'), b('Mặt cứng nhận sóng từ người nói. Hãy phân biệt mặt dội với nguồn phát đầu tiên.', 'A hard surface receives the wave from the speaker. Distinguish the reflecting surface from the original source.')),
          b('Âm có thể dội ở tường, sàn và trần. Nhiều lượt âm về gần nhau có thể làm tiếng kéo dài.',
            'Sound can bounce off walls, the floor and the ceiling. Many closely spaced returns can make it linger.'))
      ] },
      apply: {
        intro: b('Lớp muốn giảm tiếng ồn khi thảo luận. Con chọn cách phù hợp với từng đường âm tới tai.',
          'The class wants to reduce noise during group work. Choose a method for each path sound can take to the ear.'),
        questions: [
          question('a-chair', 'real-world', b('Chân ghế cọ sàn gây tiếng két. Việc nào xử lí nơi phát ra tiếng két?',
            'A chair leg scrapes the floor and squeaks. Which action acts where the squeak is made?'),
            option(b('Gắn đệm phù hợp dưới chân ghế.', 'Fit suitable pads under the chair legs.'), b('Đệm thay đổi chỗ chân ghế chạm sàn.', 'Pads change the contact between the legs and the floor.')),
            option(b('Treo tấm tiêu âm lên tường.', 'Hang acoustic panels on the wall.'), b('Tấm tác động sau khi âm tới tường. Hãy tìm nơi âm bắt đầu.', 'The panels act after sound reaches the wall. Find where the sound starts.')),
            option(b('Bịt tai khi ghế bị kéo.', 'Cover your ears when the chair moves.'), b('Việc này giảm âm tới tai con. Xét xem chân ghế có thay đổi gì không.', 'This reduces sound reaching your ears. Check whether anything changes at the chair leg.')),
            b('Đệm làm giảm tiếng phát ra từ chỗ chân ghế cọ hoặc va vào sàn.',
              'Pads reduce sound made when the chair legs rub or strike the floor.')),
          question('a-corridor', 'real-world', b('Cửa lớp đang mở. Tiếng nói ngoài hành lang đi thẳng vào lớp. Việc nào chủ yếu cản đường truyền này?',
            'The classroom door is open. Voices in the corridor travel straight into the room. What mainly blocks this path?'),
            option(b('Đóng cửa khi được phép.', 'Close the door when allowed.'), b('Cửa nằm giữa người nói và các bạn trong lớp.', 'The door is between the people speaking and the class.')),
            option(b('Treo vải ở bức tường cuối lớp.', 'Hang fabric on the back wall of the classroom.'), b('Hãy nhìn xem vải nằm trước hay sau đường âm đi qua ô cửa.', 'Check whether the fabric is in the path through the doorway.')),
            option(b('Hạ âm lượng loa trong lớp.', 'Turn down the speaker in the classroom.'), b('Tiếng cần giảm phát ra từ ngoài hành lang. Hãy xác định loa có phải nguồn của tiếng đó không.', 'The sound to reduce comes from the corridor. Check whether the speaker is the source of that sound.')),
            b('Cánh cửa cản bớt âm truyền trực tiếp qua ô cửa. Vẫn có thể còn âm truyền qua khe, qua cửa hoặc theo đường khác.',
              'The door reduces sound traveling directly through the opening. Some sound can still pass through gaps, through the door or along other paths.')),
          question('a-panels', 'find-error', b('Lớp bớt tiếng dội sau khi lắp tấm tiêu âm. Một bạn nói: “Vậy âm ngoài đường chắc chắn không lọt vào nữa”. Chỗ nào chưa đúng?',
            'After panels reduced echoes in the classroom, a friend says, “Now street noise definitely cannot get in.” What is wrong?'),
            option(b('Giảm âm dội trong lớp chưa chứng minh âm ngoài không truyền vào.', 'Less reflection indoors does not show that outdoor sound can no longer get in.'), b('Xét đường dội trong lớp và đường âm vào lớp.', 'Consider the reflected path inside and the incoming path from outside.')),
            option(b('Tấm tiêu âm chỉ làm đổi tốc độ âm trong cả phòng.', 'Acoustic panels only change the sound speed throughout the room.'), b('Hãy xem sự thay đổi xảy ra khi sóng gặp tấm hay khi sóng đang đi trong không khí.', 'Check whether the change happens when sound meets the panel or while it is traveling through air.')),
            option(b('Tấm tiêu âm làm xe ngoài đường phát tiếng nhỏ đi.', 'Acoustic panels make cars outside produce less sound.'), b('Tấm lắp trong lớp nằm xa nguồn tiếng xe. Hãy tìm xem nó tác động ở đâu.', 'Panels installed in the classroom are far from the cars. Identify where they can have an effect.')),
            b('Tiêu âm giảm phần dội từ các mặt trong phòng. Để giảm âm từ đường lọt vào, còn phải xem cửa, khe và những đường truyền khác.',
              'Absorption reduces sound reflected from surfaces indoors. To keep street noise out, also consider doors, gaps and other paths.'))
        ],
        mission: b('Chọn một nơi ở nhà nghe tiếng dội. Nói cùng một từ, cùng mức nhỏ, từ cùng một chỗ. Thử hướng về mặt cứng rồi thử với chăn dày che một phần mặt ấy. Kể con nghe khác gì hoặc chưa phân biệt được.',
          'Pick a place at home where sound seems to linger. Say one word softly, at the same level and from the same spot. Try facing a hard surface, then cover part of it with a thick blanket and repeat. Describe any change, or say if you cannot tell.')
      },
      review: { cards: [
        card('r-reflection', b('Âm phản xạ là gì?', 'What is reflected sound?'),
          b('Đó là phần âm dội lại sau khi gặp một bề mặt.', 'It is the part of a sound wave that returns after meeting a surface.')),
        card('r-two-legs', b('Vì sao phải tính cả đoạn đi và đoạn về khi xét âm dội?', 'Why include both the outward and return legs for a reflected sound?'),
          b('Âm phải đi từ nguồn tới mặt dội, rồi từ mặt dội tới tai.', 'Sound travels from the source to the reflecting surface and then from that surface to the ear.')),
        card('r-blends', b('Không nghe vang riêng có loại trừ âm phản xạ không?', 'Does hearing no separate echo rule out reflection?'),
          b('Không. Âm phản xạ có thể yếu hoặc về quá gần lúc âm gốc nên nghe lẫn vào nhau.', 'No. The return can be weak or arrive too soon after the original, so they blend.')),
        card('r-delay', b('Cùng môi trường, đường dội dài hơn ảnh hưởng gì đến thời điểm âm về?', 'In the same medium, how does a longer reflected path affect arrival time?'),
          b('Âm về muộn hơn vì phải đi xa hơn với cùng tốc độ.', 'It comes back later because it travels farther at the same speed.')),
        card('r-panel', b('Tấm tiêu âm tác động thế nào khi sóng gặp tường?', 'What does an acoustic panel do when a wave reaches a wall?'),
          b('Tấm hấp thụ một phần năng lượng âm. Tấm phù hợp làm phần âm dội từ tường yếu đi.', 'The panel absorbs some sound energy. A suitable panel weakens the return from that wall.')),
        card('r-block', b('Vì sao phòng ít dội vẫn có thể nghe tiếng xe bên ngoài?', 'Why could you hear street traffic in a room with little reflection?'),
          b('Âm từ ngoài có thể vào qua cửa, khe hoặc đường khác. Đó là đường truyền riêng với tiếng dội trong phòng.', 'Outdoor sound can enter through a door, a gap or another route. That is separate from sound reflecting inside the room.')),
        card('r-source', b('Cho một ví dụ giảm ồn ngay tại nguồn.', 'Give one example of reducing noise at the source.'),
          b('Vặn loa nhỏ hơn. Loa phát mức âm thấp hơn ngay từ đầu.', 'Turn down a speaker. It produces a lower sound level at the source.')),
        card('r-choices', b('Nêu ba chỗ ta có thể tác động để giảm tiếng ồn tới tai.', 'Name three places to act to reduce noise reaching your ears.'),
          b('Giảm ở nguồn, cản đường truyền hoặc bảo vệ tai người nghe.', 'Reduce it at the source, block its path or protect the listener’s ears.'))
      ] }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
