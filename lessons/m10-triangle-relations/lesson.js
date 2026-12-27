/* Nguồn tham khảo: mục lục nội bộ Toán 10 Kết nối tri thức, tập một, chương III (27/12/2026).
 * Khung HTG p8-bike-gears và m10-sets v1. Tự soạn bài và hình, dùng kỹ năng có sẵn.
 * Không dùng câu sinh, PhET hay học liệu ngoài vì cần đối chiếu từng hình với lập luận. */
(function(root){
  'use strict';
  var KL=root.KL, S=KL.svg, prefix='m10tr-';
  function q(vi,en){return {vi:vi,en:en};}
  function t(x,y,s){return S.t(x,y,s,s,{size:23,weight:700,fill:'#163558'});}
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
  function line(a,b,color){
    return '<line x1="'+a[0]+'" y1="'+a[1]+'" x2="'+b[0]+'" y2="'+b[1]+'" stroke="'+color+'" stroke-width="3" stroke-dasharray="7 4"/>';
  }
  function shape(A,B,C,inside,label,alt){
    var s='<polygon points="'+[A,B,C].join(' ')+'" fill="#ccfbf1" stroke="#115e59" stroke-width="4"/>'+inside+
      t(A[0]-12,A[1]+33,'A')+t(B[0]+10,B[1]+33,'B')+t(C[0],C[1]-15,'C');
    return {svg:S.card(s+t(200,313,label),334),alt:alt};
  }
  // AB = c, AC = b. Fit the rotated point and both ends of the base at a common scale.
  function tri(a,b,c,label,height){
    var r=a*Math.PI/180,x=b*Math.cos(r),y=b*Math.sin(r);
    var lo=Math.min(0,x),hi=Math.max(c,x),k=Math.min(300/(hi-lo),175/y);
    var left=200-(lo+hi)*k/2,A=[left,218],B=[left+c*k,218],C=[left+x*k,218-y*k],H=[C[0],218];
    var s='';
    if(height){
      if(x<0||x>c)s+=line(H,x<0?A:B,'#64748b');
      s+=line(C,H,'#be123c');
      if(Math.min(Math.abs(x),Math.abs(x-c))*k>43)s+=t(H[0],251,'H');
    }
    return shape(A,B,C,s,label||'A = '+a+'°',q('Tam giác ABC, đáy AB.'+(height?' Đường cao từ C vuông góc với đường thẳng AB.':''),
      'Triangle ABC with base AB.'+(height?' The altitude from C is perpendicular to line AB.':'')));
  }
  function circle(diameter,obtuse){
    var z=96/Math.sqrt(2),A=[200,42],B=[200-z,138+z],C=[200+z,138+z],D=[200+z,138-z];
    if(obtuse){
      var dx=96*Math.sin(72*Math.PI/180),dy=96*Math.cos(72*Math.PI/180);
      A=[200,234];B=[200-dx,138+dy];C=[200+dx,138+dy];D=[200+dx,138-dy];
    }
    var s='<circle cx="200" cy="138" r="96" stroke="#0369a1" stroke-width="3" fill="none"/>'+
      '<polygon points="'+[A,B,C].join(' ')+'" fill="#ccfbf1" stroke="#115e59" stroke-width="3"/>'+
      t(200,obtuse?262:28,'A')+t(B[0]-22,B[1]+18,'B')+t(C[0]+22,C[1]+18,'C');
    if(diameter)s+=line(B,D,'#9f1239')+line(D,C,'#9f1239')+t(D[0]+22,D[1]-8,'D');
    return {svg:S.card(s+t(200,obtuse?306:285,obtuse?'108° + 72° = 180°':diameter?'BD = 2R':'BC = a'),obtuse?328:308),
      alt:q('Tam giác ABC nội tiếp đường tròn.'+(diameter?' BD là đường kính.':''),
        'Triangle ABC is inscribed in a circle.'+(diameter?' BD is a diameter.':''))};
  }
  function asa(A,B,label){
    var rad=Math.PI/180;
    return tri(A,Math.sin(B*rad),Math.sin((180-A-B)*rad),label);
  }
  KL.registerLesson({
    id:'m10-triangle-relations',version:1,minutes:35,
    videos:[
      {kind:'video',lang:'vi',source:'Lời giải',verified:'2026-12-27',title:q('Hệ thức lượng trong tam giác','Relations in a triangle (Vietnamese)'),url:'https://www.youtube.com/watch?v=AonFvVqjYOw'},
      {kind:'video',lang:'en',source:'mathematicsonline',verified:'2026-12-27',title:q('Định lí sin và định lí côsin (tiếng Anh)','Law of Sines and Cosines, explanation'),url:'https://www.youtube.com/watch?v=3jBMymLI8ls'}
    ],
    summary:q('Đứng bên này ao, con đo khoảng cách đến một gốc cây bên kia bằng cách nào?','How can you measure the distance to a tree across a pond without crossing it?'),
    terms:[q('góc xen giữa','included angle'),q('định lí côsin','cosine rule'),q('định lí sin','sine rule'),q('bán kính đường tròn ngoại tiếp','circumradius'),q('đường cao','altitude')],
    steps:{
      hook:{scenario:q('Hai thanh tre làm khung diều nối với nhau tại A. Giả sử lúc đầu chúng vuông góc.','Two bamboo rods in a kite frame meet at A. Suppose they start at right angles.'),
        figure:tri(90,3,4,'A = 90°'),prompt:q('Giữ nguyên độ dài hai thanh AB và AC, con mở góc A thành góc tù. Dây căng nối B với C cần dài thế nào?','Keep AB and AC fixed and open angle A beyond a right angle. How long must the taut string from B to C be?'),
        options:[q('Ngắn hơn trước','Shorter'),q('Dài hơn trước','Longer'),q('Dài như trước','The same length')].map(option),answer:1,
        reveal:q('Mở góc A rộng hơn thì hai đầu B và C xa nhau hơn. Dây phải dài hơn dù hai thanh vẫn dài như cũ.','Opening angle A moves B and C apart. The string must be longer even though the rods stay the same length.')},
      explore:{intro:q('Con đoán trước rồi nhìn đoạn nét đứt. Đoán đúng một câu mới để mở lại câu đã sai.','Predict first, then check the dashed line. Get a new case right to unlock one you missed.'),
        widget:'m10-triangle-relations/lab',tasks:[task(1,'Mở hai thanh','Open the arms'),task(2,'Đổi chiều cao','Change the height')]},
      why:{blocks:[
        {type:'chain',title:q('Mở góc A thì cạnh a thay đổi ra sao?','How does side a change as A opens?'),items:[
          item(tri(52,4,6,'a = BC, b = CA, c = AB'),'Đặt tên mỗi cạnh theo góc đối diện. Lấy A làm gốc, tia AB làm trục ngang dương.','Name sides after opposite angles. Use A as the origin and AB as the positive horizontal direction.'),
          item(tri(46,5,7,'C(x, y)',true),'Nhân tọa độ trên cung đơn vị với b được x = b cos A và y = b sin A.','Scaling the unit semicircle by b gives x = b cos A and y = b sin A.'),
          item(tri(116,4,6,'a² = (c − x)² + y²',true),'B có hoành độ c. Dùng Pythagore trong tam giác BHC, kể cả khi H nằm ngoài đoạn AB.','B has x-coordinate c. Use Pythagoras in BHC even when H falls outside segment AB.'),
          item(tri(67,5,6,'a² = b² + c² − 2c·x',true),'Khai triển bình phương rồi thay x² + y² bằng b².','Expand the square and replace x² + y² with b².'),
          item(tri(90,5,6,'x = 0  ⇒  a² = b² + c²'),'Định lí côsin cho a² = b² + c² − 2bc cos A. Khi A vuông, cos A = 0.','Substitute x for the cosine rule a² = b² + c² − 2bc cos A. Right angles give Pythagoras.')
        ]},
        {type:'check',question:mc('c1','connect',q('Nếu A = 126°, con so sánh a² với b² + c² thế nào?','If A = 126°, how does a² compare with b² + c²?'),tri(126,4,5),[
          ['a² < b² + c²','Con đã tính cả dấu trừ trước tích chưa?','Did you account for the minus sign before the product?'],
          ['a² > b² + c²','Trừ một số âm làm tổng tăng.','Subtracting a negative increases the sum.'],
          ['a² = b² + c²','Khi nào số hạng chứa cos biến mất?','When does the cosine term vanish?'],
          [q('Còn tùy tỉ số b/c','It depends on b/c'),'Độ dài cạnh có thể âm không?','Can a side length be negative?']
        ],1,q('cos 126° âm, nên −2bc cos 126° dương.','The cosine of 126° is negative, so −2bc cos 126° is positive.'))},
        {type:'callout',kind:'myth',text:q('Biết hai cạnh chưa đủ để dùng Pythagore. Con cần kiểm tra xem chúng có vuông góc không.','Two side lengths alone do not justify Pythagoras. Check whether those sides are perpendicular.')},
        {type:'chain',title:q('Vì sao định lí sin có 2R?','Why does the sine rule contain 2R?'),items:[
          item(circle(false),'Vẽ đường tròn ngoại tiếp bán kính R. Cạnh a chính là dây BC.','Draw the circumcircle of radius R. Side a is chord BC.'),
          item(circle(true),'Kẻ đường kính BD. Góc BCD vuông, nên sin BDC = BC/BD = a/(2R).','Draw diameter BD. Angle BCD is right, so sin BDC = BC/BD = a/(2R).'),
          item(circle(true,true),'Hai góc nội tiếp cùng chắn dây BC bằng nhau hoặc bù nhau, nên sin bằng nhau.','Inscribed angles facing chord BC are equal or supplementary, so their sines agree.'),
          item(tri(54,6,7,'a ↔ A, b ↔ B, c ↔ C'),'Đổi vai các đỉnh, ta có a/sin A = b/sin B = c/sin C = 2R.','Repeat for each vertex to get the sine rule a/sin A = b/sin B = c/sin C = 2R.')
        ]},
        {type:'callout',kind:'tip',text:q('Nếu BC là đường kính thì A vuông và a = 2R. Nếu A trùng D, dùng ngay tam giác vuông ABC.','If BC is a diameter, A is a right angle and a = 2R. No extra point D is needed.')},
        {type:'callout',kind:'myth',text:q('Biết sin chưa chắc biết góc. Hãy thử cả góc bù rồi kiểm tra tổng ba góc và các cạnh đã cho.','Sine may give two angles. Try the supplement too, then check the angle sum and the given sides.')},
        {type:'chain',title:q('Chiều cao nào đi với đáy AB?','Which height goes with base AB?'),items:[
          item(tri(58,4,5,'CH = h',true),'Chiều cao h bằng tung độ của C, tức b sin A.','The height h is the y-coordinate of C, or b sin A.'),
          item(tri(122,4,5,'S = c·h/2',true),'Kể cả khi A tù, diện tích S = bc sin A / 2. Góc A nằm giữa b và c.','Even for obtuse A, area S = bc sin A / 2. Angle A lies between b and c.'),
          item(tri(72,5,6,'S = a·b·c/(4R)'),'Thay sin A = a/(2R), ta được S = abc/(4R).','Substitute sin A = a/(2R) to get S = abc/(4R).')
        ]},
        {type:'check',question:mc('c2','compute',q('Tam giác có b = 18 cm, c = 10 cm và A = 30°. Diện tích bằng bao nhiêu?','A triangle has b = 18 cm, c = 10 cm and A = 30°. What is its area?'),tri(30,18,10),[
          ['90 cm²','Con đã tính đến độ nghiêng của cạnh b chưa?','Have you allowed for the tilt of b?'],
          ['180 cm²','Tích hai cạnh có phải diện tích tam giác không?','Is the product of the sides a triangle area?'],
          ['45 cm²','Chiều cao bằng một nửa cạnh b vì sin 30° = 1/2.','The height is half of b because sin 30° = 1/2.'],
          [q('22,5 cm²','22.5 cm²'),'Con đếm lại số lần chia đôi.','Count how many times you halved the product.']
        ],2,q('Chiều cao là 18 · sin 30° = 9 cm. Diện tích là 10 · 9 / 2 = 45 cm².','The height is 18 · sin 30° = 9 cm. The area is 10 · 9 / 2 = 45 cm².'))}
      ]},
      summary:{figure:tri(64,4,6,'BC ↔ A, CA ↔ B, AB ↔ C'),keyPoints:[
        item(tri(105,3,4,'b, A, c → a'),'Biết hai cạnh và góc xen giữa, dùng định lí côsin.','Use cosine for two sides and the included angle.'),
        item(circle(true),'Ghép cạnh với góc đối diện khi dùng định lí sin.','Pair sides with opposite angles in the sine rule.'),
        item(tri(42,5,7,'S = AB · CH / 2',true),'Nhân đáy với chiều cao tương ứng rồi chia đôi.','Halve the product of base and perpendicular height.')
      ],links:[{lesson:'m10-trig-values',note:q('Góc tù có cos âm nhưng sin dương, nên chiều cao vẫn dương.','An obtuse angle has negative cosine but positive sine, so the height stays positive.')}]},
      practice:{questions:[
        mc('p1','connect',q('Cho b = 8, c = 11 và A = 74°. Hệ thức nào cho ngay bình phương cạnh còn lại?','Given b = 8, c = 11 and A = 74°, which equation directly gives the remaining side squared?'),tri(74,8,11),[
          ['a² = 8² + 11² − 176 cos 74°','Hai cạnh đã biết kẹp góc A.','The known sides enclose A.'],
          ['a² = 8² + 11² + 176 cos 74°','Con kiểm tra xem góc nhọn làm cạnh đối ngắn hay dài hơn so với góc vuông.','Compare the opposite side with the right-angle case.'],
          ['a² = 8² + 11² − 176 sin 74°','Để tìm độ lệch ngang, con cần tọa độ nào?','Which coordinate gives the horizontal offset?'],
          ['a² = 8² + 11² − 88 cos 74°','Khai triển bình phương một hiệu, tích chéo có hệ số mấy?','What multiplies the cross term in a squared difference?']
        ],0,q('Dùng định lí côsin với 2bc = 2 · 8 · 11 = 176.','Use the cosine rule with 2bc = 2 · 8 · 11 = 176.')),
        mc('p2','find-error',q('Mai viết AB/sin A = AC/sin B cho mọi tam giác ABC. Giữ nguyên vế phải, con sửa vế trái thế nào để được định lí sin?','Mai writes AB/sin A = AC/sin B for every triangle ABC. Keeping the right side, what should the left side be in the sine rule?'),tri(59,5,7,'AB = c'),[
          ['AB/sin B','Cạnh nào không chạm đỉnh B?','Which side does not touch B?'],
          ['AB/cos C','Con xem lại hàm lượng giác trong tỉ số.','Check the trigonometric function in this ratio.'],
          ['AC/sin C','Đỉnh C có nằm trên AC không?','Does C lie on AC?'],
          ['AB/sin C','AB không đi qua C nên đối diện C.','AB misses vertex C, so it is opposite C.']
        ],3,q('AB đối diện C, còn AC đối diện B. Mỗi tỉ số đều bằng đường kính ngoại tiếp.','AB faces C and AC faces B. Each ratio gives the circumdiameter.')),
        mc('p3','what-if',q('Nếu giữ A = 30° nhưng tăng bán kính ngoại tiếp từ 9 cm lên 13 cm, cạnh a tăng bao nhiêu?','If A stays at 30° but the circumradius grows from 9 cm to 13 cm, by how much does a increase?'),null,[
          ['2 cm','Con dùng bán kính hay đường kính trong tỉ số?','Did you use the radius or the diameter in the ratio?'],
          ['4 cm','Với góc này, a bằng một nửa đường kính.','At this angle a is half the diameter.'],
          ['8 cm','Đường kính tăng bao nhiêu và dây tăng bao nhiêu?','Compare the changes in the diameter and the chord.'],
          ['13 cm','Đề hỏi độ dài mới hay phần tăng thêm?','Is the question asking for the new length or the increase?']
        ],1,q('a = 2R sin 30° = R, nên a tăng 13 − 9 = 4 cm.','Since a = 2R sin 30° = R, the increase is 13 − 9 = 4 cm.')),
        {id:prefix+'p4',type:'numeric',kind:'compute',prompt:q('Hai cạnh dài 5 cm và 8 cm tạo với nhau góc 60°. Cạnh thứ ba dài bao nhiêu xăng-ti-mét?','Two sides measure 5 cm and 8 cm with a 60° angle between them. How long is the third side in centimetres?'),
          answer:7,unit:q('cm','cm'),wrongFeedback:q('Con kiểm tra hệ số của cos và xem mình đã lấy căn chưa.','Check the cosine coefficient and whether you took a square root.'),
          explain:q('a² = 25 + 64 − 2 · 5 · 8 · cos 60° = 49. Cạnh dài 7 cm.','a² = 25 + 64 − 2 · 5 · 8 · cos 60° = 49. The length is 7 cm.')},
        {id:prefix+'p5',type:'order',kind:'explain',prompt:q('Biết A = 49°, B = 71° và c = 15 cm. Con tìm a bằng định lí sin theo thứ tự nào?','Given A = 49°, B = 71° and c = 15 cm, how do you find a using the sine rule?'),
          items:[q('Tính góc C từ hai góc đã cho.','Find C from the two given angles.'),q('Dùng C vừa tìm để tính c/sin C.','Use that value of C to calculate c/sin C.'),q('Nhân kết quả vừa tính với sin A.','Multiply that result by sin A.')].map(option),
          wrongFeedback:q('Mỗi bước cần kết quả nào của bước trước?','Which result does each step need?'),explain:q('C = 60° nên a = 15 · sin 49° / sin 60° cm.','C = 60°, so a = 15 · sin 49° / sin 60° cm.')},
        mc('p6','explain',q('Trong tam giác ABC, A = 112° và sin B = sin 36°. Góc C bằng bao nhiêu?','In triangle ABC, A = 112° and sin B = sin 36°. What is C?'),null,[
          ['68°','Con đã trừ cả hai góc chưa?','Have you subtracted both angles?'],
          ['36°','Đề hỏi góc nào trong tam giác?','Which angle are you asked to find?'],
          ['32°','Chỉ một giá trị của B còn chừa chỗ cho góc C.','Only one value of B leaves room for C.'],
          ['144°','Con thử cộng góc này với A.','Try adding this angle to A.']
        ],2,q('B có thể là 36° hoặc 144° nếu chỉ xét sin. Nhưng 112° + 144° vượt 180°, nên B = 36° và C = 32°.','Sine alone suggests 36° or 144°. But 112° + 144° exceeds 180°, so B = 36° and C = 32°.'))
      ]},
      apply:{intro:q('Con vẽ tam giác nối ba vị trí rồi đánh dấu những gì đo được.','Join the three locations in a triangle and mark what you can measure.'),questions:[
        mc('a1','real-world',q('Giả sử A, B cùng bờ ao, cây C ở bờ đối diện. Đo được AB = 40 m, A = 58°, B = 77°. Biểu thức nào cho AC theo mét?','Suppose A and B are on one bank and tree C is across the pond. AB = 40 m, A = 58°, B = 77°. Which expression gives AC in metres?'),asa(58,77,'A = 58°, B = 77°'),[
          ['40 · sin 77° / sin 45°','AC đối diện B và AB đối diện C.','AC faces B and AB faces C.'],
          ['40 · sin 58° / sin 45°','Góc A đối diện đoạn nào?','Which segment faces A?'],
          ['40 · sin 45° / sin 77°','Cạnh đối diện góc lớn hơn có thể ngắn hơn không?','Can the larger angle face the shorter side?'],
          ['40 · sin 77° / sin 58°','Đoạn chuẩn AB đối diện góc nào?','Which angle faces the baseline AB?']
        ],0,q('C = 180° − 58° − 77° = 45°. Áp dụng AC/sin B = AB/sin C.','C = 180° − 58° − 77° = 45°. Use AC/sin B = AB/sin C.')),
        mc('a2','real-world',q('Giả sử hai tàu rời bến A theo hai hướng hợp góc 120°. Khi chúng cách bến 6 km và 10 km thì cách nhau bao xa?','Suppose two boats leave A on headings 120° apart. When they are 6 km and 10 km from A, how far apart are they?'),tri(120,6,10),[
          ['16 km','Khi nào hai quãng đường cộng lại đúng bằng khoảng cách?','When would adding both distances work?'],
          ['√136 km','Hai hướng có vuông góc không?','Are the headings perpendicular?'],
          ['√76 km','Con xem lại dấu của cos góc tù.','Check the sign of the cosine for an obtuse angle.'],
          ['14 km','Góc tù làm bình phương khoảng cách lớn hơn tổng hai bình phương.','The obtuse angle makes the squared gap exceed the sum of the squares.']
        ],3,q('BC² = 6² + 10² − 120 cos 120° = 196. Vậy BC = 14 km.','BC² = 6² + 10² − 120 cos 120° = 196. So BC = 14 km.')),
        {id:prefix+'a3',type:'open',kind:'real-world',prompt:q('Giả sử mảnh đất tam giác có hai cạnh 18 m và 11 m tạo góc 150°. Có đủ 50 m² để trồng rau không nếu dùng hết đất? Con giải thích nhé.','Suppose two sides of a triangular plot measure 18 m and 11 m and meet at 150°. Is there at least 50 m² for vegetables if you use the whole plot? Explain.'),
          figure:tri(150,11,18),points:[q('Dùng góc xen giữa hai cạnh để tính diện tích.','Use the angle between the sides to find the area.'),q('So sánh diện tích với phần đất cần dùng.','Compare the area with the required amount.')],
          model:q('sin 150° = 1/2 nên S = 18 · 11 · (1/2) / 2 = 49,5 m². Dùng hết đất vẫn thiếu 0,5 m².','Since sin 150° = 1/2, S = 18 · 11 · (1/2) / 2 = 49.5 m². Even the whole plot falls short by 0.5 m².'),
          explain:q('Dùng góc xen giữa mới tính được chiều cao ứng với đáy đã chọn.','The included angle gives the height for the chosen base.')}
      ]},
      review:{cards:[
        review(1,q('Biết b, c và A, con tìm a thế nào?','How do you find a from b, c and A?'),q('Lấy căn dương của b² + c² − 2bc cos A.','Take the positive square root of b² + c² − 2bc cos A.')),
        review(2,q('Khi nào a² = b² + c²?','When is a² = b² + c²?'),q('Khi và chỉ khi A = 90°.','If and only if A = 90°.')),
        review(3,q('Tỉ số a/sin A bằng gì?','What does a/sin A equal?'),q('Bằng đường kính ngoại tiếp 2R.','The circumdiameter 2R.')),
        review(4,q('Dùng b và c tính diện tích thì cần sin góc nào?','Which sine goes with b and c in the area formula?'),q('Góc xen giữa A. Ta có S = bc sin A / 2.','Use the included angle A. Then S = bc sin A / 2.')),
        review(5,q('Tìm góc từ sin cần kiểm tra gì?','What should you check when finding an angle from its sine?'),q('Thử cả góc bù và đối chiếu với các dữ kiện còn lại.','Try the supplement too and check all remaining data.'))
      ]}
    }
  });
})(typeof window !== 'undefined'?window:globalThis);
