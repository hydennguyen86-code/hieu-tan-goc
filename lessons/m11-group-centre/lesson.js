(function(root){
  'use strict';
  var KL=root.KL, S=KL.svg, prefix='m11b09-';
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
  var art=KL.widgets['m11-group-centre/lab'].model.art;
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
    id:'m11-group-centre',version:1,minutes:35,
    summary:bi('Có đọc được chính xác trung bình từ bảng nhóm không?|Does a grouped table give the exact mean?'),
    terms:["Trung bình có trọng số|Weighted mean","Tần số tích lũy|Cumulative frequency","Nội suy|Interpolation","Mốt|Mode"].map(bi),
    videos:[{kind:'video',lang:'vi',source:'VietJack THPT Official',verified:'2026-12-28',title:bi('Toán 11 Bài 9: Các số đặc trưng đo xu thế trung tâm|Measures of central tendency (Vietnamese)'),url:'https://www.youtube.com/watch?v=fkN_2JbmNI4'},
      {kind:'video',lang:'en',source:'The Organic Chemistry Tutor',verified:'2026-12-28',title:bi('Trung bình, trung vị và mốt của mẫu ghép nhóm|Mean, Median, and Mode of Grouped Data & Frequency Distribution Tables'),url:'https://www.youtube.com/watch?v=zjHfAhcU6kE'}],
    steps:{
      hook:{scenario:bi("Giả sử hai bạn thuộc [0; 10), hai bạn thuộc [10; 20). Ta chỉ biết nhóm điểm.|Suppose two scores fall in [0, 10) and two in [10, 20). Only classes are known."),figure:image([0,10,[2,2],'?'],"Hai cột cao bằng nhau|Two equal bars"),
        prompt:bi('Có đọc được chính xác trung bình từ bảng nhóm không?|Does a grouped table give the exact mean?'),options:["Luôn bằng 10|Always 10","Chỉ ước lượng được|Only an estimate","Chắc chắn bằng 5|Definitely 5"].map(bi).map(option),answer:1,
        reveal:bi("Các điểm 1, 1, 11, 11 và 2, 2, 12, 12 cho cùng hình nhưng trung bình khác nhau.|Scores 1, 1, 11, 11 and 2, 2, 12, 12 give the same graph but different means.")},
      explore:{widget:'m11-group-centre/lab',intro:bi('Con chọn trò rồi đoán. Mỗi câu chỉ tính lần đầu.|Choose a game and predict. Only the first try counts.'),
        tasks:[task(1,'Tính trung bình','Find the mean'),task(2,'Tìm nhóm giữa','Locate the median class')]},
      why:{blocks:[
        chain("Mỗi bạn một phần","Give each reader equal weight",[
          step([0,10,[2,6],'5 ; 15'],"Hai trung điểm|Two midpoints","Giả sử thời gian đọc tính bằng phút. Thay từng thời gian bằng trung điểm nhóm tương ứng.|Suppose reading times are in minutes. Replace each time with its class midpoint."),
          step([0,10,[2,6],'2×5 + 6×15 = 100',1],"Sáu bạn dùng mốc 15|Six readers use 15","Hai bạn góp mỗi người 5 phút, sáu bạn góp mỗi người 15 phút vào tổng ước lượng.|Two readers contribute 5 minutes each and six contribute 15 each to the estimated total."),
          step([0,10,[2,6],'100 ÷ 8 = 25/2'],"Chia tổng cho tám|Divide by eight","Chia tổng cho số bạn, được khoảng 12,5 phút. Nhóm đông kéo trung bình gần 15 hơn.|Divide by the reader count to get about 12.5 minutes. The larger class pulls the mean closer to 15."),
        ]),
        myth("Chia tổng các trung điểm cho số nhóm có thể bỏ qua chênh lệch tần số.","A simple average of midpoints can ignore differences in frequency."),
        check(ask("c1","predict","Khi nào trung bình cộng hai trung điểm khác nhau bằng trung bình có trọng số của chúng, với trọng số là tần số dương?|When does the simple mean of two distinct midpoints equal their mean weighted by positive frequencies?",[
          ["Khi hai nhóm rộng bằng nhau|When the widths match","Chiều rộng có cho biết số người không?|Does width give the headcount?"],
          ["Khi hai nhóm liền kề|When classes touch","Thử cho một nhóm đông gấp đôi.|Try doubling one class count."],
          ["Khi hai tần số bằng nhau|When the counts match","Mỗi trung điểm khi đó có cùng trọng lượng.|Each midpoint then has equal weight."]
        ],2,"Hai điểm khác nhau chỉ cân bằng ở chính giữa khi số lần lặp của chúng như nhau.|Two distinct points balance halfway between them only with equal multiplicities.",null)),
        chain("Tìm vị trí bên trong cột","Locate a point inside a bar",[
          step([0,10,[4,10,6],'5 ; 10 ; 15'],"Ba mốc chia hai mươi lượt|Three marks split twenty observations","Với n quan sát, tìm Q₁, trung vị và Q₃ bằng các mốc tích lũy n/4, n/2 và 3n/4.|For n values, locate Q₁, the median and Q₃ at cumulative targets n/4, n/2 and 3n/4."),
          step([0,10,[4,10,6],'4 → 14 → 20',1],"Cộng dồn đến từng nhóm|Running totals by class","Chọn nhóm đầu có tổng tích lũy đạt hoặc vượt mốc. Với trung vị, cần thêm 10 − 4 lượt.|Choose the first class reaching or exceeding the target. For the median we need another 10 − 4 observations."),
          step([0,10,[4,10,6],'10 + 10×6/10 = 16',1],"Đi sáu phần mười nhóm|Move six tenths across","Giả định phân bố đều, đi từ đầu trái thêm độ dài nhóm nhân phần tần số cần lấy.|Assume uniform spread. From the lower boundary add the class width times the fraction of the class needed."),
          step([0,10,[4,10,6],'6 : 4',1],"Chênh cao trái và phải|Left and right height differences","Với nhóm rộng bằng nhau, ước lượng mốt từ cột cao nhất duy nhất và hai cột kề.|For equal widths, estimate the mode using a unique tallest bar and its two neighbours."),
          step([0,10,[4,10,6],'10 + 10×6/(6 + 4)',1],"Mốt gần 16|Mode near 16","Đi từ trái qua phần d/(d + e) chiều rộng. d và e là chênh cao bên trái và phải.|Move d/(d + e) of the width from the left. Here d and e are left and right height differences."),
        ]),
        myth("Mốt và trung vị cùng bằng 16 ở đây chỉ là trùng hợp.","The mode and median estimates agree at 16 here by coincidence."),
        check(ask("c2","compute","Với hình này, trung vị nội suy bằng bao nhiêu?|What is the interpolated median here?",[
          ["49","Cần đi bảy phần mười hai nhóm giữa.|Move seven twelfths across the middle class."],
          ["48","Đừng tự động dùng trung điểm.|Avoid automatically using the midpoint."],
          ["52","Đã trừ phần tích lũy trước nhóm chưa?|Have you removed the earlier count?"]
        ],0,"Mốc là 20 ÷ 2 = 10. Bắt đầu tại 42, thêm 12 × (10 − 3) ÷ 12.|The target is 20 ÷ 2 = 10. Start at 42 and add 12 × (10 − 3) ÷ 12.",image([30,12,[3,12,5],'x'],"Ba nhóm dài mười hai|Three classes of width twelve"))),
      ]},
      summary:{figure:map([[art(0,4,[3,1],'2 ; 6'),'x̄','x̄'],[art(0,4,[3,1],'n/2',0),'Q₂','Q₂']],"Trọng số và vị trí","Weights and position"),keyPoints:[
          step([0,4,[3,1],'(3×2 + 6)/4'],"Trung bình ước lượng|Estimated mean","Nhân từng trung điểm với tần số, cộng rồi chia cỡ mẫu.|Weight midpoints by frequency, sum and divide by sample size."),
          step([0,4,[3,1],'2/3',0],"Mốc giữa trong nhóm đầu|Median target in first class","Nội suy theo phần tần số cần trong nhóm.|Interpolate using the required fraction of the class."),
          step([0,4,[3,5,2],'2/(2 + 3)',1],"Đỉnh lệch về trái|Peak shifted left","Ước lượng mốt dùng cả hai chênh lệch với cột kề.|Estimate mode using both differences from neighbouring bars."),
      ],links:[{lesson:"m11-grouped",note:bi("Ôn cách đọc tần số và trung điểm.|Review frequencies and midpoints.")}]},
      practice:{questions:[
        ask("p1","find-error","Bạn nói mọi giá trị đều bằng trung điểm nhóm vì công thức trung bình dùng số đó. Lỗi nào ở đây?|A student says all values equal their class midpoint because the mean formula uses it. What is wrong?",[
          ["Nhầm tổng với hiệu|Confusing sums with differences","Có phép trừ nào trong nhận xét không?|Does the claim involve subtraction?"],
          ["Nhầm đại diện với số gốc|Mistaking a proxy for raw data","Ta thay số chưa biết bằng một mốc thuận tiện.|We substitute a convenient point for unknown values."],
          ["Nhầm tần số với chiều rộng|Confusing frequency with width","Bạn ấy đang nói về giá trị nào?|Which value is being discussed?"]
        ],1,"Chẳng hạn 21 và 23 cùng có thể được đại diện bằng 22 dù không số nào bằng 22.|For example, 21 and 23 can both be represented by 22 even though neither equals 22.",null),
        ask("p2","what-if","Tăng một giá trị nhưng vẫn giữ trong nhóm cũ. Trung bình gốc và ước lượng từ nhóm thay đổi thế nào?|Increase one value within its class. How do the raw and grouped means change?",[
          ["Cả hai đều tăng|Both increase","Cột nào đã thay đổi?|Which bar changed?"],
          ["Cả hai giữ nguyên|Both stay fixed","Xét tổng các số ban đầu.|Consider the sum of raw values."],
          ["Chỉ số gốc tăng|Only the raw mean rises","Các tần số và trung điểm vẫn giữ nguyên.|Frequencies and midpoints stay fixed."]
        ],2,"Tổng thật tăng trong khi cỡ mẫu không đổi. Bảng nhóm không ghi lại dịch chuyển nhỏ này.|The actual sum rises at fixed sample size. The grouped table misses this small shift.",null),
        ask("p3","connect","Vì sao mốc Q₃ rơi vào cột cuối?|Why is the Q₃ target in the final bar?",[
          ["Hai cột đầu chưa đủ ba phần tư|First two bars fall short of three quarters","Tổng trước cột cuối mới là 9.|The preceding total is only 9."],
          ["Q₃ luôn thuộc nhóm có mốt|Q₃ always lies in the modal class","Thử đặt cột cao nhất ở giữa.|Try putting the tallest bar in the middle."],
          ["Cột cuối rộng gấp đôi cột đầu|The last bar is twice as wide","So hiệu hai đầu mỗi nhóm.|Compare endpoint differences."]
        ],0,"Mốc 3 × 16 ÷ 4 = 12 nằm giữa hai tổng tích lũy 9 và 16.|The target 3 × 16 ÷ 4 = 12 lies between cumulative counts 9 and 16.",image([0,8,[4,5,7],'x'],"Mười sáu quan sát|Sixteen observations")),
        numeric(bi("Hai trung điểm 120 và 160 có tần số tương ứng 3 và 7. Tính trung bình ghép nhóm.|Midpoints 120 and 160 have frequencies 3 and 7 respectively. Find the grouped mean."),148,null,140,bi("Hai nhóm có đông như nhau không?|Are the groups equally large?"),bi("Chia tổng có trọng số cho tổng tần số.|Divide the weighted sum by total frequency."),bi("(360 + 1120) ÷ 10 = 148")),
        order(bi("Xếp các bước nội suy Q₁ bằng tần số tích lũy.|Order the steps to interpolate Q₁ with cumulative counts."),["Tính mốc một phần tư cỡ mẫu|Calculate a quarter of the sample size","Tìm nhóm đầu đạt mốc vừa tính khi cộng dồn|Locate the first class reaching that target cumulatively","Nội suy trong nhóm vừa tìm|Interpolate in the class found"].map(bi),bi("Cần biết mốc nào trước khi chọn nhóm?|Which target must you know before selecting a class?"),bi("Trừ tổng trước nhóm khỏi mốc rồi chia tần số nhóm để tìm phần chiều rộng cần đi.|Subtract the preceding count from the target and divide by class frequency for the fraction of width needed.")),
        ask("p6","compute","Ước lượng mốt bằng hai chênh lệch tần số.|Estimate the mode using both frequency differences.",[
          ["66","Kiểm tra thứ tự trái và phải.|Check left and right order."],
          ["70","Phần dịch là tám phần mười hai chiều rộng.|The offset is eight twelfths of the width."],
          ["68","Đỉnh có đối xứng không?|Is the peak symmetric?"]
        ],1,"Chênh trái 13 − 5 = 8, chênh phải 13 − 9 = 4. Từ 62 thêm 12 × 8 ÷ (8 + 4).|Left difference 13 − 5 = 8, right difference 13 − 9 = 4. Add 12 × 8 ÷ (8 + 4) to 62.",image([50,12,[5,13,9],'x',1],"Đỉnh ở nhóm giữa|Middle class peaks")),
      ]},
      apply:{intro:bi("Giả sử một nhóm đi bộ chỉ lưu số người theo khoảng thời gian, tính bằng phút.|Suppose a walking club records only counts by time interval in minutes."),questions:[
        ask("a1","real-world","Vì sao không nên báo trung vị nội suy là trung vị chính xác của thời gian gốc?|Why avoid reporting an interpolated median as the exact raw median?",[
          ["Thời gian phải tính bằng giờ|Times must be in hours","Đổi đơn vị có khôi phục từng số không?|Can conversion recover individual times?"],
          ["Không thể cộng số người|People cannot be counted together","Các nhóm có giao nhau không?|Do classes overlap?"],
          ["Chưa biết phân bố trong nhóm|Within-class spread is unknown","Người đi có thể tập trung sát một đầu.|Walkers may cluster near one boundary."]
        ],2,"Nội suy trải đều số người trong khoảng. Dồn các thời gian về bên trái có thể đổi trung vị thật mà giữ nguyên bảng.|Interpolation spreads walkers evenly. Shifting times left within classes may change the actual median while preserving the table.",null),
        ask("a2","real-world","Theo hình, Q₁ nội suy là bao nhiêu phút?|From the chart, what is the interpolated Q₁ in minutes?",[
          ["25 phút|25 minutes","Mốc thứ năm nằm trong nhóm đầu.|The fifth position lies in the first class."],
          ["24 phút|24 minutes","Có cần đúng nửa nhóm đầu không?|Is exactly half the first class needed?"],
          ["28 phút|28 minutes","Đây là ranh giới nhóm.|This is a class boundary."]
        ],0,"Mốc 20 ÷ 4 = 5. Đi từ 20 thêm 8 × 5 ÷ 8 phút.|The target is 20 ÷ 4 = 5. From 20 add 8 × 5 ÷ 8 minutes.",image([20,8,[8,6,6],'x'],"Hai mươi người đi bộ|Twenty walkers")),
        open(bi("Hai nhóm [30; 40) và [40; 50) có lần lượt 2 và 8 người. Ước lượng trung bình và nêu một lí do có sai lệch.|Classes [30, 40) and [40, 50) contain 2 and 8 walkers respectively. Estimate the mean and give one reason for possible error."),["Tính bằng trung điểm có trọng số.|Use weighted midpoints.","Nêu điều bảng không cho biết.|State what the table omits."].map(bi),bi("(2 × 35 + 8 × 45) ÷ 10 = 43 phút. Nếu mọi người đều gần đầu trái, ước lượng sẽ cao hơn thực tế.|(2 × 35 + 8 × 45) ÷ 10 = 43 minutes. If everyone is near the lower boundaries, the estimate will be too high."),bi("Sai lệch phụ thuộc các thời gian thật so với trung điểm.|Error depends on actual times relative to midpoints."))],mission:bi("Thử lập hai mẫu khác nhau cùng bảng rồi so trung bình.|Build two samples with the same table and compare means.")},
      review:{cards:[
        flash(1,"Trọng số của trung điểm?|Weight of a midpoint?","Tần số nhóm.|Class frequency."),
        flash(2,"Mốc của trung vị?|Median target?","n/2"),
        flash(3,"Hai mốc tứ phân vị còn lại?|Other quartile targets?","n/4 ; 3n/4"),
        flash(4,"Nội suy giả định gì?|What does interpolation assume?","Quan sát trải đều trong nhóm.|Uniform spread within a class."),
        flash(5,"Tìm nhóm mốt khi độ rộng bằng nhau và chỉ có một đỉnh?|Find the modal class for equal widths and a single peak?","Chọn cột cao nhất.|Choose the highest bar."),
      ]}}
  });
})(typeof window !== "undefined" ? window : globalThis);
