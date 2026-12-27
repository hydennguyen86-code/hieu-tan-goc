(function(root){
  'use strict';
  var KL=root.KL, S=KL.svg, prefix='m11b02-';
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
  var art=KL.widgets['m11-identities/lab'].model.art;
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
    id:'m11-identities',version:1,minutes:35,
    summary:bi('Tung độ mới có bằng tổng hai tung độ riêng không?|Does the new height equal the sum of the two individual heights?'),
    terms:["công thức cộng|addition formula","góc đôi|double angle","tích thành tổng|product to sum"].map(bi),
    videos:[{kind:'video',lang:'vi',source:'VietJack THPT Official',verified:'2026-12-27',title:bi('Toán 11 Bài 2: Công thức lượng giác|Trigonometric identities (Vietnamese)'),url:'https://www.youtube.com/watch?v=w7EBXzzabtY'},
      {kind:'video',lang:'en',source:'Professor Dave Explains',verified:'2026-12-27',title:bi('Công thức cộng, nhân đôi và biến đổi tích tổng|Formulas for Trigonometric Functions: Sum/Difference, Double/Half-Angle, Prod-to-Sum/Sum-to-Prod'),url:'https://www.youtube.com/watch?v=0cB4MLhaCk0'}],
    steps:{
      hook:{scenario:bi("Giả sử ở lớp học tại Huế, con quay kim dài một đơn vị từ hướng phải lên 60° rồi thêm 60°. Tâm kim là gốc tọa độ.|Suppose in a classroom in Hue you turn a unit pointer from the right through 60° counterclockwise and then another 60°. Its pivot is the origin."),figure:image([60,'60°','arc'],"Kim sau lần quay đầu.|Pointer after the first turn."),
        prompt:bi('Tung độ mới có bằng tổng hai tung độ riêng không?|Does the new height equal the sum of the two individual heights?'),options:["Luôn bằng|Always equal","Không bằng|Not equal","Phụ thuộc tốc độ|Depends on speed"].map(bi).map(option),answer:1,
        reveal:bi("Hai lần lấy sin 60° rồi cộng cho √3, lớn hơn 1. Đầu kim không thể cao hơn một đơn vị so với tâm.|Adding sin 60° twice gives √3, greater than 1. The tip cannot rise more than one unit above its pivot.")},
      explore:{widget:'m11-identities/lab',intro:bi('Con chọn trò rồi đoán. Mỗi câu chỉ tính lần đầu.|Choose a game and predict. Only the first try counts.'),
        tasks:[task(1,'Cộng góc','Add angles'),task(2,'Nhân đôi','Double angles')]},
      why:{blocks:[
        chain("Quay tiếp một góc","Combining turns",[
          step([78,'A, B',26],"Hai bán kính đơn vị.|Two unit radii.","Hai vectơ đơn vị tạo bởi góc a và b có tích vô hướng bằng cos(a−b).|Unit vectors at angles a and b have dot product cos(a−b)."),
          step([52,'a − b','project'],"Quay cả hai tia để tia dưới trùng Ox.|Rotate both rays to align the lower one with positive x.","Tính theo tọa độ, cos(a−b) = cos a cos b + sin a sin b.|Using coordinates, cos(a−b) = cos a cos b + sin a sin b."),
          step([-26,'−b',78],"Tia thứ hai được phản xạ.|The second ray is reflected.","Thay b bằng −b, chỉ sin b đổi dấu. Vậy cos(a+b) = cos a cos b − sin a sin b.|Replace b by −b. Only sin b changes sign. Thus cos(a+b) = cos a cos b − sin a sin b."),
          step([38,'90° − a',52],"Hai góc phụ nhau.|Two complementary angles.","Dùng sin a = cos(π/2−a) suy ra sin(a±b) = sin a cos b ± cos a sin b.|Using sin a = cos(π/2−a) gives sin(a±b) = sin a cos b ± cos a sin b."),
          step([34,'y/x','project'],"Chiếu lên hai trục.|Project onto both axes.","Chia sin cho cos, ta có tan(a±b) = (tan a ± tan b)/(1 ∓ tan a tan b) khi xác định.|Divide sine by cosine. Where defined, tan(a±b) = (tan a ± tan b)/(1 ∓ tan a tan b)."),
        ]),
        myth("Công thức tan cần cos a, cos b và cos(a±b) đều khác 0. Con kiểm tra trước khi chia.","The tangent formula requires nonzero cos a, cos b and cos(a±b). Check before dividing."),
        check(ask("c1","predict","Biểu thức cos 83° cos 17° + sin 83° sin 17° rút gọn trực tiếp thành gì?|What does cos 83° cos 17° + sin 83° sin 17° simplify to directly?",[
          ["cos 100°","Dấu giữa hai tích trong công thức cos tổng là gì?|Which sign occurs in cosine of a sum?"],
          ["sin 66°","Hai tích có ghép sin với cos không?|Do the products pair sine with cosine?"],
          ["cos 66°","Dấu cộng giữa hai tích cho cos hiệu.|The plus between these products gives cosine of a difference."]
        ],2,"Góc giữa hai bán kính nhọn nên tích vô hướng phải dương.|The angle between these radii is acute so the dot product is positive.",image([83,'a, b',17],"Hai bán kính ở góc phần tư thứ nhất.|Two radii in the first quadrant."))),
        chain("Từ hai góc đến một góc","From two angles to one",[
          step([82,'2a',41],"Hai lần góc ban đầu.|Twice the initial angle.","Đặt b = a, được sin 2a = 2sin a cos a và cos 2a = cos²a − sin²a.|Set b = a to get sin 2a = 2sin a cos a and cos 2a = cos²a − sin²a."),
          step([114,'2a',57],"Góc đôi sang phần tư thứ hai.|The doubled angle reaches quadrant two.","Dùng sin²a + cos²a = 1, ta có cos 2a = 1 − 2sin²a = 2cos²a − 1.|Using sin²a + cos²a = 1 gives cos 2a = 1 − 2sin²a = 2cos²a − 1."),
          step([28,'2a',14],"Hai góc có tan xác định.|Both tangents exist.","Đặt b = a trong công thức tan tổng được tan 2a = 2tan a/(1−tan²a) nếu các biểu thức xác định.|Set b = a in tangent addition to get tan 2a = 2tan a/(1−tan²a) where defined."),
          step([108,'a + b, a − b',28],"Hai tia ứng với tổng và hiệu.|Rays for the sum and difference.","Cộng rồi trừ hai công thức cos, ta được 2cos a cos b = cos(a−b)+cos(a+b), 2sin a sin b = cos(a−b)−cos(a+b).|Adding and subtracting cosine formulas gives 2cos a cos b = cos(a−b)+cos(a+b), 2sin a sin b = cos(a−b)−cos(a+b)."),
          step([68,'a, b',40],"Một tia phân giác và một tia tạo góc bằng nửa hiệu.|Midpoint angle and half difference.","Cộng hai công thức sin được 2sin a cos b = sin(a+b)+sin(a−b). Đổi vai hai góc để có hiệu hai sin.|Adding sine formulas gives 2sin a cos b = sin(a+b)+sin(a−b). Swap the angles for a difference of sines."),
          step([108,'u, v',28],"Hai tia cách đều tia phân giác.|Two rays symmetric about their bisector.","Để đổi tổng thành tích, đặt a = (u+v)/2, b = (u−v)/2. Khi đó a+b = u, a−b = v.|To turn sums into products, set a = (u+v)/2, b = (u−v)/2. Then a+b = u, a−b = v."),
        ]),
        myth("Đừng quên hệ số 2 khi ghép hai số hạng. Thử hai góc bằng nhau để phát hiện lỗi dấu.","Keep the factor 2 when combining terms. Try equal angles to catch sign errors."),
        check(ask("c2","compute","Biết sin t = 8/17 và t là góc nhọn. Tính sin 2t.|Given sin t = 8/17 with acute t, find sin 2t.",[
          ["240/289","Cos t dương và bằng 15/17, nên nhân 2·8·15 rồi chia cho 17².|Cosine is positive at 15/17, so divide 2·8·15 by 17²."],
          ["120/289","Con dùng đủ hệ số trong công thức nhân đôi chưa?|Did you include the double-angle factor?"],
          ["−240/289","Góc gấp đôi nằm trong nửa đường tròn nào?|Which semicircle contains the doubled angle?"]
        ],0,"Đổi t thành góc phụ thì sin và cos đổi chỗ, tích vẫn thế.|A complementary angle swaps sine and cosine but preserves their product.",null)),
      ]},
      summary:{figure:map([[art(71,'a, b',19),'a − b','a − b'],[art(90,'a + b',71),'a + b','a + b'],[art(142,'2a',71),'b = a','b = a']],"Hiệu, tổng và góc đôi.","Difference, sum and double angle."),keyPoints:[
          step([128,'a − b',50],"Hai tia khác góc phần tư.|Rays in different quadrants.","Cos hiệu là tích vô hướng hai vectơ đơn vị.|Cosine of a difference is a unit-vector dot product."),
          step([96,'2a',48],"Góc đôi.|Double angle.","Đặt hai góc bằng nhau để nhân đôi.|Set equal angles to double."),
          step([103,'u, v',39],"Hai tia ứng với hai góc.|Two rays for two angles.","Dùng nửa tổng và nửa hiệu để ghép tích.|Use half sum and half difference to form products."),
      ],links:[{lesson:"m11-angles",note:bi("Đổi dấu góc giữ cos và đổi dấu sin, giúp chuyển công thức hiệu sang tổng.|Negating an angle preserves cosine and reverses sine, converting difference to sum.")}]},
      practice:{questions:[
        ask("p1","find-error","Với x = 37°, bạn viết cos(2x) = cos(x+x) = cos²x + sin²x = 1. Bước đầu tiên sai ở đâu?|At x = 37° a friend writes cos(2x) = cos(x+x) = cos²x + sin²x = 1. Which step first fails?",[
          ["Viết 2x thành x+x|Writing 2x as x+x","Hai góc bằng nhau cộng lại được gì?|What is the sum of two equal angles?"],
          ["Dùng dấu cộng giữa hai bình phương|Adding the two squares","Cos tổng cần trừ tích hai sin.|Cosine of a sum subtracts the sine product."],
          ["Tính tổng hai bình phương bằng 1|Setting the sum of squares to 1","Hãy nhớ độ dài bán kính đơn vị.|Recall the unit radius."]
        ],1,"Thử x = 90° thì cos 180° = −1, bác bỏ kết luận luôn bằng 1.|At x = 90°, cos 180° = −1 disproves the claim.",null),
        ask("p2","what-if","Nếu thay 23° bằng −23° khi khai triển sin(41°+23°), số hạng nào đổi dấu?|Replace 23° with −23° in sin(41°+23°). Which expanded term changes sign?",[
          ["Chỉ sin 41° cos 23°|Only sin 41° cos 23°","Cos có đổi dấu khi đổi 23° thành −23° không?|Does cosine reverse when 23° becomes −23°?"],
          ["Cả hai số hạng|Both products","Con xét từng thừa số có góc 23°.|Inspect each factor containing 23°."],
          ["Chỉ cos 41° sin 23°|Only cos 41° sin 23°","Sin là hàm lẻ còn cos là hàm chẵn.|Sine is odd and cosine is even."]
        ],2,"Vì vậy cộng sin(a+b) với sin(a−b) sẽ khử phần chứa sin b.|Adding sin(a+b) to sin(a−b) therefore cancels the part containing sin b.",null),
        ask("p3","connect","Hai tia tạo với Ox các góc 72° và 18°. Khi đổi tổng hai sin thành tích, cặp nào là nửa tổng rồi nửa hiệu?|Rays make angles of 72° and 18° with positive x. For the sum of sines, which pair gives half sum then half difference?",[
          ["45° và 27°|45° and 27°","Chia 90° và 54° cho 2.|Halve 90° and 54°."],
          ["90° và 54°|90° and 54°","Con đã chia đôi chưa?|Did you halve both?"],
          ["27° và 45°|27° and 45°","Đề yêu cầu thứ tự nào?|Which quantity comes first?"]
        ],0,"Cộng lại được 72°, trừ ra được 18°, đúng hai góc ban đầu.|Adding recovers 72° and subtracting recovers 18°.",image([72,'u, v',18],"Hai tia trong góc vuông.|Two rays in a right angle.")),
        numeric(bi("Biết cos x = −7/25. Tính 625·cos 2x.|Given cos x = −7/25, find 625·cos 2x."),-527,null,-576,bi("Con đã nhân đôi bình phương cos chưa?|Did you double the squared cosine?"),bi("Chọn dạng chỉ dùng cos x.|Use a form involving only cos x."),bi("Ta có 625·(2·49/625 − 1) = 98 − 625 = −527.|We get 625·(2·49/625 − 1) = 98 − 625 = −527.")),
        order(bi("Con xếp cách tính tan 75° bằng công thức cộng.|Order the steps to find tan 75° by addition."),["Tách 75° = 45° + 30°.|Split 75° = 45° + 30°.","Thay hai giá trị tan được (1 + 1/√3)/(1 − 1/√3).|Insert both tangents to get (1 + 1/√3)/(1 − 1/√3).","Nhân cả tử và mẫu với √3 rồi khử căn ở mẫu được 2 + √3.|Multiply both by √3 and rationalise to get 2 + √3."].map(bi),bi("Phải tách góc trước khi tra tan.|Split the angle before looking up tangents."),bi("Vì 75° lớn hơn 60° và nhỏ hơn 90° nên kết quả phải lớn hơn √3.|Since 75° lies between 60° and 90°, the result must exceed √3.")),
        ask("p6","connect","Tích 2sin 53° cos 29° bằng biểu thức nào?|Which expression equals 2sin 53° cos 29°?",[
          ["sin 82° − sin 24°","Góc nào đang nằm trong sin của tích?|Which angle appears in the sine factor?"],
          ["sin 82° + sin 24°","Tổng là 82° và hiệu là 24°.|The sum is 82° and the difference is 24°."],
          ["cos 82° + cos 24°","Tích ban đầu có cả sin và cos hay chỉ có cos?|Does the original product mix sine and cosine?"]
        ],1,"Đổi vị trí 53° và 29° trong tích sẽ làm sin của hiệu đổi dấu.|Swapping 53° and 29° in the product reverses the difference sine.",image([53,'a, b',29],"Hai góc nhọn khác nhau.|Two distinct acute angles.")),
      ]},
      apply:{intro:bi("Giả sử con thiết kế hình động cho câu lạc bộ toán.|Suppose you design an animation for a maths club."),questions:[
        ask("a1","real-world","Hai kim quay cùng tốc độ, cùng chiều, lệch nhau một góc cố định. Biểu thức nào luôn cho tích vô hướng hai vectơ đơn vị dọc kim có góc u, v?|Two pointers rotate at the same speed and direction with fixed separation. Which expression always gives the dot product of their unit vectors at angles u and v?",[
          ["cos(u+v)","Tổng góc có giữ nguyên khi cả hai quay không?|Is the sum fixed when both rotate?"],
          ["sin(u−v)","Nếu hai kim trùng hướng, tích vô hướng bằng bao nhiêu?|What is the dot product when aligned?"],
          ["cos(u−v)","Góc chênh lệch quyết định tích vô hướng.|Angular separation determines the dot product."]
        ],2,"Quay cả hai thêm cùng một góc không làm đổi hiệu u−v.|A common rotation leaves u−v unchanged.",null),
        ask("a2","real-world","Hai độ lệch đứng là sin 105° và sin 15° theo đơn vị ô. Tổng hai độ lệch bằng bao nhiêu?|Vertical displacements in grid units are sin 105° and sin 15°. What is their sum?",[
          ["√6/2","Tổng bằng 2sin 60° cos 45°.|The sum equals 2sin 60° cos 45°."],
          ["√6/4","Con đã tính cả hệ số ngoài tích chưa?|Did you include the outside factor?"],
          ["√3/2","Sin của tổng có bằng tổng hai sin không?|Is the sine of the sum the sum of sines?"]
        ],0,"Tổng hai độ lệch có thể lớn hơn 1 dù từng sin không vượt quá 1.|Two displacements can sum to more than 1 even though neither sine exceeds 1.",null),
        open(bi("Một điểm trên đường tròn đơn vị có cos t = 3/5, sin t = −4/5. Con tính tọa độ điểm ứng với góc 2t và kiểm tra.|A point on the unit circle has cos t = 3/5 and sin t = −4/5. Find and check the coordinates at 2t."),["Tính cả cos và sin góc đôi.|Compute both double-angle values.","Kiểm tra tổng bình phương.|Check the sum of squares."].map(bi),bi("Cos 2t = (9 − 16)/25 = −7/25, sin 2t = −24/25. Điểm là (−7/25; −24/25). Tổng bình phương bằng (49 + 576)/625 = 1.|Cos 2t = (9 − 16)/25 = −7/25 and sin 2t = −24/25. The point is (−7/25; −24/25). Squared coordinates sum to (49 + 576)/625 = 1."),bi("Cả hai tọa độ âm nên điểm mới thuộc góc phần tư thứ ba.|Both coordinates are negative, placing the point in quadrant three."))],mission:bi("Con vẽ hai bán kính rồi thử quay cả hai cùng một góc.|Draw two radii and turn both through the same angle.")},
      review:{cards:[
        flash(1,"Cos tổng dùng dấu nào giữa hai tích?|Which sign separates products in cosine addition?","Dấu trừ.|A minus sign."),
        flash(2,"sin 2a bằng gì?|What is sin 2a?","2sin a cos a"),
        flash(3,"Viết cos 2a chỉ theo sin a thế nào?|How do you write cos 2a using sine alone?","1 − 2sin²a"),
        flash(4,"Điều kiện dùng tan 2a = 2tan a/(1−tan²a)?|When can you use tan 2a = 2tan a/(1−tan²a)?","cos a ≠ 0, tan²a ≠ 1"),
        flash(5,"Ghép hai sin thành tích cần hai góc nào?|Which two angles turn a sine sum into a product?","Nửa tổng và nửa hiệu.|Half sum and half difference."),
      ]}}
  });
})(typeof window !== "undefined" ? window : globalThis);
