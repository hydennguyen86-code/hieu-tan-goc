(function(root){
  'use strict';
  var KL=root.KL, S=KL.svg, prefix='m11b16-';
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
  var art=KL.widgets['m11-limits/lab'].model.art;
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
    id:'m11-limits',version:1,minutes:35,
    summary:bi('Thiếu đúng một điểm thì có thể có giới hạn tại đó không?|Can a limit exist at a missing point?'),
    terms:["Giới hạn trái|Left-hand limit","Giới hạn phải|Right-hand limit","Giới hạn hai phía|Two-sided limit","Giới hạn tại vô cực|Limit at infinity"].map(bi),
    videos:[{kind:'video',lang:'vi',source:'VietJack THPT Official',verified:'2026-12-28',title:bi('Toán 11 Bài 16: Giới hạn của hàm số|Limits of functions (Vietnamese)'),url:'https://www.youtube.com/watch?v=o8CMEvFlBKw'},
      {kind:'video',lang:'en',source:'The Organic Chemistry Tutor',verified:'2026-12-28',title:bi('Nhập môn giới hạn|Calculus 1 - Introduction to Limits'),url:'https://www.youtube.com/watch?v=YNstP0ESndU'}],
    steps:{
      hook:{scenario:bi("Giả sử cảm biến bỏ lỡ đúng lúc x = 2. Trên sơ đồ, hai nhánh cùng đến vòng tròn rỗng ở độ cao 5.|Suppose a sensor misses x = 2. Both branches in the sketch approach the open circle at height 5."),figure:image([2,5,5],"Hai nhánh gặp lỗ ở độ cao năm|Branches approach a hole at height five"),
        prompt:bi('Thiếu đúng một điểm thì có thể có giới hạn tại đó không?|Can a limit exist at a missing point?'),options:["Không vì thiếu số đo|No, a reading is missing","Có vì hai phía cùng tới 5|Yes, both sides approach 5","Có và phải bằng 2|Yes, it must equal 2"].map(bi).map(option),answer:1,
        reveal:bi("Giới hạn xét các giá trị khi x đến gần 2 nhưng khác 2. Cảm biến có thể thiếu số đo ngay tại đó.|The limit concerns values as x approaches 2 while differing from 2. The reading there may be missing.")},
      explore:{widget:'m11-limits/lab',intro:bi('Con chọn trò rồi đoán. Mỗi câu chỉ tính lần đầu.|Choose a game and predict. Only the first try counts.'),
        tasks:[task(1,'Đọc một phía','Read one side'),task(2,'Ghép hai phía','Compare sides')]},
      why:{blocks:[
        chain("Đi từ hai phía","Approach from both sides",[
          step([2,5,5,null,-1],"Nhánh trái tiến tới 5|Left branch approaches 5","Xét f(x) = x + 3 với x ≠ 2. Khi x tiến tới 2 từ bên trái, f(x) tiến tới 5.|Take f(x) = x + 3 for x ≠ 2. As x approaches 2 from below, f(x) approaches 5."),
          step([2,5,5,null,1],"Nhánh phải tiến tới 5|Right branch approaches 5","Kí hiệu x → 2⁺ nghĩa là x lớn hơn 2 và đến gần 2. Giới hạn phải cũng bằng 5.|The notation x → 2⁺ means x exceeds 2 and approaches it. The right limit is also 5."),
          step([2,5,5,8],"Chấm đặc ở 8 còn lỗ ở 5|Filled point at 8 and hole at 5","Hai giới hạn một phía cùng bằng 5 nên giới hạn bằng 5. Gán f(2) = 8 không đổi kết quả.|Both one-sided limits equal 5, giving limit 5. Assigning f(2) = 8 leaves the result unchanged."),
          step([2,5,8,8],"Trái và phải đến hai mức khác nhau|Sides reach different levels","Đổi nhánh phải để nó tiến tới 8, giữ nhánh trái. Lúc này không có giới hạn hai phía.|Change the right branch to approach 8 and keep the left. Now there is no two-sided limit."),
        ]),
        myth("Dấu trừ trong x → a⁻ chỉ phía x < a, không nói giá trị hàm âm.","The minus in x → a⁻ means x < a. It says nothing about the sign of the function."),
        check(ask("c1","predict","Trên sơ đồ, vì sao giới hạn tại x = 14 không tồn tại dù có chấm đặc?|In the sketch, why is there no two-sided limit at x = 14 despite the filled point?",[
          ["Vì x tăng dần khi đi từ trái sang phải|Because x increases as we move from left to right","Có thể đến từ bên nào nữa?|Can you approach from another side?"],
          ["Vì hàm có giá trị tại đó|Because the function has a value there","Hàm hằng có giới hạn không?|Does a constant function have a limit?"],
          ["Vì hai nhánh đến hai mức khác nhau|The branches approach different levels","Một kết quả chung không thể bằng cả hai mức.|A common answer cannot equal both levels."]
        ],2,"Đi từ trái được 11, đi từ phải được 18. Xóa riêng chấm đặc cũng không sửa được bước nhảy.|From the left we get 11 and from the right 18. Removing just the filled point cannot repair the jump.",image([14,11,18,18],"Trái đến mười một, phải đến mười tám|Left approaches eleven and right eighteen"))),
        chain("Biến đổi trước khi thay số","Simplify before substitution",[
          step([3,6,6],"Lỗ tại hoành độ ba|Hole at input three","Với (x² − 9)/(x − 3), thay 3 cho dạng 0/0. Đây chưa phải kết quả.|For (x² − 9)/(x − 3), inserting 3 gives the form 0/0. This is not a result."),
          step([3,6,6,null,-1],"Nhánh trái của đường sau rút gọn|Left branch of the simplified line","Khi x ≠ 3, phân tích tử thành (x − 3)(x + 3) rồi rút gọn được x + 3.|For x ≠ 3, factor the numerator as (x − 3)(x + 3) and simplify to x + 3."),
          step([3,6,6,null,1],"Nhánh phải cũng tiến tới sáu|Right branch also approaches six","Từ cả hai phía, x + 3 tiến tới 6. Việc rút gọn hợp lệ vì chỉ xét x khác 3.|From either side x + 3 approaches 6. Cancellation is valid because we only consider x different from 3."),
          step([0,4,4,null,1,1,'t'],"Giới hạn của 4 cộng t khi t về không|Limit of 4 plus t as t approaches zero","Khi x → +∞, đặt t = 1/x thì t → 0⁺. Vậy 4 + 1/x tiến tới 4.|As x → +∞, set t = 1/x so t → 0⁺. Thus 4 + 1/x approaches 4."),
        ]),
        myth("Gần 0, nghịch đảo 1/x tiến tới +∞ bên phải và −∞ bên trái. Phải xét dấu mẫu.","Near 0 the reciprocal 1/x approaches +∞ from the right and −∞ from the left. Check the denominator sign."),
        check(ask("c2","compute","Khi x → 19, giới hạn của (x² − 361)/(x − 19) là bao nhiêu?|As x → 19, what is the limit of (x² − 361)/(x − 19)?",[
          ["38","Sau khi khử nhân tử chung còn x + 19.|Cancelling the common factor leaves x + 19."],
          ["0","Dạng 0/0 có phải một số không?|Is the form 0/0 a number?"],
          ["19","Kiểm tra cả hai số hạng sau khi rút gọn.|Check both terms left after simplification."]
        ],0,"Vì 361 = 19², tử là hiệu hai bình phương. Với x khác 19, thương bằng tổng hai cơ số nên tiến đến 19 + 19.|Since 361 = 19², factor the difference of squares. Away from 19 the quotient equals the sum and approaches 19 + 19.",null)),
      ]},
      summary:{figure:map([[art(1,4,4),'4 = 4','4 = 4'],[art(1,4,7,7),'4 ≠ 7','4 ≠ 7']],"Cùng mức và khác mức","Matching and differing levels"),keyPoints:[
          step([1,4,4,null,-1],"Phía hoành độ nhỏ hơn|Smaller input side","Giới hạn trái dùng x nhỏ hơn điểm xét.|The left limit uses smaller inputs."),
          step([1,4,4,7],"Chấm đặc không đổi giới hạn|Filled point leaves limit unchanged","Giá trị tại điểm không quyết định giới hạn.|The point value does not determine the limit."),
          step([1,4,7,7],"Bước nhảy|Jump","So hai giới hạn một phía trước khi kết luận.|Compare both one-sided limits first."),
      ],links:[{lesson:"m11-seq-limits",note:bi("Thử cho hai dãy đầu vào đến cùng một điểm từ hai phía.|Try input sequences approaching one point from opposite sides.")}]},
      practice:{questions:[
        ask("p1","find-error","Bạn thấy g(27) không xác định nên kết luận g không có giới hạn tại 27. Bạn đã bỏ qua gì?|A student sees g(27) is undefined and rejects a limit at 27. What was overlooked?",[
          ["Giá trị đúng tại 27|The exact value at 27","Đề đã cho thông tin gì tại đó?|What is already known at that point?"],
          ["Ứng xử quanh điểm xét|Behaviour near the point","Hai phía vẫn có thể cho cùng kết quả.|Both sides may still agree."],
          ["Dấu của hoành độ đang xét|The sign of the input under study","Dấu hoành độ có quyết định hai phía không?|Does the sign of the input settle agreement?"]
        ],1,"Chẳng hạn g(x) = x với x ≠ 27 có giới hạn 27 dù không được gán giá trị tại đó.|For instance g(x) = x for x ≠ 27 has limit 27 despite the missing value.",null),
        ask("p2","what-if","Hàm có giới hạn hữu hạn tại a. Chỉ thay giá trị tại a bằng một số khác. Giới hạn thay đổi thế nào?|A function has a finite limit at a. Change only its value at a. What happens to the limit?",[
          ["Bằng số mới gán|It takes the new value","Hai nhánh có được thay không?|Were the branches changed?"],
          ["Không còn tồn tại|It ceases to exist","So sánh các đầu vào khác a.|Compare inputs other than a."],
          ["Vẫn như ban đầu|It stays the same","Mọi giá trị dùng để xét giới hạn đều được giữ.|All values used to determine the limit are preserved."]
        ],2,"Với bất kì dãy xₙ → a có xₙ ≠ a, dãy giá trị hàm trước và sau giống hệt nhau.|For every sequence xₙ → a with xₙ ≠ a the old and new function values match term by term.",null),
        ask("p3","connect","Hai dãy đầu vào từ hai phía đều đến 32. Giá trị hàm tương ứng tiến tới 41 và 53. Kết luận chắc chắn nào đúng?|Two input sequences approach 32 from opposite sides. Their outputs approach 41 and 53. What follows?",[
          ["Hai dãy bác bỏ giới hạn|The sequences rule out a limit","Hai cách tiếp cận cho kết quả mâu thuẫn.|The two approaches conflict."],
          ["Giới hạn bằng trung bình|The limit is the average","Giới hạn phải phù hợp với từng dãy.|A limit must fit each sequence."],
          ["Hàm bắt buộc nhận giá trị 53|The function must take value 53","Có thể tự gán một giá trị tại điểm không?|Could a value be assigned at the point?"]
        ],0,"Chỉ cần hai dãy làm chứng để bác bỏ giới hạn. Hai dãy cùng kết quả thì chưa đủ để chứng minh.|Two sequences suffice to disprove a limit. Agreement for just two sequences does not prove one.",image([32,41,53,41],"Minh họa hai mức tiến tới|Illustration of the two limiting levels")),
        numeric(bi("Tính giới hạn của (174x² + 3)/(2x² + 6) khi x → −∞.|Find the limit of (174x² + 3)/(2x² + 6) as x → −∞."),87,null,-87,bi("Dấu của x² khi x âm là gì?|What sign does x² have for negative x?"),bi("Chia cả tử và mẫu cho x².|Divide top and bottom by x²."),bi("Tử mới là 174 + 3/x², mẫu mới là 2 + 6/x². Hai phần phân số về 0 nên thương về 87.|The new numerator is 174 + 3/x² and denominator 2 + 6/x². Both fractional parts vanish so the quotient approaches 87.")),
        order(bi("Xếp cách tìm giới hạn (x² − 25)/(x − 5) khi x → 5 bằng phân tích nhân tử.|Order the factorisation steps for the limit of (x² − 25)/(x − 5) as x → 5."),["Viết tử thành (x − 5)(x + 5)|Write the numerator as (x − 5)(x + 5)","Khử nhân tử chung vừa tìm với x ≠ 5|Cancel the common factor for x ≠ 5","Lấy giới hạn x + 5 được 10|Take the limit of x + 5 to get 10"].map(bi),bi("Tìm nhân tử chung trước khi khử.|Identify the common factor before cancelling."),bi("Chỉ cần hai biểu thức trùng nhau gần điểm xét, trừ chính điểm ấy.|Agreement near the target except at the target itself suffices.")),
        ask("p6","compute","Đọc giới hạn phải tại x = 26 trên sơ đồ.|Read the right-hand limit at x = 26 in the sketch.",[
          ["Mức 34|Level 34","Con đang đọc nhánh trái.|You are reading the left branch."],
          ["Mức 59|Level 59","Từ phía hoành độ lớn hơn, nhánh đến vòng rỗng.|From larger inputs the branch approaches the open circle."],
          ["Mức 26|Level 26","Phân biệt đầu vào và đầu ra.|Distinguish input from output."]
        ],1,"Kí hiệu 26⁺ yêu cầu xét các giá trị lớn hơn 26 và sát 26. Chấm đặc chỉ cho biết hàm tại 26.|The notation 26⁺ calls for inputs just above 26. The filled point only gives the value at 26.",image([26,34,59,34],"Chấm đặc trên nhánh trái, lỗ trên nhánh phải|Filled point on left branch and hole on right")),
      ]},
      apply:{intro:bi("Giả sử phí thuê tính theo nghìn đồng. Đến hết giờ thứ hai phí là 40, sau đó nhảy lên 65 cho giờ tiếp theo.|Suppose rental fees are in thousands of dong. The fee is 40 through hour two and jumps to 65 for the next hour."),questions:[
        ask("a1","real-world","Vì sao phí không có giới hạn hai phía tại thời điểm đổi mức?|Why is there no two-sided limit at the rate change?",[
          ["Vì thời gian luôn dương|Because time stays positive","Có thể xét thời điểm sớm và muộn hơn không?|Can you consider earlier and later times?"],
          ["Vì đã biết phí đúng giờ|Because the exact fee is known","Biết giá trị tại điểm có buộc hai bên khác nhau không?|Does knowing one value force the sides apart?"],
          ["Vì hai mức sát mốc khác nhau|The nearby fees disagree across the cutoff","Ngay trước và ngay sau mốc là hai giá khác nhau.|Just before and after the cutoff the fees differ."]
        ],2,"Dù thay phí tại đúng mốc, khách trả ngay trước vẫn chịu 40 và ngay sau vẫn chịu 65.|Even changing the exact cutoff fee leaves 40 just before it and 65 just after.",image([2,40,65,40,0,0,'t'],"Hai bậc phí khác độ cao|Two fee levels of different heights")),
        ask("a2","real-world","Nếu thay biểu phí bằng 25t + 24 nghìn đồng với t là số giờ, phí tiến tới bao nhiêu nghìn đồng khi t → 4?|If the fee becomes 25t + 24 thousand dong for t hours, what amount in thousands of dong does it approach as t → 4?",[
          ["124","Phần phụ thuộc thời gian tiến đến 100.|The time-dependent part approaches 100."],
          ["100","Đã tính phí cố định chưa?|Have you included the fixed amount?"],
          ["49","Có phải chỉ thuê một giờ không?|Is it a one-hour rental?"]
        ],0,"Biểu thức bậc nhất cho phép thay trực tiếp. Từ hai phía đều được 25 × 4 + 24.|Direct substitution works for this linear expression. Both sides give 25 × 4 + 24.",null),
        open(bi("Trở lại biểu phí có bước nhảy. Nếu miễn phí đúng tại mốc hai giờ, nêu giới hạn trái, phải và kết luận.|Return to the stepped fee. If exactly two hours becomes free, give both one-sided limits and a conclusion."),["Ghi đủ hai mức theo thứ tự trái và phải.|Give both levels in left-to-right order.","Phân biệt phí đúng mốc với giới hạn.|Distinguish the exact fee from the limit."].map(bi),bi("Trái là 40, phải là 65 nghìn đồng. Tại mốc phí bằng 0 nhưng hai phía khác nhau nên không có giới hạn chung.|Left is 40 and right is 65 thousand dong. The exact fee is 0 but the sides differ so there is no common limit."),bi("Muốn có giới hạn phải thay cách tính gần mốc ở ít nhất một phía.|A limit requires changing the nearby rule on at least one side."))],mission:bi("Vẽ một biểu phí theo bậc và đánh dấu chấm đặc ở đầu được lấy.|Sketch a stepped fee and mark included endpoints with filled dots.")},
      review:{cards:[
        flash(1,"x → a⁺ dùng phía nào?|Which side does x → a⁺ use?","x > a"),
        flash(2,"Khi nào giới hạn hai phía hữu hạn tồn tại?|When does a finite two-sided limit exist?","Hai giới hạn một phía hữu hạn bằng nhau.|Both one-sided limits are finite and equal."),
        flash(3,"Có nhất thiết biết f(a) để tính giới hạn không?|Must you know f(a) to find a limit?","Không, xét giá trị lân cận.|No, examine nearby values."),
        flash(4,"Dạng 0/0 cho biết gì?|What does 0/0 indicate?","Dạng vô định, cần xét tiếp.|An indeterminate form requiring more analysis."),
        flash(5,"Khi x → +∞, 1/x thế nào?|As x → +∞ what happens to 1/x?","Tiến tới 0 từ phía dương.|It approaches 0 from above."),
      ]}}
  });
})(typeof window !== "undefined" ? window : globalThis);
