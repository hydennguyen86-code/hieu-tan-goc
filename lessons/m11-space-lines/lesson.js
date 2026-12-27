(function(root){
  'use strict';
  var KL=root.KL, S=KL.svg, prefix='m11b11-';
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
  var art=KL.widgets['m11-space-lines/lab'].model.art;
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
    id:'m11-space-lines',version:1,minutes:35,
    summary:bi('Không gặp nhau thì chắc chắn song song chứ?|Does never meeting guarantee parallel lines?'),
    terms:["Đồng phẳng|Coplanar","Song song|Parallel","Chéo nhau|Skew","Trùng nhau|Coincident"].map(bi),
    videos:[{kind:'video',lang:'vi',source:'VietJack THPT Official',verified:'2026-12-28',title:bi('Toán 11 Bài 11: Hai đường thẳng song song|Parallel lines (Vietnamese)'),url:'https://www.youtube.com/watch?v=VbQ3zNeWt34'},
      {kind:'video',lang:'en',source:'The Organic Chemistry Tutor',verified:'2026-12-28',title:bi('Đường chéo nhau, song song và cắt nhau|Skew Lines, Perpendicular & Parallel Lines & Planes, Intersecting Lines & Transversals'),url:'https://www.youtube.com/watch?v=cemF45vNOhg'}],
    steps:{
      hook:{scenario:bi("Giả sử khung hộp ABCD.EFGH có các thanh đứng AE, BF, CG, DH. Xét hai đường AB và CG.|Suppose a box ABCD.EFGH has uprights AE, BF, CG, DH. Consider lines AB and CG."),figure:image(['ABCDEFGH',['AB','CG']],"Một cạnh đáy và một cạnh đứng|A base edge and an upright"),
        prompt:bi('Không gặp nhau thì chắc chắn song song chứ?|Does never meeting guarantee parallel lines?'),options:["Chắc chắn|Definitely","Chưa chắc|Not necessarily","Luôn trùng nhau|Always coincident"].map(bi).map(option),answer:1,
        reveal:bi("AB và CG không gặp nhau, nhưng không có mặt phẳng nào chứa cả hai. Ta gọi chúng là hai đường chéo nhau.|AB and CG never meet, yet no plane contains both. They are skew lines.")},
      explore:{widget:'m11-space-lines/lab',intro:bi('Con chọn trò rồi đoán. Mỗi câu chỉ tính lần đầu.|Choose a game and predict. Only the first try counts.'),
        tasks:[task(1,'Xét vị trí','Classify lines'),task(2,'Tìm đường song song','Find a parallel line')]},
      why:{blocks:[
        chain("Có cùng một mặt phẳng không?","Can one plane contain both?",[
          step(['ABCDEFGH',['AB','BC'],['ABCD'],'B'],"Hai cạnh gặp tại B|Edges meeting at B","Trong mặt đáy, AB và BC có đúng một điểm chung B. Chúng cắt nhau.|In the base plane, AB and BC share exactly one point B. They intersect."),
          step(['ABCDEFGH',['AB','DC'],['ABCD']],"Hai cạnh đối trong đáy|Opposite base edges","AB và DC cùng nằm trong đáy nhưng không gặp nhau dù kéo dài. Đó là hai đường song song.|AB and DC share the base plane but never meet even when extended. They are parallel."),
          step(['ABCDEFGH',['AB','CG'],['ABCD'],'C'],"C nằm trong đáy còn G ở ngoài|C is in the base and G outside","Mặt phẳng chứa AB và C chỉ có thể là đáy. Muốn chứa CG, nó phải chứa cả G.|The only plane containing AB and C is the base. To contain CG it would also need G."),
          step(['ABCDEFGH',['AB','CG'],[],'G'],"Đỉnh G ngoài đáy|G outside the base","G ngoài đáy, nên AB và CG không đồng phẳng. Hai đường như vậy chéo nhau.|G lies outside the base, so AB and CG are noncoplanar. Such lines are skew."),
        ]),
        myth("Hai đường trùng nhau có mọi điểm chung. Định nghĩa song song đòi hỏi hai đường phân biệt.","Coincident lines share all points. Parallel lines must be distinct."),
        check(ask("c1","predict","Hai đường phân biệt không có điểm chung. Cần biết thêm gì để kết luận chúng song song?|Two distinct lines share no point. What else guarantees they are parallel?",[
          ["Chúng nằm trên hai mặt khác nhau|They lie on different faces","Hai cạnh chéo nhau cũng có thể nằm trên hai mặt khác nhau.|Skew edges can lie on different faces too."],
          ["Hai đoạn vẽ dài bằng nhau|The drawn segments have equal length","Độ dài quyết định phương không?|Does length determine direction?"],
          ["Có mặt phẳng chứa hai đường|A plane holds both lines","Khi đó loại được trường hợp chéo nhau.|This excludes skew lines."]
        ],2,"Trong một mặt phẳng, hai đường phân biệt chỉ có thể cắt nhau hoặc song song.|In one plane, distinct lines either intersect or are parallel.",null)),
        chain("Dùng một đường trung gian","Use an intermediate line",[
          step(['ABCDEFGH',['AB','EF'],['ABFE']],"Hai cạnh đối mặt trước|Opposite front edges","Mỗi mặt hình hộp là hình bình hành. Từ mặt trước suy ra AB ∥ EF.|Each face of a parallelepiped is a parallelogram. The front face gives AB ∥ EF."),
          step(['ABCDEFGH',['EF','HG'],['EFGH']],"Hai cạnh đối mặt trên|Opposite top edges","Trên mặt trên, EF ∥ HG. Ta đã nối hai quan hệ qua EF.|On the top face EF ∥ HG. The two relations share EF."),
          step(['ABCDEFGH',['AB','HG','EF']],"Ba đường cùng phương|Three lines sharing a direction","Hai đường phân biệt cùng song song với đường thứ ba thì song song với nhau. Vậy AB ∥ HG.|Two distinct lines parallel to a third are parallel to each other. Thus AB ∥ HG."),
          step(['ABCDEFGH',['AB','HG'],['ABGH'],'H'],"Mặt chéo qua AB và H|Diagonal plane through AB and H","Qua H ngoài AB chỉ có một đường song song AB. Ở đây đó là HG.|Through H outside AB there is exactly one line parallel to AB. Here it is HG."),
        ]),
        myth("Hai cạnh không chung mặt của hình hộp vẫn có thể cùng nằm trong một mặt phẳng chéo.","Edges on no common box face can still share a diagonal plane."),
        check(ask("c2","compute","Trong hình hộp KLMN.PQRS, đường nào qua S song song với KL?|In box KLMN.PQRS, which line through S is parallel to KL?",[
          ["Đường SR|Line SR","SR cùng phương với cạnh NM.|SR has the direction of NM."],
          ["Đường SP|Line SP","SP cùng phương với KN.|SP has the direction of KN."],
          ["Đường SN|Line SN","Đây là cạnh nối hai đáy.|This edge joins the bases."]
        ],0,"KL ∥ PQ ở mặt trước và PQ ∥ SR ở mặt trên. Qua S chỉ có một đường thỏa mãn.|KL ∥ PQ on the front and PQ ∥ SR on top. Exactly one line through S qualifies.",image(['KLMNPQRS',['KL'],[],'S'],"Đáy KLMN và đỉnh S|Base KLMN and vertex S"))),
      ]},
      summary:{figure:map([[art('ABCDEFGH',['AE','BF'],['ABFE']),'AE ∥ BF','AE ∥ BF'],[art('ABCDEFGH',['AE','BC']),'AE ; BC','AE ; BC']],"So cặp song song và cặp chéo","Compare parallel and skew pairs"),keyPoints:[
          step(['ABCDEFGH',['AB','AD'],[],'A'],"Chung đỉnh A|Shared vertex A","Hai đường phân biệt có điểm chung thì cắt nhau.|Distinct lines with a common point intersect."),
          step(['ABCDEFGH',['BF','DH'],['BDHF']],"Hai cạnh đứng cùng phương|Parallel uprights","Hai đường đồng phẳng không gặp nhau thì song song.|Coplanar lines that never meet are parallel."),
          step(['ABCDEFGH',['BF','GH']],"Hai đường không đồng phẳng|Noncoplanar lines","Không có mặt phẳng chung thì hai đường chéo nhau.|Lines with no common plane are skew."),
      ],links:[{lesson:"m11-incidence",note:bi("Dùng đường và điểm ngoài để xác định mặt phẳng duy nhất.|Use a line and external point to determine a unique plane.")}]},
      practice:{questions:[
        ask("p1","find-error","Thấy hai đoạn không chạm nhau trên hình, bạn kết luận hai đường chứa chúng chéo nhau. Bạn phải chứng minh điều gì?|Two drawn segments do not touch. A student concludes their lines are skew. What must be proved?",[
          ["Các đoạn dài khác nhau|The lengths differ","Thay đầu đoạn có đổi đường chứa đoạn không?|Does shortening a segment change its line?"],
          ["Chúng không thể đồng phẳng|Coplanarity is impossible","Đây là điều kiện loại mọi cặp đồng phẳng.|This rules out every coplanar pair."],
          ["Hai đoạn ở hai độ cao|The segments differ in height","Hai cạnh ngang song song có thể ở độ cao khác nhau.|Parallel horizontal edges can be at different heights."]
        ],1,"Có thể hai đường gặp nhau ngoài khung hình. Ngay cả khi không gặp, chúng vẫn có thể song song.|The lines might meet outside the picture. Even if they never meet, they could be parallel.",null),
        ask("p2","what-if","Đường a và b đều song song với c. Bỏ giả thiết a khác b thì có thêm khả năng nào?|Lines a and b are each parallel to c. If a and b need not be distinct, what additional case arises?",[
          ["Cắt tại một điểm|Meet at one point","Qua một điểm ngoài c có mấy đường song song c?|How many parallels to c pass through an external point?"],
          ["Chéo nhau trong không gian|Become skew in space","Xét phương chung của chúng.|Consider their shared direction."],
          ["Trùng nhau hoàn toàn|Coincide completely","Cùng một đường có thể mang hai tên.|One line can have two names."]
        ],2,"Chọn b chính là a thì cả hai tên vẫn chỉ một đường song song c.|Taking b to be a gives two names for one parallel to c.",null),
        ask("p3","connect","Trong hình hộp ABCD.EFGH, vì sao AD và BF chéo nhau?|In box ABCD.EFGH, why are AD and BF skew?",[
          ["Mặt qua AD và B không chứa F|The plane through AD and B excludes F","Mặt ấy là đáy, còn F ở ngoài.|That plane is the base and F is outside."],
          ["Vì AD không chứa điểm B|Because AD does not contain B","Thử thay BF bằng BC.|Try replacing BF with BC."],
          ["Vì hai cạnh dài khác nhau|Because their lengths differ","Xét trường hợp hình lập phương.|Consider a cube."]
        ],0,"Nếu có mặt phẳng chung thì nó phải chứa A, D, B và F. Ba điểm đầu đã cố định đáy.|A common plane would contain A, D, B and F. The first three already fix the base plane.",image(['ABCDEFGH',['AD','BF'],['ABCD']],"AD và BF so với đáy|AD and BF relative to the base")),
        numeric(bi("Một hình lăng trụ có hai đáy là đa giác 19 cạnh. Có bao nhiêu cạnh bên khác song song với một cạnh bên đã chọn?|A prism has two 19-sided bases. How many other lateral edges are parallel to a chosen lateral edge?"),18,null,19,bi("Có tính chính cạnh đã chọn không?|Did you count the chosen edge?"),bi("Mỗi đỉnh đáy dưới nối với một đỉnh tương ứng ở trên.|Each lower vertex connects to its matching upper vertex."),bi("Có 19 cạnh bên cùng phương. Bỏ cạnh đã chọn còn 18.|There are 19 lateral edges in one direction. Removing the chosen one leaves 18.")),
        order(bi("Chứng minh hai đường phân biệt u và v song song qua đường phụ t. Xếp theo cách dựng t trước.|Prove distinct lines u and v parallel using auxiliary line t. Start by constructing t."),["Dựng t song song với u|Construct t parallel to u","Chứng minh v song song với t vừa dựng|Prove v parallel to the newly constructed t","Suy ra u song song với v|Deduce that u is parallel to v"].map(bi),bi("Đường phụ nào cần có trước khi so phương?|Which auxiliary line must exist before comparison?"),bi("Bước cuối dùng tính chất hai đường phân biệt cùng song song với một đường thứ ba.|The last step uses the theorem about distinct parallels to a third line.")),
        ask("p6","compute","Trong hình hộp ABCD.EFGH, cạnh nào vừa qua D vừa song song với FG?|In box ABCD.EFGH, which edge passes through D and is parallel to FG?",[
          ["Cạnh DC|Edge DC","DC cùng phương với AB.|DC runs in the direction of AB."],
          ["Cạnh DA|Edge DA","DA và FG cùng song song với BC.|DA and FG are both parallel to BC."],
          ["Cạnh DH|Edge DH","DH nối hai đáy.|DH joins the bases."]
        ],1,"Mặt phải cho FG ∥ BC. Mặt đáy cho BC ∥ DA. Suy ra kết quả qua BC.|The right face gives FG ∥ BC. The base gives BC ∥ DA. Connect the two facts through BC.",image(['ABCDEFGH',['FG'],[],'D'],"Đỉnh D và cạnh FG|Vertex D and edge FG")),
      ]},
      apply:{intro:bi("Giả sử một kệ sách dạng hình hộp có đáy IJKL, mặt trên MNOP, các trụ IM, JN, KO, LP.|Suppose a box-shaped bookcase has base IJKL, top MNOP and posts IM, JN, KO, LP."),questions:[
        ask("a1","real-world","Đường chứa thanh IJ và đường chứa trụ KO có quan hệ gì?|How are the lines containing rail IJ and post KO related?",[
          ["IJ và KO song song|IJ and KO are parallel","Xét hai phương dọc và ngang.|Compare the upright and horizontal directions."],
          ["IJ và KO cắt tại K|IJ and KO intersect at K","K có thuộc IJ không?|Does K lie on IJ?"],
          ["IJ và KO chéo nhau|IJ and KO are skew","Mặt qua IJ và K không chứa O.|The plane through IJ and K excludes O."]
        ],2,"KO chỉ gặp đáy tại K ngoài IJ. Hai đường không gặp và cũng không cùng phương.|KO meets the base only at K off IJ. The lines neither meet nor share a direction.",image(['IJKLMNOP',['IJ','KO']],"Thanh đáy và trụ sau|Base rail and rear post")),
        ask("a2","real-world","Cần lắp thanh trên qua P song song với IJ. Chọn thanh nào?|Fit a top rail through P parallel to IJ. Which rail works?",[
          ["Thanh PO|Rail PO","PO đối diện MN trên mặt trên.|PO lies opposite MN on the top face."],
          ["Thanh PM|Rail PM","PM chạy cùng phương IL.|PM runs along the direction of IL."],
          ["Thanh PL|Rail PL","PL là trụ đứng.|PL is an upright."]
        ],0,"Từ mặt trước có IJ ∥ MN. Thêm MN ∥ PO và hai thanh phân biệt suy ra IJ ∥ PO.|The front gives IJ ∥ MN. Since MN ∥ PO and the rails are distinct, IJ ∥ PO.",null),
        open(bi("Một bạn bảo IM và KO chéo nhau vì không chung mặt ngoài của kệ. Hãy bác bỏ bằng một trụ trung gian.|Someone claims IM and KO are skew because no exterior face contains both. Refute this using an intermediate post."),["Nêu hai quan hệ song song với trụ trung gian.|State two parallels involving the intermediate post.","Kết luận và chỉ mặt phẳng chứa cả hai trụ.|Conclude and name a plane containing both posts."].map(bi),bi("IM ∥ JN và JN ∥ KO nên IM ∥ KO vì hai trụ phân biệt. Mặt phẳng (IMK) chứa cả hai.|IM ∥ JN and JN ∥ KO imply IM ∥ KO since they are distinct. Plane (IMK) contains both."),bi("Mặt phẳng chéo cắt kệ theo hai đường chéo đáy và hai trụ.|The diagonal section follows two base diagonals and two posts."))],mission:bi("Tìm một cặp cạnh chéo nhau trên hộp bút và giải thích.|Find skew edges on a pencil box and explain.")},
      review:{cards:[
        flash(1,"Hai đường chéo nhau là gì?|What are skew lines?","Hai đường không đồng phẳng.|Two noncoplanar lines."),
        flash(2,"Hai đường song song có điều kiện gì?|What defines parallel lines?","Đồng phẳng và không gặp nhau.|Coplanar and disjoint."),
        flash(3,"Qua điểm ngoài có mấy đường song song với đường đã cho?|How many parallels through an external point?","Đúng một đường.|Exactly one."),
        flash(4,"Cùng song song với đường thứ ba thì sao?|What if both lines parallel a third?","Nếu phân biệt thì chúng song song.|If distinct, they are parallel."),
        flash(5,"Hai đường phân biệt đồng phẳng có thể chéo nhau không?|Can distinct coplanar lines be skew?","Không, chúng cắt nhau hoặc song song.|No, they intersect or are parallel."),
      ]}}
  });
})(typeof window !== "undefined" ? window : globalThis);
