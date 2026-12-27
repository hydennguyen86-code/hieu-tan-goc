/* Nguồn tham khảo: mục lục HTG, Toán 10 tập một, chương IV, bài 8 (27/12/2026).
 * Khung nội bộ p8-bike-gears v1 và m10-trig-values v1. Hình và câu hỏi tự soạn.
 * Dùng kỹ năng có sẵn. Tự vẽ theo từng đề nên không dùng câu sinh, PhET hay học liệu ngoài. */
(function(root){
  'use strict';
  var KL=root.KL, S=KL.svg, prefix='m10vs-';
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
  var grid=KL.widgets['m10-vector-sum/grid'].model.grid;
  function fig(points,edges,vi,en,guides,result){
    return {svg:S.card(grid(points,edges,guides,result),244),alt:q(vi,en)};
  }
  function map(rows,vi,en){
    return {svg:S.card(rows.map(function(r,i){
      var inner=r[0].svg.split('</rect>').pop().replace(/^.*?<rect[^>]*\/>/,'').replace('</svg>','');
      return '<g transform="translate(0 '+(i*306)+')">'+S.t(200,26,r[1],r[2],{size:23,weight:800})+
        '<g transform="translate(0 56)">'+inner+'</g></g>';
    }).join(''),306*rows.length),alt:q(vi,en)};
  }
  function vec(pair){return q('Vectơ '+pair,'Vector '+pair);}
  var two={O:[1,1],A:[7,1],B:[3,5,-1],C:[9,5]};
  var walk=fig({O:two.O,A:two.A,C:two.C},['OA','AC'],'Từ O sang phải đến A rồi chếch lên phải đến C.','From O go right to A, then up and right to C.');
  var join=fig({O:two.O,A:two.A,C:two.C},['OA','AC'],'OA và AC nối đuôi nhau. OC nối hai đầu hành trình.','OA and AC run head to tail. OC joins the endpoints.',[],['OC']);
  var para=fig(two,['OA','OB'],'OACB là hình bình hành, đường chéo OC đi từ gốc chung.','OACB is a parallelogram with diagonal OC from the common tail.',['AC','BC'],['OC']);
  var swap=fig(two,['OB','BC'],'Đổi thứ tự, con đi qua B thay cho A và vẫn tới C.','The other order takes you via B to C.',['OA','AC'],['OC']);
  var diff=fig({O:two.O,A:two.A,B:two.B},['OA','OB'],'Hai vectơ chung gốc O và mũi tên từ B đến A.','Two arrows start at O. A third goes from B to A.',[],['BA']);
  var opp=fig({U:[1,5],V:[7,5],X:[2,1],Y:[8,1]},['UV','YX'],'UV sang phải, YX sang trái, mỗi mũi tên dài sáu ô.','UV goes right and YX left, each spanning six squares.');
  var pull=fig({H:[2,1],K:[8,1],L:[2,5]},['HK','HL'],'Hai dây kéo từ H, một sang phải, một lên trên.','Two ropes pull from H, one right and one up.');
  KL.registerLesson({
    id:'m10-vector-sum',version:1,minutes:35,
    summary:q('Hai người kéo hai dây theo hai hướng khác nhau. Làm sao tìm hướng của hợp lực?','Two people pull ropes in different directions. Which way does the combined force point?'),
    terms:[q('tổng hai vectơ','vector sum'),q('quy tắc ba điểm','three-point rule'),q('quy tắc hình bình hành','parallelogram rule'),q('vectơ đối','opposite vector'),q('hiệu hai vectơ','vector difference'),q('hợp lực','resultant force')],
    videos:[
      {kind:'video',lang:'vi',source:'Thầy Nguyễn Phan Tiến',verified:'2026-12-27',title:q('Tổng và hiệu của hai vectơ','Sum and difference of two vectors (Vietnamese)'),url:'https://www.youtube.com/watch?v=RXRXmO44qAw'},
      {kind:'video',lang:'en',source:'Prince BJ Buenavidez',verified:'2026-12-27',title:q('Cộng vectơ bằng nối đuôi và hình bình hành (tiếng Anh)','Addition of Vectors Graphically: Head to Tail and Parallelogram Method'),url:'https://www.youtube.com/watch?v=VRTJUzZYENU'}
    ],
    steps:{
      hook:{scenario:q('Ở hội trại, hai bạn kéo hai dây buộc vào cùng một khoen H. Giả sử hai dây vuông góc. Mỗi mũi tên biểu diễn một lực kéo.','At a school camp two friends pull ropes attached to ring H. Suppose the ropes are perpendicular. Each arrow represents a pull.'),
        figure:pull,prompt:q('Độ lớn của hợp lực so với tổng độ lớn của hai lực kéo thế nào?','How does the size of the combined force compare with the sum of the two sizes?'),
        options:[option(q('Lớn hơn','Greater')),option(q('Bằng nhau','Equal')),option(q('Nhỏ hơn','Smaller'))],answer:2,
        reveal:q('Hợp lực nằm trên đường chéo hình chữ nhật dựng từ hai mũi tên. Đường chéo ngắn hơn đường đi men theo hai cạnh nên không thể cộng thẳng hai độ lớn.','The combined force follows the diagonal of the rectangle formed by the arrows. The diagonal is shorter than the route along two sides.')},
      explore:{intro:q('Con chọn một hình, đoán hướng rồi nhìn mũi tên mới để kiểm tra. Nếu đoán sai, con thử câu khác trước.','Choose a diagram, predict a direction and check the new arrow. After a miss, try another case first.'),
        widget:'m10-vector-sum/grid',tasks:[task(1,'Đoán hướng tổng','Predict the sum'),task(2,'Đoán hướng hiệu','Predict the difference')]},
      why:{blocks:[
        {type:'chain',title:q('Đi hai chặng thì đến đâu?','Where do two moves take you?'),items:[
          item(walk,'Con đi theo vectơ OA rồi theo vectơ AC. Gốc của chặng sau trùng với ngọn của chặng trước.','Follow vector OA and then vector AC. The second arrow starts at the tip of the first.'),
          item(join,'Nối điểm đầu với điểm cuối, con được quy tắc ba điểm. Vectơ OA + vectơ AC = vectơ OC.','Join start to finish for the three-point rule. Vector OA + vector AC = vector OC.'),
          item(para,'Trong hình bình hành OACB, vectơ OB bằng vectơ AC. Vì thế vectơ OA + vectơ OB = vectơ OC.','In parallelogram OACB, vector OB equals vector AC. So vector OA + vector OB = vector OC.'),
          item(fig({P:[1,1],Q:[4,2,0,1],R:[6,5,0,-1],S:[9,5]},['PQ','QR','RS'],'Ba chặng từ P qua Q và R tới S.','Three legs from P via Q and R to S.',[],['PS']),'Gộp hai chặng đầu hay hai chặng cuối đều đưa con tới S. Đó là tính kết hợp.','Grouping the first or last two moves takes you to S either way. This is the associative property.'),
          item(swap,'Đi qua B cũng tới C. Phép cộng vectơ có tính giao hoán, đổi thứ tự không làm đổi tổng.','Going via B also reaches C. Vector addition is commutative, so swapping the order preserves the sum.')
        ]},
        {type:'callout',kind:'myth',text:q('Hai đường chéo đều là tổng sao? Với hai cạnh chung gốc, con lấy đường chéo đi từ chính gốc ấy.','Are both diagonals sums? For two sides with a common tail, take the diagonal from that tail.')},
        {type:'check',question:mc('c1','connect',q('Với hình bình hành EFGH, vectơ FG + vectơ FE bằng vectơ nào?','In parallelogram EFGH, which vector equals vector FG + vector FE?'),
          fig({E:[1,1],F:[7,1],G:[9,5],H:[3,5,-1]},['FG','FE'],'Hai cạnh xuất phát từ F trong hình bình hành EFGH.','Two sides start at F in parallelogram EFGH.',['EH','HG']),[
          [vec('EG'),'Đường này nối hai ngọn. Con cần xuất phát ở đâu?','This joins the two tips. Where should you start?'],
          [vec('HF'),'Con kiểm tra chiều của đường chéo vừa chọn.','Check which way your diagonal points.'],
          [vec('FH'),'Từ F đi đến G rồi đi theo bản sao của FE thì tới H.','From F go to G, then follow a copy of FE to H.']
        ],2,q('Dời vectơ FE đến G được vectơ GH, nên tổng là vectơ FH.','A copy of FE from G is GH, giving the sum FH.'))},
        {type:'chain',title:q('Làm sao đi ngược lại?','How can you undo a move?'),items:[
          item(opp,'Hai vectơ khác vectơ-không đối nhau khi chúng dài bằng nhau và ngược hướng.','Two nonzero vectors are opposites when they have equal lengths and opposite directions.'),
          item(fig({J:[1,3],K:[8,3]},['JK'],'Đi từ J tới K rồi dừng ở K, chặng sau là vectơ KK.','Move from J to K and stay at K. The second move is vector KK.'),'Cộng vectơ-không là đứng yên thêm một lượt, nên tổng không đổi. Vectơ đối của vectơ-không là chính nó.','Adding zero means staying still for one more turn. The zero vector is its own opposite.'),
          item(fig({A:[2,1],B:[8,5],C:[2,5]},['AB','BC'],'AB đi lên phải, BC quay sang trái.','AB goes up and right, BC goes left.',[],['AC']),'Trừ một vectơ là cộng vectơ đối của nó. Vectơ AB − vectơ CB = vectơ AB + vectơ BC.','Subtract by adding the opposite. Vector AB − vector CB = vector AB + vector BC.'),
          item(diff,'Từ B về O rồi tới A. Vectơ OA − vectơ OB = vectơ BO + vectơ OA = vectơ BA.','Go from B via O to A. Vector OA − vector OB = vector BO + vector OA = vector BA.')
        ]},
        {type:'callout',kind:'myth',text:q('Cộng độ dài hai mũi tên khác vectơ-không chỉ cho độ dài tổng khi chúng cùng hướng. Đi rồi về thì tổng bằng vectơ-không.','Lengths add for nonzero arrows only when they point the same way. Going out and back gives the zero vector.')},
        {type:'check',question:mc('c2','explain',q('Trên lưới, vectơ ST − vectơ SU bằng vectơ nào?','On the grid, which vector equals vector ST − vector SU?'),
          fig({S:[5,1,0,1],T:[2,5],U:[9,3]},['ST','SU'],'Hai mũi tên cùng gốc S, T bên trái và U bên phải.','Two arrows start at S, with T on the left and U on the right.'),[
          [vec('UT'),'Từ U về S rồi tới T là đi theo vectơ đối của SU rồi theo ST.','From U go back to S and then to T, following the opposite of SU and then ST.'],
          [vec('TU'),'Con thử đổi thứ tự hai số hạng trong phép trừ rồi so chiều.','Try swapping the terms in the subtraction and compare directions.'],
          [vec('US'),'Con mới đảo chiều một mũi tên. Còn chặng nào nữa?','You reversed one arrow. Which move still remains?']
        ],0,q('Nối ngọn U của vectơ phải trừ tới ngọn T của vectơ đứng trước.','Go from U, the tip of the vector being subtracted, to T, the tip of the first vector.'))},
        {type:'callout',kind:'model',text:q('Khi cộng các lực cùng đặt tại một điểm, con vẽ theo cùng tỉ lệ. Khi cộng vận tốc, con dùng cùng đơn vị.','Draw forces acting at one point to the same scale. Use matching units when adding velocities.')}
      ]},
      summary:{figure:map([[join,'Nối đuôi hai chặng','Head to tail'],[para,'Tổng từ gốc chung','Sum from the common tail'],[opp,'Hai vectơ đối nhau','Opposite vectors'],[diff,'Hiệu OA − OB','Difference OA − OB']],'Nối đuôi hoặc dựng hình bình hành để cộng. Đảo chiều vectơ thứ hai để trừ.','Add head to tail or use a parallelogram. Reverse the second vector to subtract.'),
        keyPoints:[item(join,'Tổng nối gốc đầu với ngọn cuối.','The sum goes from first tail to last tip.'),item(para,'Từ gốc chung, lấy đường chéo hình bình hành.','Use the parallelogram diagonal from the common tail.'),item(opp,'Hai vectơ đối nhau cộng lại được vectơ-không.','Opposites add to zero.'),item(diff,'Trừ bằng cách cộng vectơ đối.','Subtract by adding the opposite.')],
        links:[{lesson:'m10-vectors',note:q('Khi dời vectơ để nối đuôi, con giữ cả hướng và độ dài để được vectơ bằng nó.','When moving an arrow head to tail, keep its direction and length to get an equal vector.')}]},
      practice:{questions:[
        mc('p1','find-error',q('Bình muốn cộng vectơ KL và vectơ MN. Bạn dời M tới L rồi xoay mũi tên thứ hai cho thẳng hàng với KL. Bạn sai ở bước nào?','To add vectors KL and MN, Binh moves M to L, then turns the second arrow to line up with KL. Which step is wrong?'),
          fig({K:[1,1],L:[5,1],M:[6,3,-1],N:[9,5]},['KL','MN'],'KL nằm ngang, MN chếch lên phải.','KL runs horizontally and MN slopes up to the right.'),[
          [q('Chọn KL làm chặng đầu','Taking KL as the first leg'),'Đổi thứ tự cộng có làm thay đổi tổng không?','Does swapping the order change a sum?'],
          [q('Xoay MN cho thẳng hàng','Turning MN to line it up'),'Xoay như thế làm đổi hướng mũi tên thứ hai.','That turn changes the direction of the second arrow.'],
          [q('Dời gốc M đến ngọn L','Moving tail M to tip L'),'Con nhớ lại hai chặng liên tiếp gặp nhau ở đâu.','Recall where consecutive moves meet.']
        ],1,q('Chỉ trượt mũi tên MN tới L, giữ nguyên hướng và độ dài.','Slide MN to start at L, keeping its length and direction.')),
        mc('p2','what-if',q('Nếu thay vectơ DE bằng vectơ ED trong tổng vectơ CD + vectơ DE thì tổng mới ra sao? C, D, E cách đều theo thứ tự trên đường thẳng.','C, D and E are equally spaced in that order on a line. What happens if vector ED replaces vector DE in vector CD + vector DE?'),
          fig({C:[1,3],D:[5,3,0,-1],E:[9,3]},['CD','DE'],'D nằm chính giữa C và E.','D is halfway between C and E.'),[
          [q('Tổng bằng vectơ CE','The sum is vector CE'),'Con đã đổi chiều chặng sau chưa?','Did you reverse the second move?'],
          [q('Tổng bằng vectơ EC','The sum is vector EC'),'Có phải cả hai mũi tên đều bị đảo chiều không?','Were both arrows reversed?'],
          [q('Tổng là vectơ-không','The sum is the zero vector'),'ED đưa con lùi đúng bằng quãng vừa tiến.','ED takes you back exactly as far as you went.']
        ],2,q('Vì D là trung điểm CE nên vectơ ED đối với vectơ CD.','D is the midpoint of CE, so ED and CD are opposite vectors.')),
        mc('p3','explain',q('Trong tam giác PQR, cần cộng thêm vectơ nào vào vectơ PQ + vectơ QR để khép kín đường đi?','In triangle PQR, which vector completes the loop after vector PQ + vector QR?'),
          fig({P:[1,1],Q:[5,5,0,-1],R:[9,1]},['PQ','QR'],'Hai chặng qua Q, cạnh đáy chưa có mũi tên.','Two legs meet at Q. The base has no arrowhead.',['PR']),[
          [vec('RP'),'Chặng cuối đưa con từ R trở về P.','The last leg takes you from R back to P.'],
          [vec('PR'),'Con đang đứng ở đầu nào sau hai chặng?','Which endpoint are you at after two moves?'],
          [vec('RQ'),'Quay lại Q đã về đến điểm xuất phát chưa?','Does returning to Q reach the start?']
        ],0,q('Tổng trên một đường đi khép kín bằng vectơ-không vì điểm cuối trùng điểm đầu.','A closed path sums to zero because the start and finish coincide.')),
        {id:prefix+'p4',type:'numeric',kind:'compute',prompt:q('Giả sử hai lực 12 N và 16 N cùng tác dụng vào một điểm và vuông góc với nhau. Hợp lực lớn bao nhiêu niutơn?','Suppose perpendicular forces of 12 N and 16 N act at one point. How large is the resultant in newtons?'),
          figure:fig({O:[2,1],A:[6,1],B:[2,4]},['OA','OB'],'Hai cạnh vuông góc dài bốn ô và ba ô.','The perpendicular sides span four and three squares.'),
          answer:20,tolerance:0,unit:q('N','N'),wrongFeedback:q('Con dựng hình chữ nhật rồi tính độ dài đường chéo.','Construct the rectangle and find its diagonal.'),
          commonErrors:[{value:28,feedback:q('Hai lực có cùng hướng để cộng thẳng độ lớn không?','Do the forces point the same way so their sizes add?')}],
          explain:q('Theo định lí Pythagore, độ lớn hợp lực là √(12² + 16²) = 20 N.','By the Pythagorean theorem, the resultant has magnitude √(12² + 16²) = 20 N.')},
        {id:prefix+'p5',type:'order',kind:'explain',prompt:q('Con dựng hiệu vectơ XY − vectơ UV bằng cách cộng vectơ đối. Con làm theo thứ tự nào?','How do you construct vector XY − vector UV by adding the opposite?'),
          figure:fig({X:[1,4],Y:[5,5],U:[8,1],V:[5,2,-1]},['XY','UV'],'XY và UV có gốc khác nhau.','XY and UV start at different points.'),
          items:[option(q('Đảo vectơ UV để được vectơ VU.','Reverse vector UV to get vector VU.')),option(q('Dời vectơ vừa đảo đến gốc mới Y, gọi ngọn mới là Z.','Slide the reversed arrow to start at Y and name its new tip Z.')),option(q('Vẽ vectơ từ X đến ngọn Z vừa tìm.','Draw the vector from X to the new tip Z.'))],
          wrongFeedback:q('Muốn đặt mũi tên vừa đảo tại Y, con cần làm gì với UV trước?','What must happen to UV before you move the reversed arrow to Y?'),
          explain:q('Vectơ YZ bằng vectơ VU nên vectơ XZ là hiệu cần dựng.','Vector YZ equals vector VU, so vector XZ is the required difference.')},
        mc('p6','connect',q('Trong hình bên, vectơ LM + vectơ MN − vectơ LK bằng vectơ nào?','In the diagram, which vector equals vector LM + vector MN − vector LK?'),
          fig({L:[1,2],M:[4,5,0,-1],N:[9,1],K:[6,1,0,1]},['LM','MN','LK'],'Có hai chặng từ L qua M tới N và một mũi tên từ L tới K.','Two moves take you from L via M to N. Another arrow runs from L to K.'),[
          [vec('NK'),'Sau khi gộp hai chặng đầu, con kiểm tra lại thứ tự phép trừ.','After combining the first two moves, check the order of subtraction.'],
          [vec('KN'),'Hai chặng đầu đưa con đến N, còn vectơ phải trừ có ngọn K.','The first two moves end at N. The vector you subtract ends at K.'],
          [vec('LN'),'Con còn phải xử lí dấu trừ cuối biểu thức.','Check the minus sign at the end.']
        ],1,q('Vectơ LM + vectơ MN = vectơ LN. Lấy vectơ LN trừ vectơ LK, con được vectơ KN.','Vector LM + vector MN = vector LN. Subtracting vector LK from vector LN gives vector KN.'))
      ]},
      apply:{intro:q('Con dùng mũi tên để dự đoán tác dụng của lực, dòng nước và gió.','Use arrows to predict the effects of forces, currents and wind.'),questions:[
        mc('a1','real-world',q('Hai đội kéo vòng dây theo hai hướng ngược nhau. Đội D kéo mạnh hơn đội X. Nếu cả hai cùng tăng lực thêm một lượng như nhau, hợp lực của hai đội thay đổi thế nào?','Suppose two teams pull a ring in opposite directions. Team D pulls harder than team X. Both increase their pulls by the same amount. What happens to their combined force?'),
          fig({O:[4,3,0,1],X:[1,3],D:[9,3]},['OD','OX'],'Đội D kéo sang phải, đội X kéo sang trái.','Team D pulls right and team X pulls left.'),[
          [q('Vẫn hướng về D, mạnh hơn','Still towards D but stronger'),'Hai phần tăng thêm có cùng chiều không?','Do the two increases point the same way?'],
          [q('Đổi sang hướng về X','It now points towards X'),'Sau khi cùng tăng như nhau, đội nào kéo mạnh hơn?','Which team is stronger after equal increases?'],
          [q('Vẫn hướng về D, mạnh như cũ','Still towards D, just as strong'),'Hai phần tăng thêm là hai vectơ đối nhau.','The extra pulls are opposite vectors.']
        ],2,q('Hai phần tăng thêm triệt tiêu nhau nên hợp lực giữ nguyên cả hướng lẫn độ lớn.','The extra pulls cancel, leaving the original direction and magnitude unchanged.')),
        mc('a2','real-world',q('Giả sử thuyền đi về bắc với vận tốc 8 km/h so với nước. Nước chảy về đông với vận tốc 6 km/h so với bờ. So với bờ, thuyền đi thế nào?','Suppose a boat travels north at 8 km/h relative to the water. The current runs east at 6 km/h relative to shore. How does the boat move relative to shore?'),
          fig({O:[3,1],B:[3,5],D:[6,1]},['OB','OD'],'B ở phía bắc, D ở phía đông của O.','B is north of O and D is east of O.'),[
          [q('Chếch về đông bắc, 10 km/h','Northeastwards at 10 km/h'),'Hai vận tốc vuông góc nên bình phương tốc độ bằng 8² + 6².','The velocities are perpendicular, so the squared speed is 8² + 6².'],
          [q('Chếch về đông bắc, 14 km/h','Northeastwards at 14 km/h'),'Cộng thẳng hai tốc độ đòi hỏi điều gì về hướng?','When can the two speeds be added directly?'],
          [q('Chếch về tây bắc, 10 km/h','Northwestwards at 10 km/h'),'Nước đẩy thuyền sang phía nào trên bản đồ?','Which way does the water carry the boat?']
        ],0,q('So với bờ, thuyền vừa tiến lên bắc vừa trôi sang đông. Tốc độ là √(8² + 6²) = 10 km/h.','Relative to shore, the boat moves north and drifts east. Its speed is √(8² + 6²) = 10 km/h.')),
        {id:prefix+'a3',type:'open',kind:'explain',prompt:q('Giả sử máy bay cần bay về đông với tốc độ 240 km/h so với đất. Gió thổi về bắc với tốc độ 180 km/h. Con tìm hướng và tốc độ máy bay so với không khí thế nào?','Suppose a plane needs to travel east at 240 km/h over the ground. Wind blows north at 180 km/h. How can you find the direction and speed relative to the air?'),
          figure:fig({O:[1,0],E:[9,0],N:[1,6]},['OE','ON'],'OE biểu diễn vận tốc mong muốn, ON biểu diễn gió. Mỗi ô ứng với 30 km/h.','OE is the desired velocity and ON the wind. Each square represents 30 km/h.'),
          points:[q('Lấy vận tốc so với đất trừ vận tốc gió.','Subtract wind velocity from the target ground velocity.'),q('Chỉ hướng bằng hai điểm và tính tốc độ theo định lí Pythagore.','Give the direction using two points and use the Pythagorean theorem for speed.')],
          model:q('Vận tốc so với không khí cộng vận tốc gió bằng vận tốc so với đất. Vậy con lấy vectơ OE trừ vectơ ON, được vectơ NE chếch xuống phía nam so với hướng đông. Tốc độ là √(240² + 180²) = 300 km/h.','The plane’s velocity relative to the air plus wind velocity gives ground velocity. Subtract vector ON from vector OE to get vector NE, pointing south of east. The airspeed is √(240² + 180²) = 300 km/h.'),
          explain:q('Thành phần hướng nam của vận tốc máy bay so với không khí bù đúng phần gió đẩy lên bắc.','The southward component of the plane’s velocity relative to the air cancels the northward wind.')}
      ],mission:q('Con vẽ hai mũi tên chung gốc trên giấy ô vuông rồi tìm tổng bằng cả hai cách.','Draw two arrows from one point on squared paper and find the sum both ways.')},
      review:{cards:[
        review(1,q('Nối đuôi hai vectơ thế nào?','How do you add head to tail?'),q('Đặt gốc thứ hai ở ngọn thứ nhất. Nối gốc đầu với ngọn cuối.','Put the second tail at the first tip. Join the first tail to the last tip.')),
        review(2,q('Tổng của hai cạnh kề chung gốc nằm ở đâu?','Where is the sum of two adjacent sides with a common tail?'),q('Trên đường chéo hình bình hành đi từ gốc chung.','Along the parallelogram diagonal from that tail.')),
        review(3,q('Khi nào cộng được độ dài hai vectơ khác vectơ-không để tìm độ dài tổng?','When do lengths of nonzero vectors add to the length of their sum?'),q('Khi chúng cùng hướng.','When they point the same way.')),
        review(4,q('Vì sao hai vectơ đối nhau có tổng bằng vectơ-không?','Why do opposites add to zero?'),q('Đi theo hai vectơ ấy liên tiếp thì con trở về chỗ cũ.','Following them in turn brings you back to the start.')),
        review(5,q('Nhớ chiều hiệu của hai vectơ chung gốc thế nào?','How do you remember the direction of a difference with a common tail?'),q('Đi từ ngọn của vectơ sau dấu trừ đến ngọn của vectơ trước dấu trừ.','Go from the tip of the second vector to the tip of the first.'))
      ]}
    }
  });
})(typeof window!=='undefined'?window:globalThis);
