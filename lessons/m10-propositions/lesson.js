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
  var id='m10-propositions', prefix='m10pr-';
  function disk(x,y,n,active) {
    return '<circle cx="'+x+'" cy="'+y+'" r="34" fill="'+(active?'#ffedd5':'#cffafe')+'" stroke="'+(active?'#c2410c':'#0e7490')+'" stroke-width="'+(active?5:2)+'"/>'+t(x,y+8,n);
  }
  function row(xs,y,k) {
    return xs.map(function(n,i){return disk((i+0.5)*400/xs.length,y,n,i===k);}).join('');
  }
  function flow(a,b,label,en,back) {
    return fig(t(200,36,label,en)+t(91,132,a,a==='n chẵn'?'n even':a)+t(309,132,b)+S.arrow(163,121,237,121,'#0369a1')+
      (back?S.arrow(237,145,163,145,'#0369a1'):''),180,label+' · '+a+(back?' ⇔ ':' ⇒ ')+b,en+' · '+(a==='n chẵn'?'n even':a)+(back?' ⇔ ':' ⇒ ')+b);
  }
  function strip(label,en,values,k) {
    return fig(t(200,36,label,en)+row(values,121,k),177,label+' · '+values.join(', '),en+' · '+values.join(', '));
  }
  function line(n,sign) {
    return fig(t(200,39,'x '+sign+' '+n)+S.arrow(27,105,373,105)+
      '<path d="M200,92 V118" stroke="#155e75" stroke-width="4"/>'+t(200,157,n),184,
      'Trục số có mốc '+n+'.','Number line with a tick at '+n+'.');
  }
  var hookFig=fig(t(82,44,'Đạt mốc','Hit target')+t(316,44,'Có quà','Get a gift')+
    '<path d="M42,157 H122 M82,157 V86 L119,102 L82,118" fill="#fbbf24" stroke="#155e75" stroke-width="5"/>'+
    '<rect x="274" y="107" width="84" height="58" rx="5" fill="#0f766e"/><path d="M266,116 H366 M316,107 V165 M316,107 Q264,64 316,107 Q368,64 316,107" stroke="#fbbf24" stroke-width="10" fill="none"/>'+
    S.arrow(149,112,243,112)+t(196,163,'?'),198,'Cờ chỉ mốc điểm và một hộp quà.','A target flag and a gift box.');
  var test=strip('Số nào chẵn?', 'Which numbers are even?', [4,7,8]);
  var variable=fig(t(200,35,'P(x) · x > 5')+row([4,7],97)+t(100,172,'4 > 5  ✗')+t(300,172,'7 > 5  ✓'),200,
    'Thay x bằng 4 thì sai, bằng 7 thì đúng.','The statement is false for 4 and true for 7.');
  var neg=fig(row([4,7,8],56,0)+t(200,137,'∀x ∈ {4, 7, 8}, x > 6  ✗')+t(200,186,'∃x ∈ {4, 7, 8}, x ≤ 6  ✓'),214,
    'Trong ba số, 4 không lớn hơn 6.','Of these numbers, 4 is no greater than 6.');
  var table=fig([['P','Q','P ⇒ Q'],['✓','✓','✓'],['✓','✗','✗'],['✗','✓','✓'],['✗','✗','✓']].map(function(r,i){
    return '<rect x="18" y="'+(12+i*48)+'" width="364" height="44" rx="9" fill="'+(i===2?'#ffedd5':'#e0f2fe')+'"/>'+r.map(function(v,j){return t(80+115*j,42+i*48,v);}).join('');
  }).join(''),260,'Dấu ✓ là đúng, ✗ là sai. Chỉ hàng P đúng, Q sai cho kết quả sai.','A tick means true and a cross means false. Only true P with false Q gives false.');
  var sufficient=flow('n = 4k','n = 2(2k)','k ∈ ℤ','k ∈ ℤ');
  var converse=strip('Chẵn, chia hết cho 4?', 'Even, divisible by 4?', [8,10,12],1);
  var iff=flow('n chẵn','2 ∣ n','n ∈ ℤ','n ∈ ℤ',true);
  var map=fig(t(200,35,'Kiểm tra thế nào?', 'How can we check?')+
    t(200,108,'P(x)')+S.arrow(167,124,101,156)+S.arrow(233,124,299,156)+t(91,194,'∀x P(x)')+t(309,194,'∃x P(x)')+
    t(91,238,'Mọi giá trị','Every value')+t(309,238,'Ít nhất một','At least one')+
    t(200,318,'¬(∀x P(x)) ⇔ ∃x ¬P(x)')+t(200,377,'P ⇒ Q')+t(90,429,'P đủ cho Q','P sufficient')+t(310,429,'Q cần cho P','Q necessary')+t(200,508,'P ⇔ Q  ·  P ⇒ Q và Q ⇒ P','P ⇔ Q  ·  P ⇒ Q and Q ⇒ P'),565,
    'Với mọi giá trị hay ít nhất một? Phủ định đổi ∀ thành ∃. Khi P kéo theo Q, P đủ cho Q và Q cần cho P. Hai chiều cho tương đương.',
    'Every value or at least one? Negation swaps universal for existential. If P implies Q, P is sufficient and Q necessary. Both directions give equivalence.');
  KL.registerLesson({
    id:id,version:1,minutes:35,
    summary:q('Nhận quà có chắc là đã đủ điểm? Con thử đổi chiều một luật chơi rồi tìm cách kiểm tra.', 'Does a gift mean the player reached the target? Reverse a rule and test it.'),
    terms:[q('mệnh đề','proposition'),q('mệnh đề chứa biến','predicate'),q('phủ định','negation'),q('phản ví dụ','counterexample'),q('mệnh đề kéo theo','implication'),q('mệnh đề đảo','converse'),q('tương đương','equivalence'),q('điều kiện cần','necessary condition'),q('điều kiện đủ','sufficient condition')],
    videos:[
      {kind:'video',lang:'vi',source:'OLM.VN',verified:'2026-12-27',title:q('Bài 1: Mệnh đề, phần 1','Lesson 1: Propositions, part 1 (Vietnamese)'),url:'https://www.youtube.com/watch?v=1FLv84gJNyY'},
      {kind:'video',lang:'en',source:'The Organic Chemistry Tutor',verified:'2026-12-27',title:q('Mệnh đề kéo theo, đảo và tương đương (tiếng Anh)','Converse, Inverse, & Contrapositive - Conditional & Biconditional Statements, Logic, Geometry'),url:'https://www.youtube.com/watch?v=TCBu8PD4Lls'}
    ],
    steps:{
      hook:{
        scenario:q('Giả sử ở hội chợ trường, ai ném bóng đủ điểm đều được quà. Con thấy Hà cầm quà vừa nhận từ trò này.', 'Suppose everyone who reaches the target in a school fair ball toss gets a gift. Ha just received one.'),
        figure:hookFig,prompt:q('Hà có đạt mốc điểm không?', 'Did Ha reach the target?'),
        options:[q('Chắc chắn có','Definitely yes'),q('Chưa biết','Cannot tell yet'),q('Chắc chắn không','Definitely no')].map(option),answer:1,
        reveal:q('Luật hứa tặng quà cho người đủ điểm. Ban tổ chức vẫn có thể tặng quà khuyến khích cho người chưa đủ điểm.', 'The rule promises a gift to anyone reaching the target. Others might get a consolation gift.')
      },
      explore:{intro:q('Con chọn trò, chọn câu rồi đoán. Nếu đoán sai, con thử câu khác trước khi quay lại.', 'Pick a game and a case, then guess. After a miss, try another case before returning.'),widget:id+'/lab',tasks:tasks()},
      why:{blocks:[
        {type:'chain',title:q('Câu nào có thể xét đúng, sai?', 'Which sentences can be true or false?'),items:[
          item(test,'“Số nào chẵn?” chỉ hỏi. “7 chẵn” là mệnh đề toán học vì có thể kết luận câu ấy sai.', '“Which numbers are even?” asks a question. “7 is even” is a mathematical proposition because we can judge it false.'),
          item(variable,'“x > 5” là mệnh đề chứa biến. Với x là số thực, con thay từng giá trị để xét.', '“x > 5” is a predicate. Substitute real numbers for x to test it.')
        ]},
        {type:'text',text:q('Mệnh đề là câu khẳng định hoặc đúng hoặc sai, không thể vừa đúng vừa sai. Lời yêu cầu như “Con chọn thẻ đi!” không phải mệnh đề.', 'A proposition is a statement that is either true or false, never both. A command like “Pick a card!” is not a proposition.')},
        {type:'check',question:mc('c1','explain',q('Câu nào là mệnh đề dù kết quả tính có thể sai?', 'Which is a proposition even if the calculation is wrong?'),strip('Tổng hai số','Sum of two numbers',[17,26]),[
          ['17 + 26 bằng mấy?', 'What is 17 + 26?', 'Câu hỏi có khẳng định điều gì không?', 'Does a question assert anything?'],
          ['Hãy tính 17 + 26.', 'Please add 17 and 26.', 'Con đang được giao làm gì?', 'What are you being asked to do?'],
          ['17 + 26 bằng 44.', '17 plus 26 is 44.', 'Tổng là 43 nên lời khẳng định này sai.', 'The sum is 43, so the statement is false.']
        ],2,q('Một khẳng định sai vẫn là mệnh đề.', 'A false statement is still a proposition.'))},
        {type:'chain',title:q('Khi nào bác bỏ được chữ “mọi”?','How can you disprove “every”?'),items:[
          item(strip('Lớn hơn 6?', 'Greater than 6?', [4,7,8],0),'Như ở trò thẻ số, chỉ cần tìm một số trái với lời khẳng định. Đó là phản ví dụ.', 'As in the card game, one number that breaks the rule is enough. It is a counterexample.'),
          item(neg,'∀ nghĩa là “với mọi”, ∃ là “có ít nhất một”. Số 4 làm câu trên sai, câu dưới đúng.', '∀ means “for every”, ∃ means “there exists”. The number 4 makes the top claim false and the bottom one true.')
        ]},
        {type:'callout',kind:'myth',text:q('Phủ định ¬P đổi đúng thành sai và ngược lại. Phủ định “mọi” là “có ít nhất một… không”, đâu cần tất cả đều sai.', 'Negation ¬P reverses the truth value. To deny “all”, say “at least one does not”. They need not all fail.')},
        {type:'text',text:q('Ngược lại, để phủ định “có ít nhất một”, con phải loại hết mọi trường hợp. Chẳng hạn, phủ định “∃x ∈ ℝ, x² < 0” là “∀x ∈ ℝ, x² ≥ 0”.', 'To deny existence, rule out every case. For example, the negation of “∃x ∈ ℝ, x² < 0” is “∀x ∈ ℝ, x² ≥ 0”.')},
        {type:'chain',title:q('Luật hứa điều gì?', 'What does the rule promise?'),items:[
          item(hookFig,'Gọi “đủ điểm” là P, “có quà” là Q. “Nếu P thì Q” viết là P ⇒ Q.', 'Let P mean reaching the target and Q getting a gift. Write “if P then Q” as P ⇒ Q.'),
          item(table,'✓ là đúng, ✗ là sai. Chỉ khi đủ điểm mà thiếu quà thì luật mới sai.', 'A tick means true, a cross false. Only reaching the target without getting a gift breaks the rule.'),
          item(sufficient,'Với n nguyên, chia hết cho 4 là điều kiện đủ để n chẵn, vì 4k = 2 · (2k).', 'For integers, divisibility by 4 is sufficient for evenness because 4k = 2 · (2k).'),
          item(converse,'Chẵn là điều kiện cần để chia hết cho 4. Mệnh đề đảo Q ⇒ P sai với n = 10.', 'Evenness is necessary for divisibility by 4. The converse Q ⇒ P fails at n = 10.'),
          item(iff,'Số nguyên n chẵn khi và chỉ khi n chia hết cho 2 (2 ∣ n). Viết P ⇔ Q.', 'An integer is even if and only if 2 divides it. Both directions hold, written P ⇔ Q.')
        ]},
        {type:'callout',kind:'myth',text:q('P sai thì P ⇒ Q vẫn đúng, dù Q đúng hay sai. Luật không đòi hỏi gì ở người chưa đủ điểm.', 'When P is false, P ⇒ Q is true regardless of Q. The rule requires nothing of players below the target.')},
        {type:'text',text:q('Khi P ⇒ Q đúng, P đủ cho Q và Q cần cho P. Nếu mệnh đề đảo cũng đúng thì P và Q tương đương. Khi ấy P là điều kiện cần và đủ cho Q.', 'If P implies Q, P is sufficient for Q and Q necessary for P. If the converse holds too, P and Q are equivalent. Then P is necessary and sufficient for Q.')},
        {type:'check',question:mc('c2','predict',q('Với n = 13, mệnh đề “Nếu n chia hết cho 6 thì n tận cùng bằng 0” có giá trị nào?', 'For n = 13, what is the truth value of “If n is divisible by 6 then n ends in 0”?'),strip('n = 13','n = 13',[13]),[
          ['Đúng vì giả thiết sai','True since the premise is false','13 không chia hết cho 6 nên không thể là phản ví dụ.', '13 is not divisible by 6, so it cannot be a counterexample.'],
          ['Sai vì kết luận sai','False since the conclusion fails','Muốn bác bỏ, con còn phải xét vế nào?', 'Which other part must you test to disprove it?'],
          ['Chưa biết vì thiếu n','Unknown since n is missing','Con đọc lại giá trị ngay đầu câu.', 'Check the value at the start of the question.']
        ],0,q('Đề chỉ xét 13. Nếu xét mọi số nguyên thì 6 lại là phản ví dụ.', 'Only 13 is being tested. For a claim about all integers, 6 would be a counterexample.'))}
      ]},
      summary:{figure:map,keyPoints:[
        item(variable,'Thay biến bằng giá trị thuộc miền đã cho.', 'Substitute a value from the given domain.'),
        item(neg,'Phủ định đổi lượng từ và phủ định tính chất.', 'Negate the property and switch the quantifier.'),
        item(table,'P đúng, Q sai mới bác bỏ được P ⇒ Q.', 'Only true P with false Q disproves P ⇒ Q.'),
        item(iff,'Tương đương đòi hỏi cả hai chiều.', 'Equivalence requires both directions.')
      ],links:[{lesson:'m6-divisibility',note:q('Các dấu hiệu chia hết con đã biết đều là mệnh đề “nếu… thì…”. Nhiều dấu hiệu còn đúng cả hai chiều.','The divisibility rules you know are if–then statements. Many of them hold both ways.')}]},
      practice:{questions:[
        mc('p1','find-error',q('Nam phủ định “Mọi vé đều có mã” thành “Không vé nào có mã”. Bộ vé nào cho thấy hai câu có thể cùng sai?', 'Nam negates “Every ticket has a code” as “No ticket has a code”. Which batch makes both statements false?'),
          strip('Vé có mã?', 'Coded tickets?', ['A','B','C']),[
          ['Cả ba vé có mã','All three have codes','Con xét lại câu ban đầu với từng vé.', 'Test the original statement on each ticket.'],
          ['Chỉ vé B có mã','Only B has a code','A bác bỏ câu đầu, B bác bỏ câu sau.', 'A refutes the first claim and B refutes the second.'],
          ['Cả ba vé thiếu mã','All three lack codes','Khi ấy câu Nam viết đúng hay sai?', 'Would Nam’s statement hold then?']
        ],1,q('Hai câu phủ định nhau luôn trái giá trị đúng, sai. Một bộ vé lẫn hai loại cho thấy Nam đã phủ định quá mạnh.', 'A claim and its negation always have opposite truth values. A mixed batch shows why Nam went too far.')),
        mc('p2','what-if',q('Nếu x là số thực, phủ định của “x ≤ 19” là gì?', 'If x is real, what is the negation of “x ≤ 19”?'),line(19,'≤'),[
          ['x ≥ 19','x ≥ 19','Thử đúng tại mốc. Hai câu có cùng đúng không?', 'At the boundary, can both statements hold?'],
          ['x < 19','x < 19','Thử một giá trị nhỏ hơn mốc ở cả hai câu.', 'Try a smaller value in both statements.'],
          ['x ≠ 19','x ≠ 19','Khác mốc có thể nằm về mấy phía?', 'On how many sides can a different number lie?'],
          ['x > 19','x > 19','Dấu bằng đã thuộc câu ban đầu.', 'Equality belongs to the original claim.']
        ],3,q('Với mỗi giá trị, chỉ một trong hai câu được phép đúng. Phần còn lại nằm hẳn bên phải 19.', 'Exactly one statement must hold for each value. The remaining values lie strictly to the right of 19.')),
        {id:prefix+'p3',type:'numeric',kind:'compute',prompt:q('Với n nguyên từ 31 đến 52, kể cả hai đầu, có bao nhiêu giá trị làm phủ định của “n chia hết cho 4” đúng?', 'For integers n from 31 to 52 inclusive, how many make the negation of “n is divisible by 4” true?'),
          figure:strip('31 ≤ n ≤ 52','31 ≤ n ≤ 52',[31,'…',52]),answer:16,tolerance:0,unit:q('giá trị','values'),
          hint:q('Con đánh dấu các bội của 4 rồi đọc lại chữ “phủ định”.','Mark multiples of 4 and reread the word “negation”.'),
          wrongFeedback:q('Con kiểm tra hai đầu và xem mình vừa đếm nhóm nào.', 'Check both ends and which group you counted.'),
          commonErrors:[{value:6,feedback:q('Con vừa đếm những số thỏa câu nào?', 'Which statement did those numbers satisfy?')},{value:15,feedback:q('Từ một số tới chính nó có mấy giá trị?', 'How many integers are there from a number to itself, inclusive?')}],
          explain:q('Có 52 − 31 + 1 = 22 số. Loại 6 bội từ 32 đến 52, còn 16 số không chia hết cho 4.', 'There are 52 − 31 + 1 = 22 integers. Remove the 6 multiples from 32 to 52, leaving 16 nonmultiples.')},
        mc('p4','connect',q('Với hình chữ nhật có hai cạnh kề a, b, điều nào tương đương với “hình là hình vuông”?', 'For a rectangle with adjacent sides a and b, which condition is equivalent to being a square?'),
          fig('<rect x="93" y="38" width="214" height="113" fill="#ccfbf1" stroke="#0f766e" stroke-width="4"/><path d="M93,130 H114 V151" stroke="#0f766e" stroke-width="3" fill="none"/>'+t(200,190,'a')+t(345,104,'b'),214,'Hình chữ nhật có hai cạnh kề a và b.', 'Rectangle with adjacent sides a and b.'),[
          ['a ≥ b','a ≥ b','Nếu cạnh đáy dài hơn thì sao?', 'What if the base is longer?'],
          ['a ≤ b','a ≤ b','Nếu chiều cao lớn hơn thì sao?', 'What if the height is greater?'],
          ['a = b','a = b','Hai cạnh kề bằng nhau buộc cả bốn cạnh bằng nhau và chiều đảo cũng đúng.', 'Equal adjacent sides force all four sides to be equal, and the converse holds too.'],
          ['a ≠ b','a ≠ b','Thử kiểm tra một hình vuông trước.', 'Test a square first.']
        ],2,q('Trong các hình chữ nhật, hai cạnh kề bằng nhau là điều kiện cần và đủ để có hình vuông.', 'Among rectangles, equal adjacent sides are necessary and sufficient for a square.')),
        {id:prefix+'p5',type:'order',kind:'explain',prompt:q('Con xếp các bước chứng minh “Nếu n nguyên lẻ thì n² lẻ” từ giả thiết đến kết luận thế nào?', 'How would you order the proof that the square of an odd integer is odd, from premise to conclusion?'),
          figure:flow('n','n²','Bình phương','Squaring'),
          items:[q('Viết n = 2k + 1 với k nguyên.', 'Write n = 2k + 1 for an integer k.'),q('Khai triển n² = 4k² + 4k + 1.', 'Expand n² = 4k² + 4k + 1.'),q('Đặt 2 làm nhân tử chung để được 2(2k² + 2k) + 1.', 'Factor out 2 to get 2(2k² + 2k) + 1.'),q('Vì 2k² + 2k nguyên nên n² lẻ.', 'Since 2k² + 2k is an integer, n² is odd.')].map(option),
          wrongFeedback:q('Biểu thức nào phải có trước khi con đặt nhân tử chung?', 'Which expression must you have before factoring?'),
          explain:q('Bắt đầu từ giả thiết, con đưa bình phương về dạng hai lần một số nguyên cộng một.', 'Starting from the premise, express the square as twice an integer plus one.')},
        mc('p6','predict',q('Trên ℝ, câu nào nói rằng phương trình x² = 23 có ít nhất một nghiệm?', 'Over the reals, which statement says that x² = 23 has at least one solution?'),strip('x² = 23','x² = 23',['x','?']),[
          ['∃x ∈ ℝ, x² = 23','∃x ∈ ℝ, x² = 23','Chỉ cần một giá trị làm đẳng thức đúng.', 'One value satisfying the equation suffices.'],
          ['∀x ∈ ℝ, x² = 23','∀x ∈ ℝ, x² = 23','Câu này đòi hỏi điều gì ở mọi số thực?', 'What does this require of every real number?'],
          ['∃x ∈ ℝ, x² ≠ 23','∃x ∈ ℝ, x² ≠ 23','Giá trị làm hai vế khác nhau có phải nghiệm không?', 'Does a value giving unequal sides solve it?']
        ],0,q('Lấy x = √23 là đủ chứng minh tồn tại, dù còn nghiệm −√23.', 'Taking x = √23 proves existence, even though −√23 is another solution.'))
      ]},
      apply:{intro:q('Con thử kiểm tra lời quảng cáo và nội quy ở trường.', 'Test an advertisement and some school rules.'),questions:[
        mc('a1','real-world',q('Quán quảng cáo “Có ít nhất một món không đường”. Con xem hết thực đơn và thành phần. Kết quả nào bác bỏ lời quảng cáo?', 'A cafe claims “At least one item is sugar-free.” After checking the full menu and ingredients, which finding disproves the claim?'),
          strip('Thực đơn','Menu',['A','B','…']),[
          ['Một món có đường','One item contains sugar','Con biết gì về những món còn lại?', 'What about the remaining items?'],
          ['Món nào cũng có đường','Every item contains sugar','Không còn món nào thỏa lời quảng cáo.', 'No item meets the claim.'],
          ['Vài món không có đường','Some items are sugar-free','Các món đó ủng hộ hay bác bỏ lời quán?', 'Do those items support or refute the claim?']
        ],1,q('Muốn bác bỏ “có ít nhất một”, con cần kiểm tra hết các món.', 'To refute an existence claim here, check every item.')),
        mc('a2','real-world',q('Giả sử chỉ học sinh có thẻ mới được mượn máy ảnh. Chưa biết quy định khác. Có thẻ là điều kiện gì để được mượn?', 'Suppose only students with a pass may borrow a camera. Other rules are unknown. What can you say about having a pass?'),
          strip('Mượn máy ảnh','Camera loan',['?']),[
          ['Đủ, chưa biết có cần','Sufficient, necessity unknown','Thử xét bạn không có thẻ.', 'Consider a student with no pass.'],
          ['Vừa cần vừa đủ','Necessary and sufficient','Nếu trường còn yêu cầu đặt lịch thì sao?', 'What if a booking is required too?'],
          ['Không cần, không đủ','Neither necessary nor sufficient','Chữ “chỉ” loại trường hợp nào?', 'Which case does “only” exclude?'],
          ['Cần, chưa biết có đủ','Necessary, sufficiency unknown','Ai được mượn cũng có thẻ, nhưng có thể còn điều kiện khác.', 'All eligible borrowers have passes, but other conditions may apply.']
        ],3,q('Được mượn kéo theo có thẻ. Muốn khẳng định chiều đảo, con cần biết thêm nội quy.', 'Permission implies having a pass. The converse needs more information.')),
        {id:prefix+'a3',type:'open',kind:'explain',prompt:q('Giả sử hễ sân ướt thì lớp tập trong nhà. Bạn thấy lớp tập trong nhà nên bảo sân ướt. Mệnh đề đảo là gì? Con nêu một trường hợp bạn đoán nhầm nhé.', 'Suppose a wet field always means indoor practice. A friend sees indoor practice and concludes the field is wet. What is the converse, and how could your friend be mistaken?'),
          points:[q('Đổi đúng chỗ giả thiết và kết luận.', 'Swap the premise and conclusion.'),q('Nêu được lý do khác để tập trong nhà khi sân khô.', 'Give another reason to practise indoors on a dry day.')],
          model:q('Mệnh đề đảo là “Nếu lớp tập trong nhà thì sân ướt”. Có thể sân khô nhưng trường đang dùng sân để tổ chức hội chợ. Lớp vẫn tập trong nhà.', 'The converse is “If the class practises indoors, the field is wet.” The field could be dry but in use for a fair, so the class practises indoors.'),
          explain:q('Một tình huống phù hợp với luật gốc vẫn có thể bác bỏ chiều đảo.', 'A situation consistent with the rule can still refute its converse.')}
      ],mission:q('Con viết một luật chơi ở nhà dưới dạng “nếu… thì…” rồi thử đổi chiều.', 'Write a game rule as an if–then statement and try reversing it.')},
      review:{cards:[
        review(1,q('Vì sao “9 là số nguyên tố” là mệnh đề?', 'Why is “9 is prime” a proposition?'),q('Đó là một khẳng định sai vì 9 = 3 · 3.', 'It is a false statement since 9 = 3 · 3.')),
        review(2,q('Làm sao xét P(x) khi biết x?', 'How do you test P(x) for a given x?'),q('Thay x bằng giá trị đã cho rồi xét đúng, sai.', 'Substitute the given value and test the statement.')),
        review(3,q('Phủ định ∀x ∈ A, P(x) thế nào?', 'How do you negate ∀x ∈ A, P(x)?'),q('∃x ∈ A, ¬P(x). Một phản ví dụ là đủ.', '∃x ∈ A, ¬P(x). One counterexample suffices.')),
        review(4,q('Khi nào P ⇒ Q sai?', 'When is P ⇒ Q false?'),q('Chỉ khi P đúng mà Q sai.', 'Only when P is true and Q false.')),
        review(5,q('Khi nào P là điều kiện cần và đủ cho Q?', 'When is P necessary and sufficient for Q?'),q('Khi P ⇒ Q và Q ⇒ P đều đúng, tức P ⇔ Q đúng.', 'When both implications hold, so P ⇔ Q holds.'))
      ]}
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
