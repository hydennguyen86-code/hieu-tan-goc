(function(root){
  'use strict';
  var KL=root.KL, S=KL.svg, prefix='m11b17-';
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
  var art=KL.widgets['m11-continuity/lab'].model.art;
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
    id:'m11-continuity',version:1,minutes:35,
    summary:bi('Chỉ dời chấm đặc có nối liền được đồ thị này không?|Can moving just the filled dot make this graph continuous?'),
    terms:["Liên tục tại một điểm|Continuous at a point","Gián đoạn|Discontinuity","Định lí giá trị trung gian|Intermediate value theorem"].map(bi),
    videos:[{kind:'video',lang:'vi',source:'VietJack THPT Official',verified:'2026-12-28',title:bi('Toán 11 Bài 17: Hàm số liên tục|Continuous functions (Vietnamese)'),url:'https://www.youtube.com/watch?v=S5u9TwlLZ3w'},
      {kind:'video',lang:'en',source:'The Organic Chemistry Tutor',verified:'2026-12-28',title:bi('Liên tục và các kiểu gián đoạn|Continuity Basic Introduction, Point, Infinite, & Jump Discontinuity, Removable & Nonremovable'),url:'https://www.youtube.com/watch?v=joewRl1CTL8'}],
    steps:{
      hook:{scenario:bi("Giả sử trên sơ đồ hai nhánh tiến về 4 khi x đến 2 nhưng f(2) = 7.|Suppose both branches in the sketch approach 4 as x approaches 2 but f(2) = 7."),figure:image([2,4,4,7],"Lỗ ở mức bốn và chấm đặc ở bảy|Hole at four and filled dot at seven"),
        prompt:bi('Chỉ dời chấm đặc có nối liền được đồ thị này không?|Can moving just the filled dot make this graph continuous?'),options:["Không thể sửa|Impossible","Có, dời xuống mức 4|Yes, move it down to 4","Có, dời lên mức 9|Yes, move it up to 9"].map(bi).map(option),answer:1,
        reveal:bi("Đặt f(2) bằng giới hạn chung sẽ lấp lỗ. Chỉ thay giá trị tại điểm đó nên hai nhánh giữ nguyên.|Setting f(2) equal to the common limit fills the hole. Changing only that value leaves the branches intact.")},
      explore:{widget:'m11-continuity/lab',intro:bi('Con chọn trò rồi đoán. Mỗi câu chỉ tính lần đầu.|Choose a game and predict. Only the first try counts.'),
        tasks:[task(1,'Chẩn đoán','Diagnose'),task(2,'Lấp lỗ','Fill the hole')]},
      why:{blocks:[
        chain("Ba điều cần khớp","Three things to check",[
          step([2,4,4],"Thiếu giá trị tại điểm xét|Missing function value","Muốn liên tục tại điểm trong khoảng, trước hết hàm phải xác định tại đó. Vòng rỗng chưa cho giá trị.|Continuity at an interior point first requires a defined value there. An open circle alone supplies none."),
          step([2,4,7,7],"Hai nhánh khác mức|Branches at different levels","Tiếp theo, kiểm tra giới hạn trái và phải có cùng giá trị hữu hạn không. Bước nhảy làm hỏng điều này.|Next check whether both sides approach the same finite value. A jump prevents this."),
          step([2,4,4,7],"Giới hạn khác chấm đặc|Limit differs from the filled dot","Cuối cùng, so giới hạn với giá trị hàm. Hai phía đều tới 4, nhưng chấm đặc lại ở 7.|Finally compare the limit with the function value. Both sides approach 4 but the filled dot sits at 7."),
          step([2,4,4,4],"Hai phía và giá trị hàm cùng bằng bốn|Both limits and the value equal four","Sau khi sửa, giới hạn bằng f(2) nên hàm liên tục tại 2. Đa thức liên tục trên toàn trục số.|After correction the limit equals f(2), giving continuity at 2. Polynomials are continuous on the entire real line."),
        ]),
        myth("Trên đoạn [a; b], kiểm tra liên tục bên phải tại a và bên trái tại b, ngoài các điểm bên trong.","On [a, b], check right continuity at a and left continuity at b as well as continuity inside."),
        check(ask("c1","predict","Tại x = 29, sơ đồ cho thấy điều gì ngăn hàm liên tục?|At x = 29, what prevents continuity in the sketch?",[
          ["Hàm chưa có giá trị tại đó|The function is undefined there","Chấm đặc biểu thị gì?|What does the filled point show?"],
          ["Hai phía tiến tới hai mức khác nhau|The two sides approach different heights","Theo từng nhánh đến sát vạch đứt.|Follow each branch to the guide."],
          ["Giá trị hàm lệch giới hạn|The value differs from the limit","Chấm đặc không trùng vị trí hai nhánh hướng tới.|The dot is away from where both branches lead."]
        ],2,"Hàm nhận 31 trong khi giới hạn là 17. Chỉ cần gán lại giá trị ở 29 thành 17.|The function takes 31 while the limit is 17. Reset just the value at 29 to 17.",image([29,17,17,31],"Hai nhánh đến cùng vòng rỗng, chấm đặc nằm cao hơn|Branches meet at a hole below a filled dot"))),
        chain("Từ đổi dấu đến nghiệm","From a sign change to a root",[
          step(['cross',24,-2,2],"Ví dụ đường thẳng đi từ âm sang dương|Example line rising from negative to positive","Giả sử f liên tục trên [a; b] và f(a) < 0 < f(b). Hình minh họa bằng một đường thẳng.|Suppose f is continuous on [a, b] and f(a) < 0 < f(b). A straight line illustrates this."),
          step(['cross',24,-2,2,1],"Giao điểm nằm giữa hai đầu|Crossing between the endpoints","Định lí giá trị trung gian đảm bảo hàm nhận mọi giá trị giữa hai giá trị đầu mút, kể cả 0.|The intermediate value theorem guarantees every value between the endpoint values, including 0."),
          step(['cross',16,-3,2,1],"Điểm cắt có thể lệch giữa|The crossing can be off centre","Vậy tồn tại c trong (a; b) sao cho f(c) = 0. Định lí không khẳng định nghiệm duy nhất.|Thus some c in (a, b) satisfies f(c) = 0. The theorem does not assert uniqueness."),
          step([0,-2,2,2,0,0],"Nhảy qua mức không|Jump across zero","Nếu bỏ liên tục, hàm có thể nhảy thẳng từ −2 lên 2 mà chẳng nhận giá trị 0.|Without continuity a function can jump directly from −2 to 2 without taking 0."),
        ]),
        myth("Hai đầu cùng dấu chưa loại được nghiệm. Đồ thị có thể chạm trục rồi quay lại.","Same-sign endpoints do not exclude a root. The graph may touch the axis and turn back."),
        check(ask("c2","compute","Đặt f(x) = (x² − 529)/(x − 23) khi x ≠ 23. Gán f(23) bằng bao nhiêu để liên tục?|Set f(x) = (x² − 529)/(x − 23) for x ≠ 23. What value makes f continuous at 23?",[
          ["46","Nhánh rút gọn là x + 23.|The simplified branch is x + 23."],
          ["23","Đừng nhầm hoành độ với giá trị hàm.|Distinguish the input from the output."],
          ["0","Dạng 0/0 chưa cho giới hạn.|The form 0/0 does not give the limit."]
        ],0,"Vì 529 = 23² nên khi x khác 23 có thể khử x − 23. Hai phía cùng tiến tới 23 + 23.|Since 529 = 23², cancel x − 23 away from 23. Both sides approach 23 + 23.",null)),
      ]},
      summary:{figure:map([[art(1,3,3,3),'f(1) = 3','f(1) = 3'],[art('cross',24,-2,2,1),'f(c) = 0','f(c) = 0']],"Kiểm tra tại điểm và tìm nghiệm trong khoảng","Check a point and locate a root"),keyPoints:[
          step([1,3,3,3],"Hai phía và giá trị trùng nhau|Both sides and value agree","Tại điểm trong, giới hạn phải bằng giá trị hàm để liên tục.|At interior points continuity requires the limit to equal the function value."),
          step([1,3,6,3],"Hai mức giới hạn|Different one-sided limits","Không thể vá bước nhảy bằng một giá trị.|Changing one value cannot repair a jump."),
          step(['cross',15,-3,3,1],"Đường cắt trục ngang|Line crossing the horizontal axis","Liên tục trên đoạn và trái dấu hai đầu đảm bảo có nghiệm.|Continuity on the interval and opposite endpoint signs guarantee a root."),
      ],links:[{lesson:"m11-limits",note:bi("Kiểm tra hai giới hạn một phía trước.|Check the two one-sided limits first.")}]},
      practice:{questions:[
        ask("p1","find-error","Bạn nói f(39) tồn tại nên f liên tục tại 39. Bạn cần kiểm thêm điều gì tại điểm trong này?|Someone says f(39) exists so f is continuous at 39. What else needs checking at this interior point?",[
          ["Giá trị hàm phải dương|The value must be positive","Hàm hằng âm có liên tục không?|Can a negative constant be continuous?"],
          ["Giới hạn tồn tại và bằng f(39)|The limit exists and equals f(39)","Điều kiện liên tục gắn điểm với lân cận.|Continuity links a point to its neighbourhood."],
          ["Hàm phải luôn tăng quanh điểm đó|The function must increase near that input","Thử xét một đường dốc xuống.|Consider a descending line."]
        ],1,"Chẳng hạn hàm bằng 1 mọi nơi trừ tại 39 bằng 2 có giá trị tại 39 nhưng bị gián đoạn.|A function equal to 1 everywhere except at 39 where it equals 2 is defined but discontinuous at 39.",null),
        ask("p2","what-if","Hai giới hạn một phía tại b hữu hạn nhưng khác nhau. Thay duy nhất f(b) có tác dụng gì?|Finite one-sided limits at b differ. What can changing only f(b) achieve?",[
          ["Làm hai giới hạn bằng nhau|It makes both limits equal","Giá trị lân cận có đổi không?|Have nearby values changed?"],
          ["Luôn khôi phục liên tục|It always restores continuity","Thử đặt bằng giới hạn trái rồi xét bên phải.|Set it to the left limit and inspect the right."],
          ["Vẫn còn gián đoạn|Discontinuity persists","Hai nhánh vẫn đi tới hai mức riêng.|The branches still approach separate levels."]
        ],2,"Muốn loại bước nhảy phải thay đổi hành vi ở ít nhất một bên, chứ thay chấm đặc là chưa đủ.|Removing a jump requires changing behaviour on at least one side. Moving the dot alone cannot do it.",image([6,3,7,3],"Ví dụ b bằng sáu|Example with b equal to six")),
        ask("p3","connect","Hàm liên tục trên [a; b], hai giá trị đầu mút như hình. Điều gì luôn đúng với mọi hàm như vậy?|A function is continuous on [a, b] with endpoint values as shown. What holds for every such function?",[
          ["Có nghiệm trong (a; b)|A root exists in (a, b)","Mức 0 nằm giữa hai giá trị đầu mút.|0 lies between the endpoint values."],
          ["Có đúng một nghiệm|There is exactly one root","Đường cong khác có thể cắt trục nhiều lần không?|Could another curve cross several times?"],
          ["Nghiệm phải ở chính giữa|The root must be halfway","So độ lớn hai giá trị biên.|Compare endpoint magnitudes."]
        ],0,"Tích hai giá trị là −12 nên trái dấu. Hình thẳng chỉ là ví dụ, định lí áp dụng cả cho đường cong liên tục.|Their product is −12 so signs differ. The line is just an example, the theorem covers continuous curves too.",image(['cross',12,-4,3],"Ví dụ đường thẳng từ âm bốn đến ba|Example line from negative four to three")),
        numeric(bi("Với x khác 15, h(x) = 8x − 7. Tìm h(15) để hàm liên tục tại 15.|For x other than 15, h(x) = 8x − 7. Find h(15) for continuity at 15."),113,null,120,bi("Đã trừ hằng số chưa?|Did you subtract the constant?"),bi("Dùng giới hạn của nhánh bậc nhất.|Use the limit of the linear branch."),bi("8 × 15 − 7 = 120 − 7 = 113")),
        order(bi("Xếp chứng minh phương trình x³ − 10 = 0 có nghiệm giữa 2 và 3 theo định lí giá trị trung gian.|Order the proof that x³ − 10 = 0 has a root between 2 and 3 using the intermediate value theorem."),["Đặt g(x) = x³ − 10 và xác nhận đa thức liên tục|Define g(x) = x³ − 10 and note polynomial continuity","Tính cho hàm vừa đặt g(2) = −2, g(3) = 17|Evaluate the new function at g(2) = −2 and g(3) = 17","Dùng hai dấu vừa tìm để kết luận tồn tại nghiệm|Use the resulting signs to conclude a root exists"].map(bi),bi("Phải biết hàm và dấu trước khi áp dụng định lí.|Identify the function and signs before applying the theorem."),bi("Tích −34 âm, nên có ít nhất một nghiệm trong khoảng mở (2; 3).|The product −34 is negative so the open interval (2, 3) contains at least one root.")),
        ask("p6","compute","Hàm x² − 52 đổi dấu ở hai đầu khoảng nào sau đây?|For which interval does x² − 52 change sign between endpoints?",[
          ["(5; 6)|(5, 6)","Bình phương đầu phải so với 52 thế nào?|Compare the squared upper endpoint with 52."],
          ["(7; 8)|(7, 8)","49 nhỏ hơn 52 còn 64 lớn hơn 52.|49 is below 52 while 64 exceeds 52."],
          ["(8; 9)|(8, 9)","Xét dấu ngay ở đầu trái.|Check the sign at the left endpoint."]
        ],1,"Hai giá trị là −3 và 12. Đa thức liên tục nên khoảng này chứa một nghiệm.|The values are −3 and 12. Polynomial continuity guarantees a root in this interval.",null),
      ]},
      apply:{intro:bi("Giả sử mực nước thay đổi liên tục theo thời gian. Lúc đầu nước cao 42 cm, sau một giờ cao 68 cm.|Suppose water depth varies continuously. It starts at 42 cm and reaches 68 cm an hour later."),questions:[
        ask("a1","real-world","Vì sao chắc chắn có lúc mực nước là 57 cm trong giờ đó?|Why must the depth reach 57 cm during that hour?",[
          ["Vì nước luôn tăng đều|Because the rise is uniform","Đề có cho vận tốc không đổi không?|Is a constant rate given?"],
          ["Vì chỉ có hai lần đo|Because there are two readings","Nếu hàm nhảy bậc thì sao?|What if the function jumped?"],
          ["Vì liên tục và đi qua mức giữa|Continuity covers intermediate levels","Mức cần xét nằm giữa hai số đo.|The target lies between the readings."]
        ],2,"Trừ 57 khỏi độ cao, ta được hàm liên tục có giá trị đầu −15 và cuối 11. Hàm đó phải có nghiệm.|Subtracting 57 gives a continuous function starting at −15 and ending at 11. It must have a zero.",null),
        ask("a2","real-world","Nếu nước tăng đều từ 42 đến 68 cm trong 60 phút, sau bao nhiêu phút độ cao đạt 55 cm?|If depth rises uniformly from 42 to 68 cm in 60 minutes, when does it reach 55 cm?",[
          ["30 phút|30 minutes","Đã tăng đúng nửa mức tăng cả giờ.|Exactly half the total rise has occurred."],
          ["13 phút|13 minutes","Phân biệt số xăng-ti-mét với số phút.|Distinguish centimetres from minutes."],
          ["26 phút|26 minutes","Đây có phải độ chênh hai mực nước không?|Is this the total depth change?"]
        ],0,"Vì tăng đều, tỉ lệ thời gian là (55 − 42)/(68 − 42) = 1/2. Nhân với 60.|Uniform rise gives time fraction (55 − 42)/(68 − 42) = 1/2. Multiply by 60.",null),
        open(bi("Bỏ giả thiết tăng đều, chỉ giữ liên tục và hai số đo ban đầu. Có chắc nước đạt 55 cm đúng một lần không? Giải thích.|Drop uniform rise, keeping continuity and the two original readings. Must the depth reach 55 cm exactly once? Explain."),["Nêu điều định lí đảm bảo.|State the guarantee of the theorem.","Cho ví dụ nước lên xuống để kiểm tra tính duy nhất.|Use a rise and fall to test uniqueness."].map(bi),bi("Không. Liên tục chỉ đảm bảo ít nhất một lần. Nếu nước lần lượt đi từ 42 lên 60, xuống 50 rồi lên 68 cm, nó qua 55 ít nhất ba lần.|No. Continuity guarantees at least one occurrence. If depth rises from 42 to 60, drops to 50 then rises to 68 cm, it crosses 55 at least three times."),bi("Thêm điều kiện tăng nghiêm ngặt sẽ loại khả năng lặp lại cùng mực nước.|Strict increase would rule out repeated depths."))],mission:bi("Vẽ hai đường liên tục cùng đầu mút nhưng cắt một đường ngang số lần khác nhau.|Draw two continuous curves with the same endpoints crossing a horizontal line different numbers of times.")},
      review:{cards:[
        flash(1,"Liên tục tại điểm trong cần gì?|What does interior continuity require?","Giới hạn tồn tại hữu hạn và bằng giá trị hàm tại điểm.|The finite limit exists and equals the function value."),
        flash(2,"Xét đầu trái của đoạn từ phía nào?|Which side matters at the left endpoint?","Từ bên phải.|From the right."),
        flash(3,"Đa thức liên tục ở đâu?|Where are polynomials continuous?","Trên toàn bộ trục số.|On the whole real line."),
        flash(4,"Hàm phân thức liên tục ở đâu?|Where is a rational function continuous?","Tại các điểm mẫu khác không.|Where its denominator is nonzero."),
        flash(5,"Đổi dấu hai đầu và liên tục có đảm bảo nghiệm duy nhất không?|Do continuity and opposite endpoint signs ensure uniqueness?","Chỉ đảm bảo tồn tại.|Only existence is guaranteed."),
      ]}}
  });
})(typeof window !== "undefined" ? window : globalThis);
