/* Nguồn tham khảo: mục lục HTG Toán 10 tập hai, chương VII, bài 20 (27/12/2026).
 * Khung nội bộ p8-bike-gears và m10-dot-product v1. Hình, câu hỏi tự soạn.
 * Dùng kỹ năng đã có và hình theo dữ kiện riêng, không dùng câu sinh, PhET hay nguồn ngoài. */
(function(root){
  'use strict';
  var KL=root.KL, S=KL.svg, prefix='m10lp-';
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
  var art=KL.widgets['m10-line-positions/lab'].model.art;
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
  KL.registerLesson({
    id:'m10-line-positions',version:1,minutes:35,
    summary:q("Đi chéo qua bãi cỏ có ngắn hơn đi vuông góc với đường không?", "Is a diagonal walk shorter than walking perpendicular to the road?"),
    terms:[q("góc giữa hai đường thẳng", "angle between lines"),
        q("khoảng cách", "distance"),
        q("chân đường vuông góc", "foot of a perpendicular")],
    videos:[{kind:'video',lang:'vi',source:'VietJack THPT Official',verified:'2026-12-27',title:q('Toán 10 Bài 20: Vị trí tương đối giữa hai đường thẳng. Góc và khoảng cách','Relative positions of lines, angles and distance (Vietnamese)'),url:'https://www.youtube.com/watch?v=OyjU2b4MVk8'},
      {kind:'video',lang:'en',source:'Khan Academy India - English',verified:'2026-12-27',title:q('Góc giữa hai đường thẳng (tiếng Anh)','Angle between two lines'),url:'https://www.youtube.com/watch?v=Avi64_tyr0o'}],
    steps:{
      hook:{scenario:q("Giả sử nhà H ở gần một con đường thẳng tại Huế. Con có thể đi bộ qua bãi cỏ trống đến bất cứ điểm nào trên đường.", "Suppose house H is near a straight road in Hue. You can cross an open lawn to any point on the road."),figure:picture([-2,3,'home'], q("Nhà H nằm phía trên đường ngang.", "House H lies above a horizontal road.")),
        prompt:q("Đi chéo qua bãi cỏ có ngắn hơn đi vuông góc với đường không?", "Is a diagonal walk shorter than walking perpendicular to the road?"),options:[q("Ngắn hơn", "Shorter"),
        q("Dài hơn", "Longer"),
        q("Dài bằng nhau", "The same length")].map(option),answer:1,reveal:q("Đi chéo là đi theo cạnh huyền. Cạnh huyền luôn dài hơn cạnh góc vuông nối nhà với đường.", "A diagonal route follows the hypotenuse. It is longer than the perpendicular leg from the house to the road.")},
      explore:{widget:'m10-line-positions/lab',intro:q('Con chọn trò, chọn câu rồi đoán. Mỗi câu chỉ tính lần đoán đầu.','Choose a game and a case, then predict. Only the first guess counts.'),
        tasks:[task(1,"So hai đường","Compare lines"),
        task(2,"Đo đoạn ngắn nhất","Measure the shortest path")]},
      why:{blocks:[
        chain("Khi nào hai đường gặp nhau?","When do lines meet?",[
          item(picture([1,1,'pair'], q("Đường xiên cắt trục ngang.", "A sloping line crosses the horizontal axis.")), "Hai pháp tuyến không cùng phương thì hai đường cắt nhau. Giải hệ để tìm giao điểm.", "Nonparallel normals mean the lines intersect once. Solve the system to find the intersection."),
          item(picture([0,3,'pair'], q("Hai đường ngang cách nhau ba ô.", "Horizontal lines three squares apart.")), "Nếu hai pháp tuyến cùng phương, con nhân một phương trình để hai cặp hệ số của x, y trùng nhau.", "For parallel normals, scale one equation to match the coefficients of x and y."),
          item(picture([0,0,'pair'], q("Hai nét cùng nằm trên Ox.", "Both strokes lie on the x-axis.")), "Khi ấy, hằng số bằng nhau thì hai đường trùng nhau, khác nhau thì song song.", "Then equal constants mean coincident lines. Different constants mean distinct parallel lines.")]),
        myth("Đừng chia cho hệ số có thể bằng 0. Với hai pháp tuyến (a; b), (c; d), con kiểm tra ad = bc.","Avoid dividing by a coefficient that might be zero. For normals (a; b), (c; d), test ad = bc."),
        check(mc('c1','predict',q("Hai đường có pháp tuyến (8; 3) và (−6; 16). Chúng gặp nhau thế nào?", "How do lines with normals (8; 3) and (−6; 16) meet?"), picture([[[8,3],[-6,16]],0,'arrows'], q("Hai mũi tên chung gốc.", "Two arrows share a tail.")), [
          [q("Trùng nhau", "Coincide"), "Hai pháp tuyến có tỉ lệ không?", "Are the normals proportional?"],
          [q("Cắt nhau theo góc nhọn", "Meet at an acute angle"), "Con tính lại tổng hai tích nhé.", "Recheck the sum of products."],
          [q("Cắt nhau vuông góc", "Meet at right angles"), "Hai tích −48 và 48 triệt tiêu nhau.", "The products −48 and 48 cancel."]], 2, q("Quay cả hai pháp tuyến một góc vuông cho hai chỉ phương vẫn vuông góc.", "A quarter turn of both normals gives perpendicular directions too."))),
        chain("Đo góc và khoảng cách bằng cách nào?","How do we measure angles and distances?",[
          item(picture([1,0,'norm'], q("Hai mũi tên vuông góc với hai đường tương ứng.", "Each arrow is perpendicular to its own line.")), "Quay cả hai đường 90° giữ nguyên góc. Với hai pháp tuyến u, v, cos φ = |u·v|/(|u||v|).", "Turning both lines 90° preserves their angle. For normals u and v, cos φ = |u·v|/(|u||v|)."),
          item(picture([-1,0,'norm'], q("Góc nhỏ nằm giữa hai tia phía bên trái.", "The smaller angle lies between the two left rays.")), "Chọn 0° ≤ φ ≤ 90°. Hai đường vuông góc khi và chỉ khi u·v = 0.", "Take 0° ≤ φ ≤ 90°. The lines are perpendicular exactly when u·v = 0."),
          item(picture([-2,3,'distance'], q("Đoạn thẳng đứng nối nhà với đường.", "A vertical segment joins house and road.")), "Chiếu vectơ từ đường ax+by+c=0 đến H(h; k) lên pháp tuyến đơn vị, được khoảng cách |ah+bk+c|/√(a²+b²).", "Project the vector from the line to H(h; k) onto its normal. For ax+by+c=0 the distance is |ah+bk+c|/√(a²+b²).")]),
        myth("Nếu nhân đôi phương trình, cả tử và mẫu cùng gấp đôi. Bỏ mẫu thì cùng một đường lại cho hai khoảng cách.","Doubling the equation doubles both numerator and denominator. Without the denominator the same road would give two distances."),
        check(mc('c2','compute',q("Hai pháp tuyến (−7; 0) và (9; 9) cho góc nào giữa hai đường?", "What angle between lines follows from normals (−7; 0) and (9; 9)?"), picture([[[-7,0],[9,9]],0,'arrows'], q("Hai pháp tuyến chung gốc.", "Two normals share a tail.")), [
          [q("45°", "45°"), "Trị tuyệt đối của côsin là 1/√2.", "The absolute cosine is 1/√2."],
          [q("135°", "135°"), "Con đang đo góc giữa vectơ hay giữa đường?", "Are you measuring vectors or lines?"],
          [q("90°", "90°"), "Tích vô hướng có bằng 0 không?", "Is the dot product zero?"]], 0, q("Đảo hướng một pháp tuyến làm tích vô hướng đổi dấu nhưng đường vẫn thế.", "Reversing one normal changes the dot product sign but leaves the line unchanged.")))
      ]},
      summary:{figure:map([[art(...[0,2,'pair']),"a·d = b·c","a·d = b·c"],
        [art(...[1,0,'norm']),"u·v = 0 ⇔ φ = 90°","u·v = 0 ⇔ φ = 90°"],
        [art(...[1,-3,'distance']),"H ⇒ d(H, Δ)","H ⇒ d(H, Δ)"]],
        "Pháp tuyến cùng phương thì xét thêm hằng số. Dùng trị tuyệt đối để loại góc tù. Đo dọc theo pháp tuyến đơn vị.","For parallel normals, check constants too. Use the absolute value to exclude obtuse angles. Measure along a unit normal."),
        keyPoints:[item(picture([0,2,'pair'], q("a·d = b·c", "a·d = b·c")), "Pháp tuyến cùng phương thì xét thêm hằng số.", "For parallel normals, check constants too."),
        item(picture([1,0,'norm'], q("u·v = 0 ⇔ φ = 90°", "u·v = 0 ⇔ φ = 90°")), "Dùng trị tuyệt đối để loại góc tù.", "Use the absolute value to exclude obtuse angles."),
        item(picture([1,-3,'distance'], q("H ⇒ d(H, Δ)", "H ⇒ d(H, Δ)")), "Đo dọc theo pháp tuyến đơn vị.", "Measure along a unit normal.")],
        links:[{lesson:'m10-line-equation',note:q("Đọc pháp tuyến từ hai hệ số của x và y.", "Read the normal from the x and y coefficients.")},
        {lesson:'m10-dot-product',note:q("Tích vô hướng giúp tìm côsin của góc.", "The dot product gives the cosine of the angle.")}]},
      practice:{questions:[
        mc('p1','find-error',q("Bạn bảo 5x − 2y = 11 và 15x − 6y = 31 trùng nhau vì hai vế trái tỉ lệ. Bạn bỏ sót gì?", "A friend says 5x − 2y = 11 and 15x − 6y = 31 coincide because their left sides are proportional. What was overlooked?"), picture([0,0,'first'], q("Đường thứ nhất cắt Ox bên phải O.", "The first line crosses the positive x-axis.")), [
          [q("So hệ số x", "Compare x terms"), "Bạn đã xét cả vế trái.", "The entire left side was checked."],
          [q("So hai vế phải", "Compare the two constants"), "Nhân 11 với 3 không được 31.", "Multiplying 11 by 3 does not give 31."],
          [q("So hệ số của y", "Compare y coefficients"), "Hệ số này ở vế nào?", "Which side contains this coefficient?"]], 1, q("Trừ ba lần phương trình đầu khỏi phương trình sau cho mâu thuẫn.", "Subtracting three times the first equation from the second gives a contradiction.")),
        mc('p2','what-if',q("Nếu đổi hằng số m trong 13x + y = m, số giao điểm với x − y = 8 thay đổi thế nào?", "If m varies in 13x + y = m, what happens to the number of intersections with x − y = 8?"), null, [
          [q("Có lúc không còn điểm nào", "Sometimes there are none"), "Hai đường có thể song song không?", "Could the lines be parallel?"],
          [q("Có lúc có vô số điểm", "Sometimes infinitely many"), "Đổi m có làm đổi hướng không?", "Does changing m affect direction?"],
          [q("Luôn có đúng một điểm", "Always exactly one point"), "Hai pháp tuyến không cùng phương.", "The normals are not parallel."]], 2, q("Cộng hai phương trình được 14x = m + 8, luôn tìm được duy nhất x rồi y.", "Adding gives 14x = m + 8, fixing x and then y uniquely.")),
        mc('p3','connect',q("Hình có hai đường ngang. Cặp pháp tuyến nào phù hợp?", "The diagram shows two horizontal lines. Which normals fit?"), picture([0,-2,'pair'], q("Hai đường ngang riêng biệt.", "Two separate horizontal lines.")), [
          [q("(0; 8), (0; −5)", "(0; 8), (0; −5)"), "Cả hai mũi tên đều thẳng đứng.", "Both arrows are vertical."],
          [q("(8; 0), (−5; 0)", "(8; 0), (−5; 0)"), "Mũi tên nằm ngang có vuông góc với đường không?", "Is a horizontal arrow perpendicular to the line?"],
          [q("(0; 8), (−5; 0)", "(0; 8), (−5; 0)"), "Con kiểm tra hướng của mũi tên thứ hai.", "Check the second arrow."]], 0, q("Hai pháp tuyến không cần dài bằng nhau.", "Normals need not have equal lengths.")),
        numeric(q("Giả sử mỗi đơn vị dài 1 m. Nhà (6; 8) cách đường 3x + 4y + 15 = 0 bao nhiêu mét?", "Suppose one unit is 1 m. How many metres separate (6; 8) from 3x + 4y + 15 = 0?"), 13, "m", 65, q("Con còn phải tính độ dài pháp tuyến.", "You still need the normal length."), q("Thay tọa độ rồi chuẩn hóa pháp tuyến.", "Substitute and normalise the normal."), q("|18 + 32 + 15| : √(9 + 16) = 65 : 5 = 13 m.", "The distance is |18 + 32 + 15| ÷ √(9 + 16) = 65 ÷ 5 = 13 m.")),
        order(q("Con xếp các bước tìm góc từ hai phương trình tổng quát.", "Order the steps for finding the angle from two general equations."), [q("Đọc hai pháp tuyến.", "Read the two normals."), q("Từ hai vectơ, tính côsin của góc giữa hai đường.", "Use the vectors to compute the cosine of the line angle."), q("Từ côsin, tìm góc trong khoảng từ 0° đến 90° kể cả hai đầu.", "Use the cosine to find an angle from 0° through 90° inclusive.")], q("Con cần đại lượng nào để tra góc?", "What do you need to look up the angle?"), q("Lấy trị tuyệt đối trước khi tìm góc để không nhận góc tù.", "Take the absolute value before finding the angle to avoid an obtuse result.")),
        mc('p6','connect',q("Cho H(2; −8) và đường y = 7. Chân đường vuông góc từ H là điểm nào?", "Given H(2; −8) and y = 7, which point is the perpendicular foot?"), picture([7,-8,'far'], q("H nằm dưới đường.", "H is below the line.")), [
          [q("(7; −8)", "(7; −8)"), "Điểm này có thuộc đường không?", "Is this point on the line?"],
          [q("(2; 7)", "(2; 7)"), "Đoạn vuông góc thẳng đứng nên hoành độ giữ nguyên.", "The perpendicular is vertical so x stays fixed."],
          [q("(−2; 7)", "(−2; 7)"), "Dời thẳng đứng có đổi dấu hoành độ không?", "Does moving vertically reverse x?"]], 1, q("Mọi điểm khác trên đường đều tạo thêm độ lệch ngang.", "Any other point on the line adds a horizontal displacement."))]},
      apply:{intro:q("Giả sử các đường trên bản đồ đều thẳng, mỗi đơn vị dài một mét.", "Assume straight roads and a scale of one metre per unit."),questions:[
        mc('a1','real-world',q("Hai tuyến xe chạy theo x = 12 và y = −7. Bản đồ nên đánh dấu gì?", "Bus routes follow x = 12 and y = −7. What should the map show?"), picture([0,0,'vertical'], q("Tuyến thứ nhất thẳng đứng.", "The first route is vertical.")), [
          [q("Hai tuyến song song", "Two parallel routes"), "Một tuyến giữ x, tuyến kia giữ y.", "One fixes x and the other fixes y."],
          [q("Một đoạn chạy chung", "One shared stretch"), "Có nhiều điểm thỏa cả hai điều kiện không?", "Do many points satisfy both?"],
          [q("Một ngã tư vuông góc", "A right-angle crossing"), "Một tuyến dọc, một tuyến ngang.", "One is vertical and the other horizontal."]], 2, q("Giao điểm có hoành độ 12 và tung độ −7.", "The crossing has x-coordinate 12 and y-coordinate −7.")),
        mc('a2','real-world',q("Từ kho (2; 9), cần kéo dây thẳng tới đường 6x + 8y = 4. Cuộn ngắn nhất đủ dùng dài bao nhiêu, bỏ qua phần nối?", "Run a straight cable from (2; 9) to 6x + 8y = 4. Which is the shortest sufficient roll, ignoring connections?"), null, [
          [q("8 m", "8 m"), "Độ dài tối thiểu là |12 + 72 − 4| : 10.", "The minimum length is |12 + 72 − 4| ÷ 10."],
          [q("7 m", "7 m"), "Thử so với độ dài hình chiếu lên pháp tuyến.", "Compare with the projection length along the normal."],
          [q("80 m", "80 m"), "Pháp tuyến đã dài một đơn vị chưa?", "Is the normal a unit vector?"]], 0, q("Kéo dây chếch đi sẽ cần cuộn dài hơn.", "An oblique cable needs a longer roll.")),
        open(q("Từ nhà (2; 1), con chọn đường x = −4 hay y = 5 để đi bộ ít nhất qua sân trống? Giải thích.", "From home (2; 1), choose x = −4 or y = 5 for the shortest walk across an open yard. Explain."), [q("Tính hai khoảng cách.", "Find both distances."), q("So sánh rồi chọn đường.", "Compare and choose.")], q("Đến x = −4 mất 6 m, đến y = 5 mất 4 m. Con chọn y = 5.", "To x = −4 it is 6 m, and to y = 5 it is 4 m. Choose y = 5."), q("Chân đường vuông góc trên đường đã chọn là (2; 5).", "The perpendicular foot on the chosen road is (2; 5)."))],mission:q("Con dùng góc vuông của tờ giấy để tìm đường ngắn nhất từ một chấm đến mép bàn thẳng.", "Use a paper corner to find the shortest path from a dot to a straight table edge.")},
      review:{cards:[
        review(1,q("Khi nào hai đường cắt nhau tại đúng một điểm?", "When do lines intersect once?"),
        q("Khi hai pháp tuyến không cùng phương.", "When their normals are not parallel.")),
        review(2,q("Khi nào hai phương trình cho cùng một đường?", "When do equations describe the same line?"),
        q("Khi cả ba hệ số cùng nhân với một số khác 0.", "When all three coefficients scale by one nonzero factor.")),
        review(3,q("Góc giữa hai đường trùng nhau bằng bao nhiêu?", "What angle do coincident lines form?"),
        q("0°", "0°")),
        review(4,q("Dấu hiệu vuông góc là gì?", "How do you test perpendicularity?"),
        q("Tích vô hướng hai pháp tuyến bằng 0.", "The normals have zero dot product.")),
        review(5,q("Vì sao phải chia cho độ dài pháp tuyến?", "Why divide by the normal length?"),
        q("Để đo theo vectơ đơn vị.", "To measure along a unit vector."))]}
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

