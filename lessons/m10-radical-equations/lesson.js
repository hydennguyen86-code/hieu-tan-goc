/* Nguồn tham khảo: đề cương HTG Toán 10, tập hai, chương VI (27/12/2026).
 * Khung nội bộ p8-bike-gears v1 và m10-functions v1. Tự soạn hình, dữ kiện và câu hỏi.
 * Dùng kỹ năng đã đăng ký. Tình huống riêng nên không dùng câu sinh, PhET hoặc nguồn ngoài. */
(function(root){
  'use strict';
  var KL=root.KL, id='m10-radical-equations', prefix='m10re-', lab=KL.widgets[id+'/lab'].model;
  var {flow,pairs,label,dot,line}=lab.art;
  function bi(s){var a=s.split('|');return {vi:a[0],en:a[1]||a[0]};}
  function fig(inner,alt){return {svg:KL.svg.card(inner,264),alt:bi(alt)};}
  function card(inner,text,alt){return Object.assign(fig(inner,alt),{text:bi(text)});}
  var why={
    c1:'Phương trình này vô nghiệm. Kết luận “không có số nào” cũng là một lời giải trọn vẹn.|This equation has no solution. “No number works” is a complete answer too.',
    c2:'Phương trình mới có thể chứa nghiệm lạ, nên con còn một việc: thử lại với x + 5 ≥ 0.|The new equation may hide false solutions, so one job is left: check that x + 5 ≥ 0.',
    p1:'Hai biểu thức bằng nhau mới là một nửa. Nửa còn lại là chúng không được âm.|Equal expressions are only half the story. The other half is that they must not be negative.',
    p2:'Căn số học không bao giờ âm, nên bên bằng với nó cũng không được âm.|A principal root is never negative, so whatever equals it cannot be negative either.',
    p3:'Chỉ cần xét một trong hai biểu thức. Chúng bằng nhau nên bên kia tự động không âm.|Checking one expression is enough. They are equal, so the other is nonnegative too.',
    p6:'√63 chừng 7,9. Đáp số không cần là số nguyên mới đẹp.|√63 is about 7.9. An answer need not be a whole number to be fine.',
    a1:'Vì vậy √(x²) là độ lớn của x, chứ không phải chính x. Nhiều người quên chỗ này khi x âm.|So √(x²) is the size of x, not x itself. Many people forget this when x is negative.',
    a2:'Bộ ba 7, 24, 25 là một bộ số Pythagore, giống bộ 3, 4, 5 con đã quen.|The triple 7, 24, 25 is Pythagorean, like the familiar 3, 4, 5.',
    a3:'21 m đúng bằng nửa 42 m. Mọi điểm cách đều hai bến nằm trên đường trung trực, và phép tính xác nhận điều đó.|21 m is exactly half of 42 m. Points equally far from both piers lie on the perpendicular bisector, and the algebra confirms it.'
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
  
  var title='Toán 10 phương trình quy về phương trình bậc hai chứa căn|Grade 10 solving radical equations by squaring';
  var terms=['căn bậc hai số học|principal square root','bình phương hai vế|squaring both sides','nghiệm ngoại lai|extraneous solution','thử lại|checking a solution'];
  var hook=['Giả sử thuyền cách bờ thẳng 6 m, cách bến trên bờ 10 m. Gọi x là khoảng cách dọc bờ từ bến đến chân đường vuông góc.|Suppose a boat is 6 m offshore and 10 m from a pier. Let x be the distance along the shore from the pier to the perpendicular foot.',
    fig(line(60,206,316,206)+line(316,206,316,14)+line(60,206,316,14,'#0369a1',4)+line(302,206,302,192)+line(302,192,316,192)+label(185,245,'x')+label(358,116,'6 m')+label(135,91,'10 m'),'Bến, chân đường vuông góc và thuyền tạo thành tam giác vuông.|Pier, perpendicular foot and boat form a right triangle.'),
    'Từ x² = 64, con nhận giá trị nào cho khoảng cách?|From x² = 64, which distance do you accept?',
    ['Cả 8 và −8|Both 8 and −8','Chỉ 8 m|Only 8 m','Chỉ −8 m|Only −8 m'],1,
    'Hai số đối nhau có cùng bình phương nhưng khoảng cách không âm. Vì vậy chỉ nhận 8 m.|Opposites have equal squares but distance is nonnegative. Only 8 m works.'];
  var chains=[[
    card(pairs([['−3','9'],['3','9']]),'Bình phương làm mất dấu. Hai bình phương bằng nhau chưa chắc hai số bằng nhau.|Squaring loses the sign. Equal squares need not mean equal numbers.','Hai số đối nhau cùng cho 9.|Opposites both give 9.'),
    card(flow(['√A = B','A = B²   ∧   B ≥ 0','A ≥ 0']),'Với căn số học, √A = B ⇔ A = B² và B ≥ 0.|For the principal root, √A = B iff A = B² and B ≥ 0.','Cần cả đẳng thức và điều kiện dấu.|Both equality and the sign condition are required.'),
    card(flow(['√(x + 2) = x','x² − x − 2 = 0','x ∈ {−1; 2}']),'Bình phương hai vế cho hai giá trị cần thử. Con chưa kết luận vội nhé.|Squaring gives two candidates. Check them before deciding.','Hai nghiệm của phương trình sau khi bình phương.|Two roots of the squared equation.'),
    card(pairs([['−1','1≠−1'],['2','2 = 2']]),'Thử lại, x = −1 cho vế phải âm nên bị loại. Chỉ nhận x = 2.|Checking shows x = −1 makes the right side negative. Only x = 2 works.','So sánh hai vế ban đầu.|Compare the original sides.')],[
    card(flow(['√A = √B','A = B ≥ 0','√A ≥ 0']),'Hai căn số học bằng nhau khi và chỉ khi hai biểu thức dưới căn bằng nhau và không âm.|Two principal roots are equal exactly when their radicands are equal and nonnegative.','Cùng giá trị dưới căn phải không âm.|The common radicand must be nonnegative.'),
    card(flow(['√(x² − 3) = √(x − 1)','x² − x − 2 = 0','x = −1; x = 2']),'Cho hai biểu thức dưới căn bằng nhau rồi giải phương trình bậc hai.|Equate the radicands and solve the quadratic.','Hai giá trị cần kiểm tra.|Two candidates to check.'),
    card(pairs([['−1','−2<0'],['2','1 ≥ 0']]),'Thay vào x − 1, con loại −1 vì cả hai căn đều không xác định trong ℝ.|Substitute into x − 1. Reject −1 because neither root is real.','Kiểm tra dấu của giá trị chung.|Check the common value.')]];
  var myths=['Khi chưa xét dấu, bình phương chỉ cho chiều suy ra ⇒. Muốn kết luận, con thử lại trong đề gốc.|Without sign checks, squaring gives only an implication. Check candidates in the original equation.',
    'Bình phương cả tổng, con nhớ số hạng giữa. Chẳng hạn (x + 3)² = x² + 6x + 9.|Square the whole sum, including the middle term. For example, (x + 3)² = x² + 6x + 9.'];
  var checks=[
    mc('c1','explain','Với √(x² + 48) = x − 4, vì sao phải loại x = −4 dù hai vế có cùng bình phương?|For √(x² + 48) = x − 4, why reject x = −4 although the squares match?',
      ['Biểu thức dưới căn âm|The radicand is negative','Hai bình phương khác nhau|The two squares differ','Vế phải nhỏ hơn 0|The right side is below 0'],
      ['Con tính lại bình phương của −4.|Square −4 again.','So sánh sau khi bình phương cả hai vế.|Compare the two squared values.','Căn bằng 8 còn vế phải bằng −8.|The root is 8 but the right side is −8.']),
    mc('c2','explain','Bình phương √(2x² + 27) = x + 5 rồi chuyển hết sang trái, con được gì?|Square √(2x² + 27) = x + 5 and move everything to the left. What results?',
      ['x² − 10x + 2 = 0','x² + 10x + 2 = 0','x² + 2 = 0'],['Trừ cả x² + 10x + 25 khỏi vế trái.|Subtract all of x² + 10x + 25 from the left.','Con đã đổi dấu số hạng giữa chưa?|Did you change the middle sign?','Khai triển bình phương tổng còn thiếu gì?|What term is missing from the expansion?'])];
  var map=fig(flow(['√A = B','A = B²   ∧   B ≥ 0','√A = √(B²) = B']),'Điều kiện không âm cho phép quay lại phương trình gốc.|Nonnegativity lets us recover the original equation.');
  var points=[card(pairs([['−5','25'],['5','25']]),'Bình phương có thể sinh nghiệm ngoại lai.|Squaring may introduce extraneous solutions.','Cùng bình phương, khác dấu.|Same square, different signs.'),
    card(flow(['√A = √B','A = B ≥ 0','A ≥ 0']),'Hai biểu thức dưới căn phải bằng nhau và không âm.|Radicands must be equal and nonnegative.','Kiểm tra giá trị chung.|Check the common value.'),
    card(flow(['√A = B','A = B²   ∧   B ≥ 0','A = B² ≥ 0']),'Thử từng giá trị vào cả hai vế ban đầu.|Test each candidate on both original sides.','Điều kiện của vế phải và bình phương.|Right-side condition and square.')];
  var link=['m10-quadratic-sign','Con xét dấu tam thức để biết khi nào căn có nghĩa.|Check the quadratic sign to find where a root is defined.'];
  var practice=[
    mc('p1','find-error','Bạn nhận x = 3 cho √(x² − 14) = √(x − 8) vì hai biểu thức dưới căn bằng nhau. Bạn quên gì?|A friend accepts x = 3 for √(x² − 14) = √(x − 8) because the radicands agree. What was overlooked?',
      ['Phải có x âm|The input must be negative','Hai căn không xác định|Both roots are undefined','Hai căn phải khác nhau|The roots must differ'],['Đề có bắt buộc dấu của x không?|Does the problem restrict the sign of x itself?','Giá trị chung là −5 nên không lấy được căn trong ℝ.|The shared value is −5, which has no real square root.','Đọc lại dấu giữa hai căn.|Read the symbol between the roots.'],fig(flow(['x = 3','A = 3² − 14','B = 3 − 8']),'So sánh hai biểu thức ở cùng đầu vào.|Compare both expressions at the same input.')),
    mc('p2','what-if','Nếu đổi √A = x − 29 thành √A = 29 − x, điều kiện nào của vế phải mới cần giữ?|If √A = x − 29 becomes √A = 29 − x, what condition must the new right side satisfy?',
      ['x ≥ 29','x < 29','x ≤ 29'],['Con đang dùng vế phải cũ à?|Are you using the old right side?','Căn có thể bằng 0 không?|Can the root equal zero?','Giải 29 − x ≥ 0 được x ≤ 29.|Solving 29 − x ≥ 0 gives x ≤ 29.']),
    mc('p3','connect','Để thay √(x² − 36) = √B bằng x² − 36 = B, con cần giữ thêm miền nào của x?|To replace √(x² − 36) = √B by x² − 36 = B, which domain must you retain?',
      ['x ≤ −6 hoặc x ≥ 6|x ≤ −6 or x ≥ 6','−6 ≤ x ≤ 6','x < −6 hoặc x > 6|x < −6 or x > 6'],['Tích (x − 6)(x + 6) không âm ở hai miền ngoài, kể cả hai mốc.|The product (x − 6)(x + 6) is nonnegative outside, including the boundaries.','Thử x bằng 0.|Try zero.','Con đã xét trường hợp căn bằng 0 chưa?|Did you include a zero root?'],fig(flow(['√(x² − 36) = √B','x² − 36 = B','B ≥ 0   ?']),'Xét dấu biểu thức chung.|Check the shared expression.')),
    numeric('Nghiệm của √(x² + 105) = x + 3 là bao nhiêu?|What solves √(x² + 105) = x + 3?',16,'Con khai triển bình phương cả vế phải rồi khử x².|Expand the entire right square and cancel x².','Ta có 105 = 6x + 9 nên x = 16. Thử lại, hai vế cùng bằng 19.|We get 105 = 6x + 9, so x = 16. Both sides check at 19.'),
    order('Con xếp các bước giải √(x² − 20) = √(x + 10) thế nào?|How do you solve √(x² − 20) = √(x + 10)?',
      ['Cho x² − 20 = x + 10.|Set x² − 20 = x + 10.','Đưa về (x − 6)(x + 5) = 0.|Rearrange to (x − 6)(x + 5) = 0.','Thử −5 và 6 vào đề gốc.|Check −5 and 6 in the original.','Nhận cả hai vì giá trị chung lần lượt là 5 và 16.|Keep both since the shared values are 5 and 16.'],'Con cần tìm các giá trị nào trước khi thử?|Which candidates should you find before checking?','Hai biểu thức bằng nhau và không âm ở cả hai giá trị.|Both radicands agree and are nonnegative at each candidate.'),
    mc('p6','explain','Tập nghiệm của √(2x² − 63) = x là gì?|What solves √(2x² − 63) = x?',
      ['S = {−√63}','S = {√63}','S = {−√63; √63}|S = {−√63, √63}'],['Con so dấu hai vế nhé.|Compare the signs.','Bình phương cho x² = 63, chỉ căn dương thỏa phương trình gốc.|Squaring gives x² = 63. Only the positive root works.','Thử riêng từng dấu vào vế phải.|Test each sign on the right.'])];
  var intro='Con phân biệt tọa độ có dấu với độ dài.|Distinguish signed coordinates from lengths.';
  var apply=[
    mc('a1','real-world','Giả sử hai mốc trên đường thẳng cách gốc 37 m về hai phía. Vì sao phương trình √(x²) = 37 nhận cả hai tọa độ theo mét?|Suppose two markers lie 37 m from the origin on opposite sides. Why does √(x²) = 37 accept both coordinates in metres?',
      ['Vì mọi tọa độ đều dương|All coordinates are positive','Vì căn nhận hai dấu|The root has both signs','Vì cùng khoảng cách|The distances match'],['Con xét mốc bên trái gốc.|Consider the marker left of the origin.','Căn số học có thể âm không?|Can the principal root be negative?','Hai tọa độ đối nhau cho cùng độ dài 37 m.|Opposite coordinates give the same length of 37 m.'],fig(line(55,130,345,130)+dot(55,130)+dot(345,130)+line(200,115,200,145)+label(200,181,'0')+label(128,93,'37 m')+label(272,93,'37 m'),'Hai mốc cách đều gốc.|Markers equidistant from zero.')),
    mc('a2','real-world','Giả sử thuyền cách bờ thẳng 7 m, cách bến trên bờ 25 m. Chân đường vuông góc từ thuyền tới bờ cách bến bao nhiêu mét?|Suppose a boat is 7 m offshore and 25 m from a pier on shore. How many metres separate the perpendicular foot and the pier?',
      ['24 m','32 m','18 m'],['Giải √(x² + 49) = 25 với x ≥ 0 được 24 m.|Solving √(x² + 49) = 25 for x ≥ 0 gives 24 m.','Cạnh góc vuông có dài hơn cạnh huyền không?|Can a leg exceed the hypotenuse?','Có thể trừ trực tiếp hai độ dài này không?|Can you subtract these lengths directly?'],fig(line(56,175,344,175)+line(344,175,344,91)+line(56,175,344,91,'#0369a1',4)+label(200,86,'25 m')+label(372,140,'7 m')+label(200,215,'?'),'Cạnh huyền nối thuyền với bến.|The hypotenuse joins boat and pier.')),
    open('Giả sử hai bến cách nhau 42 m trên bờ thẳng. Thuyền cách bờ 9 m và cách đều hai bến. Chân đường vuông góc cách bến trái bao xa? Con lập phương trình căn nhé.|Suppose two piers are 42 m apart on a straight shore. A boat is 9 m offshore, equidistant from both. How far is the perpendicular foot from the left pier? Use a radical equation.',
      ['Gọi x là khoảng dọc bờ từ bến trái.|Let x measure along the shore from the left pier.','Viết hai khoảng cách rồi thử kết quả.|Write both distances and check the result.'],'Lấy trục dọc bờ từ trái sang phải, gốc ở bến trái. Ta có √(x² + 81) = √((42 − x)² + 81). Bình phương cho 84x = 1764. Với x = 21 m, hai căn bằng nhau.|Measure right from the left pier. Then √(x² + 81) = √((42 − x)² + 81). Squaring gives 84x = 1764. At x = 21 m both roots agree.')];
  var mission='Con vẽ hai tam giác vuông chung cạnh từ thuyền tới bờ.|Draw two right triangles sharing the perpendicular to shore.';
  var review=[
    ['Vì sao bình phương có thể thêm nghiệm?|Why can squaring add solutions?','Hai số đối nhau có cùng bình phương.|Opposite numbers have equal squares.'],
    ['Khi nào √A có nghĩa trong ℝ?|When is √A real?','Khi A ≥ 0.|When A ≥ 0.'],
    ['√A = B tương đương điều gì?|What is equivalent to √A = B?','A = B² và B ≥ 0.|A = B² and B ≥ 0.'],
    ['Khi nào √A = √B?|When does √A = √B?','Khi A = B ≥ 0.|When A = B ≥ 0.'],
    ['Sau khi tìm nghiệm của phương trình đã bình phương, con làm gì?|What follows solving the squared equation?','Thử từng nghiệm trong phương trình ban đầu.|Check each in the original equation.']];
  KL.registerLesson({id:id,version:1,minutes:35,summary:bi(hook[0]),terms:terms.map(bi),
    videos:[
      {kind:'video',lang:'vi',source:'VietJack THPT Official',verified:'2026-12-27',title:bi('Toán 10, Bài 18: Phương trình quy về phương trình bậc hai|Grade 10 maths: equations that lead to quadratics (Vietnamese)'),url:'https://www.youtube.com/watch?v=o7vJdmWd60k'},
      {kind:'video',lang:'en',source:'Math and Science',verified:'2026-12-27',title:bi('Phương trình chứa căn và nghiệm ngoại lai (tiếng Anh)|Solving Radical Equations & Identifying Extraneous Solutions'),url:'https://www.youtube.com/watch?v=TrJUOKLKlsU'}],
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

