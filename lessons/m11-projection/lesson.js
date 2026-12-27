(function(root){
  'use strict';
  var KL=root.KL, S=KL.svg, prefix='m11b14-';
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
  var art=KL.widgets['m11-projection/lab'].model.art;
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
    id:'m11-projection',version:1,minutes:35,
    summary:bi('Bóng của trung điểm có chia đôi bóng của que không?|Does the shadow of the midpoint bisect the shadow of the stick?'),
    terms:["Phương chiếu|Projection direction","Mặt phẳng chiếu|Projection plane","Hình chiếu|Image under projection","Hình biểu diễn|Representation"].map(bi),
    videos:[{kind:'video',lang:'vi',source:'VietJack THPT Official',verified:'2026-12-28',title:bi('Toán 11 Bài 14: Phép chiếu song song|Parallel projection (Vietnamese)'),url:'https://www.youtube.com/watch?v=jmEcb_9J_mo'},
      {kind:'video',lang:'en',source:'Junod Sketch',verified:'2026-12-28',title:bi('Vẽ bóng hình lập phương bằng phép chiếu song song|How to Draw Floating Cube Shadows (Parallel Shadow Projection)'),url:'https://www.youtube.com/watch?v=FQM2CWG2XOY'}],
    steps:{
      hook:{scenario:bi("Giả sử ánh sáng gồm các tia song song. Que AB có trung điểm M, bóng hai đầu là hai điểm phân biệt.|Suppose light rays are parallel. Stick AB has midpoint M and its ends cast distinct shadows."),figure:image([0.5,2],"Bóng hai đầu que trên đường ngang|Shadows of the endpoints on a horizontal line"),
        prompt:bi('Bóng của trung điểm có chia đôi bóng của que không?|Does the shadow of the midpoint bisect the shadow of the stick?'),options:["Chỉ khi que nằm ngang|Only for a level stick","Có, dù que nghiêng|Yes, even for a tilted stick","Không, bóng luôn lệch|No, it is always off centre"].map(bi).map(option),answer:1,
        reveal:bi("Hai nửa bằng nhau trên cùng một đường có hai bóng bằng nhau. Độ dài mỗi nửa có thể thay đổi.|Equal halves along the same line cast equal shadows. The length of each half can change.")},
      explore:{widget:'m11-projection/lab',intro:bi('Con chọn trò rồi đoán. Mỗi câu chỉ tính lần đầu.|Choose a game and predict. Only the first try counts.'),
        tasks:[task(1,'Tìm tỉ số','Find the ratio'),task(2,'Đo bóng','Measure the shadow')]},
      why:{blocks:[
        chain("Theo một phương cố định","Follow a fixed direction",[
          step([0,0],"Que và mặt chiếu nhìn nghiêng|Stick and projection plane seen from the side","Nhìn ngang, mặt phẳng chiếu hiện thành đường ngang. Chọn phương chiếu cắt mặt phẳng này.|In side view the projection plane appears as a horizontal line. Choose a direction transverse to this plane."),
          step([0,1],"Đường chiếu qua A gặp mặt tại A′|Projector through A meets the plane at A′","Qua A kẻ đường theo phương đã chọn. Giao điểm duy nhất với mặt phẳng chiếu là ảnh A′.|Draw a line through A in the chosen direction. Its unique intersection with the projection plane is the image A′."),
          step([0,2],"Hai đường chiếu song song|Two parallel projectors","Làm tương tự với B. Nếu A′ khác B′ thì ảnh đoạn AB là đoạn A′B′.|Repeat for B. If A′ differs from B′ then segment AB projects to segment A′B′."),
          step([0.5,3],"M và ảnh M′|M and its image M′","Các đường chiếu song song cắt hai đường AB và A′B′ nên theo Thalès, AM/MB = A′M′/M′B′.|Parallel projectors cut lines AB and A′B′, so the intercept theorem gives AM/MB = A′M′/M′B′."),
        ]),
        myth("Nếu AB cùng phương chiếu thì hai đầu có chung ảnh. Cả đoạn thu thành một điểm.","If AB follows the projection direction, both ends have the same image. The segment collapses to a point."),
        check(ask("c1","predict","Vì sao không chọn phương chiếu song song với mặt phẳng chiếu?|Why avoid a projection direction parallel to the projection plane?",[
          ["Ảnh sẽ luôn dài gấp đôi|Images always double in length","Trước khi đo, con cần tìm được ảnh.|Locate an image before measuring."],
          ["Mọi điểm sẽ về cùng chỗ|All points merge into one","Xét đường qua một điểm ngoài mặt.|Consider a line through an external point."],
          ["Tia từ điểm ngoài không gặp mặt|A ray from outside misses the plane","Đường qua điểm đó cùng phương với mặt nên không có giao điểm.|The line through that point runs parallel to the plane and misses it."]
        ],2,"Để mọi điểm có đúng một ảnh, đường chiếu qua từng điểm phải cắt mặt phẳng tại đúng một điểm.|Every projector must meet the plane exactly once for each point to have one image.",null)),
        chain("Giữ tỉ số, có thể đổi độ dài","Keep ratios while lengths change",[
          step([1/3,3],"M chia que theo tỉ số một trên hai|M divides the stick in ratio one to two","Nếu AM bằng nửa MB thì A′M′ cũng bằng nửa M′B′. Thứ tự ba điểm vẫn giữ nguyên.|If AM is half MB then A′M′ is half M′B′. The three points keep their order."),
          step([1/3,3,'AMB',-0.2],"Đảo hướng nghiêng của tia chiếu|Projectors tilt the other way","Đổi phương chiếu làm độ dài bóng thay đổi, nhưng phần đầu vẫn chiếm một phần ba.|Changing projection direction changes shadow length, but the first part still takes one third."),
          step([0.5,3,'AMB',0],"Tia chiếu thẳng đứng|Vertical projectors","Hình biểu diễn giữ trung điểm nếu hai đầu có ảnh khác nhau. Không suy độ dài thật từ hình.|A representation preserves midpoints when endpoints have distinct images. Do not infer actual lengths from the drawing."),
          step([0.5,3,'AMB',0.4],"Tia chiếu xiên|Oblique projectors","Hai đường song song không cùng phương chiếu có ảnh song song hoặc trùng nhau. Góc vuông có thể đổi.|Parallel lines not along the projection direction project to parallel or coincident lines. Right angles may change."),
        ]),
        myth("Hình vuông có thể được biểu diễn bằng hình bình hành không có góc vuông.","A square may be represented by a parallelogram with no right angles."),
        check(ask("c2","compute","P nằm giữa X, Y và XP : PY = 3 : 8. Nếu X′Y′ = 242 thì X′P′ bằng bao nhiêu?|P lies between X and Y with XP : PY = 3 : 8. If X′Y′ = 242, find X′P′.",[
          ["66","Phần đầu chiếm ba trong mười một phần.|The first part takes three of eleven shares."],
          ["176","Con đang tính phần gần Y′.|That gives the part near Y′."],
          ["121","P có là trung điểm không?|Is P the midpoint?"]
        ],0,"Chia 242 cho 3 + 8 được 22 mỗi phần. Lấy ba phần cho X′P′.|Divide 242 by 3 + 8 to get 22 per share. Take three shares for X′P′.",image([3/11,2,'XPY'],"Tìm ảnh P trên bóng XY|Locate the image of P on the shadow of XY"))),
      ]},
      summary:{figure:map([[art(0,1),'A → A′','A → A′'],[art(0.5,3),'M → M′','M → M′']],"Chiếu đầu mút và trung điểm","Project an endpoint and the midpoint"),keyPoints:[
          step([0,2],"Cùng một phương chiếu|One direction","Kẻ các đường chiếu song song qua từng điểm.|Draw parallel projectors through the points."),
          step([0.4,3],"Giữ thứ tự và tỉ số|Preserve order and ratio","Trên đường không bị thu thành điểm, tỉ số đoạn được giữ.|Segment ratios survive on a line not collapsed to a point."),
          step([0.5,3,'AMB',0.45],"Bóng ngắn hơn que|Shadow shorter than stick","Không mặc định hình chiếu giữ góc hay độ dài.|Do not assume angles or lengths survive projection."),
      ],links:[{lesson:"m11-parallel-planes",note:bi("Nhớ cách ghép các đoạn tương ứng khi dùng Thalès.|Recall how to match corresponding segments in the intercept theorem.")}]},
      practice:{questions:[
        ask("p1","find-error","Bạn đo một cạnh trên hình biểu diễn rồi khẳng định cạnh thật dài đúng bằng số đo đó. Bạn đã ngầm giả sử điều gì?|Someone measures an edge in a projection and claims that exact length for the original. What assumption did they make?",[
          ["Thứ tự bị đảo ngược|Order is reversed","Đổi thứ tự có cho số đo thật không?|Would reversing order give an actual length?"],
          ["Độ dài luôn được bảo toàn|Lengths always stay unchanged","Phương chiếu có thể làm bóng ngắn đi.|Projection can shorten the shadow."],
          ["Mọi góc đều biến mất|All angles disappear","Bạn ấy đã dùng thước đo gì?|What did the student measure?"]
        ],1,"Chẳng hạn nhìn dọc theo một cạnh, ta chỉ còn thấy một điểm dù cạnh có độ dài dương.|For example, looking along an edge leaves just a point despite its positive length.",null),
        ask("p2","what-if","Xoay que đến khi đường chứa que trùng với đường chiếu qua một đầu. Ảnh của que là gì?|Rotate the stick until its line coincides with the projector through one endpoint. What is the image?",[
          ["Đoạn dài như que|A full-length segment","Hai đầu có đường chiếu khác nhau không?|Do the ends have different projectors?"],
          ["Đường thẳng vô hạn|An infinite line extending both ways","Một đường chiếu gặp mặt tại mấy điểm?|How many times does a projector meet the plane?"],
          ["Một điểm duy nhất|Just one projected point","Mọi vị trí trên que có chung đường chiếu.|All points on the stick share one projector."]
        ],2,"Chỉ có một giao điểm với mặt phẳng chiếu nên không còn đoạn để so tỉ số.|There is just one intersection with the projection plane, leaving no segment for a ratio comparison.",null),
        ask("p3","connect","M là trung điểm AB, A′ khác B′. Vì sao có thể đánh dấu M′ bằng cách chia đôi A′B′?|M is the midpoint of AB and A′ differs from B′. Why can we locate M′ by bisecting A′B′?",[
          ["Hai nửa giữ tỉ số một đối một|The halves keep their one-to-one ratio","Tỉ số trên cùng một đường được giữ khi ảnh không co thành điểm.|The ratio along a line survives when the image is not a point."],
          ["Mọi đoạn đều giữ nguyên độ dài|All lengths stay fixed","Thử thay đổi độ nghiêng của tia.|Try changing projector inclination."],
          ["Các đường chiếu phải vuông góc đáy|Projectors must meet the base at right angles","Hãy xét ngay các tia xiên trong hình.|Look at the sloping projectors shown."]
        ],0,"M′ ở giữa A′ và B′, lại cách đều hai đầu nên là trung điểm theo định nghĩa.|M′ lies between A′ and B′ at equal distances, which defines a midpoint.",image([0.5,2,'AMB',0.15],"Chưa kẻ đường chiếu qua M|Projector through M not yet drawn")),
        numeric(bi("K nằm giữa U, V và UK : KV = 3 : 4. Hình chiếu U′V′ dài 161 mm. Tính K′V′ theo mm.|K lies between U and V with UK : KV = 3 : 4. The image U′V′ is 161 mm long. Find K′V′ in mm."),92,null,69,bi("Con vừa lấy phần gần U′.|That takes the part near U′."),bi("Kiểm tra tổng số phần và phần gần V′.|Check total shares and those near V′."),bi("Mỗi phần dài 161 ÷ 7 = 23 mm. K′V′ có bốn phần nên dài 92 mm.|Each share is 161 ÷ 7 = 23 mm. K′V′ takes four shares and measures 92 mm.")),
        order(bi("Dựng ảnh một tam giác có ba đỉnh chiếu thành ba điểm không thẳng hàng. Xếp các bước.|Project a triangle whose vertices have noncollinear images. Order the steps."),["Qua từng đỉnh kẻ đường theo phương chiếu|Draw a projector through each vertex","Đánh dấu giao của các đường vừa kẻ với mặt chiếu|Mark where those projectors meet the plane","Nối ba giao điểm vừa đánh dấu|Join the three marked points"].map(bi),bi("Cần có đường nào để tìm từng ảnh?|What line gives each image?"),bi("Ảnh mỗi cạnh được xác định từ ảnh hai đầu, nên nối các ảnh đỉnh cho đúng tam giác.|Endpoint images determine each projected edge, so joining the vertex images gives the triangle.")),
        ask("p6","compute","Khi vẽ hình bình hành không bị co thành đoạn, điểm gặp hai đường chéo phải đặt ở đâu trên mỗi đường chéo của hình biểu diễn?|When drawing a parallelogram that does not collapse to a segment, where should the diagonals meet on each drawn diagonal?",[
          ["Tại một đầu mút|At an end","Điểm gặp có nằm giữa hai đầu không?|Is the meeting point between the ends?"],
          ["Tại chính giữa|At its midpoint","Mỗi đường chéo thật bị chia đôi.|Each original diagonal is bisected."],
          ["Ở vị trí tùy ý|Anywhere along it","Xét tỉ số hai phần.|Consider the ratio of the two parts."]
        ],1,"Vẽ xong một đường chéo, lấy trung điểm làm tâm rồi đặt hai đầu đường chéo kia đối xứng qua tâm.|Draw one diagonal, mark its midpoint as centre and place the other endpoints symmetrically about that centre.",null),
      ]},
      apply:{intro:bi("Giả sử các tia nắng song song chiếu một thanh thẳng xuống sân. Bóng hai đầu phân biệt.|Suppose parallel sunlight projects a straight rod onto a courtyard. Its endpoints have distinct shadows."),questions:[
        ask("a1","real-world","Vì sao không áp dụng ngay quy tắc chia đôi bóng khi thay nắng bằng một bóng đèn nhỏ ở gần?|Why might the midpoint rule fail when sunlight is replaced by a nearby point lamp?",[
          ["Sân không còn là mặt phẳng|The courtyard stops being flat","Thay đèn có thay mặt sân không?|Does changing the lamp alter the ground?"],
          ["Thanh mất trung điểm|No rod midpoint","Vị trí giữa thanh có phụ thuộc ánh sáng không?|Does the midpoint depend on lighting?"],
          ["Các tia có thể phân kì|The rays can diverge","Tia từ một nguồn điểm tỏa theo nhiều hướng.|A point source sends rays in multiple directions."]
        ],2,"Thalès dựa vào các đường chiếu song song. Với nguồn gần, đầu gần đèn có thể bị phóng đại nhiều hơn.|The intercept theorem relies on parallel rays. With a nearby source, the end nearer the lamp may be magnified more.",null),
        ask("a2","real-world","Vạch M chia thanh AB theo AM : MB = 1 : 3. Bóng cả thanh dài 132 cm. Bóng vạch cách A′ bao nhiêu?|Mark M divides rod AB with AM : MB = 1 : 3. The whole shadow is 132 cm long. How far is the shadow of M from A′?",[
          ["33 cm","Đoạn đầu chiếm một phần tư.|The first section takes one quarter."],
          ["44 cm","Ba phần là toàn bộ hay chỉ phần sau?|Do three shares cover the whole or just the last part?"],
          ["99 cm","Kiểm tra đầu mốc đo.|Check which endpoint starts the measurement."]
        ],0,"Tổng số phần là 1 + 3 = 4. Lấy 132 ÷ 4 để tìm khoảng cách từ A′.|Total shares equal 1 + 3 = 4. Use 132 ÷ 4 for the distance from A′.",image([0.25,2],"Vạch M gần A|Mark M near A")),
        open(bi("Muốn đánh dấu điểm chia bóng từ A′ theo tỉ số 2 : 3 mà không đo bóng, con đánh dấu trên thanh thế nào?|To divide the shadow from A′ in the ratio 2 : 3 without measuring it, where would you mark the rod?"),["Nêu phần chiều dài tính từ A.|State the fraction measured from A.","Giải thích bằng tính chất phép chiếu.|Explain using a projection property."].map(bi),bi("Chia thanh thành năm phần bằng nhau và đánh dấu sau hai phần từ A. Các tia song song giữ tỉ số nên hai phần bóng có tỉ số 2 : 3.|Split the rod into five equal parts and mark two from A. Parallel rays preserve the ratio, so the shadow parts have ratio 2 : 3."),bi("Nếu đánh dấu từ đầu B thì cần đi ba phần để đến cùng vị trí.|Starting from B takes three shares to reach the same mark."))],mission:bi("Vẽ một hình bình hành nghiêng biểu diễn hình vuông và kiểm tra hai đường chéo.|Draw a slanted parallelogram to represent a square and check the diagonals.")},
      review:{cards:[
        flash(1,"Cách tìm ảnh một điểm?|How do you project a point?","Lấy giao đường chiếu qua điểm đó với mặt chiếu.|Intersect its projector with the projection plane."),
        flash(2,"Khi nào đoạn thu thành điểm?|When does a segment collapse to a point?","Khi nó cùng phương chiếu.|When it follows the projection direction."),
        flash(3,"Ảnh trung điểm khi hai đầu có ảnh khác nhau?|Image of a midpoint when endpoint images differ?","Trung điểm đoạn ảnh.|Midpoint of the projected segment."),
        flash(4,"Hai đường song song có ảnh là hai đường thì sao?|If parallel lines project to lines, how are the images related?","Song song hoặc trùng nhau.|Parallel or coincident."),
        flash(5,"Góc vuông luôn giữ nguyên không?|Are right angles always preserved?","Không, phép chiếu có thể làm đổi góc.|No, projection can change angles."),
      ]}}
  });
})(typeof window !== "undefined" ? window : globalThis);
