/* Nguồn tham khảo: mục lục HTG, Toán 10 tập một, chương IV, bài 10 (27/12/2026).
 * Khung nội bộ p8-bike-gears v1 và m10-vector-sum v1. Hình và câu hỏi tự soạn.
 * Dùng kỹ năng có sẵn. Tự vẽ theo từng đề nên không dùng câu sinh, PhET hay học liệu ngoài. */
(function(root){
  'use strict';
  var KL=root.KL, S=KL.svg, prefix='m10vc-';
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
  var art=KL.widgets['m10-vector-coordinates/lab'].model.art;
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
  function plot(p,e,vi,en,g){return fig(art.plot(p,e,g),vi,en,p.I?272:244);}
  var depot=plot({O:[0,0],A:[2,1],B:[8,5]},[],'Kho A và nhà B trên lưới có gốc O ở góc dưới trái.','Depot A and house B on a grid with origin O at bottom left.');
  var axes=plot({O:[0,0],I:[1,0,0,1],J:[0,1,-1,-0.5],P:[6,4],_:[6,0]},['OI','OJ','OP'],'OI và OJ dài một ô theo hai trục. P cách O sáu ô sang phải và bốn ô lên trên.','Unit vectors OI and OJ follow the axes. P is six right and four up from O.',['O_','_P']);
  var trip={O:[0,0],A:[2,5],B:[8,3]};
  var route=plot(trip,['OA','AB','OB'],'Đi từ O qua A tới B hoặc đi thẳng từ O tới B.','Go from O via A to B or directly to B.');
  var legs=plot({A:[2,1],B:[8,5],H:[8,1]},['AH','HB','AB'],'Đi sang phải sáu ô và lên bốn ô.','Move six squares right and four up.');
  var diag=plot({A:[1,5],B:[5,2],H:[5,5]},['AB'],'AB là cạnh huyền, hai cạnh góc vuông dài bốn và ba ô.','AB is the hypotenuse. The legs span four and three squares.',['AH','HB']);
  var mid=plot({A:[1,1],M:[5,3,0,-1.5],B:[9,5]},['AM','MB'],'M chia AB thành hai bước bằng nhau.','M splits AB into two equal moves.');
  var tri=plot({A:[1,1],B:[9,1],C:[5,6],G:[5,8/3,1],M:[5,1,0,1]},['CG','GM'],'G nằm trên trung tuyến CM, gần M hơn C.','G lies on median CM closer to M than to C.',['AB','BC','CA']);
  var aligned=plot({A:[1,2],B:[4,3,0,-1.5],C:[10,5]},['AB','BC'],'Ba điểm cùng nằm trên một đường thẳng. BC dài gấp đôi AB.','Three points on one line. BC is twice as long as AB.');
  var sum=plot({A:[1,2],B:[6,5],C:[9,1]},['AB','BC','AC'],'Đường gấp khúc ABC và mũi tên AC.','Two moves AB and BC and the direct move AC.');
  KL.registerLesson({
    id:'m10-vector-coordinates',version:1,minutes:35,
    summary:q('Máy bay biết toạ độ nhà nhận hàng. Con ra lệnh cho nó bay từ kho thế nào?','A drone knows the delivery address on a grid. What move should it make from the depot?'),
    terms:[q('hoành độ','x-coordinate'),q('tung độ','y-coordinate'),q('độ dời','displacement'),q('trọng tâm','centroid'),q('thẳng hàng','collinear')],
    videos:[
      {kind:'video',lang:'vi',source:'Thầy Nguyễn Phan Tiến',verified:'2026-12-27',title:q('Vectơ trong mặt phẳng toạ độ','Vectors in the coordinate plane (Vietnamese)'),url:'https://www.youtube.com/watch?v=NgsbqlkYgu8'},
      {kind:'video',lang:'en',source:'Mathispower4u',verified:'2026-12-27',title:q('Tìm toạ độ vectơ từ điểm đầu và điểm cuối (tiếng Anh)','Find the Component Form of a Vector by using the Initial and Terminal Points (2D)'),url:'https://www.youtube.com/watch?v=8dNNfoYdL3k'}
    ],
    steps:{
      hook:{scenario:q('Giả sử máy bay không người lái giao hàng ở Đà Nẵng, từ kho A(2; 1) đến nhà B(8; 5). Mỗi ô là một đơn vị.','Suppose a drone in Da Nang delivers from depot A(2; 1) to house B(8; 5). Each square is one unit.'),
        figure:depot,prompt:q('Máy nhận lệnh theo độ dời. Con nhập cặp số nào?','The drone takes a displacement command. Which pair do you enter?'),
        options:[q('(8; 5)','(8; 5)'),q('(−6; −4)','(−6; −4)'),q('(6; 4)','(6; 4)')].map(option),answer:2,
        reveal:q('Máy xuất phát ở A. Từ đó chỉ cần sang phải 6 ô, lên 4 ô. Nhập toạ độ nhà làm độ dời thì máy bay quá đích.','The drone starts at A. It needs just 6 squares right and 4 up. Using the house coordinates as a move would overshoot.')},
      explore:{widget:'m10-vector-coordinates/lab',intro:q('Con đếm ô từ điểm đi, đoán rồi xem đường bay. Mỗi câu chỉ tính lần đoán đầu.','Count squares from the start, predict, then check the route. Only the first guess counts.'),
        tasks:[task(1,'Ra lệnh bay','Give a flight command'),task(2,'Hẹn ở giữa','Meet halfway')]},
      why:{blocks:[
        chain('Vị trí khác độ dời thế nào?','How does position differ from displacement?',[
          item(axes,'Trên Oxy vuông góc, hai vectơ đơn vị i = OI và j = OJ cho OP = 6i + 4j.','On perpendicular axes Oxy, unit vectors i = OI and j = OJ give OP = 6i + 4j.'),
          item(route,'Đi qua A vẫn đến B, nên OA + AB = OB. Tách ra được AB = OB − OA.','Going via A still reaches B, so OA + AB = OB. Hence AB = OB − OA.'),
          item(legs,'Trừ riêng theo mỗi trục, con được AB = (xB − xA; yB − yA).','Subtract along each axis separately to get AB = (xB − xA; yB − yA).'),
          item(plot({A:[1,1],B:[4,5,0,-1],C:[8,3]},['AB','BC','AC'],'Từ A qua B đến C.','From A via B to C.'),'Nối đuôi hai vectơ, độ dời ngang cộng với ngang, dọc cộng với dọc.','Join two vectors head to tail. Add horizontal moves together and vertical moves together.')
        ]),
        {type:'text',text:q('Điểm P(x; y) cho OP = (x; y) = xi + yj. Với u = (a; b), v = (c; d), ta có u ± v = (a ± c; b ± d) và ku = (ka; kb).','Point P(x; y) gives OP = (x; y) = xi + yj. For u = (a; b), v = (c; d), u ± v = (a ± c; b ± d) and ku = (ka; kb).')},
        myth('Toạ độ B cho biết vị trí tính từ O. Chỉ khi xuất phát ở O, con mới dùng ngay cặp số ấy làm độ dời đến B.','The coordinates of B give its position from O. They give the move to B only if you start at O.'),
        check(mc('c1','predict',q('Từ D(14; 3) đến E(9; 11), vectơ DE có toạ độ nào?','Going from D(14; 3) to E(9; 11), what are the coordinates of DE?'),null,[
          ['(5; −8)','Con đang đi từ D hay từ E?','Are you starting at D or E?'],
          ['(9; 11)','Điểm xuất phát có phải O không?','Is the starting point O?'],
          ['(−5; 8)','Đi sang trái và lên trên.','The move is left and up.']
        ],2,q('DE = (9 − 14; 11 − 3) = (−5; 8).','DE = (9 − 14; 11 − 3) = (−5; 8).'))),
        chain('Từ các thành phần suy ra gì?','What can the components tell us?',[
          item(diag,'Hai trục vuông góc nên theo định lí Pythagore, vectơ (x; y) dài √(x² + y²).','The axes are perpendicular, so by Pythagoras the length of (x; y) is √(x² + y²).'),
          item(mid,'Vì 2OM = OA + OB, mỗi toạ độ trung điểm là trung bình hai toạ độ tương ứng.','Since 2OM = OA + OB, average each pair of coordinates to find the midpoint.'),
          item(tri,'Vì 3OG = OA + OB + OC, con lấy trung bình từng bộ ba toạ độ để tìm trọng tâm G.','Since 3OG = OA + OB + OC, average each set of three coordinates to find centroid G.'),
          item(aligned,'Với A khác B, ba điểm thẳng hàng khi và chỉ khi AC = kAB với số thực k nào đó.','For distinct A and B, the points are collinear exactly when AC = kAB for some real k.')
        ]),
        myth('Cả hai thành phần phải cùng nhân với một hệ số. Nếu một thành phần bằng 0, con kiểm bằng phép nhân để tránh chia cho 0.','Both components need the same multiplier. If one is zero, check by multiplication to avoid dividing by zero.'),
        check(mc('c2','connect',q('Biết U(−12; 7), V(6; −3). Trung điểm của UV ở đâu?','Given U(−12; 7) and V(6; −3), where is the midpoint of UV?'),null,[
          ['(−3; 2)','Mỗi trục lấy trung bình hai giá trị.','Average both values on each axis.'],
          ['(9; −5)','Nửa độ dời có phải vị trí tính từ O không?','Is half the displacement a position from O?'],
          ['(−6; 4)','Con đã chia tổng cho số đầu mút chưa?','Did you divide by the number of endpoints?']
        ],0,q('Trung điểm có toạ độ ((−12 + 6)/2; (7 − 3)/2).','The midpoint has coordinates ((−12 + 6)/2; (7 − 3)/2).')))
      ]},
      summary:{figure:map([[art.plot(trip,['OA','AB','OB']),'AB = OB − OA','AB = OB − OA'],[art.plot({A:[1,5],B:[5,2],H:[5,5]},['AB'],['AH','HB']),'|AB|² = AH² + HB²','|AB|² = AH² + HB²'],[art.plot({A:[1,1],M:[5,3,0,-1.5],B:[9,5]},['AM','MB']),'2OM = OA + OB','2OM = OA + OB']],'Trừ để tìm độ dời, dùng tam giác vuông để tính độ dài, chia đôi tổng để tìm trung điểm.','Subtract for displacement, use a right triangle for length and halve the sum for a midpoint.'),
        keyPoints:[item(legs,'Lấy toạ độ ngọn trừ toạ độ gốc.','Subtract tail coordinates from tip coordinates.'),item(diag,'Bình phương từng thành phần, cộng rồi lấy căn.','Square each component, add and take the square root.'),item(tri,'Trọng tâm dùng trung bình ba đỉnh.','Average the three vertices for the centroid.'),item(aligned,'Kiểm tra cùng một hệ số trên cả hai trục.','Check the same multiplier on both axes.')],
        links:[{lesson:'m10-vector-scalar',note:q('Nhân vectơ với k thì cả hai thành phần cùng nhân với k.','Scaling by k multiplies both components by k.')}]},
      practice:{questions:[
        mc('p1','find-error',q('Từ K(−15; 4) đến L(−8; 10), Hà tính hoành độ của KL là −8 − 15. Con sửa thành phép tính nào?','From K(−15; 4) to L(−8; 10), Ha writes −8 − 15 for the horizontal move. Which expression fixes it?'),null,[
          ['−15 − (−8)','Con kiểm tra lại thứ tự hai điểm.','Check the order of the points.'],
          ['−8 − (−15)','Số bị trừ là hoành độ ngọn, số trừ là hoành độ gốc.','Subtract the signed starting coordinate from the final one.'],
          ['8 − 15','Có thể bỏ dấu của cả hai hoành độ không?','Can you drop both signs?']
        ],1,q('Giữ nguyên dấu từng toạ độ trước khi trừ. Hoành độ tăng 7 đơn vị.','Keep each sign before subtracting. The horizontal coordinate increases by 7.')),
        mc('p2','what-if',q('Nếu u = (13; −4) và v = (−7; 9), vectơ u − v bằng gì?','If u = (13; −4) and v = (−7; 9), what is u − v?'),null,[
          ['(6; 5)','Con vừa cộng hay trừ v?','Did you add or subtract v?'],
          ['(20; 5)','Dấu trừ có tác động lên tung độ không?','Does subtraction also affect the second component?'],
          ['(20; −13)','Đổi dấu cả hai thành phần của v rồi cộng.','Reverse both signs of v and add.']
        ],2,q('u − v = (13 + 7; −4 − 9).','u − v = (13 + 7; −4 − 9).')),
        mc('p3','connect',q('Trên lưới ô vuông, mỗi ô là một đơn vị. Sang phải tăng x, đi lên tăng y. Tổng AB + BC bằng gì?','Each square is one unit. Right increases x and up increases y. What is AB + BC?'),sum,[
          ['(8; −1)','Đếm từ A đến C, bỏ qua điểm dừng.','Count from A to C, ignoring the stop.'],
          ['(8; 7)','Hai chặng dọc có cùng hướng không?','Do both vertical moves point the same way?'],
          ['(−8; 1)','Con đã đi theo chiều mũi tên chưa?','Did you follow the arrows?']
        ],0,q('AB + BC = AC. Từ A đi sang phải 8 ô và xuống 1 ô.','AB + BC = AC. Move 8 squares right and 1 down from A.')),
        numeric(q('Trên mặt phẳng toạ độ tính bằng mét, R(−10; 16) và S(10; −5) cách nhau bao nhiêu mét?','On a coordinate plane in metres, how many metres apart are R(−10; 16) and S(10; −5)?'),29,'m',41,q('Con đang đo đường gấp khúc hay đoạn thẳng?','Are you measuring a broken path or a straight segment?'),q('Tìm hai thành phần của RS rồi dùng tam giác vuông.','Find both components of RS and use a right triangle.'),q('RS có hai thành phần 20 và −21 nên độ dài là √(20² + 21²) = 29 m.','RS has components 20 and −21, so its length is √(20² + 21²) = 29 m.')),
        order(q('Để xét X, Y, Z thẳng hàng với X khác Y bằng cách tìm hệ số k, con làm theo thứ tự nào?','To check if X, Y and Z lie on one line with X distinct from Y, how do you find and test k?'),[
          q('Tính XY và XZ.','Find XY and XZ.'),q('Dùng một thành phần khác không của XY để tìm k trong XZ = kXY.','Use a nonzero component of XY to find k in XZ = kXY.'),q('Thử k vừa tìm với thành phần còn lại.','Test that k on the other component.')
        ],q('Khi nào con có đủ dữ kiện để thử k?','When do you have enough information to test k?'),q('Nếu cùng một k thoả cả hai thành phần thì ba điểm thẳng hàng.','If the same k works for both components, the points are collinear.')),
        mc('p6','explain',q('Tam giác có ba đỉnh (−17; 2), (8; 7), (3; −6). Trọng tâm có toạ độ nào?','A triangle has vertices (−17; 2), (8; 7), (3; −6). Where is its centroid?'),null,[
          ['(−6; 3)','Cộng xong đã được trung bình chưa?','Does the sum alone give the average?'],
          ['(−2; 1)','Chia từng tổng cho số đỉnh.','Divide each sum by the vertex count.'],
          [q('(−3; 1,5)','(−3; 1.5)'),'Con chia cho số đầu mút hay số đỉnh?','Did you use the divisor for a midpoint?']
        ],1,q('Tổng hoành độ là −6, tổng tung độ là 3. Mỗi tổng chia cho 3.','The coordinate sums are −6 and 3. Divide each by 3.'))
      ]},
      apply:{intro:q('Con kiểm tra lệnh bay trên bản đồ giả định, bỏ qua độ cao.','Check flight commands on a sample map, ignoring altitude.'),questions:[
        mc('a1','real-world',q('Giả sử máy bay từ (24; 18) bay theo lệnh (−9; 5). Nó giao hàng ở đâu?','Suppose a drone starts at (24; 18) and moves by (−9; 5). Where does it deliver?'),null,[
          ['(33; 13)','Con đang đi tới hay quay về?','Are you undoing the command?'],
          ['(33; 23)','Thành phần ngang của lệnh mang dấu gì?','What sign does the horizontal move have?'],
          ['(15; 23)','Cộng lệnh bay vào vị trí ban đầu.','Add the move to the starting position.']
        ],2,q('Đi sang trái 9 ô và lên 5 ô từ vị trí ban đầu.','Go 9 left and 5 up from the start.')),
        mc('a2','real-world',q('Giả sử máy bay đi thẳng từ (2; 5) đến (22; 15). Điểm nhận nào nằm trên đoạn bay?','Suppose a drone flies straight from (2; 5) to (22; 15). Which drop point lies on the flight segment?'),null,[
          ['(16; 12)','Đi được bảy phần mười mỗi thành phần thì đến điểm này.','This point is seven tenths along both components.'],
          ['(26; 17)','Con kiểm tra điểm này có vượt quá đích không.','Check whether this point is past the destination.'],
          ['(8; 11)','Hai độ dời có cùng tỉ lệ với cả chặng không?','Do both components scale by the same factor?']
        ],0,q('Độ dời cả chặng là (20; 10). Điểm trên đoạn ứng với hệ số từ 0 đến 1.','The full move is (20; 10). A point on the segment uses a factor from 0 to 1.')),
        open(q('Giả sử hai máy bay từ (−4; 19) và (16; 9) bay thẳng cùng tốc độ, xuất phát cùng lúc. Hẹn ở đâu trên đoạn nối hai nơi để đến cùng lúc? Vì sao?','Suppose two drones start together at (−4; 19) and (16; 9) and fly straight at equal speeds. Where on the segment should they meet to arrive together? Why?'),[
          q('Cùng thời gian và tốc độ thì quãng đường bằng nhau.','Equal times and speeds give equal distances.'),q('Tính trung bình theo từng trục.','Average along each axis.')
        ],q('Hai máy bay phải đi xa như nhau nên gặp ở trung điểm. Hoành độ là (−4 + 16)/2 = 6. Tung độ là (19 + 9)/2 = 14. Con chọn (6; 14).','Both must travel equal distances, so they meet halfway. The coordinates are (−4 + 16)/2 = 6 and (19 + 9)/2 = 14. I choose (6; 14).'),q('Trên đoạn nối hai điểm khác nhau, chỉ trung điểm cách đều hai đầu.','Only the midpoint of a nonzero segment is equally far from both ends.'))
      ],mission:q('Con chọn hai giao điểm trên giấy ô vuông, viết lệnh đi rồi kiểm bằng cách đếm ô.','Pick two grid points, write a move and check by counting squares.')},
      review:{cards:[
        review(1,q('Khi nào dùng ngay toạ độ B làm độ dời tới B?','When can the coordinates of B serve as the move to B?'),q('Khi đi từ gốc O.','When starting at the origin O.')),
        review(2,q('Đổi AB thành BA thì sao?','What changes from AB to BA?'),q('Cả hai thành phần đổi dấu vì BA đối với AB.','Both signs reverse because BA is opposite to AB.')),
        review(3,q('Vì sao độ dài dùng tổng hai bình phương?','Why use a sum of squares for length?'),q('Hai trục vuông góc nên áp dụng được định lí Pythagore.','The axes are perpendicular, so Pythagoras applies.')),
        review(4,q('Tìm trọng tâm khác tìm trung điểm thế nào?','How does finding a centroid differ from finding a midpoint?'),q('Lấy trung bình ba đỉnh thay vì hai đầu mút.','Average three vertices instead of two endpoints.')),
        review(5,q('Khi AB thẳng đứng và A khác B, kiểm tra C thẳng hàng thế nào?','If AB is vertical and A differs from B, how do you check C lies on the line?'),q('So hoành độ của C với hoành độ chung của A và B.','Compare the x-coordinate of C with the one shared by A and B.'))
      ].map(function(card,i){
        card.figure=[depot,route,diag,tri,plot({A:[5,1],B:[5,5],C:[5,3]},['AB'],'Ba điểm trên một đường thẳng đứng.','Three points on a vertical line.')][i];
        return card;
      })}
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

