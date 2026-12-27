(function(root){
  'use strict';
  var KL=root.KL, S=KL.svg, prefix='m11b04-';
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
  var art=KL.widgets['m11-trig-equations/lab'].model.art;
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
    id:'m11-trig-equations',version:1,minutes:35,
    summary:bi('Một độ cao có thể ứng với hai thời điểm khác nhau trong một vòng không?|Can one height occur at two different times in a turn?'),
    terms:["phương trình lượng giác|trigonometric equation","họ nghiệm|solution family","nghiệm tổng quát|general solution"].map(bi),
    videos:[{kind:'video',lang:'vi',source:'VietJack THPT Official',verified:'2026-12-27',title:bi('Toán 11 Bài 4: Phương trình lượng giác cơ bản|Basic trigonometric equations (Vietnamese)'),url:'https://www.youtube.com/watch?v=GM0uGUP4EsU'},
      {kind:'video',lang:'en',source:'The Organic Chemistry Tutor',verified:'2026-12-27',title:bi('Giải phương trình lượng giác và viết nghiệm tổng quát|Solving Trigonometric Equations Using Identities, Multiple Angles, By Factoring, General Solution'),url:'https://www.youtube.com/watch?v=VMAMARmmDac'}],
    steps:{
      hook:{scenario:bi("Giả sử một đèn trên bánh xe ở hội chợ quay đều quanh tâm cố định. Con thấy đèn đi lên qua vạch ngang trong hình.|Suppose a light on a fairground wheel rotates uniformly around a fixed centre. You see it rise past the horizontal mark."),figure:image(['s',38,'M','one'],"Vạch ngang đi qua đèn.|A horizontal line through the light."),
        prompt:bi('Một độ cao có thể ứng với hai thời điểm khác nhau trong một vòng không?|Can one height occur at two different times in a turn?'),options:["Không bao giờ|Never","Có thể|Yes","Chỉ khi dừng|Only when stopped"].map(bi).map(option),answer:1,
        reveal:bi("Khi đi xuống, đèn qua vạch lần nữa ở phía kia. Hai điểm cùng tung độ có thể cho hai góc khác nhau.|On the way down the light meets the mark again on the other side. Two points at one height can give different angles.")},
      explore:{widget:'m11-trig-equations/lab',intro:bi('Con chọn trò rồi đoán. Mỗi câu chỉ tính lần đầu.|Choose a game and predict. Only the first try counts.'),
        tasks:[task(1,'Đếm giao điểm','Count intersections'),task(2,'Tìm góc khác','Another angle')]},
      why:{blocks:[
        chain("Đọc nghiệm trên đường tròn","Reading roots on a circle",[
          step(['s',1.17,'y > 1','level'],"Đường ngang phía trên vòng tròn.|Horizontal line above the circle.","Sin x = m cần tung độ m. Nếu |m| > 1 thì vô nghiệm, cos cũng vậy.|For sin x = m seek height m. If |m| > 1 there is no solution. Cosine has the same bound."),
          step(['s',32,'α, π − α'],"Hai điểm đối xứng qua Oy.|Two points reflected across the vertical axis.","Với k∈ℤ, sin x = sin α ⇔ x = α + 2kπ hoặc x = π−α + 2kπ.|For k∈ℤ, sin x = sin α ⇔ x = α + 2kπ or x = π−α + 2kπ."),
          step(['c',67,'α, −α'],"Cùng hoành độ.|Same horizontal coordinate.","Hai điểm cùng hoành độ đối xứng qua Ox. Do đó cos x = cos α ⇔ x = ±α + 2kπ.|Equal horizontal coordinates reflect across the horizontal axis. Thus cos x = cos α ⇔ x = ±α + 2kπ."),
          step(['s',90,'y = 1'],"Đường ngang chỉ chạm đỉnh.|Horizontal line touches the top only.","Khi m = ±1, hai họ nghiệm của sin hoặc cos trùng nhau. Con chỉ ghi một họ.|At m = ±1 the two solution families for sine or cosine coincide. Keep just one."),
        ]),
        myth("Máy tính trả một góc mẫu. Con chọn đúng chế độ độ hoặc radian, tìm mọi điểm rồi thêm các vòng quay.","A calculator returns one reference solution. Choose degrees or radians, locate all points and include full turns."),
        check(ask("c1","predict","Trong một vòng từ 0° đến dưới 360°, ngoài 74° còn góc nào có cùng sin với 74°?|In a turn from 0° up to but excluding 360°, which angle other than 74° shares the sine of 74°?",[
          ["286°","Phản xạ qua trục ngang có giữ tung độ không?|Does reflection across the horizontal axis preserve height?"],
          ["254°","Hai điểm đối nhau có cùng tung độ khác 0 không?|Can opposite points share a nonzero height?"],
          ["106°","Góc bù là 180° − 74°.|The supplementary angle is 180° − 74°."]
        ],2,"Cả hai nghiệm đều nằm ở nửa trên vì sin 74° dương.|Both solutions are in the upper half since sin 74° is positive.",image(['s',74,'74°','one'],"Một giao điểm được đánh dấu.|One intersection is marked."))),
        chain("Vì sao có lúc chỉ thêm nửa vòng?","Why sometimes add half turns?",[
          step(['t',36,'α, α + π'],"Hai đầu một đường kính xiên.|Endpoints of a tilted diameter.","Hai điểm đối nhau có cả hai tọa độ trái dấu nên cùng tỉ số khi mẫu khác 0.|Opposite points reverse both coordinates, preserving their ratio when the denominator is nonzero."),
          step(['t',-52,'x = α + kπ'],"Đường kính có hệ số góc âm.|A diameter of negative slope.","Khi xác định, tan x = tan α ⇔ x = α + kπ. Tương tự với cot, k∈ℤ.|Where defined, tan x = tan α ⇔ x = α + kπ. The same holds for cotangent, k∈ℤ."),
          step(['t',90,'x = π/2 + kπ'],"Hai điểm có hoành độ bằng 0.|Both points have zero horizontal coordinate.","Tan cần cos khác 0. Cot cần sin khác 0. Hai đầu đường kính đứng cho cot bằng 0.|Tangent requires nonzero cosine. Cotangent requires nonzero sine. A vertical diameter gives zero cotangent."),
          step(['c',120,'0 ≤ x < 2π'],"Hai điểm trên nửa trái.|Two points on the left half.","Nếu đề giới hạn x, con thế từng họ vào điều kiện, chọn k nguyên và thử lại các đầu mút.|For restricted x, apply the interval to each family, select integer k and check the endpoints."),
        ]),
        myth("Khi chia hai vế cho một số, con phải chia cả phần chứa k. Một vòng là 360° hoặc 2π rad.","When dividing both sides, divide the part containing k too. A full turn is 360° or 2π radians."),
        check(ask("c2","compute","Với k nguyên, nghiệm tổng quát của tan(2x) = tan 46° là gì?|For integer k, what is the general solution of tan(2x) = tan 46°?",[
          ["x = 23° + k·90°","Chia cả 46° và bước 180° cho 2.|Halve both 46° and the 180° step."],
          ["x = 23° + k·180°","Con đã chia bước lặp chưa?|Did you divide the repeat interval?"],
          ["x = 46° + k·90°","Thử k bằng 0 rồi nhân đôi góc.|Try k equal to 0 and double the angle."]
        ],0,"Hai nghiệm liên tiếp 23° và 113° cho hai đối số lệch đúng nửa vòng.|Consecutive solutions 23° and 113° give arguments half a turn apart.",null)),
      ]},
      summary:{figure:map([[art('s',47,'α, π − α'),'y','y'],[art('c',47,'α, −α'),'x','x'],[art('t',47,'α, α + π'),'y/x','y/x']],"Cùng tung độ, cùng hoành độ hoặc cùng tỉ số.","Same height, horizontal coordinate or ratio."),keyPoints:[
          step(['s',-24,'2kπ'],"Hai điểm dưới trục.|Two points below the axis.","Sin dùng đường ngang.|Use a horizontal line for sine."),
          step(['c',135,'2kπ'],"Hai điểm bên trái.|Two points on the left.","Cos dùng đường đứng.|Use a vertical line for cosine."),
          step(['t',-28,'kπ'],"Đường kính xiên.|Tilted diameter.","Tan và cot lặp sau nửa vòng.|Tangent and cotangent repeat after half a turn."),
      ],links:[{lesson:"m11-trig-functions",note:bi("Chu kì cho bước lặp của từng họ nghiệm.|The period gives the spacing within each solution family.")}]},
      practice:{questions:[
        ask("p1","find-error","Giải cos x = cos 58°, bạn chỉ viết x = 58° + k·360° với k nguyên. Bạn bỏ sót gì?|For cos x = cos 58° a friend gives only x = 58° + k·360° for integer k. What is missing?",[
          ["Các vòng quay âm|Negative full turns","k nguyên có nhận giá trị âm không?|Can integer k be negative?"],
          ["Góc đối qua Ox|Reflection across the x-axis","Điểm ở dưới vẫn có cùng hoành độ.|The lower point has the same horizontal coordinate."],
          ["Các vòng quay dương|Positive full turns","Thay k bằng 1 thì sao?|What happens for k equal to 1?"]
        ],1,"Góc −58° cũng là nghiệm nhưng không hơn kém 58° một số nguyên vòng.|The angle −58° also works but differs from 58° by a noninteger number of turns.",null),
        ask("p2","what-if","Nếu đổi vế phải của sin x = 0,8 thành 1,3, số nghiệm thực thay đổi thế nào?|Change the right side of sin x = 0.8 to 1.3. What happens to the real solutions?",[
          ["Còn đúng một nghiệm|Exactly one remains","Nếu có một nghiệm, thêm một vòng thì sao?|If one works, what about another turn?"],
          ["Vẫn có vô số nghiệm|Infinitely many remain","Đường ngang mới nằm ở đâu so với đỉnh?|Where is the new line relative to the top?"],
          ["Không còn nghiệm nào|No solutions remain","Giá trị 1,3 vượt mức cao nhất.|The value 1.3 exceeds the maximum."]
        ],2,"Ban đầu mỗi vòng có hai nghiệm vì 0,8 nằm giữa −1 và 1.|Initially each turn gives two solutions since 0.8 lies between −1 and 1.",null),
        ask("p3","connect","Đường thẳng trong hình chạm đường tròn tại điểm bên trái nhất. Phương trình nào mô tả đúng giao điểm đó?|The line touches the circle at its leftmost point. Which equation describes that intersection?",[
          ["cos x = −1","Hoành độ nhỏ nhất là −1.|The minimum horizontal coordinate is −1."],
          ["sin x = −1","Điểm thấp nhất nằm ở đâu?|Where is the lowest point?"],
          ["cos x = 1","Dấu hoành độ bên trái là gì?|What sign does the left side have?"]
        ],0,"Mọi góc tới đó có dạng π + 2kπ với k nguyên.|All such angles are π + 2kπ for integer k.",image(['c',180,'?'],"Đường thẳng đứng ở mép trái.|Vertical line at the left edge.")),
        numeric(bi("Trong đoạn từ 0° đến 1260° kể cả hai đầu, phương trình sin x = 0 có bao nhiêu nghiệm?|On the closed interval from 0° to 1260°, how many solutions does sin x = 0 have?"),8,null,7,bi("Con đã tính góc đầu tiên chưa?|Did you include the first angle?"),bi("Đếm các bội của nửa vòng trong đoạn.|Count multiples of a half turn in the interval."),bi("Ta có x = k·180° với k từ 0 đến 7, nên có 8 nghiệm.|We have x = k·180° with k from 0 to 7, giving 8 solutions.")),
        order(bi("Con xếp cách giải cos(3x) = 1/2 trong [0; 2π).|Order the steps for solving cos(3x) = 1/2 in [0; 2π)."),["Viết 3x = ±π/3 + 2kπ với k nguyên.|Write 3x = ±π/3 + 2kπ for integer k.","Chia cho 3 được x = ±π/9 + 2kπ/3.|Divide by 3 to get x = ±π/9 + 2kπ/3.","Lọc được π/9, 5π/9, 7π/9, 11π/9, 13π/9 và 17π/9.|Keep π/9, 5π/9, 7π/9, 11π/9, 13π/9 and 17π/9."].map(bi),bi("Con tìm họ nghiệm trước khi lọc.|Find the families before filtering."),bi("Đối số đi qua ba vòng, mỗi vòng có hai nghiệm nên phải được sáu giá trị.|The argument covers three cycles with two solutions each, giving six values.")),
        ask("p6","connect","Trong khoảng (0; π), nghiệm của 19cot x = −19 là góc nào?|In (0; π), which angle solves 19cot x = −19?",[
          ["π/4","Hai tọa độ ở đó có cùng dấu không?|Do the coordinates have the same sign there?"],
          ["3π/4","Cos và sin trái dấu, cùng độ lớn ở góc phần tư thứ hai.|In quadrant two the coordinates here have opposite signs and equal magnitude."],
          ["7π/4","Góc này thuộc khoảng đã cho không?|Is that angle in the interval?"]
        ],1,"Cộng kπ vào nghiệm này cho toàn bộ nghiệm thực khi bỏ điều kiện khoảng.|Adding kπ gives all real solutions without the interval restriction.",image(['t',135,'?'],"Đường kính có độ dốc âm.|Diameter with negative slope.")),
      ]},
      apply:{intro:bi("Giả sử một bánh xe quay đều, thời gian t tính bằng giây.|Assume a uniformly rotating wheel with time t in seconds."),questions:[
        ask("a1","real-world","Đèn trên vành đi qua một vạch ngang nằm giữa tâm và đỉnh. Con quay phim trọn một vòng, chỉ tính thời điểm đầu nếu trùng cuối. Đèn qua vạch mấy lần?|A rim light crosses a horizontal mark strictly between centre and top. Film one turn, counting the initial instant only if endpoints coincide. How many crossings?",[
          ["Một lần duy nhất|Only once","Khi đi xuống có gặp lại vạch không?|Does the descent meet the mark?"],
          ["Bốn lần tất cả|Four times","Một đường thẳng có thể cắt đường tròn tại mấy điểm?|How many points can a line meet on a circle?"],
          ["Đúng hai lần|Exactly twice","Một lần đi lên và một lần đi xuống.|Once rising and once descending."]
        ],2,"Nếu dời vạch lên đúng đỉnh thì hai giao điểm nhập thành một.|Moving the line to the top merges both points into one.",null),
        ask("a2","real-world","Độ cao đèn là h(t) = 24 + 15sin(πt/14) cm. Sau t = 0, lần đầu đèn trở về mức 24 cm là lúc nào?|Light height is h(t) = 24 + 15sin(πt/14) cm. When does it first return to 24 cm after t = 0?",[
          ["14 giây|14 seconds","Góc dương đầu tiên có sin bằng 0 là π.|The first positive angle with zero sine is π."],
          ["7 giây|7 seconds","Thế thời gian này vào, đèn có ở đỉnh không?|At this time is the light at its peak?"],
          ["28 giây|28 seconds","Phải quay hết một vòng mới về mức cũ sao?|Does returning to the same height require a full turn?"]
        ],0,"Khi trở về mức cũ lần đầu, đèn ở phía đối diện và đi xuống.|At its first return to this height the light is opposite and descending.",null),
        open(bi("Bánh khác có h(t) = 30 + 20cos(πt/12) cm. Tìm mọi thời điểm đèn cao 40 cm trong 0 ≤ t < 24 và giải thích.|Another wheel has h(t) = 30 + 20cos(πt/12) cm. Find and explain all times at height 40 cm for 0 ≤ t < 24."),["Đưa về phương trình cos.|Form the cosine equation.","Tìm đủ thời điểm trong khoảng.|Find all times in the interval."].map(bi),bi("Cần cos(πt/12) = 1/2. Trong một vòng, góc là π/3 hoặc 5π/3. Vậy t = 4 hoặc t = 20 giây.|We need cos(πt/12) = 1/2. In one turn the angles are π/3 and 5π/3. Thus t = 4 or t = 20 seconds."),bi("Hai thời điểm đối xứng qua lúc đèn thấp nhất, t = 12 giây.|The two times are symmetric about the lowest point at t = 12 seconds."))],mission:bi("Con vẽ đường tròn và thử dịch một đường ngang từ dưới lên để đếm số giao điểm.|Draw a circle and shift a horizontal line upwards to count intersections.")},
      review:{cards:[
        flash(1,"Khi nào sin x = m vô nghiệm thực?|When does sin x = m have no real solution?","Khi m ngoài [−1; 1].|When m lies outside [−1; 1]."),
        flash(2,"Hai góc cùng sin liên hệ thế nào?|How are angles with equal sine related?","Trùng nhau hoặc bù nhau sau khi bỏ vòng trọn.|Equal or supplementary modulo full turns."),
        flash(3,"Nghiệm của cos x = cos a là gì?|What solves cos x = cos a?","x = ±a + 2kπ, k∈ℤ"),
        flash(4,"Bước lặp nghiệm tan x = m là gì?|What is the solution spacing for tan x = m?","π rad"),
        flash(5,"Lọc nghiệm cần để ý gì?|What matters when filtering solutions?","Điều kiện xác định và hai đầu khoảng.|Domain and endpoint inclusion."),
      ]}}
  });
})(typeof window !== "undefined" ? window : globalThis);
