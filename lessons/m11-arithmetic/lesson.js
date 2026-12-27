(function(root){
  'use strict';
  var KL=root.KL, S=KL.svg, prefix='m11b06-';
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
  var art=KL.widgets['m11-arithmetic/lab'].model.art;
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
    id:'m11-arithmetic',version:1,minutes:35,
    summary:bi('Từ hàng đầu đến hàng thứ năm có mấy lần tăng?|How many increases lead from the first row to the fifth?'),
    terms:["cấp số cộng|arithmetic progression","công sai|common difference","tổng riêng|partial sum"].map(bi),
    videos:[{kind:'video',lang:'vi',source:'VietJack THPT Official',verified:'2026-12-27',title:bi('Toán 11 Bài 6: Cấp số cộng|Arithmetic progressions (Vietnamese)'),url:'https://www.youtube.com/watch?v=aMjVPCQ4VIc'},
      {kind:'video',lang:'en',source:'The Organic Chemistry Tutor',verified:'2026-12-27',title:bi('Cấp số cộng và tổng các số hạng|Arithmetic Sequences and Arithmetic Series - Basic Introduction'),url:'https://www.youtube.com/watch?v=XZJdyPkCxuE'}],
    steps:{
      hook:{scenario:bi("Giả sử khán đài trường ở Vinh có 12 ghế ở hàng đầu. Mỗi hàng sau thêm 2 ghế.|Suppose school stands in Vinh have 12 seats in the first row. Each following row adds 2 seats."),figure:image([[12,14,16,18,20],'?'],"Năm hàng đầu có chiều cao cột tăng đều.|The first five bars rise evenly."),
        prompt:bi('Từ hàng đầu đến hàng thứ năm có mấy lần tăng?|How many increases lead from the first row to the fifth?'),options:["5","4","6"].map(bi).map(option),answer:1,
        reveal:bi("Con đi qua bốn khoảng từ hàng 1 tới hàng 5. Hàng đầu đã có sẵn, không tính là một lần tăng.|There are four gaps from row 1 to row 5. The first row is already there, so it is not an increase.")},
      explore:{widget:'m11-arithmetic/lab',intro:bi('Con chọn trò rồi đoán. Mỗi câu chỉ tính lần đầu.|Choose a game and predict. Only the first try counts.'),
        tasks:[task(1,'Tìm công sai','Find the difference'),task(2,'Tính tổng','Find the sum')]},
      why:{blocks:[
        chain("Đi qua bao nhiêu khoảng?","How many gaps?",[
          step([[2,5,8,11],'d = 3'],"Bốn mức tăng đều.|Four equally spaced levels.","Cấp số cộng có hiệu uₙ₊₁ − uₙ luôn bằng một số d gọi là công sai.|In an arithmetic progression the difference uₙ₊₁ − uₙ is a constant d called the common difference."),
          step([[8,6,4,2],'d = −2'],"Các mức giảm đều.|Levels decrease evenly.","Với d âm, dãy giảm. Với d dương, dãy tăng. Nếu d bằng 0 thì dãy không đổi.|Negative d gives a decrease, positive d an increase and zero d a constant sequence."),
          step([[1,4,7,10,13],'uₙ = u₁ + (n−1)d'],"Năm vị trí, bốn bước.|Five positions and four steps.","Từ số hạng đầu tới số thứ n có n − 1 bước. Mỗi bước cộng cùng một số.|From the first term to term n there are n − 1 steps. Each adds the same amount."),
          step([[3,7,11],'2u₂ = u₁ + u₃'],"Số giữa cách đều hai bên.|Middle value equally spaced from neighbours.","Số hạng ở giữa bằng trung bình cộng hai số kề vì một bên bớt d, bên kia thêm d.|The middle term averages its neighbours because one subtracts d and the other adds d."),
        ]),
        myth("Tăng đều theo số lượng khác với tăng cùng tỉ lệ. Con kiểm tra mọi hiệu liên tiếp.","A fixed amount differs from a fixed percentage. Check all consecutive differences."),
        check(ask("c1","predict","Cấp số cộng có u₄ = 21 và u₉ = 41. Từ số thứ tư đến số thứ chín phải cộng công sai mấy lần?|An arithmetic progression has u₄ = 21 and u₉ = 41. How many additions of the difference lead from term four to term nine?",[
          ["Sáu lần|Six times","Con đếm cả hai đầu hay đếm khoảng?|Are you counting terms or gaps?"],
          ["Chín lần|Nine times","Con xuất phát ở chỉ số nào?|Which index starts the walk?"],
          ["Năm lần|Five times","Hiệu chỉ số là 9 − 4 = 5.|The index difference is 9 − 4 = 5."]
        ],2,"Độ tăng 20 chia cho số bước cho công sai bằng 4.|Dividing the increase of 20 by the step count gives a difference of 4.",null)),
        chain("Ghép đầu với cuối","Pair first with last",[
          step([[1,3,5,7],'1 + 7 = 3 + 5'],"Hai cặp cách đều hai đầu.|Two symmetric pairs.","Viết tổng Sₙ xuôi rồi viết thêm một bản ngược. Hai số cùng cột luôn có tổng u₁ + uₙ.|Write Sₙ forwards and again backwards. Every column sums to u₁ + uₙ."),
          step([[7,5,3,1],'2Sₙ = n(u₁ + uₙ)'],"Thứ tự đảo ngược.|Order reversed.","Mỗi bước vào trong, một số tăng d và số kia giảm d. Có n cột cho hai bản tổng.|Moving inward adds d to one term and subtracts d from the other. There are n columns across two copies."),
          step([[4,6,8,10,12],'Sₙ = n(u₁ + uₙ)/2'],"Năm số hạng, số giữa tự ghép.|Five terms, with the middle paired to itself.","Chia đôi rồi thay uₙ, được Sₙ = n[2u₁ + (n−1)d]/2. Công thức đúng cả khi n lẻ.|Halve and substitute uₙ to get Sₙ = n[2u₁ + (n−1)d]/2. This works even for odd n."),
        ]),
        myth("uₙ chỉ nói về một vị trí. Sₙ cộng từ đầu đến hết vị trí đó.","The term uₙ describes one position. Sₙ adds all terms up to that position."),
        check(ask("c2","compute","Cấp số cộng có 14 số hạng, số đầu 17 và số cuối 69. Tổng bằng bao nhiêu?|An arithmetic progression has 14 terms, first 17 and last 69. What is the sum?",[
          ["602","Bảy cặp, mỗi cặp có tổng 86.|Seven pairs sum to 86 each."],
          ["1204","Con vừa cộng mấy bản của tổng?|How many copies did you add?"],
          ["559","Số khoảng và số số hạng có bằng nhau không?|Are gap and term counts equal?"]
        ],0,"Trung bình mỗi số hạng là 43. Nhân với 14 cũng ra kết quả.|The mean term is 43. Multiplying by 14 gives the same result.",image([[17,21,25],'17; 21; 25'],"Ba số hạng đầu.|First three terms."))),
      ]},
      summary:{figure:map([[art([2,4,6],'d = 2'),'uₙ₊₁ − uₙ','uₙ₊₁ − uₙ'],[art([2,4,6,8],'S₄ = 20'),'u₁ + u₄','u₁ + u₄']],"Cộng từng bước và ghép hai đầu.","Step addition and endpoint pairing."),keyPoints:[
          step([[8,8,8],'d = 0'],"Ba số hạng bằng nhau.|Three equal terms.","Công sai được phép bằng 0.|The difference may be zero."),
          step([[4,7,10],'n − 1'],"Hai bước cho ba số.|Two steps for three terms.","Đếm khoảng giữa hai chỉ số.|Count gaps between indices."),
          step([[5,7,9,11],'S₄ = 32'],"Bốn mức có trung bình tám.|Four levels averaging eight.","Tổng bằng số số hạng nhân trung bình hai đầu.|Multiply term count by the mean of the endpoints."),
      ],links:[{lesson:"m11-sequences",note:bi("Quy tắc truy hồi ở đây chỉ cần cộng một hằng số.|Here the recursion simply adds a constant.")}]},
      practice:{questions:[
        ask("p1","find-error","Cho u₁ = 31, d = −3. Bạn tìm u₇ bằng cách đếm 7 bước, nhân 7 với −3 rồi cộng 31. Sai đầu tiên ở đâu?|Given u₁ = 31 and d = −3, a friend finds u₇ by counting 7 steps, multiplying 7 by −3 then adding 31. Which step first fails?",[
          ["Dùng số âm|Using a negative step","Dãy giảm có công sai mang dấu nào?|Which sign fits a decreasing sequence?"],
          ["Đếm số bước|Counting the steps","Chỉ số đầu là 1.|The first index is 1."],
          ["Cộng số đầu|Adding the first term","Nếu chỉ tính độ thay đổi, con đã biết vị trí cuối chưa?|Does a change alone give the final level?"]
        ],1,"Dùng 6 bước thì u₇ = 31 − 18 = 13.|Using 6 steps gives u₇ = 31 − 18 = 13.",image([[31,28,25],'31; 28; 25'],"Ba mức đầu.|First three levels.")),
        ask("p2","what-if","Nếu đổi dấu công sai khác 0 nhưng giữ số đầu, tính tăng giảm thay đổi thế nào?|If a common difference other than 0 reverses sign with the first term fixed, what happens to monotonicity?",[
          ["Luôn tăng|Always increasing","Thử bắt đầu với công sai dương.|Start with a positive difference."],
          ["Luôn giảm|Always decreasing","Thử bắt đầu với công sai âm.|Start with a negative difference."],
          ["Đảo chiều|It reverses direction","Mọi hiệu liên tiếp đổi dấu.|Every first difference changes sign."]
        ],2,"Tại cùng chỉ số, hai số hạng đối xứng qua giá trị ban đầu.|Corresponding terms are symmetric about the first value.",image([[2,5,8],'d > 0'],"Ví dụ trước khi đổi dấu.|Example before reversal.")),
        ask("p3","connect","Ba số hạng liên tiếp là 62, m, 84. Tìm m để được cấp số cộng.|Three successive terms are 62, m, 84. Which m gives an arithmetic progression?",[
          ["73","Tổng hai đầu bằng 146, gấp đôi số giữa.|The endpoints sum to 146, twice the middle term."],
          ["22","Con vừa lấy hiệu hay trung bình?|Did you take a difference or an average?"],
          ["11","Đó là độ tăng hay giá trị ở giữa?|Is this the step or the middle value?"]
        ],0,"Cộng 11 vào 62 hai lần liên tiếp sẽ đến 84.|Adding 11 twice to 62 reaches 84.",image([[62,73,84],'62; m; 84'],"Cột giữa cách đều hai cột ngoài.|The middle level lies halfway between the others.")),
        numeric(bi("Cấp số cộng có u₁ = −12 và d = 7. Tìm u₂₃.|An arithmetic progression has u₁ = −12 and d = 7. Find u₂₃."),142,null,149,bi("Con có tính thêm một bước không?|Did you take one extra step?"),bi("Từ vị trí 1 tới 23 có mấy khoảng?|How many gaps lead from 1 to 23?"),bi("Sau 22 bước, u₂₃ = −12 + 22·7 = 142.|After 22 steps, u₂₃ = −12 + 22·7 = 142.")),
        order(bi("Con xếp cách tìm số số hạng của cấp số cộng 6, 11, 16, …, 96.|Order the steps to count terms in the arithmetic progression 6, 11, 16, …, 96."),["Tính công sai 11 − 6 = 5.|Find the difference 11 − 6 = 5.","Chia độ tăng cho công sai được (96 − 6)/5 = 18 bước.|Divide the increase by the difference to get (96 − 6)/5 = 18 steps.","Tính cả số đầu được 19 số hạng.|Include the first term to get 19 terms."].map(bi),bi("Phải biết độ dài bước trước khi đếm bước.|Find the step size before counting steps."),bi("Số thứ 20 sẽ là 101, vượt quá số cuối.|Term 20 would be 101, beyond the end.")),
        ask("p6","connect","Mỗi cột là một số hạng. Cần thêm số nào sau 51 để tiếp tục cấp số cộng trong hình?|Each bar shows one term. Which number follows 51 to continue this progression?",[
          ["63","Con so hai cột liền nhau nhé.|Compare adjacent bars."],
          ["64","Công sai là 13 nên cộng 13 vào 51.|The difference is 13, so add 13 to 51."],
          ["102","Con đang nhân đôi hay cộng đều?|Are you doubling or adding?"]
        ],1,"Lấy số mới trừ 38 phải bằng hai lần công sai.|Subtracting 38 from the new value must give twice the difference.",image([[12,25,38,51],'12; 25; 38; 51'],"Bốn cột cách đều về độ cao.|Four equally spaced heights.")),
      ]},
      apply:{intro:bi("Giả sử trường con chuẩn bị buổi biểu diễn.|Suppose your school is preparing a show."),questions:[
        ask("a1","real-world","Dữ kiện nào bảo đảm số ghế mỗi hàng tạo thành cấp số cộng có công sai dương?|Which rule guarantees an arithmetic progression of seats with positive difference?",[
          ["Mỗi hàng gấp đôi hàng trước|Double each preceding row","Khi nhân đôi, số ghế thêm có cố định không?|Does doubling add a fixed amount?"],
          ["Mỗi hàng nhiều hơn hàng trước|Every row has more seats","Mức tăng có thể thay đổi không?|Can the increase vary?"],
          ["Mỗi hàng thêm ba ghế|Add three more seats in each row","Mọi hiệu đều bằng ba.|Every difference is three."]
        ],2,"Tăng lần lượt một rồi hai ghế cũng làm dãy tăng nhưng không tạo cấp số cộng.|Adding one seat then two produces growth without a common difference.",null),
        ask("a2","real-world","Giả sử có 18 hàng, hàng đầu 23 ghế và mỗi hàng sau thêm 2 ghế. Con in bao nhiêu vé để mỗi ghế có một vé?|Suppose there are 18 rows, starting with 23 seats and adding 2 each row. How many tickets give one per seat?",[
          ["720 vé|720 tickets","Hàng cuối có 57 ghế, trung bình mỗi hàng 40 ghế.|The last row has 57 seats, averaging 40 per row."],
          ["738 vé|738 tickets","Từ hàng đầu tới cuối có bao nhiêu bước tăng?|How many increases lead to the last row?"],
          ["414 vé|414 tickets","Con đã tính các ghế tăng thêm chưa?|Did you count the added seats?"]
        ],0,"Ghép hàng đầu với cuối được 80 ghế. Có 9 cặp như vậy.|Pairing first with last gives 80 seats. There are 9 such pairs.",null),
        open(bi("Giả sử đội tập 15 phút ngày đầu và mỗi ngày thêm 4 phút. Sau 7 ngày, tổng giờ tập đã đủ 3 giờ chưa? Giải thích.|Suppose a team trains for 15 minutes on day one and adds 4 minutes daily. Do 7 days reach 3 hours? Explain."),["Tìm thời lượng ngày cuối.|Find the last duration.","Tính tổng và so cùng đơn vị.|Sum and compare in the same unit."].map(bi),bi("Ngày cuối tập 15 + 6·4 = 39 phút. Tổng là 7·(15 + 39)/2 = 189 phút. Ba giờ là 180 phút, nên dư 9 phút.|The last day takes 15 + 6·4 = 39 minutes. Total time is 7·(15 + 39)/2 = 189 minutes. Three hours is 180 minutes, so there are 9 extra minutes."),bi("Ngày giữa tập 27 phút, cũng là trung bình của cả tuần.|The middle day lasts 27 minutes, also the weekly mean per day."))],mission:bi("Con lập một lịch đọc sách tăng đều rồi tính tổng số phút.|Make a steadily increasing reading plan and total the minutes.")},
      review:{cards:[
        flash(1,"Công sai là gì?|What is the common difference?","d = uₙ₊₁ − uₙ"),
        flash(2,"Số hạng tổng quát?|What is the general term?","uₙ = u₁ + (n−1)d"),
        flash(3,"Ba số liên tiếp có quan hệ gì?|How are three consecutive terms related?","Số giữa là trung bình hai số ngoài.|The middle averages its neighbours."),
        flash(4,"Tổng n số hạng đầu?|Sum of the first n terms?","Sₙ = n(u₁ + uₙ)/2"),
        flash(5,"Khi nào dãy giảm?|When is the sequence decreasing?","d < 0"),
      ]}}
  });
})(typeof window !== "undefined" ? window : globalThis);
