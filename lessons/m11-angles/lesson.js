(function(root){
  'use strict';
  var KL=root.KL, S=KL.svg, prefix='m11b01-';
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
  var art=KL.widgets['m11-angles/lab'].model.art;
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
    id:'m11-angles',version:1,minutes:35,
    summary:bi('Điểm sơn có về chỗ cũ sau đúng một vòng không?|Does the painted dot return after one full turn?'),
    terms:["góc lượng giác|directed angle","radian|radian","đường tròn lượng giác|unit circle","điểm cuối|terminal point"].map(bi),
    videos:[{kind:'video',lang:'vi',source:'VietJack THPT Official',verified:'2026-12-27',title:bi('Toán 11 Bài 1: Giá trị lượng giác của góc lượng giác|Trigonometric values of directed angles (Vietnamese)'),url:'https://www.youtube.com/watch?v=k9J7SCuAR0I'},
      {kind:'video',lang:'en',source:'Math and Science',verified:'2026-12-27',title:bi('Tính sin, cos và tan trên đường tròn lượng giác|Calculate Sin, Cos & Tan with Unit Circle in Radians – Part 1'),url:'https://www.youtube.com/watch?v=OMqOTVxn3Po'}],
    steps:{
      hook:{scenario:bi("Giả sử con đánh dấu vành một bánh xe đạp dựng tại chỗ ở Huế. Trục bánh cố định và chấm sơn bắt đầu ở bên phải.|Suppose you mark the rim of a stationary bicycle wheel in Hue. The axle is fixed and the painted dot starts on the right."),figure:image([0,'0°'],"Chấm nằm bên phải tâm bánh xe.|The dot is right of the wheel centre."),
        prompt:bi('Điểm sơn có về chỗ cũ sau đúng một vòng không?|Does the painted dot return after one full turn?'),options:["Chỉ khi quay thuận|Only clockwise","Có, cả hai chiều|Yes, either way","Không thể về chỗ cũ|It cannot return"].map(bi).map(option),answer:1,
        reveal:bi("Quay trọn một vòng theo chiều nào cũng đưa chấm về vị trí ban đầu. Nhìn điểm dừng thôi, con không biết bánh đã quay bao nhiêu vòng.|A full turn in either direction returns the dot. The stopping point alone cannot tell you how many turns occurred.")},
      explore:{widget:'m11-angles/lab',intro:bi('Con chọn trò rồi đoán. Mỗi câu chỉ tính lần đầu.|Choose a game and predict. Only the first try counts.'),
        tasks:[task(1,'Cùng điểm cuối','Same endpoint'),task(2,'Dấu tọa độ','Coordinate signs')]},
      why:{blocks:[
        chain("Đo cả chiều quay","Measuring directed rotation",[
          step([65,'+65°','arc'],"Cung ngược chiều kim đồng hồ.|A counterclockwise arc.","Góc lượng giác ghi cả chiều và lượng quay từ tia đầu đến tia cuối. Ngược chiều kim đồng hồ là dương.|A directed angle records direction and rotation from initial to terminal ray. Counterclockwise is positive."),
          step([-65,'−65°','arc'],"Cung thuận chiều kim đồng hồ.|A clockwise arc.","Thuận chiều kim đồng hồ là âm. Khi quay tiếp, con cộng các số đo có dấu.|Clockwise is negative. To combine rotations, add their signed measures."),
          step([120,'120° + k·360°','arc'],"Tia cuối ở góc phần tư thứ hai.|The terminal ray is in quadrant two.","Cùng tia đầu, hai góc có cùng tia cuối khi và chỉ khi chúng hơn kém nhau k·360°, k ∈ ℤ.|With the same start, angles share an end ray exactly when their difference is k·360°, k ∈ ℤ."),
          step([57.29577951308232,'1 rad','arc'],"Cung dài bằng bán kính.|The arc length equals the radius.","Một radian chắn cung dài bằng bán kính. Một vòng dài 2πR nên 360° ứng với 2π rad.|One radian spans an arc one radius long. A full circumference is 2πR, so 360° equals 2π radians."),
        ]),
        myth("Đổi độ sang radian bằng cách nhân với π/180. Với góc α đo bằng radian, độ dài cung đi qua là R·","α",".","Multiply degrees by π/180 for radians. For angle α in radians the distance along the arc is R·","α","."),
        check(ask("c1","predict","Góc nào có cùng tia cuối với −113° khi cùng bắt đầu từ tia Ox?|Which angle shares the terminal ray of −113° when starting from the positive x-axis?",[
          ["113°","Đổi chiều có luôn đưa con về cùng điểm không?|Does reversing direction always reach the same point?"],
          ["67°","Hai góc chênh nhau nửa vòng hay cả vòng?|Do these differ by a half or full turn?"],
          ["247°","Cộng 360° vào −113° cho 247°.|Adding 360° to −113° gives 247°."]
        ],2,"Hai tia cuối cách nhau nửa vòng sẽ đối nhau, dù nằm trên cùng đường thẳng.|Rays half a turn apart point oppositely on the same line.",null)),
        chain("Từ điểm cuối đến các tỉ số","From the endpoint to ratios",[
          step([36,'M(cos α; sin α)','project'],"Hai nét đứt chiếu điểm lên hai trục.|Dashed lines project the point onto both axes.","Trên đường tròn tâm O bán kính 1, quay từ tia Ox góc α được M(cos α; sin α).|On the unit circle centred at O, turn by α from positive x to reach M(cos α; sin α)."),
          step([146,'cos²α + sin²α = 1','project'],"Hoành độ âm, tung độ dương.|Negative horizontal and positive vertical coordinates.","Vì OM = 1 nên cos²α + sin²α = 1. Dấu của từng giá trị phụ thuộc vị trí M.|Since OM = 1, cos²α + sin²α = 1. The signs depend on where M lies."),
          step([218,'tan α = sin α / cos α','project'],"Hai tọa độ đều âm.|Both coordinates are negative.","Với cos α≠0, tan α = sin α/cos α. Với sin α≠0, cot α = cos α/sin α.|For cos α≠0, tan α = sin α/cos α. For sin α≠0, cot α = cos α/sin α."),
          step([-32,'−α','project'],"Điểm cuối ở dưới trục hoành.|Endpoint below the horizontal axis.","Đổi α thành −α phản xạ M qua Ox. Cos giữ nguyên, sin đổi dấu.|Replacing α by −α reflects M across the horizontal axis. Cosine stays unchanged and sine changes sign."),
        ]),
        myth("Khi M nằm trên trục tung, con không thể chia cho hoành độ. Trên trục hoành, con không thể chia cho tung độ.","On the vertical axis you cannot divide by x. On the horizontal axis you cannot divide by y."),
        check(ask("c2","compute","Điểm cuối M(−5/13; 12/13) ứng với góc α. Giá trị tan α bằng bao nhiêu?|Angle α ends at M(−5/13; 12/13). What is tan α?",[
          ["−12/5","Chia 12/13 cho −5/13 được −12/5.|Dividing 12/13 by −5/13 gives −12/5."],
          ["−5/12","Con đang chia tọa độ nào cho tọa độ nào?|Which coordinate divides which?"],
          ["12/5","Hai tọa độ có cùng dấu không?|Do the coordinates share a sign?"]
        ],0,"Tỉ số đảo −5/12 là cot α. Tích hai tỉ số bằng 1.|The reciprocal −5/12 is cot α. Their product is 1.",image([112.61986494804043,'M','project'],"Hai hình chiếu của M.|Projections of M."))),
      ]},
      summary:{figure:map([[art(40,'α','arc'),'360° = 2π','360° = 2π'],[art(140,'M','project'),'x² + y² = 1','x² + y² = 1'],[art(220,'y/x','project'),'x ≠ 0','x ≠ 0']],"Góc quay, tọa độ và tỉ số.","Rotation, coordinates and ratios."),keyPoints:[
          step([-50,'−50°','arc'],"Quay theo chiều âm.|A negative rotation.","Chọn dấu theo chiều quay.|Use the rotation direction to choose the sign."),
          step([180,'180° = π rad','arc'],"Nửa vòng.|Half a turn.","Một nửa vòng ứng với π radian.|Half a turn is π radians."),
          step([305,'x, y','project'],"Hai tọa độ khác dấu.|Coordinates of opposite signs.","Đọc cos trước, sin sau.|Read cosine first, then sine."),
      ],links:[{lesson:"m10-trig-values",note:bi("Mở rộng nửa đường tròn đơn vị thành cả đường tròn để xét mọi góc quay.|Extend the unit semicircle to the whole circle for arbitrary rotations.")}]},
      practice:{questions:[
        ask("p1","find-error","Bạn quay theo chiều kim đồng hồ một góc 82°, ghi −82°, cộng 180° được 98° rồi bảo hai góc cùng tia cuối. Sai ở đâu?|A friend turns clockwise by 82°, writes −82°, adds 180° to get 98° and claims the same terminal ray. Which step fails?",[
          ["Ghi dấu âm|Writing a minus sign","Con xét lại chiều quay.|Check the direction."],
          ["Kết luận cùng tia|Claiming a shared ray","Nửa vòng đưa điểm sang phía đối diện.|Half a turn reaches the opposite point."],
          ["Tính tổng hai góc|Adding the two measures","Thử cộng hai số có dấu trên trục số.|Add the signed numbers on a number line."]
        ],1,"Cộng thêm 180° nữa mới được 278°, cùng tia cuối với góc ban đầu.|Another 180° gives 278°, sharing the original terminal ray.",null),
        ask("p2","what-if","Nếu quay thêm đúng ba vòng theo chiều âm sau khi đến M, tọa độ nào của M đổi giá trị?|After reaching M, turn exactly three more times clockwise. Which coordinate changes?",[
          ["Chỉ hoành độ|Only the x-coordinate","Sau một vòng, hình chiếu ngang ở đâu?|Where is the horizontal projection after one turn?"],
          ["Chỉ tung độ|Only the y-coordinate","Ba vòng có làm điểm cao hơn không?|Can three full turns raise the point?"],
          ["Không tọa độ nào|Neither coordinate","Điểm cuối trở lại M sau từng vòng.|Each full turn returns to M."]
        ],2,"Số đo góc giảm 1080° nhưng hai giá trị sin và cos giữ nguyên.|The angle decreases by 1080° while sine and cosine stay unchanged.",image([26,'M'],"Điểm M trước khi quay tiếp.|Point M before further turns.")),
        ask("p3","connect","Từ hình, con xác định dấu của sin α và tan α theo thứ tự nào?|From the diagram, what are the signs of sin α and tan α, in that order?",[
          ["Âm rồi dương|Negative then positive","Tung độ âm, thương của hai số âm là số dương.|The y-coordinate is negative. Two negatives give a positive quotient."],
          ["Dương rồi âm|Positive then negative","M nằm trên hay dưới Ox?|Is M above or below the x-axis?"],
          ["Âm rồi âm|Negative then negative","Con đã xét dấu mẫu số chưa?|Did you check the denominator sign?"]
        ],0,"Quay thêm nửa vòng làm cả hai tọa độ đổi dấu nhưng không làm đổi tan.|Another half turn reverses both signs and preserves tangent.",image([238,'M','project'],"Tia OM và hai đường chiếu.|Ray OM and two projections.")),
        numeric(bi("Góc 17π/12 rad bằng bao nhiêu độ?|How many degrees equal 17π/12 radians?"),255,null,127.5,bi("Con dùng nửa vòng hay một phần tư vòng cho π rad?|Did you use half or a quarter turn for π radians?"),bi("Viết π rad theo độ trước.|Express π radians in degrees first."),bi("Ta có 17·180/12 = 255. Góc nằm giữa 180° và 270°.|We get 17·180/12 = 255. The angle lies between 180° and 270°.")),
        order(bi("Con xếp cách tính sin 750° bằng cách bỏ các vòng trọn.|Order the steps for sin 750° by removing full turns."),["Tách 750° = 2·360° + 30°.|Split 750° = 2·360° + 30°.","Bỏ hai vòng được sin 750° = sin 30°.|Remove two turns to get sin 750° = sin 30°.","Dùng sin 30° = 1/2 để kết luận.|Use sin 30° = 1/2 to finish."].map(bi),bi("Dòng nào cho biết số vòng cần bỏ?|Which line tells how many turns to remove?"),bi("Góc 30° nằm ở góc phần tư thứ nhất nên kết quả dương.|The remaining 30° is in quadrant one, so the result is positive.")),
        ask("p6","connect","Với góc β có điểm cuối trên hình, giá trị nào không xác định?|For angle β ending at the plotted point, which value is undefined?",[
          ["sin β","Con đọc được tung độ không?|Can you read the y-coordinate?"],
          ["tan β","Hoành độ bằng 0 nên không thể lấy tung độ chia cho nó.|The x-coordinate is zero so y cannot be divided by it."],
          ["cot β","Mẫu của cot là tọa độ nào?|Which coordinate is the denominator of cotangent?"]
        ],1,"Ở đây sin β = −1, cos β = 0 và cot β = 0.|Here sin β = −1, cos β = 0 and cot β = 0.",image([-90,'M'],"M là điểm thấp nhất của đường tròn.|M is the lowest point.")),
      ]},
      apply:{intro:bi("Giả sử bánh xe quay quanh trục cố định, nhìn trực diện. Chấm bắt đầu bên phải, ngang tâm.|Suppose a wheel rotates about a fixed axle viewed head-on. A dot starts on the right at centre height."),questions:[
        ask("a1","real-world","Máy ảnh chụp chấm lúc đầu và cuối ở cùng vị trí. Con có thể kết luận gì về góc quay tổng cộng?|Two photos show the same dot at the same position before and after. What follows about net rotation?",[
          ["Chắc chắn không quay|It stayed still","Một vòng trọn có để lại dấu trên ảnh cuối không?|Would a complete turn show in the final photo?"],
          ["Quay đúng một vòng|Exactly one turn","Hai vòng có cho cùng ảnh không?|Would two turns give the same photo?"],
          ["Quay số nguyên vòng|An integer number of turns","Chênh lệch góc là bội nguyên của một vòng.|The net angle is a whole multiple of a turn."]
        ],2,"Số nguyên đó có thể bằng 0 hoặc âm. Hai ảnh không cho biết chiều quay.|That integer can be zero or negative. The photos alone do not give the direction.",null),
        ask("a2","real-world","Bánh bán kính 18 cm quay một góc 5π/6 rad theo một chiều. Chấm đi được bao xa trên vành?|A wheel of radius 18 cm turns through 5π/6 radians in one direction. How far does the dot travel along the rim?",[
          ["15π cm","Lấy 18 nhân với 5π/6.|Multiply 18 by 5π/6."],
          ["30π cm","Con dùng bán kính hay đường kính?|Did you use radius or diameter?"],
          ["3π cm","Con có bỏ sót tử số khi nhân không?|Did you omit the numerator?"]
        ],0,"Cung này ngắn hơn nửa chu vi là 18π cm.|The arc is shorter than the half-circumference of 18π cm.",null),
        open(bi("Bánh bán kính 24 cm, tâm cao 35 cm. Quay chấm theo chiều kim đồng hồ một góc 30°. Chấm cao bao nhiêu so với mặt đất? Giải thích.|The wheel radius is 24 cm and its centre is 35 cm high. Turn the dot clockwise by 30°. How high is it above ground? Explain."),["Xác định góc có dấu.|Find the signed angle.","Cộng độ lệch đứng vào độ cao tâm.|Add vertical displacement to centre height."].map(bi),bi("Góc là −30°. Độ lệch đứng bằng 24·sin(−30°) = −12 cm. Chấm cao 35 − 12 = 23 cm.|The angle is −30°. Vertical displacement is 24·sin(−30°) = −12 cm. Height is 35 − 12 = 23 cm."),bi("Chấm phải nằm giữa điểm thấp nhất ở 11 cm và độ cao tâm 35 cm.|The dot must be between the lowest height of 11 cm and the centre at 35 cm."))],mission:bi("Con vẽ một mặt đồng hồ rồi đánh dấu nơi kim phút dừng sau một phần tư vòng.|Draw a clock and mark where the minute hand stops after a quarter turn.")},
      review:{cards:[
        flash(1,"Chiều dương là chiều nào?|Which direction is positive?","Ngược chiều kim đồng hồ.|Counterclockwise."),
        flash(2,"Một vòng bằng bao nhiêu radian?|How many radians in one turn?","2π"),
        flash(3,"Khi nào hai góc cùng tia đầu có cùng tia cuối?|When do angles with the same start share an end ray?","Hiệu bằng 2kπ rad với k nguyên.|They differ by 2kπ radians for integer k."),
        flash(4,"Tọa độ điểm cuối là gì?|What are the terminal coordinates?","(cos α; sin α)"),
        flash(5,"Khi nào cot α xác định?|When is cot α defined?","sin α≠0"),
      ]}}
  });
})(typeof window !== "undefined" ? window : globalThis);
