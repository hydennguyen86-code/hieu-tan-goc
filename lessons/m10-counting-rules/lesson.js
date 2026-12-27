(function(root){
  'use strict';
  var KL=root.KL, S=KL.svg, prefix='m10cr-';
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
  var art=KL.widgets['m10-counting-rules/lab'].model.art;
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
    id:'m10-counting-rules',version:1,minutes:35,
    summary:bi('Có mấy cách chọn một món ăn và một đồ uống?|How many ways can you choose one dish and one drink?'),
    terms:["quy tắc cộng|sum rule","quy tắc nhân|product rule","sơ đồ cây|tree diagram"].map(bi),
    videos:[{kind:'video',lang:'vi',source:'VietJack THPT Official',verified:'2026-12-27',title:bi('Toán 10 Bài 23: Quy tắc đếm|Counting rules (Vietnamese)'),url:'https://www.youtube.com/watch?v=WTAu7ztA7vQ'},
      {kind:'video',lang:'en',source:'LMKMaths',verified:'2026-12-27',title:bi('Quy tắc cộng và quy tắc nhân|01 The Addition and Multiplication Principles'),url:'https://www.youtube.com/watch?v=yTsbGglDo04'}],
    steps:{
      hook:{scenario:bi("Giả sử căng tin trường ở Cần Thơ có 2 món ăn và 4 đồ uống khác nhau. Món nào cũng ghép được với mọi đồ uống.|Suppose a school canteen in Can Tho offers 2 dishes and 4 different drinks. Any pairing is allowed."),figure:image([[4,4],'?',true],"Hai nhánh món ăn, mỗi nhánh còn bốn lựa chọn.|Two dish branches, each with four further choices."),
        prompt:bi('Có mấy cách chọn một món ăn và một đồ uống?|How many ways can you choose one dish and one drink?'),options:["6","8","4"].map(bi).map(option),answer:1,
        reveal:bi("Với mỗi món ăn, con có đủ 4 cách chọn đồ uống. Hai nhóm suất ăn khác món nên không trùng nhau. Có 4 + 4 = 8 suất khác nhau.|Each dish goes with all 4 drinks. The groups differ by dish and do not overlap. There are 4 + 4 = 8 meals.")},
      explore:{widget:'m10-counting-rules/lab',intro:bi('Con chọn trò rồi đoán. Mỗi câu chỉ tính lần đầu.|Choose a game and predict. Only the first try counts.'),
        tasks:[task(1,'Chọn một món','Choose one item'),task(2,'Ghép một bộ','Make a set')]},
      why:{blocks:[
        chain("Khi nào cộng?","When do we add?",[
          step([[2,3],'A, B'],"Hai nhóm có hai và ba điểm cuối.|Two groups with two and three endpoints.","Mỗi đường đi từ gốc tới một điểm cuối biểu diễn một lựa chọn hoàn chỉnh.|Each path from the root to a leaf represents a complete choice."),
          step([[3,1],'3 + 1 = 4'],"Hai nhóm tách biệt.|Two separate groups.","Nếu mỗi kết quả thuộc đúng một nhóm, cộng số cách của các nhóm sẽ đếm đủ và không trùng.|If each outcome belongs to exactly one group, adding group sizes counts everything once."),
          step([[2,1,2],'2 + 1 + 2 = 5'],"Ba phần gồm riêng trái, chung, riêng phải.|Three parts for left only, shared and right only.","Nếu hai nhóm giao nhau, con tách phần chung ra và chỉ đếm một lần.|If groups overlap, separate the shared part and count it once."),
        ]),
        myth("Gặp chữ “hoặc”, con vẫn phải kiểm tra hai nhóm có phần chung không.","Even with “or”, check for overlap."),
        check(ask("c1","predict","Giả sử có 28 bạn chơi cầu lông, 17 bạn chơi bóng bàn, 6 bạn chơi cả hai. Cần phát mỗi bạn chơi ít nhất một môn một thẻ. Cần bao nhiêu thẻ?|Suppose 28 play badminton, 17 play table tennis and 6 play both. Each player gets one card. How many cards?",[
          ["45","Nhóm chơi cả hai đã được tính mấy lần?|How often did you count players in both groups?"],
          ["33","Nếu bỏ cả hai lượt thì ai mất thẻ?|Who loses a card if both copies are removed?"],
          ["39","Có 28 + 17 − 6 bạn khác nhau.|There are 28 + 17 − 6 distinct players."]
        ],2,"Con cũng có thể cộng 22 bạn chỉ chơi cầu lông, 11 bạn chỉ chơi bóng bàn và 6 bạn chơi cả hai.|Alternatively add 22 playing badminton only, 11 playing table tennis only and 6 playing both.",image([[1,1,1],'A ∖ B, A ∩ B, B ∖ A'],"Ba phần của hai nhóm.|Three parts of two groups."))),
        chain("Vì sao lại nhân?","Why multiply?",[
          step([[3,3],'3 + 3 = 2 × 3'],"Mỗi nhánh đầu có ba nhánh con.|Each first branch has three children.","Chọn lần lượt hai thứ. Với mỗi cách chọn thứ nhất, con đếm các cách chọn thứ hai.|Choose two things in sequence. For each first choice, count the possible second choices."),
          step([[2,2,2],'3 × 2 = 6'],"Ba nhóm bằng nhau.|Three equal groups.","Có m cách đầu, mỗi cách có n cách tiếp. Cộng n đúng m lần được m·n.|There are m first choices with n continuations each. Adding n exactly m times gives m·n."),
          step([[1,3,2],'1 + 3 + 2 = 6'],"Các nhánh có số con khác nhau.|The branches have different numbers of children.","Nếu số cách tiếp khác nhau, con cộng số điểm cuối của từng nhánh.|If continuation counts differ, add the leaf counts of individual branches."),
        ]),
        myth("Số có nhiều chữ số không bắt đầu bằng 0. Mã trên thẻ có thể bắt đầu bằng 0 nếu đề cho phép.","A multi-digit number cannot start with 0. A card code can if allowed."),
        check(ask("c2","compute","Giả sử một mã có một chữ cái trong 16 chữ cho trước rồi một chữ số từ 0 đến 9. Có bao nhiêu mã?|Suppose a code uses one of 16 letters followed by a digit from 0 to 9. How many codes?",[
          ["160","Mỗi chữ cái ghép được với 10 chữ số.|Each letter pairs with 10 digits."],
          ["144","Con đã tính cả hai đầu dãy chữ số chưa?|Did you count both endpoints of the digit range?"],
          ["26","Chỉ chọn chữ cái đã có mã đầy đủ chưa?|Does a letter alone complete the code?"]
        ],0,"Nếu bỏ các mã tận cùng bằng 0, mỗi chữ cái mất một cách ghép.|Removing codes ending in 0 loses one pairing per letter.",image([[10],'A → 0, …, 9'],"Các cách ghép chữ A với chữ số.|Pairings of A with a digit."))),
      ]},
      summary:{figure:map([[art([2,4],'2 + 4'),'A ∩ B = ∅','A ∩ B = ∅'],[art([3,3,3],'3 × 3'),'A → B','A → B']],"Chia nhóm hoặc chọn theo bước.","Split into groups or choose in steps."),keyPoints:[
          step([[1,2],'1 + 2'],"Hai nhóm riêng.|Two separate groups.","Cộng các nhóm không trùng.|Add disjoint groups."),
          step([[2,2,2,2],'4 × 2'],"Bốn nhánh đều nhau.|Four equal branches.","Nhân khi mỗi nhánh có cùng số cách tiếp.|Multiply for equal continuation counts."),
          step([[2,4,1],'2 + 4 + 1'],"Ba nhóm khác cỡ.|Three unequal groups.","Đếm điểm cuối khi các nhánh khác cỡ.|Count leaves for unequal branches."),
      ],links:[{lesson:"m10-sets",note:bi("Phần giao cho biết kết quả nào bị đếm hai lần khi cộng.|The intersection identifies outcomes counted twice when adding.")}]},
      practice:{questions:[
        ask("p1","find-error","Giả sử có 11 mẫu vở và 8 mẫu bút. Bạn muốn mua một vở và một bút bất kỳ, liệt kê đủ hai nhóm rồi cộng thành 19 cách. Sai ở đâu?|Suppose there are 11 notebook and 8 pen designs. A friend wants one of each, lists both groups and adds to get 19 ways. What is wrong?",[
          ["Liệt kê mẫu vở|Listing notebook designs","Mẫu vở có làm thay đổi bộ đồ không?|Does the notebook affect the set?"],
          ["Cộng hai số đếm|Adding both group sizes","Mỗi vở cần ghép với một bút.|Each notebook needs a pen."],
          ["Liệt kê mẫu bút|Listing pen designs","Hai bút khác mẫu có tạo hai bộ khác nhau không?|Do different pens make different sets?"]
        ],1,"Lập bảng 11 hàng và 8 cột, mỗi ô là một bộ. Có 88 ô.|An 11 by 8 table has 88 cells, one per set.",image([[8],'V',true],"Các lựa chọn sau một mẫu vở.|Choices after one notebook.")),
        ask("p2","what-if","Giả sử có 5 mẫu áo, mỗi áo ghép được với mọi quần. Nếu thêm một mẫu áo và giữ nguyên 13 mẫu quần, số bộ tăng thế nào?|Suppose there are 5 shirt designs and any shirt goes with any trousers. Add one shirt design and keep all 13 trouser designs. How does the count change?",[
          ["Tăng một bộ|One more outfit","Áo mới chỉ ghép với một quần thôi sao?|Does the shirt match only one pair?"],
          ["Tăng gấp đôi|Twice as many","Nếu ban đầu có nhiều áo thì sao?|What if there are many shirts already?"],
          ["Thêm mười ba bộ|Thirteen more outfits","Áo mới tạo thêm một hàng gồm 13 bộ.|The new shirt adds a row of 13 outfits."]
        ],2,"Với 5 mẫu áo ban đầu, hiệu là 6·13 − 5·13 = 13.|Starting with 5 shirts, the difference is 6·13 − 5·13 = 13.",null),
        ask("p3","connect","Giả sử có ba tuyến từ trường đến sân. Mỗi tuyến có các giờ xuất phát như hình. Vì sao không nhân số tuyến với số giờ của tuyến đầu?|Suppose three routes lead from school to the field. The tree shows departure options. Why not multiply by the first route’s departure count?",[
          ["Số giờ mỗi tuyến khác nhau|Departure counts differ by route","Có nhánh ít giờ hơn và nhánh nhiều giờ hơn.|Some routes have fewer departures, others more."],
          ["Ba tuyến có cùng đích đến|All routes end at one place","Đổi tuyến thì chuyến đi có đổi không?|Does switching routes change the trip?"],
          ["Điểm đầu của cây chỉ có một|The tree has just one root","Một gốc có thể có nhiều nhánh bằng nhau không?|Can one root have equal branches?"]
        ],0,"Đếm hết điểm cuối được 2 + 1 + 4 = 7 chuyến, còn 3·2 chỉ cho 6.|Counting leaves gives 2 + 1 + 4 = 7 trips, while 3·2 gives only 6.",image([[2,1,4],'A, B, C'],"Mỗi điểm cuối là một chuyến.|Each leaf represents one trip.")),
        numeric(bi("Dùng các chữ số từ 0 đến 7, con lập được bao nhiêu số có ba chữ số khác nhau?|Using digits from 0 to 7, how many three-digit numbers have distinct digits?"),294,null,336,bi("Con đã loại 0 ở hàng trăm chưa?|Did you exclude 0 in the hundreds place?"),bi("Tách hàng trăm rồi xét các chữ số còn lại.|Start with hundreds, then consider remaining digits."),bi("Hàng trăm có 7 cách. Hàng chục còn 7 cách kể cả 0. Hàng đơn vị còn 6 cách. Có 7·7·6 = 294 số.|Hundreds have 7 choices. Tens have 7 including 0. Units have 6. There are 7·7·6 = 294 numbers.")),
        order(bi("Con xếp cách đếm các số chẵn có hai chữ số khác nhau từ các chữ số 0, 2, 5.|Order the steps to count even two-digit numbers with distinct digits from 0, 2, 5."),["Chia theo hàng đơn vị là 0 hoặc 2.|Split by units digit 0 or 2.","Liệt kê theo nhánh được 20, 50 và 52.|List the branches to get 20, 50 and 52.","Đếm danh sách được 3 số.|Count the list to get 3 numbers."].map(bi),bi("Dòng nào cần dùng danh sách đã lập?|Which step needs the finished list?"),bi("Số 25 lẻ, còn 02 chỉ biểu diễn số 2.|The number 25 is odd and 02 represents just 2.")),
        ask("p6","connect","Giả sử học sinh chọn một môn rồi một ca tập. Hình cho hai môn, mỗi chấm cuối là một ca của môn đó. Có bao nhiêu cách đăng ký?|Suppose pupils pick a sport then a session. The diagram shows two sports. Each leaf is one session of its sport. How many registrations are possible?",[
          ["30 cách chọn|30 choices","Có cần chọn ca ở cả hai môn không?|Must you choose a session in both sports?"],
          ["11 cách chọn|11 choices","Hai nhánh cho 5 và 6 cách.|The branches give 5 and 6 choices."],
          ["12 cách chọn|12 choices","Nhánh ngắn có đủ sáu điểm cuối không?|Does the shorter branch have six leaves?"]
        ],1,"Dù hai ca trùng giờ, khác môn vẫn là hai đăng ký khác nhau.|Sessions at the same time in different sports still count separately.",image([[5,6],'A, B'],"Hai môn với các ca tập riêng.|Two sports with separate sessions.")),
      ]},
      apply:{intro:bi("Giả sử trường con tổ chức ngày hội thể thao.|Suppose your school holds a sports day."),questions:[
        ask("a1","real-world","Hai bảng thi đấu không có đội chung. Con cần chọn một đội bất kỳ để phỏng vấn. Cách tính nào phù hợp?|Two pools share no teams. Pick one team to interview. Which calculation fits?",[
          ["Nhân số đội hai bảng|Multiply the pool sizes","Phỏng vấn một đội hay một cặp đội?|Interview one team or a pair?"],
          ["Lấy hiệu hai số đội|Subtract the pool sizes","Bảng ít đội hơn có bị loại không?|Is the smaller pool excluded?"],
          ["Cộng số đội hai bảng|Add both team counts","Một đội chỉ xuất hiện ở một bảng.|Each team occurs in just one pool."]
        ],2,"Nếu cần một trận giao hữu giữa hai bảng thì mới ghép mỗi đội bên này với từng đội bên kia.|For a match across pools, pair each team in one with each team in the other.",image([[3,2],'A, B'],"Hai bảng thi đấu minh họa.|Two example pools.")),
        ask("a2","real-world","Quầy có 8 món chính, 9 loại nước. Mỗi suất gồm một món và một nước. Có 3 cặp hết hàng, các cặp khác đều còn. Con in thực đơn gồm bao nhiêu suất khác nhau?|There are 8 dishes and 9 drinks. A meal pairs one of each. Exactly 3 pairs are unavailable. How many different meals should you print?",[
          ["69 suất|69 meals","Bỏ 3 cặp khỏi 72 cặp ban đầu.|Remove 2 pairs from the original 72."],
          ["48 suất|48 meals","Hết ba cặp có phải hết ba loại nước không?|Do three missing pairs remove three drinks entirely?"],
          ["14 suất|14 meals","Mỗi dòng thực đơn đã có đủ hai thứ chưa?|Does each menu entry include both items?"]
        ],0,"Gạch ba ô trong bảng ghép, không gạch cả hàng hay cả cột.|Cross out three cells in the pairing table, leaving the other cells in their rows and columns.",null),
        open(bi("Mã vé gồm một chữ trong A, B, C rồi hai chữ số từ 0 đến 9, được lặp. Có đủ mã khác nhau cho 310 vé không? Giải thích.|Ticket codes use one letter from A, B, C then two digits from 0 to 9 with repeats allowed. Are there enough distinct codes for 310 tickets? Explain."),["Đếm số mã cho từng chữ.|Count codes per letter.","So tổng số mã với số vé.|Compare total codes with tickets."].map(bi),bi("Mỗi chữ có 10·10 = 100 đuôi, kể cả 00. Ba chữ cho 300 mã, thiếu 10 mã cho 310 vé.|Each letter allows 10·10 = 100 endings including 00. Three letters give 300 codes, short by 10 for 310 tickets."),bi("Thêm một chữ đầu sẽ có thêm 100 mã.|Adding another initial letter gives 100 more codes."))],mission:bi("Con vẽ cây cho các cách ghép áo và mũ của con.|Draw a tree for combinations of your own shirts and caps.")},
      review:{cards:[
        flash(1,"Khi nào cộng trực tiếp?|When can you add directly?","Các nhóm không trùng và bao hết kết quả.|The groups are disjoint and cover all outcomes."),
        flash(2,"Vì sao nhân?|Why multiply?","Đó là cộng nhiều nhóm bằng nhau.|It adds equal groups."),
        flash(3,"Điểm cuối của cây cho biết gì?|What does a leaf show?","Một kết quả hoàn chỉnh.|A complete outcome."),
        flash(4,"Hai nhóm có phần chung thì làm sao?|What if two groups overlap?","Cộng rồi trừ phần chung một lần.|Add and subtract the overlap once."),
        flash(5,"Số có nhiều chữ số bắt đầu bằng gì?|What starts a multi-digit number?","Một chữ số khác 0.|A nonzero digit."),
      ]}}
  });
})(typeof window !== "undefined" ? window : globalThis);
