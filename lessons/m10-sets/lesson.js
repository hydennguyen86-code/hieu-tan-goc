/* Nguồn tham khảo: phạm vi Kết nối tri thức, Toán 10 tập một, Chương I (manifest nội bộ, 27/12/2026).
 * Mẫu cấu trúc HTG p8-bike-gears v1. Tự soạn câu hỏi, tự vẽ SVG, tình huống giả sử.
 * Dùng kỹ năng đã gắn sẵn. Không dùng câu sinh, PhET hay học liệu ngoài vì cần lập luận theo từng hình. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg;
  function q(vi,en) { return {vi:vi,en:en}; }
  function t(x,y,v,e) { return S.t(x,y,String(v),e || String(v),{size:23,weight:700,fill:'#153758'}); }
  function fig(inner,h,vi,en) { return {svg:S.card(inner,h),alt:q(vi,en)}; }
  function item(f,vi,en) { return {svg:f.svg,alt:f.alt,text:q(vi,en)}; }
  function option(text) { return {text:text}; }
  function mc(key,kind,prompt,figure,rows,answer,explain) {
    return {id:prefix+key,type:'mcq',kind:kind,prompt:prompt,figure:figure,explain:explain,
      options:rows.map(function(r,i){var o={text:q(r[0],r[1]),feedback:q(r[2],r[3])}; if(i===answer)o.correct=true; return o;})};
  }
  function review(i,front,back) { return {id:prefix+'r'+i,front:front,back:back}; }
  function tasks() {
    return KL.widgets[id+'/lab'].model.GAMES.map(function(g){
      return {id:g.task,auto:true,text:q('Ở trò “'+g.name.vi+'”, con đoán đúng ngay lần đầu ở 4 câu khác nhau.',
        'In “'+g.name.en+'”, get 4 different cases right on your first try.')};
    });
  }
  var id='m10-sets', prefix='m10st-';
  // Circles of radius 100, centres 120 apart. Their common chord has half-length 80.
  function venn(values,region) {
    var arcs={
      both:'M200,52 A100,100 0 0 1 200,212 A100,100 0 0 1 200,52',
      left:'M200,52 A100,100 0 1 0 200,212 A100,100 0 0 1 200,52',
      right:'M200,52 A100,100 0 1 1 200,212 A100,100 0 0 0 200,52',
      all:'M200,52 A100,100 0 1 0 200,212 A100,100 0 1 0 200,52'
    };
    var s=region?'<path class="region" d="'+arcs[region]+' Z" fill="#fde68a" stroke="#92400e" stroke-width="5"/>':'';
    s+=[140,260].map(function(x,i){
      return '<circle cx="'+x+'" cy="132" r="100" fill="none" stroke="'+(i?'#7e22ce':'#0369a1')+'" stroke-width="3"/>';
    }).join('')+t(62,39,'A')+t(338,39,'B');
    values.forEach(function(v,i){if(v)s+=t(99+i*101,141,v==='Tu'?'Tú':v,v);});
    return s;
  }
  function diagram(values,region,caption,vi,en) {
    return fig(venn(values,region)+t(200,275,caption),302,vi,en);
  }
  function members(values) {
    return values.map(function(n,i){
      var x=(i+0.5)*360/values.length+20;
      return '<circle cx="'+x+'" cy="91" r="31" fill="#cffafe" stroke="#0e7490" stroke-width="2"/>'+t(x,99,n);
    }).join('');
  }
  function list(name,values) {
    return fig(t(200,32,name)+members(values),143,name+' gồm '+values.join(', ')+'.',name+' contains '+values.join(', ')+'.');
  }
  function nested(outer,inner,inside,outside) {
    return fig('<ellipse cx="200" cy="117" rx="185" ry="108" fill="#e0f2fe" stroke="#0369a1" stroke-width="3"/>'+
      '<ellipse cx="142" cy="121" rx="88" ry="62" fill="#fef3c7" stroke="#b45309" stroke-width="3"/>'+
      t(142,99,inner)+t(142,148,inside)+t(288,89,outer)+t(295,148,outside),240,
      inner+' chứa '+inside+', nằm trong '+outer+'. Phần còn lại có '+outside+'.',
      inner+' contains '+inside+' and lies inside '+outer+'. The rest contains '+outside+'.');
  }
  // Use one scale for all intervals in a figure.
  function axis(rows,vi,en) {
    var min=Math.min.apply(null,rows.map(function(r){return r[0];}));
    var max=Math.max.apply(null,rows.map(function(r){return r[1];}));
    function x(n){return 62+276*(n-min)/(max-min);}
    return fig(rows.map(function(r,i){
      var y=80+i*146, color=i?'#7e22ce':'#0369a1';
      var s=t(200,y-43,r[4])+S.arrow(19,y,381,y,'#64748b',3)+
        '<path class="segment" d="M'+x(r[0])+','+y+' H'+x(r[1])+'" stroke="'+color+'" stroke-width="8"/>';
      [0,1].forEach(function(j){
        s+='<circle class="end" cx="'+x(r[j])+'" cy="'+y+'" r="10" stroke="'+color+'" stroke-width="4" fill="'+(r[j+2]?color:'#fff')+'"/>'+t(x(r[j]),y+47,r[j]);
      });
      return s;
    }).join(''),146*rows.length,vi,en);
  }
  var clubs=fig(venn(['An','Vy','Tu'])+t(200,275,'Vẽ và cờ vua','Art and chess'),316,
    'An chỉ học vẽ, Vy học cả hai, Tú chỉ chơi cờ vua.', 'An takes art only, Vy does both, Tu plays chess only.');
  var entry=list('A',[2,4,6]);
  var build=fig(members([2,4,6])+t(200,33,'A = {2, 4, 6}')+t(200,162,'A = {2k | k ∈ ℤ, 1 ≤ k ≤ 3}'),190,
    'Ba số 2, 4, 6 cũng là các số 2k với k nguyên từ 1 đến 3.', 'The numbers 2, 4, 6 are twice the integers from 1 through 3.');
  var sub=nested('A','C','2, 4','6');
  var empty=fig('<ellipse cx="200" cy="102" rx="148" ry="56" fill="#f0fdfa" stroke="#0f766e" stroke-width="3"/>'+t(200,34,'x ∈ ℝ, x² = −1')+t(200,206,'∅'),232,
    'Không có số thực nào bình phương bằng −1.','No real number squares to −1.');
  var data=['2','4','9'];
  var intersection=diagram(data,'both','A ∩ B = {4}','Chỉ phần chung chứa 4 được tô đậm.', 'Only the overlap containing 4 is shaded.');
  var union=diagram(data,'all','A ∪ B = {2, 4, 9}','Cả hai vòng chứa 2, 4, 9 được tô.', 'Both circles are shaded, including 2, 4 and 9.');
  var diff=diagram(data,'left','A \\ B = {2}','Vùng chỉ thuộc A chứa 2.', 'Only 2 is in A alone.');
  var complement=nested('U','A','2, 4','6, 8');
  var count=diagram(['5','3','4'],'both','8 + 7 − 3 = 12','Có 5 bạn chỉ ở A, 3 bạn ở cả hai và 4 bạn chỉ ở B.', 'There are 5 in A alone, 3 in both and 4 in B alone.');
  var open=axis([[1,5,0,0,'(1; 5)']], 'Hai đầu 1 và 5 đều rỗng.', 'Both 1 and 5 are open.');
  var closed=axis([[1,5,1,1,'[1; 5]']], 'Hai đầu 1 và 5 đều đặc.', 'Both 1 and 5 are filled.');
  var half=axis([[1,5,1,0,'[1; 5)'],[1,5,0,1,'(1; 5]']], 'Hai nửa khoảng lấy hai đầu mút khác nhau.', 'The two half-open intervals include opposite endpoints.');
  var map=fig(t(200,36,'Giữ phần nào?', 'Which region stays?')+'<g transform="translate(0 55)">'+venn(['A \\ B','A∩B','B \\ A'],'both')+'</g>'+
    t(200,333,'Cả ba vùng','All three regions')+S.arrow(200,375,200,409)+t(200,448,'A ∪ B')+t(200,500,'n(A) + n(B) − n(A ∩ B)')+
    t(200,558,'Trên trục số','On a number line')+t(200,634,'●  [  ]      ○  (  )'),662,
    'Giữa là giao, hai bên là hai hiệu. Hợp gồm cả ba vùng nên phải trừ phần đếm lặp. Chấm đặc lấy đầu mút, vòng rỗng bỏ đầu mút.',
    'The intersection lies between the two differences. Their union includes all three regions, counting the overlap once. Filled endpoints are included and open ones excluded.');
  KL.registerLesson({
    id:id,version:1,minutes:35,
    summary:q('Một bạn tham gia hai câu lạc bộ. Làm sao phát đủ áo cho cả hai câu lạc bộ mà không tính bạn ấy hai lần?', 'One student belongs to two clubs. How can you give everyone a shirt without counting that student twice?'),
    terms:[q('tập hợp','set'),q('phần tử','element'),q('tập rỗng','empty set'),q('tập con','subset'),q('giao','intersection'),q('hợp','union'),q('hiệu','difference'),q('phần bù','complement'),q('biểu đồ Ven','Venn diagram'),q('khoảng','open interval'),q('đoạn','closed interval'),q('nửa khoảng','half-open interval')],
    videos:[
      {kind:'video',lang:'vi',source:'Tuyensinh247 - Học trực tuyến',verified:'2026-12-27',title:q('Tập hợp và các phép toán trong tập hợp','Sets and set operations (Vietnamese)'),url:'https://www.youtube.com/watch?v=f5Gindeal6A'},
      {kind:'video',lang:'en',source:'Math Problems Solved Craig Faulhaber',verified:'2026-12-27',title:q('Biểu đồ Ven và các phép toán tập hợp (tiếng Anh)','Venn Diagrams and Set Operations (Union, Intersection, Complement, etc)'),url:'https://www.youtube.com/watch?v=80YhRNQ6cM4'}
    ],
    steps:{
      hook:{scenario:q('Giả sử An và Vy ở câu lạc bộ vẽ, Vy và Tú ở câu lạc bộ cờ vua. Trường phát mỗi bạn một áo.', 'Suppose An and Vy join art, and Vy and Tu join chess. Each student gets one shirt.'),figure:clubs,
        prompt:q('Con lấy mấy áo cho hai câu lạc bộ?', 'How many shirts do you need for both clubs?'),
        options:[q('4 áo','4 shirts'),q('2 áo','2 shirts'),q('3 áo','3 shirts')].map(option),answer:2,
        reveal:q('Hai danh sách đều có Vy, nhưng Vy chỉ nhận một áo. Con đếm An, Vy và Tú mỗi bạn một lần.', 'Vy appears on both lists but gets one shirt. Count An, Vy and Tu once each.')},
      explore:{intro:q('Con đếm bạn trên biểu đồ Ven, rồi thử chọn số trên trục. Đoán sai thì con thử câu khác trước khi quay lại.', 'Count students on a Venn diagram, then pick numbers on a line. After a miss, try another case before returning.'),widget:id+'/lab',tasks:tasks()},
      why:{blocks:[
        {type:'chain',title:q('Một số hay cả một nhóm?', 'One number or a whole group?'),items:[
          item(entry,'Mỗi số trong tập hợp A là một phần tử. Ta viết 2 ∈ A và 5 ∉ A.', 'Each number in A is an element. Write 2 ∈ A and 5 ∉ A.'),
          item(build,'Con có thể liệt kê phần tử hoặc nêu tính chất đặc trưng. Đổi thứ tự không làm đổi tập hợp.', 'List the elements or give a defining property. Changing the order does not change the set.'),
          item(sub,'Mọi phần tử của C đều thuộc A nên C là tập con của A, viết C ⊂ A.', 'Every element of C belongs to A, so C is a subset of A, written C ⊂ A.'),
          item(empty,'Bình phương số thực không âm. Tập nghiệm của x² = −1 trong ℝ không có phần tử, gọi là tập rỗng.', 'Real squares are nonnegative. The equation x² = −1 has no real solutions, so its real solution set is empty.')
        ]},
        {type:'text',text:q('Ta dùng ⊂ theo nghĩa có thể bằng nhau. Mọi tập đều chứa ∅ như một tập con. A = B khi và chỉ khi A ⊂ B và B ⊂ A.', 'Here ⊂ allows equality. The empty set is a subset of every set. A = B if and only if A ⊂ B and B ⊂ A.')},
        {type:'callout',kind:'myth',text:q('2 là một số, còn {2} là tập chỉ có một phần tử. Với A ở trên, ta viết 2 ∈ A nhưng {2} ⊂ A.', 'The number 2 and the singleton {2} differ. For A above, write 2 ∈ A but {2} ⊂ A.')},
        {type:'check',question:mc('c1','connect',q('Cho H = {11, 13, 17}. Mệnh đề nào đúng?', 'Let H = {11, 13, 17}. Which proposition is true?'),list('H',[11,13,17]),[
          ['{11} ∈ H','{11} ∈ H','Danh sách có ghi cả cặp ngoặc nhọn quanh 11 không?', 'Are there braces around 11 in the list?'],
          ['{13} ⊂ H','{13} ⊂ H','Phần tử duy nhất của tập bên trái có trong H.', 'The only element of the set on the left belongs to H.'],
          ['17 ⊂ H','17 ⊂ H','Bên trái dấu tập con phải là loại đối tượng nào?', 'What kind of object goes on the left of a subset symbol?']
        ],1,q('Con kiểm tra từng phần tử của tập bên trái như khi xét mệnh đề có chữ “mọi”.', 'Check every element on the left, as for a statement with “every”.'))},
        {type:'chain',title:q('Cùng một biểu đồ, chọn phần nào?', 'Which part of the same diagram do we keep?'),items:[
          item(intersection,'Biểu đồ Ven dùng mỗi vòng cho một tập. Giao A ∩ B giữ các phần tử thuộc cả hai.', 'Each circle represents a set. The intersection A ∩ B keeps elements in both.'),
          item(union,'Hợp A ∪ B giữ phần tử thuộc ít nhất một tập. Số 4 chỉ viết một lần.', 'The union A ∪ B keeps elements in at least one set. Write 4 only once.'),
          item(diff,'Hiệu A \\ B giữ phần thuộc A mà không thuộc B. Đổi chiều thì chỉ còn 9.', 'The difference A \\ B keeps elements of A outside B. Reverse the order and only 9 remains.'),
          item(complement,'Nếu A ⊂ U, phần bù của A trong U là U \\ A. Ở đây còn 6 và 8.', 'For A ⊂ U, its complement in U is U \\ A. Here 6 and 8 remain.'),
          item(count,'Giả sử A có 8 bạn, B có 7 bạn. Cộng lại, con đếm 3 bạn ở giữa hai lần.', 'Suppose A has 8 students and B has 7. Adding counts the 3 in the middle twice.')
        ]},
        {type:'callout',kind:'myth',text:q('Với hai tập hữu hạn, n(A) là số phần tử của A. Trừ một lần phần đếm lặp, ta có n(A ∪ B) = n(A) + n(B) − n(A ∩ B).','For finite sets, n(A) counts the elements of A. Subtract the repeated count once to get n(A ∪ B) = n(A) + n(B) − n(A ∩ B).')},
        {type:'chain',title:q('Lấy hay bỏ đầu mút?', 'Include or exclude the endpoints?'),items:[
          item(open,'Khoảng (1; 5) gồm các số thực x thỏa 1 < x < 5. Hai vòng rỗng loại hai đầu.', 'The interval (1; 5) contains the real numbers with 1 < x < 5. Open circles exclude both endpoints.'),
          item(closed,'Đoạn [1; 5] ứng với 1 ≤ x ≤ 5. Có dấu bằng nên hai đầu đều là chấm đặc.', 'The closed interval [1; 5] means 1 ≤ x ≤ 5. Equality includes both endpoints.'),
          item(half,'Nửa khoảng chỉ lấy một đầu. [1; 5) lấy 1, còn (1; 5] lấy 5.', 'A half-open interval includes just one endpoint. [1; 5) includes 1, while (1; 5] includes 5.')
        ]},
        {type:'callout',kind:'myth',text:q('Ở đầu mút chung, con xét riêng từng tập. Giao đòi cả hai cùng lấy, còn hợp chỉ cần một tập lấy.', 'At a shared endpoint, test each set. Intersection requires both to include it, union just one.')},
        {type:'text',text:q('Nếu trục số kéo dài mãi về một phía, con dùng ngoặc tròn ở vô cực. Chẳng hạn, [5; +∞) gồm mọi x ≥ 5, còn (−∞; 5) gồm mọi x < 5.', 'Use a round bracket at infinity. For example, [5; +∞) contains all x ≥ 5, and (−∞; 5) contains all x < 5.')},
        {type:'check',question:mc('c2','predict',q('Hai đoạn [−9; 7] và [7; 12] có giao là tập nào?', 'What is the intersection of [−9; 7] and [7; 12]?'),
          axis([[-9,7,1,1,'A'],[7,12,1,1,'B']],'Hai đoạn trên cùng thang đo, đầu mút chung là 7.', 'Two segments on the same scale meet at 7.'),[
          ['∅','∅','Hai đầu chạm nhau là chấm đặc hay vòng rỗng?', 'Are the touching ends filled or open?'],
          ['[−9; 12]','[−9; 12]','Thử một số ở đầu trái xem có thuộc cả hai không.', 'Test whether the far left endpoint lies in both.'],
          ['{7}','{7}','Cả hai đoạn cùng lấy đầu mút chung và không chung điểm nào khác.', 'Both include the meeting point and share no other point.']
        ],2,q('Một điểm cũng tạo thành một tập hợp có một phần tử.', 'Even one point forms a singleton set.'))}
      ]},
      summary:{figure:map,keyPoints:[
        item(sub,'Nếu C ⊂ A, mọi phần tử của C đều thuộc A.', 'If C ⊂ A, every element of C belongs to A.'),
        item(intersection,'Giao lấy phần chung.', 'Intersection keeps the overlap.'),
        item(union,'Hợp tính mỗi phần tử một lần.', 'Union counts each element once.'),
        item(diff,'Hiệu giữ phần riêng của tập đứng trước.', 'Difference keeps only the part unique to the first set.'),
        item(half,'Ngoặc vuông lấy đầu mút, ngoặc tròn bỏ đầu mút.', 'Square brackets include endpoints, round brackets exclude them.')
      ],links:[{lesson:'m10-propositions',note:q('Muốn kiểm tra A ⊂ B, con xét mệnh đề “Với mọi x, nếu x ∈ A thì x ∈ B”.', 'To test A ⊂ B, check “For every x, if x ∈ A then x ∈ B”.')}]},
      practice:{questions:[
        mc('p1','connect',q('Cho E = {x ∈ ℤ | 20 < x < 21}. E bằng tập nào?', 'Let E = {x ∈ ℤ | 20 < x < 21}. Which set equals E?'),
          axis([[20,21,0,0,'20 < x < 21']],'Khoảng giữa hai số nguyên liên tiếp.', 'An open interval between consecutive integers.'),[
          ['Tập rỗng ∅','The empty set ∅','Không có số nguyên nào nằm hẳn giữa hai số nguyên liên tiếp.', 'No integer lies strictly between consecutive integers.'],
          ['Tập {20, 21}','The set {20, 21}','Hai dấu bất đẳng thức có cho phép bằng không?', 'Do the inequalities allow equality?'],
          ['Tập {∅}','The set {∅}','Cặp ngoặc nhọn bên ngoài đang chứa đối tượng nào?', 'What object is inside the outer braces?']
        ],0,q('Tập rỗng không có phần tử. Tập {∅} có một phần tử là chính tập rỗng.', 'The empty set has no elements. The set {∅} has one element, the empty set itself.')),
        mc('p2','find-error',q('A = {14, 18}, B = {18, 25}. Huy viết A \\ B = {25}. Huy vừa tìm tập nào?', 'A = {14, 18}, B = {18, 25}. Huy writes A \\ B = {25}. Which set did he actually find?'),
          diagram(['14','18','25'],null,'A \\ B = ?','Hai vòng A và B có chung 18.', 'Circles A and B share 18.'),[
          [ 'Hợp của A và B','Union of A and B','Hợp có bỏ phần chung không?', 'Does a union discard the overlap?'],
          ['Giao của A và B','Intersection of A and B','25 có xuất hiện ở cả hai danh sách không?', 'Is 25 on both lists?'],
          ['A trừ B','A minus B','Con kiểm tra xem 25 thuộc A không.', 'Check whether 25 belongs to A.'],
          ['B trừ A','B minus A','25 chỉ có ở B nên Huy đã đổi chiều.', 'Only B contains 25, so Huy reversed the order.']
        ],3,q('Bắt đầu từ A rồi bỏ 18, ta được A \\ B = {14}.', 'Start with A and remove 18 to get A \\ B = {14}.')),
        mc('p3','what-if',q('Giữ D = {31, 32}. Nếu mở rộng U từ {31, 32, 33} thành {31, 32, 33, 34}, phần bù mới của D trong U là gì?', 'Keep D = {31, 32}. If U grows from {31, 32, 33} to {31, 32, 33, 34}, what is the new complement of D in U?'),
          list('U',[31,32,33,34]),[
          ['{31, 32}','{31, 32}','Con đang giữ lại hay bỏ các phần tử của D?', 'Did you keep or remove the elements of D?'],
          ['{33, 34}','{33, 34}','Hai số này thuộc U mới và đều nằm ngoài D.', 'Both belong to the new U and lie outside D.'],
          ['{33}','{33}','Phần tử vừa thêm có thuộc D không?', 'Does the added element belong to D?']
        ],1,q('Phần bù phụ thuộc vào tập đang xét. Khi U rộng hơn, phần bù có thể rộng hơn.', 'The complement depends on the universe. Enlarging it can enlarge the complement.')),
        {id:prefix+'p4',type:'numeric',kind:'compute',prompt:q('Giả sử 27 bạn tập bóng rổ, 16 bạn tập cầu lông, trong đó 9 bạn tập cả hai. Có bao nhiêu bạn tập ít nhất một môn?', 'Suppose 27 students play basketball, 16 play badminton and 9 play both. How many play at least one sport?'),
          figure:diagram(['?','9','?'],null,'n(A) = 27   n(B) = 16','Hai nhóm có 9 bạn chung.', 'The groups overlap by 9 students.'),
          answer:34,tolerance:0,unit:q('bạn','students'),hint:q('Con thử ghi số bạn chỉ tập từng môn vào hai phần ngoài.', 'Try filling in the two single-sport regions.'),
          commonErrors:[{value:43,feedback:q('Các bạn tập cả hai xuất hiện mấy lần trong tổng?', 'How often did you count students who play both?')},{value:25,feedback:q('Các bạn tập cả hai có tập ít nhất một môn không?', 'Do students who play both meet the requirement?')}],
          wrongFeedback:q('Con kiểm tra xem mỗi bạn đã được tính đúng một lần chưa.', 'Check whether you counted each person once.'),
          explain:q('Có 27 − 9 = 18 bạn chỉ tập bóng rổ, 16 − 9 = 7 bạn chỉ tập cầu lông. Tổng là 18 + 9 + 7 = 34 bạn.', 'Basketball only gives 27 − 9 = 18, badminton only gives 16 − 9 = 7. The total is 18 + 9 + 7 = 34 students.')},
        {id:prefix+'p5',type:'order',kind:'explain',prompt:q('Bắt đầu từ ℝ, con lần lượt thêm điều kiện x ≥ −8, x < 6, rồi x > −2. Sau mỗi lần, tập còn lại là tập nào? Con xếp theo thứ tự nhé.', 'Start with the reals. Apply x ≥ −8, then x < 6, then x > −2. In what order do the remaining sets appear?'),
          figure:fig(S.arrow(20,60,380,60)+[-8,-2,6].map(function(n){var x=210+18*n;return '<path d="M'+x+',51 v18" stroke="#0369a1" stroke-width="3"/>'+t(x,110,n);}).join(''),138,'Ba mốc −8, −2 và 6.', 'The marks are −8, −2 and 6.'),
          items:['[−8; +∞)','[−8; 6)','(−2; 6)'].map(function(x){return option(q(x,x));}),
          wrongFeedback:q('Sau mỗi bước, các điều kiện trước còn phải đúng không?', 'Must the earlier conditions still hold after each step?'),
          explain:q('Mỗi lần thêm điều kiện là lấy giao. Mốc −2 nằm bên phải −8 và bị loại vì dấu >.', 'Each new condition takes an intersection. The strict inequality excludes −2, which lies to the right of −8.')},
        mc('p6','predict',q('Hợp của (36; 40) và (40; 45] thiếu điểm nào so với (36; 45]?', 'Which point of (36; 45] is missing from the union of (36; 40) and (40; 45]?'),
          axis([[36,40,0,0,'A'],[40,45,0,1,'B']],'Hai tập có chung mốc 40, vẽ bằng hai vòng rỗng.', 'Two open circles mark the boundary at 40.'),[
          ['Điểm 36','Point 36','Tập dùng để so sánh có lấy đầu trái không?', 'Does the reference interval include its left end?'],
          ['Điểm 45','Point 45','Con đọc ngoặc cuối của tập thứ hai.', 'Read the final bracket of the second interval.'],
          ['Điểm 40','Point 40','Không tập nào nhận mốc ở giữa.', 'Neither interval includes the middle boundary.']
        ],2,q('Hợp không tự lấp chỗ trống. Điểm đó phải thuộc ít nhất một tập mới được giữ.', 'A union does not fill gaps. A point must belong to at least one set to stay.'))
      ]},
      apply:{intro:q('Con giúp lớp gửi thư mời và hẹn giờ gặp nhau nhé.', 'Help the class send invitations and choose a meeting time.'),questions:[
        mc('a1','real-world',q('Giả sử nhóm A gồm Lan và Mai. Nhóm B gồm Mai và An. Cần gửi đúng một thư cho mỗi bạn thuộc ít nhất một nhóm. Con chọn danh sách nào?', 'Suppose A has Lan and Mai, and B has Mai and An. Which list sends exactly one invitation to each student in at least one group?'),
          fig(t(200,40,'A')+t(200,87,'Lan và Mai','Lan and Mai')+t(200,146,'B')+t(200,193,'Mai và An','Mai and An'),247,'Hai danh sách có cùng tên Mai.', 'Both lists include Mai.'),[
          ['Lan, Mai, An','Lan, Mai, An','Mỗi người trong hai nhóm xuất hiện đúng một lần.', 'Everyone in the two groups appears once.'],
          ['Lan, Mai, Mai, An','Lan, Mai, Mai, An','Con dò tên nào sẽ nhận hai thư.', 'Look for a name receiving two letters.'],
          ['Lan, An','Lan, An','Bạn sinh hoạt cả hai nhóm có được mời không?', 'Is the student in both groups invited?']
        ],0,q('Danh sách người nhận là hợp của hai nhóm. Con gộp hai danh sách rồi bỏ tên lặp.', 'The mailing list is the union. Merge the lists and remove duplicate names.')),
        mc('a2','real-world',q('Giả sử hôm nay quán A mở cửa trong khung giờ [6; 15), quán B mở trong khung giờ (10; 18]. Khoảng thời gian nào cả hai cùng mở?', 'Suppose cafe A opens for [6; 15) and B for (10; 18] today, in hours. When are both open?'),
          axis([[6,15,1,0,'A'],[10,18,0,1,'B']],'Giờ mở cửa của hai quán trên cùng thang giờ.', 'Both opening schedules use the same time scale.'),[
          ['[10; 15]','[10; 15]','Con kiểm tra riêng từng mốc với quán tương ứng.', 'Check each boundary against the relevant cafe.'],
          ['[6; 18]','[6; 18]','Lúc sáng sớm cả hai đã mở chưa?', 'Are both open early in the morning?'],
          ['[10; 15)','[10; 15)','Đúng lúc 10 giờ, quán B đã mở chưa?', 'Is B open at exactly 10?'],
          ['(10; 15)','(10; 15)','Phải sau 10 giờ và trước 15 giờ mới vào được cả hai quán.', 'Both are open only after 10 and before 15.']
        ],3,q('Lấy giao hai khung giờ. Đầu trái do B quyết định, đầu phải do A quyết định.', 'Intersect the schedules. B sets the lower limit and A the upper limit.')),
        {id:prefix+'a3',type:'open',kind:'explain',prompt:q('Giả sử lớp có 42 bạn, 24 bạn đăng ký hát và 23 bạn đăng ký múa. Lớp trưởng bảo không ai đăng ký cả hai. Con dùng biểu đồ Ven để kiểm tra lời bạn thế nào?', 'Suppose a class of 42 has 24 singers and 23 dancers. The class leader says nobody does both. How can you check this using a Venn diagram?'),
          figure:diagram(['?','?','?'],null,'n(A) = 24   n(B) = 23','Ba vùng của hai nhóm chưa biết số bạn.', 'The three region counts are unknown.'),
          points:[q('So sánh tổng số lượt đăng ký với sĩ số lớp.', 'Compare the number of sign-ups with the class size.'),q('Nêu số bạn ít nhất phải nằm ở vùng chung và giải thích.', 'Explain the minimum number in the overlap.')],
          model:q('Nếu hai vòng không có phần chung thì phải có 24 + 23 = 47 bạn, vượt sĩ số 42. Mỗi bạn ở phần chung làm tổng thừa một lượt. Vậy ít nhất 47 − 42 = 5 bạn đăng ký cả hai. Lớp trưởng nhầm.', 'Disjoint circles would require 24 + 23 = 47 students, more than 42. Each student in both adds one extra sign-up. At least 47 − 42 = 5 students do both, so the claim is false.'),
          explain:q('Nếu có bạn không đăng ký môn nào thì số bạn ở vùng chung còn lớn hơn.', 'If anyone joins neither group, the overlap must be larger.')}
      ],mission:q('Con ghi giờ rảnh của hai người trong nhà rồi đánh dấu phần thời gian cả hai cùng rảnh.', 'Write down two family members’ free times and mark when both are free.')},
      review:{cards:[
        review(1,q('A ⊂ B là mệnh đề nào về phần tử?', 'What does A ⊂ B say about elements?'),q('Với mọi x, nếu x ∈ A thì x ∈ B.', 'For every x, if x ∈ A then x ∈ B.')),
        review(2,q('Khi nào hai tập bằng nhau?', 'When are two sets equal?'),q('Khi chúng có cùng các phần tử, bất kể thứ tự.', 'When they contain the same elements in any order.')),
        review(3,q('Vì sao đếm hợp phải trừ số phần tử của giao?', 'Why subtract the intersection when counting a union?'),q('Cộng hai số phần tử đã tính phần chung hai lần.', 'Adding the sizes counts the overlap twice.')),
        review(4,q('Tìm phần bù của A trong U thế nào?', 'How do you find the complement of A in U?'),q('Giữ các phần tử của U không thuộc A, tức U \\ A.', 'Keep elements in U outside A, giving U \\ A.')),
        review(5,q('Đầu mút nào thuộc (a; b] với a < b?', 'Which endpoint belongs to (a; b] for a < b?'),q('Chỉ b vì a < x ≤ b.', 'Only b, since a < x ≤ b.'))
      ]}
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
