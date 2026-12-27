(function(root){
  'use strict';
  var KL=root.KL, S=KL.svg, prefix='m10pm-';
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
  var art=KL.widgets['m10-permutations/lab'].model.art;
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
    id:'m10-permutations',version:1,minutes:35,
    summary:bi('Đổi chỗ hai bạn trên danh sách có làm đổi đội không?|Does swapping two names on the list change the team?'),
    terms:["hoán vị|permutation","chỉnh hợp|ordered selection","tổ hợp|combination","giai thừa|factorial"].map(bi),
    videos:[{kind:'video',lang:'vi',source:'VietJack THPT Official',verified:'2026-12-27',title:bi('Toán 10 Bài 24: Hoán vị, chỉnh hợp và tổ hợp|Permutations and combinations (Vietnamese)'),url:'https://www.youtube.com/watch?v=ooG2G7KB6bo'},
      {kind:'video',lang:'en',source:'The Organic Chemistry Tutor',verified:'2026-12-27',title:bi('Hoán vị, chỉnh hợp và tổ hợp|Permutations and Combinations Tutorial'),url:'https://www.youtube.com/watch?v=XJnIdRXUi7A'}],
    steps:{
      hook:{scenario:bi("Giả sử trường ở Đà Nẵng chọn một đội chạy tiếp sức. Danh sách chỉ ghi thành viên, chưa ghi lượt chạy.|Suppose a school in Da Nang selects a relay team. The list records membership only, before running order is set."),figure:image([['ABCD'],'?'],"Danh sách gồm bốn bạn.|A list of four runners."),
        prompt:bi('Đổi chỗ hai bạn trên danh sách có làm đổi đội không?|Does swapping two names on the list change the team?'),options:["Có đổi đội|The team changes","Đội vẫn thế|The team stays the same","Tùy tốc độ|It depends on speed"].map(bi).map(option),answer:1,
        reveal:bi("Đội vẫn gồm những bạn cũ. Nếu danh sách ghi ai chạy lượt nào thì đổi chỗ lại làm đổi phương án thi đấu.|The same runners remain. If the list assigned running positions, swapping names would change the race plan.")},
      explore:{widget:'m10-permutations/lab',intro:bi('Con chọn trò rồi đoán. Mỗi câu chỉ tính lần đầu.|Choose a game and predict. Only the first try counts.'),
        tasks:[task(1,'Phân vai','Assign roles'),task(2,'Chọn nhóm','Pick a group')]},
      why:{blocks:[
        chain("Xếp hết hay chỉ xếp một phần?","Arrange all or just some?",[
          step([['ABC','BAC'],'3 × 2 × 1'],"Hai hàng khác thứ tự.|Two different orders.","Xếp n vật phân biệt thành một hàng là một hoán vị. Mỗi lần đặt, con bớt một lựa chọn.|Ordering n distinct objects in a row gives a permutation. Each placement removes one choice."),
          step([['ABCD','????'],'n! = n·(n−1)···1'],"Bốn thẻ và bốn chỗ.|Four cards and four slots.","Quy tắc nhân cho n! cách, đọc là n giai thừa. Có đúng một cách xếp hàng rỗng nên 0! = 1.|Multiplication gives n! orders, read n factorial. There is just one empty arrangement, so 0! = 1."),
          step([['ABCDE','AC'],'A(n; k) = n!/(n−k)!'],"Chọn hai thẻ rồi xếp.|Two cards chosen in order.","Chọn và xếp k trong n vật là chỉnh hợp. Dừng sau k bước nên bỏ phần (n−k)! của tích.|Choosing and ordering k of n objects gives an ordered selection. Stop after k steps and cancel the remaining (n−k)!."),
        ]),
        myth("Ở đây 0 ≤ k ≤ n, n và k nguyên. Mỗi vật chỉ dùng một lần. Nếu cho lặp, số lựa chọn không giảm như vậy.","Here n and k are integers with 0 ≤ k ≤ n. Use each item once. Repetition changes the count."),
        check(ask("c1","predict","Giả sử lớp chọn hai bạn khác nhau làm người dẫn và người bấm giờ. Đổi nhiệm vụ giữa hai bạn thì điều gì thay đổi?|Suppose two pupils serve as host and timekeeper. What changes if they swap jobs?",[
          ["Số bạn được chọn|Number of pupils selected","Sau khi đổi có ai rời đi không?|Does anyone leave?"],
          ["Thành viên của nhóm|Group membership","Có bạn mới nào tham gia không?|Does anyone new join?"],
          ["Cách phân công|Assignment of duties","Người dẫn mới là người bấm giờ cũ.|The former timekeeper now hosts."]
        ],2,"Cùng một cặp bạn cho hai chỉnh hợp khi hai nhiệm vụ khác nhau.|One pair gives two ordered selections when the jobs differ.",image([['AB','BA'],'1, 2'],"Hai thẻ đổi vị trí.|Two cards swap places."))),
        chain("Vì sao phải chia?","Why divide?",[
          step([['ABC','ACB','BAC'],'3!'],"Ba thứ tự của cùng ba thẻ.|Three orders of the same cards.","Chỉ chọn k vật, không xếp, ta được một tổ hợp. Mỗi nhóm cho k! thứ tự.|Choosing k objects without ordering gives a combination. Each group produces k! orders."),
          step([['AB','BA'],'C(n; k) = A(n; k)/k!'],"Hai hàng dùng chung hai thẻ.|Two orders use the same two cards.","Đếm có thứ tự rồi chia cho số lần đếm mỗi nhóm, được C(n; k) = n!/(k!(n−k)!).|Divide the ordered count by the repetitions per group to obtain C(n; k) = n!/(k!(n−k)!)."),
          step([['ABCDE','AB','CDE'],'C(n; k) = C(n; n−k)'],"Một nhóm và phần còn lại.|One subset and its complement.","Chọn k vật cũng quyết định n − k vật còn lại. Hai cách mô tả ứng với nhau từng cặp.|Choosing k objects fixes the remaining n − k objects. The two descriptions pair up exactly."),
        ]),
        myth("Đừng chia cho số người được chọn. Con cần chia cho số cách xếp họ, dù đôi khi hai số tình cờ bằng nhau.","Divide by the number of orders, even if it happens to equal the number of people selected."),
        check(ask("c2","compute","Giả sử có 11 bạn đăng ký. Chọn 3 bạn làm ban trang trí không phân vai. Có mấy cách?|Suppose 11 pupils sign up. How many ways can you pick 3 decorators without assigning roles?",[
          ["165","Lấy 11·10·9 chia cho 3! được 165.|Divide 11·10·9 by 3! to get 165."],
          ["990","Đổi thứ tự ba tên có đổi nhóm không?|Does reordering three names change the group?"],
          ["330","Ba người có đúng ba thứ tự thôi sao?|Do three people have only three orders?"]
        ],0,"Chọn 8 bạn ở ngoài ban cũng xác định đúng một ban trang trí.|Selecting the 8 pupils left out also determines one decorating team.",image([['???'],'k = 3'],"Ba vị trí chưa điền.|Three empty spaces."))),
      ]},
      summary:{figure:map([[art(['ABC','CAB'],'n!'),'n → n','n → n'],[art(['ABC','CB'],'A(n; k)'),'n → k','n → k'],[art(['AB','BA'],'C(n; k)'), '÷ k!', '÷ k!']],"Xếp hết, xếp một phần, chọn nhóm.","Arrange all, arrange some, choose a group."),keyPoints:[
          step([['ABCD','DCBA'],'Pₙ = n!'],"Hai cách xếp hàng.|Two lineups.","Hoán vị xếp hết các vật.|Permutations arrange every object."),
          step([['ABCD','BD'],'A(n; k)'],"Một cặp có thứ tự.|An ordered pair.","Chỉnh hợp có xét thứ tự.|Ordered selections distinguish order."),
          step([['CD','DC'],'C(n; k)'],"Một nhóm viết hai cách.|One group written two ways.","Tổ hợp bỏ qua thứ tự.|Combinations ignore order."),
      ],links:[{lesson:"m10-counting-rules",note:bi("Nhân số cách điền từng vị trí để đếm các hàng.|Multiply choices for successive slots to count lineups.")}]},
      practice:{questions:[
        ask("p1","find-error","Bạn xếp 8 quyển sách khác nhau, viết A(8; 8) = 8!/0!, rồi thay 0! bằng 0 và kết luận không chia được. Sai đầu tiên ở đâu?|A friend orders 8 distinct books, writes A(8; 8) = 8!/0!, replaces 0! by 0 and says division fails. Where is the first error?",[
          ["Dùng chỉnh hợp|Using ordered selections","Có được chọn hết cả 8 quyển không?|Can you choose all 8 books?"],
          ["Thay giá trị 0!|Evaluating 0!","Còn lại hàng rỗng vẫn có một cách xếp.|There is one way to arrange an empty row."],
          ["Viết mẫu là 0!|Writing 0! below","Con thử tính n − k.|Compute n − k."]
        ],1,"Xếp thẳng từ trái sang phải cũng cho 8! = 40 320 cách.|Ordering directly from left to right gives 8! = 40,320 ways.",null),
        ask("p2","what-if","Nếu thay chọn 4 bạn trong 19 bạn bằng chọn 15 bạn trong cùng nhóm, đều không phân vai, số cách thay đổi thế nào?|If you choose 15 instead of 4 from the same 19 pupils, with no roles, how does the count change?",[
          ["Tăng lên|It increases","Nhóm lớn hơn có ít hay nhiều người ở ngoài?|How many people remain outside a larger group?"],
          ["Giảm đi|It decreases","Mỗi nhóm nhỏ có mấy phần bù?|How many complements does each small group have?"],
          ["Giữ nguyên|It stays equal","Mỗi nhóm 4 bạn ứng với 15 bạn còn lại.|Every group of 4 corresponds to the remaining 15."]
        ],2,"Hai mẫu số 4!·15! và 15!·4! chỉ đổi thứ tự thừa số.|The denominators 4!·15! and 15!·4! only swap factors.",image([['ABCD','?'],'19 − 4'],"Nhóm bốn bạn và phần còn lại chưa ghi.|A group of four and its unlisted complement.")),
        ask("p3","connect","Mỗi hàng ghi ba người đoạt giải theo thứ tự nhất, nhì, ba. Hình có bao nhiêu kết quả trao giải khác nhau?|Each row lists gold, silver and bronze winners in order. How many distinct award results are shown?",[
          ["Hai kết quả|Two outcomes","Hàng đầu trùng hàng cuối, hàng giữa đổi ngôi.|First and last match. The middle changes ranks."],
          ["Một kết quả|One outcome","Người nhận giải nhất có luôn như nhau không?|Is the gold winner always the same?"],
          ["Ba kết quả|Three outcomes","Con so hàng đầu với hàng cuối nhé.|Compare the first and last rows."]
        ],0,"Nếu chỉ hỏi nhóm được giải thì cả ba hàng cùng chỉ một nhóm.|If only membership mattered, all three rows would describe one group.",image([['BCD','CDB','BCD'],'I, II, III'],"Ba hàng ghi người nhận giải.|Three rows of winners.")),
        numeric(bi("Giả sử có 9 vận động viên chạy chung kết, không ai về cùng lúc. Có mấy cách xác định ba hạng đầu?|Suppose 9 runners finish without ties. How many ordered top-three results are possible?"),504,null,84,bi("Ba người đổi hạng có tính riêng không?|Do rank swaps count separately?"),bi("Sau mỗi hạng còn bao nhiêu người?|How many remain after each rank?"),bi("Ba hạng lần lượt có 9, 8, 7 cách nên có 9·8·7 = 504 kết quả.|The ranks have 9, 8 and 7 choices, giving 9·8·7 = 504 outcomes.")),
        order(bi("Con xếp cách đếm nhóm 4 bạn trong 10 bạn bằng chỉnh hợp.|Order the steps to count groups of 4 from 10 using ordered selections."),["Đếm có thứ tự được 10·9·8·7 = 5040.|Count ordered selections to get 10·9·8·7 = 5040.","Trong 5040 lượt, mỗi nhóm xuất hiện 4! = 24 lần.|Among the 5040 selections each group appears 4! = 24 times.","Chia 5040 cho 24 được 210 nhóm.|Divide 5040 by 24 to get 210 groups."].map(bi),bi("Dòng nào cần tổng số lượt trước?|Which step needs the total count first?"),bi("Nếu chia cho 4, mỗi nhóm vẫn còn được tính 6 lần.|Dividing by 4 would still count each group 6 times.")),
        ask("p6","connect","Giả sử xếp 7 thẻ khác nhau thành hàng. Giữ A ở đầu và F ở cuối như hình. Có mấy cách xếp?|Suppose 7 distinct cards form a row. Keep A first and F last as shown. How many arrangements?",[
          ["5040 hàng|5040 rows","Cả bảy vị trí đều tự do sao?|Are all seven positions free?"],
          ["120 hàng|120 rows","Năm thẻ giữa xếp được 5! cách.|The middle five have 5! orders."],
          ["240 hàng|240 rows","Có được đổi hai đầu không?|Can the ends swap?"]
        ],1,"Cố định thêm thẻ thứ hai thì chỉ còn 4! = 24 cách.|Fixing the second card too leaves only 4! = 24 arrangements.",image([['A?????F'],'A → F'],"Hai đầu cố định.|Both ends are fixed.")),
      ]},
      apply:{intro:bi("Giả sử trường con tổ chức hội thao.|Suppose your school holds a sports festival."),questions:[
        ask("a1","real-world","Mỗi cặp đội khác nhau gặp nhau đúng một lần, không phân sân nhà hay sân khách. Con chọn cách nào để lập lịch không trùng?|Each pair of different teams meets once, with no home or away distinction. How can you list matches without duplicates?",[
          ["Xếp hàng toàn bộ đội|Order all the teams","Một trận cần bao nhiêu đội?|How many teams play one match?"],
          ["Ghi cả hai thứ tự|List both orders","Đảo tên có tạo thêm trận không?|Does swapping names create a match?"],
          ["Chọn từng cặp đội|Choose each pair","Mỗi cặp không thứ tự cho một trận.|Each unordered pair gives one match."]
        ],2,"Có thể đánh số đội và luôn viết số nhỏ hơn trước.|Number the teams and always write the smaller number first.",null),
        ask("a2","real-world","Ban tổ chức có 12 người. Cần một trưởng ban và hai thư ký ngang vai, không kiêm nhiệm. Có mấy cách?|There are 12 organisers. Choose one chair and two equal secretaries, all distinct. How many ways?",[
          ["660 cách|660 ways","Có 12 cách chọn trưởng ban rồi C(11; 2) cách chọn thư ký.|There are 12 choices for chair then C(11; 2) secretary pairs."],
          ["220 cách|220 ways","Chọn ba người đã biết trưởng ban chưa?|Does choosing three identify the chair?"],
          ["1320 cách|1320 ways","Hai thư ký có phân cấp không?|Are the secretaries ranked?"]
        ],0,"Chọn nhóm ba người trước rồi chọn trưởng ban trong nhóm cũng được 220·3 = 660.|Pick three first and name one chair to get 220·3 = 660.",null),
        open(bi("Từ 8 bạn, con lập đội 4 người rồi xếp lượt chạy tiếp sức. Bạn nói chỉ cần đếm đội. Con tính số phương án và giải thích.|From 8 pupils form a team of 4 and set the relay order. A friend counts teams only. Find and explain the number of plans."),["Tính số đội.|Count teams.","Xét thứ tự chạy trong mỗi đội.|Consider orders within each team."].map(bi),bi("Có C(8; 4) = 70 đội. Mỗi đội có 4! = 24 thứ tự nên có 70·24 = 1680 phương án.|There are C(8; 4) = 70 teams. Each has 4! = 24 orders so there are 70·24 = 1680 plans."),bi("Chọn thẳng từng lượt cũng cho 8·7·6·5 = 1680.|Choosing each leg directly also gives 8·7·6·5 = 1680."))],mission:bi("Con dùng thẻ giấy để thử đổi thứ tự trong một nhóm.|Use paper cards to try different orders within a group.")},
      review:{cards:[
        flash(1,"0! bằng bao nhiêu?|What is 0!?","1"),
        flash(2,"Xếp n vật khác nhau thành hàng có mấy cách?|How many rows of n distinct objects?","n!"),
        flash(3,"Chỉnh hợp chập k của n có công thức nào?|How many ordered selections of k from n?","A(n; k) = n!/(n−k)!"),
        flash(4,"Vì sao chia cho k! khi đếm tổ hợp?|Why divide by k! for combinations?","Mỗi nhóm có k! thứ tự.|Each group has k! orders."),
        flash(5,"Chọn nhóm hay chọn phần bù có cùng số cách không?|Do subsets and their complements have equal counts?","Có, C(n; k) = C(n; n−k).|Yes, C(n; k) = C(n; n−k)."),
      ]}}
  });
})(typeof window !== "undefined" ? window : globalThis);
