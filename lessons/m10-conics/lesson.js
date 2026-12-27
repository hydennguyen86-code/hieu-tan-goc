(function(root){
  'use strict';
  var KL=root.KL, S=KL.svg, prefix='m10cn-';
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
  var art=KL.widgets['m10-conics/lab'].model.art;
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
  const E=['E',5,3],H=['H',3,4],P=['P',2,0];
  const ellipse='Elip với hai đoạn nối đến tiêu điểm.|Ellipse with two focal segments.';
  const hyper='Hai nhánh và hai tiêu điểm.|Two branches and two foci.';
  const para='Đường chuẩn bên trái tiêu điểm.|The directrix is left of the focus.';
  KL.registerLesson({
    id:'m10-conics',version:1,minutes:35,
    summary:bi('Hai đầu dây giữ cố định thì bút vẽ đường gì?|What does a pencil trace when both ends of a string are fixed?'),
    terms:['elip|ellipse','hypebol|hyperbola','parabol|parabola','tiêu điểm|focus','đường chuẩn|directrix'].map(bi),
    videos:[{kind:'video',lang:'vi',source:'VietJack THPT Official',verified:'2026-12-27',title:bi('Toán 10 Bài 22: Ba đường conic|The three conics (Vietnamese)'),url:'https://www.youtube.com/watch?v=ZRbKhSrUgdY'},
      {kind:'video',lang:'en',source:'The Organic Chemistry Tutor',verified:'2026-12-27',title:bi('Vẽ các đường conic và viết phương trình chính tắc|Conic Sections - Circles, Ellipses, Parabolas, Hyperbola - How To Graph & Write In Standard Form'),url:'https://www.youtube.com/watch?v=PLrgwD9TleU'}],
    steps:{
      hook:{scenario:bi('Giả sử con thiết kế bồn hoa ở Hội An. Con cố định hai đầu sợi dây vào hai điểm khác nhau trên giấy. Dây dài hơn khoảng cách giữa chúng.|Suppose you design a flower bed in Hoi An. Fix the ends of a string to two distinct points on paper. The string is longer than their separation.'),
        figure:image([...E,1.1,'F₁ → M → F₂',true],'Hai đoạn dây gặp nhau ở bút M.|Two string segments meet at pencil M.'),
        prompt:bi('Khi bút di chuyển và luôn kéo căng dây, đại lượng nào giữ nguyên?|As the pencil moves with the string taut, what stays fixed?'),
        options:['Độ dài từng đoạn|Each segment length','Tổng hai độ dài|The sum of the lengths','Góc giữa hai đoạn|The angle between segments'].map(bi).map(option),answer:1,
        reveal:bi('Bút chia dây thành hai đoạn. Một đoạn dài thêm bao nhiêu thì đoạn kia ngắn đi bấy nhiêu. Đường bút vạch ra là elip.|The pencil divides the string in two. One part gains exactly what the other loses. The pencil traces an ellipse.')},
      explore:{widget:'m10-conics/lab',intro:bi('Con chọn trò rồi đoán. Mỗi câu chỉ tính lần đầu.|Choose a game and predict. Only the first try counts.'),
        tasks:[task(1,'Hai tiêu điểm','Two foci'),task(2,'Tìm tiêu cự','Find focal separation')]},
      why:{blocks:[
        chain('Cùng hai tiêu điểm, khác quy tắc','Same foci, different rules',[
          step([...E,1,'F₁F₂ = 2c'],ellipse,'Đặt F₁(−c; 0), F₂(c; 0), c>0. Elip gồm các điểm M có MF₁ + MF₂ = 2a>2c.|Set F₁(−c; 0), F₂(c; 0), c > 0. An ellipse consists of points M satisfying MF₁ + MF₂ = 2a>2c.'),
          step([...E,Math.PI/2,'a² = b² + c²'],ellipse,'Tại (0; b), hai đoạn cùng dài a nên b²=a²−c². Phương trình chính tắc là x²/a²+y²/b²=1.|At (0; b) both lengths equal a, so b²=a²−c². The standard equation is x²/a²+y²/b²=1.'),
          step([...H,0.9,'|MF₁ − MF₂| = 2a'],hyper,'Hypebol giữ |MF₁ − MF₂| = 2a với 0 < a < c. Đổi bên thì hiệu đổi dấu.|A hyperbola keeps |MF₁ − MF₂| = 2a with 0 < a < c. Switching sides reverses the sign.'),
          step([...H,0,'c² = a² + b²'],hyper,'Đặt b² = c² − a². Hypebol có phương trình x²/a² − y²/b² = 1, hai đỉnh (±a; 0).|Set b² = c² − a². The hyperbola has equation x²/a² − y²/b² = 1 and vertices (±a; 0).')]),
        myth('Dáng dẹt chưa đủ để kết luận là elip. Con phải kiểm tra tổng khoảng cách đến hai tiêu điểm.','A flattened shape alone does not prove it is an ellipse. Check the sum of distances to the foci.'),
        check(ask('c1','predict','Hai tiêu điểm cách nhau 14. Một điểm trên elip có hai khoảng cách 36 và 33. Điểm khác trên elip cách tiêu điểm đầu 32. Khoảng cách còn lại là bao nhiêu?|Foci are 14 apart. One ellipse point has distances 36 and 33. Another is 32 from the first focus. What is its other distance?',[
          ['14','Khoảng cách giữa hai tiêu điểm có bằng độ dài dây không?|Is focal separation the string length?'],
          ['29','Con đang giữ tổng hay hiệu?|Are you keeping the sum or difference?'],
          ['37','Hai đoạn phải cộng lại thành 69.|The two parts must add to 69.']],2,'Đoạn đầu ngắn đi 4 nên đoạn sau dài thêm 4.|The first part loses 4 so the other gains 4.')),
        chain('Thay một tiêu điểm bằng đường thẳng','Replace one focus with a line',[
          step([...P,1,'MF = d(M; Δ)'],para,'Parabol gồm các điểm M cách đều tiêu điểm F và đường chuẩn Δ không đi qua F.|A parabola consists of points M equally distant from focus F and directrix Δ, which does not contain F.'),
          step([...P,-0.8,'F(p/2; 0)'],para,'Đặt F(p/2; 0), Δ có x = −p/2, p > 0. Bình phương hai khoảng cách được (x−p/2)²+y² = (x+p/2)².|Take F(p/2; 0) and directrix x = −p/2 for p > 0. Squaring both distances gives (x−p/2)²+y² = (x+p/2)².'),
          step([...P,0,'y² = 2p·x'],para,'Khử x² và p²/4 ở hai vế được y² = 2p·x. Đỉnh O nằm giữa F và đường chuẩn.|Cancel x² and p²/4 to get y² = 2p·x. Vertex O lies halfway between F and the directrix.')]),
        myth('Đỉnh và tiêu điểm khác nhau. Với elip và hypebol trên, đặt y = 0 cho x = ±a, không phải ±c.','Vertices differ from foci. On these ellipses and hyperbolas, setting y = 0 gives x = ±a, not ±c.'),
        check(ask('c2','compute','Parabol y² = 44x có tiêu điểm nào?|Which is the focus of y² = 44x?',[
          ['(11; 0)','2p = 44 nên p/2 = 11.|Since 2p = 44, p/2 = 11.'],
          ['(22; 0)','Con vừa tìm p hay p/2?|Did you find p or p/2?'],
          ['(0; 11)','Trục đối xứng nằm ngang hay dọc?|Is the symmetry axis horizontal or vertical?']],0,'Đường chuẩn là x = −11, cách đỉnh một khoảng bằng OF.|The directrix x = −11 is as far from the vertex as F is.'))]},
      summary:{figure:map([[art(...E,2,'2a>2c'),'MF₁ + MF₂ = 2a','MF₁ + MF₂ = 2a'],[art(...H,-1,'2a < 2c'),'|MF₁ − MF₂| = 2a','|MF₁ − MF₂| = 2a'],[art(...P,1.2,'y² = 2p·x'),'MF = d(M; Δ)','MF = d(M; Δ)']],'Tổng, hiệu tuyệt đối hoặc cách đều.','Sum, absolute difference or equal distances.'),
        keyPoints:[step([...E,2.6,'c² = a² − b²'],ellipse,'Elip giữ tổng không đổi.|An ellipse keeps the sum fixed.'),
          step([...H,0.7,'c² = a² + b²'],hyper,'Hypebol giữ trị tuyệt đối của hiệu.|A hyperbola keeps the absolute difference fixed.'),
          step([...P,-1.2,'OF = p/2'],para,'Parabol so khoảng cách tới điểm và đường.|A parabola compares distances to a point and a line.')],
        links:[{lesson:'m10-circle-equation',note:bi('Đường tròn giữ khoảng cách tới một tâm. Elip giữ tổng khoảng cách tới hai tiêu điểm.|A circle fixes distance to one centre. An ellipse fixes a sum of distances to two foci.')}]},
      practice:{questions:[
        ask('p1','find-error','Bạn xét x²/81 − y²/16 = 1, nhận ra hypebol, lấy a = 9 rồi tính c² = 81 − 16. Sai ở đâu?|For x²/81 − y²/16 = 1 a friend identifies a hyperbola, takes a = 9 and sets c² = 81 − 16. Which step is wrong?',[
          ['Nhận dạng đường|Classifying the curve','Nhìn dấu giữa hai phân thức.|Check the sign between the fractions.'],
          ['Tính bình phương c|Finding c squared','Với hypebol, c phải lớn hơn a.|For a hyperbola c must exceed a.'],
          ['Đọc giá trị của a|Reading the value of a','Bình phương 9 được bao nhiêu?|What is 9 squared?']],1,'Ở đây c² = 97. Phép trừ chỉ hợp với elip có cùng hai mẫu số.|Here c² = 97. Subtraction suits the ellipse with the same denominators.',image(['H',9,4,0.6,'O → F₂'],hyper)),
        ask('p2','what-if','Nếu dây căng dài đúng bằng khoảng cách giữa hai cọc, bút có thể ở đâu khi chạm dây giữa hai cọc?|If a taut string is exactly as long as the peg separation, where can the pencil touch it between the pegs?',[
          ['Trên một elip dẹt|On a thin ellipse','Đi vòng có giữ được độ dài ngắn nhất không?|Can a detour keep the minimum length?'],
          ['Trên hai nhánh cong|On two curved branches','Dây còn chùng để kéo lệch không?|Is there slack to pull sideways?'],
          ['Trên đoạn nối cọc|On the joining segment','Đi thẳng cho tổng nhỏ nhất.|A straight path minimises the sum.']],2,'Đây là trường hợp dấu bằng trong bất đẳng thức tam giác.|This is the equality case of the triangle inequality.'),
        ask('p3','connect','Với hai tiêu điểm cách nhau 24, điểm M cách chúng 31 và 15. Điểm N cách chúng 19 và 35. Điều gì cho thấy M và N cùng thuộc một hypebol có hai tiêu điểm ấy?|Foci are 24 apart. M has distances 31 and 15, N has 19 and 35. Why are they on one hyperbola with these foci?',[
          ['Hai hiệu đối nhau|Opposite differences','Hai hiệu là 16 và −16.|The differences are 16 and −16.'],
          ['Hai tổng bằng nhau|Equal distance sums','Con cộng riêng từng cặp nhé.|Add each pair separately.'],
          ['Hai tích bằng nhau|Equal distance products','Thử nhân hai cặp số.|Multiply each pair.']],0,'Trị tuyệt đối của hiệu nhỏ hơn 24 và khác 0 nên thỏa điều kiện.|The absolute difference is below 24 and nonzero, as required.',image(['H',8,Math.sqrt(80),Math.acosh(23/12),'M → F₁, F₂'],'M trên nhánh phải.|M on the right branch.')),
        numeric(bi('Với x²/400 − y²/441 = 1, khoảng cách giữa hai tiêu điểm là bao nhiêu?|For x²/400 − y²/441 = 1, how far apart are the foci?'),58,null,29,bi('Con đo từ tâm hay từ tiêu điểm bên trái?|Did you start at the centre or the left focus?'),bi('Con xét dấu giữa hai phân thức trước.|First check the sign between fractions.'),bi('Ta có c² = 400 + 441 = 841, nên c = 29. Khoảng cách cần tìm là 2c = 58.|We have c² = 400 + 441 = 841, so c = 29. The distance is 2c = 58.')),
        order(bi('Con xếp cách tìm hai tiêu điểm của x²/169 + y²/25 = 1.|Order the steps to find the foci of x²/169 + y²/25 = 1.'),['Đọc a² = 169 và b² = 25.|Read a² = 169 and b² = 25.','Tính c² = 169 − 25 = 144.|Compute c² = 169 − 25 = 144.','Lấy c = 12 rồi ghi (−12; 0), (12; 0).|Take c = 12 and write (−12; 0), (12; 0).'].map(bi),bi('Muốn lấy căn, con cần biết gì trước?|What must you know before taking a square root?'),bi('Mỗi tiêu điểm cách tâm 12, gần hơn đỉnh cách tâm 13.|Each focus is 12 from the centre, closer than a vertex at 13.')),
        ask('p6','connect','Parabol có đỉnh O, tiêu điểm (17; 0). Phương trình nào phù hợp?|A parabola has vertex O and focus (17; 0). Which equation fits?',[
          ['y² = 34x','Hệ số của x bằng mấy lần OF?|How many times OF is the coefficient of x?'],
          ['y² = 68x','OF = p/2 nên p = 34.|OF = p/2 gives p = 34.'],
          ['x² = 68y','Đường trong hình mở về đâu?|Which way does the curve open?']],1,'Khi x = 17 thì y = ±34. Cả hai điểm cách tiêu điểm và đường chuẩn cùng 34 đơn vị.|At x = 17 we get y = ±34. Both points are 34 units from the focus and directrix.',image([...P,0.7,'O → F'],para)),
      ]},
      apply:{intro:bi('Giả sử các sơ đồ sau dùng mét làm đơn vị.|Suppose the diagrams below use metres.') ,questions:[
        ask('a1','real-world','Hai loa phát đồng thời, âm truyền đều. Các điểm đo ngoài đường thẳng nối loa có cùng độ trễ dương, bất kể loa nào đến trước. Chúng thuộc đường nào?|Two speakers sound together. Sound travels uniformly. Sites lie off the speaker line. Each site records the same positive delay, either speaker first. Which curve models the sites?',[
          ['Elip khép kín|A closed ellipse','Độ trễ cho tổng hay chênh lệch quãng đường?|Does the delay give a sum or a difference?'],
          ['Parabol một nhánh|A single-branch parabola','Có đường thẳng nào làm chuẩn không?|Is there a directrix here?'],
          ['Hypebol hai nhánh|A two-branch hyperbola','Tốc độ nhân độ trễ cho độ chênh quãng đường.|Speed times delay gives the distance difference.']],2,'Đổi loa đến trước thì vị trí đo chuyển sang nhánh kia.|If the other speaker arrives first, the site is on the opposite branch.',image([...H,1,'F₁, F₂',true],'Hai đoạn nối loa đến chỗ đo.|Two segments from speakers to a site.')),
        ask('a2','real-world','Bồn hoa elip dài 50 m, rộng 30 m. Trục dài nằm trên Ox, tâm O. Con đặt hai cọc ở đâu để vẽ bằng dây?|An elliptical bed is 50 m long and 30 m wide, centred at O with major axis along x. Where do the string pegs go?',[
          ['(±20; 0)','25² − 15² = 400 nên c = 20.|25² − 15² = 400 gives c = 20.'],
          ['(±25; 0)','Đây là cọc hay hai đầu trục dài?|Are these pegs or major axis endpoints?'],
          ['(±40; 0)','Cọc có nằm trong bồn không?|Would the pegs be inside?']],0,'Dây dài 50 m, hơn khoảng cách giữa hai cọc 10 m.|The 50 m string exceeds the peg separation by 10 m.'),
        open(bi('Mặt cắt chảo thu có dạng y² = 3x. Đầu thu cần ở tiêu điểm. Con đặt cách đỉnh bao nhiêu mét và về phía nào? Giải thích.|A dish has cross section y² = 3x. Place the receiver at the focus. How many metres from the vertex and which way? Explain.'),['Tìm p từ hệ số của x.|Find p from the coefficient of x.','Nêu khoảng cách và hướng.|Give the distance and direction.'].map(bi),bi('Vì 2p = 3 nên p = 1,5. Tiêu điểm có hoành độ p/2 = 0,75. Con đặt đầu thu cách đỉnh 0,75 m theo chiều dương Ox.|Since 2p = 3, p = 1.5. The focus has x-coordinate p/2 = 0.75. Place the receiver 0.75 m from the vertex along positive x.'),bi('Đường chuẩn ở phía đối diện, có phương trình x = −0,75.|The directrix is on the opposite side at x = −0.75.'))],
        mission:bi('Con vẽ hai chấm trên giấy, dùng thước tìm ba điểm có cùng tổng khoảng cách tới hai chấm.|Mark two dots on paper. Use a ruler to find three points with the same sum of distances to the dots.')},
      review:{cards:[
        flash(1,'Elip giữ đại lượng nào?|What stays fixed on an ellipse?','Tổng hai khoảng cách tới tiêu điểm.|The sum of distances to the foci.'),
        flash(2,'Vì sao dùng trị tuyệt đối cho hypebol?|Why use absolute value for a hyperbola?','Để lấy cả hai nhánh.|To include both branches.'),
        flash(3,'Elip ngang có a > b thì c² bằng gì?|For a horizontal ellipse with a > b, what is c²?','a² − b²'),
        flash(4,'Hypebol x²/a² − y²/b² = 1 cho c² bằng gì?|For x²/a² − y²/b² = 1, what is c²?','a² + b²'),
        flash(5,'Tiêu điểm của y² = 2p·x với p > 0 ở đâu?|Where is the focus of y² = 2p·x for p > 0?','(p/2; 0)')]}}
  });
})(typeof window !== 'undefined' ? window : globalThis);
