(function(root){
  'use strict';
  var KL=root.KL, S=KL.svg, prefix='m10ce-';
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
  var art=KL.widgets['m10-circle-equation/lab'].model.art;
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
    return {id:prefix+'p4',type:'numeric',kind:'compute',prompt:prompt,answer:answer,unit:unit?q(unit,unit):undefined,
      commonErrors:[{value:slip,feedback:feedback}],wrongFeedback:wrongFeedback,explain:explain};
  }
  function open(prompt,points,model,explain){
    return {id:prefix+'a3',type:'open',kind:'real-world',prompt:prompt,points:points,model:model,explain:explain};
  }

  function picture(args,alt){return fig(art(...args),alt.vi,alt.en);}
  function bi(s){const [vi,en=vi]=s.split('|');return q(vi,en);}
  function image(args,alt){return picture(args,bi(alt));}
  function step(args,alt,text){const t=bi(text);return item(image(args,alt),t.vi,t.en);}
  function ask(id,kind,text,rows,index,why,figure){
    return mc(id,kind,bi(text),figure,rows.map(([o,f])=>[bi(o),bi(f).vi,bi(f).en]),index,bi(why));
  }
  function flash(i,a,b){return review(i,bi(a),bi(b));}
  KL.registerLesson({
    id:'m10-circle-equation',version:1,minutes:35,
    summary:bi('Dây căng vạch ra đường gì?|What path does a taut string trace?'),
    terms:['tâm|centre','bán kính|radius','tiếp tuyến|tangent'].map(bi),
    videos:[{kind:'video',lang:'vi',source:'VietJack THPT Official',verified:'2026-12-27',title:bi('Toán 10 Bài 21: Đường tròn trong mặt phẳng tọa độ|Circles on the coordinate plane (Vietnamese)'),url:'https://www.youtube.com/watch?v=7g0KsKuzIXc'},
      {kind:'video',lang:'en',source:'The Organic Chemistry Tutor',verified:'2026-12-27',title:bi('Vẽ và viết phương trình đường tròn|Graphing Circles and Writing Equations of Circles In Standard Form'),url:'https://www.youtube.com/watch?v=u_39J-syjB0'}],
    steps:{
      hook:{scenario:bi('Giả sử lớp con vẽ sân chơi ở Đà Lạt. Một đầu dây buộc vào cọc, đầu kia buộc viên phấn.|Suppose your class marks a playground in Da Lat. Tie one end of a string to a peg and the other to chalk.'),
        figure:image([5,2,0,'string','I → M'],'Dây nối cọc I với phấn M.|A string joins peg I to chalk M.'),
        prompt:bi('Con giữ dây căng và đi trọn một vòng trên sân phẳng. Phấn vẽ được gì?|Keep the string taut and walk once around the peg on level ground. What does the chalk draw?'),
        options:['Cả một đĩa tròn|A whole disc','Một đường tròn|A circle','Một đường xoắn|A spiral'].map(bi).map(option),answer:1,
        reveal:bi('Dây căng giữ phấn cách cọc một khoảng cố định. Phấn chỉ vẽ vành ngoài. Muốn tô cả phần trong, con phải cho dây chùng.|The taut string keeps the chalk a fixed distance from the peg. It traces just the rim. To fill the inside, let the string go slack.')},
      explore:{widget:'m10-circle-equation/lab',intro:bi('Con chọn trò và câu rồi đoán. Mỗi câu chỉ tính lần đoán đầu.|Choose a game and case. Only the first guess counts.'),
        tasks:[task(1,'Đo dây','Measure string'),task(2,'Xét vị trí','Locate a point')]},
      why:{blocks:[
        chain('Từ dây căng đến phương trình','From string to equation',[
          step([4,3,5,'triangle','IM² = 4² + 3²'],'Hai cạnh góc vuông dài 4 và 3.|The legs measure 4 and 3.','Từ I(a; b) đến M(x; y), hai độ lệch là x − a và y − b.|From I(a; b) to M(x; y), the changes are x − a and y − b.'),
          step([-4,3,5,'radius','IM = R'],'Bán kính hướng lên trái.|A radius points up and left.','Theo Pythagore, IM = R với R > 0 tương đương (x − a)² + (y − b)² = R².|By Pythagoras, for R > 0, IM = R means exactly (x − a)² + (y − b)² = R².'),
          step([2,-1,4,'radius','IM² < R²'],'Đoạn IM chưa chạm vành.|IM stops short of the rim.','Bình phương giữ thứ tự các độ dài. IM² nhỏ hơn R² thì M ở trong, lớn hơn thì ở ngoài.|Squaring preserves length order. If IM² is below R², M lies inside. If it is above, M lies outside.')]),
        myth('Độ lệch có thể âm. Con bình phương từng độ lệch rồi mới cộng.','A change can be negative. Square each change before adding.'),
        check(ask('c1','predict','Tâm I(7; −6). Điểm nào cách I cùng một khoảng như A(10; −2)?|The centre is I(7; −6). Which point is as far from I as A(10; −2)?',[
          ['(10; 2)','Con so hai độ lệch dọc nhé.|Compare the vertical changes.'],
          ['(4; −6)','Có còn độ lệch dọc nào không?|Is there any vertical change?'],
          ['(3; −3)','Hai độ lệch mới là −4 và 3.|The new changes are −4 and 3.']],2,'Đổi chỗ hai độ lệch và đổi dấu một số vẫn giữ tổng bình phương.|Swapping the changes and reversing one sign preserves the sum of squares.')),
        chain('Khi nào có đường tròn?','When is there a circle?',[
          step([0,5,5,'radius','c = a² + b² − R²'],'Bán kính thẳng đứng.|A vertical radius.','Khai triển được x² + y² − 2ax − 2by + c = 0, với c = a² + b² − R².|Expand to get x² + y² − 2ax − 2by + c = 0, where c = a² + b² − R².'),
          step([0,0,0,'single','R² = 0'],'Chỉ còn tâm.|Only the centre remains.','Gom thành hai bình phương, con cần a² + b² − c > 0 để có bán kính dương.|Complete both squares. A positive radius requires a² + b² − c > 0.'),
          step([5,0,5,'tangent','IM ⟂ d'],'Đường d thẳng đứng qua đầu bán kính.|Vertical line d passes through the radius endpoint.','Tại M trên đường tròn, tiếp tuyến vuông góc IM vì mọi điểm khác trên nó đều xa I hơn.|At M on the circle the tangent is perpendicular to IM. Every other point on that line is farther from I.'),
          step([-5,0,5,'tangent','n = (u − a; v − b)'],'Tiếp tuyến bên trái.|A tangent on the left.','Với M(u; v), lấy vectơ IM làm pháp tuyến, được (u−a)(x−u) + (v−b)(y−v) = 0.|At M(u; v), use IM as normal to get (u−a)(x−u) + (v−b)(y−v) = 0.')]),
        myth('Nếu a² + b² − c âm thì không có điểm nào. Nếu bằng 0 thì chỉ có tâm.','If a² + b² − c is negative, there are no points. Zero gives only the centre.'),
        check(ask('c2','compute','Đường tròn tâm (−8; 3), bán kính 7 có phương trình nào?|Which equation gives centre (−8; 3) and radius 7?',[
          ['(x + 8)² + (y − 3)² = 49','Thay tâm vào thì vế trái bằng 0.|The centre makes the left side zero.'],
          ['(x − 8)² + (y + 3)² = 49','Cặp số nào làm hai ngoặc bằng 0?|Which pair makes both brackets zero?'],
          ['(x + 8)² + (y − 3)² = 7','Vế trái đo độ dài hay bình phương độ dài?|Does the left side measure length or squared length?']],0,'Đi sang phải 7 đơn vị từ tâm được (−1; 3), thỏa phương trình.|Move 7 units right from the centre to (−1; 3). It satisfies the equation.',image([-7,0,7,'radius','R = 7'],'Bán kính nằm ngang.|A horizontal radius.')))]},
      summary:{figure:map([[art(3,4,5,'triangle','IM² = R²'),'I → M','I → M'],[art(5,0,5,'tangent','IM ⟂ d'),'M ∈ (I; R)','M ∈ (I; R)']],'Từ bán kính đến tiếp tuyến.','From radius to tangent.'),
        keyPoints:[step([3,-4,5,'radius','IM = R'],'Bán kính xiên.|A sloping radius.','Các điểm trên vành cách đều tâm.|All rim points are equally far from the centre.'),
          step([-4,-3,4,'radius','IM² > R²'],'Điểm ngoài.|An exterior point.','So bình phương khoảng cách với R².|Compare squared distance with R².'),
          step([-4,0,4,'tangent','IM ⟂ d'],'Đường tiếp xúc tại M.|The line touches at M.','Bán kính tại tiếp điểm vuông góc với tiếp tuyến.|The radius at the contact point is perpendicular to the tangent.')],
        links:[{lesson:'m10-line-positions',note:bi('Từ tâm đến tiếp tuyến, đoạn vuông góc dài bằng bán kính.|The perpendicular distance from the centre to a tangent equals the radius.')}]},
      practice:{questions:[
        ask('p1','find-error','Bạn đọc (x − 9)² + (y + 4)² = 36, ghi tâm (9; −4), bán kính 36, đường kính gấp đôi bán kính. Sai ở đâu?|For (x − 9)² + (y + 4)² = 36 a friend writes centre (9; −4), radius 36, diameter twice the radius. Which step is wrong?',[
          ['Đọc tọa độ tâm|Reading the centre','Thử thay tọa độ vào hai ngoặc.|Substitute in both brackets.'],
          ['Đọc bán kính|Reading the radius','Con cần lấy căn bậc hai của 36.|Take the square root of 36.'],
          ['Liên hệ hai độ dài|Relating the lengths','Đường kính gồm mấy bán kính?|How many radii span a diameter?']],1,'Bán kính là 6 nên đường kính là 12.|The radius is 6 so the diameter is 12.',image([0,6,6,'diameter','A — I — B'],'Đường kính thẳng đứng.|Vertical diameter.')),
        ask('p2','what-if','Nếu tăng gấp ba bán kính mà giữ nguyên tâm thì vế phải của IM² = R² thay đổi thế nào?|If the radius triples with the centre fixed, how does the right side of IM² = R² change?',[
          ['Gấp 3 lần|Grows by a factor of 3','Con đã bình phương hệ số chưa?|Did you square the factor?'],
          ['Gấp 6 lần|Grows by a factor of 6','Bình phương có phải nhân đôi không?|Does squaring mean doubling?'],
          ['Gấp 9 lần|Grows by a factor of 9','(3R)² = 9R².|(3R)² = 9R².']],2,'Mỗi độ lệch từ tâm đến điểm tương ứng cũng gấp ba.|Both changes from the centre to the corresponding point triple.'),
        ask('p3','connect','A và B là hai đầu đường kính. Với A(−19; 2), B(15; 2), khoảng cách từ tâm đến A là bao nhiêu?|A and B are diameter endpoints. For A(−19; 2), B(15; 2), how far is A from the centre?',[
          ['17','Tâm chia đôi đoạn dài 34.|The centre halves a segment of length 34.'],
          ['34','Con đang đo cả đoạn nào?|Which whole segment did you measure?'],
          ['19','Tâm có nằm trên Oy không?|Is the centre on the vertical axis?']],0,'Trung điểm là (−2; 2), không phải gốc tọa độ.|The midpoint is (−2; 2), away from the origin.',image([17,0,17,'diameter','A — I — B'],'Đường kính nằm ngang.|A horizontal diameter.')),
        numeric(bi('Tìm bán kính của đường tròn x² + y² − 12x + 16y − 21 = 0.|Find the radius of x² + y² − 12x + 16y − 21 = 0.'),11,null,121,bi('Con vừa tính bình phương độ dài nào?|Which length did you just square?'),bi('Con thêm cùng một lượng vào hai vế để tạo hai bình phương.|Add equal amounts to both sides to complete both squares.'),bi('Ta có (x − 6)² + (y + 8)² = 21 + 36 + 64 = 121, nên R = 11.|We get (x − 6)² + (y + 8)² = 21 + 36 + 64 = 121, so R = 11.')),
        order(bi('Con xếp cách xét x² + y² − 4x − 6y + 18 = 0 có cho đường tròn không.|Order the steps to test whether x² + y² − 4x − 6y + 18 = 0 gives a circle.'),['Chuyển 18 sang phải được −18.|Move 18 to the right to get −18.','Cộng 4 + 9 vào hai vế được (x − 2)² + (y − 3)² = −5.|Add 4 + 9 to both sides to get (x − 2)² + (y − 3)² = −5.','Vế phải âm nên không có đường tròn.|The right side is negative so there is no circle.'].map(bi),bi('Dòng nào dùng kết quả của dòng trước?|Which line needs the previous result?'),bi('Tổng hai bình phương thực luôn không âm.|A sum of two real squares is always nonnegative.')),
        ask('p6','connect','Đường tròn tâm I(23; 1) đi qua M(25; 4). Tiếp tuyến tại M có phương trình nào?|A circle centred at I(23; 1) passes through M(25; 4). Which line is tangent at M?',[
          ['3x − 2y = 67','Đường này có đi qua cả I không?|Does this line also pass through I?'],
          ['2x + 3y = 62','Pháp tuyến (2; 3) và 2·25 + 3·4 = 62.|The normal is (2; 3) and 2·25 + 3·4 = 62.'],
          ['2x + 3y = 49','Thay M vào hai vế nhé.|Test M on both sides.']],1,'Khoảng cách từ I đến đường là 13/√13 = √13, bằng IM.|The distance from I is 13/√13 = √13, equal to IM.',image([2,3,Math.sqrt(13),'radius','I → M'],'M nằm trên vành phía trên bên phải.|M is on the upper right arc.'))]},
      apply:{intro:bi('Giả sử mỗi ô trên bản đồ công viên dài 1 m.|Suppose each grid square on a park map is 1 m wide.'),questions:[
        ask('a1','real-world','Hai cọc đèn cách đài phun lần lượt 18 m và 20 m. Con muốn vẽ một vòng tròn tâm ở đài phun qua cả hai cọc. Cách nào hợp lí?|Lamp posts are 18 m and 20 m from a fountain. You want one circle centred there through both. What makes sense?',[
          ['Chọn dây dài 19 m|Use a 19 m string','Độ dài trung bình có trùng độ dài nào không?|Does the average match either distance?'],
          ['Chọn dây dài 20 m|Use a 20 m string','Cọc gần hơn nằm ở đâu?|Where is the nearer post?'],
          ['Dời một cọc đèn|Move one lamp post','Hai khoảng cách cần bằng nhau.|The distances must agree.']],2,'Chẳng hạn, dời cọc gần ra xa thêm 2 m dọc theo bán kính.|For example, move the nearer post 2 m farther out along its radius.',image([18,0,0,'string','18 m'],'Dây tới cọc gần.|String to the nearer post.')),
        ask('a2','real-world','Vòi ở (−2; 5) tưới đều trong phạm vi 9 m kể cả mép. Cây ở (4; 12) nằm ở đâu?|A sprinkler at (−2; 5) waters up to 9 m in every direction, including the rim. Where is the tree at (4; 12)?',[
          ['Ngoài vùng tưới|Outside the zone','6² + 7² = 85 lớn hơn 81.|6² + 7² = 85 exceeds 81.'],
          ['Ngay trên mép|Right on the rim','Hai bình phương có bằng nhau hẳn không?|Are the squares exactly equal?'],
          ['Trong hẳn vùng tưới|Strictly inside the zone','Con đã tính cả hai độ lệch chưa?|Did you use both changes?']],0,'Làm tròn √85 đến mét trước khi so có thể khiến con tưởng cây vừa đủ nước.|Rounding √85 to whole metres before comparing can make the tree seem within reach.'),
        open(bi('Bồn hoa tròn tâm (−3; 2), bán kính 5 m. Con kẻ lối đi thẳng chỉ chạm bồn tại (−3; 7). Viết phương trình và giải thích.|A circular flower bed has centre (−3; 2) and radius 5 m. Give and justify a straight path touching it only at (−3; 7).'),['Kiểm tra tiếp điểm.|Check the contact point.','Dùng hướng bán kính để tìm lối đi.|Use the radius direction to find the path.'].map(bi),bi('Điểm đã cho ở trên tâm 5 m nên thuộc vành. Bán kính thẳng đứng nên lối đi nằm ngang, có phương trình y = 7.|The point is 5 m above the centre, on the rim. The vertical radius makes the path horizontal, so y = 7.'),bi('Thay y = 7 vào phương trình đường tròn chỉ được x = −3.|Substituting y = 7 in the circle equation gives only x = −3.'))],
        mission:bi('Con vẽ một đường tròn trên giấy ô vuông rồi thử tìm hai điểm nguyên trên vành.|Draw a circle on grid paper and try to find two points with integer coordinates on its rim.')},
      review:{cards:[
        flash(1,'Tâm I(a; b), bán kính R > 0 cho phương trình nào?|What is the equation for centre I(a; b) and radius R > 0?','(x − a)² + (y − b)² = R²'),
        flash(2,'Vì sao có hai bình phương?|Why two squares?','Áp dụng Pythagore cho hai độ lệch.|Apply Pythagoras to the two changes.'),
        flash(3,'Khi nào x² + y² − 2ax − 2by + c = 0 cho đường tròn?|When does x² + y² − 2ax − 2by + c = 0 give a circle?','a² + b² − c > 0'),
        flash(4,'M ở trong khi nào?|When is M inside?','IM² < R²'),
        flash(5,'Tại tiếp điểm M, vectơ nào là pháp tuyến?|Which vector is normal at contact point M?','Vectơ IM từ tâm đến M.|Vector IM from the centre to M.')]}}
  });
})(typeof window !== 'undefined' ? window : globalThis);
