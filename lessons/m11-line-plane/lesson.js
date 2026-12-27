(function(root){
  'use strict';
  var KL=root.KL, S=KL.svg, prefix='m11b12-';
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
  var art=KL.widgets['m11-line-plane/lab'].model.art;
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
    id:'m11-line-plane',version:1,minutes:35,
    summary:bi('EF có song song với mặt đáy không?|Is EF parallel to the base plane?'),
    terms:["Đường thẳng song song với mặt phẳng|Line parallel to a plane","Giao tuyến|Intersection line","Điểm chung|Common point"].map(bi),
    videos:[{kind:'video',lang:'vi',source:'VietJack THPT Official',verified:'2026-12-28',title:bi('Toán 11 Bài 12: Đường thẳng và mặt phẳng song song|Lines parallel to planes (Vietnamese)'),url:'https://www.youtube.com/watch?v=UlC2BApz3FE'},
      {kind:'video',lang:'en',source:'Unit Circle Club',verified:'2026-12-28',title:bi('Đường thẳng song song với mặt phẳng trong hình hộp|Line Parallel to a Plane Part 4: Practice on a Box'),url:'https://www.youtube.com/watch?v=ZQvV8H7X18E'}],
    steps:{
      hook:{scenario:bi("Giả sử khung hộp ABCD.EFGH có đáy ABCD. Thanh EF ở ngay phía trên AB.|Suppose a box frame ABCD.EFGH has base ABCD. Rail EF is directly above AB."),figure:image(['ABCDEFGH',['EF','AB'],['ABCD']],"EF phía trên cạnh AB|EF above edge AB"),
        prompt:bi('EF có song song với mặt đáy không?|Is EF parallel to the base plane?'),options:["Không, vì EF ở trên|No, EF is above","Có, cả đường không gặp đáy|Yes, the line misses the plane","Không, vì EF gặp BF|No, EF meets BF"].map(bi).map(option),answer:1,
        reveal:bi("Đường EF không có điểm nào chung với mặt phẳng đáy, kể cả khi kéo dài hai phía.|Line EF has no point in the base plane even when extended both ways.")},
      explore:{widget:'m11-line-plane/lab',intro:bi('Con chọn trò rồi đoán. Mỗi câu chỉ tính lần đầu.|Choose a game and predict. Only the first try counts.'),
        tasks:[task(1,'Đường và mặt','Line and plane'),task(2,'Tìm giao tuyến','Find the intersection')]},
      why:{blocks:[
        chain("Đếm điểm chung","Count common points",[
          step(['ABCDEFGH',['AB'],['ABCD']],"Cạnh nằm trong đáy|Edge in the base","Khi cả A và B thuộc đáy, mọi điểm trên đường AB đều thuộc mặt phẳng đáy.|Since A and B are in the base, every point of line AB lies in the base plane."),
          step(['ABCDEFGH',['AE'],['ABCD'],'A'],"Chỉ gặp tại A|Only A is shared","AE cắt mặt phẳng đáy vì chỉ A thuộc cả hai. E nằm ngoài mặt phẳng đó.|AE intersects the base plane because only A belongs to both. E lies outside that plane."),
          step(['ABCDEFGH',['EF'],['ABCD']],"Đường không gặp đáy|Line missing the base","Nếu đường và mặt phẳng không có điểm chung, ta nói chúng song song.|A line and a plane are parallel when they have no common point."),
          step(['ABCDEFGH',['EF','AB'],['ABCD'],'E'],"Dùng AB làm đường đối chiếu|Use AB as a reference","EF không nằm trong đáy và song song với AB nằm trong đáy. Hai điều kiện này đủ.|EF is not contained in the base and is parallel to AB in the base. These conditions suffice."),
        ]),
        myth("AB cũng song song với DC nhưng chính AB nằm trong đáy. Luôn kiểm tra điều kiện không nằm trong mặt.","AB also parallels DC but lies in the base. Always check noncontainment."),
        check(ask("c1","predict","Biết d ∥ a và a nằm trong mặt phẳng P. Dữ kiện nào đủ để kết luận d ∥ P?|Given d ∥ a with a in plane P, which fact suffices for d ∥ P?",[
          ["Có điểm của d thuộc P|Some point of d is in P","Định nghĩa song song cho phép điểm chung không?|Does parallelism allow a common point?"],
          ["Hai đường d và a phân biệt|Lines d and a are distinct","Hai đường trong P cũng có thể phân biệt.|Two lines in P can be distinct."],
          ["Có điểm của d ngoài P|Some point of d is outside P","Điểm ấy loại khả năng d nằm trọn trong P.|That point excludes containment in P."]
        ],2,"Nếu d còn gặp P tại X thì đường qua X song song a nằm trong P. Tính duy nhất buộc đó là d, mâu thuẫn.|If d met P at X, the parallel to a through X in P would have to be d by uniqueness, a contradiction.",null)),
        chain("Từ đường song song đến giao tuyến","From a parallel to an intersection",[
          step(['ABCDEFGH',['HG'],['ABCD']],"HG song song với đáy|HG parallel to the base","HG song song với mặt đáy. Cắt đáy bằng mặt phẳng phía sau chứa HG.|HG is parallel to the base plane. Cut the base with the rear plane containing HG."),
          step(['ABCDEFGH',['HG'],['CDHG','ABCD'],'C'],"Điểm chung C|Common point C","Mặt sau và đáy có điểm chung C. Giao tuyến nằm trong mặt sau nên đồng phẳng với HG.|The rear and base planes share C. Their intersection lies in the rear plane and is coplanar with HG."),
          step(['ABCDEFGH',['HG','DC'],['CDHG','ABCD']],"Giao tuyến DC|Intersection DC","Giao tuyến không thể gặp HG vì mọi điểm giao tuyến thuộc đáy. Vậy giao tuyến song song HG.|The intersection line cannot meet HG because it lies in the base. It must therefore parallel HG."),
          step(['ABCDEFGH',['HG','DC'],['ABCD'],'C'],"Qua C kẻ đường cùng phương HG|Draw through C parallel to HG","Chỉ cần biết C và phương HG là dựng được giao tuyến DC.|Knowing C and the direction of HG suffices to construct the intersection DC."),
        ]),
        myth("Đường song song với mặt không nhất thiết song song mọi đường trong mặt. HG và AB cùng phương, HG và AD chéo nhau.","A line parallel to a plane need not parallel every line in it. HG parallels AB but is skew to AD."),
        check(ask("c2","compute","Trong hình hộp IJKL.MNOP, (IJN) chứa MN song song với (IJK). Giao tuyến của hai mặt phẳng là gì?|In box IJKL.MNOP, (IJN) contains MN parallel to (IJK). What is the intersection of these planes?",[
          ["Đường IJ|Line IJ","I và J là hai điểm chung.|I and J are shared."],
          ["Đường KL|Line KL","K có nằm trong mặt trước không?|Is K in the front plane?"],
          ["Đường MN|Line MN","M có thuộc đáy không?|Does M belong to the base?"]
        ],0,"Kiểm tra phương bằng cách nhìn mặt trước. Hai cạnh đối IJ và MN song song.|Check the direction on the front face. Opposite edges IJ and MN are parallel.",image(['IJKLMNOP',['MN'],['IJNM','IJKL']],"Hai mặt phẳng qua I và J|Planes through I and J"))),
      ]},
      summary:{figure:map([[art('ABCDEFGH',['AE'],['ABCD'],'A'),'AE ∩ (ABC)','AE ∩ (ABC)'],[art('ABCDEFGH',['EF'],['ABCD']),'EF ∥ (ABC)','EF ∥ (ABC)']],"Một điểm chung hoặc không điểm chung","One common point or none"),keyPoints:[
          step(['ABCDEFGH',['FG'],['ABCD']],"FG không gặp đáy|FG misses the base","Không có điểm chung nghĩa là đường song song mặt.|No common point means the line parallels the plane."),
          step(['ABCDEFGH',['FG','BC'],['ABCD'],'F'],"Dùng BC trong đáy|Use BC in the base","Kiểm tra đường không nằm trong mặt rồi tìm đường song song trong mặt.|Check noncontainment then find a parallel in the plane."),
          step(['ABCDEFGH',['FG','BC'],['ABCD','BCGF']],"Giao tuyến cùng phương với FG|Intersection parallel to FG","Mặt qua đường song song cắt mặt đã cho theo giao tuyến cùng phương.|A cutting plane through the parallel yields an intersection in that direction."),
      ],links:[{lesson:"m11-space-lines",note:bi("Ôn tính duy nhất của đường song song qua một điểm ngoài.|Review uniqueness of the parallel through an external point.")}]},
      practice:{questions:[
        ask("p1","find-error","Trong hình hộp ABCD.EFGH, bạn suy ra AB ∥ (BCD) vì AB ∥ CD. Sai ở đâu?|In box ABCD.EFGH a student infers AB ∥ (BCD) from AB ∥ CD. What went wrong?",[
          ["CD nằm ngoài mặt đáy|CD is outside the base","Xét hai điểm C và D.|Consider C and D."],
          ["AB nằm ngay trong (BCD)|AB lies within (BCD)","Mặt đáy chứa trọn cạnh đang xét.|The base contains the entire edge."],
          ["AB cắt CD tại một điểm|AB meets CD at one point","Xét các cạnh đối hình bình hành.|Consider opposite parallelogram edges."]
        ],1,"Một đường nằm trong mặt có vô số điểm chung với mặt, trái với yêu cầu không có điểm chung.|A contained line shares infinitely many points with the plane, contrary to the required absence of common points.",null),
        ask("p2","what-if","Đường u song song với mặt phẳng Q. Thay u bằng một đường v khác cùng phương đi qua một điểm của Q. Điều gì xảy ra?|Line u parallels plane Q. Replace u by another line v of the same direction through a point of Q. What happens?",[
          ["v chỉ cắt Q tại một điểm|v meets Q just once","Thử dựng đường cùng phương ngay trong Q.|Try drawing the parallel inside Q."],
          ["v vẫn song song với Q|v is still parallel to Q","Điểm đã cho thuộc những đâu?|What contains the given point?"],
          ["v nằm trọn trong Q|v lies entirely in Q","Q có phương của u nên chứa đường qua điểm ấy theo phương đó.|Q contains the direction of u and thus this line through that point."]
        ],2,"Mặt phẳng qua u và điểm đã cho cắt Q theo đường song song u. Đường đó chính là v.|The plane through u and the given point cuts Q along a parallel to u. That line is v.",null),
        ask("p3","connect","Trong hình hộp, vì sao biết EF ∥ (ABC) vẫn chưa thể nói EF ∥ BC?|In the box, why does EF ∥ (ABC) fail to imply EF ∥ BC?",[
          ["EF và BC không đồng phẳng|EF and BC are noncoplanar","Mặt qua EF và B không chứa C.|The plane through EF and B excludes C."],
          ["BC đi qua điểm F|BC passes through F","F nằm ở mặt nào?|Which face holds F?"],
          ["Cả hai điểm E và F đều thuộc đáy|Both E and F belong to the base plane","Kiểm tra vị trí E.|Check the position of E."]
        ],0,"Chỉ cần tìm được một đường phù hợp trong đáy, chẳng hạn AB. Không phải mọi đường đều phù hợp.|One suitable line in the base, such as AB, suffices. Other lines need not work.",image(['ABCDEFGH',['EF','BC'],['ABCD']],"Hai cạnh khác phương|Edges in different directions")),
        numeric(bi("Lăng trụ có đáy là đa giác 23 cạnh. Đếm các cạnh có đường chứa chúng song song với mặt phẳng đáy dưới.|A prism has a 23-sided base. Count edges whose supporting lines parallel the lower base plane."),23,null,46,bi("Cạnh thuộc đáy dưới có được tính không?|Do lower base edges qualify?"),bi("Tách cạnh bên và cạnh hai đáy.|Separate lateral edges from base edges."),bi("Chỉ 23 cạnh đáy trên thỏa mãn. Cạnh bên gặp đáy dưới, cạnh đáy dưới nằm trong mặt ấy.|Only the 23 upper edges qualify. Lateral edges meet the lower base and lower edges lie in it.")),
        order(bi("Dựng giao tuyến của mặt chứa đường a song song với mặt thứ hai. Dùng một điểm chung.|Construct the intersection when the first plane contains line a parallel to the second. Use a common point."),["Xác định điểm chung T của hai mặt|Identify a shared point T","Qua T vừa tìm kẻ b song song với a|Through T draw b parallel to a","Kết luận b vừa kẻ là giao tuyến|Conclude the constructed b is the intersection"].map(bi),bi("Muốn kẻ b qua T cần biết gì trước?|What must you locate before drawing b through T?"),bi("Giao tuyến buộc qua T và cùng phương a, hai điều kiện xác định duy nhất b.|The intersection must pass through T parallel to a, uniquely determining b.")),
        ask("p6","compute","Trong hình hộp KLMN.PQRS, đường nào song song với mặt (KLP)?|In box KLMN.PQRS, which line is parallel to plane (KLP)?",[
          ["Đường KP|Line KP","Đếm điểm chung với mặt trước.|Count common points with the front plane."],
          ["Đường MR|Line MR","MR song song với LQ và M ở ngoài mặt trước.|MR parallels LQ and M is outside the front plane."],
          ["Đường LM|Line LM","L thuộc mặt phẳng nào đang xét?|Where does L lie relative to the plane?"]
        ],1,"KP nằm trong mặt, LM gặp mặt tại L. Chỉ cạnh đứng phía sau không có điểm chung với mặt trước.|KP lies in the plane and LM meets it at L. Only the rear post among these options misses the front plane.",image(['KLMNPQRS',[],['KLQP']],"Mặt trước KLP|Front plane KLP")),
      ]},
      apply:{intro:bi("Giả sử một phòng dạng hình hộp có sàn ABCD, trần EFGH và bốn cạnh đứng AE, BF, CG, DH.|Suppose a box-shaped room has floor ABCD, ceiling EFGH and vertical edges AE, BF, CG, DH."),questions:[
        ask("a1","real-world","Biết E ở ngoài sàn. Dữ kiện nào cho ngay một đường trong sàn song song với EH?|Given E outside the floor plane, which fact directly identifies a line in that plane parallel to EH?",[
          ["EH cắt EF trên trần|EH meets EF on the ceiling","Một đường nghiêng cũng có thể gặp EF.|A sloping line could also meet EF."],
          ["EH không đi qua A|EH misses point A","Không qua A có loại hết điểm sàn khác không?|Does missing A exclude every other floor point?"],
          ["EH cùng phương với AD|EH is parallel to AD","AD nằm trong mặt phẳng sàn.|AD belongs to the floor plane."]
        ],2,"Mặt bên ADHE là hình bình hành nên hai cạnh đối cho đúng phương cần dùng.|Side ADHE is a parallelogram, so opposite sides supply the required direction.",null),
        ask("a2","real-world","Vách phẳng chứa EF và cắt mặt sàn tại đường qua B. Giao tuyến là đường nào?|A wall plane contains EF and meets the floor along a line through B. Which line is it?",[
          ["Đường BA|Line BA","Qua B, BA cùng phương với EF.|Through B, BA has the direction of EF."],
          ["Đường BC|Line BC","So hướng BC và EF.|Compare BC with EF."],
          ["Đường BF|Line BF","F có thuộc sàn không?|Is F on the floor?"]
        ],0,"Vì EF không gặp sàn, giao tuyến nằm trong vách không thể cắt EF. Hai đường đồng phẳng nên song song.|Since EF misses the floor, the intersection in the wall cannot meet EF. Coplanarity gives parallelism.",image(['ABCDEFGH',['EF'],['ABFE','ABCD'],'B'],"Vách qua EF và B|Wall through EF and B")),
        open(bi("Thanh nối trung điểm AE và BF có song song với mặt sàn không? Hãy chứng minh.|Does the rail joining the midpoints of AE and BF parallel the floor plane? Prove your claim."),["Chỉ ra phương của thanh.|Establish the rail direction.","Chỉ ra một điểm ngoài mặt sàn.|Identify a point outside the floor plane."].map(bi),bi("Có. Trong hình chữ nhật ABFE, đoạn nối hai trung điểm ấy song song AB. Trung điểm AE ở ngoài sàn nên đường chứa thanh song song mặt sàn.|Yes. In rectangle ABFE the midpoint segment parallels AB. The midpoint of AE is off the floor, so the rail line parallels the floor plane."),bi("Đổi cùng lúc hai trung điểm thành hai điểm ở cùng một độ cao dương vẫn được.|The argument still works for any two points on the posts at the same positive height."))],mission:bi("Tìm một thanh song song mặt bàn và nêu đường đối chiếu trên bàn.|Find a rail parallel to a tabletop and identify a parallel line on the table.")},
      review:{cards:[
        flash(1,"Đường song song mặt có mấy điểm chung với mặt?|How many points does a parallel line share with the plane?","Không có điểm chung.|None."),
        flash(2,"Đường chứa hai điểm khác nhau của mặt thì sao?|What if a line contains two distinct points of the plane?","Nó nằm trong mặt.|It lies in the plane."),
        flash(3,"Tìm được đường song song trong mặt còn phải kiểm gì?|After finding a parallel in the plane, what remains?","Đường đang xét không nằm trong mặt.|The original line is not contained in the plane."),
        flash(4,"Mặt chứa đường song song cắt mặt đã cho theo hướng nào?|Which way does a plane containing the parallel cut the given plane?","Theo hướng đường song song.|Along the parallel direction."),
        flash(5,"Có cần song song mọi đường trong mặt không?|Must the line parallel every line in the plane?","Không, có thể chéo với nhiều đường.|No, it can be skew to many lines."),
      ]}}
  });
})(typeof window !== "undefined" ? window : globalThis);
