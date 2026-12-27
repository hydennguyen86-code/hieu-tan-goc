(function(root){
  'use strict';
  var KL=root.KL, S=KL.svg, prefix='m11b10-';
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
  var art=KL.widgets['m11-incidence/lab'].model.art;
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
    id:'m11-incidence',version:1,minutes:35,
    summary:bi('Ba đỉnh của một mặt có xác định duy nhất mặt phẳng không?|Do three vertices of one face determine a unique plane?'),
    terms:["Mặt phẳng|Plane","Giao tuyến|Line of intersection","Đồng phẳng|Coplanar","Tứ diện|Tetrahedron"].map(bi),
    videos:[{kind:'video',lang:'vi',source:'VietJack THPT Official',verified:'2026-12-28',title:bi('Toán 11 Bài 10: Đường thẳng và mặt phẳng trong không gian|Lines and planes in space (Vietnamese)'),url:'https://www.youtube.com/watch?v=5MDMV-eDijE'},
      {kind:'video',lang:'en',source:'mathantics',verified:'2026-12-28',title:bi('Điểm, đường thẳng và mặt phẳng|Math Antics - Points, Lines, & Planes'),url:'https://www.youtube.com/watch?v=k5etrWdIY6o'}],
    steps:{
      hook:{scenario:bi("Giả sử con làm khung tứ diện SABC bằng sáu que thẳng.|Suppose you build a tetrahedron SABC with six straight sticks."),figure:image(['SABC',['ABC'],[],'ABC'],"Ba đỉnh đáy được đánh dấu|Three base vertices marked"),
        prompt:bi('Ba đỉnh của một mặt có xác định duy nhất mặt phẳng không?|Do three vertices of one face determine a unique plane?'),options:["Không, cần bốn đỉnh|No, four are needed","Có, ba đỉnh đủ|Yes, three suffice","Chỉ khi mặt đều|Only for an equilateral face"].map(bi).map(option),answer:1,
        reveal:bi("Ba đỉnh của tam giác không thẳng hàng. Chúng cố định mặt phẳng dù các cạnh dài khác nhau.|A triangle has three noncollinear vertices. They fix a plane even if its sides differ in length.")},
      explore:{widget:'m11-incidence/lab',intro:bi('Con chọn trò rồi đoán. Mỗi câu chỉ tính lần đầu.|Choose a game and predict. Only the first try counts.'),
        tasks:[task(1,'Tìm cạnh chung','Find the shared edge'),task(2,'Tìm điểm gặp','Find the intersection')]},
      why:{blocks:[
        chain("Từ một cạnh đến cả mặt","From an edge to a plane",[
          step(['SABC',[],['AB']],"Cạnh đáy AB|Base edge AB","Hai điểm phân biệt A và B xác định đường thẳng AB. Quanh đường đó, một tấm bìa còn xoay được.|Distinct points A and B determine line AB. A sheet can still rotate about that line."),
          step(['SABC',['ABC'],['AB'],'C'],"Điểm C ngoài đường AB|Point C off line AB","Buộc tấm bìa đi qua C ngoài AB. Ba điểm không thẳng hàng xác định duy nhất mặt phẳng (ABC).|Require the sheet to pass through C off AB. Three noncollinear points determine a unique plane (ABC)."),
          step(['SABC',['ABC'],['AB','BC']],"Hai đường gặp tại B|Two lines meet at B","Hai đường cắt nhau cũng xác định một mặt phẳng. Lấy giao điểm và một điểm khác trên mỗi đường.|Intersecting lines also determine a plane. Take their intersection and one other point on each line."),
          step(['SABC',['ABC'],['AC'],'S'],"Đỉnh S nằm ngoài mặt đáy|Apex S outside the base plane","Đỉnh S ở ngoài (ABC). Nối S với ba đỉnh đáy tạo hình chóp tam giác, cũng gọi là tứ diện.|Apex S lies outside (ABC). Joining it to the base vertices makes a triangular pyramid, also called a tetrahedron."),
        ]),
        myth("Ba điểm thẳng hàng chỉ cố định một đường. Vẫn có vô số mặt phẳng qua đường ấy.","Three distinct collinear points fix only a line. Infinitely many planes contain it."),
        check(ask("c1","predict","Đã biết đường thẳng d. Dữ kiện nào xác định duy nhất một mặt phẳng chứa d?|Given line d, which information determines a unique plane containing d?",[
          ["Một điểm nằm trên d|A point lying on d","Điểm ấy có ngăn tấm bìa xoay không?|Does that point stop the sheet rotating?"],
          ["Hai điểm khác nhau trên d|Two distinct points on d","Thêm điểm cùng hàng có tạo tam giác không?|Do more collinear points make a triangle?"],
          ["Một điểm nằm ngoài d|A point outside d","Ghép với hai điểm khác nhau trên d sẽ tạo tam giác.|Combine it with two distinct points on d to form a triangle."]
        ],2,"Điều kiện ngoài đường giúp loại mọi tư thế xoay trừ một mặt phẳng duy nhất.|The off-line condition eliminates every rotation except one plane.",null)),
        chain("Lần theo hai điểm chung","Trace two common points",[
          step(['SABC',['SAB','SBC'],[],'S'],"Hai mặt cùng qua S|Two faces through S","Hai mặt phẳng phân biệt có điểm chung thì cắt nhau theo một đường thẳng. S là điểm chung đầu tiên.|Distinct planes sharing a point intersect along a line. S is our first common point."),
          step(['SABC',['SAB','SBC'],[],'SB'],"Thêm điểm chung B|A second common point B","B cũng thuộc cả hai mặt phẳng. Khi hai điểm thuộc mặt phẳng, cả đường qua chúng nằm trong đó.|B also lies in both planes. A plane containing two distinct points contains their entire line."),
          step(['SABC',['SAB','SBC'],['SB']],"Giao tuyến qua S và B|Intersection through S and B","Giao tuyến của (SAB) và (SBC) là đường SB, kéo dài vô hạn qua hai đầu cạnh.|Planes (SAB) and (SBC) meet along line SB, extending indefinitely beyond both endpoints."),
          step(['SABC',['ABC'],['SB'],'B'],"Đường SB xuyên mặt đáy tại B|Line SB meets the base at B","Đường SB gặp (ABC) tại B. Nếu có thêm điểm chung, cả SB nằm trong đáy, trái với S ngoài đáy.|Line SB meets (ABC) at B. Another intersection would put SB in the base, contradicting S being outside."),
        ]),
        myth("Hai nét cắt nhau trên giấy chưa chứng minh hai đường trong không gian có điểm chung.","Crossing strokes on paper do not prove two lines in space meet."),
        check(ask("c2","compute","Trong tứ diện PQRT, giao tuyến của (PQR) và (PRT) là đường nào?|In tetrahedron PQRT, which line is the intersection of (PQR) and (PRT)?",[
          ["Đường PR|Line PR","P và R cùng thuộc hai mặt phẳng.|P and R lie in both planes."],
          ["Đường QT|Line QT","Q có thuộc (PRT) không?|Does Q lie in (PRT)?"],
          ["Đường PT|Line PT","Kiểm tra T với mặt phẳng thứ nhất.|Check T against the first plane."]
        ],0,"Nếu giao tuyến đi qua Q hoặc T thì cả bốn đỉnh sẽ đồng phẳng, trái định nghĩa tứ diện.|If the intersection passed through Q or T, all four vertices would be coplanar, impossible for a tetrahedron.",image(['PQRT',['PQR','PRT']],"Hai mặt của tứ diện PQRT|Two faces of tetrahedron PQRT"))),
      ]},
      summary:{figure:map([[art('SABC',['ABC'],[],'ABC'),'(ABC)','(ABC)'],[art('SABC',['SAB','ABC'],['AB']),'AB','AB']],"Xác định mặt rồi tìm đường chung","Determine a plane then find a common line"),keyPoints:[
          step(['SABC',['SAC'],[],'SAC'],"Ba đỉnh không thẳng hàng|Three noncollinear vertices","Ba điểm không thẳng hàng xác định một mặt phẳng.|Three noncollinear points determine a plane."),
          step(['SABC',['SAC','SAB'],['SA']],"Đường chung SA|Shared line SA","Hai điểm chung phân biệt xác định giao tuyến.|Join two distinct common points to intersect distinct planes."),
          step(['SABC',['ABC'],['SC'],'C'],"SC gặp đáy tại C|SC meets the base at C","Đường qua điểm thuộc mặt và điểm ngoài mặt cắt mặt một lần.|A line through points on and off a plane meets it once."),
      ],links:[{lesson:"m10-line-equation",note:bi("Hai điểm phân biệt xác định một đường thẳng.|Two distinct points determine a line.")}]},
      practice:{questions:[
        ask("p1","find-error","Một bạn kí hiệu (EFG) dù E, F, G là ba điểm phân biệt trên cùng thanh thẳng. Thiếu điều kiện nào?|A student writes (EFG) for three distinct points E, F, G on one straight rod. Which condition is missing?",[
          ["Ba điểm cách đều nhau|All pairwise distances equal","Một tam giác lệch có nằm trong mặt phẳng không?|Can a scalene triangle lie in a plane?"],
          ["G nằm ngoài đường EF|Point G lies outside line EF","Thanh thẳng chỉ cho một trục xoay.|The straight rod gives only a rotation axis."],
          ["Một điểm là trung điểm|One point is the midpoint","Trung điểm có nằm ngoài thanh không?|Is a midpoint off the rod?"]
        ],1,"Chọn thêm H ngoài EF. Khi đó (EFH) là tên hợp lệ và mặt phẳng ấy vẫn chứa G.|Choose H off EF. Then (EFH) is valid and that plane still contains G.",null),
        ask("p2","what-if","Giữ A, B, C không thẳng hàng. Đưa S vào (ABC), khác ba đỉnh. Điều gì xảy ra?|Keep A, B, C noncollinear. Move S into (ABC), distinct from the vertices. What happens?",[
          ["Đáy mất mặt phẳng|The base loses its plane","Vị trí ba điểm đáy có đổi không?|Have the base points moved?"],
          ["Vẫn có tứ diện|A tetrahedron remains","Kiểm tra điều kiện của đỉnh so với đáy.|Check the apex condition."],
          ["Bốn điểm đồng phẳng|All four are coplanar","S đã nằm trong mặt phẳng qua ba điểm kia.|S now belongs to the plane of the other three."]
        ],2,"Chiều cao từ S xuống đáy bằng không nên hình không còn là khối chóp.|The height from S to the base vanishes, so there is no solid pyramid.",null),
        ask("p3","connect","Trong tứ diện KLMN, vì sao KL nằm trong (KLN)?|In tetrahedron KLMN, why does line KL lie in (KLN)?",[
          ["Cả K và L thuộc mặt ấy|Both K and L lie in it","Hai điểm phân biệt đủ giữ cả đường.|Two distinct points secure the entire line."],
          ["Chỉ cần K thuộc mặt ấy|K alone is sufficient","Thử xét đường KM cũng qua K.|Consider KM through K as well."],
          ["Vì M cũng nằm trong mặt ấy|Because M also lies in it","Bốn đỉnh có thể đồng phẳng không?|Can the four vertices be coplanar?"]
        ],0,"Kéo dài cạnh qua L tùy ý vẫn không ra khỏi mặt phẳng, dù đã ra ngoài tam giác.|Extend the edge beyond L and it stays in the plane even outside the triangle.",image(['KLMN',['KLN'],['KL']],"Cạnh KL trên mặt tô màu|KL on the shaded face")),
        numeric(bi("Một hình chóp có đáy là đa giác lồi 17 cạnh, không có ba đỉnh đáy thẳng hàng. Hình chóp có tất cả bao nhiêu cạnh?|A pyramid has a convex base with 17 sides and no three base vertices collinear. How many edges does the pyramid have in total?"),34,null,17,bi("Con đã tính các cạnh bên chưa?|Did you count the lateral edges?"),bi("Đếm riêng cạnh đáy và cạnh bên.|Count base and lateral edges separately."),bi("Nối đỉnh chóp với 17 đỉnh đáy được 17 cạnh bên. Thêm 17 cạnh đáy được 34 cạnh.|Joining the apex to 17 base vertices gives 17 lateral edges. Add 17 base edges to get 34 edges.")),
        order(bi("Tìm giao tuyến hai mặt phẳng phân biệt bằng cách dựng hai điểm chung. Xếp các bước.|Order the steps for intersecting two distinct planes by constructing two common points."),["Chọn điểm chung đầu tiên U|Choose a first common point U","Tìm điểm chung V khác U vừa chọn|Find a second common point V distinct from U","Kẻ đường qua hai điểm vừa tìm|Draw the line through those two points"].map(bi),bi("Khi nào có đủ điểm để kẻ đường?|When are there enough points to draw the line?"),bi("Hai mặt cùng chứa toàn bộ UV nên giao tuyến được xác định duy nhất.|Both planes contain all of UV, so the intersection line is unique.")),
        ask("p6","compute","Trong tứ diện DEFK, đường DK cắt (EFK) tại đâu?|In tetrahedron DEFK, where does DK meet (EFK)?",[
          ["Tại đỉnh D|Point D","Đỉnh đối diện có nằm trong mặt này không?|Is the opposite vertex in this plane?"],
          ["Tại đỉnh K|Point K","K là đầu cạnh nằm trên mặt đã cho.|K is the endpoint in the given plane."],
          ["Tại đỉnh F|Point F","F có thuộc DK không?|Does F lie on DK?"]
        ],1,"D ngoài (EFK) loại khả năng cả đường thuộc mặt. Điểm gặp do đó là duy nhất.|D outside (EFK) rules out containment of the line. The intersection is therefore unique.",image(['DEFK',['EFK'],['DK']],"DK và mặt EFK|DK and face EFK")),
      ]},
      apply:{intro:bi("Giả sử con dựng lều dạng tứ diện VXYZ với đáy XYZ trên nền phẳng.|Suppose you build a tetrahedral tent VXYZ with base XYZ on level ground."),questions:[
        ask("a1","real-world","Vì sao ba cọc đáy đặt thẳng hàng không thể tạo mặt đáy tam giác?|Why do three collinear base pegs fail to form a triangular base?",[
          ["Ba cọc phải cách đều nhau|The pegs must be equally spaced","Đáy có bắt buộc là tam giác đều không?|Must the base be equilateral?"],
          ["Cọc phải có độ cao khác nhau|Pegs must differ in height","Xét ba vị trí trên cùng nền phẳng.|Consider three positions on level ground."],
          ["Diện tích đáy bằng không|The triangular base has zero area","Khoảng cách từ cọc thứ ba đến đường qua hai cọc trước bằng không.|The third peg has zero distance from the line through the others."]
        ],2,"Dời một cọc ra khỏi đường qua hai cọc còn lại sẽ tạo chiều cao dương cho tam giác đáy.|Moving one peg off the line through the others gives the base triangle positive altitude.",null),
        ask("a2","real-world","Hai tấm vải tam giác VXY và VYZ chung đường may là đoạn nào?|Which segment forms the seam shared by fabric panels VXY and VYZ?",[
          ["Đoạn VY|Segment VY","Hai tấm đều có cạnh nối V với Y.|Both panels have an edge joining V to Y."],
          ["Đoạn XZ|Segment XZ","Hai đầu đoạn có cùng nằm trên mỗi tấm không?|Are both endpoints on each panel?"],
          ["Đoạn VX|Segment VX","X thuộc những tấm nào?|Which panels contain X?"]
        ],0,"Mặt phẳng kéo dài vô hạn nhưng đường may thực chỉ chạy từ đỉnh lều đến cọc chung.|The planes extend indefinitely but the actual seam runs only from the apex to the shared peg.",image(['VXYZ',['VXY','VYZ']],"Hai tấm vải kề nhau|Adjacent fabric panels")),
        open(bi("M là trung điểm XY. Thanh VM gặp mặt phẳng nền tại đâu? Giải thích tính duy nhất.|M is the midpoint of XY. Where does rod VM meet the ground plane? Explain uniqueness."),["Chỉ ra điểm thuộc cả thanh và nền.|Identify a point on both rod and ground.","Dùng vị trí V để loại giao điểm thứ hai.|Use the position of V to exclude a second intersection."].map(bi),bi("M thuộc XY nên nằm trên nền. Nếu VM có thêm điểm trên nền thì cả đường VM thuộc nền, vô lí vì V ở ngoài.|M lies on XY and thus on the ground. A second meeting would put line VM in the ground plane, impossible since V is outside."),bi("Lập luận vẫn đúng với bất kì điểm M nào của cạnh XY.|The argument works for any point M on edge XY."))],mission:bi("Tìm hai bức tường gặp nhau và chỉ ra hai điểm trên giao tuyến.|Find two meeting walls and identify two points on their intersection.")},
      review:{cards:[
        flash(1,"Ba điểm nào xác định một mặt phẳng?|Which three points determine a plane?","Ba điểm không thẳng hàng.|Three noncollinear points."),
        flash(2,"Một đường và điểm nào xác định mặt phẳng?|Which point with a line determines a plane?","Một điểm ngoài đường.|A point off the line."),
        flash(3,"Hai mặt phẳng phân biệt có điểm chung thì sao?|What if distinct planes share a point?","Chúng cắt nhau theo một đường thẳng.|They intersect in a line."),
        flash(4,"Tứ diện có bao nhiêu mặt?|How many faces has a tetrahedron?","Bốn tam giác.|Four triangles."),
        flash(5,"Khi nào cả đường nằm trong mặt phẳng?|When is a line contained in a plane?","Khi hai điểm phân biệt của đường thuộc mặt phẳng.|When two distinct points of the line lie in the plane."),
      ]}}
  });
})(typeof window !== "undefined" ? window : globalThis);
