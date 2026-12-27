/* Nguồn tham khảo: đề cương HTG Toán 10, tập hai, chương VI (27/12/2026).
 * Khung nội bộ p8-bike-gears v1 và m10-functions v1. Tự soạn hình, dữ kiện và câu hỏi.
 * Dùng kỹ năng đã đăng ký. Tình huống riêng nên không dùng câu sinh, PhET hoặc nguồn ngoài. */
(function(root){
  'use strict';
  var KL=root.KL, id='m10-quadratic-sign', prefix='m10qs-', lab=KL.widgets[id+'/lab'].model;
  var {graph,flow}=lab.art;
  function bi(s){var a=s.split('|');return {vi:a[0],en:a[1]||a[0]};}
  function fig(inner,alt){return {svg:KL.svg.card(inner,264),alt:bi(alt)};}
  function card(inner,text,alt){return Object.assign(fig(inner,alt),{text:bi(text)});}
  var why={
    c1:'Thử nhanh: −(2)(−2) = 4. Một số thử nằm giữa hai nghiệm cho biết dấu của cả khoảng.|Quick test: −(2)(−2) = 4. One trial number between the roots gives the sign of the whole interval.',
    c2:'Đổi thành < 0 thì không còn nghiệm nào. Một dấu bằng tạo ra khác biệt lớn.|Change it to < 0 and no solution is left. A single equals sign makes a big difference.',
    p1:'Δ âm chỉ nói rằng dấu không đổi. Dấu ấy là gì thì phải nhìn hệ số của x².|A negative Δ only says that the sign never changes. Which sign it is depends on the coefficient of x².',
    p2:'Trước đó mọi điểm khác nằm trên trục, giờ chúng nằm dưới.|Before, every other point was above the axis; now they are all below.',
    p3:'Cắt trục thì đổi dấu, chỉ chạm trục thì không. Đó là cách nhận ra nghiệm kép trên hình.|Crossing the axis changes the sign; touching it does not. That is how a double root shows on a graph.',
    p6:'Nhân hai vế với −1 được x² − 121 < 0. Khi ấy phải đổi chiều bất đẳng thức.|Multiply both sides by −1 to get x² − 121 < 0. The inequality sign has to flip.',
    a1:'Lãi chỉ có khi bán từ 26 đến 54 hộp. Mô hình này cho rằng làm quá nhiều cũng tốn thêm chi phí.|There is profit only from 26 to 54 boxes. This model assumes that making too many adds costs.',
    a2:'Toán cho cả số âm, còn thực tế thì không. Con luôn phải ghép nghiệm với điều kiện của đề.|The algebra allows negatives; the real situation does not. Always combine solutions with the conditions given.',
    a3:'Đỉnh ở giây thứ 6, đúng giữa 4 và 8. Quỹ đạo đối xứng nên hai mốc cách đều đỉnh.|The peak is at second 6, midway between 4 and 8. The path is symmetric, so both times are equally far from it.'
  };
  function mc(key,kind,prompt,choices,feedback,figure){
    var k={c1:2,c2:0,p1:1,p2:2,p3:0,p6:1,a1:2,a2:0}[key];
    var q={id:prefix+key,type:'mcq',kind:kind,prompt:bi(prompt),explain:bi(why[key]),
      options:choices.map((s,i)=>({text:bi(s),feedback:bi(feedback[i]),correct:i===k}))};
    if(figure)q.figure=figure;
    return q;
  }
  function numeric(prompt,answer,hint,why){
    return {id:prefix+'p4',type:'numeric',kind:'compute',prompt:bi(prompt),answer:answer,
      wrongFeedback:bi(hint),explain:bi(why)};
  }
  function order(prompt,items,hint,why){
    return {id:prefix+'p5',type:'order',kind:'explain',prompt:bi(prompt),
      items:items.map(s=>({text:bi(s)})),wrongFeedback:bi(hint),explain:bi(why)};
  }
  function open(prompt,points,model){
    return {id:prefix+'a3',type:'open',kind:'real-world',prompt:bi(prompt),
      points:points.map(bi),model:bi(model),explain:bi(why.a3)};
  }
  var title='Toán 10 dấu tam thức bậc hai và bất phương trình|Grade 10 signs of quadratics and inequalities';
  var terms=['tam thức bậc hai|quadratic trinomial','biệt thức|discriminant','nghiệm kép|double root','bất phương trình|inequality'];
  var hook=['Giả sử xe mô hình chạy thử ở tốc độ v (m/s). Máy báo an toàn khi (v − 2)(v − 6) ≤ 0.|Suppose a model car runs at v m/s. Its test indicator shows safe when (v − 2)(v − 6) ≤ 0.',
    fig(flow(['v = 4','(4 − 2)(4 − 6)','?']),'Thử tốc độ 4 m/s.|Test a speed of 4 m/s.'),
    'Ở 4 m/s, máy báo gì?|What does it show at 4 m/s?',
    ['An toàn|Safe','Ngoài vùng an toàn|Outside the safe range'],0,
    'Một thừa số dương, một thừa số âm. Tích âm nên tốc độ này thỏa điều kiện.|One factor is positive and one negative. The negative product satisfies the condition.'];
  var chains=[[
    card(graph(1,0,-1,'f(x) = x² − 1'),'Với f(x) = ax²+bx+c, a ≠ 0, tung độ cho biết dấu. Trên trục hoành thì f(x) = 0.|For f(x) = ax²+bx+c, a ≠ 0, height gives the sign. On the horizontal axis f(x) = 0.','Đường cong cắt trục tại −1 và 1.|The curve crosses at −1 and 1.'),
    card(graph(1,0,-4,'f(x) = x² − 4'),'Khi Δ = b² − 4ac > 0, có hai nghiệm. Parabol mở lên nằm dưới trục giữa hai nghiệm.|When Δ = b² − 4ac > 0 there are two roots. An upward parabola lies below the axis between them.','Hai nhánh ngoài ở phía trên.|The outer branches lie above.'),
    card(graph(-1,0,4,'f(x) = 4 − x²'),'Đổi dấu cả tam thức thì parabol lật qua trục hoành. Dấu ở mỗi khoảng cũng đổi.|Negating the quadratic reflects the graph across the horizontal axis. Each interval changes sign.','Giữa hai nghiệm, đường cong nằm phía trên.|The middle arc lies above the axis.'),
    card(flow(['x₁ < x < x₂','(x − x₁)(x − x₂) < 0','a · f(x) < 0']),'Vì f(x) = a(x − x₁)(x − x₂), dấu trong trái với a, dấu ngoài cùng với a.|Since f(x) = a(x − x₁)(x − x₂), the inside sign opposes a and the outside sign matches a.','Hai thừa số trái dấu giữa hai nghiệm.|The factors have opposite signs between roots.')],[
    card(graph(1,-2,1,'f(x) = (x − 1)²'),'Δ = 0 thì parabol chỉ chạm trục tại nghiệm kép. Mọi nơi khác, f(x) cùng dấu với a.|For Δ = 0 the graph touches at a double root. Elsewhere f(x) has the sign of a.','Đường cong không đổi phía.|The curve stays on one side.'),
    card(graph(-1,0,-1,'f(x) = −x² − 1'),'Δ < 0 thì parabol không gặp trục hoành. Tam thức luôn cùng dấu với a.|For Δ < 0 there is no crossing or contact. The sign always matches a.','Toàn bộ parabol ở dưới trục.|The whole parabola lies below the axis.'),
    card(flow(['x² − 4 ≤ 0','−2 ≤ x ≤ 2','[−2; 2]']),'Giải bất phương trình là chọn phần thỏa dấu. Có dấu bằng thì lấy cả nghiệm của tam thức.|Choose the regions with the required sign. Include zeros when equality is allowed.','Lấy cả hai đầu đoạn.|Include both endpoints.')]];
  var myths=['Quy tắc “trong trái, ngoài cùng” chỉ dùng khi có hai nghiệm phân biệt. Con so dấu với a.|Use the inside and outside rule only for two distinct roots. Compare signs with a.',
    'Không có nghiệm của phương trình vẫn có thể có vô số nghiệm của bất phương trình.|An equation with no roots can still give an inequality with infinitely many solutions.'];
  var checks=[
    mc('c1','explain','Parabol y = −(x − 11)(x − 15) nằm ở đâu khi x = 13?|Where is y = −(x − 11)(x − 15) at x = 13?',
      ['Dưới trục hoành|Below the x-axis','Nằm trên đường thẳng y = 0|On the line y = 0','Ở phía trên trục hoành|Above the x-axis'],
      ['Con đã tính dấu trừ ngoài ngoặc chưa?|Did you include the outer minus?','Có thừa số nào bằng 0 không?|Does either factor vanish?','Hai thừa số trái dấu, đổi dấu tích thì được số dương.|The factors have opposite signs, so negating the product gives a positive value.']),
    mc('c2','explain','Tập nghiệm của (x − 16)² ≤ 0 là gì?|What solves (x − 16)² ≤ 0?',
      ['S = {16}','S = ℝ','S = (−∞; 16]'],['Bình phương không âm nên chỉ có thể bằng 0 khi x = 16.|A square is nonnegative, so only zero works, at x = 16.','Thử một số lớn hơn 16.|Try a number greater than 16.','Bình phương của số âm có âm không?|Is a negative number squared negative?'])];
  var map=fig(flow(['Δ > 0   ∧   x₁ < x < x₂','(x − x₁)(x − x₂) < 0','a · f(x) < 0']),'Giữa hai nghiệm phân biệt, tam thức trái dấu với a.|Between distinct roots the sign opposes a.');
  var points=[card(graph(1,0,1,'y = x² + 1'),'Δ âm thì tam thức luôn cùng dấu với a.|Negative discriminant means the sign always matches a.','Parabol nằm hẳn phía trên.|The parabola stays above.'),
    card(graph(-1,0,0,'y = −x²'),'Tại nghiệm kép, tam thức bằng 0 và không đổi dấu.|At a double root the value is zero without a sign change.','Tiếp xúc tại gốc.|Contact at the origin.'),
    card(flow(['x < x₁ < x₂  ∨  x₁ < x₂ < x','(x − x₁)(x − x₂) > 0','a · f(x) > 0']),'Ngoài hai nghiệm, dấu giống dấu của a.|Outside both roots the sign matches a.','Hai khoảng ngoài.|Two outer intervals.')];
  var link=['m10-quadratic-function','Con dùng bề lõm và đỉnh để biết parabol nằm phía nào của trục hoành.|Use the opening and vertex to locate the graph relative to the horizontal axis.'];
  var practice=[
    mc('p1','find-error','Bạn bảo x² + 19 luôn âm vì Δ âm. Con chọn nhận xét nào?|A friend says x² + 19 is always negative because Δ is negative. What do you think?',
      ['Âm khi x âm|Negative for negative x','Luôn dương|Always positive','Đổi dấu tại 19|Changes sign at 19'],['Con xét dấu sau khi bình phương nhé.|Check the sign after squaring.','Bình phương không âm, cộng thêm 19 thì dương.|A nonnegative square plus 19 is positive.','Thay thử giá trị này vào tam thức.|Substitute that input.'],fig(flow(['x² + 19','a = 1; b = 0; c = 19','Δ < 0']),'So sánh biệt thức và hệ số đầu.|Compare the discriminant and leading coefficient.')),
    mc('p2','what-if','Nếu đổi y = (x + 23)² thành y = −(x + 23)² thì đồ thị mới gặp trục hoành thế nào?|If y = (x + 23)² becomes y = −(x + 23)², how does the new graph meet the horizontal axis?',
      ['Cắt tại hai điểm|Crosses twice','Không còn điểm chung|No common point','Chạm tại x = −23|Touches at x = −23'],['Đổi dấu có thêm nghiệm không?|Does negating add roots?','Thử cho ngoặc bằng 0.|Try making the bracket zero.','Đổi dấu giữ nghiệm kép và lật đường cong xuống.|Negation preserves the double root and flips the curve down.']),
    mc('p3','connect','Dựa vào đồ thị, khi x đi từ trái qua phải qua điểm có hoành độ 1, dấu của y đổi thế nào?|From the graph, how does the sign change as x passes through 1 from left to right?',
      ['Từ âm sang dương|Negative to positive','Từ dương sang âm|Positive to negative','Hai bên đều dương|Positive on both sides'],['Đường cong đi từ dưới lên trên qua trục hoành.|The curve crosses from below to above.','Con có đọc ngược chiều không?|Did you read backwards?','Phân biệt cắt với tiếp xúc.|Distinguish crossing from touching.'],fig(graph(1,1,-2,'y = x² + x − 2'),'Mỗi ô ứng với một đơn vị.|One unit per grid step.')),
    numeric('Có bao nhiêu số nguyên x thỏa (x − 31)(x − 49) < 0?|How many integers x satisfy (x − 31)(x − 49) < 0?',17,'Con kiểm tra hai đầu có được tính không.|Check whether endpoints count.','Từ 32 đến 48 có 48 − 32 + 1 = 17 số nguyên.|There are 48 − 32 + 1 = 17 integers from 32 to 48.'),
    order('Con giải x² − 14x + 40 ≥ 0 theo thứ tự nào?|How do you solve x² − 14x + 40 ≥ 0?',
      ['Phân tích thành (x − 4)(x − 10).|Factor as (x − 4)(x − 10).','Đọc hai mốc 4 và 10 từ tích.|Read the boundaries 4 and 10 from the product.','Chọn hai khoảng ngoài các mốc.|Select the two outer intervals.','Thêm hai mốc để được (−∞; 4] ∪ [10; +∞).|Include the boundaries to get (−∞, 4] ∪ [10, +∞).'],'Con cần biết mốc trước khi chọn khoảng.|Find the boundaries before choosing intervals.','Tích không âm khi hai thừa số cùng dấu hoặc một thừa số bằng 0.|The product is nonnegative for equal signs or a zero factor.'),
    mc('p6','explain','Bất phương trình −x² + 121 > 0 có tập nghiệm nào?|What is the solution set of −x² + 121 > 0?',
      ['[−11; 11]','(−11; 11)','(11; +∞)'],['Ở hai đầu, bất đẳng thức có còn nghiêm ngặt không?|Is the inequality strict at the endpoints?','Parabol mở xuống, phần dương nằm giữa hai nghiệm và không gồm chúng.|The downward parabola is positive strictly between its roots.','Thử số lớn hơn nghiệm lớn.|Test a value beyond the larger root.'])];
  var intro='Con đọc kĩ dấu trong từng điều kiện.|Check the inequality sign in each condition.';
  var apply=[
    mc('a1','real-world','Giả sử lãi khi bán x hộp là −(x − 25)(x − 55) nghìn đồng. Bán 56 hộp thì điểm trên đồ thị cho biết điều gì?|Suppose profit from x boxes is −(x − 25)(x − 55) thousand dong. What does the graph show at 56 boxes?',
      ['Có lãi|A profit','Vừa hòa vốn|Break-even','Bị lỗ|A loss'],['Con kiểm tra hệ số ngoài tích.|Check the outer coefficient.','Có thừa số nào triệt tiêu không?|Does any factor vanish?','Cả hai ngoặc dương nhưng dấu trừ đưa điểm xuống dưới trục.|Both brackets are positive but the minus puts the point below the axis.'],fig(flow(['x = 56','−(56 − 25)(56 − 55)','?']),'Thay số hộp vào công thức lãi.|Substitute the box count into the profit formula.')),
    mc('a2','real-world','Giả sử xe thử nghiệm đạt yêu cầu khi v ≥ 0 và (v + 3)(v − 24) ≤ 0, với v tính bằng m/s. Dải tốc độ nào đạt yêu cầu?|Suppose a test vehicle passes when v ≥ 0 and (v + 3)(v − 24) ≤ 0, with v in m/s. Which speeds pass?',
      ['0 ≤ v ≤ 24','−3 ≤ v ≤ 24','0 < v < 24'],['Giao đoạn nghiệm với miền tốc độ không âm được [0; 24].|Intersecting with nonnegative speeds gives [0, 24].','Con kiểm tra miền tốc độ cho phép.|Check the speed domain.','Dấu bằng cho phép lấy những mốc nào?|Which boundaries does equality allow?'],fig(flow(['v ≥ 0','(v + 3)(v − 24) ≤ 0','?']),'Hai điều kiện đồng thời.|Two simultaneous conditions.')),
    open('Giả sử bóng cao h = t(12 − t) mét sau t giây, 0 ≤ t ≤ 12. Trong thời gian nào bóng cao ít nhất 32 m? Con giải thích nhé.|Suppose a ball has height h = t(12 − t) metres after t seconds, 0 ≤ t ≤ 12. When is it at least 32 m high? Explain.',
      ['Đưa về bất phương trình với một vế bằng 0.|Move all terms to one side.','Chọn khoảng và xét hai đầu.|Choose the region and check both ends.'],'Ta có t(12 − t) ≥ 32 ⇔ (t − 4)(t − 8) ≤ 0. Bóng đạt yêu cầu từ giây thứ 4 đến giây thứ 8, kể cả hai mốc.|We have t(12 − t) ≥ 32 ⇔ (t − 4)(t − 8) ≤ 0. The ball qualifies from 4 to 8 seconds inclusive.')];
  var mission='Con thử vẽ phần quỹ đạo theo thời gian nằm trên đường h = 32.|Sketch the height graph above the line h = 32.';
  var review=[
    ['Dấu của f(x) đọc ở đâu?|How do you read the sign of f(x)?','Nhìn điểm nằm trên, dưới hay ngay trên trục hoành.|Check whether the point is above, below or on the horizontal axis.'],
    ['Δ âm thì xét gì?|What matters for negative Δ?','Xét dấu của a trên toàn trục số.|Use the sign of a everywhere.'],
    ['Nghiệm kép có đổi dấu không?|Does the sign change at a double root?','Không, đồ thị chỉ chạm trục.|No, the graph only touches the axis.'],
    ['Giữa hai nghiệm phân biệt thì sao?|What happens between distinct roots?','Tam thức trái dấu với a.|The sign is opposite to a.'],
    ['Khi nào nhận nghiệm của tam thức?|When do we include the zeros?','Khi có dấu bằng và nghiệm thuộc miền cho phép.|When equality is allowed and the input is in the domain.']];
  KL.registerLesson({id:id,version:1,minutes:35,summary:bi(hook[0]),terms:terms.map(bi),
    videos:[
      {kind:'video',lang:'vi',source:'VietJack THPT Official',verified:'2026-12-27',title:bi('Toán 10, Bài 17: Dấu của tam thức bậc hai|Grade 10 maths: the sign of a quadratic (Vietnamese)'),url:'https://www.youtube.com/watch?v=CueWMDBcLjw'},
      {kind:'video',lang:'en',source:'1st Class Maths',verified:'2026-12-27',title:bi('Giải bất phương trình bậc hai (tiếng Anh)|Solving Quadratic Inequalities'),url:'https://www.youtube.com/watch?v=BlhUiV10ZCQ'}],
    steps:{
      hook:{scenario:bi(hook[0]),figure:hook[1],prompt:bi(hook[2]),options:hook[3].map(s=>({text:bi(s)})),answer:hook[4],reveal:bi(hook[5])},
      explore:{intro:bi('Con chọn từng câu và đoán trước khi xem hình thay đổi.|Pick a case and predict before the picture changes.'),
        widget:id+'/lab',tasks:lab.GAMES.map((g,i)=>({id:g.task,auto:true,text:{
          vi:g.name.vi+' — Con đoán đúng ngay lần đầu ở 4 câu khác nhau.',
          en:g.name.en+' — Get 4 different cases right on your first try.'}}))},
      why:{blocks:chains.flatMap((items,i)=>[{type:'chain',items:items},
        {type:'callout',kind:'myth',text:bi(myths[i])},{type:'check',question:checks[i]}])},
      summary:{figure:map,keyPoints:points,links:[{lesson:link[0],note:bi(link[1])}]},
      practice:{questions:practice},
      apply:{intro:bi(intro),questions:apply,mission:bi(mission)},
      review:{cards:review.map((r,i)=>({id:prefix+'r'+(i+1),front:bi(r[0]),back:bi(r[1])}))}
    }});
})(typeof window!=='undefined'?window:globalThis);

