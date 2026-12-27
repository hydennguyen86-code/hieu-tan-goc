/* Nguồn tham khảo: mục lục HTG, Toán 10 tập một, chương IV, bài 9 (27/12/2026).
 * Khung nội bộ p8-bike-gears v1 và m10-vector-sum v1. Hình và câu hỏi tự soạn.
 * Dùng kỹ năng có sẵn. Tự vẽ theo từng đề nên không dùng câu sinh, PhET hay học liệu ngoài. */
(function(root){
  'use strict';
  var KL=root.KL, S=KL.svg, prefix='m10vk-';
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
  function video(lang,vi,en){
    return {kind: 'search',lang:lang,source:'YouTube',title:q(vi,en),url:search(lang==='vi'?vi:en)};
  }
  var art=KL.widgets['m10-vector-scalar/lab'].model.art;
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
  function pair(a,b,x,y,vi,en){return fig(art.pair(a,b,x,y),vi,en);}
  var start=pair(4,null,'a','?', 'Mũi tên gốc chỉ sang phải.','The original arrow points right.');
  var twice=pair(3,6,'a','2a','Hai mũi tên sang phải, mũi dưới dài gấp đôi.','Both arrows point right. The lower one is twice as long.');
  var neg=pair(3,-6,'a','−2a','Mũi dưới dài gấp đôi và chỉ sang trái.','The lower arrow is twice as long and points left.');
  var zero=pair(4,0,'a','0a','Dưới mũi tên chỉ còn một điểm.','Only a dot remains below the arrow.');
  var half=pair(-8,-4,'b','a = b/2','Hai mũi tên sang trái, mũi dưới dài bằng nửa mũi trên.','Both arrows point left. The lower one is half as long.');
  var mid=fig(art.triangle(false),'M nằm giữa B và C, MB = MC. Hai vectơ AB và AC chung gốc.','M bisects BC. Vectors AB and AC start at A.');
  var gravity=fig(art.triangle(true),'G chia trung tuyến AM thành hai đoạn AG và GM theo tỉ số 2 trên 1.','G divides median AM in the ratio two to one.');
  var basis=fig(art.basis(),'Từ O đến P đi bốn bước u sang phải rồi hai bước v lên trên.','From O to P take four steps u right and two steps v up.');
  KL.registerLesson({
    id:'m10-vector-scalar',version:1,minutes:32,
    summary:q('Khi phóng to bản vẽ, con giữ hướng mũi tên bằng cách nào?','How can you enlarge a drawing while keeping the direction of an arrow?'),
    terms:[q('hệ số','scalar'),q('cùng phương','parallel'),q('trung điểm','midpoint'),q('trọng tâm','centroid'),q('trung tuyến','median')],
    videos:[
      {kind:'video',lang:'vi',source:'Thầy Nguyễn Phan Tiến',verified:'2026-12-27',title:q('Tích của vectơ với một số','Multiplying a vector by a number (Vietnamese)'),url:'https://www.youtube.com/watch?v=kbTFOhLc5w0'},
      {kind:'video',lang:'en',source:'Khan Academy',verified:'2026-12-27',title:q('Nhân vectơ với một số (tiếng Anh)','Multiplying a vector by a scalar'),url:'https://www.youtube.com/watch?v=ZN7YaSbY3-w'}
    ],
    steps:{
      hook:{
        scenario:q('Lớp con vẽ sơ đồ hội chợ Tết. Giả sử con phóng to mọi độ dài gấp đôi, giữ nguyên hướng bản vẽ.','Your class is drawing a fair map. Suppose you double every length without turning the map.'),
        figure:start,prompt:q('Hệ số nào biến mũi tên chỉ lối vào thành mũi tên mới?','Which multiplier gives the new entrance arrow?'),
        options:[q('−2','−2'),q('2','2'),q('1/2','1/2')].map(option),answer:1,
        reveal:q('Nhân với 2 thì mũi tên dài gấp đôi và vẫn chỉ vào hội chợ. Nhân với −2 lại khiến khách đi ngược đường.','Multiplying by 2 doubles the length and still points into the fair. Using −2 sends visitors the other way.')
      },
      explore:{widget:'m10-vector-scalar/lab',intro:q('Con đoán trước rồi so hai hàng. Mỗi câu chỉ tính lần đoán đầu.','Predict first, then compare the rows. Only your first guess counts.'),
        tasks:[task(1,'Đổi bước đi','Scale a move'),task(2,'Tìm hệ số','Find the multiplier')]},
      why:{blocks:[
        chain('Dấu của k cho biết gì?','What does the sign of k tell you?',[
          item(twice,'Nối hai bản sao của vectơ a, con được a + a = 2a.','Put two copies of vector a head to tail to get a + a = 2a.'),
          item(neg,'Đảo chiều cả quãng vừa đi, con được −2a. Độ dài vẫn là 2|a|.','Reverse the whole move to get −2a. Its length is still 2|a|.'),
          item(zero,'Nhân với 0 thì không đi bước nào. Với mọi số thực k, |ka| = |k|·|a|.','Multiplying by 0 means no move. For every real number k, |ka| = |k|·|a|.'),
          item(half,'Với b khác vectơ-không, a cùng phương với b khi và chỉ khi có số k sao cho a = kb.','For nonzero b, a is parallel to b if and only if a = kb for some number k.')
        ]),
        {type:'text',text:q('Với hai vectơ khác vectơ-không cùng phương, lấy tỉ số độ dài rồi chọn dấu cho k. Cùng hướng thì k dương, ngược hướng thì k âm. Vectơ-không cùng phương với mọi vectơ.','For parallel nonzero vectors, divide their lengths and choose the sign of k. Use a positive sign for the same direction and a negative sign for opposite directions. The zero vector is parallel to every vector.')},
        myth('Dấu âm đổi hướng, không làm độ dài âm. Nhân vectơ-không với số nào cũng được vectơ-không.','A minus sign reverses direction. Length cannot be negative. Any multiple of the zero vector is zero.'),
        check(mc('c1','predict',q('Vectơ u chỉ sang trái, dài 11 ô. Vectơ −3u thế nào?','Vector u points left and spans 11 squares. What about −3u?'),null,[
          [q('33 ô sang trái','33 squares left'),'Con đã xét dấu của hệ số chưa?','Have you checked the sign?'],
          [q('14 ô sang phải','14 squares right'),'Con đang cộng hay nhân độ dài?','Are you adding or multiplying lengths?'],
          [q('33 ô sang phải','33 squares right'),'Đổi hướng rồi lấy ba lần độ dài.','Reverse direction and triple the length.']
        ],2,q('Hệ số âm đảo chiều, còn |−3| · 11 = 33.','The negative sign reverses direction, and |−3| · 11 = 33.'))),
        chain('Ghép các bước đi ra sao?','How can we combine moves?',[
          item(basis,'Hai vectơ u, v không cùng phương cho hai hướng độc lập. Ở đây OP = 4u + 2v.','Nonparallel vectors u and v give independent directions. Here OP = 4u + 2v.'),
          item(mid,'Đi qua trung điểm M, ta có AB + AC = 2AM + MB + MC = 2AM.','Going via midpoint M gives AB + AC = 2AM + MB + MC = 2AM.'),
          item(gravity,'Trọng tâm G nằm trên trung tuyến AM. Vì AG = (2/3)AM nên 3AG = AB + AC.','Centroid G lies on median AM. Since AG = (2/3)AM, we get 3AG = AB + AC.')
        ]),
        {type:'text',text:q('Qua O, kẻ hai đường theo u và v. Chiếu song song theo hai hướng ấy, con tách được duy nhất mỗi vectơ thành xu + yv. Nhân cả tổng với k thì mỗi bước cũng nhân với k.','Draw lines through O along u and v. Parallel projections split each vector uniquely into xu + yv. Scaling the sum by k scales each move by k.')},
        {type:'text',text:q('Với mọi điểm O, thay AB bằng OB − OA và AC bằng OC − OA. Con được 2OM = OB + OC và 3OG = OA + OB + OC.','For any point O, replace AB by OB − OA and AC by OC − OA. Then 2OM = OB + OC and 3OG = OA + OB + OC.')},
        myth('Trọng tâm không chia đôi trung tuyến. Đo từ đỉnh thì đoạn đến trọng tâm dài gấp đôi đoạn còn lại.','The centroid does not halve the median. The part next to the vertex is twice as long as the other part.'),
        check(mc('c2','connect',q('Với M là trung điểm BC, vectơ nào bằng MA + AM + MB + MC?','M is the midpoint of BC. Which vector equals MA + AM + MB + MC?'),mid,[
          ['MM','Hai cặp vectơ đối nhau cùng triệt tiêu.','Both pairs of opposite vectors cancel.'],
          ['BC','Muốn nối đuôi từ B qua M, con cần vectơ nào trước?','Which vector starts the trip from B via M?'],
          ['AM','Con đã ghép MA với vectơ đối của nó chưa?','Have you paired MA with its opposite?']
        ],0,q('MA + AM và MB + MC đều là vectơ-không.','MA + AM and MB + MC are both zero vectors.')))
      ]},
      summary:{
        figure:map([[art.pair(3,-6,'a','−2a'),'k < 0 ⇒ đảo hướng (a ≠ 0)','k < 0 reverses nonzero a'],[art.triangle(false),'M ∈ BC, MB = MC','M ∈ BC, MB = MC'],[art.triangle(true),'3AG = 2AM','3AG = 2AM']],'Hệ số âm đảo hướng. M là trung điểm BC, G là trọng tâm trên AM.','Negative scaling reverses direction. M bisects BC and G is the centroid on AM.'),
        keyPoints:[item(neg,'Độ dài nhân với |k|.','Length scales by |k|.'),item(half,'Hệ số dương giữ hướng của vectơ khác không.','Positive scaling preserves the direction of a nonzero vector.'),item(mid,'Hai vectơ từ trung điểm đến hai đầu đối nhau.','Vectors from the midpoint to the ends cancel.'),item(gravity,'Từ đỉnh đến trọng tâm đi hai phần ba trung tuyến.','The centroid lies two thirds along the median from the vertex.')],
        links:[{lesson:'m10-vector-sum',note:q('Nối đuôi các bản sao giúp con hiểu phép nhân với số nguyên dương.','Joining copies head to tail explains positive integer multiples.')}]
      },
      practice:{questions:[
        mc('p1','find-error',q('An viết |−8v| = −8 · |v| với v khác vectơ-không. Con sửa vế phải thế nào?','An writes |−8v| = −8 · |v| for nonzero v. How should the right side change?'),null,[
          ['|v|/8','Đảo chiều có làm hệ số thành nghịch đảo không?','Does reversing direction invert the multiplier?'],
          ['8|v|','Lấy giá trị tuyệt đối của cả hệ số.','Take the absolute value of the multiplier too.'],
          ['|v| − 8','Hệ số cho biết số lần hay hiệu độ dài?','Does the factor give a ratio or a difference?']
        ],1,q('Độ dài luôn không âm nên phải dùng |−8|.','Lengths are nonnegative, so use |−8|.')),
        mc('p2','what-if',q('Nếu u = −5v và v = −13w với w khác vectơ-không thì u bằng gì?','If u = −5v and v = −13w for nonzero w, what is u?'),null,[
          ['−65w','Con đã đảo chiều mấy lần?','How many reversals are there?'],
          ['−18w','Hai hệ số tác động liên tiếp hay được cộng lại?','Do the factors act in succession or add up?'],
          ['65w','Đảo chiều hai lần thì trở về hướng ban đầu.','Two reversals restore the original direction.']
        ],2,q('Nhân liên tiếp thì nhân các hệ số, (−5)(−13) = 65.','Successive scalings multiply the factors, so (−5)(−13) = 65.')),
        mc('p3','explain',q('Vectơ x khác vectơ-không, y là vectơ-không. Đẳng thức nào luôn có nghiệm thực k?','Vector x is nonzero and y is zero. Which equation always has a real solution k?'),null,[
          ['y = kx','Chọn hệ số triệt tiêu x.','A zero multiplier cancels x.'],
          ['x = ky','Thử nhân y với một số bất kì.','Try any multiple of y.'],
          ['x = y + ky','Hai số hạng bên phải có tạo ra độ dài mới không?','Can the terms on the right produce a nonzero length?']
        ],0,q('Lấy k = 0 thì kx là vectơ-không. Không thể làm ngược lại với x khác không.','At k = 0, kx is zero. No multiple of y can give nonzero x.')),
        numeric(q('Tam giác ABC có trung tuyến AM dài 39 cm. Trọng tâm G cách A bao nhiêu xăng-ti-mét?','Median AM of triangle ABC is 39 cm long. How many centimetres is centroid G from A?'),26,'cm',13,q('Con đo từ đỉnh hay từ trung điểm?','Are you measuring from the vertex or midpoint?'),q('Chia trung tuyến thành ba phần bằng nhau rồi xét AG.','Split the median into three equal parts and locate AG.'),q('AG = 2 · 39/3 = 26 cm.','AG = 2 · 39/3 = 26 cm.')),
        order(q('Muốn dựng vectơ OI với I là trung điểm PQ bằng cách chia đôi tổng, con làm theo thứ tự nào?','To construct OI for midpoint I of PQ by halving a sum, what order should you follow?'),[
          q('Vẽ OP và OQ từ O.','Draw OP and OQ from O.'),q('Dựng tổng của hai vectơ vừa vẽ.','Construct the sum of the two vectors you drew.'),q('Lấy nửa vectơ tổng từ O.','Draw half the resulting vector from O.')
        ],q('Mỗi bước cần dùng kết quả nào trước đó?','Which earlier result does each step need?'),q('Vì IP và IQ đối nhau nên OP + OQ = 2OI.','Since IP and IQ are opposites, OP + OQ = 2OI.')),
        mc('p6','connect',q('Trong hình, nếu đi từ P về O thì vectơ PO bằng gì theo u, v?','In the diagram, which combination of u and v takes you from P back to O?'),basis,[
          ['−4u + 2v','Chặng dọc đã đổi hướng chưa?','Did you reverse the vertical move?'],
          ['−4u − 2v','Đi ngược đường thì đảo cả hai bước.','Going back reverses both moves.'],
          ['4u − 2v','Con đi sang trái hay phải để về O?','Do you go left or right to return to O?']
        ],1,q('PO = −OP nên cả hai hệ số đều đổi dấu.','PO = −OP, so both coefficients change sign.'))
      ]},
      apply:{intro:q('Con thử kiểm tra bản đồ và chọn chỗ đặt biển cho hội chợ.','Check the map and place signs for the fair.'),
        questions:[
          mc('a1','real-world',q('Giả sử mũi tên trên bản đồ dài 18 cm. Bản in thu nhỏ còn 6 cm, hướng giữ nguyên. Con chọn hệ số nào?','Suppose a map arrow shrinks from 18 cm to 6 cm in print without turning. Which multiplier fits?'),start,[
            ['k = 3','Con lấy độ dài nào chia cho độ dài nào?','Which length did you divide by which?'],
            ['k = −1/3','Thu nhỏ có làm khách đi ngược đường không?','Does shrinking the map reverse the route?'],
            ['k = 1/3','Độ dài mới bằng một phần ba độ dài cũ.','The new length is one third of the old length.']
          ],2,q('Giữ hướng nên k dương, k = 6/18 = 1/3.','The direction stays the same, so k = 6/18 = 1/3.')),
          mc('a2','real-world',q('Giả sử u, v không cùng phương. Từ cổng O đến hai quầy X, Y có OX = 10u và OY = 16v. Biển H ở trung điểm XY. OH bằng gì?','Suppose u and v are nonparallel. Two stalls X and Y satisfy OX = 10u and OY = 16v from gate O. A sign H bisects XY. What is OH?'),null,[
            ['5u + 8v','Lấy nửa tổng hai vectơ từ cổng.','Halve the sum of the two vectors from the gate.'],
            ['5u − 8v','Nửa hiệu chỉ từ đâu đến đâu?','Where would half the difference lead?'],
            ['10u + 16v','Tổng hai vectơ dài gấp mấy lần OH?','How does the length of the sum compare with OH?']
          ],0,q('2OH = OX + OY, nên chia cả hai hệ số cho 2.','Since 2OH = OX + OY, halve both coefficients.')),
          open(q('Giả sử ba quầy A, B, C tạo thành tam giác. Từ cổng O, OA = u, OB = v, OC = 5u + 8v. Con chỉ đường đến trọng tâm G bằng u và v thế nào?','Suppose stalls A, B and C form a triangle. From gate O, OA = u, OB = v and OC = 5u + 8v. How would you reach centroid G using u and v?'),[
            q('Cộng ba vectơ từ cổng.','Add the three vectors from the gate.'),q('Chia từng hệ số của tổng cho ba.','Divide each coefficient of the sum by three.')
          ],q('3OG = OA + OB + OC = 6u + 9v. Vậy OG = 2u + 3v. Con đi hai bước u rồi ba bước v.','3OG = OA + OB + OC = 6u + 9v. Thus OG = 2u + 3v. Take two steps u and three steps v.'),q('Trọng tâm dùng trung bình của cả ba vectơ.','The centroid uses the average of all three vectors.'))
        ],mission:q('Con vẽ một mũi tên trên giấy ô vuông rồi vẽ bản thu nhỏ còn một nửa.','Draw an arrow on graph paper and a copy half as long.')},
      review:{cards:[
        review(1,q('Hệ số âm đổi gì?','What does a negative multiplier change?'),q('Nó đảo hướng của vectơ khác không. Độ dài nhân với giá trị tuyệt đối của hệ số.','It reverses a nonzero vector. Length scales by the absolute value of the multiplier.')),
        review(2,q('Khi nào a cùng phương với b khác không?','When is a parallel to nonzero b?'),q('Khi và chỉ khi có số thực k để a = kb.','Exactly when a = kb for some real k.')),
        review(3,q('Cộng a với chính nó được gì?','What is a plus itself?'),q('Nối đuôi hai bản sao cho a + a = 2a.','Joining two copies gives a + a = 2a.')),
        review(4,q('Tìm vectơ từ O tới trung điểm M của BC thế nào?','How do you find the vector from O to midpoint M of BC?'),q('OM = (OB + OC)/2.','OM = (OB + OC)/2.')),
        review(5,q('Trọng tâm G chia trung tuyến AM ra sao?','How does centroid G divide median AM?'),q('AG dài gấp đôi GM.','AG is twice as long as GM.'))
      ]}
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

