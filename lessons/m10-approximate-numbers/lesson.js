/* Nguồn tham khảo: HTG Toán 10 tập một, chương V, bài 12 (27/12/2026).
 * Khung nội bộ p8-bike-gears v1, m10-approximate-numbers v1. Tự soạn câu, hình và dữ liệu giả định.
 * Dùng kỹ năng có sẵn. Mẫu gắn với hình riêng nên không dùng câu sinh, PhET hay học liệu ngoài. */
(function(root){
  'use strict';
  var KL=root.KL, S=KL.svg, prefix='m10an-';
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
  var art=KL.widgets['m10-approximate-numbers/lab'].model.art;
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
    fig(art.line(50,2,'a = 50',false),"Số đo 50 ở giữa, chưa biết hai đầu.","The reading 50 sits between unknown endpoints."),
    fig(art.line(50,2,'48   →   50',true),"Số đúng 48 cách số đo 50 hai đơn vị.","The exact value 48 is two units from 50."),
    fig(art.line(50,3,'50 ± 3',true),"Đoạn từ 47 đến 53 có trung điểm 50.","The interval from 47 to 53 has midpoint 50."),
    fig(art.bars(50,2,'a = 50; Δₐ = 2'),"Thanh sai số dài bằng hai phần năm mươi thanh số đo.","The error bar is two fiftieths of the reading bar."),
    fig(art.bars(50,3,'a = 50; d = 3'),"Thanh giới hạn dài bằng ba phần năm mươi thanh số đo.","The bound spans three fiftieths of the reading."),
    fig(art.line(236,2,'236 ± 2',true),"Từ 234 tới 238, chữ số hàng đơn vị thay đổi.","The units digit varies from 234 to 238."),
    fig(art.line(235,5,'236 → 240',true),"235 ở giữa 230 và 240. Số 236 nằm bên phải 235.","235 is halfway between 230 and 240. The number 236 lies to its right.")
  ];
  var example=fig(art.bars(250,5,'a = 250    Δₐ = 5'),"Thanh trên biểu diễn số đo 250, thanh dưới biểu diễn sai số 5.","The top bar represents a reading of 250 and the lower bar an error of 5.");
  KL.registerLesson({
    id:'m10-approximate-numbers',version:1,minutes:32,
    summary:q("Cùng lệch một xăngtimét, phép đo nào có sai số tương đối nhỏ hơn?","With the same one-centimetre error, which measurement has less relative error?"),
    terms:[q("số đúng","exact value"),q("số gần đúng","approximate value"),q("sai số tuyệt đối","absolute error"),q("sai số tương đối","relative error"),q("độ chính xác","accuracy")],
    videos:[
      {kind:'video',lang:'vi',source:'Thầy Nguyễn Tiến Đạt',verified:'2026-12-27',title:q('Số gần đúng và sai số','Approximate numbers and errors (Vietnamese)'),url:'https://www.youtube.com/watch?v=Kk5HNhj22c8'},
      {kind:'video',lang:'en',source:'Science Access',verified:'2026-12-27',title:q('Sai số tuyệt đối, sai số tương đối (tiếng Anh)','Absolute, relative and percentage error'),url:'https://www.youtube.com/watch?v=p5rm-Qki5AA'}
    ],
    steps:{
      hook:{scenario:q("Giả sử con đo phòng học dài 8 m và đoạn đường trước trường dài 80 m. Cả hai số đo đều lệch 1 cm.","Suppose a classroom measures 8 m and the road outside measures 80 m. Both readings are off by 1 cm."),figure:fig(art.bars(8,80,'m'),"Hai thanh dài theo tỉ lệ 8 m và 80 m.","Bars in proportion to 8 m and 80 m."),
        prompt:q("Cùng lệch một xăngtimét, phép đo nào có sai số tương đối nhỏ hơn?","With the same one-centimetre error, which measurement has less relative error?"),options:[q("Đo phòng học","The classroom"),q("Đo đoạn đường","The road"),q("Hai phép đo như nhau","Both are equal")].map(option),answer:1,
        reveal:q("Đo đoạn đường có sai số tương đối nhỏ hơn. Cùng một đoạn lệch, đặt lên quãng đường dài gấp mười thì phần nó chiếm chỉ bằng một phần mười.","The road has less relative error. The same gap takes up one tenth as much of a length ten times as great.")},
      explore:{widget:'m10-approximate-numbers/lab',intro:q("Giả sử các độ dài cùng tính bằng cm. Mỗi trò có sáu câu. Con đoán trước rồi xem hình và phép tính.","Assume all lengths are in cm. Each game has six cases. Predict first, then check the diagram and calculation."),
        tasks:art.names.map(function(n,i){return task(i+1,n.vi,n.en);})},
      why:{blocks:[
        chain("Số đúng có thể ở đâu?","Where could the exact value be?",[
          item(f[0],"Giả sử thước chỉ a = 50 cm. Đây là số gần đúng vì thước có vạch chia hữu hạn.","Suppose the ruler reads a = 50 cm. Its limited resolution makes this approximate."),
          item(f[1],"Giả sử số đúng là ā = 48. Khoảng cách Δₐ = |ā − a| là sai số tuyệt đối.","Suppose the exact value is ā = 48. The gap Δₐ = |ā − a| is the absolute error."),
          item(f[2],"Biết Δₐ ≤ d, ta viết ā = a ± d. Với d = 3, ta có 47 ≤ ā ≤ 53.","Given Δₐ ≤ d, write ā = a ± d. With d = 3, we have 47 ≤ ā ≤ 53.")]),
        myth("Độ chính xác d chỉ chặn trên sai số. Số đúng có thể nằm ngay giữa khoảng.","Accuracy d only bounds the error. The exact value could lie at the centre."),
        check(mc('c1','explain',q("Giả sử thanh chuẩn dài đúng 127 cm, thước chỉ 131 cm. Sai số tuyệt đối là bao nhiêu?","Suppose a reference rod is exactly 127 cm long and reads 131 cm. What is the absolute error?"),null,[
          [q("−4 cm","−4 cm"),"Khoảng cách có mang dấu âm không?","Can a distance be negative?"],
          [q("258 cm","258 cm"),"Cộng hai chiều dài có cho khoảng lệch không?","Does adding lengths measure the gap?"],
          [q("4 cm","4 cm"),"Hai vạch cách nhau bốn xăngtimét.","The marks are four centimetres apart."]
        ],2,q("Δₐ = 131 − 127 = 4 cm.","The absolute difference is 4 cm."))),
        chain("So và ghi số đo thế nào?","How do we compare and report readings?",[
          item(f[3],"Với a ≠ 0, sai số tương đối δₐ = Δₐ/|a|. Ở đây 2/50 = 4%.","For a ≠ 0, relative error is δₐ = Δₐ/|a|. Here 2/50 = 4%."),
          item(f[4],"Chưa biết ā thì so các giới hạn δₐ ≤ d/|a|. Với 50 ± 3, giới hạn là 6%.","Without ā, compare bounds δₐ ≤ d/|a|. For 50 ± 3 the bound is 6%."),
          item(f[5],"Quy tròn theo d đến hàng thấp nhất có đơn vị lớn hơn d. Với d = 2, chọn hàng chục.","Round to the smallest place value greater than d. For d = 2, choose tens."),
          item(f[6],"236 gần 240 hơn 230. Khi quy tròn số dương, chữ số kế bên từ 5 trở lên thì tăng một.","236 is nearer 240 than 230. For positive numbers, round up if the next digit is at least 5.")]),
        myth("Sai số tuyệt đối nhỏ hơn chưa chắc chiếm phần nhỏ hơn của số đo.","A smaller absolute error may still be a larger fraction of the reading."),
        check(mc('c2','compute',q("Giả sử chiều rộng cửa là (92 ± 3) cm. Giá trị nhỏ nhất có thể là bao nhiêu?","Suppose a doorway is (92 ± 3) cm wide. What is its smallest possible width?"),null,[
          [q("89 cm","89 cm"),"Đầu trái cách số đo đúng một độ chính xác.","The left endpoint is one error bound below the reading."],
          [q("95 cm","95 cm"),"Đây là đầu nào của khoảng?","Which end of the interval is this?"],
          [q("86 cm","86 cm"),"Con đã trừ cả bề rộng khoảng chưa?","Did you subtract the full interval width?"]
        ],0,q("92 − 3 = 89 cm.","92 − 3 = 89 cm.")))
      ]},
      summary:{figure:map([[art.strip(f[2].svg),"Δₐ ≤ d ⇒ ā ∈ [a − d; a + d]","Δₐ ≤ d ⇒ ā ∈ [a − d; a + d]"],[art.strip(f[3].svg),"a ≠ 0 ⇒ δₐ = Δₐ/|a|","a ≠ 0 ⇒ δₐ = Δₐ/|a|"],[art.strip(f[5].svg),"1 ≤ d < 10 ⇒ 236 → 240","1 ≤ d < 10 ⇒ 236 → 240"]],"Từ độ chính xác suy ra khoảng chứa số đúng và hàng quy tròn. Chia sai số cho độ lớn số gần đúng để so sánh.","Accuracy gives bounds and a rounding place. Divide the error by the magnitude of the estimate to compare."),
        keyPoints:[item(f[2],"Từ a đi mỗi phía d đơn vị.","Go d units each way from a."),item(f[3],"Chia khoảng lệch cho độ lớn số gần đúng.","Divide the gap by the magnitude of the estimate."),item(f[5],"Với d từ 1 đến dưới 10, quy tròn đến hàng chục.","For 1 ≤ d < 10, round to tens.")],
        links:[{lesson:'m6-percent',note:q("Đổi tỉ số thành phần trăm để so sai số của hai phép đo.","Convert ratios to percentages to compare measurement errors.")}]},
      practice:{questions:[
        mc('p1','find-error',q("Bạn ghi cân chỉ 74 kg nên khối lượng thật chắc chắn bằng 74 kg. Bạn nhầm ở đâu?","A scale reads 74 kg. A friend says the true mass must be 74 kg. What went wrong?"),null,[
          [q("Coi kilôgam là đơn vị khối lượng","Treating kg as a mass unit"),"Cân thường ghi đơn vị gì?","Which unit does a scale use?"],
          [q("Coi số cân là giá trị chính xác","Taking the reading as exact"),"Cân có thể bỏ qua một phần nhỏ của kilôgam.","The scale may miss a fraction of a kilogram."],
          [q("Coi số cân là một kết quả đo","Taking the reading as a measurement"),"Số hiện trên cân đến từ đâu?","Where does the display value come from?"]
        ],1,q("Nhiều khối lượng gần nhau có thể cho cùng số hiển thị.","Several nearby masses may produce the same display.")),
        mc('p2','what-if',q("Nếu sai số khác không và số đo dương tăng gấp ba còn sai số tuyệt đối giữ nguyên, sai số tương đối thay đổi thế nào?","With nonzero error, if a positive reading triples with unchanged absolute error, what happens to relative error?"),null,[
          [q("Gấp ba lần ban đầu","It triples in size"),"Đại lượng nào ở mẫu số?","Which quantity is in the denominator?"],
          [q("Giữ nguyên như cũ","It stays unchanged"),"Tỉ số có cùng mẫu như trước không?","Is the denominator unchanged?"],
          [q("Còn một phần ba","It falls to a third"),"Mẫu số gấp ba còn tử số giữ nguyên.","The denominator triples while the numerator stays fixed."]
        ],2,q("Chia cho 3a thay vì a làm tỉ số còn một phần ba.","Dividing by 3a instead of a gives one third of the ratio.")),
        mc('p3','connect',q("Giả sử số đo là 250 mm và sai số tuyệt đối là 5 mm. Thanh ngắn chiếm bao nhiêu phần trăm thanh dài?","Suppose the reading is 250 mm with absolute error 5 mm. What percentage of the long bar is the short bar?"),example,[
          [q("δₐ = 2%","δₐ = 2%"),"Chia độ dài thanh dưới cho thanh trên.","Divide the lower length by the upper one."],
          [q("δₐ = 5%","δₐ = 5%"),"Số milimét có phải là số phần trăm không?","Is a millimetre count a percentage?"],
          [q("δₐ = 20%","δₐ = 20%"),"Con kiểm tra vị trí dấu phẩy khi nhân với một trăm.","Check the decimal point when multiplying by a hundred."]
        ],0,q("5/250 = 0,02 = 2%.","5/250 = 0.02 = 2%.")),
        numeric(q("Giả sử chiều dài bàn là (154 ± 7) cm. Chiều dài lớn nhất có thể là bao nhiêu xăngtimét?","Suppose a table measures (154 ± 7) cm. What is its greatest possible length in centimetres?"),161,'cm',147,q("Con đang tìm đầu trái hay đầu phải?","Are you finding the left or right endpoint?"),q("Từ số đo, đi về phía lớn hơn một đoạn bằng d.","Move up from the reading by d."),q("154 + 7 = 161 cm.","154 + 7 = 161 cm.")),
        order(q("Con quy tròn số dương theo độ chính xác đã cho theo thứ tự nào?","How do you round a positive number for a given accuracy?"),[q("Chọn hàng thấp nhất có đơn vị lớn hơn d.","Choose the smallest place value greater than d."),q("Xem chữ số ngay bên phải hàng vừa chọn.","Inspect the digit just to its right."),q("Dựa vào chữ số đó để giữ nguyên hay tăng rồi bỏ phần sau.","Use that digit to keep or increase the retained part and drop the rest.")],q("Muốn biết cần xem chữ số nào, con phải chọn gì trước?","What must you choose before inspecting a digit?"),q("Chọn hàng trước rồi mới xét có cần tăng hay không.","Choose the place before deciding whether to round up.")),
        mc('p6','explain',q("Giả sử a = 367 và d = 4. Quy tròn a theo độ chính xác đã cho được số nào?","Suppose a = 367 and d = 4. How should a be rounded for this accuracy?"),null,[
          [q("a ≈ 360","a ≈ 360"),"Chữ số bị bỏ có nhỏ hơn năm không?","Is the discarded digit below five?"],
          [q("a ≈ 370","a ≈ 370"),"Hàng đơn vị là bảy nên tăng chữ số hàng chục.","The units digit is seven so the tens digit goes up."],
          [q("a ≈ 400","a ≈ 400"),"Có hàng nào thấp hơn mà đơn vị vẫn lớn hơn d không?","Is there a smaller place value still above d?"]
        ],1,q("1 < 4 < 10 nên quy tròn 367 đến hàng chục, được 370.","Since 1 < 4 < 10, round 367 to tens to get 370."))
      ]},
      apply:{intro:q('Giả sử con có các số liệu sau.','Suppose you have the following data.'),questions:[
        mc('a1','real-world',q("Lớp con đếm đủ 32 ghế và đo chiều cao ghế là 46 cm. Nếu đếm không nhầm, số nào chắc chắn là số đúng?","You count all 32 chairs and measure chair height as 46 cm. If the count is accurate, which value is known exactly?"),null,[
          [q("Chỉ chiều cao ghế","Only the height"),"Thước phân biệt được mọi chiều cao gần nhau không?","Can the ruler distinguish all nearby heights?"],
          [q("Cả hai số đã ghi","Both recorded values"),"Hai kết quả có cùng cách thu được không?","Were both values obtained the same way?"],
          [q("Chỉ số ghế đếm được","Only the chair count"),"Con đếm từng chiếc trọn vẹn.","You counted whole chairs individually."]
        ],2,q("Đếm đủ và không nhầm cho số đúng. Kết quả đo còn phụ thuộc vào thước.","A complete correct count is exact. The measured height depends on the ruler.")),
        mc('a2','real-world',q("Đo sân A được (600 ± 3) cm, sân B được (900 ± 9) cm. Phép đo nào có giới hạn d/a nhỏ hơn?","Yard A measures (600 ± 3) cm and yard B (900 ± 9) cm. Which has the smaller d/a bound?"),null,[
          [q("Phép đo sân A","Yard A reading"),"Tỉ lệ cho sân này nhỏ hơn dù sân ngắn hơn.","This shorter yard has the smaller ratio."],
          [q("Phép đo sân B","Yard B reading"),"Con đã chia cả hai giới hạn cho số đo tương ứng chưa?","Did you divide each bound by its own reading?"],
          [q("Hai sân như nhau","Both ratios match"),"Hai độ chính xác có tăng cùng tỉ lệ với chiều dài không?","Do the bounds grow in proportion to the lengths?"]
        ],0,q("A có 3/600 = 0,5%, B có 9/900 = 1%. Đây là giới hạn sai số tương đối.","A gives 3/600 = 0.5% and B gives 9/900 = 1%. These are relative error bounds.")),
        open(q("Một tấm gỗ dài (482 ± 3) mm. Thợ cần ít nhất 480 mm. Con có dám chắc tấm gỗ đủ dài không? Vì sao?","A board measures (482 ± 3) mm. A carpenter needs at least 480 mm. Can you guarantee it is long enough? Why?"),[q("Tìm hai đầu khoảng chiều dài.","Find both endpoints."),q("So đầu dưới với mức tối thiểu.","Compare the lower end with the minimum.")],q("Chưa chắc đủ. Chiều dài có thể từ 479 mm đến 485 mm.","No guarantee. The length could range from 479 mm to 485 mm."),q("Đầu dưới nhỏ hơn mức thợ cần.","The lower end falls below the required length."))
      ],mission:q("Con vẽ khoảng chiều dài có thể có của một chiếc bút nếu số đo lệch tối đa một milimét.","Draw the possible length interval for a pen measured to within one millimetre.")},
      review:{cards:[
        review(1,q("Vì sao số đo thường là số gần đúng?","Why are readings usually approximate?"),q("Dụng cụ chỉ phân biệt được đến một mức nhất định.","Instruments have limited resolution.")),
        review(2,q("Δₐ đo gì?","What does Δₐ measure?"),q("Khoảng cách từ a đến số đúng.","The distance from a to the exact value.")),
        review(3,q("a ± d cho biết gì?","What does a ± d tell you?"),q("Số đúng nằm từ a − d đến a + d, kể cả hai đầu.","The exact value lies between a − d and a + d inclusive.")),
        review(4,q("Tính δₐ khi a ≠ 0 thế nào?","How do you find δₐ for a ≠ 0?"),q("Chia Δₐ cho |a|.","Divide Δₐ by |a|.")),
        review(5,q("Khi chỉ biết d, con chặn δₐ thế nào với a ≠ 0?","Given only d, how do you bound δₐ for a ≠ 0?"),q("δₐ ≤ d/|a|.","δₐ ≤ d/|a|."))
      ].map(function(c,i){c.figure=f[i];return c;})}
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

