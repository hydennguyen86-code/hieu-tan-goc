(function(root){
  'use strict';
  var KL=root.KL, S=KL.svg, prefix='m11b13-';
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
  var art=KL.widgets['m11-parallel-planes/lab'].model.art;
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
    id:'m11-parallel-planes',version:1,minutes:35,
    summary:bi('Hai đường song song với mặt sau đã đủ để kết luận mặt chứa chúng song song với mặt sau chưa?|Do two lines parallel to the rear plane guarantee their plane is parallel to it?'),
    terms:["Hai mặt phẳng song song|Parallel planes","Mặt phẳng cắt|Cutting plane","Lăng trụ|Prism","Định lí Thalès|Intercept theorem"].map(bi),
    videos:[{kind:'video',lang:'vi',source:'VietJack THPT Official',verified:'2026-12-28',title:bi('Toán 11 Bài 13: Hai mặt phẳng song song|Parallel planes (Vietnamese)'),url:'https://www.youtube.com/watch?v=25EnnOgzLEc'},
      {kind:'video',lang:'en',source:'Mathispower4u',verified:'2026-12-28',title:bi('Giao tuyến của mặt phẳng cắt hai mặt phẳng song song|Proof: Parallel Planes Cut by a Plane Forming Parallel Lines'),url:'https://www.youtube.com/watch?v=AI-jJ1QAZ64'}],
    steps:{
      hook:{scenario:bi("Giả sử AB và EF là hai thanh ngang mặt trước của khung hộp ABCD.EFGH. Cả hai song song mặt sau.|Suppose AB and EF are horizontal rails on the front of box ABCD.EFGH. Both parallel the rear plane."),figure:image(['ABCDEFGH',['AB','EF'],['CDHG']],"Hai thanh trước mặt sau|Two rails in front of the rear face"),
        prompt:bi('Hai đường song song với mặt sau đã đủ để kết luận mặt chứa chúng song song với mặt sau chưa?|Do two lines parallel to the rear plane guarantee their plane is parallel to it?'),options:["Đủ trong mọi trường hợp|Always enough","Chưa đủ nói chung|Not enough in general","Không bao giờ song song|Never parallel"].map(bi).map(option),answer:1,
        reveal:bi("Trong hộp này hai mặt đối song song. Nhưng hai đường cùng phương chỉ kiểm tra một hướng. Ta cần thêm hướng khác.|Opposite faces here are parallel. But parallel lines check only one direction. We need another direction.")},
      explore:{widget:'m11-parallel-planes/lab',intro:bi('Con chọn trò rồi đoán. Mỗi câu chỉ tính lần đầu.|Choose a game and predict. Only the first try counts.'),
        tasks:[task(1,'Mặt đối diện','Opposite planes'),task(2,'Chọn cặp đường','Choose a pair')]},
      why:{blocks:[
        chain("Vì sao cần hai đường cắt nhau?","Why do we need intersecting lines?",[
          step(['ABCDEFGH',['AB','EF'],['ABFE','CDHG']],"Hai hướng trùng nhau|Two identical directions","Hai mặt phẳng song song không có điểm chung. Muốn chứng minh điều đó, hãy thử loại khả năng có giao tuyến.|Parallel planes share no point. To prove parallelism, try ruling out any intersection line."),
          step(['ABCDEFGH',['EF'],['ABCD','ABFE']],"Mặt trước vẫn cắt đáy|Front plane still meets base","EF song song đáy nhưng mặt trước cắt đáy. Thêm đường song song EF giữa EF và AB vẫn vậy.|EF parallels the base but its front plane cuts the base. Another parallel between EF and AB changes nothing."),
          step(['ABCDEFGH',['EF','EH'],['ABCD'],'E'],"Hai đường gặp tại E|Lines meeting at E","Trên mặt trên, EF và EH cắt nhau. Cả hai song song với mặt đáy vì lần lượt song song AB, AD.|On top, EF and EH intersect. Both parallel the base plane since they respectively parallel AB and AD."),
          step(['ABCDEFGH',['EF','EH'],['ABCD','EFGH']],"Hai mặt đối song song|Parallel opposite faces","Nếu có giao tuyến, nó phải song song cả EF và EH. Hai đường này khác phương nên điều đó vô lí.|An intersection would parallel both EF and EH. Their directions differ, making that impossible."),
        ]),
        myth("Cần hai đường cắt nhau trong mặt thứ nhất, mỗi đường song song với mặt thứ hai.","Use two intersecting lines in the first plane, each parallel to the second plane."),
        check(ask("c1","predict","Mặt P chứa hai đường phân biệt a, b cùng song song với mặt Q. Điều kiện nào còn thiếu trong dấu hiệu vừa học?|Plane P contains distinct lines a and b parallel to plane Q. Which condition completes the criterion?",[
          ["a và b cùng phương|a and b have one direction","Thử lấy hai vạch ngang trên tường so với sàn.|Consider two horizontal stripes on a wall relative to the floor."],
          ["a và b chéo nhau|a and b are skew","Chúng cùng nằm trong P.|Both lie in P."],
          ["a và b gặp nhau|a and b meet","Hai đường phân biệt qua một điểm cho hai phương khác nhau.|Distinct lines through one point give different directions."]
        ],2,"Một giao tuyến giả định không thể có đồng thời hai phương khác nhau. Vì vậy P và Q không gặp nhau.|A hypothetical intersection line cannot have two directions at once. Hence P and Q do not meet.",null)),
        chain("Cắt qua các tầng song song","Cut through parallel layers",[
          step(['ABCDEFGH',['AB','EF'],['ABCD','EFGH']],"Mặt trước cắt hai đáy|Front plane cuts both bases","Mặt trước cắt hai đáy song song theo AB và EF. Hai giao tuyến đồng phẳng và không thể gặp nhau.|The front plane cuts parallel bases along AB and EF. These coplanar intersection lines cannot meet."),
          step(['ABCDEFGH',['AE','BF'],['ABCD','EFGH'],'!'],"Ba tầng cắt hai trụ|Three layers cut two posts","Thêm mặt song song ở giữa. Ba mặt song song chia hai đường cắt chúng theo cùng tỉ số.|Add a parallel middle plane. Three parallel planes divide two transversals in the same ratio."),
          step(['ABCDEFGH',['AE','CG'],['ABCD','EFGH'],'!'],"Mặt giữa chia đôi hai trụ|Middle plane bisects both posts","Theo Thalès, nếu tầng giữa chia đôi AE thì cũng chia đôi CG. Luôn so theo cùng thứ tự tầng.|By the intercept theorem, if the middle layer bisects AE it bisects CG too. Keep the same layer order."),
          step(['ABCDEFGH',['AE','CG'],['ABCD','EFGH']],"Các cạnh bên của hình hộp|Lateral edges of a parallelepiped","Lăng trụ có hai đáy trên hai mặt phẳng song song, các cạnh bên song song và bằng nhau.|A prism has bases in parallel planes and equal parallel lateral edges."),
        ]),
        myth("Thalès cho tỉ số bằng nhau. Các đoạn tương ứng trên hai đường cắt bất kì có thể dài khác nhau.","The theorem gives equal ratios. Corresponding lengths on arbitrary transversals can differ."),
        check(ask("c2","compute","Ba mặt phẳng song song cắt hai đường lần lượt tại A, B, C và D, E, F theo cùng thứ tự. AB = 4, BC = 7, DE = 12. Tính EF.|Three parallel planes cut two lines at A, B, C and D, E, F in matching order. Given AB = 4, BC = 7 and DE = 12, find EF.",[
          ["21","Tỉ lệ từ đường đầu sang đường sau là 3.|The scale factor from first line to second is 3."],
          ["15","Con vừa cộng cùng một hiệu thay vì giữ tỉ số.|You added a fixed difference instead of preserving a ratio."],
          ["28","Kiểm tra đoạn nào tương ứng với AB.|Check which segment corresponds to AB."]
        ],0,"AB/BC = DE/EF nên 4 × EF = 7 × 12. Chia hai vế cho 4.|AB/BC = DE/EF gives 4 × EF = 7 × 12. Divide both sides by 4.",null)),
      ]},
      summary:{figure:map([[art('ABCDEFGH',['EF','EH'],['ABCD']),'EF ; EH','EF ; EH'],[art('ABCDEFGH',[],['EFGH','ABCD']),'(EFG) ∥ (ABC)','(EFG) ∥ (ABC)']],"Từ hai phương đến hai mặt song song","From two directions to parallel planes"),keyPoints:[
          step(['ABCDEFGH',['AB','AD'],['EFGH']],"Hai đường cắt nhau trên đáy|Intersecting lines in base","Kiểm tra hai đường cắt nhau cùng song song với mặt kia.|Check two intersecting lines parallel to the other plane."),
          step(['ABCDEFGH',['BC','FG'],['ABCD','EFGH']],"Giao tuyến trên mặt phải|Traces on right face","Cắt hai mặt song song được hai giao tuyến song song.|Cutting two parallel planes yields parallel traces."),
          step(['ABCDEFGH',['DH','BF'],['ABCD','EFGH'],'!'],"Chia hai cạnh theo cùng tỉ số|Equal ratios on two edges","Thalès giữ tỉ số các đoạn tương ứng.|The intercept theorem preserves ratios of corresponding segments."),
      ],links:[{lesson:"m11-line-plane",note:bi("Chứng minh từng đường song song với mặt đối diện.|Prove each line parallel to the opposite plane.")}]},
      practice:{questions:[
        ask("p1","find-error","Hai đường kẻ ngang khác nhau trên một bức tường đều song song với sàn. Bạn kết luận tường song song với sàn. Sai ở đâu?|Two distinct horizontal stripes on a wall are parallel to the floor. Someone concludes the wall parallels the floor. Why is that invalid?",[
          ["Hai đường ngang phải dài bằng nhau|Both stripes must have equal lengths","Dấu hiệu có yêu cầu độ dài không?|Does the criterion require lengths?"],
          ["Hai đường chỉ cho một phương|The lines give just one direction","Cả hai cùng hướng dọc chân tường.|Both run along the foot of the wall."],
          ["Cần thêm một đường ngang|Add another horizontal stripe","Đường mới có tạo phương mới không?|Does that supply another direction?"]
        ],1,"Tường có thể cắt sàn theo một đường song song với cả hai vạch.|The wall can cut the floor along a line parallel to both stripes.",null),
        ask("p2","what-if","Hai mặt P và Q phân biệt cùng song song với mặt R. Nếu bỏ điều kiện phân biệt giữa P và Q thì có thêm khả năng nào?|Distinct planes P and Q are parallel to plane R. What additional possibility arises if P and Q need not be distinct?",[
          ["Gặp tại một điểm|Meet at one point","Hai mặt phẳng khác nhau có điểm chung thì giao thế nào?|How do distinct planes with a shared point meet?"],
          ["Cắt theo một đường|Meet along one line","Qua điểm ngoài R có mấy mặt phẳng song song R?|How many planes through an external point parallel R?"],
          ["Hai mặt trùng nhau|They may coincide","Một mặt phẳng có thể được gọi bằng hai tên.|One plane can have two names."]
        ],2,"Qua một điểm ngoài R chỉ có một mặt phẳng song song R. Nếu P và Q có điểm chung, chúng phải là một.|Through a point outside R exactly one plane parallels R. If P and Q share a point they must coincide.",image(['ABCDEFGH',[],['ABCD','EFGH']],"R là đáy, P là mặt trên|R is the base and P the top")),
        ask("p3","connect","Trong hình hộp KLMN.PQRS, cặp đường nào chứng minh mặt trên song song với đáy bằng dấu hiệu hai đường cắt nhau?|In box KLMN.PQRS, which pair proves the top parallel to the base by the intersecting lines criterion?",[
          ["PQ và QR|PQ and QR","Gặp tại Q, chúng lần lượt song song KL và LM.|Meeting at Q, they respectively parallel KL and LM."],
          ["PQ và SR|PQ and SR","Kiểm tra hai cạnh đối.|Inspect opposite edges."],
          ["KP và LQ|KP and LQ","Hai trụ có nằm trong mặt trên không?|Do both posts lie in the top plane?"]
        ],0,"Cả hai cạnh được chọn đều nằm trong mặt trên, không có điểm chung với đáy và cho hai phương.|Both chosen edges lie in the top plane, miss the base plane and supply two directions.",image(['KLMNPQRS',[],['PQRS','KLMN']],"Đáy và mặt trên|Base and top")),
        numeric(bi("Ba mặt song song chia hai đường cắt theo thứ tự thành các đoạn 9 và 16 trên đường đầu, 27 và x trên đường sau. Tính x.|Three parallel planes cut corresponding lengths 9 and 16 on one transversal, 27 and x on another. Find x."),48,null,34,bi("Thalès giữ tỉ số hay hiệu?|Does the theorem preserve ratios or differences?"),bi("So hai đoạn đầu tương ứng rồi nhân cùng hệ số.|Compare the first corresponding lengths and apply the same factor."),bi("27 ÷ 9 = 3 nên x = 16 × 3 = 48.|27 ÷ 9 = 3 so x = 16 × 3 = 48.")),
        order(bi("Mặt thứ nhất chứa hai đường cắt nhau cùng song song mặt thứ hai. Xếp các bước chứng minh hai mặt song song.|The first plane contains two intersecting lines parallel to the second. Order the proof of parallelism."),["Giả sử hai mặt phân biệt có giao tuyến g|Suppose the distinct planes intersect along g","Suy ra g phải song song với hai đường cắt nhau đã cho|Deduce that g must parallel both given intersecting lines","Dùng mâu thuẫn về phương để bác bỏ giả sử|Reject the assumption by conflicting directions"].map(bi),bi("Phải có g trước khi xét hướng của nó.|Introduce g before reasoning about its direction."),bi("Hai đường cùng song song với g mà phân biệt không thể cắt nhau.|Distinct lines parallel to g cannot intersect.")),
        ask("p6","compute","Trong hình hộp, mặt (BCF) cắt hai mặt (ABC) và (EFG) theo cặp đường nào?|In the box, along which lines does plane (BCF) cut (ABC) and (EFG)?",[
          ["AB và EF|AB and EF","Cặp này thuộc mặt trước.|These are in the front face."],
          ["BC và FG|BC and FG","Cả hai thuộc mặt bên phải.|Both lie in the right face."],
          ["AD và EH|AD and EH","Xét vị trí của D.|Check where D is."]
        ],1,"B và C thuộc đáy dưới, F và G thuộc đáy trên. Mặt bên chứa cả bốn điểm nên cho hai giao tuyến này.|B and C are on the lower base, F and G on the upper. The side plane contains all four, giving these traces.",image(['ABCDEFGH',[],['ABCD','EFGH']],"Hai đáy của hình hộp|Parallel bases of the box")),
      ]},
      apply:{intro:bi("Giả sử một khung kệ dạng hình hộp có ba tầng phẳng song song. Hai thanh xiên xuyên qua cả ba tầng.|Suppose a box shelf has three parallel levels. Two slanted rods pass through all three levels."),questions:[
        ask("a1","real-world","Vì sao trên mỗi thanh cần đọc các đoạn theo thứ tự từ dưới lên khi so tỉ số?|Why read both rods from bottom to top when comparing ratios?",[
          ["Để hai thanh dài bằng nhau|To make both rods equally long","Đổi cách đọc có đổi độ dài không?|Can reading order change lengths?"],
          ["Để mọi đoạn đều bằng nhau|To equalise all the segments","Tầng giữa có nhất thiết nằm chính giữa không?|Must the middle level be halfway?"],
          ["Để ghép đúng các tầng|To match the same levels","Hai tử số phải ứng với cùng một cặp tầng.|Both numerators must refer to the same pair of levels."]
        ],2,"Đảo thứ tự chỉ trên một thanh sẽ đảo ngược một tỉ số, thường làm mất đẳng thức.|Reversing just one rod inverts one ratio and generally breaks the equality.",null),
        ask("a2","real-world","Từ dưới lên, thanh đầu có hai đoạn dài 14 và 35 cm. Thanh sau có đoạn dưới dài 22 cm. Đoạn trên của thanh sau dài bao nhiêu?|From the bottom the first rod has segments of 14 and 35 cm. The second has a lower segment of 22 cm. How long is its upper segment?",[
          ["55 cm","Đoạn trên dài gấp 2,5 lần đoạn dưới.|The upper segment is 2.5 times the lower."],
          ["43 cm","Con đang giữ hiệu 21 cm.|You preserved a difference of 21 cm."],
          ["57 cm","Hai đoạn cần tính có thuộc cùng thanh không?|Are you combining segments from the same rod?"]
        ],0,"Gọi độ dài cần tìm là y. Từ 14/35 = 22/y được y = 22 × 35 ÷ 14.|Let y be the length. From 14/35 = 22/y we get y = 22 × 35 ÷ 14.",null),
        open(bi("Một tấm kệ mới có hai mép kề cắt nhau và đều song song mặt sàn. Mặt phẳng tấm kệ có song song mặt sàn không? Giải thích.|A new shelf has two adjacent intersecting edges, both parallel to the floor plane. Is the shelf plane parallel to the floor? Explain."),["Nêu hai phương khác nhau của hai mép.|Identify distinct directions of the two edges.","Áp dụng dấu hiệu cho mặt phẳng tấm kệ.|Apply the criterion to the shelf plane."].map(bi),bi("Có. Hai đường chứa mép kệ cắt nhau nên cho hai phương khác nhau. Chúng cùng nằm trong mặt kệ và song song mặt sàn, đủ để kết luận.|Yes. The edge lines intersect and give distinct directions. They lie in the shelf plane and both parallel the floor, satisfying the criterion."),bi("Chỉ kiểm hai mép đối song song có thể bỏ sót độ nghiêng theo hướng còn lại.|Checking only parallel opposite edges can miss a tilt in the other direction."))],mission:bi("Quan sát một mặt bàn và tìm hai cạnh để kiểm tra nó song song mặt sàn.|Find two tabletop edges for checking parallelism with the floor.")},
      review:{cards:[
        flash(1,"Hai mặt phẳng song song có điểm chung không?|Do parallel planes share points?","Không.|No."),
        flash(2,"Cần mấy hướng để kiểm tra hai mặt song song?|How many directions are needed for the plane criterion?","Hai phương khác nhau trong cùng một mặt.|Two distinct directions in one plane."),
        flash(3,"Qua điểm ngoài có mấy mặt song song mặt đã cho?|How many planes parallel a given plane through an external point?","Duy nhất một mặt phẳng.|Exactly one."),
        flash(4,"Các giao tuyến khi cắt hai mặt song song thế nào?|How are the traces when cutting parallel planes related?","Song song với nhau.|They are parallel."),
        flash(5,"Ba mặt song song cắt hai đường cho tính chất gì?|What do three parallel planes give on two transversals?","Các đoạn tương ứng tỉ lệ.|Corresponding segments are proportional."),
      ]}}
  });
})(typeof window !== "undefined" ? window : globalThis);
