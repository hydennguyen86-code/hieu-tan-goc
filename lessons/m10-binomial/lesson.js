(function(root){
  'use strict';
  var KL=root.KL, S=KL.svg, prefix='m10bn-';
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
  var art=KL.widgets['m10-binomial/lab'].model.art;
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
    id:'m10-binomial',version:1,minutes:35,
    summary:bi('Có mấy đường đi khác nhau đến ô đích?|How many different paths reach the target?'),
    terms:["nhị thức Newton|binomial theorem","hệ số|coefficient","tam giác Pascal|Pascal’s triangle"].map(bi),
    videos:[{kind:'video',lang:'vi',source:'VietJack THPT Official',verified:'2026-12-27',title:bi('Toán 10 Bài 25: Nhị thức Newton|Binomial theorem (Vietnamese)'),url:'https://www.youtube.com/watch?v=lS17THBBJYs'},
      {kind:'video',lang:'en',source:'The Organic Chemistry Tutor',verified:'2026-12-27',title:bi('Khai triển nhị thức và tam giác Pascal|Binomial Theorem Expansion, Pascal’s Triangle, Finding Terms & Coefficients, Combinations, Algebra 2'),url:'https://www.youtube.com/watch?v=s19dWIHficY'}],
    steps:{
      hook:{scenario:bi("Giả sử ở hội toán tại Huế, con đi từ đỉnh xuống đúng 4 bước. Mỗi bước đi chéo trái hoặc chéo phải. Đích là ô giữa hàng cuối.|Suppose at a maths fair in Hue you take exactly 4 steps down from the top. Each step goes left or right diagonally. Aim for the middle bottom cell."),figure:image([4,2,'?',true],"Đường đi từ đỉnh đến hàng cuối.|Paths from the top to the bottom row."),
        prompt:bi('Có mấy đường đi khác nhau đến ô đích?|How many different paths reach the target?'),options:["4","6","8"].map(bi).map(option),answer:1,
        reveal:bi("Con cần hai bước phải và hai bước trái. Chọn hai trong bốn lượt để đi phải có C(4; 2) = 6 cách.|You need two right steps and two left. Choose the two right steps in C(4; 2) = 6 ways.")},
      explore:{widget:'m10-binomial/lab',intro:bi('Con chọn trò rồi đoán. Mỗi câu chỉ tính lần đầu.|Choose a game and predict. Only the first try counts.'),
        tasks:[task(1,'Tìm hệ số','Find coefficients'),task(2,'Xét dấu','Find the sign')]},
      why:{blocks:[
        chain("Hệ số đến từ đâu?","Where do coefficients come from?",[
          step([2,1,'(a + b)²'],"Hai đường đến ô giữa.|Two paths to the middle cell.","Trong mỗi ngoặc, chọn a như đi trái, chọn b như đi phải. Mỗi đường cho một tích.|In each bracket, take a for left and b for right. Every path gives one product."),
          step([3,2,'a·b²'],"Hai bước phải trong ba lượt.|Two right moves in three steps.","Ba tích abb, bab, bba cùng bằng ab². Gộp lại được 3ab².|The products abb, bab and bba all equal ab². Together they give 3ab²."),
          step([4,1,'C(n; k)'],"Các đường cùng số bước phải gặp nhau.|Paths with equal right counts meet.","Trong (a + b)ⁿ, chọn k ngoặc lấy b có C(n; k) cách. Các ngoặc còn lại cho aⁿ⁻ᵏ.|In (a + b)ⁿ choose k brackets for b in C(n; k) ways. The remaining brackets give aⁿ⁻ᵏ."),
        ]),
        myth("Mỗi số hạng có dạng C(n; k)aⁿ⁻ᵏbᵏ với k từ 0 đến n. Đừng bỏ các số hạng ở giữa.","Each term is C(n; k)aⁿ⁻ᵏbᵏ for k from 0 to n. Keep the middle terms."),
        check(ask("c1","predict","Trong (u + v)⁵, cách nào đếm số tích gộp thành u²v³ trước khi thu gọn?|In (u + v)⁵, how can you count the products that combine into u²v³?",[
          ["Xếp ba chữ v theo thứ tự|Order the three copies of v","Đổi chỗ hai chữ v có tạo tích mới không?|Does swapping two copies of v give a new product?"],
          ["Chọn một ngoặc lấy v|Choose one bracket for v","Con cần bao nhiêu thừa số v?|How many v factors do you need?"],
          ["Chọn ba ngoặc lấy v|Choose three brackets for v","Hai ngoặc còn lại buộc phải lấy u.|The other two brackets must give u."]
        ],2,"Chọn hai vị trí lấy u cũng đếm đúng các tích ấy.|Choosing two positions for u counts the very same products.",image([5,3,'u²v³',true],"Vị trí ứng với ba lượt sang phải.|Position for three right moves."))),
        chain("Cách đọc tam giác Pascal","Reading Pascal’s triangle",[
          step([3,1,'1 + 2 = 3'],"Hai ô trên góp vào một ô dưới.|Two cells feed a lower cell.","Hàng đầu là hàng 0. Hai mép đều là 1. Mỗi ô trong cộng hai ô ngay phía trên.|Start at row 0. Both edges are 1. Each inner cell adds its two parents."),
          step([4,2,'(a + b)⁴'],"Hàng bốn có năm ô.|Row four has five cells.","Đọc hàng 4 được (a+b)⁴ = a⁴ + 4a³b + 6a²b² + 4ab³ + b⁴.|Row 4 gives (a+b)⁴ = a⁴ + 4a³b + 6a²b² + 4ab³ + b⁴."),
          step([5,3,'(a + b)⁵'],"Hàng năm có sáu ô.|Row five has six cells.","Đọc hàng 5 được (a+b)⁵ = a⁵ + 5a⁴b + 10a³b² + 10a²b³ + 5ab⁴ + b⁵.|Row 5 gives (a+b)⁵ = a⁵ + 5a⁴b + 10a³b² + 10a²b³ + 5ab⁴ + b⁵."),
          step([4,3,'(−b)³ = −b³'],"Ô ứng với ba lần lấy số âm.|Cell for three negative factors.","Thay b bằng −b thì số hạng chứa b mũ lẻ đổi dấu, mũ chẵn giữ dấu.|Replace b by −b. Odd powers change sign and even powers keep it."),
        ]),
        myth("Khi thay a bằng 2x, con nâng cả 2 và x lên lũy thừa. Chẳng hạn (2x)³ = 8x³.","When a becomes 2x, raise both 2 and x to the power. For example (2x)³ = 8x³."),
        check(ask("c2","compute","Hệ số của x³ trong (x − 7)⁴ là bao nhiêu?|What is the coefficient of x³ in (x − 7)⁴?",[
          ["−28","Có 4 cách lấy đúng một thừa số −7.|There are 4 ways to take exactly one factor of −7."],
          ["28","Con đã giữ dấu của hằng số chưa?|Did you keep the sign of the constant?"],
          ["−7","Có mấy ngoặc có thể cho hằng số?|How many brackets can supply the constant?"]
        ],0,"Lũy thừa bậc chẵn không buộc mọi hệ số đều dương.|An even power does not force all coefficients to be positive.",image([4,1,'x³',true],"Ô thứ hai của hàng bốn.|Second cell in row four."))),
      ]},
      summary:{figure:map([[art(3,1,'C(3; 1)'),'k = 1','k = 1'],[art(5,2,'C(5; 2)'),'k = 2','k = 2']],"Từ vị trí đến hệ số.","From position to coefficient."),keyPoints:[
          step([2,0,'k = 0'],"Ô mép trái.|Left edge.","Đếm từ k bằng 0.|Start with k equal to zero."),
          step([4,2,'a²b²'],"Ô giữa hàng bốn.|Middle cell in row four.","Hai số mũ cộng lại bằng n.|The two exponents sum to n."),
          step([5,5,'(−b)⁵'],"Ô mép phải.|Right edge.","Lũy thừa lẻ giữ dấu âm của cơ số âm.|Odd powers of negative numbers stay negative."),
      ],links:[{lesson:"m10-permutations",note:bi("Tổ hợp đếm cách chọn các ngoặc cùng cho thừa số b.|Combinations count selections of brackets that contribute b.")}]},
      practice:{questions:[
        ask("p1","find-error","Bạn tìm số hạng chứa x² trong (3x + 1)⁴, lấy hệ số Pascal 6, viết (3x)² = 3x² rồi nhân được 18x². Sai đầu tiên ở đâu?|For the x² term of (3x + 1)⁴ a friend takes Pascal coefficient 6, writes (3x)² = 3x² and obtains 18x². Which step first fails?",[
          ["Đọc hàng Pascal|Reading the row","Con kiểm tra ô giữa hàng 4.|Check the middle cell of row 4."],
          ["Bình phương 3x|Squaring 3x","Cả hai thừa số 3x đều có số 3.|Both factors of 3x contain a 3."],
          ["Nhân 6 với 3|Multiplying 6 by 3","Riêng phép nhân ấy có sai không?|Is that multiplication itself incorrect?"]
        ],1,"Hệ số cần tìm là 6·9 = 54. Thay x = 1 cũng thấy (3x)² phải bằng 9.|The coefficient is 6·9 = 54. At x = 1, (3x)² must be 9.",image([4,2,'(3x)²'],"Ô giữa hàng.|Middle cell.")),
        ask("p2","what-if","Nếu thay (u + v)⁴ bằng (u − v)⁴, số hạng nào trong ba số hạng sau giữ nguyên?|If (u + v)⁴ becomes (u − v)⁴, which of these terms stays unchanged?",[
          ["4u³v","Có mấy thừa số v?|How many factors of v appear?"],
          ["4uv³","Ba dấu âm nhân nhau cho dấu gì?|What sign comes from three negative factors?"],
          ["6u²v²","Hai dấu âm triệt tiêu nhau.|Two negative signs cancel."]
        ],2,"Các số hạng ở hai đầu cũng không đổi vì số mũ của v là 0 hoặc 4.|The end terms also stay unchanged because the exponent of v is 0 or 4.",null),
        ask("p3","connect","Vì sao hai ô cách đều hai mép trong cùng một hàng Pascal có số bằng nhau?|Why do mirror cells in a Pascal row have equal entries?",[
          ["Hai cách chọn phần bù|Complementary selections","Chọn k vị trí cũng xác định n − k vị trí còn lại.|Choosing k positions fixes the other n − k."],
          ["Mọi ô đều cùng giá trị|All cells have equal values","Con thử so ô mép với ô giữa.|Compare an edge with a central cell."],
          ["Hai ô chung một ô trên|They share a parent cell","Hai ô ở hai mép có chung ô trên không?|Do the two outer cells share a parent?"]
        ],0,"Con cũng có thể đổi mọi bước trái thành phải và ngược lại để ghép cặp đường đi.|Swapping every left and right step also pairs the paths.",image([5,1,'k ↔ n − k'],"Hai phía của tam giác.|Two sides of the triangle.")),
        numeric(bi("Tìm hệ số của x² trong (x + 4)⁵.|Find the coefficient of x² in (x + 4)⁵."),640,null,160,bi("Số mũ của hằng số có bằng số mũ của x không?|Does the constant have the same exponent as x?"),bi("Con chọn hai ngoặc lấy x rồi xét các ngoặc còn lại.|Choose two brackets for x and inspect the rest."),bi("Có C(5; 2) = 10 cách. Ba ngoặc khác cho 4³ = 64 nên hệ số là 640.|There are C(5; 2) = 10 choices. The other three give 4³ = 64 so the coefficient is 640.")),
        order(bi("Con xếp các bước tính tổng hệ số của (2x − 5)⁴.|Order the steps to sum the coefficients of (2x − 5)⁴."),["Đặt x = 1 để mọi lũy thừa của x bằng 1.|Set x = 1 so every power of x equals 1.","Thế vào được (2 − 5)⁴ = (−3)⁴.|Substitute to get (2 − 5)⁴ = (−3)⁴.","Tính lũy thừa được tổng bằng 81.|Evaluate the power to get a sum of 81."].map(bi),bi("Phải chọn x trước khi thế.|Choose x before substituting."),bi("Thế x = 0 chỉ cho hệ số tự do 625.|Setting x = 0 gives only the constant 625.")),
        ask("p6","connect","Trong (13 + t)⁵, số hạng nào ứng với ô được tô ở vị trí k = 4, đếm từ 0?|In (13 + t)⁵ which term corresponds to the highlighted cell at k = 4, counting from 0?",[
          ["5t⁴","Ngoặc không cho t còn góp gì?|What does the bracket without t contribute?"],
          ["65t⁴","Có 5 vị trí cho hằng số 13.|There are 5 positions for the constant 13."],
          ["65t³","Chỉ số k đếm số lần lấy gì?|What does k count here?"]
        ],1,"Chia 65t⁴ cho 13t⁴ khi t khác 0 được 5, đúng số cách chọn vị trí hằng số.|Dividing 65t⁴ by 13t⁴ for nonzero t gives 5, the number of constant positions.",image([5,4,'k = 4'],"Ô kế mép phải.|Cell beside the right edge.")),
      ]},
      apply:{intro:bi("Giả sử lớp con làm dự án mô phỏng bằng bảng tính.|Suppose your class builds a spreadsheet simulation."),questions:[
        ask("a1","real-world","Một cây cao 1 m, mỗi tháng tăng 2% chiều cao đầu tháng trong 5 tháng. Vì sao lấy 1 + 5·0,02 chỉ cho gần đúng?|A plant starts at 1 m and grows by 2% of its current height each month for 5 months. Why is 1 + 5·0.02 approximate?",[
          ["Do làm tròn số tháng|The month count is rounded","Số tháng có phải số gần đúng không?|Is the month count approximate?"],
          ["Do thiếu chiều cao đầu|The initial height is missing","Số 1 biểu diễn gì?|What does 1 represent?"],
          ["Do bỏ các lũy thừa cao|Higher powers are omitted","Tích (1 + 0,02)⁵ còn các số hạng từ bậc hai.|The product (1 + 0.02)⁵ includes terms from degree two onward."]
        ],2,"Các số hạng bỏ đi đều dương nên 1,1 m thấp hơn giá trị theo mô hình.|All omitted terms are positive, so 1.1 m is below the model value.",null),
        ask("a2","real-world","Con ước tính (1,02)⁵ bằng cách giữ đến bậc hai của 0,02. Con ghi số nào?|Estimate (1.02)⁵ through the quadratic term in 0.02. Which value do you record?",[
          ["1,1040|1.1040","Cộng 1 + 5·0,02 + 10·0,02².|Add 1 + 5·0.02 + 10·0.02²."],
          ["1,1020|1.1020","Con kiểm tra hệ số của số hạng bậc hai.|Check the quadratic coefficient."],
          ["1,1400|1.1400","Bình phương 0,02 có mấy chữ số thập phân?|How many decimal places does the square of 0.02 have?"]
        ],0,"Giá trị đầy đủ là 1,1040808032. Sai số khi cắt ở đây nhỏ hơn 0,0001.|The full value is 1.1040808032. The truncation error is below 0.0001.",null),
        open(bi("Một hình vuông tăng cạnh từ 1 lên 1,03 m. Bạn muốn dùng hàng 4 vì có bốn cạnh. Con chọn hàng nào để tính diện tích mới và được bao nhiêu?|A square’s side grows from 1 to 1.03 m. A friend picks row 4 because there are four sides. Which row gives the new area and what is it?"),["Liên hệ diện tích với số mũ.|Relate area to the exponent.","Tính đủ các số hạng.|Include all terms."].map(bi),bi("Diện tích là bình phương cạnh nên dùng hàng 2. Ta có (1 + 0,03)² = 1 + 0,06 + 0,0009 = 1,0609 m².|Area is side length squared, so use row 2. We get (1 + 0.03)² = 1 + 0.06 + 0.0009 = 1.0609 m²."),bi("Phần 0,0009 m² ứng với ô vuông nhỏ ở góc khi nới hai chiều.|The extra 0.0009 m² is the small corner square when extending both dimensions."))],mission:bi("Con vẽ lại tam giác Pascal tới hàng 5 rồi kiểm tra hai mép.|Draw Pascal’s triangle through row 5 and check the edges.")},
      review:{cards:[
        flash(1,"Hàng đầu đánh số mấy?|What number is the first row?","0"),
        flash(2,"Ô trong lấy từ đâu?|How do you fill an inner cell?","Cộng hai ô ngay phía trên.|Add the two parent cells."),
        flash(3,"Hệ số của aⁿ⁻ᵏbᵏ trong (a+b)ⁿ là gì?|What is the coefficient of aⁿ⁻ᵏbᵏ in (a+b)ⁿ?","C(n; k)"),
        flash(4,"Khi nào (−b)ᵏ đổi dấu so với bᵏ nếu b khác 0?|When does (−b)ᵏ reverse the sign of bᵏ for nonzero b?","Khi k lẻ.|When k is odd."),
        flash(5,"Tính tổng hệ số đa thức một biến thế nào?|How do you sum coefficients of a polynomial in one variable?","Thế biến bằng 1.|Set the variable to 1."),
      ]}}
  });
})(typeof window !== "undefined" ? window : globalThis);
