/* Nguồn tham khảo: mục lục HTG, Toán 10 tập một, chương IV, bài 11 (27/12/2026).
 * Khung nội bộ p8-bike-gears v1 và m10-vector-sum v1. Hình và câu hỏi tự soạn.
 * Dùng kỹ năng có sẵn. Tự vẽ theo từng đề nên không dùng câu sinh, PhET hay học liệu ngoài. */
(function(root){
  'use strict';
  var KL=root.KL, S=KL.svg, prefix='m10dp-';
  function q(vi,en){return {vi:vi,en:en};}
  
  function option(text){return {text:text};}
  function item(f,vi,en){return {svg:f.svg,alt:f.alt,text:q(vi,en)};}
  function mc(key,kind,prompt,figure,rows,index,explain){
    var question={id:prefix+key,type:'mcq',kind:kind,prompt:prompt,explain:explain,
      options:rows.map(function(r,i){
        var o={text:typeof r[0]==='string'?q(r[0],r[0]):r[0],feedback:q(r[1],r[2])};
        if(i===index)o.correct=true;
        return o;
      })};
    if(figure)question.figure=figure;
    return question;
  }
  function review(i,front,back){return {id:prefix+'r'+i,front:front,back:back};}
  function task(i,vi,en){return {id:prefix+'t'+i,auto:true,text:q(vi+' — Con đoán đúng ngay lần đầu ở 4 câu khác nhau.',en+' — Get 4 different cases right on your first try.')};}
  function search(s){return 'https://www.youtube.com/results?search_query='+encodeURIComponent(s);}
  var art=KL.widgets['m10-dot-product/lab'].model.art;
  function fig(inner,vi,en,height){return {svg:S.card(inner,height||244),alt:q(vi,en)};}
  function chain(vi,en,items){return {type:'chain',title:q(vi,en),items:items};}
  function myth(vi,en){return {type:'callout',kind:'myth',text:q(vi,en)};}
  function check(question){return {type:'check',question:question};}
  function map(rows,vi,en){
    return fig(rows.map(function(r,i){
      return '<g transform="translate(0 '+(i*310)+')">'+S.t(200,28,r[1],r[2],{size:23,weight:800})+
        '<g transform="translate(0 58)">'+r[0]+'</g></g>';
    }).join(''),vi,en,310*rows.length);
  }
  function order(prompt,items,wrongFeedback,explain){
    return {id:prefix+'p5',type:'order',kind:'explain',prompt:prompt,items:items.map(option),wrongFeedback:wrongFeedback,explain:explain};
  }
  function numeric(prompt,answer,unit,slip,feedback,wrongFeedback,explain){
    return {id:prefix+'p4',type:'numeric',kind:'compute',prompt:prompt,answer:answer,unit:q(unit,unit),
      commonErrors:[{value:slip,feedback:feedback}],wrongFeedback:wrongFeedback,explain:explain};
  }
  function open(prompt,points,model,explain){
    return {id:prefix+'a3',type:'open',kind:'real-world',prompt:prompt,points:points,model:model,explain:explain};
  }
  function video(lang,vi,en){
    return {kind: 'search',lang:lang,source:'YouTube',title:q(vi,en),url:search(lang==='vi'?vi:en)};
  }
  function angle(deg,vi,en,work){return fig(art.rays(deg,true,work),vi,en);}
  var bag=fig('<g transform="translate(-30 0)"><rect x="85" y="118" width="84" height="73" rx="12" fill="#fcd34d" stroke="#92400e" stroke-width="3"/>'+
    '<path d="M110,118 V98 H144 V118 M104,140 H150 V171 H104 Z" fill="none" stroke="#92400e" stroke-width="4"/>'+
    '<circle cx="102" cy="201" r="8" fill="#334155"/><circle cx="153" cy="201" r="8" fill="#334155"/></g>'+art.rays(60,false,true),
    'Va li đi sang phải. Lực kéo chếch lên, độ dời nằm ngang.','A suitcase moves right. The pull slopes up and the displacement is horizontal.');
  var acute=angle(45,'Hình chiếu của b nằm về bên phải O, cùng phía với ngọn a.','The projection of b lies to the right of O along a.');
  var square=angle(90,'Hai vectơ khác không chung gốc và vuông góc.','Two nonzero vectors share a tail and meet at a right angle.');
  var obtuse=angle(135,'Hình chiếu của b nằm bên trái O, ngược hướng a.','The projection of b falls left of O, opposite to a.');
  var tail=fig(art.turn(false),'AB nối đuôi với BC. Hai gốc là A và B.','AB and BC are head to tail. Their tails are A and B.');
  var common=fig(art.turn(true),'Dời BC thành AD để hai vectơ chung gốc A.','Translate BC to AD so both vectors start at A.');
  var coords=fig(art.coords([5,2],[-2,4]),'Từ O, u sang phải năm, lên hai. Vectơ v sang trái hai, lên bốn.','From O, u goes five right and two up. Vector v goes two left and four up.');
  var pull=angle(60,'Lực kéo và độ dời chung gốc. Đường đứt nét hạ từ ngọn F xuống phương chuyển động.','Force and displacement share a tail. The dashed line projects the force tip onto the line of motion.',true);
  var brake=angle(120,'Thành phần ngang của lực hướng trái, xe đi sang phải.','The horizontal force component points left as the cart moves right.',true);
  KL.registerLesson({
    id:'m10-dot-product',version:1,minutes:34,
    summary:q('Vì sao kéo va li chếch lên và kéo ngang có thể sinh công khác nhau?','Why can an upward pull and a horizontal pull do different amounts of work?'),
    terms:[q('tích vô hướng','dot product'),q('hình chiếu vuông góc','orthogonal projection'),q('độ dời','displacement'),q('công của lực','work done by a force'),q('góc tù','obtuse angle')],
    videos:[
      {kind:'video',lang:'vi',source:'Thầy Nguyễn Phan Tiến',verified:'2026-12-27',title:q('Tích vô hướng của hai vectơ','The dot product of two vectors (Vietnamese)'),url:'https://www.youtube.com/watch?v=npNRm9lZG30'},
      {kind:'video',lang:'en',source:'Full Course Lab',verified:'2026-12-27',title:q('Công thức tích vô hướng và góc (tiếng Anh)','Dot Product Explained: Scalar Product Formula and Angle | Physics 1'),url:'https://www.youtube.com/watch?v=PR1GW9Riu8w'}
    ],
    steps:{
      hook:{scenario:q('Ở ga Hà Nội, con kéo va li trên sàn ngang. Giả sử lực kéo không đổi và dây nghiêng 60° so với hướng đi.','At Hanoi station you pull a suitcase across a level floor. Suppose the pull is constant and the strap makes a 60° angle with the direction of travel.'),
        figure:bag,prompt:q('So với kéo ngang cùng chiều, cùng độ lớn lực và cùng độ dời, lực kéo nghiêng sinh công thế nào?','Compared with pulling straight ahead with the same force magnitude and displacement, how much work does the angled pull do?'),
        options:[q('Nhiều hơn','More'),q('Ít hơn','Less'),q('Bằng nhau','The same')].map(option),answer:1,
        reveal:q('Lực kéo nghiêng sinh công ít hơn. Va li chỉ dịch chuyển ngang nên chỉ phần lực theo phương ngang góp vào công. Ở góc 60°, phần ấy bằng nửa độ lớn lực.','The angled pull does less work. Only the horizontal part contributes because the suitcase moves horizontally. At 60° that part is half the force magnitude.')},
      explore:{widget:'m10-dot-product/lab',intro:q('Giả sử xe đi thẳng. Con đoán rồi nhìn hình chiếu dưới mũi tên ngang. Mỗi câu chỉ tính lần đoán đầu.','Assume straight motion. Predict, then check the projection below the horizontal arrow. Only your first guess counts.'),
        tasks:[task(1,'Đoán dấu','Predict the sign'),task(2,'Tính công','Find the work')]},
      why:{blocks:[
        chain('Đọc góc ở đâu?','Where do you read the angle?',[
          item(tail,'AB và BC nối đuôi. Ở B, cạnh BA lại chỉ ngược hướng với vectơ AB.','AB and BC meet head to tail. At B, ray BA points opposite to vector AB.'),
          item(common,'Dời BC thành AD, giữ hướng và độ dài. Góc giữa AB và BC là góc BAD.','Translate BC to AD without turning or stretching it. The angle between AB and BC is angle BAD.'),
          item(acute,'Hạ vuông góc từ ngọn b. Với góc nhọn α, phần b theo hướng a dài |b|cos α.','Drop a perpendicular from the tip of b. For acute α, the part along a has length |b|cos α.'),
          item(obtuse,'Với góc tù, hình chiếu quay ngược lại. Giá trị có dấu |b|cos α âm.','For an obtuse angle the projection points back. Its signed value |b|cos α is negative.'),
          item(square,'Nhân với |a|, ta được tích vô hướng a·b = |a||b|cos α. Khi vuông góc, cos 90° = 0.','Multiply by |a| to get the dot product a·b = |a||b|cos α. For perpendicular vectors, cos 90° = 0.')
        ]),
        {type:'text',text:q('Hai vectơ khác vectơ-không đặt chung gốc tạo góc từ 0° (cùng hướng) đến 180° (ngược hướng). Nếu có vectơ-không, tích bằng 0 theo quy ước, góc không xác định.','For nonzero vectors with a common tail, use the angle from 0° to 180°. Equal directions give 0°, opposite directions give 180°. With a zero vector, the product is zero by definition and the angle is undefined.')},
        myth('Tích vô hướng là một số. Dấu âm cho biết hình chiếu ngược chiều, không phải độ dài âm.','A dot product is a number. A negative sign indicates a backward projection, not a negative length.'),
        check(mc('c1','predict',q('Hai vectơ khác vectơ-không đặt chung gốc tạo góc 112°. Nếu đảo chiều đúng một vectơ, tích mới thế nào?','Two nonzero vectors with a common tail form a 112° angle. Reverse just one. What is the new product?'),null,[
          [q('Một số âm','A negative number'),'Góc sau khi đảo còn là góc tù không?','Is the new angle still obtuse?'],
          [q('Một vectơ đối','An opposite vector'),'Con kiểm tra kiểu kết quả của phép nhân này.','Check what kind of result this operation gives.'],
          [q('Một số dương','A positive number'),'Góc mới là góc nhọn nên côsin dương.','The new angle is acute, so its cosine is positive.']
        ],2,q('Sau khi đảo, góc là 180° − 112° = 68°. Côsin đổi dấu.','The new angle is 180° − 112° = 68°. The cosine changes sign.'))),
        chain('Tính bằng toạ độ thế nào?','How do coordinates help?',[
          item(coords,'Tách theo hai trục vuông góc. Các tích chéo trục bằng 0 nên (x; y)·(u; v) = xu + yv.','Split along perpendicular axes. Cross terms vanish, so (x; y)·(u; v) = xu + yv.'),
          item(pull,'Với lực F không đổi và độ dời s, công A = F·s = |F||s|cos α.','For constant force F and displacement s, work A = F·s = |F||s|cos α.'),
          item(brake,'Lực cản có thành phần ngược chiều xe đi nên sinh công âm. Một niutơn mét bằng một jun.','A resisting force acts against the motion and does negative work. One newton times one metre equals one joule.')
        ]),
        {type:'text',text:q('Trong hệ trục vuông góc với cùng đơn vị, i·i = j·j = 1, i·j = 0. Tích vô hướng có tính phân phối. Khi nhân hai tổng, chỉ còn các tích cùng trục.','On perpendicular axes with equal units, i·i = j·j = 1 and i·j = 0. The dot product distributes over addition. Expanding the sums leaves only terms on matching axes.')},
        {type:'text',text:q('Với a, b khác không, chia hai vế cho tích độ dài để tìm cos α = (a·b)/(|a||b|). Riêng a·a = |a|² vì góc bằng 0°.','For nonzero a and b, divide by the product of their lengths to get cos α = (a·b)/(|a||b|). Also a·a = |a|² since the angle is 0°.')},
        myth('Hai vectơ khác không vuông góc khi và chỉ khi tích vô hướng bằng 0. Không cần vectơ nào có độ dài bằng 0.','Two nonzero vectors are perpendicular exactly when their dot product is zero. Neither length has to vanish.'),
        check(mc('c2','compute',q('Với u = (11; −3), v = (2; 9), tích u·v bằng bao nhiêu?','For u = (11; −3) and v = (2; 9), what is u·v?'),null,[
          ['−5','Hai tích cùng trục trái dấu, tích âm lớn hơn về độ lớn.','The matching products have opposite signs and the negative one has greater magnitude.'],
          ['49','Con đã giữ dấu của tung độ u chưa?','Did you keep the sign of the second component of u?'],
          ['93','Con đang ghép hai thành phần cùng trục hay chéo trục?','Are you pairing matching axes or crossing them?']
        ],0,q('11 · 2 + (−3) · 9 = 22 − 27 = −5.','11 · 2 + (−3) · 9 = 22 − 27 = −5.')))
      ]},
      summary:{figure:map([[art.rays(45,true),'0° < α < 90° ⇒ a·b > 0','0° < α < 90° ⇒ a·b > 0'],[art.rays(90,true),'α = 90° ⇒ a·b = 0','α = 90° ⇒ a·b = 0'],[art.rays(135,true),'90° < α < 180° ⇒ a·b < 0','90° < α < 180° ⇒ a·b < 0']],'Hai vectơ khác không chung gốc. Góc nhọn cho tích dương, vuông cho tích bằng không, tù cho tích âm.','For nonzero vectors with a common tail, acute gives positive, right gives zero and obtuse gives negative.'),
        keyPoints:[item(common,'Dời hai vectơ khác không về chung gốc rồi đọc góc.','Read the angle between nonzero vectors from a common tail.'),item(acute,'Nhân hai độ dài với côsin của góc giữa hai vectơ.','Multiply both lengths by the cosine of the angle between the vectors.'),item(coords,'Nhân theo từng trục rồi cộng.','Multiply on matching axes and add.'),item(pull,'Lực không đổi sinh công A = F·s.','A constant force does work A = F·s.')],
        links:[{lesson:'m10-vector-coordinates',note:q('Tách vectơ theo hai trục để ghép các thành phần cùng trục.','Split vectors along the axes to pair matching components.')}]},
      practice:{questions:[
        mc('p1','find-error',q('Hai vectơ XY và YZ nối đuôi. Minh lấy góc XYZ bằng 47° làm góc giữa chúng. Sau khi dời về chung gốc, con đọc được góc nào?','Vectors XY and YZ meet head to tail. Minh uses angle XYZ of 47° between them. After translating to a common tail, what angle do you get?'),null,[
          ['43°','Có lí do gì để hai góc phụ nhau?','Why would the angles be complementary?'],
          ['133°','Tia YX ngược hướng với XY nên hai góc bù nhau.','Ray YX points opposite to XY, so the angles are supplementary.'],
          ['47°','Ở Y, con nhìn về X hay cùng chiều từ X đến Y?','At Y, are you looking back at X or along XY?']
        ],1,q('Dời XY đến gốc Y. Nó đối hướng với YX nên góc cần tìm là 180° − 47° = 133°.','Move XY to start at Y. It points opposite to YX, so the angle is 180° − 47° = 133°.')),
        mc('p2','what-if',q('Nếu a·b dương và cả hai vectơ đều đổi thành vectơ đối, tích mới so với tích cũ thế nào?','If a·b is positive and both vectors are reversed, how does the product change?'),acute,[
          [q('Đổi sang âm','It turns negative'),'Con đã tính cả hai lần đổi dấu chưa?','Did you count both sign changes?'],
          [q('Giảm về 0','It falls to 0'),'Hai mũi tên cùng quay nửa vòng có làm góc thành góc vuông không?','Does turning both arrows half a turn create a right angle?'],
          [q('Vẫn như cũ','It stays the same'),'Góc và cả hai độ dài đều giữ nguyên.','The angle and both lengths stay fixed.']
        ],2,q('Hai dấu âm triệt tiêu nhau, (−a)·(−b) = a·b.','The two minus signs cancel, so (−a)·(−b) = a·b.')),
        mc('p3','connect',q('Cặp nào bác bỏ ý kiến “tích vô hướng bằng 0 thì có ít nhất một vectơ-không”?','Which pair disproves the claim that a dot product of 0 requires at least one zero vector?'),square,[
          ['(4; 7), (7; −4)','Hai tích cùng trục triệt tiêu và cả hai vectơ đều khác không.','The terms cancel and both vectors are nonzero.'],
          ['(4; 7), (0; 0)','Cặp này có thoả chính điều bạn ấy khẳng định không?','Does this pair fit the very claim you want to disprove?'],
          ['(4; 7), (7; 4)','Con kiểm tra tổng hai tích dương.','Check the sum of two positive products.']
        ],0,q('Phản ví dụ phải có tích bằng 0 nhưng không có vectơ-không. Ở đây 28 − 28 = 0.','A counterexample needs a zero product with neither vector zero. Here 28 − 28 = 0.')),
        numeric(q('Giả sử con kéo va li bằng lực không đổi 46 N, đi thẳng 7 m. Lực và độ dời đặt chung gốc tạo góc 60°. Công của lực kéo bằng bao nhiêu jun?','Suppose a constant 46 N pull moves a suitcase straight for 7 m. Force and displacement form a 60° angle at a common tail. How many joules of work does the pull do?'),161,'J',322,q('Con đã xét độ nghiêng của dây chưa?','Did you account for the tilt of the strap?'),q('Tìm phần lực cùng hướng chuyển động rồi nhân với quãng đường.','Find the force component along the motion, then multiply by distance.'),q('A = 46 · 7 · cos 60° = 161 J.','A = 46 · 7 · cos 60° = 161 J.')),
        order(q('Đã biết toạ độ hai vectơ khác không. Muốn tìm góc bằng côsin, con làm theo thứ tự nào?','Given two nonzero vectors in coordinates, how do you find their angle using cosine?'),[
          q('Tính tích vô hướng và hai độ dài.','Compute the dot product and both lengths.'),q('Chia tích vô hướng cho tích hai độ dài.','Divide the dot product by the product of the lengths.'),q('Tìm góc từ 0° đến 180° có côsin bằng thương vừa tính.','Find the angle from 0° to 180° whose cosine is that quotient.')
        ],q('Con cần những số nào để lập thương?','Which values do you need for the quotient?'),q('Chọn DEG trên máy tính rồi dùng hàm arccos.','Use arccos with your calculator in degree mode.')),
        mc('p6','connect',q('Hai vectơ chung gốc có độ dài 13 và 10, tích vô hướng bằng −78. Góc giữa chúng bằng bao nhiêu nếu làm tròn đến hàng đơn vị của độ?','Two vectors with a common tail have lengths 13 and 10 and dot product −78. What is their angle to the nearest degree?'),null,[
          ['α ≈ 53°','Côsin của góc này mang dấu gì?','What sign does the cosine of this angle have?'],
          ['α ≈ 127°','Thương bằng −0,6 nên góc tù.','The quotient is −0.6, giving an obtuse angle.'],
          ['α ≈ 143°','Con thử tính lại côsin của góc này.','Check the cosine of this angle.']
        ],1,q('cos α = −78/(13 · 10) = −0,6, nên α ≈ 127°.','cos α = −78/(13 · 10) = −0.6, so α ≈ 127°.'))
      ]},
      apply:{intro:q('Giả sử xe đẩy đi thẳng trên sàn ngang. Xét riêng công của từng lực không đổi.','Suppose a cart moves straight on a level floor. Consider the work of each constant force separately.'),questions:[
        mc('a1','real-world',q('Xe đi sang phải. Lực nào sinh công âm trong chặng này?','The cart moves right. Which force does negative work on this trip?'),null,[
          [q('Lực đẩy sang phải','A push to the right'),'Con so chiều đẩy với chiều đi của xe.','Compare the push with the motion.'],
          [q('Trọng lực hướng xuống','Gravity acting down'),'Xe có độ dời theo phương thẳng đứng không?','Does the cart move vertically?'],
          [q('Lực hãm sang trái','Leftward braking'),'Lực hãm ngược chiều độ dời.','The braking force opposes displacement.']
        ],2,q('Góc giữa lực hãm và độ dời là 180° khi đặt chung gốc. Côsin bằng −1.','With a common tail the braking force and displacement form a 180° angle. Its cosine is −1.')),
        mc('a2','real-world',q('Trên mặt sàn, xe dịch chuyển theo s = (12; 5) m. Lực A là (8; 6) N, lực B là (10; −2) N. So sánh công của hai lực thế nào?','On the floor, displacement is s = (12; 5) m. Force A is (8; 6) N and force B is (10; −2) N. Which force does more work, and by how much?'),null,[
          [q('A hơn B 16 J','A does 16 J more than B'),'Thành phần thứ hai của B cản chuyển động theo trục đó.','The second component of B opposes motion along that axis.'],
          [q('B hơn A 24 J','B does 24 J more than A'),'Con mới so công theo trục nào?','Which axis have you compared so far?'],
          [q('B hơn A 4 J','B does 4 J more than A'),'Con giữ nguyên dấu của thành phần thứ hai của B chưa?','Did you keep the sign of the second component of B?']
        ],0,q('Công của A là 96 + 30 = 126 J. Công của B là 120 − 10 = 110 J.','A does 96 + 30 = 126 J of work. B does 120 − 10 = 110 J.')),
        open(q('Giả sử một lực 35 N kéo xe đi thẳng 8 m. Bạn nói chỉ cần biết hai số ấy là tính được công. Con dùng hai hướng kéo để giải thích thế nào?','Suppose a 35 N force pulls a cart straight for 8 m. A friend thinks these numbers determine the work. How would you use two pulling directions to explain?'),[
          q('Còn thiếu góc giữa lực và độ dời.','The angle between force and displacement is missing.'),q('So hai góc khác nhau với cùng độ lớn lực và độ dời.','Compare two angles at the same force magnitude and displacement.')
        ],q('Đặt lực và độ dời chung gốc. Kéo cùng hướng thì công là 35 · 8 = 280 J. Kéo nghiêng 60° thì công là 140 J. Phải biết thêm góc kéo.','Give the vectors a common tail. Pulling straight ahead gives 35 · 8 = 280 J. Pulling at 60° gives 140 J. We need the angle too.'),q('Công phụ thuộc vào phần lực dọc theo độ dời.','Work depends on the force component along the displacement.'))
      ],mission:q('Con vẽ hai mũi tên chung gốc rồi quay một mũi tên trên giấy để tìm lúc tích đổi dấu.','Draw two arrows from one point and turn one on paper to see when the sign changes.')},
      review:{cards:[
        review(1,q('Vì sao cần chung gốc khi đọc góc?','Why start at a common tail?'),q('Để nhìn theo đúng hướng cả hai vectơ.','To look along both vectors in their actual directions.')),
        review(2,q('Góc tù cho tích mang dấu gì?','What sign goes with an obtuse angle?'),q('Tích âm vì côsin âm.','Negative because the cosine is negative.')),
        review(3,q('Hai vectơ khác không có tích bằng 0 thì sao?','What if two nonzero vectors have a zero dot product?'),q('Chúng vuông góc.','They are perpendicular.')),
        review(4,q('Dùng toạ độ để tính tích vô hướng thế nào?','How do you use coordinates for a dot product?'),q('Nhân các thành phần cùng trục rồi cộng hai tích.','Multiply matching components and add the products.')),
        review(5,q('Khi nào lực không đổi sinh công lớn nhất với độ lớn lực và độ dài độ dời cố định, khác 0?','When is work greatest for fixed nonzero force and displacement magnitudes?'),q('Khi lực cùng hướng độ dời vì cos 0° = 1.','When the force points along the displacement because cos 0° = 1.'))
      ].map(function(card,i){card.figure=[common,obtuse,square,coords,pull][i];return card;})}
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

