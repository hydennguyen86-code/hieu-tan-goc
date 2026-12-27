/* Nguồn tham khảo: GIAO-VIEC-CHUNG.md, phạm vi Toán 10 GDPT 2018 trong manifest
 * và mẫu nội bộ p8-bike-gears (bản đọc 27/12/2026). Không có bản SGK để đối chiếu.
 * Tự soạn câu hỏi, số liệu giả sử và SVG. Dùng khung trò đoán của mẫu.
 * Kĩ năng theo skill-map. Bài dùng hình theo dữ kiện riêng, không dùng câu sinh, PhET hay học liệu ngoài.
 */
(function (root) {
  'use strict';
  const KL = root.KL, S = KL.svg, widget = 'm10-inequality-system/plane', {plot,GAMES} = KL.widgets[widget].model;
  const q = (vi,en=vi) => ({vi,en});
  const fig = (svg,vi,en) => ({svg,alt:q(vi,en)});
  const graph = (...args) => S.card(plot(...args),284);
  const item = (figure,vi,en) => ({...figure,text:q(vi,en)});
  const note = (kind,vi,en) => ({type:'callout',kind,text:q(vi,en)});
  const chain = (vi,en,items) => ({type:'chain',title:q(vi,en),items});
  const check = question => ({type:'check',question});
  const option = (text,vi,en) => ({text:typeof text==='string'?q(text):text,feedback:q(vi,en)});
  function mc(id,kind,prompt,answer,options,explain,figure) {
    options[answer].correct = true;
    const question = {id:'m10ls-'+id,type:'mcq',kind,prompt,options,explain};
    if (figure) question.figure = figure;
    return question;
  }
  const review = (front,back,i) => ({id:'m10ls-r'+i,front,back});
  const tasks = GAMES.map(g => ({id:g.task,auto:true,text:q('Trong trò “'+g.name.vi+'”, con đoán đúng ngay lần đầu ở 4 câu.',
    'In “'+g.name.en+'”, get 4 cases right on your first try.')}));
  const quadrant = [[-1,0,0],[0,-1,0]];
  const farm = [...quadrant,[1,1,5],[1,0,3]];
  const vertices = [[0,0],[3,0],[3,2],[0,5]];
  const field = (title,points,levels,vi,en) => fig(graph(farm,true,points,title,levels),vi,en);
  const common = field('x + y ≤ 5,  x ≤ 3',vertices,[],
    'Tứ giác có bốn đỉnh (0; 0), (3; 0), (3; 2), (0; 5).',
    'The quadrilateral has vertices (0; 0), (3; 0), (3; 2), (0; 5).');
  const last = field('2x + y = 8',[[3,2]],[[2,1,8]],
    'Đường 2x + y = 8 chỉ chạm tứ giác ở (3; 2).','The line 2x + y = 8 touches the region only at (3; 2).');
  const edge = field('x + y = 5',[[0,5],[3,2]],[[1,1,5]],
    'Đường x + y = 5 trùng cạnh nối (0; 5) với (3; 2).','The line x + y = 5 contains the edge from (0; 5) to (3; 2).');
  function land() {
    let s = '';
    for (let i=0;i<5;i++) {
      const x=25+i*70;
      s+='<rect class="plot" x="'+x+'" y="24" width="70" height="98" fill="'+(i<3?'#a7f3d0':'#fde68a')+'" stroke="#365314" stroke-width="2"/>';
      for(let j=1;j<=3;j++) s+='<path d="M'+(x+16*j)+',35 v76" stroke="#658448" stroke-width="3"/>';
    }
    return S.card(s+'<path d="M25,133 v9 h210 v-9" fill="none" stroke="#334155" stroke-width="3"/>'+
      S.t(130,174,'Có nước tưới','Irrigated',{size:23}),216);
  }
  const map = S.card(S.t(200,32,'F lớn nhất ở đâu?','Where is F greatest?',{size:23})+
    S.t(200,100,'S = S₁ ∩ S₂ ∩ S₃ ∩ S₄','S = S₁ ∩ S₂ ∩ S₃ ∩ S₄',{size:22})+
    S.arrow(200,117,200,143,'#475569',3)+
    '<g transform="translate(0 150)">'+plot(farm,true,vertices,'F = 2x + y',[[2,1,4,true],[2,1,8]])+'</g>'+
    S.t(200,466,'So các đỉnh','Compare vertices',{size:23})+
    S.t(200,532,'0, 6, 8, 5  ⇒  8','0, 6, 8, 5  ⇒  8',{size:23}),558);
  KL.registerLesson({
    id:'m10-inequality-system',version:1,minutes:35,
    summary:q('Một mảnh ruộng có đủ đất nhưng thiếu nước tưới. Con chia đất thế nào để thu được nhiều nhất?',
      'A field has plenty of land but limited irrigation. How should you split the land to get the most from it?'),
    terms:[q('hệ bất phương trình','system of inequalities'),q('miền nghiệm','solution region'),q('giao','intersection'),q('đỉnh','vertex'),q('giá trị lớn nhất','maximum'),q('giá trị nhỏ nhất','minimum')],
    videos:[
      {kind:'video',lang:'vi',source:'OLM.VN',verified:'2026-12-27',title:q('Dùng hệ bất phương trình tìm GTLN, GTNN','Using a system of inequalities to find extreme values (Vietnamese)'),url:'https://www.youtube.com/watch?v=kkagE71kqL4'},
      {kind:'video',lang:'en',source:'Brian McLogan',verified:'2026-12-27',title:q('Tìm giá trị lớn nhất bằng quy hoạch tuyến tính (tiếng Anh)','Maximizing the objective function using linear programming'),url:'https://www.youtube.com/watch?v=J4w78UYY93I'}
    ],steps:{
      hook:{scenario:q('Giả sử nhà An có 5 ha đất, chỉ 3 ha có nước tưới. Rau cần tưới, đậu trồng được ở cả hai phần. Mỗi ô là 1 ha.',
          'Suppose a family has 5 hectares, only 3 of them irrigated. Vegetables need irrigation. Beans grow on either part. Each plot is 1 hectare.'),
        figure:fig(land(),'Năm ô bằng nhau. Ba ô đầu có nước tưới.','Five equal plots. The first three have irrigation.'),
        prompt:q('An định trồng 4 ha rau và 1 ha đậu. Kế hoạch này có làm được không?',
          'Can the family plant 4 hectares of vegetables and 1 hectare of beans?'),
        options:[q('Được, vì vừa đủ đất','Yes, there is enough land'),q('Không, vì thiếu đất có nước tưới','No, too little irrigated land'),q('Không, vì thiếu đất trồng đậu','No, too little land for beans')].map(text=>({text})),answer:1,
        reveal:q('Tổng diện tích vừa đủ, nhưng 4 ha rau cần thêm 1 ha có nước tưới. Phải thỏa cả hai giới hạn.',
          'The total area fits, but the vegetables need one more irrigated hectare. Both limits must hold.')},
      explore:{intro:q('Con đoán trước rồi xem phần chung hoặc đường thẳng qua đỉnh vừa tìm.','Predict first, then look at the overlap or the line through the winning vertex.'),widget,tasks},
      why:{blocks:[
        chain('Đủ đất đã đủ chưa?','Is enough land enough?',[
          item(fig(graph([...quadrant,[1,1,5]],true,[[4,1]],'x ≥ 0,  y ≥ 0,  x + y ≤ 5'),
            'Điểm (4; 1) nằm trên cạnh xiên của tam giác.','The point (4; 1) is on the sloping side of the triangle.'),
            'Gọi x, y là số héc-ta rau và đậu. Diện tích không âm và tổng không vượt quá 5 ha.',
            'Let x and y be hectares of vegetables and beans. Areas are nonnegative and total at most 5 hectares.'),
          item(fig(graph([[1,0,3]],true,[[4,1]],'x ≤ 3'),'Điểm (4; 1) ở ngoài nửa mặt phẳng bên trái.','The point (4; 1) lies outside the left half-plane.'),
            'Nước tưới chỉ đủ cho 3 ha rau. Điểm (4; 1) không thỏa điều kiện này.',
            'Irrigation covers only 3 hectares of vegetables. The point (4; 1) fails this condition.'),
          item(common,'Ghép các điều kiện thành hệ. Mỗi nghiệm phải thỏa tất cả, nên miền nghiệm là phần chung.',
            'Together the conditions form a system. Every solution must satisfy them all, so take the intersection.')
        ]),
        note('myth','Lấy hợp ∪ sẽ nhận cả điểm chỉ thỏa một điều kiện. Con cần giao ∩ của tất cả các miền nghiệm.',
          'A union ∪ admits points meeting just one condition. Take the intersection ∩ of all the regions.'),
        note('model','Giả sử đất chia nhỏ tùy ý, mỗi phần chỉ trồng một loại. Phần có nước tưới cũng trồng đậu được.',
          'Assume land can be divided freely, with one crop per part. Irrigated land can also grow beans.'),
        check(mc('c1','predict',q('Cặp nào thỏa đồng thời x + y ≤ 12 và 2x + y ≥ 19?',
          'Which pair satisfies both x + y ≤ 12 and 2x + y ≥ 19?'),1,[
          option('(6; 6)','Con kiểm tra thêm vế có hệ số 2.','Check the expression with coefficient 2 as well.'),
          option('(8; 3)','Hai vế trái lần lượt bằng 11 và 19, đều đạt yêu cầu.','The two left sides are 11 and 19. Both conditions hold.'),
          option('(9; 4)','Thử cộng hai tọa độ trước.','Try adding the coordinates first.')
        ],q('Mỗi cặp phải vượt qua cả hai phép thử, kể cả khi một phép cho dấu bằng.',
          'Each pair must pass both tests, even when one gives equality.'))),
        chain('Vì sao lại xét các đỉnh?','Why check the vertices?',[
          item(field('F = 2x + y = 4',[[0,4],[1,2],[2,0]],[[2,1,4]],
            'Ba điểm (0; 4), (1; 2), (2; 0) cùng nằm trên một đường.','The points (0; 4), (1; 2), (2; 0) lie on one line.'),
            'Giả sử mỗi héc-ta rau lãi 2 triệu đồng, đậu lãi 1 triệu. Trên đường này, lãi đều là 4 triệu.',
            'Suppose profits per hectare are 2 million dong for vegetables and 1 million for beans. This line gives 4 million.'),
          item(field('F = 4 → F = 6',[],[[2,1,4,true],[2,1,6]],
            'Hai đường song song lần lượt cắt trục x tại 2 và 3.','The parallel lines cross the x-axis at 2 and 3.'),
            'Tăng F từ 4 lên 6. Đường y = F − 2x trượt song song vì hệ số của x không đổi.',
            'Raise F from 4 to 6. The line y = F − 2x slides parallel because its slope stays fixed.'),
          item(last,'Đến F = 8, đường chỉ còn chạm đỉnh (3; 2). Tăng nữa thì sao?',
            'At F = 8 the line touches only the vertex (3; 2). What if F increases again?'),
          item(field('2x + y = 9',[],[[2,1,9]],
            'Đường ứng với 9 không đi qua điểm nào trong miền.','The line for 9 misses the whole region.'),
            'Đường đã rời miền. Thật vậy, F = (x + y) + x ≤ 5 + 3 = 8.',
            'The line has left the region. Indeed, F = (x + y) + x ≤ 5 + 3 = 8.'),
          item(edge,'Đổi sang F = x + y. Cả cạnh này cùng đạt mức cao nhất vì x + y ≤ 5.',
            'Now use F = x + y. This entire edge maximizes F because x + y ≤ 5.')
        ]),
        chain('Trượt ngược lại thì sao?','What if the line slides back?',[
          item(field('2x + y = 0',[[0,0]],[[2,1,0]],
            'Đường qua O không gặp tứ giác ở điểm nào khác.','The line through O meets the region nowhere else.'),
            'Với F = 2x + y, trượt ngược đến lần chạm cuối. Giá trị nhỏ nhất là 0 tại O.',
            'Return to F = 2x + y. Slide back to the last contact. The minimum is 0 at O.'),
          item(field('F = a · x + b · y',vertices,[[2,1,0],[2,1,8]],
            'Hai đường đỡ song song của ví dụ chạm hai đỉnh đối diện.','The two parallel supporting lines in the example touch opposite vertices.'),
            'Với miền đa giác lồi kín, bị chặn, so F ở các đỉnh để tìm giá trị lớn nhất và nhỏ nhất.',
            'On a closed, bounded convex polygon, compare F at all vertices to find its maximum and minimum.')
        ]),
        note('tip','Với F = ax + by, a và b không đồng thời bằng 0, các đường ax + by = t song song khi t thay đổi.',
          'For F = ax + by with at least one nonzero coefficient, the lines ax + by = t are parallel as t varies.'),
        note('tip','Nếu đường còn cắt phần trong, con vẫn trượt thêm được. Lần chạm cuối chỉ có thể ở một đỉnh hoặc dọc một cạnh.',
          'If the line crosses the interior, it can move farther. Last contact is at a vertex or along an edge.'),
        note('myth','Hai đường bờ cắt nhau chưa chắc tạo thành đỉnh. Giao điểm còn phải thỏa mọi điều kiện khác.',
          'Two boundary lines can cross outside the region. Their intersection must pass every other test too.'),
        check(mc('c2','compute',q('Tam giác kể cả bờ có các đỉnh (0; 0), (11; 0), (0; 4). Giá trị lớn nhất của F = 3x + 8y là bao nhiêu?',
          'A closed triangle has vertices (0; 0), (11; 0), (0; 4). What is the maximum of F = 3x + 8y?'),2,[
          option('F = 32','Hệ số lớn hơn có bù được tọa độ nhỏ hơn không?','Does the larger coefficient offset the smaller coordinate?'),
          option('F = 65','Điểm ghép từ hai tọa độ lớn nhất có thuộc tam giác không?','Can both coordinates reach their individual maxima together?'),
          option('F = 33','Đỉnh trên trục x cho giá trị cao nhất, hơn đỉnh trên trục y một đơn vị.','The x-axis vertex beats the y-axis vertex by one unit.')
        ],q('Ba giá trị là 0, 33 và 32. Con cần so cả ba.','The values are 0, 33 and 32. Compare all three.')))
      ]},
      summary:{figure:fig(map,'Giao bốn miền cho tứ giác. So F ở bốn đỉnh, lớn nhất là 8 tại (3; 2).',
        'Four regions intersect in a quadrilateral. Comparing its vertices gives a maximum of 8 at (3; 2).'),
        keyPoints:[item(common,'Nghiệm của hệ nằm trong mọi miền thành phần.','A solution belongs to every region.'),
          item(last,'Đường cuối còn chạm miền cho giá trị lớn nhất khi tăng F.','As F increases, last contact gives the maximum.'),
          item(edge,'Cả một cạnh có thể cùng đạt giá trị lớn nhất.','A whole edge can give the maximum.')],
        links:[{lesson:'m10-linear-inequality',note:q('Con chọn nửa mặt phẳng cho từng bất phương trình rồi lấy phần chung.',
          'Choose a half-plane for each inequality, then take their intersection.')}]},
      practice:{questions:[
        mc('p1','connect',q('Hệ gồm x ≥ 0, y ≥ 0, 5x + 5y ≤ 30 và x ≤ 4. Vì sao giao điểm của 5x + 5y = 30 với trục x không là đỉnh miền tô?',
          'Take x ≥ 0, y ≥ 0, 5x + 5y ≤ 30 and x ≤ 4. Why is the x-intercept of 5x + 5y = 30 not a vertex of the shaded region?'),0,[
          option(q('Hoành độ vượt giới hạn','Its x-coordinate exceeds the cap'),'Tại y = 0, hoành độ giao điểm là 6, vượt quá 4.','At y = 0 the intercept has x equal to 6, above 4.'),
          option(q('Tung độ phải dương','Its y-coordinate must be positive'),'Xem điều kiện về y có nhận số 0 không.','Does the condition on y allow zero?'),
          option(q('Bờ xiên bị loại khỏi miền','The sloping line is excluded'),'Con nhìn dấu so sánh của tổng.','Check the sign used for the sum.')
        ],q('Con phải thử giao điểm với cả những điều kiện không dùng để tìm nó.','Test the intersection against the remaining constraints too.'),
          fig(graph([...quadrant,[5,5,30],[1,0,4]],true,[[6,0]],'5x + 5y = 30'),
            'Chấm tròn đánh dấu nơi bờ xiên gặp trục hoành.','A dot marks where the sloping line meets the horizontal axis.')),
        mc('p2','find-error',q('Giả sử x và y là diện tích hai luống rau tính bằng mét vuông. Lan chỉ ghi x + y ≤ 24 nên nhận cả (−2; 10). Bạn quên điều gì?',
          'Suppose x and y are the areas of two beds in square metres. Lan writes only x + y ≤ 24 and accepts (−2; 10). What did she miss?'),2,[
          option(q('Hai diện tích phải bằng nhau','Both areas must be equal'),'Đề có yêu cầu chia đều không?','Does the problem require equal shares?'),
          option(q('Phải dùng hết phần đất','All the land must be used'),'Dấu giới hạn có bắt dùng hết đất không?','Does the limit require using all the land?'),
          option(q('Từng diện tích phải không âm','Each area must be nonnegative'),'Một số âm không thể là diện tích luống rau.','A bed cannot have a negative area.')
        ],q('Cần thêm x ≥ 0 và y ≥ 0. Chỉ giới hạn tổng vẫn cho phép một số âm.','Add x ≥ 0 and y ≥ 0. A cap on the sum alone allows a negative term.')),
        mc('p3','what-if',q('Giữ x + y ≤ 16 nhưng đổi x + y ≥ 14 thành x + y ≥ 17. Miền nghiệm mới thế nào?',
          'Keep x + y ≤ 16 but change x + y ≥ 14 to x + y ≥ 17. What is the new region?'),1,[
          option(q('Một dải giữa hai bờ','A strip between the lines'),'Thử một tổng nằm giữa hai mốc.','Try a sum between the limits.'),
          option(q('Không còn điểm chung','No points in common'),'Mức tối thiểu đã vượt mức tối đa.','The lower limit now exceeds the upper limit.'),
          option(q('Chỉ còn hai đường bờ','Just the two lines'),'Thử từng mức biên với điều kiện còn lại.','Test each boundary value against the other constraint.')
        ],q('Không có số nào vừa không quá 16 vừa ít nhất là 17. Hệ vô nghiệm.','No number is at most 16 and at least 17. The system has no solution.')),
        {id:'m10ls-p4',type:'numeric',kind:'compute',prompt:q('Miền tam giác kể cả bờ có đỉnh (1; 9), (5; 2), (8; 1). Giá trị nhỏ nhất của F = 4x + 3y là bao nhiêu?',
          'A closed triangle has vertices (1; 9), (5; 2), (8; 1). What is the minimum of F = 4x + 3y?'),
          answer:26,tolerance:0,commonErrors:[{value:31,feedback:q('Hoành độ nhỏ nhất có đủ để kết luận không?','Is the smallest x enough to decide?')},{value:35,feedback:q('Con đang tìm giá trị nhỏ nhất hay lớn nhất?','Are you looking for the minimum or maximum?')}],
          wrongFeedback:q('Tính riêng từng tích rồi cộng tại cùng một đỉnh.','Multiply first, then add the terms at the same vertex.'),
          explain:q('Theo thứ tự đề cho, F nhận 31, 26, 35. Giá trị nhỏ nhất là 26 tại (5; 2).','In order, F takes values 31, 26 and 35. The minimum is 26 at (5; 2).')},
        {id:'m10ls-p5',type:'order',kind:'explain',prompt:q('Con đã vẽ các đường bờ của một miền đa giác kín, bị chặn. Từ các đường ấy, con tìm giá trị lớn nhất của F = 5x − y theo thứ tự nào?',
          'You have drawn the boundary lines of a closed, bounded polygon. Starting from these lines, how do you find the maximum of F = 5x − y?'),
          items:[q('Tìm giao điểm của từng cặp đường cắt nhau.','Find the intersections of pairs of crossing lines.'),
            q('Giữ những giao điểm thỏa cả hệ.','Keep the intersections satisfying the system.'),
            q('Tính F ở từng đỉnh vừa giữ.','Evaluate F at each remaining vertex.'),
            q('Chọn giá trị cao nhất trong các kết quả.','Choose the greatest of those values.')].map(text=>({text})),
          wrongFeedback:q('Trước khi so sánh, con đã biết những điểm nào thuộc miền chưa?','Before comparing, do you know which points belong to the region?'),
          explain:q('Lọc các giao điểm trước khi tính để không chọn nhầm điểm ngoài miền.','Filter the intersections first so an outside point cannot win.')},
        mc('p6','predict',q('Tam giác kể cả bờ có các đỉnh O(0; 0), A(15; 0), B(0; 10). F = 2x + 3y đạt giá trị lớn nhất ở đâu?',
          'A closed triangle has vertices O(0; 0), A(15; 0), B(0; 10). Where does F = 2x + 3y reach its maximum?'),0,[
          option(q('Trên toàn bộ đoạn AB','Along the whole segment AB'),'Cả hai đầu cho cùng giá trị nên đường mức chứa trọn cạnh.','Both endpoints give the same value, so the level line contains the edge.'),
          option(q('Chỉ ở hai điểm A và B','Only at the points A and B'),'Thử tính F tại trung điểm của cạnh nối hai đỉnh này.','Try F at the midpoint of the edge joining them.'),
          option(q('Chỉ ở đỉnh xa O nhất','Only at the vertex farthest from O'),'Khoảng cách đến O có tính đến hai hệ số không?','Does distance from O account for the coefficients?')
        ],q('F bằng 30 ở A và B, bằng 0 ở O. Đường 2x + 3y = 30 chứa cạnh AB.','F is 30 at A and B and 0 at O. The line 2x + 3y = 30 contains AB.'))
      ]},
      apply:{intro:q('Con kiểm tra kế hoạch trước, rồi mới so các phương án làm được.','Check feasibility first, then compare the plans that work.'),questions:[
        mc('a1','real-world',q('Giả sử mỗi mẻ bánh A cần 2 giờ làm, 1 giờ máy. Mẻ B cần 1 giờ làm, 3 giờ máy. Có 13 giờ làm và 15 giờ máy. Cặp số mẻ (A; B) nào làm được?',
          'Suppose batch A needs 2 labour hours and 1 machine hour. B needs 1 labour hour and 3 machine hours. With 13 labour hours and 15 machine hours, which batch counts (A; B) fit?'),1,[
          option('(6; 2)','Cộng giờ làm cho cả hai loại.','Add the labour hours for both types.'),
          option('(5; 3)','Cần 13 giờ làm và 14 giờ máy, đều trong giới hạn.','It takes 13 labour hours and 14 machine hours, both within budget.'),
          option('(4; 4)','Máy phải chạy bao lâu cho loại B rồi đến loại A?','How long does the machine need for B and then A?')
        ],q('Với x mẻ A và y mẻ B, con cần 2x + y ≤ 13 và x + 3y ≤ 15, với x, y nguyên không âm.',
          'For x batches of A and y of B, require 2x + y ≤ 13 and x + 3y ≤ 15 with nonnegative integer counts.')),
        mc('a2','real-world',q('Giả sử trồng x ha ngô, y ha lạc với x, y ≥ 0, x + y ≤ 11, x ≤ 7. Lãi 9x + 6y triệu đồng. Chia đất thế nào để lãi cao nhất?',
          'Suppose x hectares of corn and y of peanuts satisfy x, y ≥ 0, x + y ≤ 11 and x ≤ 7. Profit is 9x + 6y million dong. Which plan maximizes profit?'),2,[
          option('(0; 11)','Dùng hết đất có đồng nghĩa với lãi cao nhất không?','Does using all the land guarantee the highest profit?'),
          option('(7; 0)','Đất còn dư có trồng thêm lạc được không?','Can the remaining land grow peanuts?'),
          option('(7; 4)','Con dùng hết đất và dành diện tích tối đa cho cây lãi cao hơn.','You use all the land and give the more profitable crop its maximum area.')
        ],q('Tại (0; 0), (0; 11), (7; 0), (7; 4), lãi lần lượt là 0, 66, 63, 87 triệu đồng.',
          'At (0; 0), (0; 11), (7; 0), (7; 4), profits are 0, 66, 63 and 87 million dong respectively.')),
        {id:'m10ls-a3',type:'open',kind:'explain',prompt:q('Giả sử x kg gạo và y kg đậu có giá 18x + 25y nghìn đồng. Cần 8 ≤ x + y ≤ 10, x ≥ 0, y ≥ 2. Mua thế nào rẻ nhất? Vì sao?',
          'Suppose x kg of rice and y kg of beans cost 18x + 25y thousand dong. With 8 ≤ x + y ≤ 10, x ≥ 0 and y ≥ 2, which purchase is cheapest? Why?'),
          points:[q('Nêu một cặp khối lượng thỏa mọi điều kiện.','Give weights meeting every condition.'),
            q('Tính tổng tiền theo nghìn đồng.','Give the total in thousands of dong.'),
            q('Chứng minh không cách nào rẻ hơn.','Show why no other purchase costs less.')],
          model:q('Con mua 6 kg gạo và 2 kg đậu, hết 158 nghìn đồng. Miền có bốn đỉnh (0; 8), (0; 10), (8; 2), (6; 2). Chi phí lần lượt là 200, 250, 194, 158 nghìn đồng nên cách con chọn rẻ nhất.',
            'I buy 6 kg of rice and 2 kg of beans for 158 thousand dong. The vertices (0; 8), (0; 10), (8; 2), (6; 2) cost 200, 250, 194 and 158 thousand dong respectively. My choice costs least.'),
          explain:q('Cũng có thể viết chi phí là 18(x + y) + 7y. Cả hai phần cùng nhỏ nhất khi x + y = 8 và y = 2.',
            'Cost also equals 18(x + y) + 7y. Both terms are smallest together when x + y = 8 and y = 2.')}
      ],mission:q('Con vẽ miền của bài chia đất trên giấy ô vuông rồi thử đổi lãi của hai loại cây cho nhau.',
        'Draw the farming region on squared paper and swap the two profit rates.')},
      review:{cards:[
        review(q('Vì sao lấy giao các nửa mặt phẳng?','Why intersect the half-planes?'),q('Mỗi nghiệm phải thỏa mọi bất phương trình trong hệ.','Every solution must satisfy every inequality in the system.'),1),
        review(q('Hệ vô nghiệm khi nào?','When is a system infeasible?'),q('Khi các miền không có điểm chung.','When the regions share no point.'),2),
        review(q('Kiểm tra một giao điểm thế nào?','How do you check an intersection?'),q('Thay hai tọa độ vào từng điều kiện, kể cả điều kiện không âm nếu có.','Check both coordinates against all constraints, including any nonnegativity conditions.'),3),
        review(q('Vì sao so các đỉnh của miền đa giác lồi kín, bị chặn?','Why compare vertices of a closed, bounded convex polygon?'),q('Đường F không đổi trượt đến lần chạm cuối ở đỉnh hoặc cạnh. Nếu F là hằng số, mọi điểm đều cho cùng giá trị.','A moving level line makes last contact at a vertex or edge. If F is constant, every point ties.'),4),
        review(q('Hai đỉnh kề cùng cho giá trị lớn nhất thì sao?','What if adjacent vertices both give the maximum?'),q('Mọi điểm trên cạnh nối chúng đều đạt giá trị đó vì F biến thiên tuyến tính trên đoạn.','Every point on their edge shares that value because F varies linearly along the segment.'),5)
      ]}
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
