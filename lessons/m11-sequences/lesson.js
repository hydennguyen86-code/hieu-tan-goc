(function(root){
  'use strict';
  var KL=root.KL, S=KL.svg, prefix='m11b05-';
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
  var art=KL.widgets['m11-sequences/lab'].model.art;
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
    id:'m11-sequences',version:1,minutes:35,
    summary:bi('Số thứ tự của hàng có luôn bằng số ghế trong hàng không?|Does the row number always equal its seat count?'),
    terms:["chỉ số|index","số hạng|term","truy hồi|recursion","bị chặn|bounded"].map(bi),
    videos:[{kind:'video',lang:'vi',source:'VietJack THPT Official',verified:'2026-12-27',title:bi('Toán 11 Bài 5: Dãy số|Sequences (Vietnamese)'),url:'https://www.youtube.com/watch?v=MRUp8fgsaCU'},
      {kind:'video',lang:'en',source:'The Organic Chemistry Tutor',verified:'2026-12-27',title:bi('Công thức truy hồi của dãy số|Recursive Formulas For Sequences'),url:'https://www.youtube.com/watch?v=IFHZQ6MaG6w'}],
    steps:{
      hook:{scenario:bi("Giả sử hội trường ở Nha Trang có ba hàng đầu lần lượt 8, 10 và 12 ghế. Mỗi chấm cho biết số ghế theo hàng.|Suppose the first three rows in a hall in Nha Trang have 8, 10 and 12 seats. Each dot shows a row’s seat count."),figure:image([[8,10,12],'8; 10; 12'],"Ba hàng ghế tăng dần.|Three increasing seat counts."),
        prompt:bi('Số thứ tự của hàng có luôn bằng số ghế trong hàng không?|Does the row number always equal its seat count?'),options:["Luôn bằng|Always","Không phải lúc nào cũng bằng|Not always","Chỉ bằng ở hàng đầu|Only in the first row"].map(bi).map(option),answer:1,
        reveal:bi("Hàng thứ hai có 10 ghế. Số 2 chỉ vị trí, còn 10 là giá trị con đọc ở vị trí đó.|Row two has 10 seats. The number 2 gives the position and 10 gives its value.")},
      explore:{widget:'m11-sequences/lab',intro:bi('Con chọn trò rồi đoán. Mỗi câu chỉ tính lần đầu.|Choose a game and predict. Only the first try counts.'),
        tasks:[task(1,'Đọc số hạng','Read a term'),task(2,'So hai số hạng','Compare two terms')]},
      why:{blocks:[
        chain("Mỗi vị trí cho một giá trị","One value per position",[
          step([[4,2,4],'4; 2; 4'],"Hai vị trí cùng giá trị.|Two positions share a value.","Dãy số vô hạn là hàm số trên các số nguyên dương. Giá trị tại n gọi là số hạng uₙ.|An infinite sequence is a function on the positive integers. Its value at n is the term uₙ."),
          step([[5,3,7,4],'n = 1, 2, 3, 4'],"Bốn vị trí riêng.|Four separate positions.","Dãy hữu hạn có m số hạng chỉ nhận chỉ số từ 1 đến m. Thứ tự rất quan trọng.|A finite sequence of m terms has indices from 1 to m. Order matters."),
          step([[1,4,9,16],'uₙ = n²'],"Bốn bình phương đầu.|First four squares.","Công thức tổng quát cho phép thay thẳng n. Chẳng hạn uₙ = n² cho u₄ = 16.|An explicit rule takes n directly. For example uₙ = n² gives u₄ = 16."),
          step([[2,4,8,16],'uₙ₊₁ = 2uₙ'],"Mỗi chiều cao gấp đôi trước.|Each height doubles.","Truy hồi cần giá trị đầu và quy tắc. Với u₁ = 2 và uₙ₊₁ = 2uₙ, con nhân đôi từng bước.|Recursion needs a start and a step. With u₁ = 2 and uₙ₊₁ = 2uₙ, double each time."),
        ]),
        myth("Vài số hạng đầu có thể khớp nhiều quy luật. Muốn khẳng định số tiếp theo, con cần biết cách tạo dãy.","Several rules may fit the first terms. To know the next term for certain, you need the rule."),
        check(ask("c1","predict","Giả sử một bảng chỉ ghi u₁ = 12, u₂ = 15, u₃ = 18. Điều nào chắc chắn đúng?|Suppose a table shows only u₁ = 12, u₂ = 15, u₃ = 18. Which statement is certain?",[
          ["Số hạng tiếp theo là 21|The next term must be 21","Bảng có yêu cầu luôn cộng 3 không?|Does the table require always adding 3?"],
          ["Dãy tăng mãi mãi|It strictly increases forever","Con biết các số hạng sau chưa?|Do you know the later terms?"],
          ["Tổng u₁ và u₃ là 30|The sum of u₁ and u₃ is 30","Hai vị trí 1 và 3 cho 12 + 18 = 30.|Positions 1 and 3 give 12 + 18 = 30."]
        ],2,"Một quy tắc có thể cho dãy lặp lại ba giá trị đã ghi, còn quy tắc khác cứ cộng 3.|One rule repeats the listed triple. Another keeps adding 3.",image([[12,15,18],'n = 1 → 3'],"Ba số đã ghi.|Three recorded terms."))),
        chain("Xét cả dãy thế nào?","How can we test the entire sequence?",[
          step([[2,3,5,8],'uₙ₊₁ > uₙ'],"Các điểm đi lên.|Points rise.","Dãy tăng nếu uₙ₊₁ > uₙ với mọi cặp liên tiếp. Dãy giảm khi mọi dấu đều ngược lại.|A sequence increases if uₙ₊₁ > uₙ for every adjacent pair. It decreases if every inequality reverses."),
          step([[1,0,-1,-2],'uₙ₊₁ − uₙ = −1'],"Hiệu âm cố định.|Constant negative differences.","Muốn xét chiều biến thiên, con tìm dấu của hiệu uₙ₊₁ − uₙ thay vì chỉ thử vài số.|To check monotonicity, find the sign of uₙ₊₁ − uₙ instead of trying a few terms."),
          step([[2,-2,2,-2,2],'−2 ≤ uₙ ≤ 2'],"Hai mức xen kẽ.|Two alternating levels.","Nếu mọi số hạng không vượt M, dãy bị chặn trên. Nếu mọi số hạng không dưới m, dãy bị chặn dưới.|A sequence is bounded above if no term exceeds M, and bounded below if none is below m."),
          step([[1,0.5,1/3,0.25],'0 < 1/n ≤ 1'],"Các điểm tiến gần trục ngang.|Points approach the horizontal axis.","Dãy bị chặn khi có cả hai chặn. Với uₙ = 1/n, số 0 chặn dưới dù dãy không đạt 0.|Both bounds make a sequence bounded. For uₙ = 1/n, zero is a lower bound even though never attained."),
        ]),
        myth("Một cặp bằng nhau đã đủ bác bỏ tính tăng nghiêm ngặt và giảm nghiêm ngặt.","One equal adjacent pair rules out both strict increase and strict decrease."),
        check(ask("c2","compute","Dãy có u₁ = 13, uₙ₊₁ = 2uₙ − 3. Tìm u₃.|A sequence has u₁ = 13 and uₙ₊₁ = 2uₙ − 3. Find u₃.",[
          ["43","Từ 13 được 23 rồi 43.|From 13 obtain 23 then 43."],
          ["23","Con đã đi đủ hai bước chưa?|Have you taken both steps?"],
          ["49","Mỗi lần nhân đôi có cần trừ tiếp không?|Do you subtract after each doubling?"]
        ],0,"Kiểm ngược bằng cách cộng 3 rồi chia đôi hai lần sẽ về 13.|Reverse the step by adding 3 and halving twice to recover 13.",null)),
      ]},
      summary:{figure:map([[art([1,3,5],'1; 3; 5'),'n → uₙ','n → uₙ'],[art([6,4,2],'uₙ₊₁ − uₙ'),'−2','−2']],"Chỉ số và hiệu liên tiếp.","Index and consecutive differences."),keyPoints:[
          step([[4,6,4],'u₁ = u₃'],"Hai điểm cao bằng nhau.|Two equal heights.","Hai chỉ số có thể cho cùng giá trị.|Two indices can give the same value."),
          step([[1,2,4,8],'× 2'],"Nhân hai từng bước.|Doubling each step.","Truy hồi cần điểm bắt đầu.|Recursion needs a starting value."),
          step([[5,4,4,2],'5; 4; 4; 2'],"Có hai số bằng nhau.|Two terms tie.","Kiểm tra mọi cặp liên tiếp.|Check every adjacent pair."),
      ],links:[{lesson:"m10-functions",note:bi("Dãy số dùng các chỉ số nguyên dương làm đầu vào của hàm.|Sequences use positive integer indices as inputs.")}]},
      practice:{questions:[
        ask("p1","find-error","Cho uₙ = 5n − 8. Bạn tính u₆ = 22 rồi nói 22 là chỉ số, 6 là giá trị. Sai ở đâu?|Given uₙ = 5n − 8, a friend gets u₆ = 22 and calls 22 the index and 6 the value. What is wrong?",[
          ["Thay số vào n|Substituting into n","Chỉ số dưới u là bao nhiêu?|What is the subscript on u?"],
          ["Đổi vai hai số|Swapping their roles","Chỉ số là đầu vào của công thức.|The index is the input to the rule."],
          ["Trừ sau khi nhân|Subtracting after multiplying","Phép nào ưu tiên trước?|Which operation comes first?"]
        ],1,"Muốn biết 22 nằm ở đâu, con giải 5n − 8 = 22 và nhận n = 6.|To locate 22, solve 5n − 8 = 22 to get n = 6.",null),
        ask("p2","what-if","Giữ uₙ₊₁ = uₙ − 17 nhưng tăng số hạng đầu thêm 14. Mỗi số hạng mới so với số cũ cùng chỉ số thế nào?|Keep uₙ₊₁ = uₙ − 17 but raise the first term by 14. How does each new term compare at the same index?",[
          ["Giảm đi 14|It is 14 smaller","Thử ngay số đầu tiên.|Try the first term."],
          ["Tăng thêm 17|It is 17 larger","Con đang so hai dãy hay hai vị trí kề nhau?|Are you comparing sequences or adjacent positions?"],
          ["Tăng thêm 14|It is 14 larger","Cùng trừ 17 giữ nguyên độ lệch.|Subtracting 17 from both preserves the gap."]
        ],2,"Trên hình, toàn bộ điểm sẽ dời lên cùng một đoạn.|On a plot every point shifts up the same amount.",image([[36,19,2],'−17'],"Ví dụ một dãy ban đầu.|An example starting sequence.")),
        ask("p3","connect","Dãy hữu hạn trong hình có tính chất nào? Mỗi vạch đứng dẫn tới một số hạng.|Which property describes the finite sequence shown? Each stem leads to a term.",[
          ["Không đơn điệu nghiêm ngặt|Not strictly monotone","Hai số giữa bằng nhau.|The middle terms are equal."],
          ["Giảm nghiêm ngặt ở mọi bước|Strictly decreasing at every step","Con so hai vị trí giữa.|Compare the middle positions."],
          ["Tăng nghiêm ngặt ở mọi bước|Strictly increasing at every step","Từ điểm đầu sang điểm hai đi hướng nào?|Which way does the first step go?"]
        ],0,"Dãy này không tăng theo nghĩa số sau luôn nhỏ hơn hoặc bằng số trước.|It is nonincreasing because each term is at most its predecessor.",image([[7,5,5,1],'7; 5; 5; 1'],"Bốn điểm theo chỉ số.|Four indexed points.")),
        numeric(bi("Với uₙ = n² − 4n + 29, con tính u₁₁.|For uₙ = n² − 4n + 29, compute u₁₁."),106,null,150,bi("Con đã trừ số hạng chứa n chưa?|Did you subtract the linear term?"),bi("Thay cùng một chỉ số vào cả hai chỗ.|Use the same index in both places."),bi("Ta có 11² − 4·11 + 29 = 121 − 44 + 29 = 106.|We have 11² − 4·11 + 29 = 121 − 44 + 29 = 106.")),
        order(bi("Con xếp cách xét tính tăng của uₙ = n² + n.|Order the steps to test whether uₙ = n² + n increases."),["Viết uₙ₊₁ = (n+1)² + n + 1.|Write uₙ₊₁ = (n+1)² + n + 1.","Trừ uₙ được hiệu 2n + 2.|Subtract uₙ to get 2n + 2.","Hiệu luôn dương với n ≥ 1 nên dãy tăng.|The difference is positive for n ≥ 1, so the sequence increases."].map(bi),bi("Dòng nào cần biết số hạng kế trước?|Which line needs the next term first?"),bi("Chỉ tính vài số đầu không chứng minh được kết luận cho mọi n.|Checking a few early terms does not prove the claim for every n.")),
        ask("p6","connect","Dãy uₙ = (−1)ⁿ·27 có cặp chặn dưới và chặn trên nào đúng theo thứ tự?|Which lower and upper bounds fit uₙ = (−1)ⁿ·27 in that order?",[
          ["0 và 27|0 and 27","Thử n lẻ.|Try an odd index."],
          ["−27 và 27|−27 and 27","Chỉ có hai giá trị tùy tính chẵn lẻ.|Parity gives just two values."],
          ["−27 và 0|−27 and 0","Thử n chẵn.|Try an even index."]
        ],1,"Có cả hai chặn không buộc dãy tăng hay giảm.|Having both bounds does not imply monotonicity.",image([[-27,27,-27,27],'n = 1 → 4'],"Bốn điểm đầu.|First four points.")),
      ]},
      apply:{intro:bi("Giả sử lớp con ghi số sách đọc xong mỗi tuần.|Suppose your class logs books finished each week."),questions:[
        ask("a1","real-world","Mỗi tuần chỉ ghi tổng số sách của tuần đó. Hai tuần khác nhau có cùng số sách. Bảng có còn biểu diễn dãy số không?|The table records one total per week. Two weeks share a total. Does the table still represent a sequence?",[
          ["Không vì hai tuần trùng kết quả|No, two weeks have equal totals","Có bắt buộc đầu ra khác nhau không?|Must outputs differ?"],
          ["Chỉ khi gộp hai tuần|Only after merging weeks","Gộp lại có giữ từng mốc thời gian không?|Would merging preserve the time points?"],
          ["Có vì mỗi tuần có một số|Yes, one value per week","Mỗi chỉ số xác định duy nhất một giá trị.|Each index determines exactly one value."]
        ],2,"Đổi thứ tự các tuần có số sách khác nhau sẽ tạo một dãy khác.|Swapping weeks with different totals changes the sequence.",null),
        ask("a2","real-world","Giả sử kế hoạch tuần n là 3n + 16 trang. Tuần nào có chỉ tiêu 61 trang?|Suppose the target for week n is 3n + 16 pages. Which week has a target of 61 pages?",[
          ["Tuần 15|Week 15","Giải 3n = 45 được n = 15.|Solving 3n = 45 gives n = 15."],
          ["Tuần 45|Week 45","Sau khi trừ còn hệ số nào?|Which coefficient remains after subtraction?"],
          ["Tuần 16|Week 16","Thử thay tuần này vào công thức.|Try this week in the formula."]
        ],0,"Tuần kế tiếp phải có 64 trang, giúp con kiểm tra chỉ số.|The next week has 64 pages, a check on the index.",null),
        open(bi("Giả sử tuần đầu đọc 28 trang, tuần sau luôn đọc bằng nửa tuần trước cộng 6 trang. Tìm hai tuần kế và xét dãy ba tuần có giảm không.|Suppose you read 28 pages in week one. Each next week gives half the previous count plus 6. Find the next two counts and check whether these three decrease."),["Áp dụng quy tắc hai lần.|Apply the rule twice.","So từng cặp liên tiếp.|Compare adjacent counts."].map(bi),bi("Tuần hai đọc 28/2 + 6 = 20 trang. Tuần ba đọc 20/2 + 6 = 16 trang. Vì 28 > 20 > 16 nên dãy ba tuần giảm.|Week two gives 28/2 + 6 = 20 pages. Week three gives 20/2 + 6 = 16 pages. Since 28 > 20 > 16, the three terms decrease."),bi("Mức giảm lần lượt là 8 và 4 trang, không cố định.|The decreases are 8 and 4 pages, so they are not constant."))],mission:bi("Con ghi số trang đọc trong ba ngày và so hai cặp liên tiếp.|Record pages read on three days and compare adjacent counts.")},
      review:{cards:[
        flash(1,"n trong uₙ cho biết gì?|What does n in uₙ indicate?","Vị trí số hạng.|Term position."),
        flash(2,"Dãy hữu hạn dài m kết thúc ở đâu?|Where does a finite sequence of length m end?","uₘ"),
        flash(3,"Truy hồi cần gì ngoài quy tắc?|What does recursion need besides a rule?","Đủ giá trị đầu.|Enough initial values."),
        flash(4,"Hiệu liên tiếp dương cho biết gì?|What do positive successive differences imply?","Dãy tăng.|The sequence increases."),
        flash(5,"Chặn trên có nhất thiết là số hạng không?|Must an upper bound be a term?","Không nhất thiết.|Not necessarily."),
      ]}}
  });
})(typeof window !== "undefined" ? window : globalThis);
