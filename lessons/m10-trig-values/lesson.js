/* Nguồn tham khảo: mục lục nội bộ Toán 10 Kết nối tri thức, tập một, chương III (27/12/2026).
 * Khung HTG p8-bike-gears và m10-sets v1. Tự soạn bài và hình, dùng kỹ năng có sẵn.
 * Không dùng câu sinh, PhET hay học liệu ngoài vì cần đối chiếu từng hình với lập luận. */
(function(root){
  'use strict';
  var KL=root.KL, S=KL.svg, prefix='m10tv-';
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
  // Positive mathematical y points up. One unit is 140 SVG units.
  function arc(a,label,pair){
    var s='<path d="M60 190 A140 140 0 0 1 340 190 M30 190 H365 M200 204 V23" stroke="#64748b" stroke-width="3" fill="none"/>'+
      t(383,198,'x')+t(225,30,'y')+t(200,232,'O')+t(60,232,'−1')+t(340,232,'1');
    function ray(deg,color){
      var rad=deg*Math.PI/180,x=200+140*Math.cos(rad),y=190-140*Math.sin(rad);
      s+='<path d="M200 '+y+' H'+x+' V190" fill="none" stroke="#b45309" stroke-width="3" stroke-dasharray="6 4"/>'+
        '<line x1="200" y1="190" x2="'+x+'" y2="'+y+'" stroke="'+color+'" stroke-width="5"/>'+
        '<circle cx="'+x+'" cy="'+y+'" r="6" fill="'+color+'"/>';
    }
    ray(a,'#0369a1');
    if(pair)ray(180-a,'#9f1239');
    return {svg:S.card(s+t(200,274,label||a+'°'),295),
      alt:q('Bán kính tạo với tia Ox góc '+a+'°.'+(pair?' Có thêm tia đối xứng qua Oy.':''),
      'The radius makes a '+a+'° angle with the positive x-axis.'+(pair?' Its reflection across the y-axis is shown too.':''))};
  }
  var fan={svg:S.card([0,120,240].map(function(a){
    return '<path transform="rotate('+a+' 200 115)" d="M200 115 Q270 55 294 101 Q306 138 200 115" fill="#0f766e"/>';
  }).join('')+'<circle cx="200" cy="115" r="14" fill="#164e63"/><circle cx="200" cy="115" r="100" fill="none" stroke="#64748b" stroke-width="3"/><circle cx="300" cy="115" r="7" fill="#e11d48"/>',230),
    alt:q('Dấu đỏ ở vành quạt, ngang tâm bên phải.','A red mark is on the rim, level with the hub on the right.')};
  KL.registerLesson({
    id:'m10-trig-values',version:1,minutes:35,
    videos:[
      {kind:'video',lang:'vi',source:'Thầy Nguyễn Phan Tiến',verified:'2026-12-27',title:q('Giá trị lượng giác của góc từ 0° đến 180°','Trig values from 0° to 180° (Vietnamese)'),url:'https://www.youtube.com/watch?v=jE8zCCSYaSs'},
      {kind:'video',lang:'en',source:'donalduncan',verified:'2026-12-27',title:q('Sin và cos của góc tù (tiếng Anh)','8.5 Sine and Cosine of Obtuse Angles'),url:'https://www.youtube.com/watch?v=5wc_OZKgsS0'}
    ],
    summary:q('Đầu cánh quạt có thể ở hai vị trí khác nhau mà vẫn cao bằng nhau không?','Can the tip of a fan blade reach the same height in two different positions?'),
    terms:[q('nửa đường tròn đơn vị','unit semicircle'),q('hoành độ','x-coordinate'),q('tung độ','y-coordinate'),q('hai góc bù nhau','supplementary angles')],
    steps:{
      hook:{scenario:q('Con đánh dấu đầu cánh đang chỉ sang phải trên hình chiếc quạt.','On a drawing of a spinning paper fan, mark the tip pointing right.'),
        figure:fan,prompt:q('Quay ngược chiều kim đồng hồ từ 65° đến 115°, dấu ấy cao hơn hay thấp hơn lúc ở 65°?','Turn anticlockwise from 65° to 115°. How high is the mark now compared with 65°?'),
        options:[q('Cao hơn','Higher'),q('Thấp hơn','Lower'),q('Cao bằng nhau','Just as high')].map(option),answer:2,
        reveal:q('Hai vị trí cách phương thẳng đứng cùng một góc 25° về hai phía nên cao bằng nhau.','The two positions are each 25° from the vertical on opposite sides, so they are equally high.')},
      explore:{intro:q('Con đoán rồi nhìn đầu cánh. Nếu đoán sai, con thử đúng một câu mới để mở lại câu cũ.','Predict, then watch the tip. Get a new case right to unlock a missed one.'),
        widget:'m10-trig-values/lab',tasks:[task(1,'Quay cánh quạt','Turn the blade'),task(2,'Soi qua trục','Mirror the tip')]},
      why:{blocks:[
        {type:'chain',title:q('Từ tam giác vuông đến nửa đường tròn','From a right triangle to a semicircle'),items:[
          item(arc(32,'OM = 1'),'Lấy tâm O, bán kính 1. Điểm M chạy trên nửa đường tròn phía trên trục Ox.','Take centre O and radius 1. M moves along the upper semicircle.'),
          item(arc(48,'α = 48°'),'Gọi α là góc xOM. Với góc nhọn, hạ vuông góc từ M xuống Ox.','Let α be angle xOM. For an acute angle, drop a perpendicular from M to the x-axis.'),
          item(arc(38,'M(x, y)'),'Cạnh huyền bằng 1 nên cos α bằng cạnh kề x, sin α bằng cạnh đối y.','The hypotenuse is 1, so cos α equals the adjacent side x and sin α the opposite side y.'),
          item(arc(132,'M(x, y)'),'Từ 0° đến 180°, ta định nghĩa cos α = x và sin α = y, kể cả khi x âm.','From 0° to 180°, define cos α = x and sin α = y, even when x is negative.'),
          item(arc(145,'x² + y² = 1'),'Vì OM = 1 nên cos²α + sin²α = 1 theo định lí Pythagore.','Since OM = 1, Pythagoras gives cos²α + sin²α = 1.')
        ]},
        {type:'check',question:mc('c1','connect',q('Trên nửa đường tròn đơn vị, M có hoành độ −5/13. Sin của góc xOM bằng bao nhiêu?','M on the unit semicircle has x-coordinate −5/13. What is the sine of angle xOM?'),arc(Math.acos(-5/13)*180/Math.PI,'OM = 1'),[
          ['5/13','Con đang đo theo phương ngang.','You measured horizontally.'],
          ['12/13','Chiều cao của M bằng tung độ.','The height of M is its y-coordinate.'],
          ['−5/13','Dấu âm này thuộc về tọa độ nào?','Which coordinate carries this minus sign?'],
          ['−12/13','M nằm phía nào của Ox?','Which side of the x-axis is M on?']
        ],1,q('y² = 1 − 25/169 = 144/169. M ở trên Ox nên sin α = 12/13.','y² = 1 − 25/169 = 144/169. M is above the x-axis, so sin α = 12/13.'))},
        {type:'chain',title:q('Qua trục Oy, dấu nào đổi?','Which sign changes across the y-axis?'),items:[
          item(arc(56,'56° + 124° = 180°',true),'Hai góc bù nhau có tổng 180°. Hai điểm tương ứng đối xứng qua Oy.','Supplementary angles add to 180°. Their points mirror each other across the y-axis.'),
          item(arc(28,'y₁ = y₂',true),'Hai điểm cao bằng nhau nên sin bằng nhau.','The two heights match, so the sines are equal.'),
          item(arc(43,'x₁ = −x₂',true),'Hoành độ đối nhau nên hai giá trị cos cũng đối nhau.','The x-coordinates are opposites, so the cosines are opposites too.'),
          item(arc(112,'y/x < 0'),'tan α = y/x khi x ≠ 0. Góc tù có y dương, x âm nên tan âm.','For x ≠ 0, tan α = y/x. An obtuse angle has positive y and negative x, hence negative tangent.'),
          item(arc(90,'M(0, 1)'),'Tại 90°, x = 0 nên tan không xác định. Còn cot α = x/y khi y ≠ 0.','At 90°, x = 0, so tangent is undefined. Also, cot α = x/y when y ≠ 0.')
        ]},
        {type:'callout',kind:'myth',text:q('Độ dài luôn không âm, nhưng hoành độ còn cho biết điểm nằm bên nào của Oy.','Lengths cannot be negative, but the x-coordinate also tells you which side of the y-axis a point lies on.')},
        {type:'callout',kind:'myth',text:q('Hai góc phụ nhau có tổng 90°. Với góc nhọn, sin góc này bằng cos góc phụ với nó.','Complementary angles add to 90°. The sine of an acute angle equals the cosine of its complement.')},
        {type:'check',question:mc('c2','explain',q('Biết cos 37° = k. Con viết cos 143° theo k thế nào?','Given cos 37° = k, how do you express cos 143° in terms of k?'),null,[
          ['k','Con kiểm tra xem hai tia nằm cùng phía hay khác phía của Oy.','Check which sides of the y-axis the rays lie on.'],
          ['1/k','Phép đối xứng có làm thay đổi khoảng cách đến Oy không?','Does reflection change the distance to the y-axis?'],
          ['−k','Hai góc có tổng 180° nên hoành độ đổi dấu.','The angles sum to 180°, so the x-coordinate changes sign.'],
          ['−1/k','Với 0 < k < 1, trị tuyệt đối của biểu thức này có vượt 1 không?','For 0 < k < 1, does this magnitude exceed 1?']
        ],2,q('143° = 180° − 37° nên cos 143° = −cos 37° = −k.','Since 143° = 180° − 37°, cos 143° = −cos 37° = −k.'))}
      ]},
      summary:{figure:arc(50,'(x, y) ↔ (−x, y)',true),keyPoints:[
        item(arc(62,'M(x, y)'),'Đọc cos theo chiều ngang, sin theo chiều dọc.','Read cosine horizontally and sine vertically.'),
        item(arc(117,'y/x   (x ≠ 0)'),'Chỉ chia khi cos khác 0.','Divide only when cosine is nonzero.'),
        item(arc(34,'α + β = 180°',true),'Hai góc bù có sin bằng nhau, cos đối nhau.','Supplementary angles have equal sines and opposite cosines.')
      ],links:[{lesson:'m9-trig-ratios',note:q('Với cạnh huyền bằng 1, hai tỉ số trong tam giác vuông trở thành hai tọa độ.','With hypotenuse 1, the two right triangle ratios become coordinates.')}]},
      practice:{questions:[
        mc('p1','find-error',q('Với góc 154°, Nam ghi cos dương vì đoạn từ O đến chân đường vuông góc có độ dài dương. Nam nhầm ở đâu?','For 154°, Nam says cosine is positive because the distance from O to the foot of the perpendicular is positive. What did he confuse?'),arc(154),[
          [q('Độ dài với hoành độ','Length and x-coordinate'),'Khoảng cách không cho biết phía trái hay phải.','Distance alone loses left and right.'],
          [q('Bán kính với đường kính','Radius and diameter'),'Đổi kích thước có làm đổi dấu không?','Would a change of scale affect the sign?'],
          [q('Góc tù với góc bẹt','Obtuse and straight angles'),'Nam có thay số đo góc không?','Did Nam change the angle?'],
          [q('Cạnh đối với cạnh huyền','Opposite side and hypotenuse'),'Nam đang xét đoạn nằm trên trục nào?','Which axis contains the segment Nam used?']
        ],0,q('Chân đường vuông góc ở bên trái O nên hoành độ âm dù độ dài dương.','The foot lies left of O, so its x-coordinate is negative even though its distance is positive.')),
        mc('p2','what-if',q('Nếu M đi đến đầu trái của đường kính, cặp (sin α, cos α) theo thứ tự này là gì?','If M reaches the left end of the diameter, what is the ordered pair (sin α, cos α)?'),arc(180,'α = 180°'),[
          ['(−1, 0)','Con xem đề hỏi giá trị nào trước.','Check which value comes first.'],
          ['(0, 1)','Con đang xét đầu nào của đường kính?','Which end did you use?'],
          ['(1, 0)','Ở đây M có ở đỉnh cung không?','Is M at the top of the arc?'],
          ['(0, −1)','M nằm trên Ox và cách O một đơn vị về bên trái.','M is on the x-axis one unit left of O.']
        ],3,q('Tung độ bằng 0, hoành độ bằng −1. Đề hỏi sin trước cos.','The height is 0 and x is −1. Sine comes first here.')),
        mc('p3','predict',q('Máy vẽ đồ thị tan α bỏ trống một điểm. Điểm nào sau đây buộc phải bỏ?','A plotter leaves a gap in the graph of tan α. Which input must it skip?'),null,[
          ['α = 39° + 48°','Hoành độ rất nhỏ đã bằng 0 chưa?','Is a very small x necessarily zero?'],
          ['α = 39° + 51°','Bán kính thẳng đứng nên mẫu số bằng 0.','A vertical radius gives a zero denominator.'],
          ['α = 39° + 54°','Phép chia cho số âm có được phép không?','Can you divide by a negative number?'],
          ['α = 39° + 139°','Con phân biệt tử số gần 0 với mẫu số bằng 0.','Distinguish a small numerator from a zero denominator.']
        ],1,q('Tại 90°, tan α đòi hỏi tính 1/0. Hai phía gần đó vẫn chia được.','At 90° tangent would require 1/0. Nearby angles on either side still work.')),
        {id:prefix+'p4',type:'numeric',kind:'compute',prompt:q('Góc tù nào có cùng sin với góc 47°? Con nhập số đo theo độ.','Which obtuse angle has the same sine as 47°? Enter its measure in degrees.'),answer:133,unit:q('độ','degrees'),
          wrongFeedback:q('Con kiểm tra tổng hai góc và xem kết quả có là góc tù không.','Check the sum and whether your result is obtuse.'),
          explain:q('Hai điểm khác nhau cùng tung độ đối xứng qua Oy. Góc cần tìm là 180° − 47° = 133°.','Distinct points at the same height mirror each other across the y-axis. The angle is 180° − 47° = 133°.')},
        {id:prefix+'p5',type:'order',kind:'explain',prompt:q('Con sắp xếp các bước tính sin 150° bằng góc bù, không dùng máy tính thế nào?','How do you order the steps to find sin 150° using its supplement without a calculator?'),
          items:[q('Tính β = 180° − 150°.','Find β = 180° − 150°.'),q('Thay sin 150° bằng sin β.','Replace sin 150° with sin β.'),q('Thay sin β bằng giá trị đặc biệt rồi kết luận.','Substitute the special value of sin β and conclude.')].map(option),
          wrongFeedback:q('Con đã xác định góc dùng để thay chưa?','Have you identified the replacement angle?'),explain:q('β = 30° nên sin 150° = sin 30° = 1/2.','Since β = 30°, sin 150° = sin 30° = 1/2.')},
        mc('p6','explain',q('Nếu tan 31° = u thì tan 149° bằng biểu thức nào?','If tan 31° = u, which expression equals tan 149°?'),null,[
          ['1/u','Lấy nghịch đảo có làm đổi dấu u dương không?','Does taking the reciprocal change the sign of positive u?'],
          ['u','Con kiểm tra dấu của mẫu khi phản chiếu.','Check the denominator after reflection.'],
          ['−u','Tử không đổi, mẫu đổi dấu.','The numerator stays fixed and the denominator changes sign.'],
          ['−1/u','Phản chiếu qua Oy có đổi chỗ hai tọa độ không?','Does reflection across the y-axis swap coordinates?']
        ],2,q('31° và 149° bù nhau. Khi chia sin cho cos, chỉ mẫu đổi dấu.','The angles are supplementary. Only the denominator in sine divided by cosine changes sign.'))
      ]},
      apply:{intro:q('Con chọn trục theo mặt đất rồi xem mình cần chiều cao hay khoảng cách ngang.','Use the ground as the horizontal axis. Decide whether you need height or horizontal distance.'),questions:[
        mc('a1','connect',q('Giả sử thang dài 5 m tựa vào tường, hợp với nền ngang góc 72°. Biểu thức nào cho độ cao đầu thang tính bằng mét?','Suppose a 5 m ladder leans against a wall at 72° to level ground. Which expression gives the height of its top in metres?'),arc(72,'OM = 1'),[
          ['5 · sin 72°','Chiều cao ứng với tung độ khi phóng to hình.','The height scales with the y-coordinate.'],
          ['5 · cos 72°','Hình chiếu ngang đo khoảng cách nào?','What does the horizontal projection measure?'],
          ['5 · tan 72°','Con đang lấy cạnh huyền hay cạnh kề làm đáy?','Are you using the hypotenuse or the adjacent side as the base?'],
          ['5 / sin 72°','Đầu thang có thể cao hơn chiều dài thang không?','Can the height exceed the ladder length?']
        ],0,q('Thang dài gấp 5 bán kính đơn vị, nên độ cao cũng gấp 5 tung độ.','The ladder is five times the unit radius, so its height is five times the y-coordinate.')),
        mc('a2','real-world',q('Giả sử mái nhà dốc lên về bên trái, tạo góc 138° với tia ngang sang phải. Máy cần độ dốc dương bằng độ tăng cao chia cho quãng ngang. Con nhập gì?','Suppose a roof rises leftwards at 138° from the rightward horizontal. A device needs the positive rise divided by horizontal distance. What do you enter?'),arc(138),[
          ['tan 138°','Máy có nhận giá trị âm không?','Does the device accept a negative value?'],
          ['sin 42°','Mẫu của sin là quãng ngang hay chiều dài mái?','Does sine use the horizontal run or the roof length?'],
          ['tan 48°','Con đang đo góc từ phương ngang hay phương đứng?','Did you measure from the horizontal or vertical?'],
          ['tan 42°','Góc nhọn với phương ngang bằng 180° − 138°.','The acute angle to the horizontal is 180° − 138°.']
        ],3,q('Quãng ngang là độ dài dương. Góc dốc bằng 42° nên lấy tan 42°.','The horizontal distance is positive. The slope angle is 42°, so use tan 42°.')),
        {id:prefix+'a3',type:'open',kind:'real-world',prompt:q('Giả sử đầu cánh quạt cách tâm 26 cm. Từ tia ngang sang phải, cánh quay đến 120°. Đầu cánh lệch ngang bao nhiêu, về phía nào? Con giải thích nhé.','Suppose a fan tip is 26 cm from the hub. It turns to 120° from the rightward horizontal. How far sideways is it from the hub, and which way? Explain.'),
          points:[q('Dùng góc bù để tìm cos và xét dấu.','Use the supplement to find cosine and its sign.'),q('Đổi từ bán kính đơn vị sang xăng-ti-mét và nêu hướng.','Scale the unit radius to centimetres and state the direction.')],
          model:q('120° bù với 60° nên cos 120° = −1/2. Độ lệch ngang là 26 · (−1/2) = −13 cm, tức là lệch sang trái 13 cm.','The supplement is 60°, so cos 120° = −1/2. The offset is 26 · (−1/2) = −13 cm, or 13 cm to the left.'),
          explain:q('Dấu cho biết hướng, trị tuyệt đối cho biết khoảng cách.','The sign gives direction and the absolute value gives distance.')}
      ]},
      review:{cards:[
        review(1,q('Điểm M ứng với α có tọa độ nào?','What are the coordinates of M for α?'),q('M(cos α, sin α).','M(cos α, sin α).')),
        review(2,q('Vì sao sin α không âm từ 0° đến 180°?','Why is sine nonnegative from 0° to 180°?'),q('M nằm trên trục Ox hoặc phía trên trục, tức y ≥ 0.','M is above or on the x-axis, so y ≥ 0.')),
        review(3,q('Khi nào tan α không xác định trong khoảng từ 0° đến 180°?','When is tangent undefined from 0° to 180°?'),q('Khi α = 90° vì cos α = 0.','At 90° because cos α = 0.')),
        review(4,q('Hai góc bù nhau có sin và cos thế nào?','How do the sines and cosines of supplementary angles compare?'),q('Sin bằng nhau, cos đối nhau.','Equal sines and opposite cosines.')),
        review(5,q('Từ 0° đến 180°, khi nào cot α không xác định?','From 0° to 180°, when is cotangent undefined?'),q('Ở 0° và 180° vì sin α = 0.','At 0° and 180° because sin α = 0.'))
      ]}
    }
  });
})(typeof window !== 'undefined'?window:globalThis);
