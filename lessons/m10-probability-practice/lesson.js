(function(root){
  'use strict';
  var KL=root.KL, S=KL.svg, prefix='m10pp-';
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
  var art=KL.widgets['m10-probability-practice/lab'].model.art;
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
    id:'m10-probability-practice',version:1,minutes:35,
    summary:bi('Đếm theo thứ tự có làm đổi xác suất không?|Does counting in order change the probability?'),
    terms:["không hoàn lại|without replacement","cặp không thứ tự|unordered pair","ít nhất một|at least one"].map(bi),
    videos:[{kind:'video',lang:'vi',source:'VietJack THPT Official',verified:'2026-12-27',title:bi('Toán 10 Bài 27: Thực hành tính xác suất theo định nghĩa cổ điển|Classical probability practice (Vietnamese)'),url:'https://www.youtube.com/watch?v=BK81xMNTZdw'},
      {kind:'video',lang:'en',source:'Vivid Math Physics & Theology',verified:'2026-12-27',title:bi('Xác suất chọn nhóm không hoàn lại|Probability 14, Combination without Ordered Sampling & without Replacement'),url:'https://www.youtube.com/watch?v=n23wd3YnmM8'}],
    steps:{
      hook:{scenario:bi("Giả sử một lớp ở Hải Phòng rút đều hai thẻ liên tiếp, không trả lại. Con muốn tính xác suất hai thẻ khác màu.|Suppose a class in Hai Phong draws two cards uniformly in succession without replacement. You want the probability of different colours."),figure:image([4,2,'?'],"Hai thẻ mỗi màu.|Two cards per colour."),
        prompt:bi('Đếm theo thứ tự có làm đổi xác suất không?|Does counting in order change the probability?'),options:["Có, tăng đôi|Yes, it doubles","Không, nếu đếm nhất quán|No, if counted consistently","Có, giảm nửa|Yes, it halves"].map(bi).map(option),answer:1,
        reveal:bi("Mỗi cặp cho hai thứ tự. Đếm theo thứ tự làm cả số kết quả thuận lợi và tổng số kết quả tăng gấp đôi. Tỉ số vẫn thế.|Each pair gives two orders. Counting in order doubles both the favourable count and the total. Their ratio stays the same.")},
      explore:{widget:'m10-probability-practice/lab',intro:bi('Con chọn trò rồi đoán. Mỗi câu chỉ tính lần đầu.|Choose a game and predict. Only the first try counts.'),
        tasks:[task(1,'Chọn cặp','Pick a pair'),task(2,'Ít nhất một','At least one')]},
      why:{blocks:[
        chain("Một phép thử, hai cách đếm","One experiment, two counts",[
          step([3,1,'1, 2, 3'],"Ba thẻ phân biệt.|Three distinct cards.","Rút đều hai thẻ không hoàn lại từ ba thẻ. Mỗi thẻ đầu đi cùng hai thẻ còn lại.|Draw two uniformly without replacement from three cards. Each first card can pair with either remaining card."),
          step([0,3,'3 × 2 = 6'],"Sáu đường đi, mỗi nhãn ghi lượt đầu rồi lượt sau.|Six paths labelled by first and second draws.","Cây có sáu đường đồng khả năng. Nhãn 12 nghĩa là rút thẻ 1 rồi thẻ 2.|The tree has six equally likely paths. Label 12 means card 1 then card 2."),
          step([3,1,'12 ↔ 21','yes'],"Thẻ đầu được đánh dấu.|The first card is marked.","Nếu chỉ cần biết cặp thẻ, gộp hai thứ tự thành một. Còn C(3; 2) = 3 cặp đồng khả năng.|If only the pair matters, group both orders together. That leaves C(3; 2) = 3 equally likely pairs."),
        ]),
        myth("Tử đếm theo thứ tự thì mẫu cũng phải theo thứ tự. Nếu biến cố phụ thuộc lượt đầu, đừng gộp hai thứ tự.","If the numerator counts orders, so must the denominator. Keep order if the first draw matters."),
        check(ask("c1","predict","Giả sử chọn đều hai bạn khác nhau từ danh sách 16 bạn. Biến cố nào buộc con giữ thứ tự gọi tên?|Suppose two distinct pupils are drawn uniformly in sequence from 16. Which event requires retaining call order?",[
          ["Cả hai cùng tổ|Both in one group","Đảo tên có làm đổi tổ không?|Does reversing names change groups?"],
          ["Có bạn lớp trưởng|The class leader is included","Chỉ cần có mặt hay phải đứng trước?|Is presence enough or must the leader come first?"],
          ["Lớp trưởng được gọi trước|The class leader is called first","Đảo thứ tự có thể làm biến cố không còn xảy ra.|Reversing the order can make this event fail."]
        ],2,"Nếu chỉ ghi hai tên theo bảng chữ cái, con sẽ mất thông tin ai được gọi đầu tiên.|Alphabetical recording loses who was called first.",image([0,3,'?'],"Ví dụ các lượt gọi ba số.|Example orders for draws from three numbers."))),
        chain("Khi nào đếm phần bù?","When is the complement easier?",[
          step([6,2,'A','yes'],"Hai thẻ có chấm.|Two dotted cards.","Rút đều hai thẻ cùng lúc. Biến cố có ít nhất một chấm gồm cả trường hợp có hai chấm.|Draw two cards together uniformly. At least one dot includes the case of two dots."),
          step([6,2,'C(4; 2)','no'],"Bốn thẻ vuông được gạch dưới.|Four square cards are underlined.","Biến cố đối là cả hai không có chấm. Chọn hai trong bốn thẻ vuông cho sáu cặp.|The complement is no dots. Choose two of four square cards to get six pairs."),
          step([6,2,'1 − 6/15 = 3/5'],"Sáu thẻ cho mười lăm cặp.|Six cards give fifteen pairs.","Tổng cộng có C(6; 2) cặp. Lấy 1 trừ xác suất của biến cố đối được xác suất cần tìm.|There are C(6; 2) pairs. Subtract the complement probability from 1 to get the required probability."),
        ]),
        myth("“Đúng một” loại trường hợp có hai. “Ít nhất một” thì giữ cả hai trường hợp.","Exactly one excludes two. At least one includes both cases."),
        check(ask("c2","compute","Giả sử có 19 phiếu, trong đó 7 phiếu thể thao. Chọn đều hai phiếu cùng lúc. Xác suất cả hai đều là phiếu thể thao bằng bao nhiêu?|Suppose 7 of 19 slips are for sport. Pick two uniformly together. What is the probability both are for sport?",[
          ["21/171","Có C(7; 2) cặp thể thao trong C(19; 2) cặp.|There are C(7; 2) sport pairs among C(19; 2) pairs."],
          ["42/171","Tử và mẫu có cùng xét thứ tự không?|Do the counts treat order alike?"],
          ["49/361","Một phiếu có thể được chọn hai lần không?|Can the same slip be chosen twice?"]
        ],0,"Đếm theo lượt cũng cho 7·6/(19·18) = 21/171.|Counting in order also gives 7·6/(19·18) = 21/171.",image([7,7,'?'],"Hình chỉ vẽ các phiếu thể thao.|Only sport slips are shown."))),
      ]},
      summary:{figure:map([[art(0,3,'A(3; 2)'),'1 → 2','1 → 2'],[art(5,2,'C(5; 2)'),'12 ↔ 21','12 ↔ 21'],[art(5,2,'1 − P(Aᶜ)','no'),'Aᶜ','Aᶜ']],"Theo lượt, theo nhóm hay theo phần bù.","Orders, groups or complements."),keyPoints:[
          step([0,2,'12, 21'],"Hai thứ tự.|Two orders.","Giữ thứ tự nếu từng lượt có ý nghĩa.|Keep order when positions matter."),
          step([7,4,'C(7; 2)'],"Bảy thẻ.|Seven cards.","Dùng tổ hợp nếu chỉ cần nhóm.|Use combinations when only the group matters."),
          step([7,4,'C(3; 2)','no'],"Phần không chấm.|Cards without dots.","Muốn ít nhất một, thử đếm không có cái nào.|For at least one, try counting none."),
      ],links:[{lesson:"m10-classical-probability",note:bi("Chia số kết quả thuận lợi cho tổng số kết quả đồng khả năng.|Divide the favourable count by the total equally likely outcomes.")},{lesson:"m10-permutations",note:bi("Mỗi cặp không thứ tự có hai cách xếp.|Each unordered pair has two orders.")}]},
      practice:{questions:[
        ask("p1","find-error","Rút đều hai thẻ không hoàn lại từ 22 thẻ có 7 thẻ đỏ. Bạn tính xác suất cả hai đỏ bằng 7·6/C(22; 2). Sai ở đâu?|Draw two without replacement uniformly from 22 cards including 7 red. A friend gives 7·6/C(22; 2) for both red. What is wrong?",[
          ["Không cho rút lại|No repeat draws","Đề có hoàn lại thẻ không?|Is the card replaced?"],
          ["Trộn hai cách đếm|Mixing counting methods","Tử phân biệt hai thứ tự, mẫu thì không.|The numerator distinguishes orders but the denominator does not."],
          ["Giảm số thẻ đỏ|Reducing the red count","Sau khi rút một thẻ đỏ thì còn mấy thẻ đỏ?|How many red cards remain after one red?"]
        ],1,"Giữ tử số thì mẫu phải là 22·21. Xác suất bằng 42/462 = 1/11.|Keeping the numerator requires denominator 22·21. The probability is 42/462 = 1/11.",image([0,2,'12, 21'],"Ví dụ hai thứ tự của một cặp.|Example of two orders of a pair.")),
        ask("p2","what-if","Giả sử hộp có 17 thẻ cam và 6 thẻ xanh. Lần đầu rút được thẻ cam. Nếu trả lại rồi trộn đều thay vì giữ thẻ, xác suất rút cam tiếp thay đổi thế nào?|Suppose a box contains 17 orange and 6 blue cards. The first draw is orange. How does replacing it and mixing instead of keeping it affect the next uniform draw’s orange probability?",[
          ["Giảm xuống|It decreases","Thẻ được thêm lại có màu gì?|Which colour returns?"],
          ["Vẫn như cũ|It stays the same","Tỉ lệ màu có giữ nguyên sau khi lấy bớt một thẻ cam không?|Is the proportion unchanged after removing an orange card?"],
          ["Tăng lên|It increases","Trả lại cho 17/23, lớn hơn 16/22.|Replacement gives 17/23, greater than 16/22."]
        ],2,"Nhân chéo được 374 > 368 nên không cần làm tròn.|Cross products give 374 > 368 without rounding.",null),
        ask("p3","connect","Theo sơ đồ rút đều hai lượt không hoàn lại, muốn đếm trường hợp số thứ hai lớn hơn số đầu, con nên làm gì?|For uniform draws without replacement in the tree, how should you count cases where the second number exceeds the first?",[
          ["Giữ từng đường đi|Keep each ordered path","Hai thứ tự của một cặp cho hai kết luận ngược nhau.|The two orders of a pair give opposite conclusions."],
          ["Bỏ qua thứ tự rút|Discard the draw order","Đảo hai chữ số có giữ dấu so sánh không?|Does reversing digits preserve the comparison?"],
          ["Chỉ xét lượt thứ hai|Use the second draw alone","Nếu lượt sau là 2 thì lượt đầu có thể là gì?|If the second is 2, what might come first?"]
        ],0,"Các đường 12, 13 và 23 thuận lợi. Chúng chiếm một nửa số đường.|Paths 12, 13 and 23 qualify. They make up half the paths.",image([0,3,'?'],"Nhãn ghi hai số theo thứ tự rút.|Labels record both draws in order.")),
        numeric(bi("Giả sử chọn đều hai thẻ từ 25 thẻ khác nhau, trong đó 10 thẻ có sao. Xác suất đúng một thẻ có sao bằng bao nhiêu phần trăm?|Suppose you choose two distinct cards uniformly from 25, including 10 stars. What percentage chance is there of exactly one star?"),50,null,65,bi("Con có tính cả cặp hai sao không?|Did you include pairs with two stars?"),bi("Ghép một thẻ có sao với một thẻ không sao.|Pair one star with one non-star."),bi("Có 10·15 = 150 cặp thuận lợi trong C(25; 2) = 300 cặp. Xác suất là 50%.|There are 10·15 = 150 favourable pairs among C(25; 2) = 300. The probability is 50%.")),
        order(bi("Chọn đều ba bạn trong 8 bạn, có 2 bạn biết bơi. Con xếp cách tính xác suất có ít nhất một bạn biết bơi bằng biến cố đối.|Choose three uniformly among 8 pupils including 2 swimmers. Order the complement method for finding the probability of at least one swimmer."),["Chọn biến cố đối là cả ba không biết bơi.|Use the event that none of the three swim.","Tính xác suất biến cố đối bằng C(6; 3)/C(8; 3) = 20/56.|Compute its probability as C(6; 3)/C(8; 3) = 20/56.","Lấy 1 − 20/56 = 9/14.|Take 1 − 20/56 = 9/14."].map(bi),bi("Phải biết biến cố nào trước khi đếm?|Which event must you specify before counting?"),bi("Đếm trực tiếp có 2·15 cách chọn đúng một bạn biết bơi và 6 cách chọn cả hai.|Directly, there are 2·15 groups with one swimmer and 6 with both.")),
        ask("p6","connect","Rút đều hai thẻ trong hình cùng lúc. Xác suất cả hai mang số lẻ là bao nhiêu?|Draw two cards together uniformly from the picture. What is the probability both numbers are odd?",[
          ["6/11","Đó là tỉ lệ cho một hay hai lượt?|Is that a one-card or two-card proportion?"],
          ["15/55","Sáu số lẻ cho C(6; 2) cặp trong C(11; 2) cặp.|Six odd numbers give C(6; 2) pairs among C(11; 2)."],
          ["30/55","Tử đã gộp hai thứ tự chưa?|Did the numerator group both orders?"]
        ],1,"Theo lượt, xác suất cũng là (6/11)·(5/10) = 3/11.|In order the probability is also (6/11)·(5/10) = 3/11.",image([11,0,'?'],"Các thẻ mang số liên tiếp từ một.|Cards numbered consecutively from one.")),
      ]},
      apply:{intro:bi("Giả sử lớp con quản lý thư viện nhỏ.|Suppose your class runs a small library."),questions:[
        ask("a1","real-world","Con rút đều hai tên khác nhau để phân công một bạn mở cửa, một bạn khóa cửa. Muốn tính xác suất lớp trưởng mở cửa, con cần ghi gì?|Draw two distinct names uniformly to assign opening and closing duties. What must you record to find the probability the class leader opens?",[
          ["Chỉ nhóm được chọn|Only the chosen pair","Con có biết ai mở cửa không?|Can you tell who opens?"],
          ["Chỉ số bạn được gọi|Only the number chosen","Số lượng có phân biệt người không?|Does a count identify people?"],
          ["Tên theo từng nhiệm vụ|Names by assigned duty","Vai trò quyết định biến cố có xảy ra không.|The assigned role determines the event."]
        ],2,"Nếu mỗi bạn có cơ hội như nhau ở lượt đầu thì chỉ cần đếm các khả năng của lượt đó.|With equal chances for the first draw, counting just that draw suffices.",null),
        ask("a2","real-world","Trong 20 sách có 4 cuốn cần sửa. Chọn đều hai cuốn để kiểm tra. Xác suất phát hiện ít nhất một cuốn cần sửa là bao nhiêu?|Among 20 books, 4 need repair. Inspect a uniform pair. What is the probability of finding at least one needing repair?",[
          ["70/190","Có 190 cặp, trong đó C(16; 2) = 120 cặp đều tốt.|There are 190 pairs, including C(16; 2) = 120 good pairs."],
          ["64/190","Con có bỏ sót cặp cùng cần sửa không?|Did you miss pairs both needing repair?"],
          ["120/190","Con đang đếm biến cố nào?|Which event are you counting?"]
        ],0,"Có 4·16 = 64 cặp chỉ một cuốn hỏng và 6 cặp hỏng cả hai.|There are 4·16 = 64 pairs with one damaged book and 6 with both.",null),
        open(bi("Có 9 sách, 3 cuốn truyện. Chọn đều hai cuốn khác nhau. Bạn nói xác suất cả hai là truyện bằng (3/9)². Con sửa và giải thích.|There are 9 books including 3 stories. Choose two distinct books uniformly. A friend claims (3/9)² for two stories. Correct and explain."),["Xét số sách còn lại sau lượt đầu.|Count what remains after the first draw.","Tính xác suất đúng.|Compute the correct probability."].map(bi),bi("Sau một truyện còn 2 truyện trong 8 cuốn. Xác suất là (3/9)·(2/8) = 1/12. Bình phương sẽ tính như có hoàn lại.|After one story there are 2 stories among 8 books. The probability is (3/9)·(2/8) = 1/12. Squaring assumes replacement."),bi("Đếm cặp cũng cho C(3; 2)/C(9; 2) = 3/36.|Counting pairs also gives C(3; 2)/C(9; 2) = 3/36."))],mission:bi("Con đánh số vài thẻ rồi liệt kê mọi cặp khác nhau để kiểm tra cách đếm.|Number some cards and list distinct pairs to verify the count.")},
      review:{cards:[
        flash(1,"Khi nào dùng tổ hợp?|When do combinations work?","Khi chọn nhóm không xét thứ tự.|When selecting groups without order."),
        flash(2,"Tử và mẫu phải thống nhất điều gì?|How must the two counts agree?","Cùng cách phân biệt kết quả.|Use the same outcome convention."),
        flash(3,"Đối của ít nhất một là gì?|What complements at least one?","Không có cái nào.|None."),
        flash(4,"Không hoàn lại ảnh hưởng thế nào?|What changes without replacement?","Mỗi lần rút làm giảm số vật còn lại.|Each draw reduces the remaining count."),
        flash(5,"Vì sao vẽ cây?|Why draw a tree?","Để theo dõi từng lượt và tránh bỏ sót.|To follow each draw and avoid omissions."),
      ]}}
  });
})(typeof window !== "undefined" ? window : globalThis);
