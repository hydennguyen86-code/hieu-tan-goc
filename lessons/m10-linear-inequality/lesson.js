/* Nguồn tham khảo: GIAO-VIEC-CHUNG.md, phạm vi Toán 10 GDPT 2018 trong manifest
 * và mẫu nội bộ p8-bike-gears (bản đọc 27/12/2026). Không có bản SGK để đối chiếu.
 * Tự soạn câu hỏi, số liệu giả sử và SVG. Dùng khung trò đoán của mẫu.
 * Kĩ năng theo skill-map. Bài dùng hình theo dữ kiện riêng, không dùng câu sinh, PhET hay học liệu ngoài.
 */
(function (root) {
  'use strict';
  const KL = root.KL, S = KL.svg, widget = 'm10-linear-inequality/plane', {plot,GAMES} = KL.widgets[widget].model;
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
    const question = {id:'m10li-'+id,type:'mcq',kind,prompt,options,explain};
    if (figure) question.figure = figure;
    return question;
  }
  const review = (front,back,i) => ({id:'m10li-r'+i,front,back});
  const tasks = GAMES.map(g => ({id:g.task,auto:true,text:q('Trong trò “'+g.name.vi+'”, con đoán đúng ngay lần đầu ở 4 câu.',
    'In “'+g.name.en+'”, get 4 cases right on your first try.')}));
  function shop(x,y) {
    let s = '';
    for (let i=0;i<x;i++) s += '<rect class="book" x="'+(26+i*65)+'" y="25" width="54" height="78" rx="5" fill="#a5f3fc" stroke="#155e75" stroke-width="3"/><path d="M'+(36+i*65)+',26 v76" stroke="#155e75" stroke-width="3"/>';
    for (let i=0;i<y;i++) s += '<path class="pen" d="M'+(245+i*30)+',22 h14 v69 l-7,14 -7,-14 Z" fill="#fdba74" stroke="#9a3412" stroke-width="2"/>';
    return S.card(s+S.t(104,143,'2 nghìn/vở','2 thousand each',{size:23})+S.t(299,143,'1 nghìn/bút','1 thousand each',{size:23}),190);
  }
  function plane(title,row,shade,dots,vi,en) {
    return fig(graph([row],shade,dots,title),vi,en);
  }
  const cost = [2,1,6];
  const boundary = plane('2x + y = 6',cost,false,[[0,6],[3,0]],'Đường thẳng qua (0; 6) và (3; 0).','A line through (0; 6) and (3; 0).');
  const inside = plane('2x + y ≤ 6',cost,true,[[0,0]],'Nửa mặt phẳng chứa O, bờ nét liền.','The half-plane containing O with a solid boundary.');
  const strict = plane('2x + y < 6',[2,1,6,true],true,[[1,1]],'Bờ nét đứt, điểm (1; 1) nằm phía được tô.','Dashed boundary with (1; 1) on the shaded side.');
  const map = S.card(S.t(200,32,'Tô phía nào?','Which side?',{size:23})+
    '<g transform="translate(0 54)">'+plot([cost],true,[[0,0],[3,0]],'2x + y ≤ 6')+'</g>'+
    S.arrow(200,338,200,364,'#475569',3)+S.t(200,395,'Thử O ngoài bờ','Test O off the line',{size:23})+
    S.t(200,458,'0 < 6 ⇒ O ∈ S','0 < 6 ⇒ O ∈ S',{size:23})+
    S.t(200,500,'≤, ≥  ⇒  kể bờ','≤, ≥  ⇒  include line',{size:23})+
    S.t(200,560,'<, >  ⇒  bỏ bờ','<, >  ⇒  exclude line',{size:23}),600);
  KL.registerLesson({
    id:'m10-linear-inequality',version:1,minutes:30,
    summary:q('Có nhiều cách mua vừa túi tiền. Làm sao nhìn trên một hình mà biết cách nào mua được?',
      'Many shopping lists may fit your budget. How can one picture show which ones you can afford?'),
    terms:[q('bất phương trình bậc nhất hai ẩn','linear inequality in two variables'),q('cặp số','ordered pair'),q('đường thẳng bờ','boundary line'),q('nửa mặt phẳng','half-plane'),q('miền nghiệm','solution region')],
    videos:[
      {kind:'video',lang:'vi',source:'Toán thầy Chân Đức',verified:'2026-12-27',title:q('Bất phương trình bậc nhất hai ẩn và miền nghiệm','Linear inequalities in two variables (Vietnamese)'),url:'https://www.youtube.com/watch?v=e1eGYxGh50I'},
      {kind:'video',lang:'en',source:'GoTutor Math',verified:'2026-12-27',title:q('Vẽ miền nghiệm bất phương trình hai ẩn (tiếng Anh)','Graphing Linear Inequalities in Two Variables'),url:'https://www.youtube.com/watch?v=_h3z9CGPGoA'}
    ],steps:{
      hook:{
        scenario:q('Giả sử con có 6 nghìn đồng. Ở quầy văn phòng phẩm, mỗi quyển vở giá 2 nghìn, mỗi chiếc bút giá 1 nghìn.',
          'Suppose you have 6 thousand dong. At the stationery shop, each notebook costs 2 thousand and each pen costs 1 thousand.'),
        figure:fig(shop(2,2),'Hai quyển vở và hai chiếc bút.','Two notebooks and two pens.'),
        prompt:q('Con mua 2 quyển vở và 2 chiếc bút thì còn dư, vừa đủ hay thiếu tiền?',
          'If you buy 2 notebooks and 2 pens, will you have money left, have just enough or be short?'),
        options:[q('Còn dư','Money left'),q('Vừa đủ','Just enough'),q('Còn thiếu','Short of money')].map(text=>({text})),answer:1,
        reveal:q('Hai quyển vở hết 4 nghìn, hai chiếc bút hết 2 nghìn. Con tiêu vừa hết 6 nghìn nên vẫn mua được.',
          'The notebooks cost 4 thousand and the pens cost 2 thousand. You spend exactly 6 thousand, so you can afford them.')
      },
      explore:{intro:q('Con chọn từng câu rồi đoán. Sau mỗi lần đoán, xem điểm đã chọn nằm ở đâu so với đường bờ.',
        'Pick a case and make a guess. Then see where the point lies relative to the boundary.'),widget,tasks},
      why:{blocks:[
        chain('Một giỏ hàng ứng với điểm nào?','Which point represents a shopping basket?',[
          item(fig(shop(1,3),'Một quyển vở, ba chiếc bút.','One notebook and three pens.'),
            'Gọi x là số vở, y là số bút. Giỏ này ứng với cặp (1; 3).',
            'Let x count notebooks and y count pens. This basket gives the pair (1; 3).'),
          item(fig(graph([],false,[[1,3]],'2 · 1 + 3 = 5 ≤ 6'),'Điểm có hoành độ 1, tung độ 3.','The point with x-coordinate 1 and y-coordinate 3.'),
            'Tổng tiền không quá 6 nghìn nên (1; 3) là một nghiệm của 2x + y ≤ 6.',
            'The cost is at most 6 thousand, so (1; 3) is a solution of 2x + y ≤ 6.'),
          item(boundary,'Mua vừa hết tiền thì 2x + y = 6. Hai điểm trên hai trục giúp con vẽ đường thẳng bờ.',
            'Spending exactly the budget gives 2x + y = 6. The two intercepts determine the boundary line.')
        ]),
        note('model','Bài mua hàng chỉ nhận x, y ∈ ℕ, kể cả 0. Khi xét riêng bất phương trình, con cho x, y nhận mọi giá trị thực.',
          'For shopping, x and y are natural numbers including 0. For the inequality alone, both variables range over the real numbers.'),
        chain('Vì sao chỉ thử một điểm?','Why is one test point enough?',[
          item(plane('y = 6 − 2x',cost,false,[[1,2],[1,4],[1,5]],'Khi x = 1, ba điểm nằm dưới, trên bờ và phía trên bờ.','At x = 1 the points lie below, on and above the line.'),
            'Giữ x cố định. Từ bờ đi xuống, y giảm nên 2x + y nhỏ hơn 6.',
            'Keep x fixed. Moving down from the line decreases y, so 2x + y falls below 6.'),
          item(inside,'Với mọi x, trong mỗi phía, dấu so sánh không đổi. Thử một điểm ngoài bờ là đủ.',
            'This works for every x. The comparison stays the same on each side, so test one point off the line.'),
          item(strict,'Mỗi nửa mặt phẳng có vô số điểm. Với dấu <, bỏ cả đường bờ vì trên đó hai vế bằng nhau.',
            'Each half-plane has infinitely many points. For <, exclude the whole line because both sides are equal there.')
        ]),
        note('tip','Dạng chung là ax + by ≤ c, với a, b, c thực, a và b không đồng thời bằng 0. Có thể thay ≤ bằng <, > hoặc ≥.',
          'The general form is ax + by ≤ c with real a, b, c and at least one of a, b nonzero. The sign can also be <, > or ≥.'),
        note('myth','Nếu bờ đi qua O, thử O chỉ cho hai vế bằng nhau. Con chọn một điểm khác nằm ngoài bờ nhé.',
          'If the line passes through O, testing O gives equality. Pick a point off the line.'),
        check(mc('c1','predict',q('Với 23x − y > 0, con dùng điểm nào để chọn phía mà không rơi vào đường bờ?',
          'For 23x − y > 0, which test point lies off the boundary?'),2,[
          option('(0; 0)','Thay hai số 0 vào vế trái xem có bằng vế phải không.','Substitute both zeros and check for equality.'),
          option('(1; 23)','So sánh tung độ với 23 lần hoành độ.','Compare y with 23 times x.'),
          option('(2; 9)','Vế trái bằng 37, khác 0 nên điểm này ở ngoài bờ.','The left side is 37, so this point is off the line.')
        ],q('Điểm thử phải giúp con phân biệt hai phía. Trên bờ, hiệu hai vế bằng 0.','A test point must distinguish the sides. On the line the difference is zero.'))),
        chain('Dấu ≤ có luôn chỉ phía dưới?','Does ≤ always mean below?',[
          item(plane('x − y ≤ 2',[1,-1,2],false,[[0,0]],'O nằm phía trên đường y = x − 2.','O lies above y = x − 2.'),
            'Thử O được 0 ≤ 2. O nằm phía trên bờ nên con giữ phía trên.',
            'At O we get 0 ≤ 2. O lies above the line, so keep the upper side.'),
          item(plane('y ≥ x − 2',[1,-1,2],true,[[3,1],[3,4]],'Nét liền qua (3; 1), giữ cả (3; 4).','The solid line passes through (3; 1). The shading includes (3; 4).'),
            'Thật vậy, −y ≤ 2 − x. Nhân hai vế với −1 phải đổi chiều, được y ≥ x − 2.',
            'Indeed, −y ≤ 2 − x. Multiplying by −1 reverses the sign, giving y ≥ x − 2.')
        ]),
        note('myth','Nhìn riêng dấu ≤ dễ tô nhầm. Nếu b = 0 thì bờ còn thẳng đứng, hai phía là trái và phải.',
          'The sign ≤ alone can mislead you. If b = 0, the boundary is vertical and the sides are left and right.'),
        check(mc('c2','real-world',q('Giả sử mỗi bó cúc giá 12 nghìn đồng, mỗi bó hồng giá 19 nghìn. Mua x bó cúc và y bó hồng, con viết điều kiện chi không quá 95 nghìn thế nào?',
          'Suppose daisies cost 12 thousand dong a bunch and roses cost 19 thousand. For x bunches of daisies and y of roses, which condition limits spending to 95 thousand?'),0,[
          option('12x + 19y ≤ 95','Mỗi giá nhân với số bó tương ứng. Chi vừa hết vẫn được.','Multiply each price by its quantity. Spending the full amount is allowed.'),
          option('19x + 12y ≤ 95','Con xem x đếm loại hoa nào.','Check which flower x counts.'),
          option('12x + 19y < 95','Nếu vừa hết tiền, dấu này có cho phép không?','Does this sign allow spending exactly the budget?')
        ],q('Tính cả hai khoản bằng nghìn đồng rồi so tổng với số tiền có.','Use thousands of dong for both costs and compare their sum with the budget.')))
      ]},
      summary:{figure:fig(map,'S là miền nghiệm. Thử O rồi giữ phía chứa O, kể bờ khi có dấu bằng.','S is the solution region. Test O and keep its side. Include the boundary when equality is allowed.'),
        keyPoints:[item(boundary,'Thay dấu bất đẳng thức bằng dấu bằng để vẽ bờ.','Use equality to draw the boundary.'),
          item(inside,'Điểm ngoài bờ thỏa thì giữ phía chứa điểm đó.','If a point off the line works, keep its side.'),
          item(strict,'Dấu < hoặc > loại mọi điểm trên bờ.','With < or > exclude every boundary point.')],
        links:[{lesson:'m9-inequalities',note:q('Ở lớp 9 con đổi chiều dấu khi nhân với số âm. Khi cô lập y, con làm y như vậy.','In grade 9 you reversed the sign when multiplying by a negative. Isolating y works the same way.')}]},
      practice:{questions:[
        mc('p1','explain',q('Cặp nào là nghiệm của 3x + 2y < 17?','Which pair solves 3x + 2y < 17?'),1,[
          option('(3; 4)','Con có tính cả trường hợp bằng nhau không?','Did you include equality?'),
          option('(2; 5)','Thay vào được 16, nhỏ hơn giới hạn.','Substitution gives 16, below the limit.'),
          option('(4; 3)','Thử lại theo đúng thứ tự x rồi y.','Check the order of x and y.')
        ],q('Thay cả hai tọa độ rồi kiểm tra dấu so sánh.','Substitute both coordinates and check the sign.')),
        mc('p2','find-error',q('Minh tô miền 11x − y ≤ 8. Bạn vẽ bờ 11x − y = 8, giữ bờ rồi tô phía dưới. Bạn sai ở bước nào?',
          'For 11x − y ≤ 8, Minh draws 11x − y = 8, includes the line and shades below. Which step is wrong?'),2,[
          option(q('Vẽ đường bờ','Drawing the line'),'Trên bờ, hai vế có bằng nhau không?','Are the two sides equal on the boundary?'),
          option(q('Giữ lại bờ','Keeping the line'),'Xem dấu có cho phép bằng nhau không.','Check whether equality is allowed.'),
          option(q('Chọn phía tô','Choosing a side'),'O thỏa nhưng nằm phía trên đường vừa vẽ.','O satisfies the inequality but lies above the line.')
        ],q('Đổi dấu cả hai vế của −y ≤ 8 − 11x được y ≥ 11x − 8.','Negating both sides of −y ≤ 8 − 11x gives y ≥ 11x − 8.')),
        mc('p3','what-if',q('Nếu thay x + y ≥ 13 bằng x + y > 13, điểm nào bị loại khỏi miền nghiệm?',
          'If x + y ≥ 13 changes to x + y > 13, which point leaves the solution region?'),0,[
          option('(6; 7)','Tổng vừa bằng ngưỡng nên chỉ thỏa điều kiện cũ.','The sum equals the threshold, so only the old condition holds.'),
          option('(6; 8)','Tổng này có thay đổi khi đổi dấu không?','Does changing the sign change this sum?'),
          option('(5; 7)','Kiểm tra xem điểm đã thuộc miền cũ chưa.','Was the point in the old region?')
        ],q('Phần mất đi chính là đường thẳng x + y = 13.','Only the line x + y = 13 disappears.')),
        mc('p4','connect',q('Mỗi ô vuông có cạnh 1. Bờ đứng qua (7; 0). Bất phương trình nào có miền nghiệm là phần tô, không kể bờ?',
          'Each square has side 1. The vertical boundary passes through (7; 0). Which inequality gives the shaded region without its boundary?'),1,[
          option('y > 7','Khi y cố định, đường bờ có hướng nào?','Which way does a line of constant y run?'),
          option('x > 7','Mọi điểm bên phải bờ đều có hoành độ lớn hơn 7.','Every point to the right has x greater than 7.'),
          option('x ≥ 7','Nét đứt có cho phép lấy điểm trên bờ không?','Does a dashed line include boundary points?')
        ],q('Bờ đứng cố định hoành độ. Phần tô nằm bên phải, bờ vẽ nét đứt.','A vertical line fixes x. Shading is to the right of the dashed line.'),
          plane('x = 7',[-1,0,-7,true],true,[],'Bên phải đường thẳng đứng nét đứt được tô.','Shading lies to the right of a dashed vertical line.')),
        {id:'m10li-p5',type:'order',kind:'explain',prompt:q('Giả sử x kg gạo giá 18 nghìn đồng/kg và y kg đậu giá 31 nghìn đồng/kg. Con xếp các bước kiểm tra một đơn hàng với 150 nghìn đồng thế nào?',
          'Suppose x kg of rice costs 18 thousand dong per kg and y kg of beans costs 31 thousand per kg. How do you check an order against a budget of 150 thousand?'),
          items:[q('Nhân từng khối lượng với đơn giá.','Multiply each weight by its unit price.'),q('Cộng hai khoản vừa tính.','Add the two costs you found.'),q('So tổng vừa tìm với số tiền có.','Compare that total with the budget.')].map(text=>({text})),
          wrongFeedback:q('Mỗi bước cần kết quả nào của bước trước?','Which result does each step need?'),
          explain:q('Tính bằng nghìn đồng, đơn hàng vừa túi tiền khi 18x + 31y ≤ 150.','In thousands of dong, the order fits if 18x + 31y ≤ 150.')},
        {id:'m10li-p6',type:'numeric',kind:'compute',prompt:q('Giả sử con có 86 nghìn đồng. Mỗi hộp màu giá 15 nghìn, mỗi tờ bìa giá 4 nghìn. Mua 3 hộp màu thì con mua thêm được nhiều nhất mấy tờ bìa?',
          'Suppose you have 86 thousand dong. Paint costs 15 thousand per box and card costs 4 thousand per sheet. After buying 3 boxes, how many whole sheets can you afford at most?'),
          answer:10,tolerance:0,unit:q('tờ','sheets'),commonErrors:[{value:11,feedback:q('Thử tính lại tổng tiền sau khi làm tròn lên.','Check the total after rounding up.')},{value:41,feedback:q('Con vừa tìm số tiền hay số tờ?','Is this money or a number of sheets?')}],
          wrongFeedback:q('Trừ tiền màu trước rồi tính số tờ nguyên.','Subtract the cost of paint before counting whole sheets.'),
          explain:q('15 · 3 + 4y ≤ 86 nên 4y ≤ 41. Mua 10 tờ hết 40 nghìn, thêm một tờ thì thiếu tiền.','15 · 3 + 4y ≤ 86 gives 4y ≤ 41. Ten sheets cost 40 thousand. One more would exceed the budget.')}
      ]},
      apply:{intro:q('Con thử kiểm tra những giới hạn trong sinh hoạt hằng ngày.','Try checking some everyday limits.'),questions:[
        mc('a1','real-world',q('Giả sử xe chở tối đa 73 kg hàng. Thùng A nặng 9 kg, thùng B nặng 14 kg. Cặp (số thùng A; số thùng B) nào chở được?',
          'Suppose a cart holds up to 73 kg. Boxes A and B weigh 9 kg and 14 kg each. Which pair (number of A boxes; number of B boxes) fits?'),2,[
          option('(2; 4)','Cộng cả khối lượng hai thùng A vào nhé.','Include both A boxes in the total.'),
          option('(1; 5)','Sau khi xếp thùng B, xe còn chở được bao nhiêu?','How much capacity remains after loading the B boxes?'),
          option('(5; 2)','Tổng là 45 + 28 = 73 kg, vừa chạm mức tối đa.','The total is 45 + 28 = 73 kg, exactly the limit.')
        ],q('Với x thùng A, y thùng B, con kiểm tra 9x + 14y ≤ 73.','For x boxes of A and y of B, check 9x + 14y ≤ 73.')),
        mc('a2','real-world',q('Giả sử cước mỗi phút nội mạng là 600 đồng, ngoại mạng là 900 đồng. Gọi x phút nội mạng, y phút ngoại mạng. Điều kiện nào để cước dưới 27 000 đồng?',
          'Suppose calls cost 600 dong per minute within the network and 900 outside. You call for x minutes within and y outside. Which condition keeps the cost below 27,000 dong?'),0,[
          option(q('600x + 900y < 27 000','600x + 900y < 27,000'),'Từng loại phút gọi đi với đúng đơn giá và tổng phải thấp hơn mức đã cho.','Each rate matches its minutes and the total must be strictly lower.'),
          option(q('600x + 900y ≤ 27 000','600x + 900y ≤ 27,000'),'Nếu cước bằng hạn mức thì có còn là dưới mức ấy không?','Is a bill equal to the limit below it?'),
          option(q('900x + 600y < 27 000','900x + 600y < 27,000'),'Kiểm tra lại giá một phút nội mạng.','Check the rate within the network.')
        ],q('Từ “dưới” loại trường hợp vừa bằng. Mỗi khoản cước bằng đơn giá nhân số phút.','“Below” excludes equality. Each charge is the rate times the minutes.')),
        {id:'m10li-a3',type:'open',kind:'explain',prompt:q('Giả sử con có 52 nghìn đồng. Bánh giá 8 nghìn đồng/cái, sữa giá 11 nghìn đồng/hộp. Con mô tả các cách mua x cái bánh và y hộp sữa trên mặt phẳng thế nào?',
          'Suppose you have 52 thousand dong. Cakes cost 8 thousand each and milk costs 11 thousand per carton. How would you plot possible purchases of x cakes and y cartons?'),
          points:[q('Viết điều kiện về tổng tiền.','Write a condition on total cost.'),q('Chọn phía và nói có lấy bờ không.','Choose a side and decide about the line.'),q('Nêu điều kiện của số bánh và số hộp.','State the restrictions on both counts.')],
          model:q('Con cần 8x + 11y ≤ 52. Gốc O thỏa nên con giữ phía chứa O, kể cả bờ 8x + 11y = 52. Con chỉ lấy các điểm có cả hai tọa độ là số tự nhiên, kể cả 0.',
            'I need 8x + 11y ≤ 52. The origin works, so I keep its side including the line 8x + 11y = 52. Both coordinates must be nonnegative integers.'),
          explain:q('Mỗi điểm nguyên không âm trong miền ấy ứng với một cách mua.','Each point with nonnegative integer coordinates in that region represents a purchase.')}
      ],mission:q('Con chọn hai món ở nhà, giả sử giá từng món rồi vẽ ba cách mua trong cùng một ngân sách.','Pick two items at home, make up prices and plot three purchases within one budget.')},
      review:{cards:[
        review(q('Khi nào (u; v) là nghiệm?','When is (u; v) a solution?'),q('Thay x bằng u và y bằng v phải được một bất đẳng thức đúng.','Substituting u for x and v for y must give a true inequality.'),1),
        review(q('Vì sao có vô số nghiệm thực?','Why are there infinitely many real solutions?'),q('Miền nghiệm chứa cả một nửa mặt phẳng có vô số điểm.','The region contains a half-plane with infinitely many points.'),2),
        review(q('Khi nào không dùng O để chọn phía?','When is O unsuitable for choosing a side?'),q('Khi bờ qua O, con phải thử điểm khác ngoài bờ.','When the line passes through O, test another point off it.'),3),
        review(q('Dấu nào cho phép lấy bờ?','Which signs include the boundary?'),q('Dấu ≤ và ≥ cho phép hai vế bằng nhau.','Both ≤ and ≥ allow equality.'),4),
        review(q('Vì sao cần nhớ cách giải bất phương trình một ẩn?','Why recall inequalities in one variable?'),q('Khi cô lập y, con phải đổi chiều nếu chia cho số âm.','When isolating y, reverse the sign if dividing by a negative number.'),5)
      ]}
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
