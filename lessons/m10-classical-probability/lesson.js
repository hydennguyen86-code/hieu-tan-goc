(function(root){
  'use strict';
  var KL=root.KL, S=KL.svg, prefix='m10cp-';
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
  var art=KL.widgets['m10-classical-probability/lab'].model.art;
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
    id:'m10-classical-probability',version:1,minutes:35,
    summary:bi('Hai màu có nghĩa là mỗi màu có xác suất một nửa không?|Do two colours mean each has probability one half?'),
    terms:["không gian mẫu|sample space","biến cố|event","biến cố đối|complement","đồng khả năng|equally likely"].map(bi),
    videos:[{kind:'video',lang:'vi',source:'VietJack THPT Official',verified:'2026-12-27',title:bi('Toán 10 Bài 26: Biến cố và định nghĩa cổ điển của xác suất|Events and classical probability (Vietnamese)'),url:'https://www.youtube.com/watch?v=-J-Bh8BfdOo'},
      {kind:'video',lang:'en',source:'Simple Learning Pro',verified:'2026-12-27',title:bi('Không gian mẫu và quy tắc biến cố đối|Probability, Sample Spaces, and the Complement Rule (6.1)'),url:'https://www.youtube.com/watch?v=ynjHKBCiGXY'}],
    steps:{
      hook:{scenario:bi("Giả sử ở hội sách tại Hà Nội, con rút ngẫu nhiên một trong bốn thẻ giống nhau về kích thước và khối lượng. Mỗi thẻ có cơ hội như nhau.|Suppose at a book fair in Hanoi you draw one of four cards of equal size and mass. Every card is equally likely."),figure:image([4,1,'?'],"Một thẻ cam chấm tròn và ba thẻ xanh hình vuông.|One orange dot card and three blue square cards."),
        prompt:bi('Hai màu có nghĩa là mỗi màu có xác suất một nửa không?|Do two colours mean each has probability one half?'),options:["Có|Yes","Không|No","Tùy số thứ tự|It depends on numbering"].map(bi).map(option),answer:1,
        reveal:bi("Mỗi thẻ có xác suất 1/4. Có ba thẻ xanh nên xác suất rút màu xanh là 3/4. Hai màu không có cùng số thẻ.|Each card has probability 1/4. Three are blue, so blue has probability 3/4. The colour counts differ.")},
      explore:{widget:'m10-classical-probability/lab',intro:bi('Con chọn trò rồi đoán. Mỗi câu chỉ tính lần đầu.|Choose a game and predict. Only the first try counts.'),
        tasks:[task(1,'Rút thẻ','Draw a card'),task(2,'Biến cố đối','Complement')]},
      why:{blocks:[
        chain("Ta đếm những gì?","What are we counting?",[
          step([3,1,'Ω'],"Ba thẻ mang ba số.|Three numbered cards.","Rút một thẻ là phép thử ngẫu nhiên. Không gian mẫu Ω gồm mọi kết quả có thể xảy ra.|Drawing one card is a random experiment. The sample space Ω contains all possible outcomes."),
          step([5,2,'A','yes'],"Gạch dưới các thẻ có chấm tròn.|Cards with dots are underlined.","Biến cố A là tập con của Ω. A xảy ra khi kết quả thuộc A.|An event A is a subset of Ω. It occurs if the outcome belongs to A."),
          step([6,4,'P(A) = n(A)/n(Ω)','yes'],"Bốn thẻ thuận lợi trong sáu thẻ.|Four favourable cards out of six.","Nếu Ω hữu hạn và các kết quả đồng khả năng, mỗi kết quả có xác suất 1/n(Ω). Cộng lại được P(A).|For finite Ω with equally likely outcomes, each has probability 1/n(Ω). Add the favourable probabilities to get P(A)."),
        ]),
        myth("Phải đếm trên cùng một không gian mẫu. Hai tên màu không nhất thiết là hai kết quả đồng khả năng.","Count in one sample space. Two colour names need not be equally likely outcomes."),
        check(ask("c1","predict","Giả sử hộp có 13 thẻ hình sao, 4 thẻ hình lá. Rút đều một thẻ. Chọn không gian mẫu nào để áp dụng trực tiếp công thức cổ điển?|Suppose a box has 13 star cards and 4 leaf cards. Draw one uniformly. Which sample space directly supports classical counting?",[
          ["Hai loại hình|The two shapes","Hai hình có cùng số thẻ không?|Do the shapes have equal counts?"],
          ["Chỉ các thẻ sao|Only star cards","Thẻ lá có thể xuất hiện không?|Can a leaf appear?"],
          ["Từng thẻ riêng|Individual cards","Mỗi thẻ có cùng cơ hội được rút.|Every card has the same chance."]
        ],2,"Nếu đánh số từ 1 đến 17, mỗi số có xác suất 1/17.|Numbering them from 1 to 17 gives each number probability 1/17.",null)),
        chain("Phần còn lại có ý nghĩa gì?","What does the rest mean?",[
          step([7,3,'Aᶜ = Ω ∖ A','no'],"Gạch dưới phần ngoài A.|The part outside A is underlined.","Biến cố đối Aᶜ xảy ra khi A không xảy ra. Mỗi kết quả thuộc đúng một trong hai phần.|The complement Aᶜ occurs when A does not. Each outcome belongs to exactly one part."),
          step([7,3,'P(Aᶜ) = 1 − P(A)','yes'],"Hai nhóm phủ hết các thẻ.|Two groups cover all cards.","Tổng xác suất hai phần là 1. Vì thế P(Aᶜ) = 1 − P(A).|The two probabilities sum to 1. Thus P(Aᶜ) = 1 − P(A)."),
          step([4,4,'P(Ω) = 1','yes'],"Mọi thẻ đều có chấm tròn.|Every card has a dot.","Biến cố chắc chắn Ω có xác suất 1. Biến cố không thể ∅ có xác suất 0.|The certain event Ω has probability 1. The impossible event ∅ has probability 0."),
          step([14,1,'0 < P(A) < 1','yes'],"Một thẻ được gạch dưới.|One underlined card.","Nguyên lí xác suất bé cho phép coi biến cố rất hiếm như không xảy ra trong một lần thử.|By the small probability principle, a very unlikely event may be treated as negligible in a single trial."),
        ]),
        myth("Xác suất bé không có nghĩa là không thể. Cần xét cả hậu quả và số lần thử trước khi bỏ qua.","Small does not mean impossible. Consider consequences and the number of trials before ignoring a risk."),
        check(ask("c2","compute","Rút đều một thẻ đánh số từ 1 đến 29, mỗi số một thẻ. Xác suất số chia hết cho 5 là bao nhiêu?|Draw uniformly from cards numbered 1 to 29, one per number. What is the probability of a multiple of 5?",[
          ["5/29","Có năm số là 5, 10, 15, 20 và 25.|There are five numbers, 5, 10, 15, 20 and 25."],
          ["6/29","Bội kế tiếp có vượt số cuối không?|Does the next multiple exceed the last card?"],
          ["1/5","Có chia hết cả dãy thành nhóm năm số không?|Can the whole range split into groups of five?"]
        ],0,"Bốn số cuối 26, 27, 28 và 29 làm mẫu số tăng mà không thêm bội nào của 5.|The last four numbers 26, 27, 28 and 29 increase the denominator without adding a multiple of 5.",null)),
      ]},
      summary:{figure:map([[art(5,3,'Ω'),'n(Ω)','n(Ω)'],[art(5,3,'A','yes'),'A ⊆ Ω','A ⊆ Ω'],[art(5,3,'Aᶜ','no'),'Ω ∖ A','Ω ∖ A']],"Từ toàn bộ thẻ đến biến cố và phần bù.","From all cards to an event and its complement."),keyPoints:[
          step([3,2,'Ω'],"Ba kết quả.|Three outcomes.","Liệt kê đủ các kết quả.|List every outcome."),
          step([8,2,'n(A)/n(Ω)','yes'],"Gạch dưới phần thuận lợi.|Favourable cards are underlined.","Đếm khi các kết quả đồng khả năng.|Count when outcomes are equally likely."),
          step([8,2,'1 − P(A)','no'],"Gạch dưới phần bù.|Complement underlined.","Biến cố đối gồm mọi kết quả còn lại.|The complement includes all other outcomes."),
      ],links:[{lesson:"m10-sets",note:bi("Biến cố đối là phần bù trong không gian mẫu.|The complement is taken within the sample space.")},{lesson:"m10-counting-rules",note:bi("Đếm các nhóm không trùng để tìm số kết quả.|Count disjoint groups to find outcome totals.")}]},
      practice:{questions:[
        ask("p1","find-error","Giả sử hai lần rút độc lập từ hai hộp giống nhau, mỗi hộp có một thẻ A và một thẻ B đồng khả năng. Bạn coi AA, AB, BB là ba kết quả đồng khả năng. Sai ở đâu?|Suppose independent draws from identical boxes each have equally likely cards A and B. A friend treats AA, AB, BB as equally likely. What is wrong?",[
          ["Đã tính cặp AA|Including pair AA","Hai hộp có cùng chứa A không?|Do both boxes contain A?"],
          ["Quên thứ tự BA|Omitting order BA","B ở hộp đầu và A ở hộp sau cũng xảy ra được.|B first and A second is possible too."],
          ["Đã tính cặp BB|Including pair BB","Lấy B ở hộp đầu có làm đổi hộp sau không?|Does the first draw change the second box?"]
        ],1,"Nếu gộp hai thứ tự khác chữ, xác suất nhóm đó là 2/4, gấp đôi xác suất của AA.|Grouping the two mixed orders gives probability 2/4, twice that of AA.",image([2,1,'A, B'],"Một hộp với hai thẻ.|One box with two cards.")),
        ask("p2","what-if","Giả sử con rút đều một thẻ, trả lại và trộn kỹ để mỗi lần độc lập. Sau ba lần đều rút được số lẻ, xác suất rút số lẻ lần tới thế nào?|Suppose you draw uniformly, replace and mix for independent trials. After three odd draws, how does the next odd probability compare to the original?",[
          ["Tăng lên|It rises","Kết quả cũ có thêm thẻ lẻ vào hộp không?|Do earlier results add odd cards?"],
          ["Giảm đi|It falls","Có thẻ lẻ nào bị lấy ra hẳn không?|Was any odd card permanently removed?"],
          ["Như cũ|It stays the same","Hộp được khôi phục và lần rút mới độc lập.|The box is restored and the next draw is independent."]
        ],2,"Nếu không trả lại thẻ, thành phần hộp thay đổi và cách tính có thể khác.|Without replacement the contents change and so may the probability.",image([5,0,'1 → 5'],"Ví dụ hộp có năm thẻ.|Example box with five cards.")),
        ask("p3","connect","Hình cho các thẻ đồng khả năng. A là rút số không quá 3. Thẻ nào vừa thuộc A vừa thuộc biến cố “rút số nhỏ hơn 3”?|Cards are equally likely. A means drawing at most 3. Which card belongs both to A and to the event of drawing below 3?",[
          ["Thẻ số 2|Card number 2","Số này thuộc cả hai biến cố nên chúng không đối nhau.|It belongs to both events, so they cannot be complements."],
          ["Thẻ số 3|Card number 3","Số này chỉ thuộc A, có mâu thuẫn với hai phần tách biệt không?|This belongs only to A. Does that contradict disjointness?"],
          ["Thẻ số 6|Card number 6","Con xét lại điều kiện của hai biến cố.|Check both event conditions."]
        ],0,"Biến cố đối thực sự là rút số lớn hơn 3.|The true complement is drawing above 3.",image([6,3,'A','yes'],"Các thẻ của A có gạch dưới.|Cards in A are underlined.")),
        numeric(bi("Giả sử rút đều một thẻ từ 40 thẻ, trong đó 7 thẻ có dấu sao. Xác suất không có sao bằng bao nhiêu phần trăm?|Suppose you draw uniformly from 40 cards including 7 stars. What percentage chance is there of no star?"),82.5,null,17.5,bi("Con đang tính cho thẻ có sao hay không có sao?|Are you counting stars or non-stars?"),bi("Tìm số thẻ phù hợp trước khi đổi ra phần trăm.|Count favourable cards before converting to a percentage."),bi("Có 40 − 7 = 33 thẻ không sao. Ta có 33/40 = 82,5%.|There are 40 − 7 = 33 non-stars. We have 33/40 = 82.5%.")),
        order(bi("Con xếp cách tính xác suất rút số nguyên tố từ các thẻ đồng khả năng ghi từ 1 đến 11, mỗi số một thẻ.|Order the steps for drawing a prime from equally likely cards numbered 1 to 11, one per number."),["Liệt kê các số nguyên tố 2, 3, 5, 7, 11.|List the primes 2, 3, 5, 7, 11.","Đếm danh sách được 5 số.|Count the list to get 5 numbers.","Chia số vừa đếm cho 11 được 5/11.|Divide that count by 11 to get 5/11."].map(bi),bi("Dòng nào cần danh sách trước?|Which step needs the list first?"),bi("Số 1 chỉ có một ước dương nên không phải số nguyên tố.|The number 1 has only one positive divisor and is not prime.")),
        ask("p6","connect","Rút đều một thẻ trong hình. Xác suất thẻ vừa có hình vuông vừa mang số chẵn là bao nhiêu?|Draw a card uniformly from the picture. What is the probability of a square and an even number?",[
          ["7/12","Con đã xét tính chẵn chưa?|Did you check parity?"],
          ["4/12","Các số phù hợp là 6, 8, 10 và 12.|The matching numbers are 6, 8, 10 and 12."],
          ["6/12","Mọi thẻ chẵn đều có hình vuông sao?|Do all even cards have squares?"]
        ],1,"Hai thẻ chẵn 2 và 4 bị loại vì mang chấm tròn.|Even cards 2 and 4 are excluded because they show dots.",image([12,5,'?'],"Thẻ có chấm tròn hoặc hình vuông và số riêng.|Cards show dots or squares and individual numbers.")),
      ]},
      apply:{intro:bi("Giả sử trường con chuẩn bị hội sách.|Suppose your school prepares a book fair."),questions:[
        ask("a1","real-world","Theo mô hình, một nhãn sách có xác suất in nhòe là 1/2000. Khi in nhiều nhãn, con nên hiểu thế nào?|A model gives each book label a 1/2000 chance of smudging. What does this mean for a large batch?",[
          ["Chắc chắn không nhòe|No smudges are possible","Xác suất này có bằng 0 không?|Is that probability zero?"],
          ["Cứ đủ 2000 là nhòe một|Exactly one per 2000","Xác suất có quy định lịch xảy ra không?|Does probability dictate a schedule?"],
          ["Vẫn có thể nhòe|Smudges remain possible","Mỗi lần ít khả năng nhưng có nhiều lần in.|Each is unlikely but there are many prints."]
        ],2,"Xác suất một nhãn bị nhòe không cho biết chắc số nhãn hỏng trong cả lô.|One label’s probability cannot determine the exact number damaged in a batch.",null),
        ask("a2","real-world","Có 31 phiếu khác nhau, 9 phiếu dành cho truyện và 8 phiếu dành cho thơ, còn lại cho sách khoa học. Rút đều một phiếu. Xác suất nhận sách khoa học là bao nhiêu?|Of 31 distinct slips, 9 are for stories and 8 for poetry. The rest are for science. Draw one uniformly. What is the probability of science?",[
          ["14/31","Có 31 − 9 − 8 = 14 phiếu khoa học.|There are 31 − 9 − 8 = 14 science slips."],
          ["17/31","Con vừa cộng phiếu thuộc nhóm nào?|Which categories did you just add?"],
          ["1/3","Ba loại có số phiếu bằng nhau không?|Do the three categories have equal counts?"]
        ],0,"Xác suất nhận sách khoa học cộng với xác suất nhận truyện hoặc thơ phải bằng 1.|The science probability and the probability of stories or poetry must sum to 1.",null),
        open(bi("Có hai hộp, hộp nhỏ có 2 thẻ, hộp lớn có 6 thẻ. Chọn đều một hộp rồi rút đều một thẻ. Mọi thẻ có cơ hội như nhau không? Giải thích.|Two boxes contain 2 and 6 cards. Pick a box uniformly then draw uniformly within it. Do all cards have equal chances? Explain."),["Tính xác suất của một thẻ cụ thể trong mỗi hộp.|Find one specific card’s probability per box.","So sánh hai giá trị.|Compare the values."].map(bi),bi("Mỗi hộp có cơ hội 1/2. Một thẻ hộp nhỏ có xác suất (1/2)·(1/2) = 1/4, còn hộp lớn là (1/2)·(1/6) = 1/12. Cách này không đều.|Each box has chance 1/2. A particular small-box card has probability (1/2)·(1/2) = 1/4, versus (1/2)·(1/6) = 1/12 in the large box. This is unequal."),bi("Muốn mỗi thẻ có cơ hội 1/8, con gộp cả hai hộp rồi rút đều.|For equal chances of 1/8, combine the boxes and draw uniformly."))],mission:bi("Con ghi các kết quả khi chọn một cuốn sách từ kệ của con.|List the outcomes of choosing one book from your shelf.")},
      review:{cards:[
        flash(1,"Ω gồm những gì?|What belongs to Ω?","Mọi kết quả có thể.|All possible outcomes."),
        flash(2,"Khi nào dùng tỉ số số phần tử?|When can you use a ratio of counts?","Không gian mẫu hữu hạn, các kết quả đồng khả năng.|Finite sample space with equally likely outcomes."),
        flash(3,"Biến cố đối xảy ra khi nào?|When does the complement occur?","Khi biến cố ban đầu không xảy ra.|When the original event does not occur."),
        flash(4,"Tính P(Aᶜ) thế nào?|How do you find P(Aᶜ)?","1 − P(A)"),
        flash(5,"Xác suất rất bé có nhất thiết bằng 0 không?|Must a tiny probability equal 0?","Không, biến cố vẫn có thể xảy ra.|No, the event may still occur."),
      ]}}
  });
})(typeof window !== "undefined" ? window : globalThis);
