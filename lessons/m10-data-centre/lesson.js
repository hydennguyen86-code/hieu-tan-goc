/* Nguồn tham khảo: HTG Toán 10 tập một, chương V, bài 13 (27/12/2026).
 * Khung nội bộ p8-bike-gears v1, m10-data-centre v1. Tự soạn câu, hình và dữ liệu giả định.
 * Dùng kỹ năng có sẵn. Mẫu gắn với hình riêng nên không dùng câu sinh, PhET hay học liệu ngoài. */
(function(root){
  'use strict';
  var KL=root.KL, S=KL.svg, prefix='m10dc-';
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
  function search(s){return 'https://www.youtube.com/results?search_query='+encodeURIComponent(s);}
  var art=KL.widgets['m10-data-centre/lab'].model.art;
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
    return {id:prefix+'p4',type:'numeric',kind:'compute',prompt:prompt,answer:answer,unit:q(unit,unit),
      commonErrors:[{value:slip,feedback:feedback}],wrongFeedback:wrongFeedback,explain:explain};
  }
  function open(prompt,points,model,explain){
    return {id:prefix+'a3',type:'open',kind:'real-world',prompt:prompt,points:points,model:model,explain:explain};
  }
  function video(lang,vi,en){
    return {kind: 'search',lang:lang,source:'YouTube',title:q(vi,en),url:search(lang==='vi'?vi:en)};
  }

  var f=[
    fig(art.plot([2,4,6,8,10],[6],'30 / 5 = 6'),"Năm chấm cân quanh số 6.","Five dots balance around 6."),
    fig(art.plot([2,4,6,8,30],[10],'x̅ = 50 / 5 = 10'),"Chấm cuối dời sang 30, điểm cân bằng dời sang 10.","The last dot moves to 30 and the balance point moves to 10."),
    fig(art.plot([2,4,6,8,30],[6],'Mₑ = 6'),"Hai chấm mỗi bên số 6.","Two dots on either side of 6."),
    fig(art.plot([2,4,8,10],[6],'Mₑ = (4 + 8) / 2'),"Số 6 nằm chính giữa hai giá trị giữa là 4 và 8.","6 lies halfway between the middle values 4 and 8."),
    fig(art.plot([2,4,6,8,10],[6],'Q₂ = 6'),"Bên trái 6 có 2 và 4, bên phải có 8 và 10.","Left of 6 are 2 and 4, right are 8 and 10."),
    fig(art.plot([2,4,6,8,10],[3,9],'Q₁ = 3; Q₃ = 9'),"Hai tam giác nằm giữa 2 và 4, giữa 8 và 10.","Triangles sit between 2 and 4 and between 8 and 10."),
    fig(art.plot([2,4,4,8,10,10],[4,10],'Mₒ ∈ {4; 10}'),"Hai cột chấm cao nhất ở 4 và 10.","The tallest stacks are at 4 and 10.")
  ];
  var example=fig(art.plot([71,72,72,72,75,75],[],''),"Một chấm ở 71, ba ở 72 và hai ở 75.","One dot at 71, three at 72 and two at 75.");
  KL.registerLesson({
    id:'m10-data-centre',version:1,minutes:32,
    summary:q("Nếu chia đều tiền trà sữa, mỗi bạn trả nhiều hơn, ít hơn hay bằng giá cốc đứng giữa khi xếp theo giá?","If they split the bill evenly, how does each share compare with the middle price in order?"),
    terms:[q("số trung bình","mean"),q("trung vị","median"),q("tứ phân vị","quartiles"),q("mốt","mode")],
    videos:[
      {kind:'video',lang:'vi',source:'Tech12h',verified:'2026-12-27',title:q('Các số đặc trưng đo xu thế trung tâm','Measures of central tendency (Vietnamese)'),url:'https://www.youtube.com/watch?v=R0EV0rzhG4w'},
      {kind:'video',lang:'en',source:'Khan Academy',verified:'2026-12-27',title:q('Số trung bình, trung vị và mốt (tiếng Anh)','Mean, median and mode'),url:'https://www.youtube.com/watch?v=h8EYEJ32oQ8'}
    ],
    steps:{
      hook:{scenario:q("Giả sử năm bạn mua trà sữa gần trường, giá tính bằng nghìn đồng. Một bạn mua thêm nhiều món ăn kèm.","Suppose five friends buy milk tea near school. Prices are in thousands of dong. One friend orders many extras."),figure:fig(art.plot([20,20,25,25,90],[],''),"Hai cốc giá 20, hai cốc giá 25, một cốc giá 90 nghìn đồng.","Two cups cost 20, two cost 25 and one costs 90 thousand dong."),
        prompt:q("Nếu chia đều tiền trà sữa, mỗi bạn trả nhiều hơn, ít hơn hay bằng giá cốc đứng giữa khi xếp theo giá?","If they split the bill evenly, how does each share compare with the middle price in order?"),options:[q("Ít hơn","Less"),q("Nhiều hơn","More"),q("Bằng nhau","The same")].map(option),answer:1,
        reveal:q("Mỗi bạn trả 36 nghìn đồng, cao hơn giá giữa là 25 nghìn. Riêng cốc 90 nghìn đã kéo phần tiền chia đều lên.","Each pays 36 thousand dong, above the middle price of 25 thousand. The single 90-thousand-dong cup pulls up the equal share.")},
      explore:{widget:'m10-data-centre/lab',intro:q("Giả sử các số là số nhãn vở mỗi bạn có. Con đoán trước, rồi nhìn dấu tam giác. Mỗi câu chỉ tính lần đầu.","Suppose the numbers count each child’s notebook labels. Predict first, then look for the triangle. Only the first try counts."),
        tasks:art.names.map(function(n,i){return task(i+1,n.vi,n.en);})},
      why:{blocks:[
        chain("Chia đều hay lấy số giữa?","Share equally or take the middle?",[
          item(f[0],"Giả sử năm bạn có tổng cộng 30 nhãn. Chia đều, mỗi bạn được 6 nhãn.","Suppose five children have 30 labels in total. Sharing equally gives each child 6."),
          item(f[1],"Số trung bình x̅ bằng tổng chia cho số giá trị n. Tăng một giá trị làm tổng tăng.","The mean x̅ is the sum divided by the count n. Increasing one value raises the sum."),
          item(f[2],"Xếp tăng dần. Khi n lẻ, trung vị Mₑ đứng giữa nên chấm cuối dời xa vẫn không kéo nó theo.","Sort in ascending order. For odd n the median Mₑ stays in the middle as the last dot moves farther away."),
          item(f[3],"Khi n chẵn, có hai vị trí giữa. Lấy trung bình hai giá trị ấy làm trung vị.","For even n there are two central positions. Their mean gives the median.")]),
        myth("Vị trí giữa trong sổ ghi chưa chắc là vị trí giữa sau khi xếp.","The middle entry in a notebook may change position after sorting."),
        check(mc('c1','explain',q("Giả sử thành tích nhảy xa tính bằng cm là 181, 188, 193, 196, 250. Mốc nào có đúng hai kết quả mỗi bên?","Suppose long jumps in cm are 181, 188, 193, 196, 250. Which mark has exactly two results on each side?"),null,[
          [q("Mốc 188 cm","Mark 188 cm"),"Đếm các lần nhảy ngắn hơn mốc này.","Count the shorter jumps."],
          [q("Mốc 196 cm","Mark 196 cm"),"Còn mấy lần nhảy xa hơn?","How many jumps go farther?"],
          [q("Mốc 193 cm","Mark 193 cm"),"Mốc thứ ba chia đều bốn kết quả còn lại.","The third mark splits the other four evenly."]
        ],2,q("Trung vị là 193 cm vì dãy đã xếp tăng dần.","The ordered jumps have median 193 cm."))),
        chain("Hai nửa mẫu cho biết gì?","What can the two halves tell us?",[
          item(f[4],"Ba tứ phân vị chia dãy đã xếp thành bốn phần. Q₂ là trung vị.","Three quartiles split the sorted list into four parts. Q₂ is the median."),
          item(f[5],"Nếu n lẻ, bỏ riêng số giữa. Trung vị nửa dưới là Q₁, trung vị nửa trên là Q₃.","For odd n set aside the middle entry. The lower and upper halves have medians Q₁ and Q₃."),
          item(f[6],"Mốt là giá trị xuất hiện nhiều nhất. Ở đây 4 và 10 cùng xuất hiện hai lần nên đều là mốt.","A mode is a most frequent value. Here 4 and 10 both occur twice, so both are modes.")]),
        myth("Khi một giá trị quá lớn kéo trung bình lên, trung vị thường sát nhóm ở giữa hơn.","When one large value pulls up the mean, the median often better represents the middle group."),
        check(mc('c2','compute',q("Giả sử ba ngày có lượng mưa 12, 18, 27 mm. Trung bình mỗi ngày mưa bao nhiêu milimét?","Suppose rainfall over three days is 12, 18, 27 mm. What is the daily mean in millimetres?"),null,[
          [q("19 mm","19 mm"),"Chia đều tổng lượng mưa cho ba ngày.","Share the total across three days."],
          [q("18 mm","18 mm"),"Con đang lấy số giữa hay chia đều?","Did you take the middle or share equally?"],
          [q("57 mm","57 mm"),"Đây là lượng mưa của mấy ngày?","How many days does this cover?"]
        ],0,q("(12 + 18 + 27) / 3 = 19 mm.","(12 + 18 + 27) / 3 = 19 mm.")))
      ]},
      summary:{figure:map([[art.strip(f[1].svg),"x̅ = Σxᵢ / n","x̅ = Σxᵢ / n"],[art.strip(f[3].svg),"n = 4 ⇒ Mₑ = (x₂ + x₃)/2","n = 4 ⇒ Mₑ = (x₂ + x₃)/2"],[art.strip(f[5].svg),"Q₁ ≤ Q₂ ≤ Q₃","Q₁ ≤ Q₂ ≤ Q₃"],[art.strip(f[6].svg),"Mₒ ∈ {4; 10}","Mₒ ∈ {4; 10}"]],"Chia đều để tìm trung bình, xếp thứ tự để tìm trung vị và tứ phân vị, đếm để tìm mốt.","Share equally for the mean, sort for the median and quartiles, and count for the mode."),
        keyPoints:[item(f[1],"Cộng mọi giá trị rồi chia cho số quan sát.","Sum the values and divide by the count."),item(f[3],"Xếp tăng dần rồi xét vị trí giữa.","Sort first and look at the middle."),item(f[5],"Tìm trung vị của từng nửa để có Q₁ và Q₃.","Use each half’s median for Q₁ and Q₃."),item(f[6],"Tìm các giá trị có tần số lớn nhất.","Find the values with the highest frequency.")],
        links:[{lesson:'m10-approximate-numbers',note:q("Nếu trung bình có nhiều chữ số thập phân, con quy tròn theo độ chính xác cần dùng.","Round a long decimal mean to the accuracy you need.")}]},
      practice:{questions:[
        mc('p1','find-error',q("Giả sử dãy là 84, 81, 89, 82, 85. Bạn chọn số thứ ba trong dãy vừa ghi làm trung vị. Sửa lại được bao nhiêu?","Suppose the list is 84, 81, 89, 82, 85. A friend takes the third entry as the median. What is the corrected value?"),null,[
          [q("Mₑ = 82","Mₑ = 82"),"Còn bao nhiêu số lớn hơn mốc này?","How many values are above this?"],
          [q("Mₑ = 84","Mₑ = 84"),"Hai số nhỏ hơn và hai số lớn hơn.","Two values fall on each side."],
          [q("Mₑ = 89","Mₑ = 89"),"Vị trí số này sau khi xếp có thay đổi không?","Does its position change after sorting?"]
        ],1,q("Xếp lại được 81, 82, 84, 85, 89. Số thứ ba là 84.","Sorting gives 81, 82, 84, 85, 89. The third is 84.")),
        mc('p2','what-if',q("Nếu cộng 17 vào mỗi số của một mẫu, số trung bình thay đổi thế nào?","If you add 17 to every observation, how does the mean change?"),null,[
          [q("Tăng thêm 17/n","It rises by 17/n"),"Chỉ một số hay mọi số đều tăng?","Does one value increase or do all of them?"],
          [q("Tăng thêm 17n","It rises by 17n"),"Đây là độ tăng của tổng hay của trung bình?","Is that the change in the sum or the mean?"],
          [q("Tăng thêm 17","It rises by 17"),"Phần tăng chia đều lại cho từng số.","Each entry gets an equal share of the increase."]
        ],2,q("Tổng tăng 17n nên trung bình tăng 17n/n = 17.","The sum rises by 17n, so the mean rises by 17n/n = 17.")),
        mc('p3','connect',q("Giả sử số liệu là 71, 72, 72, 72, 75, 75. Mốt trên biểu đồ chấm là bao nhiêu?","Suppose the data are 71, 72, 72, 72, 75, 75. What is the mode on the dot plot?"),example,[
          [q("Mₒ = 72","Mₒ = 72"),"Cột cao nhất có ba chấm.","The tallest stack has three dots."],
          [q("Mₒ = 75","Mₒ = 75"),"Giá trị lớn nhất có xuất hiện nhiều nhất không?","Is the largest value most frequent?"],
          [q("Mₒ = 3","Mₒ = 3"),"Chiều cao cột cho tần số hay giá trị?","Does height tell frequency or value?"]
        ],0,q("72 xuất hiện ba lần, nhiều hơn từng giá trị còn lại.","72 occurs three times, more than any other value.")),
        numeric(q("Giả sử các quãng đường đi bộ là 101, 108, 112, 116, 119, 124, 126 m. Tứ phân vị dưới bằng bao nhiêu mét?","Suppose walking distances are 101, 108, 112, 116, 119, 124, 126 m. What is the lower quartile in metres?"),108,'m',110,q("Con có đưa cả trung vị vào nửa dưới không?","Did you include the overall median in the lower half?"),q("Đánh dấu vị trí giữa rồi xét các số đứng trước.","Mark the middle and look at the entries before it."),q("Nửa dưới gồm 101, 108, 112 nên Q₁ = 108 m.","The lower half is 101, 108, 112 so Q₁ = 108 m.")),
        order(q("Với mẫu có số phần tử lẻ và ít nhất ba phần tử, con tìm tứ phân vị trên theo thứ tự nào?","For an odd sample of at least three values, how do you find the upper quartile?"),[q("Xếp mẫu từ bé đến lớn.","Sort from smallest to largest."),q("Lấy phần đứng sau vị trí giữa của dãy đã xếp.","Take the entries after the middle position."),q("Tìm trung vị của phần vừa lấy.","Find the median of that part.")],q("Muốn chia hai nửa, con cần sắp xếp gì trước?","What needs sorting before you split the sample?"),q("Trung vị nửa trên là Q₃.","The median of the upper half is Q₃.")),
        mc('p6','explain',q("Giả sử bốn bạn đợi xe 28, 38, 48, 58 phút. Dùng trung vị thì thời gian chờ đại diện là bao lâu?","Suppose four friends wait 28, 38, 48, 58 minutes. What waiting time represents the median?"),null,[
          [q("38 phút","38 minutes"),"Có mấy vị trí giữa trong mẫu này?","How many central positions are there?"],
          [q("43 phút","43 minutes"),"Hai thời gian giữa cách mốc này như nhau.","The middle times are equally far from this mark."],
          [q("48 phút","48 minutes"),"Con có bỏ qua vị trí giữa bên trái không?","Did you skip the left middle position?"]
        ],1,q("(38 + 48) / 2 = 43 phút.","(38 + 48) / 2 = 43 minutes."))
      ]},
      apply:{intro:q('Giả sử con có các số liệu sau.','Suppose you have the following data.'),questions:[
        mc('a1','real-world',q("Quán muốn nhập nhiều nhất cỡ cốc khách gọi thường xuyên nhất. Con cần xem số nào trong bảng dung tích đã bán?","A shop wants to stock more of the most frequently ordered cup size. Which statistic of volumes sold helps?"),null,[
          [q("Dung tích trung bình","The mean volume"),"Chia đều có cho biết số lượt gọi không?","Does sharing equally count orders?"],
          [q("Trung vị dung tích","The median volume"),"Cỡ đứng giữa có luôn bán chạy nhất không?","Does the middle size always sell best?"],
          [q("Mốt của dung tích","The modal volume"),"Mỗi lượt gọi góp một lần vào tần số.","Each order adds one to a frequency."]
        ],2,q("Mốt cho biết cỡ cốc bán được nhiều nhất.","The mode identifies the best-selling size.")),
        mc('a2','real-world',q("Ba bạn mua trà giá 26, 29, 41 nghìn đồng rồi chia đều tiền. Mỗi bạn trả bao nhiêu?","Three friends split a tea bill of 26, 29, 41 thousand dong equally. How much does each pay?"),null,[
          [q("32 nghìn đồng","32 thousand dong"),"Ba phần bằng nhau vừa đủ trả hoá đơn.","Three equal shares cover the bill."],
          [q("29 nghìn đồng","29 thousand dong"),"Giá đứng giữa có giúp trả đủ tiền không?","Will the middle price cover the total?"],
          [q("33 nghìn đồng","33 thousand dong"),"Nhân lại với số bạn rồi so với tổng.","Multiply by the group size and compare with the total."]
        ],0,q("Tổng là 96 nghìn đồng. Chia ba được 32 nghìn đồng.","The total is 96 thousand dong. Each pays 32 thousand dong.")),
        open(q("Một nhóm trả 21, 22, 23, 24, 110 nghìn đồng cho từng cốc trà. Để báo mức giá sát bốn cốc rẻ hơn, con chọn trung bình hay trung vị? Vì sao?","A group pays 21, 22, 23, 24, 110 thousand dong per cup. Which better represents the four cheaper cups, mean or median? Why?"),[q("Tìm cả hai số đại diện.","Find both measures."),q("Đối chiếu với giá bốn cốc rẻ hơn.","Compare with the four lower prices.")],q("Trung vị là 23 nghìn đồng, trung bình là 40 nghìn đồng. Con chọn trung vị vì nó nằm trong nhóm giá thấp.","The median is 23 thousand dong and the mean is 40 thousand. I choose the median because it falls within the lower price group."),q("Cốc đắt nhất kéo trung bình lên cao.","The most expensive cup pulls the mean up."))
      ],mission:q("Con ghi thời gian đi học trong năm ngày rồi so trung bình với trung vị.","Record five school travel times and compare the mean and median.")},
      review:{cards:[
        review(1,q("Khi nào cần trung bình?","When is the mean useful?"),q("Khi muốn chia đều tổng.","When sharing the total equally.")),
        review(2,q("Một số tăng thì trung bình thay đổi thế nào nếu các số khác giữ nguyên?","How does increasing one value alone affect the mean?"),q("Trung bình tăng vì tổng tăng.","The mean rises with the total.")),
        review(3,q("Khi n lẻ, tìm trung vị thế nào?","How do you find the median for odd n?"),q("Lấy số giữa sau khi xếp.","Take the middle after sorting.")),
        review(4,q("Khi n chẵn thì sao?","What about even n?"),q("Lấy trung bình hai số giữa sau khi xếp.","Average the two middle values after sorting.")),
        review(5,q("Tứ phân vị thứ hai là gì?","What is the second quartile?"),q("Q₂ chính là trung vị.","Q₂ is the median."))
      ].map(function(c,i){c.figure=f[i];return c;})}
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

