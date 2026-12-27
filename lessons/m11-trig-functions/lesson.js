(function(root){
  'use strict';
  var KL=root.KL, S=KL.svg, prefix='m11b03-';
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
  var art=KL.widgets['m11-trig-functions/lab'].model.art;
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
    id:'m11-trig-functions',version:1,minutes:35,
    summary:bi('Sau mỗi vòng, đường biểu diễn độ cao có lặp lại không?|Does the height graph repeat after each turn?'),
    terms:["chu kì|period","hàm chẵn|even function","hàm lẻ|odd function","tập giá trị|range"].map(bi),
    videos:[{kind:'video',lang:'vi',source:'VietJack THPT Official',verified:'2026-12-27',title:bi('Toán 11 Bài 3: Hàm số lượng giác|Trigonometric functions (Vietnamese)'),url:'https://www.youtube.com/watch?v=yR_8-16tkmw'},
      {kind:'video',lang:'en',source:'The Organic Chemistry Tutor',verified:'2026-12-27',title:bi('Vẽ đồ thị các hàm số lượng giác|How To Graph Trigonometric Functions'),url:'https://www.youtube.com/watch?v=bm8oYKKlCXI'}],
    steps:{
      hook:{scenario:bi("Giả sử một cabin vòng quay ở Đà Nẵng chuyển động tròn đều. Con ghi độ cao của cabin theo thời gian.|Suppose a Ferris wheel cabin in Da Nang moves at constant angular speed. Record its height over time."),figure:image([0,'M'],"Cabin bắt đầu bên phải tâm.|The cabin starts to the right of the centre."),
        prompt:bi('Sau mỗi vòng, đường biểu diễn độ cao có lặp lại không?|Does the height graph repeat after each turn?'),options:["Không bao giờ|Never","Có, từng vòng|Yes, each turn","Chỉ ở đỉnh|Only at the top"].map(bi).map(option),answer:1,
        reveal:bi("Mỗi vòng mất cùng thời gian và cabin đi qua đúng các vị trí cũ theo cùng thứ tự. Đồ thị độ cao lặp lại.|Each turn takes the same time and visits the same points in order. The height graph repeats.")},
      explore:{widget:'m11-trig-functions/lab',intro:bi('Con chọn trò rồi đoán. Mỗi câu chỉ tính lần đầu.|Choose a game and predict. Only the first try counts.'),
        tasks:[task(1,'Đọc tung độ','Read the height'),task(2,'Tìm chu kì','Find the period')]},
      why:{blocks:[
        chain("Trải vòng tròn lên trục số","Unrolling the circle",[
          step([45,'M','project'],"Tọa độ của chấm trên vành.|Coordinates of the rim point.","Góc x tính bằng radian. Mỗi x cho một điểm M(cos x; sin x) trên đường tròn đơn vị.|Measure x in radians. Each x determines one point M(cos x; sin x) on the unit circle."),
          step(['sin',1,'y = sin x',1],"Đồ thị sin qua gốc.|The sine graph passes through the origin.","Đặt x nằm ngang, tung độ M thẳng đứng. Hai vạch dọc liên tiếp cách nhau π/2.|Plot x horizontally and the height of M vertically. Grid positions along x are spaced π/2 apart."),
          step(['cos',1,'y = cos x',0],"Đồ thị cos có đỉnh trên trục tung.|Cosine peaks on the vertical axis.","Hoành độ M cho cos x. Cả hai có miền xác định ℝ, tập giá trị [−1; 1].|Plotting the horizontal coordinate gives cosine. Both functions have domain ℝ and range from −1 to 1."),
          step(['sin',1,'T = 2π',-3],"Hai đỉnh liên tiếp cách nhau bốn vạch.|Consecutive peaks are four intervals apart.","Chu kì là số T dương nhỏ nhất để dịch ±T giữ nguyên miền xác định và giá trị hàm.|The period is the least positive T for which shifting by ±T preserves the domain and all function values."),
          step(['cos',1,'T = 2π',4],"Đỉnh lặp lại sau một vòng.|Peaks repeat after one turn.","Sin và cos có chu kì 2π. Với k > 0, thay x bằng kx chia chu kì cho k.|Sine and cosine have period 2π. For k > 0 replacing x by kx divides the period by k."),
        ]),
        myth("Hai điểm cùng độ cao chưa đủ chứng minh chu kì. Đồ thị phải trùng khít ở mọi vị trí sau khi dịch.","Two equal heights do not prove periodicity. The whole graph must match after shifting."),
        check(ask("c1","predict","Cho f(x) = sin(7x). Để đối số tăng đúng một vòng, con tăng x thêm bao nhiêu?|For f(x) = sin(7x), how much must x increase for the argument to gain exactly one turn?",[
          ["14π","Nhân x với 7 làm đồ thị co hay giãn ngang?|Does multiplying x by 7 compress or stretch the graph?"],
          ["π/7","Khi ấy đối số tăng được mấy phần của một vòng?|What fraction of a turn would the argument gain?"],
          ["2π/7","Nhân độ tăng này với 7 được 2π.|Multiplying this increment by 7 gives 2π."]
        ],2,"Trên một khoảng dài 2π, đồ thị thực hiện bảy chu kì.|Across an interval of length 2π the graph completes seven cycles.",null)),
        chain("Đối xứng và khoảng ngắt","Symmetry and breaks",[
          step(['sin',1,'−π/2 → π/2',-1],"Sin tăng qua gốc.|Sine rises through the origin.","Sin lẻ, đối xứng qua O. Trong một chu kì, sin tăng từ −π/2 đến π/2, giảm tới 3π/2.|Sine is odd with origin symmetry. It increases from −π/2 to π/2 and decreases to 3π/2."),
          step(['cos',1,'−π → π',2],"Cos đối xứng qua trục đứng.|Cosine is symmetric about the vertical axis.","Cos chẵn, đối xứng qua Oy. Cos tăng từ −π đến 0, giảm từ 0 đến π rồi lặp lại.|Cosine is even with vertical axis symmetry. It increases from −π to 0, decreases to π and repeats."),
          step(['tan',1,'x ≠ π/2 + kπ'],"Các nhánh tăng, nét đứt chỉ chỗ ngắt.|Increasing branches with breaks at dashed red lines.","Tan x = sin x/cos x, loại x = π/2 + kπ với k ∈ ℤ. Tan tăng trên từng nhánh.|Tangent is sine over cosine. Exclude x = π/2 + kπ with k ∈ ℤ. Tangent increases on each branch."),
          step(['cot',1,'x ≠ kπ'],"Các nhánh giảm.|Decreasing branches.","Cot x = cos x/sin x, loại x = kπ với k ∈ ℤ. Cot giảm trên từng nhánh.|Cotangent is cosine over sine. Exclude x = kπ with k ∈ ℤ. Cotangent decreases on each branch."),
          step(['tan',1,'T = π',0],"Các nhánh lặp sau hai khoảng lưới.|Branches repeat every two grid steps.","Tan và cot đều lẻ, nhận mọi giá trị thực, chu kì π vì tử và mẫu cùng đổi dấu.|Tangent and cotangent are odd with range ℝ and period π since both numerator and denominator reverse sign."),
        ]),
        myth("Đọc từ trái sang phải trên từng khoảng xác định. Không nối hai nhánh qua nơi mẫu số bằng 0.","Read left to right on each domain interval. Never connect branches across a zero denominator."),
        check(ask("c2","compute","Hàm y = 9 − 4cos x có giá trị nhỏ nhất bằng bao nhiêu?|What is the minimum value of y = 9 − 4cos x?",[
          ["5 đơn vị|5 units","Trừ nhiều nhất khi cos x bằng 1.|The largest subtraction occurs at cosine 1."],
          ["13 đơn vị|13 units","Thay cos x bằng −1 cho cực nào?|Which extreme comes from cosine −1?"],
          ["9 đơn vị|9 units","Đường giữa có phải mức thấp nhất không?|Is the midline the lowest level?"]
        ],0,"Hàm đạt mức thấp nhất ở x = 2kπ với k nguyên.|The minimum occurs at x = 2kπ for integer k.",null)),
      ]},
      summary:{figure:map([[art('sin',1,'2π'),'−1 ≤ y ≤ 1','−1 ≤ y ≤ 1'],[art('cos',1,'2π'),'−1 ≤ y ≤ 1','−1 ≤ y ≤ 1'],[art('tan',1,'π'),'y ∈ ℝ','y ∈ ℝ']],"Hai sóng và các nhánh tăng.","Two waves and increasing branches."),keyPoints:[
          step(['sin',2,'T = π'],"Sóng sin co ngang.|Horizontally compressed sine wave.","Dịch đúng chu kì thì toàn đồ thị trùng lại.|Shifting by a period reproduces the whole graph."),
          step(['cos',2,'f(−x) = f(x)'],"Đối xứng qua Oy.|Symmetry about the vertical axis.","Hàm chẵn giữ giá trị khi đổi dấu đầu vào.|Even functions preserve values when the input changes sign."),
          step(['cot',1,'T = π',1],"Đồ thị có khoảng ngắt.|The graph has breaks.","Luôn kiểm tra mẫu trước khi tính.|Always check the denominator first."),
      ],links:[{lesson:"m11-angles",note:bi("Một vòng đưa cả hai tọa độ về giá trị ban đầu.|A full turn restores both coordinates.")}]},
      practice:{questions:[
        ask("p1","find-error","Bạn thấy sin 0 = sin π nên nhận π là chu kì của sin. Sai ở đâu?|A friend sees sin 0 = sin π and calls π the period of sine. What is wrong?",[
          ["Đọc sai giá trị tại 0|Misreading the value at 0","Điểm đầu trên vòng tròn cao bao nhiêu?|How high is the starting point?"],
          ["Chỉ thử một cặp điểm|Testing just one pair","Dịch cả đồ thị mới kiểm được mọi điểm.|A shift of the whole graph tests all points."],
          ["Đọc sai giá trị tại π|Misreading the value at π","Góc nửa vòng cho tung độ nào?|What height follows a half turn?"]
        ],1,"Tại π/2 giá trị là 1, còn tại 3π/2 lại là −1.|At π/2 the value is 1 but at 3π/2 it is −1.",null),
        ask("p2","what-if","Nếu thay x bằng −x trong f(x) = 11 + cos x, đồ thị thay đổi thế nào?|Replace x by −x in f(x) = 11 + cos x. What happens to the graph?",[
          ["Dịch lên trên|It moves up","Thử tại x bằng 0.|Try input zero."],
          ["Lật qua trục Ox|It flips about the x-axis","Hằng số có bị đổi dấu không?|Does the constant change sign?"],
          ["Trùng đồ thị cũ|It stays unchanged","Cos giữ nguyên khi đổi dấu x.|Cosine is unchanged by negating x."]
        ],2,"Cộng hằng số vào hàm chẵn vẫn cho hàm chẵn.|Adding a constant preserves even symmetry.",null),
        ask("p3","connect","Hình cho đồ thị một trong ba hàm. Con nhận ra hàm nào từ chiều biến thiên và chỗ ngắt?|Which function fits the direction and breaks of the plotted graph?",[
          ["y = cot x|y = cot x","Mỗi nhánh giảm và hàm không xác định tại 0.|Each branch decreases and the function is undefined at 0."],
          ["y = tan x|y = tan x","Nhánh qua gốc phải tăng hay giảm?|Would the branch through the origin rise or fall?"],
          ["y = cos x|y = cos x","Hàm này có bị ngắt không?|Does this function have breaks?"]
        ],0,"Tại π/2, đồ thị cắt trục hoành vì cos bằng 0 và sin bằng 1.|At π/2 the graph crosses the horizontal axis because cosine is 0 and sine is 1.",image(['cot',1,'?'],"Nét đứt đỏ ở các bội của π.|Red dashed lines at multiples of π.")),
        numeric(bi("Hàm f(x) = 27 + 13sin x có giá trị lớn nhất hơn giá trị nhỏ nhất bao nhiêu?|How much does the maximum of f(x) = 27 + 13sin x exceed its minimum?"),26,null,40,bi("Con đang ghi đỉnh hay hiệu giữa hai mức?|Did you give the peak or the difference?"),bi("Thử cả hai đầu của tập giá trị sin.|Try both endpoints of the sine range."),bi("Mức cao nhất là 40, thấp nhất là 14, chênh 26.|The maximum is 40 and minimum 14, a difference of 26.")),
        order(bi("Con xếp cách tìm tập xác định của tan(3x).|Order the steps to find the domain of tan(3x)."),["Yêu cầu cos(3x) ≠ 0.|Require cos(3x) ≠ 0.","Suy ra 3x ≠ π/2 + kπ, k ∈ ℤ.|Hence 3x ≠ π/2 + kπ, k ∈ ℤ.","Loại x = π/6 + kπ/3 với mọi k nguyên.|Exclude x = π/6 + kπ/3 for all integers k."].map(bi),bi("Con phải xét mẫu nào trước?|Which denominator comes first?"),bi("Thế x = π/6 cho đối số π/2 nên điểm ấy thực sự bị loại.|At x = π/6 the argument is π/2, confirming the exclusion.")),
        ask("p6","connect","Trên hình y = sin x, khi x tăng từ π/2 đến π, giá trị hàm thay đổi thế nào?|On the graph of y = sin x, how does the value change from π/2 to π?",[
          ["Tăng từ 0 lên 1|Rises from 0 to 1","Con bắt đầu từ vạch nào?|Which tick is the start?"],
          ["Giảm từ 1 về 0|Falls from 1 to 0","Đi từ đỉnh xuống trục hoành.|The curve descends from its peak to the axis."],
          ["Giảm từ 0 tới −1|Falls from 0 to −1","Tại đầu khoảng, đồ thị cao bao nhiêu?|How high is the graph initially?"]
        ],1,"Ở góc phần tư thứ hai, tung độ điểm trên đường tròn giảm khi góc tăng.|In quadrant two the circle height falls as the angle increases.",image(['sin',1,'π/2 → π',1],"Chấm ở đầu khoảng.|Dot at the start of the interval.")),
      ]},
      apply:{intro:bi("Giả sử vòng quay chạy đều, tâm đứng yên và thời gian tính bằng giây.|Assume uniform rotation with a fixed centre and time in seconds."),questions:[
        ask("a1","real-world","Cabin xuất phát từ điểm thấp nhất. Sau một phần tư vòng, cabin ở đâu?|A cabin starts at the lowest point. Where is it after a quarter turn?",[
          ["Cao nhất|At the top","Cần bao nhiêu phần vòng để tới điểm đối diện?|How much rotation reaches the opposite point?"],
          ["Thấp nhất|At the bottom","Cabin đã về chỗ cũ chưa?|Has it returned yet?"],
          ["Ngang tâm|At centre height","Bán kính đứng quay một góc vuông thành nằm ngang.|A vertical radius turns horizontal after a right angle."]
        ],2,"Quay theo chiều ngược lại cũng cho cùng độ cao này.|Reversing direction gives the same height here.",null),
        ask("a2","real-world","Độ cao tính bằng mét là h(t) = 16 + 12sin(πt/21). Sau bao lâu cabin hoàn thành một vòng?|Height in metres is h(t) = 16 + 12sin(πt/21). How long does one turn take?",[
          ["42 giây|42 seconds","Đối số tăng 2π khi t tăng 42.|The argument gains 2π when t gains 42."],
          ["21 giây|21 seconds","Đối số đã tăng một vòng hay nửa vòng?|Did the angle gain a full turn or half?"],
          ["12 giây|12 seconds","Số đứng trước sin đo chiều dài hay thời gian?|Does the factor before sine measure length or time?"]
        ],0,"Sau 21 giây, cabin cũng ngang tâm nhưng đi xuống thay vì đi lên.|After 21 seconds the cabin is at centre height again but descending instead of rising.",null),
        open(bi("Một cabin có độ cao h(t) = 14 − 10cos(πt/30) mét. Con tìm mức thấp nhất và thời điểm đầu tiên cabin lên cao nhất kể từ t = 0.|A cabin has height h(t) = 14 − 10cos(πt/30) metres. Find its minimum and the first peak time starting at t = 0."),["Tìm giá trị nhỏ nhất.|Find the minimum.","Tìm lúc cos lần đầu bằng −1.|Find when cosine first equals −1."].map(bi),bi("Khi cos bằng 1, cabin thấp nhất ở 4 m. Khi cos bằng −1, cabin cao 24 m. Đối số lần đầu đạt π lúc t = 30 giây.|At cosine 1 the minimum is 4 m. At cosine −1 the peak is 24 m. The argument first reaches π at t = 30 seconds."),bi("Khoảng thời gian từ đáy tới đỉnh bằng nửa chu kì 60 giây.|Bottom to top takes half of the 60-second period."))],mission:bi("Con vẽ một đường sóng rồi đánh dấu hai đỉnh liên tiếp.|Sketch a wave and mark consecutive peaks.")},
      review:{cards:[
        flash(1,"Chu kì sin và cos là gì?|What is the period of sine and cosine?","2π"),
        flash(2,"Tập giá trị của cos?|What is the cosine range?","[−1; 1]"),
        flash(3,"Tan bị loại ở đâu?|Where is tangent undefined?","π/2 + kπ, k ∈ ℤ"),
        flash(4,"Cot bị loại ở đâu?|Where is cotangent undefined?","kπ, k ∈ ℤ"),
        flash(5,"Hàm lẻ đối xứng qua đâu?|What symmetry does an odd function have?","Qua gốc tọa độ.|Origin symmetry."),
      ]}}
  });
})(typeof window !== "undefined" ? window : globalThis);
