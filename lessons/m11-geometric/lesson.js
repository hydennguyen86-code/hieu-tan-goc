(function(root){
  'use strict';
  var KL=root.KL, S=KL.svg, prefix='m11b07-';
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
  var art=KL.widgets['m11-geometric/lab'].model.art;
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
    id:'m11-geometric',version:1,minutes:35,
    summary:bi('Sau ba lần gấp đôi, số ô gấp mấy lần lúc đầu?|How many times the starting count do three doublings give?'),
    terms:["cấp số nhân|geometric progression","công bội|common ratio","tổng hữu hạn|finite sum"].map(bi),
    videos:[{kind:'video',lang:'vi',source:'VietJack THPT Official',verified:'2026-12-27',title:bi('Toán 11 Bài 7: Cấp số nhân|Geometric progressions (Vietnamese)'),url:'https://www.youtube.com/watch?v=kihMwStHVN0'},
      {kind:'video',lang:'en',source:'The Organic Chemistry Tutor',verified:'2026-12-27',title:bi('Cấp số nhân và tổng các số hạng|Geometric Series and Geometric Sequences - Basic Introduction'),url:'https://www.youtube.com/watch?v=zRKZ0-kOUZM'}],
    steps:{
      hook:{scenario:bi("Giả sử ở lớp mỹ thuật tại Đà Lạt, con chia đôi từng ô trên một tờ giấy. Mỗi lượt con chia tất cả các ô đang có.|Suppose in art class in Da Lat you split each cell on a sheet in two. At every step you split all current cells."),figure:image([[1,2,4],'?'],"Số ô ban đầu và sau hai lượt.|Cell counts initially and after two splits."),
        prompt:bi('Sau ba lần gấp đôi, số ô gấp mấy lần lúc đầu?|How many times the starting count do three doublings give?'),options:["6","8","9"].map(bi).map(option),answer:1,
        reveal:bi("Mỗi ô sinh ra hai ô mới. Qua ba lượt, số ô nhân với 2·2·2. Diện tích cả tờ giấy vẫn thế.|Each cell becomes two. Three rounds multiply the count by 2·2·2. The total area stays fixed.")},
      explore:{widget:'m11-geometric/lab',intro:bi('Con chọn trò rồi đoán. Mỗi câu chỉ tính lần đầu.|Choose a game and predict. Only the first try counts.'),
        tasks:[task(1,'Tìm công bội','Find the ratio'),task(2,'Tìm số hạng','Find the term')]},
      why:{blocks:[
        chain("Nhân cùng một số","One constant multiplier",[
          step([[3,6,12,24],'uₙ₊₁ = q·uₙ'],"Mỗi cột cao gấp đôi.|Each bar doubles.","Trong cấp số nhân, số sau bằng số ngay trước nhân với một hằng số q gọi là công bội.|In a geometric progression each term equals its predecessor times a constant q called the common ratio."),
          step([[16,8,4,2],'q = 1/2'],"Các cột giảm một nửa.|Each bar halves.","Nếu uₙ ≠ 0, lấy uₙ₊₁ chia uₙ để tìm q. Các thương xác định phải bằng nhau.|When uₙ is nonzero, divide uₙ₊₁ by uₙ to find q. All defined ratios must agree."),
          step([[2,-4,8,-16],'q = −2'],"Các chấm đổi phía.|Dots alternate sides.","Công bội âm làm các số hạng khác 0 đổi dấu liên tiếp. Độ lớn có thể tăng dù dãy không tăng.|A negative ratio alternates nonzero signs. Magnitudes may grow without the sequence increasing."),
          step([[1,3,9,27],'uₙ = u₁qⁿ⁻¹'],"Ba bước nhân từ số đầu.|Three multiplications from the first term.","Từ u₁ đến uₙ có n − 1 lần nhân. Với n ≥ 2, ta có uₙ = u₁qⁿ⁻¹.|There are n − 1 multiplications from u₁ to uₙ. For n ≥ 2 we get uₙ = u₁qⁿ⁻¹."),
          step([[4,12,36],'u₂² = u₁u₃'],"Ba số hạng liên tiếp.|Three consecutive terms.","Với ba số hạng liên tiếp, bình phương số giữa bằng tích hai số ngoài vì cả hai đều bằng uₙ²q².|For three consecutive terms the middle square equals the outer product since both equal uₙ²q²."),
        ]),
        myth("Nếu gặp số 0, con kiểm tra trực tiếp quy tắc nhân. Sau một số 0 thì mọi số hạng tiếp theo phải bằng 0.","At zero check the multiplication rule directly. Every term after a zero must be zero."),
        check(ask("c1","predict","Dãy hữu hạn nào là cấp số nhân dù có số 0?|Which finite sequence is geometric despite containing 0?",[
          ["0; 0; 11","Nhân 0 với số nào sẽ được 11?|What multiplier takes 0 to 11?"],
          ["11; 0; 11","Từ số giữa có quay lại số đầu bằng phép nhân không?|Can multiplying the middle term restore the first?"],
          ["11; 0; 0","Dùng công bội 0 cho cả hai bước.|Use ratio 0 at both steps."]
        ],2,"Dãy toàn số 0 cũng thỏa quy tắc với mọi q nên không xác định duy nhất công bội.|An all-zero sequence works with any q, so its ratio is not unique.",null)),
        chain("Nhân cả tổng rồi trừ","Scale the sum and subtract",[
          step([[2,6,18],'S₃ = 2 + 6 + 18'],"Ba số hạng đầu.|The first three terms.","Gọi Sₙ là tổng n số hạng đầu. Nhân tổng với q đẩy mỗi số sang số hạng kế.|Let Sₙ sum the first n terms. Multiplying by q shifts every term to its successor."),
          step([[6,18,54],'qS₃ = 6 + 18 + 54'],"Ba số sau khi nhân.|Terms after scaling.","Trừ qSₙ khỏi Sₙ, phần chung triệt tiêu. Còn (1−q)Sₙ = u₁ − u₁qⁿ.|Subtract qSₙ from Sₙ. Shared terms cancel, leaving (1−q)Sₙ = u₁ − u₁qⁿ."),
          step([[5,10,20],'Sₙ = u₁(1−qⁿ)/(1−q)'],"Ba mức tăng gấp đôi.|Three doubling levels.","Nếu q ≠ 1, con chia hai vế cho 1 − q để tìm tổng.|If q ≠ 1, divide both sides by 1 − q to obtain the sum."),
          step([[6,6,6,6],'q = 1'],"Các cột bằng nhau.|Equal bars.","Khi q = 1, mọi số hạng bằng u₁ nên Sₙ = nu₁.|When q = 1, every term equals u₁, so Sₙ = nu₁."),
        ]),
        myth("Số hạng thứ n dùng số mũ n − 1. Công thức tổng n số hạng với q khác 1 lại dùng số mũ n.","Term n uses exponent n − 1. The sum of n terms for q other than 1 uses exponent n."),
        check(ask("c2","compute","Cấp số nhân có u₁ = 7 và q = 3. Tổng bốn số hạng đầu bằng bao nhiêu?|A geometric progression has u₁ = 7 and q = 3. What is the sum of the first four terms?",[
          ["280","Lấy 7·(81 − 1)/2 được 280.|Compute 7·(81 − 1)/2 to get 280."],
          ["189","Đó là số cuối hay cả tổng?|Is that the last term or the sum?"],
          ["91","Con đã cộng đủ bốn số chưa?|Have you added all four?"]
        ],0,"Cộng trực tiếp 7 + 21 + 63 + 189 cho cùng kết quả.|Direct addition of 7 + 21 + 63 + 189 agrees.",null)),
      ]},
      summary:{figure:map([[art([4,8,16],'q = 2'),'uₙ → uₙ₊₁','uₙ → uₙ₊₁'],[art([1,2,4,8],'S₄ = 15'),'1 + 2 + 4 + 8','1 + 2 + 4 + 8']],"Từ phép nhân tới tổng.","From multiplication to sums."),keyPoints:[
          step([[9,3,1],'q = 1/3'],"Mỗi cột bằng một phần ba cột trước.|Each bar is a third of the previous one.","Kiểm tra bằng phép nhân.|Check by multiplication."),
          step([[3,9,27],'u₃ = u₁q²'],"Hai bước nhân.|Two multiplications.","Số bước ít hơn chỉ số một đơn vị.|The step count is one less than the index."),
          step([[2,2,2],'S₃ = 3u₁'],"Ba số bằng nhau.|Three equal terms.","Xét riêng công bội bằng một.|Handle ratio one separately."),
      ],links:[{lesson:"m11-sequences",note:bi("Truy hồi của cấp số nhân dùng cùng một hệ số nhân ở mỗi bước.|A geometric recurrence uses one multiplier at every step.")}]},
      practice:{questions:[
        ask("p1","find-error","Bạn xét 12, 24, 36. Bạn thấy 24/12 = 2 rồi kết luận cả dãy là cấp số nhân công bội 2. Bạn sai ở đâu?|A friend considers 12, 24, 36. From 24/12 = 2 they conclude the sequence is geometric with ratio 2. What is wrong?",[
          ["Chia số thứ hai cho số đầu|Dividing second by first","Số đầu có bằng 0 không?|Is the first term zero?"],
          ["Chỉ kiểm tra bước đầu|Checking only the first step","Bước thứ hai cần cùng hệ số nhân.|The second step needs the same factor."],
          ["Tính thương đầu bằng 2|Getting 2 for the first ratio","Thử nhân ngược để kiểm tra.|Multiply back to check."]
        ],1,"Nếu tiếp tục nhân đôi thì số thứ ba phải là 48. Ba số đã cho lại có hiệu không đổi.|Doubling again would give 48. The listed terms have constant differences instead.",image([[12,24,36],'12; 24; 36'],"Ba mức tăng.|Three rising levels.")),
        ask("p2","what-if","Giữ số đầu khác 0. Nếu thay q = 19 bằng q = −19 thì số hạng thứ tám thay đổi thế nào?|Keep the first term different from 0. If q = 19 changes to q = −19, what happens to the eighth term?",[
          ["Không đổi giá trị|It stays unchanged","Có mấy phép nhân trước vị trí thứ tám?|How many multiplications precede position eight?"],
          ["Giảm độ lớn|Its magnitude falls","Hai công bội có độ lớn khác nhau không?|Do the ratios differ in magnitude?"],
          ["Chỉ đổi dấu|Only its sign flips","Bảy thừa số âm cho dấu âm.|Seven negative factors give a negative sign."]
        ],2,"Các vị trí lẻ giữ nguyên vì số mũ của q chẵn.|Odd positions remain unchanged because the exponent is even.",null),
        ask("p3","connect","Ba số liên tiếp trong cấp số nhân là 14, m, 126. Nếu m âm, giá trị nào phù hợp?|Consecutive geometric terms are 14, m, 126. If m is negative, which value fits?",[
          ["−42","Ta có m² = 14·126 = 1764 và m âm.|We have m² = 14·126 = 1764 and m is negative."],
          ["42","Con đã dùng điều kiện về dấu chưa?|Have you used the sign condition?"],
          ["−70","Trung bình cộng có kiểm tra được tỉ số không?|Does an arithmetic mean test the ratio?"]
        ],0,"Nhân liên tiếp với −3 cho đúng cả ba số.|Repeated multiplication by −3 gives all three terms.",image([[14,-42,126],'14; m; 126'],"Số giữa nằm dưới trục.|The middle lies below the axis.")),
        numeric(bi("Cấp số nhân có u₁ = 17, q = 2. Tính u₇.|A geometric progression has u₁ = 17 and q = 2. Find u₇."),1088,null,2176,bi("Con có nhân thừa một lần không?|Did you multiply once too often?"),bi("Đếm các bước từ vị trí đầu đến vị trí thứ bảy.|Count steps from the first to the seventh position."),bi("Có 6 lần nhân nên u₇ = 17·64 = 1088.|There are 6 multiplications so u₇ = 17·64 = 1088.")),
        order(bi("Con xếp cách tính tổng 5 số hạng đầu của cấp số nhân bắt đầu bằng 81, 27, 9.|Order the steps to sum the first 5 terms of the geometric progression starting 81, 27, 9."),["Tìm công bội 27/81 = 1/3.|Find the ratio 27/81 = 1/3.","Nhân tiếp với 1/3 được hai số còn lại là 3 và 1.|Multiply by 1/3 to get the remaining terms 3 and 1.","Cộng cả năm số được 121.|Add all five to obtain 121."].map(bi),bi("Con cần gì để tìm hai số cuối?|What do you need for the final terms?"),bi("Mỗi số sau nhỏ hơn nhưng tổng tăng vì các số đều dương.|Terms shrink but their sum grows because all are positive.")),
        ask("p6","connect","Dãy trong hình là cấp số nhân. Tổng 29 số hạng đầu bằng bao nhiêu?|The graph shows a geometric progression. What is the sum of its first 29 terms?",[
          ["364","Con đã tính cả số đầu chưa?|Did you include the first term?"],
          ["377","Có 29 lần cộng 13.|There are 29 copies of 13."],
          ["390","Con có cộng thêm một số không?|Did you add an extra term?"]
        ],1,"Dùng công thức có mẫu 1 − q ở đây sẽ dẫn đến chia cho 0.|The formula with denominator 1 − q would divide by zero here.",image([[13,13,13],'13; 13; 13'],"Ba số hạng đầu bằng nhau.|First three terms equal.")),
      ]},
      apply:{intro:bi("Giả sử câu lạc bộ thiết kế trò chơi trên giấy.|Suppose a club designs a paper game."),questions:[
        ask("a1","real-world","Quy tắc nào luôn tạo cấp số nhân từ số điểm ban đầu dương?|Which rule always produces a geometric progression from a positive initial score?",[
          ["Mỗi lượt cộng năm điểm|Add five points each turn","Tỉ số có thay đổi khi điểm tăng không?|Does the ratio change as the score grows?"],
          ["Lượt chẵn mới nhân đôi|Double only on even turns","Hai lượt liên tiếp có cùng quy tắc không?|Do successive turns use the same rule?"],
          ["Mỗi lượt gấp ba điểm|Triple the score each turn","Hệ số nhân không đổi là ba.|The constant factor is three."]
        ],2,"Nếu mỗi lượt giảm một nửa thì cũng được cấp số nhân, dù điểm giảm.|Halving each turn is also geometric despite falling scores.",null),
        ask("a2","real-world","Giả sử lượt đầu có 11 ô. Mỗi lượt sau số ô gấp đôi. Tổng số ô trên 6 tờ ứng với 6 lượt đầu là bao nhiêu?|Suppose the first sheet has 11 cells. Each new sheet doubles the count. How many cells across 6 sheets for the first 6 turns?",[
          ["693 ô|693 cells","Tổng là 11·(64 − 1).|The sum is 11·(64 − 1)."],
          ["352 ô|352 cells","Đây là số ô ở tờ nào?|Which sheet has this count?"],
          ["704 ô|704 cells","Con đã trừ phần đầu trong công thức tổng chưa?|Did you subtract the initial contribution in the sum formula?"]
        ],0,"Tờ thứ bảy có 704 ô, nhiều hơn tổng sáu tờ đầu đúng 11 ô.|The seventh sheet has 704 cells, exceeding the sum of the first six by 11.",null),
        open(bi("Giả sử dải giấy dài 96 cm. Mỗi lần con gấp đôi để chiều dài còn một nửa. Sau 4 lần dài bao nhiêu? Nếu độ dài ban đầu là u₁ thì con cần tính số hạng nào?|Suppose a 96 cm strip halves in length per fold. How long after 4 folds? If the initial length is u₁, which term do you need?"),["Đếm vị trí gồm cả lúc đầu.|Count positions including the start.","Tính độ dài sau bốn lượt.|Find the length after four folds."].map(bi),bi("Trước khi gấp là u₁. Sau 4 lần là u₅ = 96·(1/2)⁴ = 6 cm.|Before folding we have u₁. After 4 folds we have u₅ = 96·(1/2)⁴ = 6 cm."),bi("Mở ngược từng nếp, con được 12, 24, 48 rồi 96 cm.|Unfolding gives 12, 24, 48 then 96 cm."))],mission:bi("Con thử gấp giấy và so độ dài trước với sau mỗi lần.|Try folding paper and compare lengths before and after each fold.")},
      review:{cards:[
        flash(1,"Công bội là gì?|What is the common ratio?","Hệ số nhân cố định giữa hai số hạng liên tiếp.|The fixed multiplier between consecutive terms."),
        flash(2,"Tính uₙ khi n ≥ 2 thế nào?|How do you find uₙ for n ≥ 2?","uₙ = u₁qⁿ⁻¹"),
        flash(3,"Số sau số 0 trong cấp số nhân là gì?|What follows zero in a geometric sequence?","0"),
        flash(4,"Tổng khi q = 1?|Sum when q = 1?","Sₙ = nu₁"),
        flash(5,"Tổng khi q ≠ 1?|Sum when q ≠ 1?","Sₙ = u₁(1−qⁿ)/(1−q)"),
      ]}}
  });
})(typeof window !== "undefined" ? window : globalThis);
