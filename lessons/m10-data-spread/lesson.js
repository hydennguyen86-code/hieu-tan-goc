/* Nguồn tham khảo: HTG Toán 10 tập một, chương V, bài 14 (27/12/2026).
 * Khung nội bộ p8-bike-gears v1, m10-data-spread v1. Tự soạn câu, hình và dữ liệu giả định.
 * Dùng kỹ năng có sẵn. Mẫu gắn với hình riêng nên không dùng câu sinh, PhET hay học liệu ngoài. */
(function(root){
  'use strict';
  var KL=root.KL, S=KL.svg, prefix='m10ds-';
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
  var art=KL.widgets['m10-data-spread/lab'].model.art;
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
    fig(art.plot([4,6,8,10,12],[4,12],'R = 12 − 4 = 8'),"Hai đầu mẫu ở 4 và 12.","The extremes are 4 and 12."),
    fig(art.plot([4,6,8,10,24],[4,24],'R = 24 − 4 = 20'),"Chỉ ngày cuối tăng lên 24.","Only the last day rises to 24."),
    fig(art.plot([4,6,8,10,12,14,16],[6,14],'ΔQ = 14 − 6 = 8'),"Hai mốc 6 và 14 là trung vị hai nửa.","The two half medians are 6 and 14."),
    fig(art.plot([4,6,8,10,12,14,28],[6,14],'28 > 14 + 1.5 × 8'),"Mốc cuối dời tới 28, hai tứ phân vị ngoài vẫn ở 6 và 14.","The last point moves to 28 while the outer quartiles remain 6 and 14."),
    fig(art.plot([3,5,7],[5],'−2 + 0 + 2 = 0'),"Hai điểm ngoài cách trung bình 5 cùng hai đơn vị.","The outer points are both two units from the mean of 5."),
    fig(art.plot([3,5,7],[3,7],'(−2)² + 0² + 2² = 8'),"Hai độ lệch ngoài sau khi bình phương đều bằng 4.","Both outer deviations square to 4."),
    fig(art.plot([3,7],[5],'s² = (4 + 4) / 2 = 4'),"Hai điểm 3 và 7 cách trung bình 5 cùng hai đơn vị.","Both 3 and 7 lie two units from the mean 5."),
    fig(art.plot([3,7],[3,5],'s = √4 = 2'),"Đoạn từ 3 đến trung bình 5 dài 2 mm.","The gap from 3 to the mean 5 is 2 mm.")
  ];
  var example=fig(art.plot([60,64,69,74,80],[],''),"Năm chấm ứng với 60, 64, 69, 74, 80.","Five dots at 60, 64, 69, 74, 80.");
  KL.registerLesson({
    id:'m10-data-spread',version:1,minutes:32,
    summary:q("Cùng trung bình 200 cm, ai nhảy đều hơn?","Both average 200 cm. Whose jumps are more consistent?"),
    terms:[q("khoảng biến thiên","range"),q("khoảng tứ phân vị","interquartile range"),q("giá trị bất thường","outlier"),q("phương sai","variance"),q("độ lệch chuẩn","standard deviation")],
    videos:[
      {kind:'video',lang:'vi',source:'Tech12h',verified:'2026-12-27',title:q('Các số đặc trưng đo độ phân tán','Measures of spread (Vietnamese)'),url:'https://www.youtube.com/watch?v=q1Pj4r1Oy_c'},
      {kind:'video',lang:'en',source:'Khan Academy',verified:'2026-12-27',title:q('Khoảng biến thiên, phương sai và độ lệch chuẩn (tiếng Anh)','Range, variance and standard deviation'),url:'https://www.youtube.com/watch?v=E4HAYd0QnRc'}
    ],
    steps:{
      hook:{scenario:q("Giả sử hai bạn tập nhảy xa ở sân trường. An nhảy 198, 200, 202 cm. Bình nhảy 180, 200, 220 cm.","Suppose two friends practise long jumps at school. An jumps 198, 200, 202 cm and Binh jumps 180, 200, 220 cm."),figure:fig(art.pair(),"Cùng thang đo theo cm, hàng trên là An, hàng dưới là Bình.","On the same scale in cm, An is above and Binh below."),
        prompt:q("Cùng trung bình 200 cm, ai nhảy đều hơn?","Both average 200 cm. Whose jumps are more consistent?"),options:[q("Bình","Binh"),q("An","An"),q("Hai bạn đều như nhau","Equally consistent")].map(option),answer:1,
        reveal:q("An nhảy đều hơn. Mỗi lần An nhảy chỉ cách mức trung bình tối đa 2 cm, còn Bình có lần lệch tới 20 cm.","An is more consistent. Each jump is within 2 cm of the mean, while Binh can be 20 cm away.")},
      explore:{widget:'m10-data-spread/lab',intro:q("Giả sử mỗi chấm là lượng mưa một ngày tính bằng mm. Con đoán rồi xem hai tam giác đánh dấu đoạn cần đo. Chỉ lần đầu được tính.","Suppose each dot is a day's rainfall in mm. Predict, then look for the two triangles marking the interval. Only the first try counts."),
        tasks:art.names.map(function(n,i){return task(i+1,n.vi,n.en);})},
      why:{blocks:[
        chain("Đo hết hay đo phần giữa?","The full span or the middle?",[
          item(f[0],"Giả sử lượng mưa như hình. Khoảng biến thiên R bằng giá trị lớn nhất trừ giá trị nhỏ nhất.","Suppose rainfall is as shown. The range R is the maximum minus the minimum."),
          item(f[1],"Đổi riêng số lớn nhất đã làm R tăng mạnh. R không cho biết các số giữa tụ ở đâu.","Changing only the maximum greatly increases R. The range cannot show where the middle values cluster."),
          item(f[2],"Khoảng tứ phân vị ΔQ = Q₃ − Q₁ đo độ rộng phần giữa của mẫu đã xếp.","The interquartile range ΔQ = Q₃ − Q₁ measures the middle spread of the ordered sample."),
          item(f[3],"Bất thường khi x < Q₁ − 1,5ΔQ hoặc x > Q₃ + 1,5ΔQ. Ở đây 28 vượt ngưỡng trên 26.","An outlier satisfies x < Q₁ − 1.5ΔQ or x > Q₃ + 1.5ΔQ. Here 28 exceeds 26.")]),
        myth("Giá trị bằng ngưỡng vẫn nằm trong khoảng. Vượt ngưỡng thì cần kiểm tra lại nguồn số liệu.","A value on a boundary is inside. Beyond a boundary, check the data source."),
        check(mc('c1','explain',q("Giả sử ba lần nhảy dài 122, 135, 149 cm. Đoạn từ lần ngắn nhất tới lần dài nhất rộng bao nhiêu?","Suppose three jumps measure 122, 135, 149 cm. How far apart are the shortest and longest?"),null,[
          [q("13 cm","13 cm"),"Con có dừng ở lần nhảy giữa không?","Did you stop at the middle jump?"],
          [q("14 cm","14 cm"),"Con đã tính từ lần ngắn nhất chưa?","Did you start from the shortest jump?"],
          [q("27 cm","27 cm"),"Khoảng này nối hai kết quả cực trị.","This spans both extremes."]
        ],2,q("149 − 122 = 27 cm.","149 − 122 = 27 cm."))),
        chain("Vì sao bình phương độ lệch?","Why square deviations?",[
          item(f[4],"Giả sử mẫu là 3, 5, 7. Cộng các độ lệch xᵢ − x̅ thì phần âm và dương triệt tiêu.","Suppose the sample is 3, 5, 7. Adding deviations xᵢ − x̅ cancels the negative and positive parts."),
          item(f[5],"Bình phương để hai phía cùng góp. Phương sai s² = Σ(xᵢ − x̅)²/n là trung bình các bình phương.","Squaring keeps contributions from both sides. Variance s² = Σ(xᵢ − x̅)²/n is the mean of the squares."),
          item(f[6],"Với mẫu 3 và 7 mm, mỗi độ lệch bình phương là 4 mm² nên phương sai bằng 4 mm².","For 3 and 7 mm, each squared deviation is 4 mm², so the variance is 4 mm²."),
          item(f[7],"Độ lệch chuẩn s = √(s²) có đơn vị gốc. Cùng thang đo, s nhỏ thì mẫu ít phân tán.","Standard deviation s = √(s²) restores the original unit. On the same scale, smaller s means less spread.")]),
        myth("Trong bài này chia tổng bình phương độ lệch cho n. Chia cho n − 1 là công thức khác.","Here divide the sum of squared deviations by n. Dividing by n − 1 uses a different formula."),
        check(mc('c2','compute',q("Giả sử hai ngày mưa 31 và 39 mm. Độ lệch chuẩn bằng bao nhiêu?","Suppose two days have 31 and 39 mm of rain. What is the standard deviation?"),null,[
          [q("s = 4 mm","s = 4 mm"),"Hai ngày cách đều trung bình nên độ lệch chuẩn bằng khoảng cách ấy.","Both days are equally far from the mean, so that distance is the standard deviation."],
          [q("s = 8 mm","s = 8 mm"),"Con đo từ trung bình hay từ đầu này sang đầu kia?","Are you measuring from the mean or across the whole sample?"],
          [q("s = 16 mm","s = 16 mm"),"Con đã khai căn sau khi tính phương sai chưa?","Did you take the square root after finding the variance?"]
        ],0,q("Trung bình là 35 mm. Phương sai là 16 mm² nên s = 4 mm.","The mean is 35 mm. Variance is 16 mm², giving s = 4 mm.")))
      ]},
      summary:{figure:map([[art.strip(f[0].svg),"R = lớn nhất − nhỏ nhất","R = maximum − minimum"],[art.strip(f[2].svg),"ΔQ = Q₃ − Q₁","ΔQ = Q₃ − Q₁"],[art.strip(f[5].svg),"s² = Σ(xᵢ − x̅)²/n","s² = Σ(xᵢ − x̅)²/n"],[art.strip(f[7].svg),"s² → s = √(s²)","s² → s = √(s²)"]],"Đo toàn mẫu bằng hai đầu, đo phần giữa bằng hai tứ phân vị. Bình phương độ lệch rồi lấy trung bình và khai căn.","Use extremes for the full range and quartiles for the middle. Average squared deviations and take the square root."),
        keyPoints:[item(f[0],"Hai đầu cho biết toàn mẫu trải rộng bao nhiêu.","The extremes give the full span."),item(f[2],"Dùng hai tứ phân vị ngoài để đo phần giữa.","Use the outer quartiles to measure the middle."),item(f[5],"Bình phương trước khi lấy trung bình các độ lệch.","Square deviations before averaging."),item(f[7],"Khai căn để trở về đơn vị ban đầu.","Take the square root to restore the original unit.")],
        links:[{lesson:'m10-data-centre',note:q("Tìm trung bình để tính độ lệch, tìm tứ phân vị để đo phần giữa.","Find the mean for deviations and quartiles for the middle spread.")}]},
      practice:{questions:[
        mc('p1','find-error',q("Giả sử mẫu là 17 và 23. Bạn cộng hai độ lệch rồi mới bình phương nên phương sai bằng không. Sửa lại được bao nhiêu?","Suppose the sample is 17 and 23. A friend adds deviations before squaring and gets zero variance. What is the corrected variance?"),null,[
          [q("s² = 3","s² = 3"),"Con vừa tính độ lệch chuẩn hay phương sai?","Did you find standard deviation or variance?"],
          [q("s² = 9","s² = 9"),"Hai bình phương bằng nhau nên trung bình bằng từng bình phương.","The two squares are equal so their mean matches each square."],
          [q("s² = 18","s² = 18"),"Con đã chia tổng cho số quan sát chưa?","Did you divide the sum by the sample size?"]
        ],1,q("Trung bình là 20. Hai độ lệch là −3 và 3, mỗi bình phương bằng 9.","The mean is 20. Deviations are −3 and 3, each squaring to 9.")),
        mc('p2','what-if',q("Giả sử mẫu là 41, 49, 57. Nếu cộng thêm 13 vào mỗi số thì khoảng biến thiên mới bằng bao nhiêu?","Suppose the sample is 41, 49, 57. If you add 13 to every value, what is the new range?"),null,[
          [q("R = 29","R = 29"),"Cả hai đầu hay chỉ đầu trên tăng?","Do both ends rise or just the top?"],
          [q("R = 42","R = 42"),"Hai đầu cùng chiều hay ngược chiều khi dịch chuyển?","Do the ends move together or apart?"],
          [q("R = 16","R = 16"),"Khoảng cách giữa hai đầu giữ nguyên.","The distance between the extremes stays unchanged."]
        ],2,q("70 − 54 = 16.","70 − 54 = 16.")),
        mc('p3','connect',q("Giả sử mẫu là 60, 64, 69, 74, 80. Đo phần giữa bằng khoảng tứ phân vị được bao nhiêu?","Suppose the data are 60, 64, 69, 74, 80. What is the interquartile range?"),example,[
          [q("ΔQ = 15","ΔQ = 15"),"Lấy hiệu hai trung vị của hai nửa.","Subtract the lower half median from the upper one."],
          [q("ΔQ = 20","ΔQ = 20"),"Con vừa dùng hai đầu hay hai tứ phân vị?","Did you use extremes or quartiles?"],
          [q("ΔQ = 10","ΔQ = 10"),"Con đã bỏ riêng số giữa trước khi chia đôi chưa?","Did you set aside the middle observation?"]
        ],0,q("Q₁ = 62 và Q₃ = 77 nên ΔQ = 15.","Q₁ = 62 and Q₃ = 77, so ΔQ = 15.")),
        numeric(q("Giả sử lượng mưa ba ngày là 33, 36, 39 mm. Phương sai bằng bao nhiêu mm²?","Suppose rainfall is 33, 36, 39 mm over three days. What is the variance in mm²?"),6,'mm²',9,q("Con chia cho số ngày hay số ngày trừ một?","Did you divide by the day count or one less?"),q("Đừng bỏ ngày có độ lệch bằng không khi đếm.","Count the day with zero deviation too."),q("Trung bình là 36 mm. Phương sai bằng (9 + 0 + 9) / 3 = 6 mm².","The mean is 36 mm. Variance is (9 + 0 + 9) / 3 = 6 mm².")),
        order(q("Từ mẫu số liệu, con tính độ lệch chuẩn theo thứ tự nào?","How do you find the standard deviation from a sample?"),[q("Tính trung bình của mẫu.","Find the sample mean."),q("Tính trung bình các bình phương độ lệch so với số vừa tìm.","Average the squared deviations from that mean."),q("Lấy căn bậc hai không âm của kết quả vừa tính.","Take the nonnegative square root of that result.")],q("Muốn tính độ lệch, con cần biết mốc nào trước?","Which reference do you need for deviations?"),q("Phương sai là bước trung gian trước khi khai căn.","Variance is the intermediate result before taking the square root.")),
        mc('p6','explain',q("Giả sử Q₁ = 22 và Q₃ = 36. Trong các giá trị 1, 57, 59 của mẫu, số nào bất thường?","Suppose Q₁ = 22 and Q₃ = 36. Which of the observations 1, 57, 59 is an outlier?"),null,[
          [q("Giá trị 57","Value 57"),"Bằng cận trên đã là vượt cận chưa?","Does reaching the upper boundary cross it?"],
          [q("Giá trị 59","Value 59"),"Số này lớn hơn hẳn cận trên.","This exceeds the upper boundary."],
          [q("Giá trị 1","Value 1"),"Con so với cận dưới bằng dấu nào?","Which inequality applies at the lower boundary?"]
        ],1,q("ΔQ = 14. Hai ngưỡng là 1 và 57. Chỉ 59 nằm ngoài.","ΔQ = 14. The boundaries are 1 and 57. Only 59 lies outside."))
      ]},
      apply:{intro:q('Giả sử con có các số liệu sau.','Suppose you have the following data.'),questions:[
        mc('a1','real-world',q("Bảng mưa ghi phương sai theo mm². Muốn báo mức phân tán quanh trung bình bằng mm mà vẫn dùng mọi ngày, con chọn gì?","A rain log lists variance in mm². Which measure reports spread around the mean in mm while using every day?"),null,[
          [q("Khoảng biến thiên lượng mưa","Full range of rainfall levels"),"Các ngày ở giữa có góp vào số này không?","Do the middle days contribute?"],
          [q("Khoảng tứ phân vị lượng mưa","Rainfall interquartile range"),"Hai tứ phân vị có đo độ lệch từng ngày so với trung bình không?","Do quartiles use each day’s deviation from the mean?"],
          [q("Độ lệch chuẩn lượng mưa","Rainfall standard deviation"),"Lấy căn đưa đơn vị diện tích về đơn vị chiều dài.","A square root takes squared units back to length."]
        ],2,q("Độ lệch chuẩn dùng mọi độ lệch và cùng đơn vị với lượng mưa.","Standard deviation uses all deviations and has the same unit as rainfall.")),
        mc('a2','real-world',q("Thời gian chạy tính bằng giây của An là 51, 52, 53 và của Bình là 47, 52, 57. Ai có độ lệch chuẩn nhỏ hơn?","An runs in 51, 52, 53 seconds and Binh in 47, 52, 57. Who has a smaller standard deviation?"),null,[
          [q("An chạy đều hơn","An is steadier"),"Các lần chạy của An sát trung bình hơn.","An’s times stay closer to the mean."],
          [q("Bình chạy đều hơn","Binh is steadier"),"Thời gian tốt nhất có cho biết độ ổn định không?","Does the best time measure consistency?"],
          [q("Hai bạn đều như nhau","Both are equally steady"),"Cùng trung bình thì các độ lệch có bằng nhau không?","Do equal means imply equal deviations?"]
        ],0,q("Cùng trung bình 52 giây. An lệch tối đa 1 giây, Bình lệch tối đa 5 giây. Phương sai lần lượt là 2/3 và 50/3 giây bình phương.","Both average 52 seconds. Maximum deviations are 1 and 5 seconds. Variances are 2/3 and 50/3 seconds squared.")),
        open(q("Sổ mưa có tứ phân vị dưới 18 mm và trên 30 mm. Một ngày ghi 55 mm. Con có xoá ngay số này không? Giải thích bằng phép tính.","A rain log has lower quartile 18 mm and upper quartile 30 mm. One entry is 55 mm. Would you delete it immediately? Show your reasoning."),[q("Tính ngưỡng trên rồi so với số ghi.","Calculate the upper boundary and compare."),q("Nêu cách kiểm tra trước khi quyết định.","Describe a check before deciding.")],q("Ngưỡng trên là 30 + 1,5 × 12 = 48 mm. Mức 55 mm bất thường nhưng có thể do mưa lớn. Con đối chiếu sổ gốc và kiểm tra dụng cụ trước khi quyết định.","The upper boundary is 30 + 1.5 × 12 = 48 mm. The 55 mm entry is unusual but could reflect heavy rain. I would check the original log and gauge before deciding."),q("Một ngày mưa lớn thật vẫn cần có trong mẫu.","A genuinely rainy day belongs in the sample."))
      ],mission:q("Con ghi thời gian đi học trong một tuần rồi so khoảng biến thiên với khoảng tứ phân vị.","Record school travel times for a week and compare the range with the interquartile range.")},
      review:{cards:[
        review(1,q("Khoảng biến thiên dùng hai số nào?","Which numbers determine the range?"),q("Giá trị lớn nhất và nhỏ nhất.","The maximum and minimum.")),
        review(2,q("Kéo riêng điểm lớn nhất ra xa thì sao?","What if only the maximum moves farther out?"),q("Khoảng biến thiên tăng.","The range grows.")),
        review(3,q("ΔQ đo gì?","What does ΔQ measure?"),q("Khoảng cách giữa Q₁ và Q₃.","The distance between Q₁ and Q₃.")),
        review(4,q("Bằng ngưỡng có bất thường không?","Is a boundary value an outlier?"),q("Không, giá trị phải nằm ngoài hai ngưỡng.","No, it must lie outside the boundaries.")),
        review(5,q("Vì sao không lấy trung bình các độ lệch có dấu?","Why not average signed deviations?"),q("Chúng luôn cộng lại bằng không.","They always sum to zero."))
      ].map(function(c,i){c.figure=f[i];return c;})}
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

