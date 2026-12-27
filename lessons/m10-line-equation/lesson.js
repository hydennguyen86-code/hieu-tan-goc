/* Nguồn tham khảo: mục lục HTG Toán 10 tập hai, chương VII, bài 19 (27/12/2026).
 * Khung nội bộ p8-bike-gears và m10-dot-product v1. Hình, câu hỏi tự soạn.
 * Dùng kỹ năng đã có và hình theo dữ kiện riêng, không dùng câu sinh, PhET hay nguồn ngoài. */
(function(root){
  'use strict';
  var KL=root.KL, S=KL.svg, prefix='m10le-';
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
  var art=KL.widgets['m10-line-equation/lab'].model.art;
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
  KL.registerLesson({
    id:'m10-line-equation',version:1,minutes:35,
    summary:q("Đổi chiều chạy qua trạm A thì đường thẳng chứa tuyến xe có đổi không?", "If the bus reverses at A, does the line of its route change?"),
    terms:[q("vectơ chỉ phương", "direction vector"),
        q("vectơ pháp tuyến", "normal vector"),
        q("phương trình tham số", "parametric equations"),
        q("phương trình tổng quát", "general equation")],
    videos:[{kind:'video',lang:'vi',source:'VietJack THPT Official',verified:'2026-12-27',title:q('Toán 10 Bài 19: Phương trình đường thẳng','Equations of a line (Vietnamese)'),url:'https://www.youtube.com/watch?v=eDKRGo5soY8'},
      {kind:'video',lang:'en',source:'The Organic Chemistry Tutor',verified:'2026-12-27',title:q('Phương trình vectơ, chính tắc và tham số của đường thẳng','How To Find The Vector Equation of a Line and Symmetric & Parametric Equations'),url:'https://www.youtube.com/watch?v=MkjazYnvNP8'}],
    steps:{
      hook:{scenario:q("Giả sử trên bản đồ Đà Nẵng, một tuyến xe buýt chạy thẳng qua trạm A theo hướng mũi tên.", "Suppose a bus route in Da Nang runs straight through stop A along the arrow."),figure:picture([1,1,'start'], q("Từ trạm A, mũi tên sang phải hai ô, lên một ô.", "From A the arrow goes two squares right and one up.")),
        prompt:q("Đổi chiều chạy qua trạm A thì đường thẳng chứa tuyến xe có đổi không?", "If the bus reverses at A, does the line of its route change?"),options:[q("Có đổi", "It changes"),
        q("Vẫn như cũ", "It stays the same"),
        q("Còn tùy tốc độ", "It depends on speed")].map(option),answer:1,reveal:q("Xe quay đầu vẫn đi qua những điểm cũ. Một điểm và một hướng đã đủ để kẻ đường thẳng, dù con kẻ từ phía nào.", "The bus retraces the same points. A point and a direction fix a line whichever way you draw it.")},
      explore:{widget:'m10-line-equation/lab',intro:q('Con chọn trò, chọn câu rồi đoán. Mỗi câu chỉ tính lần đoán đầu.','Choose a game and a case, then predict. Only the first guess counts.'),
        tasks:[task(1,"Chọn pháp tuyến","Pick a normal"),
        task(2,"Dời điểm","Move a point")]},
      why:{blocks:[
        chain("Từ một trạm, con kẻ đường thế nào?","How can you draw a route from one stop?",[
          item(picture([1,1,'start'], q("Mũi tên xuất phát từ A.", "The arrow starts at A.")), "Vectơ chỉ phương u khác vectơ-không và cùng phương với đường thẳng.", "A direction vector u is nonzero and runs along the line."),
          item(picture([1,1,'move',-1], q("Đi ngược một bước từ A.", "One step backwards from A.")), "M thuộc đường qua A theo hướng u ⇔ vectơ AM = tu, t ∈ ℝ.", "M lies on the line through A along u ⇔ vector AM = tu, t ∈ ℝ."),
          item(picture([1,1,'normal'], q("Hai mũi tên vuông góc tại A.", "Two perpendicular arrows at A.")), "Quay u một góc vuông, con được vectơ pháp tuyến n khác vectơ-không, vuông góc với đường.", "Turn u a quarter turn to get a nonzero normal vector n perpendicular to the line.")]),
        myth("Chỉ biết hướng thì con còn kẻ được nhiều đường song song. Điểm A giữ đường ở đúng chỗ.","A direction alone allows many parallel lines. A fixes the position."),
        check(mc('c1','predict',q("Qua B, con kẻ đường có chỉ phương (7; 4). Vectơ nào cũng chỉ phương cho đường ấy?", "Through B draw a line with direction (7; 4). Which vector also gives its direction?"), picture([0,0,'reverse'], q("Mũi tên chếch sang phải và hướng lên.", "An arrow points up and right.")), [
          [q("(−4; 7)", "(−4; 7)"), "Con vừa quay mũi tên bao nhiêu độ?", "How far did you turn the arrow?"],
          [q("(14; −8)", "(14; −8)"), "Hai tọa độ có cùng nhân với một số không?", "Did you scale both components by the same number?"],
          [q("(−14; −8)", "(−14; −8)"), "Cả hai tọa độ cùng nhân với −2.", "Both components scale by −2."]], 2, q("Thay t bằng −2t vẫn quét hết trục số thực.", "Replacing t by −2t still covers all real numbers."))),
        chain("Một đường có thể viết theo hai cách nào?","How can we write one line in two ways?",[
          item(picture([-1,2,'move',1], q("Đi từ A theo u đến điểm mới.", "A step along u from A.")), "Với A(h; k), u = (r; s), phương trình tham số là x = h + rt, y = k + st.", "For A(h; k), u = (r; s), the parametric equations are x = h + rt, y = k + st."),
          item(picture([-1,2,'normal'], q("Pháp tuyến hướng lên trái.", "The normal points up and left.")), "Với n = (a; b), n·AM = 0 nên a(x − h) + b(y − k) = 0.", "For n = (a; b), n·AM = 0 gives a(x − h) + b(y − k) = 0."),
          item(picture([-1,2,'line'], q("Đường qua A có hướng đi lên bên phải.", "The line rises to the right through A.")), "Khai triển được ax + by + c = 0, a² + b² > 0. Chọn u = (−b; a).", "Expand to get ax + by + c = 0, a² + b² > 0. Take u = (−b; a).")]),
        myth("Nhân cả phương trình với cùng một số khác 0 thì tập điểm vẫn thế. Nhân riêng một hệ số có thể đổi đường.","Scaling the whole equation by a nonzero number keeps every point. Scaling one coefficient can change the line."),
        check(mc('c2','compute',q("Đường qua (9; −17) có pháp tuyến (2; 1). Phương trình nào phù hợp?", "Which line through (9; −17) has normal (2; 1)?"), null, [
          [q("2x + y − 1 = 0", "2x + y − 1 = 0"), "Thay điểm vào, con được 18 − 17 − 1 = 0.", "Substitution gives 18 − 17 − 1 = 0."],
          [q("2x + y + 1 = 0", "2x + y + 1 = 0"), "Con chuyển hằng số sang vế trái thế nào?", "How did you move the constant to the left?"],
          [q("x − 2y − 43 = 0", "x − 2y − 43 = 0"), "Đường này qua điểm đã cho, nhưng pháp tuyến có phù hợp không?", "This line contains the point, but does its normal fit?"]], 0, q("Dạng chưa khai triển là 2(x − 9) + (y + 17) = 0.", "Before expansion the equation is 2(x − 9) + (y + 17) = 0.")))
      ]},
      summary:{figure:map([[art(...[0,1,'line']),"A, u ⇒ M","A, u ⇒ M"],
        [art(...[0,1,'normal']),"u = (r; s) ⇒ n = (−s; r)","u = (r; s) ⇒ n = (−s; r)"],
        [art(...[0,1,'move',1]),"n·AM = 0 ⇔ M ∈ d","n·AM = 0 ⇔ M ∈ d"]],
        "Từ A, đi theo u hoặc ngược lại. Đổi chỗ hai tọa độ rồi đổi dấu một tọa độ. Lấy điểm A trên d và pháp tuyến n để thử M.","From A, follow u or go backwards. Swap components and negate one. Test M using A on d and a normal n."),
        keyPoints:[item(picture([0,1,'line'], q("A, u ⇒ M", "A, u ⇒ M")), "Từ A, đi theo u hoặc ngược lại.", "From A, follow u or go backwards."),
        item(picture([0,1,'normal'], q("u = (r; s) ⇒ n = (−s; r)", "u = (r; s) ⇒ n = (−s; r)")), "Đổi chỗ hai tọa độ rồi đổi dấu một tọa độ.", "Swap components and negate one."),
        item(picture([0,1,'move',1], q("n·AM = 0 ⇔ M ∈ d", "n·AM = 0 ⇔ M ∈ d")), "Lấy điểm A trên d và pháp tuyến n để thử M.", "Test M using A on d and a normal n.")],
        links:[{lesson:'m10-vector-coordinates',note:q("Lấy tọa độ M trừ tọa độ A để tìm vectơ AM.", "Subtract the coordinates of A from those of M to find vector AM.")}]},
      practice:{questions:[
        mc('p1','find-error',q("Bạn viết 9x + 4y = 12, lấy N(0; 3) rồi chọn u = (9; 4) làm chỉ phương. Bạn sai ở đâu?", "A friend writes 9x + 4y = 12, takes N(0; 3) and chooses u = (9; 4) as direction. Which step is wrong?"), null, [
          [q("Chọn điểm N trên đường", "Taking N on the line"), "Thử thay cả hai tọa độ của N.", "Substitute both coordinates of N."],
          [q("Chọn hướng theo u", "Taking u as direction"), "Cặp hệ số cho pháp tuyến.", "The coefficients give a normal."],
          [q("Để số 12 ở vế phải", "Leaving 12 on the right"), "Chuyển vế có làm đổi tập nghiệm không?", "Does moving a term change the solutions?"]], 1, q("Đi theo (4; −9) thì hai số hạng thay đổi bù nhau.", "Along (4; −9), changes in the two terms cancel.")),
        mc('p2','what-if',q("Nếu thay 6x − 11y = 13 bằng −12x + 22y = −26 thì hai đường thế nào?", "If 6x − 11y = 13 becomes −12x + 22y = −26, how are the lines related?"), null, [
          [q("Song song phân biệt", "Distinct and parallel"), "Con đã so cả hai vế chưa?", "Did you compare both sides?"],
          [q("Cắt nhau tại một điểm", "Meet at just one point"), "Hai pháp tuyến có cùng phương không?", "Are the normals parallel?"],
          [q("Trùng khít nhau", "Coincide exactly"), "Hai vế cùng nhân với −2.", "Both sides scale by −2."]], 2, q("Chia phương trình sau cho −2 để lấy lại phương trình đầu.", "Divide the second equation by −2 to recover the first.")),
        mc('p3','connect',q("Giữ hướng mũi tên và dời A lên 7 ô. Đường mới có tính chất nào?", "Keep the arrow direction and move A up 7 squares. What happens to the line?"), picture([0,1,'line'], q("Đường xiên qua gốc tọa độ.", "A sloping line through the origin.")), [
          [q("Song song với đường cũ", "Parallel to the old line"), "Dời thẳng lên không phải là đi dọc đường xiên.", "Moving straight up is not moving along the slope."],
          [q("Trùng với đường ban đầu", "Coincides with the old line"), "Điểm mới còn trên đường cũ không?", "Is the new point still on the original line?"],
          [q("Vuông góc với đường cũ", "Perpendicular to the old line"), "Mũi tên có quay không?", "Did the arrow turn?"]], 0, q("Nếu đường ban đầu thẳng đứng thì dời như thế lại giữ nguyên đường.", "A vertical line would stay in place under this shift.")),
        numeric(q("Đường có x = 8 + 5t, y = 7 − 3t. Khi x = 28 thì y bằng bao nhiêu?", "A line has x = 8 + 5t, y = 7 − 3t. What is y when x = 28?"), -5, undefined, 19, q("Con kiểm tra dấu trước 3t nhé.", "Check the sign before 3t."), q("Con tìm t từ x trước nhé.", "Find t from x first."), q("t = (28 − 8) : 5 = 4 nên y = 7 − 12 = −5.", "t = (28 − 8) ÷ 5 = 4 so y = 7 − 12 = −5.")),
        order(q("Con xếp các bước khử t bằng cách thế trong x = t + 6, y = 5t.", "Order the steps to eliminate t by substitution in x = t + 6, y = 5t."), [q("Rút t = x − 6.", "Isolate t = x − 6."), q("Thế vào y được y = 5(x − 6).", "Substitute to get y = 5(x − 6)."), q("Khai triển và chuyển vế được 5x − y − 30 = 0.", "Expand and rearrange to get 5x − y − 30 = 0.")], q("Muốn thế t thì con cần biết t theo x.", "To substitute for t, first express it in terms of x."), q("Thử t = 0, điểm (6; 0) thỏa phương trình cuối.", "Try t = 0. The point (6; 0) satisfies the final equation.")),
        mc('p6','connect',q("Dạng tham số nào biểu diễn đường thẳng x = 17?", "Which parametric form gives the line x = 17?"), picture([0,0,'vertical'], q("Đường bên phải Oy.", "A line to the right of the y-axis.")), [
          [q("x = t, y = 17", "x = t, y = 17"), "Tọa độ nào cần giữ nguyên?", "Which coordinate must stay fixed?"],
          [q("x = 17, y = t", "x = 17, y = t"), "Tung độ nhận mọi giá trị thực.", "The y-coordinate takes every real value."],
          [q("x = 17 + t, y = t", "x = 17 + t, y = t"), "Thử cho t khác 0.", "Try a nonzero t."]], 1, q("Đường thẳng đứng này có pháp tuyến (1; 0).", "This vertical line has normal (1; 0)."))]},
      apply:{intro:q("Giả sử bản đồ dùng ô vuông, trục Ox hướng đông, trục Oy hướng bắc.", "Assume a square grid with east along positive x and north along positive y."),questions:[
        mc('a1','real-world',q("Trạm xe đã có trên bản đồ. Dữ kiện nào đủ để vẽ duy nhất tuyến thẳng qua trạm?", "A stop is marked. What extra information fixes a unique straight route through it?"), picture([1,0,'stop'], q("Chỉ có trạm A.", "Only stop A is marked.")), [
          [q("Tốc độ của xe buýt", "Speed of the bus"), "Xe chạy cùng tốc độ có thể rẽ hướng khác không?", "Can buses at the same speed head different ways?"],
          [q("Độ dài toàn tuyến xe", "Length of the route"), "Thử xoay đoạn đường quanh trạm.", "Try rotating the segment about the stop."],
          [q("Vị trí trạm kế bên", "Location of the next stop"), "Hai trạm khác vị trí cho một vectơ khác vectơ-không.", "Distinct stops give a nonzero vector."]], 2, q("Đổi thứ tự hai trạm chỉ đảo chiều vectơ.", "Swapping the stops only reverses the vector.")),
        mc('a2','real-world',q("Từ bến (−6; 8), mỗi bước sang đông 3 ô và xuống nam 2 ô. Con nhập công thức nào cho bản đồ?", "From (−6; 8), each step goes 3 squares east and 2 south. Which formula fits the map?"), picture([0,0,'east'], q("Hai đoạn biểu diễn một bước.", "Two segments show one step.")), [
          [q("x = −6 + 3t, y = 8 − 2t", "x = −6 + 3t, y = 8 − 2t"), "Đi về nam thì tung độ giảm.", "Moving south decreases y."],
          [q("x = −6 − 3t, y = 8 − 2t", "x = −6 − 3t, y = 8 − 2t"), "Đi về đông làm x thay đổi thế nào?", "How does eastward travel change x?"],
          [q("x = 6 + 3t, y = −8 − 2t", "x = 6 + 3t, y = −8 − 2t"), "Thử xem t = 0 cho bến nào.", "Which stop do you get at t = 0?"]], 0, q("Sau một bước xe ở (−3; 6).", "After one step the bus is at (−3; 6).")),
        open(q("Hai trạm ở (1; 4) và (5; 6). Con viết phương trình tổng quát của tuyến thẳng rồi kiểm tra trạm (9; 8) có cùng tuyến không.", "Stops are at (1; 4) and (5; 6). Write a general equation and test whether (9; 8) lies on the route."), [q("Tìm pháp tuyến từ hai trạm.", "Find a normal from the stops."), q("Thay tọa độ trạm thứ ba.", "Test the third stop.")], q("Chỉ phương (4; 2) vuông góc với (1; −2). Tuyến có x − 2y + 7 = 0. Vì 9 − 16 + 7 = 0 nên trạm cùng tuyến.", "Direction (4; 2) is perpendicular to (1; −2). The line is x − 2y + 7 = 0. Since 9 − 16 + 7 = 0, the stop lies on it."), q("Con cũng có thể so hai vectơ nối hai cặp trạm liên tiếp.", "You can also compare the vectors between successive stops."))],mission:q("Con đánh dấu hai trạm trên giấy ô vuông rồi viết hai phương trình cho tuyến thẳng qua chúng.", "Mark two stops on grid paper and write two forms of the line through them.")},
      review:{cards:[
        review(1,q("Một điểm đã đủ để kẻ duy nhất một đường chưa?", "Does one point fix a line?"),
        q("Chưa, con cần biết thêm phương.", "No, you also need a direction.")),
        review(2,q("Pháp tuyến có thể là vectơ-không không?", "Can a normal be zero?"),
        q("Không, vectơ-không không cho biết phương.", "No, a zero vector gives no direction.")),
        review(3,q("Từ (a; b) là pháp tuyến, chọn chỉ phương nào?", "Which direction goes with normal (a; b)?"),
        q("(−b; a)", "(−b; a)")),
        review(4,q("Tham số t chạy ở đâu để vẽ cả đường?", "What range of t traces the entire line?"),
        q("t ∈ ℝ", "t ∈ ℝ")),
        review(5,q("Làm sao tìm c nếu đường qua (h; k)?", "How do you find c for a line through (h; k)?"),
        q("c = −ah − bk", "c = −ah − bk"))]}
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

