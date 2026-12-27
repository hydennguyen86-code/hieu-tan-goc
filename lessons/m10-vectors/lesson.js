/* Nguồn tham khảo: mục lục HTG, Toán 10 tập một, chương IV, bài 7 (27/12/2026).
 * Khung nội bộ p8-bike-gears v1 và m10-trig-values v1. Hình và câu hỏi tự soạn.
 * Dùng kỹ năng có sẵn. Tự vẽ theo từng đề nên không dùng câu sinh, PhET hay học liệu ngoài. */
(function(root){
  'use strict';
  var KL=root.KL, S=KL.svg, prefix='m10ve-';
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
  var grid=KL.widgets['m10-vectors/grid'].model.grid;
  function fig(points,edges,vi,en,guides){
    return {svg:S.card(grid(points,edges,guides),244),alt:q(vi,en)};
  }
  function map(rows,vi,en){
    return {svg:S.card(rows.map(function(r,i){
      var inner=r[0].svg.split('</rect>').pop().replace(/^.*?<rect[^>]*\/>/,'').replace('</svg>','');
      return '<g transform="translate(0 '+(i*306)+')">'+S.t(200,26,r[1],r[2],{size:23,weight:800})+
        '<g transform="translate(0 56)">'+inner+'</g></g>';
    }).join(''),306*rows.length),alt:q(vi,en)};
  }
  function vec(pair){return q('Vectơ '+pair,'Vector '+pair);}
  var route=fig({A:[1,1],B:[8,5]},['AB'],'Mũi tên đi từ A ở dưới bên trái đến B ở trên bên phải.','An arrow runs from A at bottom left to B at top right.');
  var parallel=fig({A:[1,4],B:[7,6],C:[3,0],D:[6,1]},['AB','CD'],'AB sang phải sáu ô, lên hai ô. CD sang phải ba ô, lên một ô.','AB goes six right and two up. CD goes three right and one up.');
  var opposite=fig({A:[1,5],B:[8,5],C:[8,1],D:[1,1]},['AB','CD'],'AB chỉ sang phải, CD chỉ sang trái trên hàng khác.','AB points right and CD points left on another row.');
  var equal=fig({A:[1,3],B:[5,5],C:[4,0],D:[8,2]},['AB','CD'],'Từ A và C đều đi sang phải bốn ô rồi lên hai ô.','From both A and C move four right and two up.');
  var zero=fig({P:[3,4],Q:[7,2]},[],'Hai điểm P, Q riêng biệt. Mỗi điểm vừa là gốc vừa là ngọn.','At each of P and Q the start and end coincide.');
  var length=fig({U:[2,1],V:[7,5],H:[7,1]},['UV'],'UHV vuông tại H, UH nằm ngang, HV thẳng đứng.','UH is horizontal and HV is vertical, forming a right angle at H.',['UH','HV']);
  KL.registerLesson({
    id:'m10-vectors',version:1,minutes:35,
    summary:q('Hai mũi tên ở hai nơi khác nhau có thể chỉ cùng một cách đi không?','Can arrows in different places give the same directions?'),
    terms:[q('vectơ','vector'),q('điểm đầu (gốc)','initial point (tail)'),q('điểm cuối (ngọn)','terminal point (head)'),q('giá của vectơ','line of action'),q('cùng phương','parallel'),q('cùng hướng','in the same direction'),q('vectơ-không','zero vector')],
    videos:[
      {kind:'video',lang:'vi',source:'Thầy Nguyễn Phan Tiến',verified:'2026-12-27',title:q('Vectơ và các khái niệm mở đầu','Vectors: first ideas (Vietnamese)'),url:'https://www.youtube.com/watch?v=zXyDnOHwBf4'},
      {kind:'video',lang:'en',source:'ProfRobBob',verified:'2026-12-27',title:q('Độ lớn và hướng của vectơ (tiếng Anh)','Introduction to Vectors'),url:'https://www.youtube.com/watch?v=0uAJpsanhl0'}
    ],
    steps:{
      hook:{
        scenario:q('Trên sơ đồ hội chợ ở trường, hai cổng vào nằm ở A và C. Mỗi cổng có một mũi tên chỉ đường đến gian sách gần đó.','At a school fair, arrows from gates A and C lead to nearby book stalls.'),
        figure:equal,prompt:q('Hai bạn ở hai cổng có thể làm theo cùng một lời chỉ đường tính bằng ô không?','Can both friends follow the same directions counted in squares?'),
        options:[option(q('Không, vì khác cổng','No, the gates differ')),option(q('Có, dù khác cổng','Yes, even from different gates')),option(q('Phải biết mỗi ô dài mấy mét','We need the scale in metres'))],answer:1,
        reveal:q('Từ cổng nào con cũng đi sang phải bốn ô rồi lên hai ô. Dời cả mũi tên mà giữ hướng và độ dài thì lời chỉ đường vẫn dùng được.','From either gate go four squares right and two up. Sliding an arrow without changing its direction or length preserves the instructions.')
      },
      explore:{intro:q('Con chọn từng cặp mũi tên, đoán rồi xem hai ngọn được khoanh tròn. Nếu đoán sai, con thử câu khác trước.','Pick a pair, predict, then check the circled tips. After a miss, try another case first.'),
        widget:'m10-vectors/grid',tasks:[task(1,'So hướng','Compare directions'),task(2,'So độ dài','Compare lengths')]},
      why:{blocks:[
        {type:'chain',title:q('Một mũi tên cho con biết gì?','What does an arrow tell you?'),items:[
          item(route,'Đoạn thẳng có hướng là vectơ. Vectơ AB có gốc A, ngọn B, hướng từ A đến B.','A vector is a directed segment. Vector AB starts at A and points to B.'),
          item(length,'Độ dài vectơ UV là khoảng cách UV. Theo định lí Pythagore, UV² = UH² + HV².','The length of vector UV is the distance UV. By the Pythagorean theorem, UV² = UH² + HV².'),
          item(parallel,'Đường thẳng qua hai đầu phân biệt là giá. Hai giá song song hoặc trùng nhau thì hai vectơ cùng phương.','The line through distinct ends is the line of action. Vectors on parallel or identical lines are parallel.'),
          item(opposite,'Cùng phương thì xét chiều. AB và CD chỉ về hai phía nên ngược hướng.','For parallel vectors, check the arrowheads. AB and CD point opposite ways.')
        ]},
        {type:'callout',kind:'myth',text:q('Đoạn AB cũng là đoạn BA. Nhưng nếu A khác B, đổi gốc và ngọn sẽ đảo hướng vectơ.','Segments AB and BA are identical. For distinct points, swapping the ends reverses the vector.')},
        {type:'check',question:mc('c1','explain',q('M, N, P thẳng hàng theo thứ tự ấy. Hai vectơ NM và NP có quan hệ gì?','M, N and P lie on a line in that order. How are vectors NM and NP related?'),
          fig({M:[1,3],N:[4,3,0,1],P:[9,3]},[],'N nằm giữa M và P.','N lies between M and P.',['MP']),[
          [q('Chúng khác phương','They are not parallel'),'Con thử kẻ đường thẳng qua cả ba điểm.','Try drawing one line through all three points.'],
          [q('Chúng ngược hướng','They point opposite ways'),'Từ N, hai đích ở hai phía.','The targets lie on either side of N.'],
          [q('Chúng cùng hướng','They point the same way'),'Chung gốc có buộc hai ngọn nằm trên cùng một tia không?','Must arrows with a common tail lie on the same ray?']
        ],1,q('Hai tia NM và NP đối nhau vì N nằm giữa M và P.','Rays NM and NP are opposite because N lies between M and P.'))},
        {type:'chain',title:q('Khi nào dời được mũi tên?','When can you slide an arrow?'),items:[
          item(equal,'Trượt AB đến C, ngọn vừa khít D. Hai vectơ bằng nhau khi và chỉ khi cùng hướng, cùng độ dài.','Slide AB to C and its tip hits D. Vectors are equal exactly when their directions and lengths match.'),
          item(fig({O:[1,1],X:[7,4,0,1],Y:[5,3,0,1],Z:[9,5]},['OX'],'Y, X, Z lần lượt nằm trên tia OX.','Y, X and Z lie in order on ray OX.',['XZ']),'Từ O, trên tia đã chọn, chỉ có một điểm cách O đúng độ dài cần vẽ.','On the chosen ray from O, only one point is the required distance away.'),
          item(zero,'Đứng yên thì gốc trùng ngọn. Vectơ PP và vectơ QQ đều là vectơ-không, có độ dài 0.','Staying still makes both ends coincide. Vectors PP and QQ are both the zero vector of length 0.')
        ]},
        {type:'callout',kind:'tip',text:q('Theo quy ước, vectơ-không cùng phương và cùng hướng với mọi vectơ.','By convention, the zero vector is parallel to every vector and has the same direction as each one.')},
        {type:'callout',kind:'myth',text:q('Hai kim đồng hồ dài bằng nhau vẫn có thể chỉ hai hướng khác nhau. Chỉ so độ dài thì chưa đủ.','Clock hands of equal length can point different ways. Length alone cannot settle equality.')},
        {type:'check',question:mc('c2','connect',q('Hình chữ nhật EFGH có các đỉnh ghi theo thứ tự quanh hình. Vectơ nào bằng vectơ FG?','Rectangle EFGH is labelled in order. Which vector equals vector FG?'),
          fig({E:[1,5],F:[9,5],G:[9,1],H:[1,1]},['FG'],'E, F ở trên H, G.','E and F are above H and G.',['EF','GH','HE']),[
          [vec('HE'),'Con đọc từ chữ đầu tới chữ sau.','Read from the first letter to the second.'],
          [vec('EF'),'Con so phương của hai cạnh kề.','Compare the directions of adjacent sides.'],
          [vec('EH'),'Hai cạnh đối dài bằng nhau và đều được đọc từ trên xuống.','Both opposite sides have equal length and run downwards here.']
        ],2,q('Dời gốc F tới E mà không xoay, ngọn G đến H.','Slide F to E without turning and G lands on H.'))}
      ]},
      summary:{figure:map([[opposite,'Cùng phương, ngược hướng','Parallel, opposite ways'],[parallel,'Cùng hướng, khác độ dài','Same direction, unequal lengths'],[equal,'Trùng khít khi trượt','Match after sliding'],[zero,'Gốc trùng ngọn','Tail meets head']],'So hướng rồi so độ dài. Hai điểm đứng yên biểu diễn cùng vectơ-không.','Compare directions and lengths. Both stationary points represent the zero vector.'),
        keyPoints:[item(route,'Đọc từ gốc đến ngọn.','Read from tail to head.'),item(parallel,'Cùng hướng chưa chắc dài bằng nhau.','Same direction need not mean equal length.'),item(equal,'Cùng hướng và cùng độ dài thì bằng nhau.','Matching direction and length mean equal vectors.'),item(zero,'Vectơ-không có độ dài bằng 0.','The zero vector has length 0.')],links:[{lesson:'p10-displacement-velocity',note:q('Độ dịch chuyển trong Vật lí 10 là một vectơ: có gốc, ngọn, hướng và độ dài.','Displacement in grade 10 physics is a vector with a start, a tip, a direction and a length.')}]},
      practice:{questions:[
        mc('p1','find-error',q('An nói hai đường chéo của hình vuông dài bằng nhau nên vectơ AC bằng vectơ BD. Hình vẽ bác bỏ điều nào?','An says equal diagonals in a square make vectors AC and BD equal. Which claim does the figure disprove?'),
          fig({A:[2,6],B:[8,6],C:[8,0],D:[2,0]},['AC','BD'],'Hai đường chéo của hình vuông ABCD.','Both diagonals of square ABCD.',['AB','BC','CD','DA']),[
          [q('Hai vectơ AC và BD cùng phương','Vectors AC and BD are parallel'),'Chúng cắt nhau vuông góc tại tâm.','They cross at right angles at the centre.'],
          [q('Hai đường chéo bằng nhau','The diagonals are equal in length'),'Thử xoay hình vuông một phần tư vòng quanh tâm.','Try a quarter turn about the centre.'],
          [q('Hai đường chéo chung trung điểm','The diagonals share a midpoint'),'Con xem tâm hình vuông chia mỗi đường chéo thế nào.','Check how the centre divides each diagonal.']
        ],0,q('Hai đường chéo vuông góc nên hai vectơ không thể cùng hướng.','Perpendicular diagonals cannot give vectors pointing the same way.')),
        mc('p2','what-if',q('Nếu kéo ngọn K ra xa gốc I trên tia IK, đặc điểm nào của vectơ IK thay đổi?','If K moves farther from I along ray IK, which property of vector IK changes?'),
          fig({I:[1,2],K:[5,2,0,-1],L:[9,2]},['IK'],'K có thể trượt về phía L.','K can slide towards L.',['KL']),[
          [q('Hướng của vectơ','Its direction'),'Ngọn có đi qua gốc sang phía bên kia không?','Does the head cross the tail?'],
          [q('Giá của vectơ','Its line of action'),'Hai vị trí của K có nằm trên cùng đường thẳng qua I không?','Are both positions on one line through I?'],
          [q('Độ dài của vectơ','Its length'),'Khoảng cách từ I tới K tăng lên.','The distance from I to K increases.']
        ],2,q('Trượt ngọn ra xa trên cùng một tia giữ nguyên hướng nhưng làm mũi tên dài ra.','Moving the tip farther along the ray keeps the direction and increases the length.')),
        mc('p3','explain',q('R và S là hai điểm khác nhau. Cặp nào gồm hai vectơ bằng nhau?','R and S are distinct. Which pair consists of equal vectors?'),
          fig({R:[2,2],S:[8,4]},[],'Hai điểm riêng biệt R và S.','Two distinct points R and S.'),[
          [q('RS và SR','RS and SR'),'Con xem điểm nào là gốc ở mỗi lượt.','Check which point comes first each time.'],
          [q('RR và SS','RR and SS'),'Cả hai đều biểu diễn đứng yên.','Both represent staying still.'],
          [q('SR và SS','SR and SS'),'Con so khoảng cách giữa hai đầu của từng vectơ.','Compare the distances between the endpoints.']
        ],1,q('Mọi vectơ có gốc trùng ngọn đều bằng vectơ-không.','Any vector with coincident ends equals the zero vector.')),
        {id:prefix+'p4',kind:'compute',type:'numeric',prompt:q('Từ T đến V, con sang phải 4 ô và lên 3 ô. Mỗi cạnh ô dài 7 cm. Vectơ TV dài bao nhiêu xăng-ti-mét?','From T to V move 4 squares right and 3 up. Each square has side 7 cm. How long is vector TV in centimetres?'),
          figure:fig({T:[3,1],V:[7,4],J:[7,1]},['TV'],'TJ nằm ngang, JV thẳng đứng.','TJ is horizontal and JV vertical.',['TJ','JV']),
          unit:q('cm','cm'),answer:35,tolerance:0,wrongFeedback:q('Con tìm cạnh huyền theo ô rồi đổi ra xăng-ti-mét.','Find the hypotenuse in grid units, then convert to centimetres.'),
          commonErrors:[{value:49,feedback:q('Cộng hai chặng men theo cạnh ô có cho khoảng cách thẳng không?','Does adding the two legs give the straight distance?')}],
          explain:q('TV dài √(4² + 3²) = 5 cạnh ô, tức 5 · 7 = 35 cm.','TV spans √(4² + 3²) = 5 grid units, so its length is 5 · 7 = 35 cm.')},
        {id:prefix+'p5',type:'order',kind:'explain',prompt:q('Con dùng thước và compa để dựng vectơ gốc O bằng vectơ KL khác vectơ-không. Các bước sau theo thứ tự nào?','Use a ruler and compasses to copy nonzero vector KL from O. In what order do these steps go?'),
          figure:fig({K:[1,4],L:[6,6],O:[4,1,-1]},['KL'],'Điểm O nằm ngoài giá của vectơ KL.','O is off the line through K and L.'),
          items:[option(q('Qua O, kẻ đường thẳng song song với KL.','Draw a line through O parallel to KL.')),option(q('Trên đường vừa kẻ, chọn tia từ O cùng hướng với vectơ KL.','On that line choose the ray from O pointing along vector KL.')),option(q('Dùng compa lấy điểm trên tia vừa chọn cách O một đoạn KL.','Mark a point at distance KL from O on the chosen ray.'))],
          wrongFeedback:q('Muốn chọn một tia trên đường vừa kẻ, con cần có gì trước?','What must exist before you can select a ray on the new line?'),
          explain:q('Đường thẳng cho phương, tia cho hướng, compa giúp con lấy đúng độ dài.','The line fixes the slope, the ray sets the direction and the compasses copy the length.')},
        mc('p6','connect',q('Trong tam giác XYZ, M và N lần lượt là trung điểm của XY và XZ. Vectơ MN bằng vectơ nào nếu I là trung điểm của YZ?','In triangle XYZ, M and N are midpoints of XY and XZ. I is the midpoint of YZ. Which vector equals vector MN?'),
          fig({X:[5,6,1],Y:[1,0],Z:[9,0],M:[3,3],N:[7,3],I:[5,0,0,-1]},['MN'],'M, N nằm trên hai cạnh bên, I nằm trên đáy.','M and N lie on the sloping sides and I on the base.',['XY','XZ','YZ']),[
          [vec('YI'),'Đường trung bình dài bằng nửa đáy và chiều từ M đến N trùng chiều từ Y đến I.','The midsegment spans half the base and points from left to right like YI.'],
          [vec('ZY'),'Con so cả chiều lẫn độ dài với đường trung bình.','Compare both direction and length with the midsegment.'],
          [vec('IY'),'Con nhìn xem từ I về Y thì đi về phía nào.','Which way do you go from I to Y?']
        ],0,q('MN song song với YZ và dài bằng nửa YZ. YI cũng dài bằng nửa YZ và cùng hướng với MN.','MN is parallel to YZ and half as long. YI has that length and points the same way as MN.'))
      ]},
      apply:{intro:q('Con thử đọc mũi tên trên bản đồ và bàn cờ.','Try reading arrows on maps and chessboards.'),questions:[
        mc('a1','real-world',q('Giả sử bản đồ gió dùng cùng một tỉ lệ. Mũi tên chỉ về nơi gió thổi tới, độ dài biểu thị tốc độ. Hai trạm báo gì?','Suppose a wind map uses one scale. Arrows point where the wind goes and length shows speed. What do the two stations report?'),
          fig({U:[2,1],V:[5,4],P:[8,5],Q:[6,3,0,1]},['UV','PQ'],'Tại U gió đi ba ô sang phải và ba ô lên. Tại P gió đi hai ô sang trái và hai ô xuống.','At U the arrow goes three right and three up. At P it goes two left and two down.'),[
          [q('Gió cùng hướng, U mạnh hơn','Same direction, stronger at U'),'Con nhìn đầu nhọn, đừng chỉ so độ nghiêng.','Check the tips as well as the slopes.'],
          [q('Gió ngược hướng, P mạnh hơn','Opposite winds, stronger at P'),'Con đếm số ô theo từng chiều ở hai trạm.','Count the squares along each axis at both stations.'],
          [q('Gió ngược hướng, U mạnh hơn','Opposite winds, stronger at U'),'Mũi tên ở U dài hơn và chỉ ngược chiều mũi tên ở P.','The longer arrow at U points against the arrow at P.']
        ],2,q('So đầu mũi tên để biết chiều gió, so độ dài theo cùng tỉ lệ để biết nơi gió mạnh hơn.','Compare arrowheads for direction and lengths on one scale for speed.')),
        mc('a2','real-world',q('Trên bàn cờ, mã vừa đi từ A đến B. Từ C, mã đi đến điểm nào để lặp lại đúng vectơ vừa đi? Giả sử các ô đích đều trống.','A knight moved from A to B. From C, where can it repeat that exact vector? Assume all target squares are empty.'),
          fig({A:[1,3],B:[3,4,0,-1],C:[6,3,0,1],D:[4,4,0,1],E:[8,4],F:[7,5,0,-1]},['AB'],'Tâm ô là nút lưới. Từ C, D ở trái hai lên một, E phải hai lên một, F phải một lên hai. AB sang phải hai lên một.','Nodes mark square centres. From C, D is two left and one up, E two right and one up, F one right and two up. AB goes two right and one up.'),[
          [q('Đến ô D','Square D'),'Con kiểm tra chiều ngang của nước đi.','Check the horizontal direction.'],
          [q('Đến ô E','Square E'),'Cả hai lần đều sang phải hai ô và lên một ô.','Both moves go two right and one up.'],
          [q('Đến ô F','Square F'),'Đổi số ô ngang và dọc có giữ được độ nghiêng không?','Does swapping the horizontal and vertical counts keep the slope?']
        ],1,q('Các nước mã đều dài như nhau. Muốn lặp đúng vectơ, con phải giữ cả hướng.','Knight moves have equal length. Repeating a vector also requires the same direction.')),
        {id:prefix+'a3',type:'open',kind:'explain',prompt:q('Giả sử bản đồ có mỗi cạnh ô ứng với 20 m. Bạn nói đi từ nhà H tới thư viện T dài 120 m vì đi men theo đường. Con giải thích thế nào về độ dài vectơ HT?','Suppose each grid edge represents 20 m. A friend walks 120 m along the streets from home H to library T. How would you explain the length of vector HT?'),
          figure:fig({H:[2,1],T:[5,4,1],K:[5,1]},['HT'],'Đường đi qua K sang phải ba ô rồi lên ba ô.','The route via K goes three squares right and three up.',['HK','KT']),
          points:[q('Phân biệt đường qua K với đoạn thẳng HT.','Distinguish the route via K from segment HT.'),q('Dùng hai cạnh góc vuông và tỉ lệ bản đồ để tính HT.','Use the two legs and the map scale to calculate HT.')],
          model:q('Đường qua K dài 120 m. Vectơ HT chỉ nối hai đầu. Mỗi cạnh góc vuông dài 3 · 20 = 60 m nên HT = √(60² + 60²) = 60√2 m.','The route via K is 120 m. Vector HT joins the endpoints directly. Each leg is 3 · 20 = 60 m, so HT = √(60² + 60²) = 60√2 m.'),
          explain:q('Đường đi có thể vòng, còn độ dài vectơ chỉ phụ thuộc hai đầu.','A route may bend. Vector length depends only on the endpoints.')}
      ],mission:q('Con vẽ hai nước mã bằng nhau trên giấy ô vuông rồi trượt giấy can để kiểm tra.','Draw two equal knight moves on squared paper and slide tracing paper to check.')},
      review:{cards:[
        review(1,q('Đọc vectơ AB từ đâu?','Where does vector AB start?'),q('Từ gốc A tới ngọn B.','At A, pointing to B.')),
        review(2,q('Hai vectơ khác vectơ-không cùng phương khi nào?','When are two nonzero vectors parallel?'),q('Khi giá của chúng song song hoặc trùng nhau.','When their lines are parallel or coincide.')),
        review(3,q('Vì sao cùng phương chưa chắc cùng hướng?','Why can parallel vectors point different ways?'),q('Trên cùng một đường thẳng, con có thể đi theo hai chiều.','You can travel either way along a line.')),
        review(4,q('Khi nào trượt được hai mũi tên trùng khít?','When can two arrows match by sliding?'),q('Khi chúng cùng hướng và dài bằng nhau.','When direction and length both match.')),
        review(5,q('Nếu điểm đầu trùng điểm cuối thì sao?','What if both endpoints coincide?'),q('Con có vectơ-không, dài 0.','You get the zero vector of length 0.'))
      ]}
    }
  });
})(typeof window!=='undefined'?window:globalThis);
