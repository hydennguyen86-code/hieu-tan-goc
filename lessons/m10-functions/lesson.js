/* Nguồn tham khảo: đề cương HTG Toán 10, tập hai, chương VI (27/12/2026).
 * Khung nội bộ p8-bike-gears v1 và bài 13 v1. Tự soạn hình, dữ kiện và câu hỏi.
 * Dùng kỹ năng đã đăng ký. Tình huống riêng nên không dùng câu sinh, PhET hoặc nguồn ngoài. */
(function(root){
  'use strict';
  var KL=root.KL, id='m10-functions', prefix='m10fn-', lab=KL.widgets[id+'/lab'].model;
  var {graph,flow,pairs,label,dot,line}=lab.art;
  function bi(s){var a=s.split('|');return {vi:a[0],en:a[1]||a[0]};}
  function fig(inner,alt){return {svg:KL.svg.card(inner,264),alt:bi(alt)};}
  function card(inner,text,alt){return Object.assign(fig(inner,alt),{text:bi(text)});}
  var why={
    c1:'Tập hợp chỉ ghi mỗi số một lần, nên tập giá trị có thể ít phần tử hơn tập xác định.|A set lists each number once, so a range can be smaller than its domain.',
    c2:'Đi tiếp một ô nữa thì y chỉ tăng 1. Đường cong dốc thoải dần khi tới gần đỉnh.|One more step raises y by only 1. The curve flattens as it nears the top.',
    p1:'Muốn bác bỏ một câu “tất cả đều…”, chỉ cần đúng một trường hợp sai.|To disprove an “all of them…” claim, a single failing case is enough.',
    p2:'Đồ thị của g là đường thẳng dốc xuống. Với y = ax + b, dấu của a quyết định chiều biến thiên.|The graph of g slopes down. For y = ax + b, the sign of a decides the direction.',
    p3:'Chẳng hạn (−5)² = 25 rồi (−3)² = 9: x tăng mà bình phương giảm.|For instance (−5)² = 25, then (−3)² = 9: x grows while the square falls.',
    p6:'Tập xác định gồm mọi x ≤ 23, trừ 10. Mỗi điều kiện chỉ loại đi một phần.|The domain is every x ≤ 23 except 10. Each condition removes only its own part.',
    a1:'Thêm loại ghế vào đầu vào thì mỗi cặp (tuyến, ghế) lại cho đúng một giá.|Add the seat type to the input and each pair (route, seat) gives exactly one price.',
    a2:'Đi 5 km thì trả 28 + 33 = 61 nghìn đồng. Con thử với một chuyến của nhà mình.|A 5 km ride costs 28 + 33 = 61 thousand dong. Try it with a real trip.',
    a3:'Các điểm của hàm này rời nhau vì số giờ là số nguyên, nên không nối chúng thành đường liền.|The points of this function stay separate because hours are whole, so do not join them with a line.'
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
  var title='Toán 10 hàm số và đồ thị|Grade 10 functions and graphs';
  var terms=['hàm số|function','tập xác định|domain','tập giá trị|range','đồng biến|increasing','nghịch biến|decreasing'];
  var hook=['Giả sử ở Huế, nhiệt kế chỉ 25 °C lúc 6 giờ và 18 giờ, 31 °C lúc 12 giờ.|Suppose a thermometer in Hue reads 25 °C at 06:00 and 18:00 and 31 °C at noon.',
    fig(pairs([['6 h','25 °C'],['12 h','31 °C'],['18 h','25 °C']]),'Ba giờ đo và ba số đo tương ứng.|Three times and their temperature readings.'),
    'Nhiệt độ có là hàm số của giờ đo trên ba thời điểm này không?|Is temperature a function of time on these three readings?',
    ['Không, vì nhiệt độ lặp lại.|No, a reading repeats.','Có, mỗi giờ đo cho một số đo.|Yes, each time gives one reading.'],1,
    'Hai lần đo có thể cùng nhiệt độ. Điều cần kiểm tra là mỗi giờ đo có đúng một kết quả.|Two times can share a temperature. Each time must give exactly one reading.'];
  var chains=[[
    card(pairs([[1,4],[2,5],[3,4]]),'Con dò từng dòng. Cả 1 và 3 đều cho 4.|Read each row. Both 1 and 3 give 4.','Ba cặp (1,4), (2,5), (3,4).|Three pairs (1,4), (2,5), (3,4).'),
    card(flow(['D = {1; 2; 3}','x ↦ f(x)','{4; 5}']),'Mỗi x thuộc tập xác định D cho đúng một y = f(x). Các y nhận được lập thành tập giá trị.|Each x in the domain D gives exactly one y = f(x). All outputs form the range.','Từ ba đầu vào chỉ có hai giá trị khác nhau.|Three inputs give just two distinct outputs.'),
    card(pairs([[1,4],[1,5],[3,4]]),'Đổi dòng giữa thì 1 cho cả 4 và 5. Bảng mới không cho một hàm số.|Change the middle row and 1 gives both 4 and 5. This table fails the function test.','Hai dòng cùng bắt đầu bằng 1.|Two rows start with 1.')],[
    card(graph(0,1,1,'y = x + 1'),'Chấm mọi điểm (x, f(x)) ta được đồ thị. Mỗi đường thẳng đứng qua x thuộc D cắt đúng một điểm.|All points (x, f(x)) form the graph. Each vertical line at an input meets it once.','Đường thẳng qua (0,1) và (1,2).|A line through (0,1) and (1,2).'),
    card(graph(1,0,0,'y = x²'),'Trên một khoảng, nếu mọi x₁ < x₂ đều cho f(x₁) < f(x₂), hàm số đồng biến.|On an interval, if every x₁ < x₂ gives f(x₁) < f(x₂), the function increases.','Nhánh phải đi lên từ gốc.|The right branch rises from the origin.'),
    card(graph(-1,0,0,'y = −x²'),'Nếu luôn có f(x₁) > f(x₂) khi x₁ < x₂, hàm số nghịch biến. Chẳng hạn −x² trên (0; +∞).|If f(x₁) > f(x₂) whenever x₁ < x₂, the function decreases. Try −x² for positive inputs.','Nhánh phải đi xuống.|The right branch falls.'),
    card(flow(['√(x + 1) / (x − 2)','x ≥ −1,   x ≠ 2','[−1; 2) ∪ (2; +∞)']),'Khi tìm D từ công thức, giữ các x thỏa đồng thời mọi điều kiện để tính được y.|For a formula, keep inputs satisfying all conditions at once.','Biểu thức dưới căn không âm và mẫu khác 0.|The radicand is nonnegative and the denominator is nonzero.')]];
  var myths=['Đừng dò ngược từ y về x. Nhiều đầu vào có thể cho cùng kết quả.|Do not work backwards from y. Different inputs may share an output.',
    'Con đọc từ trái sang phải. Đồ thị nằm dưới trục hoành vẫn có thể đi lên.|Read left to right. A graph below the horizontal axis can still rise.'];
  var checks=[
    mc('c1','explain','Bảng gồm (11; 6), (13; 6), (15; 8). Tập giá trị là tập nào?|A table lists (11, 6), (13, 6), (15, 8). What is its range?',
      ['{11; 13; 15}','{6; 15}','{6; 8}'],['Con đang đọc cột đầu.|You read the first column.','Con có lấy lẫn một đầu vào không?|Did you mix in an input?','Cột sau có 6 lặp lại và 8.|The second column contains a repeated 6 and an 8.']),
    mc('c2','connect','Trên đồ thị dưới đây, khi x chạy từ −2 sang phải đúng một ô thì y thay đổi thế nào?|On this graph, how does y change as x moves one grid step right from −2?',
      ['Tăng 3 đơn vị|Rises by 3 units','Giảm 3 đơn vị|Falls by 3 units','Tăng 1 đơn vị|Rises by 1 unit'],
      ['Tung độ đi từ −3 lên 0.|The height goes from −3 to 0.','Con có đọc từ phải sang trái không?|Did you read right to left?','Con vừa tính độ thay đổi của x.|You measured the change in x.'],
      fig(graph(-1,0,1,'y = 1 − x²'),'Lưới có mỗi ô ứng với một đơn vị trên từng trục.|Each grid step is one unit on its axis.'))];
  var map=fig(flow(['x ∈ D','y = f(x)','M(x; y)']),'Mỗi đầu vào hợp lệ cho một giá trị, từ đó xác định một điểm trên đồ thị.|Each valid input gives one output and hence a graph point.');
  var points=[card(pairs([[4,7],[5,7],[6,9]]),'Mỗi x chỉ cho một y.|Each input gives one output.','Hai dòng cùng kết quả 7.|Two rows share output 7.'),
    card(flow(['√x','x ≥ 0','D = [0; +∞)']),'Tập xác định gồm mọi đầu vào hợp lệ.|The domain contains all valid inputs.','Căn bậc hai nhận đầu vào không âm.|Square roots accept nonnegative inputs.'),
    card(graph(0,-1,0,'y = −x'),'Khi x tăng, y giảm thì hàm số nghịch biến.|A decreasing function falls as x increases.','Đường thẳng dốc xuống về bên phải.|The line slopes down to the right.')];
  var link=['m9-parabola','Con dùng đồ thị y = ax² để so sánh các tung độ.|Use the graph of y = ax² to compare heights.'];
  var practice=[
    mc('p1','find-error','Bạn bảo cả ba bảng đều cho hàm số. Bảng nào bác bỏ lời bạn?|A friend says all three tables define functions. Which table disproves this?',
      ['(16; 2), (17; 2)','(16; 2), (16; 3)','(16; 3), (17; 2)'],
      ['Con kiểm tra cột đầu, đừng chỉ nhìn số 2.|Check the inputs, not just the repeated 2.','Cùng đầu vào 16 mà có hai kết quả.|Input 16 has two outputs.','Đầu ra giảm có vi phạm tính duy nhất không?|Does a falling output violate uniqueness?'],fig(pairs([['x','y'],[16,'?'],[17,'?']]),'Dò kết quả theo đầu vào.|Trace each output by input.')),
    mc('p2','what-if','Nếu thay f(x) = 19x bằng g(x) = 19 − x trên ℝ thì g biến thiên thế nào?|If f(x) = 19x is replaced by g(x) = 19 − x on the real line, how does g vary?',
      ['Luôn đồng biến|Always increasing','Luôn không đổi|Constant throughout','Luôn nghịch biến|Always decreasing'],
      ['Xem dấu trước x, không chỉ số 19.|Look at the sign of x, not just 19.','Thử hai đầu vào cách nhau một đơn vị.|Try inputs one unit apart.','Tăng x một đơn vị làm hiệu giảm một đơn vị.|Adding one to x reduces the difference by one.']),
    mc('p3','explain','Với f(x) = x² trên [−27; 4], khoảng nào nằm trọn trong miền nghịch biến?|For f(x) = x² on [−27, 4], which interval is entirely decreasing?',
      ['(−6; −2)','(−3; 2)','(1; 4)'],['Các số âm càng gần 0 thì bình phương càng nhỏ.|Negative numbers closer to zero have smaller squares.','Khoảng này đi qua điểm đổi chiều.|This interval crosses a turning point.','So sánh bình phương hai số dương.|Compare the squares of two positive numbers.']),
    numeric('Cho f(x) = 5x − 9. Tung độ điểm trên đồ thị có hoành độ 14 là bao nhiêu?|For f(x) = 5x − 9, what is the height at x = 14?',61,'Thay hoành độ vào x rồi nhân trước.|Substitute the input and multiply first.','f(14) = 5 · 14 − 9 = 61.|The height is 5 · 14 − 9 = 61.'),
    order('Con xếp các bước tìm tập xác định của 1/√(x − 12) thế nào?|How do you find the domain of 1/√(x − 12)?',
      ['Gộp điều kiện căn và mẫu.|Combine the root and denominator rules.','Viết x − 12 > 0.|Write x − 12 > 0.','Cộng 12 vào hai vế.|Add 12 to both sides.','Ghi D = (12; +∞).|Record D = (12, +∞).'],'Căn nằm ở mẫu nên có thể bằng 0 không?|Can a square root in the denominator be zero?','Mẫu phải xác định và khác 0 nên biểu thức dưới căn phải dương.|The denominator must exist and be nonzero, so the radicand must be positive.'),
    mc('p6','explain','Với y = √(23 − x)/(x − 10), giá trị nào của x dùng được?|For y = √(23 − x)/(x − 10), which input works?',
      ['x = 10','x = 23','x = 24'],['Con thử tính mẫu số.|Evaluate the denominator.','Căn bằng 0 và mẫu bằng 13 nên phép chia thực hiện được.|The root is zero and the denominator is 13, so division works.','Kiểm tra dấu của 23 − x.|Check the sign of 23 − x.'])];
  var intro='Con đọc quy định tính tiền trước khi chọn công thức nhé.|Read the pricing rules before choosing a formula.';
  var apply=[
    mc('a1','real-world','Giả sử vé xe có hai mức 35 và 45 nghìn đồng tùy loại ghế trên cùng tuyến. Chỉ biết tuyến thì giá có phải hàm số của tuyến không?|Suppose tickets on one route cost 35 or 45 thousand dong depending on seat type. Is price a function of route alone?',
      ['Có, vì cùng tuyến.|Yes, one route.','Có, vì biết hai giá.|Yes, both fares are listed.','Không, còn tùy ghế.|No, seats matter.'],
      ['Một tuyến có mấy giá?|How many fares can one route have?','Biết danh sách có chọn được một giá không?|Does a list select one fare?','Cùng tuyến vẫn có thể mua hai loại ghế khác giá.|One route allows two seat types at different prices.'],fig(pairs([['A','35'],['A','45']]),'Hai giá vé trên tuyến A.|Two fares on route A.')),
    mc('a2','real-world','Giả sử taxi thu 28 nghìn đồng cho 2 km đầu, sau đó 11 nghìn đồng mỗi km. Với x ≥ 2, công thức nào tính số nghìn đồng phải trả?|Suppose a taxi charges 28 thousand dong for the first 2 km and 11 thousand per extra km. For x ≥ 2, which formula gives the fare in thousands?',
      ['28 + 11(x − 2)','28 + 11(x + 2)','28 + 11x'],['Chỉ tính phụ phí cho quãng đường vượt 2 km.|Only the distance beyond 2 km costs extra.','Thử lúc vừa đi hết đoạn đầu.|Try the end of the initial distance.','Con có tính tiền đoạn đầu hai lần không?|Did you charge twice for the initial stretch?'],fig(flow(['2 km','28','+ 11 · ?']),'Phí đoạn đầu và phần trả thêm.|Initial charge and extra payment.')),
    open('Giả sử thuê xe đạp mất 17 nghìn đồng lúc nhận xe và 6 nghìn mỗi giờ tròn. Con lập hàm tiền thuê cho 1 đến 5 giờ nguyên thế nào?|Suppose a bike costs 17 thousand dong upfront plus 6 thousand per whole hour. How would you model the cost for 1 to 5 whole hours?',
      ['Nêu các số giờ được phép.|List the allowed durations.','Tách phí cố định và tiền theo giờ.|Separate the fixed and hourly fees.'],'Với x ∈ {1; 2; 3; 4; 5}, tiền thuê là 17 + 6x (nghìn đồng).|For x in {1, 2, 3, 4, 5}, the cost is 17 + 6x thousand dong.')];
  var mission='Con thử lập bảng tiền thuê xe đạp theo từng giờ.|Make a table of bike costs by hour.';
  var review=[
    ['Kiểm tra bảng thế nào?|How do you test a table?','Mỗi x phải cho đúng một y.|Each input must give exactly one output.'],
    ['Hai x cùng cho một y có sao không?|May two inputs share an output?','Có thể, như hai số đối nhau có cùng bình phương.|Yes, opposite numbers have the same square.'],
    ['Tập giá trị gồm những gì?|What is the range?','Gồm mọi y thực sự nhận được.|It contains all attained outputs.'],
    ['Khi nào điểm (u; v) thuộc đồ thị?|When is (u, v) on the graph?','Khi u thuộc D và v = f(u).|When u belongs to D and v = f(u).'],
    ['Vì sao x² giảm trên khoảng âm?|Why does x² decrease for negative inputs?','Khi x tăng về 0, độ lớn của x giảm.|As x rises towards zero, its magnitude falls.']];
  KL.registerLesson({id:id,version:1,minutes:35,summary:bi(hook[0]),terms:terms.map(bi),
    videos:[
      {kind:'video',lang:'vi',source:'VietJack THPT Official',verified:'2026-12-27',title:bi('Toán 10, Bài 15: Hàm số|Grade 10 maths: functions (Vietnamese)'),url:'https://www.youtube.com/watch?v=n6A8U1kxDcw'},
      {kind:'video',lang:'en',source:'TabletClass Math',verified:'2026-12-27',title:bi('Tập xác định và tập giá trị (tiếng Anh)|Understand Domain and Range'),url:'https://www.youtube.com/watch?v=1c7eILT2ELY'}],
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
