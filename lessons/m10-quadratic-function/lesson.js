/* Nguồn tham khảo: đề cương HTG Toán 10, tập hai, chương VI (27/12/2026).
 * Khung nội bộ p8-bike-gears v1 và m10-functions v1. Tự soạn hình, dữ kiện và câu hỏi.
 * Dùng kỹ năng đã đăng ký. Tình huống riêng nên không dùng câu sinh, PhET hoặc nguồn ngoài. */
(function(root){
  'use strict';
  var KL=root.KL, id='m10-quadratic-function', prefix='m10qf-', lab=KL.widgets[id+'/lab'].model;
  var {graph,flow,pairs,label,line}=lab.art;
  function bi(s){var a=s.split('|');return {vi:a[0],en:a[1]||a[0]};}
  function fig(inner,alt){return {svg:KL.svg.card(inner,264),alt:bi(alt)};}
  function card(inner,text,alt){return Object.assign(fig(inner,alt),{text:bi(text)});}
  var why={
    c1:'Hằng số 9 không có mặt trong phép tính: nó chỉ nâng cả đồ thị lên.|The constant 9 plays no part here: it only lifts the whole graph.',
    c2:'Nhờ đối xứng, điểm (2; 3) cũng nằm trên đồ thị. Tính một điểm được hai điểm.|By symmetry (2, 3) is on the graph too. Work out one point and you get two.',
    p1:'Khi x rất lớn, x² lớn hơn x rất nhiều nên số hạng chứa x² quyết định đồ thị đi về đâu.|For large x, x² dwarfs x, so the squared term decides where the graph goes.',
    p2:'Hoành độ đỉnh vẫn là −4. Muốn dịch ngang thì phải đổi số trong ngoặc.|The vertex stays at x = −4. To shift sideways, change the number in the bracket.',
    p3:'Điểm cắt trục tung luôn dễ tìm vì chỉ cần cho x = 0, nên người ta hay lấy điểm đối xứng với nó.|The point on the vertical axis is easy to find by putting x = 0, so its mirror point is a handy second one.',
    p6:'Tại x = 3, y = 26 − 4 = 22. Giá trị 26 chỉ đạt được khi x được phép bằng 5.|At x = 3, y = 26 − 4 = 22. The value 26 is reached only if x may equal 5.',
    a1:'Tia nước chạm đất ở 18 m, gấp đôi 9 m. Đỉnh luôn nằm giữa hai chỗ có cùng độ cao.|The jet lands at 18 m, twice 9 m. A peak always sits midway between two points of equal height.',
    a2:'Giá 30 nghìn, bán được 30 vé. Tăng hay giảm giá từ đó đều làm doanh thu giảm.|The price is 30 thousand and 30 tickets sell. Moving the price either way from there cuts revenue.',
    a3:'Muốn lọt, chiều cao xe phải dưới 12 m. Người ta còn chừa thêm khoảng an toàn vì xe không chạy thẳng tuyệt đối.|To fit, the truck must be under 12 m tall. A margin is left too, as no truck drives perfectly straight.'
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
  var title='Toán 10 hàm số bậc hai và đỉnh parabol|Grade 10 quadratic functions and vertices';
  var terms=['hàm số bậc hai|quadratic function','đỉnh|vertex','trục đối xứng|axis of symmetry','bề lõm|concavity'];
  var hook=['Giả sử cổng trường hình parabol rộng 6 m. Hai chân cổng nằm trên cùng mặt đất ngang.|Suppose a parabolic school arch spans 6 m on level ground.',
    fig(line(50,210,350,210)+line(68,195,68,225)+line(332,195,332,225)+label(200,248,'6 m')+label(200,80,'?'),'Hai chân cổng cách nhau 6 m.|The feet of the arch are 6 m apart.'),
    'Điểm cao nhất nằm ở đâu theo chiều ngang?|Where is the highest point horizontally?',
    ['Gần chân trái hơn|Closer to the left foot','Ngay giữa hai chân|Halfway between the feet','Gần chân phải hơn|Closer to the right foot'],1,
    'Hai chân cao bằng nhau nên đối xứng qua đường thẳng đứng đi qua đỉnh. Đỉnh cách mỗi chân 3 m theo chiều ngang.|The feet are level, so they mirror each other across the vertical through the vertex. Each is 3 m horizontally from it.'];
  var chains=[[
    card(graph(1,-2,-2,'y = x² − 2x − 2'),'Hàm số bậc hai y = ax²+bx+c (a ≠ 0) xác định trên ℝ, đồ thị là parabol.|A quadratic y = ax²+bx+c has a ≠ 0, domain ℝ and a parabolic graph.','Parabol mở lên.|Upward parabola.'),
    card(flow(['x² − 2x − 2','x² − 2x + 1 − 3','(x − 1)² − 3']),'Thêm rồi bớt 1 để gom ba hạng tử đầu thành bình phương.|Add and subtract 1 to form a perfect square.','Hoàn thành bình phương.|Completing the square.'),
    card(pairs([[0,-2],[1,-3],[2,-2]]),'Hai số cách đều 1 cho cùng kết quả. Trục đối xứng là x = 1.|Inputs equally far from 1 give equal outputs. The axis is x = 1.','Tung độ bằng nhau ở hai bên đỉnh.|Equal heights on opposite sides.'),
    card(flow(['h = −b/(2a)','k = f(h)','f(x) = a(x − h)² + k']),'Tổng quát, khai triển cho −2ah = b. Vậy đỉnh là I(h; k), trục là x = h.|In general, expansion gives −2ah = b. The vertex is I(h, k) and the axis is x = h.','Tính hoành độ rồi thay vào hàm số.|Find the input, then evaluate the function.')],[
    card(graph(1,2,-1,'y = (x + 1)² − 2'),'Vì bình phương không âm, khi a > 0, parabol mở lên và k là giá trị nhỏ nhất.|A square is nonnegative. For a > 0 the graph opens upward and k is the minimum.','Đáy ở (−1; −2).|Bottom at (−1, −2).'),
    card(graph(-1,2,2,'y = 3 − (x − 1)²'),'Khi a < 0, parabol mở xuống. Hàm tăng đến đỉnh rồi giảm, nên k lớn nhất.|For a < 0 the graph opens downward. It rises to the vertex then falls, so k is greatest.','Đỉnh ở (1; 3).|Peak at (1, 3).'),
    card(pairs([[0,2],[1,3],[2,2]]),'Để vẽ, con đánh dấu đỉnh, lấy thêm các cặp điểm đối xứng rồi vẽ đường cong trơn.|Plot the vertex and pairs of mirror points, then draw a smooth curve.','Ba điểm giúp phác hình.|Three points guide the sketch.')]];
  var myths=['Dấu của a quyết định bề lõm. Thay c chỉ làm đồ thị dịch lên hoặc xuống.|The sign of a controls the opening. Changing c only shifts the graph vertically.',
    'Nếu xét trên một đoạn, con so sánh giá trị ở hai đầu đoạn và ở đỉnh nếu đỉnh thuộc đoạn đó.|On a closed interval compare both endpoint values and the vertex value if its input is included.'];
  var checks=[
    mc('c1','explain','Với y = 2x² − 28x + 9, trục đối xứng là đường nào?|What is the symmetry axis of y = 2x² − 28x + 9?',
      ['x = −7','y = 7','x = 7'],['Con đã đổi dấu b chưa?|Did you negate b?','Trục có thẳng đứng không?|Is the axis vertical?','Lấy 28 chia cho 4 được hoành độ đỉnh bằng 7.|Dividing 28 by 4 gives vertex input 7.']),
    mc('c2','connect','Con muốn phác phần đồ thị từ x = −2 đến trục tung. Điểm nào là đầu bên trái?|Sketch the graph from x = −2 to the vertical axis. Which point is the left endpoint?',
      ['(−2; 3)','(−2; −3)','(−2; 4)'],['Thay −2 vào x² − 1 được 3.|Substituting −2 into x² − 1 gives 3.','Bình phương số âm mang dấu gì?|What sign does the square have?','Con còn phải trừ hằng số nào?|Which constant must you subtract?'],
      fig(graph(1,0,-1,'y = x² − 1'),'Mỗi ô ứng với một đơn vị trên mỗi trục.|Each grid step represents one unit.'))];
  var map=fig(flow(['a ≠ 0','h = −b/(2a)','I(h; f(h))']),'Từ hệ số đến hoành độ rồi đến đỉnh.|From coefficients to the vertex input and then the vertex.');
  var points=[card(flow(['a > 0','f(x) ≥ k','f(h) = k']),'Parabol mở lên có điểm thấp nhất.|An upward parabola has a lowest point.','Giá trị nhỏ nhất là k.|The minimum is k.'),
    card(graph(-1,0,2,'y = 2 − x²'),'Parabol mở xuống có điểm cao nhất.|A downward parabola has a highest point.','Đỉnh nằm trên trục tung.|The vertex lies on the vertical axis.'),
    card(pairs([['h − t','y₁'],['h','k'],['h + t','y₁']]),'Hai điểm đối xứng qua trục x = h có cùng tung độ.|Mirror points across x = h share a height.','Hai đầu vào cách đều h.|Inputs equally far from h.')];
  var link=['m10-functions','Con thay hoành độ đỉnh vào hàm số để tìm tung độ.|Evaluate the function at the vertex input to find its height.'];
  var practice=[
    mc('p1','find-error','Bạn bảo y = −5x² + 13x + 8 mở lên vì 8 dương. Con sửa thế nào?|A friend says y = −5x² + 13x + 8 opens upward because 8 is positive. How would you correct this?',
      ['Mở lên vì 13 dương.|Up because 13 is positive.','Mở xuống vì −5 âm.|Down because −5 is negative.','Mở xuống vì 8 dương.|Down because 8 is positive.'],
      ['Hệ số của x có quyết định bề lõm không?|Does the linear term control the opening?','Hệ số của x² âm nên bề lõm hướng xuống.|The negative quadratic coefficient makes it open downward.','Thử dịch đồ thị theo chiều dọc.|Try shifting the graph vertically.'],fig(flow(['−5x² + 13x + 8','a = ?','∪  /  ∩']),'Chọn bề lõm từ hệ số.|Choose the opening from the coefficient.')),
    mc('p2','what-if','Nếu thay 15 bằng 21 trong y = 3(x + 4)² + 15 thì đỉnh dịch thế nào?|Replace 15 by 21 in y = 3(x + 4)² + 15. How does the vertex move?',
      ['Sang phải 6 đơn vị|Right by 6 units','Hạ 6 đơn vị|Down by 6 units','Lên 6 đơn vị|Up by 6 units'],['Phần trong ngoặc có đổi không?|Did the bracket change?','So sánh hằng số mới với số cũ.|Compare the new constant with the old one.','Mọi tung độ đều tăng thêm 21 − 15 = 6.|Every height rises by 21 − 15 = 6.']),
    mc('p3','connect','Parabol y = ax² + bx + 17 có đỉnh (−3; 8). Điểm nào đối xứng với (0; 17) qua trục của nó?|The vertex of y = ax² + bx + 17 is (−3, 8). Which point mirrors (0, 17) across its axis?',
      ['(−6; 17)','(6; 17)','(−3; 17)'],['Trung điểm có hoành độ −3 và hai tung độ bằng nhau.|The midpoint has input −3 and both heights match.','Trục nằm bên nào của 0?|Which side of zero is the axis on?','Điểm đối xứng có nằm ngay trên trục không?|Is the mirror point on the axis itself?'],fig(pairs([[0,17],['−3',8],['? ',17]]),'Tìm hoành độ còn thiếu.|Find the missing input.')),
    numeric('Giá trị nhỏ nhất của y = x² − 12x + 79 là bao nhiêu?|What is the minimum of y = x² − 12x + 79?',43,'Con tìm hoành độ đỉnh rồi thay vào hàm.|Find the vertex input, then substitute.','Viết y = (x − 6)² + 43. Bình phương nhỏ nhất bằng 0.|Write y = (x − 6)² + 43. The least square is zero.'),
    order('Con xếp các bước vẽ y = −x² + 8x − 11 theo cách dùng đỉnh trước nhé.|Order the steps to sketch y = −x² + 8x − 11 using the vertex first.',
      ['Tính h = −8/(−2).|Compute h = −8/(−2).','Thay h để được I(4; 5).|Substitute h to get I(4, 5).','Lấy hai điểm cách đỉnh 1 đơn vị theo chiều ngang.|Plot points 1 unit horizontally either side of the vertex.','Nối bằng đường cong mở xuống.|Draw a smooth downward curve.'],'Bước nào cần biết h trước?|Which step needs h first?','Hai điểm thêm là (3; 4) và (5; 4), đối xứng qua x = 4.|The other points (3, 4) and (5, 4) mirror each other across x = 4.'),
    mc('p6','explain','Trên đoạn [0; 3], hàm y = 26 − (x − 5)² đạt giá trị lớn nhất tại đâu?|Where does y = 26 − (x − 5)² attain its maximum on [0, 3]?',
      ['Tại x = 0|At x = 0','Tại x = 3|At x = 3','Tại x = 5|At x = 5'],['So sánh khoảng cách tới trục.|Compare distances to the axis.','Trong đoạn này, 3 gần 5 nhất nên bình phương nhỏ nhất.|On this interval 3 is closest to 5, minimizing the square.','Con kiểm tra giới hạn của x nhé.|Check the allowed inputs.'])];
  var intro='Con phân biệt vị trí với độ cao nhé.|Distinguish position from height.';
  var apply=[
    mc('a1','real-world','Giả sử tia nước cao h = −x² + 18x (m), với x là khoảng ngang tính bằng mét từ vòi. Đỉnh tia nước cách vòi bao xa theo chiều ngang?|Suppose a jet has height h = −x² + 18x in metres at horizontal distance x in metres. How far horizontally is its peak from the nozzle?',
      ['18 m','0 m','9 m'],['Con đang tìm chỗ tia nước chạm đất à?|Are you finding where the jet lands?','Đây có phải vị trí vòi nước không?|Is this the nozzle position?','Trục x = −18/(−2) đi qua đỉnh.|The axis x = −18/(−2) passes through the peak.']),
    mc('a2','real-world','Giả sử giá vé là x nghìn đồng, bán được 60 − x vé với x nguyên từ 0 đến 60. Doanh thu lớn nhất là bao nhiêu nghìn đồng?|Suppose tickets cost x thousand dong and 60 − x tickets sell for integer x from 0 to 60. What is the maximum revenue in thousands of dong?',
      ['900','30','3600'],['Doanh thu x(60 − x) = 900 − (x − 30)² đạt đỉnh khi x = 30.|Revenue x(60 − x) = 900 − (x − 30)² peaks at x = 30.','Đây là giá vé hay doanh thu?|Is that price or revenue?','Khi giá tăng, số vé bán ra có giữ nguyên không?|Does demand stay fixed as price rises?'],fig(flow(['x','60 − x','x(60 − x)']),'Giá nhân số vé bán được.|Price times tickets sold.')),
    open('Giả sử cổng cao h = 16 − (x − 4)² mét, x là khoảng ngang từ chân trái (m). Xe hình hộp rộng 4 m, cao 13 m, đi chính giữa có lọt không?|Suppose an arch has height h = 16 − (x − 4)² metres at distance x metres from the left foot. Can a centred rectangular truck 4 m wide and 13 m tall fit?',
      ['Tìm vị trí hai mép xe.|Locate both edges.','So sánh độ cao ở mép với chiều cao xe.|Compare edge clearance with truck height.'],'Hai mép ở x = 2 và x = 6. Cổng chỉ cao 12 m ở đó, thấp hơn 13 m nên xe không lọt.|The edges are at x = 2 and x = 6. Clearance there is only 12 m, less than 13 m, so the truck cannot fit.')];
  var mission='Con vẽ mặt cắt cổng và xe trên giấy ô li.|Sketch the arch and truck on graph paper.';
  var review=[
    ['Khi nào hàm là bậc hai?|When is a polynomial quadratic?','Dạng ax² + bx + c với a ≠ 0.|It has form ax² + bx + c with a ≠ 0.'],
    ['Tính hoành độ đỉnh thế nào?|How do you find the vertex input?','Lấy −b chia cho 2a.|Divide −b by 2a.'],
    ['Trục đối xứng đi qua đâu?|Where is the symmetry axis?','Đường thẳng đứng qua đỉnh.|It is the vertical line through the vertex.'],
    ['Khi nào có giá trị lớn nhất trên ℝ?|When is there a maximum on ℝ?','Khi a âm, giá trị lớn nhất là tung độ đỉnh.|For negative a it is the vertex height.'],
    ['Đỉnh nằm ngoài đoạn thì sao?|What if the vertex lies outside the interval?','So sánh giá trị tại hai đầu đoạn.|Compare the endpoint values.']];
  KL.registerLesson({id:id,version:1,minutes:35,summary:bi(hook[0]),terms:terms.map(bi),
    videos:[
      {kind:'video',lang:'vi',source:'VietJack THPT Official',verified:'2026-12-27',title:bi('Toán 10, Bài 16: Hàm số bậc hai|Grade 10 maths: quadratic functions (Vietnamese)'),url:'https://www.youtube.com/watch?v=KXxD5rfzWSU'},
      {kind:'video',lang:'en',source:'GoTutor Math',verified:'2026-12-27',title:bi('Tìm đỉnh và trục đối xứng (tiếng Anh)|How to Find the Vertex and the Axis of Symmetry'),url:'https://www.youtube.com/watch?v=S2lgVXaGF7A'}],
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

