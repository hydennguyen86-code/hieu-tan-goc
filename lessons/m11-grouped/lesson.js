(function(root){
  'use strict';
  var KL=root.KL, S=KL.svg, prefix='m11b08-';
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
  var art=KL.widgets['m11-grouped/lab'].model.art;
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
    id:'m11-grouped',version:1,minutes:35,
    summary:bi('Bạn chạy đúng 20 giây được tính vào nhóm nào?|Which group includes a runner finishing in exactly 20 seconds?'),
    terms:["Nhóm|Class","Tần số|Frequency","Độ dài nhóm|Class width","Giá trị đại diện|Class midpoint"].map(bi),
    videos:[{kind:'video',lang:'vi',source:'VietJack THPT Official',verified:'2026-12-28',title:bi('Toán 11 Bài 8: Mẫu số liệu ghép nhóm|Grouped samples (Vietnamese)'),url:'https://www.youtube.com/watch?v=UFbuJHIL99A'},
      {kind:'video',lang:'en',source:'Math with Mr. J',verified:'2026-12-28',title:bi('Lập bảng tần số ghép nhóm|How to Make a Grouped Frequency Table'),url:'https://www.youtube.com/watch?v=2YtYsaKelmY'}],
    steps:{
      hook:{scenario:bi("Giả sử lớp chia thời gian chạy thành [10; 20) và [20; 30) giây.|Suppose the class groups running times in seconds into [10, 20) and [20, 30)."),figure:image([10,10,[-1,-1],'20'],"Hai nhóm gặp nhau ở 20|Two classes meet at 20"),
        prompt:bi('Bạn chạy đúng 20 giây được tính vào nhóm nào?|Which group includes a runner finishing in exactly 20 seconds?'),options:["Nhóm đầu|First class","Nhóm sau|Second class","Cả hai nhóm|Both classes"].map(bi).map(option),answer:1,
        reveal:bi("Ngoặc tròn loại 20 khỏi nhóm đầu. Ngoặc vuông nhận 20 vào nhóm sau.|The parenthesis excludes 20 from the first class. The square bracket includes it in the second.")},
      explore:{widget:'m11-grouped/lab',intro:bi('Con chọn trò rồi đoán. Mỗi câu chỉ tính lần đầu.|Choose a game and predict. Only the first try counts.'),
        tasks:[task(1,'Chọn nhóm','Choose a class'),task(2,'Đếm tần số','Count frequencies')]},
      why:{blocks:[
        chain("Mỗi lượt chạy vào một nhóm","One class per run",[
          step([10,5,[-1,-1,-1],'10 ≤ x < 25'],"Ba khoảng dài 5|Three intervals of width 5","Giả sử có bốn thời gian 12, 15, 15 và 22 giây. Chia từ 10 đến dưới 25.|Suppose four times are 12, 15, 15 and 22 seconds. Split the range from 10 to just below 25."),
          step([10,5,[1,0,0],'10 ≤ 12 < 15',0],"Ghi lượt đầu|Record the first run","12 nằm trong [10; 15). Số lượt đã ghi trong nhóm là tần số hiện tại.|12 lies in [10, 15). The number of runs recorded in a class is its current frequency."),
          step([10,5,[1,2,0],'15 ≤ 15 < 20',1],"Thêm hai lượt bằng nhau|Add two equal times","Hai lượt cùng đạt 15 vẫn là hai quan sát riêng. Cả hai vào nhóm giữa.|Two times of 15 still count as separate observations. Both enter the middle class."),
          step([10,5,[1,2,1],'1 + 2 + 1 = 4',2],"Đếm đủ bốn lượt|All four runs counted","22 vào nhóm cuối. Tổng tần số bằng cỡ mẫu vì mỗi lượt được ghi đúng một lần.|22 enters the last class. Frequencies sum to the sample size because each run is counted once."),
        ]),
        myth("Nhóm cuối cũng bỏ đầu phải nếu kết thúc bằng ngoặc tròn.","Even the last class excludes its right endpoint if it ends with a parenthesis."),
        check(ask("c1","predict","Vì sao không nên dùng [32; 36] và [36; 40] khi mẫu có số 36?|Why avoid [32, 36] and [36, 40] if the sample contains 36?",[
          ["Hai khoảng dài khác nhau|The widths are unequal","Thử trừ hai đầu mỗi khoảng.|Subtract the endpoints of each interval."],
          ["Số 36 bị bỏ ngoài|36 falls outside both","Xem ý nghĩa ngoặc vuông.|Review the square brackets."],
          ["Số 36 thuộc cả hai|36 belongs to both","Mỗi khoảng đều đóng ở mốc chung.|Each interval includes the shared boundary."]
        ],2,"Có thể sửa thành [32; 36) và [36; 40] để mỗi giá trị từ 32 đến 40 chỉ có một chỗ.|Use [32, 36) and [36, 40] so every value from 32 through 40 has exactly one place.",null)),
        chain("Một cột cho biết gì?","What does a bar tell us?",[
          step([20,6,[3,5,2],'32 − 26 = 6',1],"Nhóm giữa dài 6|Middle class of width 6","Giả sử nhóm [26; 32) có năm lượt. Độ dài nhóm bằng đầu phải trừ đầu trái.|Suppose [26, 32) contains five runs. Its width is the right endpoint minus the left."),
          step([20,6,[3,5,2],'(26 + 32) ÷ 2 = 29',1],"Trung điểm là 29|The midpoint is 29","Lấy trung điểm làm giá trị đại diện vì nó cách đều hai đầu nhóm.|Use the midpoint as a representative because it is equally far from both endpoints."),
          step([20,6,[3,5,2],'27 → 30',1],"Thay một lượt trong nhóm|Replace one run within a class","Đổi một lượt từ 27 sang 30 không làm cột đổi chiều cao. Bảng không giữ từng số gốc.|Changing one time from 27 to 30 leaves the bar unchanged. Grouping loses individual values."),
        ]),
        myth("Giá trị đại diện có thể không xuất hiện lần nào.","The midpoint may never occur in the sample."),
        check(ask("c2","compute","Nhóm [42; 52) có tần số 8. Giá trị đại diện bằng bao nhiêu?|Class [42, 52) has frequency 8. Find its midpoint.",[
          ["47","Khoảng cách đến mỗi đầu đều bằng 5.|Both endpoints are five units away."],
          ["10","Con vừa tính độ dài.|That is the width."],
          ["8","Con đang đếm số lượt.|That counts observations."]
        ],0,"Đi từ 42 thêm nửa độ dài nhóm, tức (52 − 42) ÷ 2.|Move from 42 by half the width, (52 − 42) ÷ 2.",image([32,10,[3,8,4],"x",1],"Cột giữa có tám lượt|Eight observations in the middle"))),
      ]},
      summary:{figure:map([[art(0,5,[1,3],'5 ≤ x < 10',1),'[5; 10)','[5, 10)'],[art(0,5,[1,3],'1 + 3 = 4'),'n = 4','n = 4']],"Xếp nhóm rồi cộng tần số","Classify then add frequencies"),keyPoints:[
          step([0,5,[1,3],'5 ≤ x < 10',1],"Mốc chung vào bên phải|Boundary goes right","[a; b) lấy a và bỏ b.|[a, b) includes a and excludes b."),
          step([0,5,[1,3],'n = 4'],"Cỡ mẫu bằng bốn|Sample size four","Tần số đếm cả các lần lặp.|Frequencies include repeats."),
          step([0,6,[1,3],'(6 + 12) ÷ 2 = 9',1],"Trung điểm nhóm sau|Second midpoint","Giá trị đại diện là trung bình hai đầu nhóm.|The midpoint averages the two endpoints."),
      ],links:[{lesson:"m10-data-centre",note:bi("So với mẫu gốc, ta mất thông tin nào?|What information is lost compared with raw data?")}]},
      practice:{questions:[
        ask("p1","find-error","Một bạn xếp 18 vào [12; 18) vì đó là đầu mút. Bạn quên điều gì?|A student puts 18 in [12, 18) because it is an endpoint. What was overlooked?",[
          ["Đầu trái cần bỏ|Exclude the left end","Đọc dấu đứng trước 12.|Read the symbol before 12."],
          ["Đầu phải mở|Right end is open","Điều kiện x < 18 là nghiêm ngặt.|The condition x < 18 is strict."],
          ["Phải làm tròn trước|Rounding comes first","Đề có yêu cầu đổi độ chính xác không?|Is a change in precision required?"]
        ],1,"Thử thay 18 vào 12 ≤ x < 18. Vế thứ hai sai vì 18 bằng chính nó.|Substitute 18 into 12 ≤ x < 18. The second comparison fails because 18 equals itself.",null),
        ask("p2","what-if","Gộp hai nhóm kề nhau không giao nhau. Tần số mới liên hệ thế nào với hai tần số cũ?|Merge two adjacent disjoint classes. How does the new frequency relate to the old ones?",[
          ["Lấy số lớn hơn|Take the larger","Xét khi cả hai đều có lượt.|Consider two nonempty classes."],
          ["Tính trung bình|Take the mean","Có lượt nào bị loại khi gộp không?|Does merging remove any observations?"],
          ["Cộng hai số|Add the counts","Không có quan sát chung cần trừ đi.|There is no overlap to subtract."]
        ],2,"Chẳng hạn gộp hai nhóm có 4 và 7 lượt thì cả 11 lượt đều được giữ.|For instance, merging classes with 4 and 7 observations retains all 11.",null),
        ask("p3","connect","Mọi nhóm đều dạng [a; b). Từ hình, điều nào chắc chắn đúng?|All classes have form [a, b). Which claim follows from the graph?",[
          ["Có sáu số dưới 50 trong nhóm giữa|Six middle-class values are below 50","Cột giữa đếm sáu lượt và dừng trước 50.|The middle bar counts six entries and stops short of 50."],
          ["Có đúng sáu số bằng 45|Exactly six values equal 45","Trung điểm có bắt buộc xuất hiện không?|Must the midpoint occur?"],
          ["Bốn số cuối đều bằng 60|All four last-class values equal 60","Kiểm tra ngoặc tại 60.|Check the bracket at 60."]
        ],0,"Cả sáu số đều thỏa 40 ≤ x < 50. Chúng có thể khác nhau hoàn toàn.|All six satisfy 40 ≤ x < 50. They could all be distinct.",image([30,10,[3,6,4],'x',1],"Ba nhóm từ 30 đến dưới 60|Three classes from 30 to below 60")),
        numeric(bi("Ba nhóm bao trọn mẫu, không giao nhau, có tần số 37, 58 và 46. Tính cỡ mẫu.|Three disjoint classes cover the sample and have frequencies 37, 58 and 46. Find the sample size."),141,null,95,bi("Con đã cộng đủ ba nhóm chưa?|Have you included all three classes?"),bi("Kiểm tra phép cộng theo hàng đơn vị.|Check the units column."),bi("37 + 58 = 95, thêm 46 được 141 quan sát.|37 + 58 = 95, then 46 more gives 141 observations.")),
        order(bi("Xếp các bước lập bảng từ mẫu gốc rồi kiểm tổng.|Order the steps to group raw data and check the total."),["Chọn các khoảng phủ mẫu và không giao nhau|Choose disjoint intervals covering the sample","Đếm số quan sát trong từng khoảng vừa chọn|Count observations in each chosen interval","So tổng vừa đếm với cỡ mẫu|Compare the total count with the sample size"].map(bi),bi("Muốn kiểm tổng thì cần có gì trước?|What do you need before checking the total?"),bi("Phải xác định ranh giới mới đếm được. Tổng khác cỡ mẫu báo có sai sót.|Counting needs boundaries first. A mismatch with sample size signals an error.")),
        ask("p6","compute","Cột tô cam có giá trị đại diện nào?|What is the midpoint of the orange class?",[
          ["72","Con đang xét cột nào?|Which bar are you reading?"],
          ["80","Đó là điểm chính giữa 76 và 84.|That is halfway between 76 and 84."],
          ["84","Đây là một mốc biên.|That is a boundary."]
        ],1,"Độ dài 8 nên từ đầu trái 76 tiến thêm 4 đơn vị.|The width is 8, so move 4 units from the left endpoint 76.",image([60,8,[4,7,9],'x',2],"Nhóm cuối tô cam|Last class in orange")),
      ]},
      apply:{intro:bi("Giả sử thư viện nhóm thời gian đọc sách theo phút. Mỗi bạn được ghi một lần.|Suppose a library groups reading times in minutes. Each reader is recorded once."),questions:[
        ask("a1","real-world","Nhóm [15; 30) có chín bạn. Muốn biết chính xác bao nhiêu bạn trong nhóm đọc ít nhất 25 phút, cần gì?|Nine readers fall in [15, 30). What would give the exact count in this class reading at least 25 minutes?",[
          ["Độ dài của nhóm|The class width","Độ dài có mô tả từng bạn không?|Does width describe individuals?"],
          ["Trung điểm nhóm này|This class midpoint","Một số đại diện bỏ qua chi tiết nào?|What detail does a midpoint lose?"],
          ["Thời lượng từng bạn|Each reading duration","Có thể so từng thời lượng với ngưỡng.|Each duration can be compared with the threshold."]
        ],2,"Nếu cả chín cùng đọc 24 phút hoặc cùng đọc 26 phút thì bảng giống nhau nhưng kết quả là 0 hoặc 9.|If all nine read for 24 minutes or all for 26, the table looks identical but the counts are 0 or 9.",null),
        ask("a2","real-world","Với các nhóm [a; b) trên hình, bao nhiêu bạn đọc dưới 45 phút?|For the [a, b) classes shown, how many read for less than 45 minutes?",[
          ["26 bạn|26 readers","Ba nhóm đầu đều nằm dưới ngưỡng.|The first three classes lie below the threshold."],
          ["21 bạn|21 readers","Kiểm tra nhóm bắt đầu tại 0.|Check the class starting at 0."],
          ["33 bạn|33 readers","Nhóm bắt đầu ở 45 có đạt điều kiện không?|Does the class starting at 45 qualify?"]
        ],0,"Cộng 5 + 9 + 12. Người đọc đúng 45 phút thuộc nhóm kế tiếp.|Add 5 + 9 + 12. A reader at exactly 45 minutes belongs to the next class.",image([0,15,[5,9,12,7],'x'],"Bốn nhóm thời gian đọc|Four reading time classes")),
        open(bi("Thời gian từ 0 đến đúng 60 phút. Chia nhóm dài 15 phút dạng [a; b) từ 0. Làm sao ghi cả bạn đọc đúng 60 phút?|Times range from 0 through 60 minutes. Use classes [a, b) of width 15 starting at 0. How can you include exactly 60 minutes?"),["Nêu nhóm chứa 60 phút.|Give the class containing 60 minutes.","Giải thích vì sao nhóm ngay trước không nhận 60.|Explain why the preceding class excludes 60."].map(bi),bi("Thêm [60; 75). Nhóm [45; 60) đòi hỏi x < 60 nên không nhận bạn ấy.|Add [60, 75). The class [45, 60) requires x < 60 and excludes that reader."),bi("Khi đầu phải mở, mốc cuối phải vượt giá trị lớn nhất.|With open right endpoints, the final boundary must exceed the maximum."))],mission:bi("Tự nhóm thời gian đọc trong một tuần và kiểm tổng số ngày.|Group your reading times for a week and check the total number of days.")},
      review:{cards:[
        flash(1,"Khi nào x thuộc [a; b)?|When is x in [a, b)?","a ≤ x < b"),
        flash(2,"Tần số nhóm là gì?|What is class frequency?","Số quan sát trong nhóm.|The number of observations in the class."),
        flash(3,"Tính độ dài nhóm thế nào?|How do you find class width?","Lấy đầu phải trừ đầu trái.|Subtract the left endpoint from the right."),
        flash(4,"Tính giá trị đại diện thế nào?|How do you find the class midpoint?","(a + b) ÷ 2"),
        flash(5,"Vì sao khó khôi phục mẫu gốc?|Why is it hard to recover raw data?","Nhiều mẫu khác nhau có cùng bảng tần số ghép nhóm.|Different samples can share a grouped frequency table."),
      ]}}
  });
})(typeof window !== "undefined" ? window : globalThis);
