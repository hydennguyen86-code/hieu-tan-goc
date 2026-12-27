(function(root){
  'use strict';
  var KL=root.KL, S=KL.svg, prefix='m11b15-';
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
  var art=KL.widgets['m11-seq-limits/lab'].model.art;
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
    id:'m11-seq-limits',version:1,minutes:35,
    summary:bi('Có cần chạm vạch đích để khoảng cách tiến tới 0?|Must you touch the finish line for the gap to approach 0?'),
    terms:["Giới hạn|Limit","Dãy hội tụ|Convergent sequence","Tổng riêng|Partial sum","Cấp số nhân lùi vô hạn|Infinite geometric progression with ratio of magnitude below one"].map(bi),
    videos:[{kind:'video',lang:'vi',source:'VietJack THPT Official',verified:'2026-12-28',title:bi('Toán 11 Bài 15: Giới hạn dãy số|Limits of sequences (Vietnamese)'),url:'https://www.youtube.com/watch?v=YWsQkT0o8ug'},
      {kind:'video',lang:'en',source:'The Organic Chemistry Tutor',verified:'2026-12-28',title:bi('Dãy hội tụ và phân kì|Converging and Diverging Sequences Using Limits - Practice Problems'),url:'https://www.youtube.com/watch?v=XdkoTb8PEG0'}],
    steps:{
      hook:{scenario:bi("Giả sử mỗi bước con đi nửa quãng còn lại tới vạch đích, ban đầu cách 64 m.|Suppose each step covers half the remaining distance to a finish line initially 64 m away."),figure:image([[32,16,8,4,2,1],'32 ; 16 ; 8 ; …',0],"Khoảng cách sau sáu bước|Gaps after six steps"),
        prompt:bi('Có cần chạm vạch đích để khoảng cách tiến tới 0?|Must you touch the finish line for the gap to approach 0?'),options:["Phải chạm đích|Yes, contact is needed","Không cần chạm đích|No contact needed","Dừng cách đúng một mét|The gap stays at one metre"].map(bi).map(option),answer:1,
        reveal:bi("Sau sáu bước còn một mét. Cứ chia đôi nữa thì khoảng cách nhỏ tùy ý dù vẫn dương.|After six steps one metre remains. Further halving makes the gap arbitrarily small while it stays positive.")},
      explore:{widget:'m11-seq-limits/lab',intro:bi('Con chọn trò rồi đoán. Mỗi câu chỉ tính lần đầu.|Choose a game and predict. Only the first try counts.'),
        tasks:[task(1,'Đọc giới hạn','Read a limit'),task(2,'Cộng vô hạn','Sum a series')]},
      why:{blocks:[
        chain("Từ lúc nào trở đi?","From which index onward?",[
          step([[1,1/2,1/3,1/4,1/5,1/6],'1/n',0],"Sáu số hạng tiến về đường nét đứt|Six terms approaching the dashed line","Xét uₙ = 1/n với n nguyên dương. Mỗi chấm là một số hạng, vạch đứt biểu diễn mức 0.|Take uₙ = 1/n for positive integers n. Each dot represents one term and the dashed guide marks zero."),
          step([[1,1/2,1/3,1/4,1/5,1/6],'1/n < 1/4',0,1/4],"Dải quanh 0 với bán kính một phần tư|Band within one quarter of zero","Muốn sai số nhỏ hơn 1/4, chọn n từ 5 trở đi. Số hạng thứ tư còn nằm trên biên.|For error below 1/4 take n from 5 onward. The fourth term is still on the boundary."),
          step([[1,1/2,1/3,1/4,1/5,1/6],'n > 1/ε',0,1/8],"Dải hẹp hơn cần chỉ số lớn hơn|A narrower band needs later indices","Với mọi ε dương, chọn n > 1/ε thì 1/n < ε. Mọi số hạng sau đó cũng vậy.|For every positive ε choose n > 1/ε so 1/n < ε. All subsequent terms satisfy it too."),
          step([[4,3.5,3+1/3,3.25,3.2,3+1/6],'3 + 1/n → 3',3,1/3],"Dịch dãy lên ba đơn vị|Shift the sequence up by three","uₙ tiến tới L nếu với mọi sai số dương, từ chỉ số nào đó mọi khoảng cách tới L nhỏ hơn.|uₙ approaches L if for every positive tolerance, all terms from some index onward lie closer to L than that tolerance."),
        ]),
        myth("Một vài số hạng gần L chưa đủ. Phải giữ được mọi số hạng về sau trong dải hẹp tùy chọn.","A few terms near L do not suffice. Every sufficiently late term must stay within any chosen positive tolerance."),
        check(ask("c1","predict","Dãy có số hạng ở vị trí lẻ bằng 0, ở vị trí chẵn bằng 31. Vì sao dãy không tiến tới 0?|Odd-indexed terms are 0 and even-indexed terms are 31. Why does the sequence fail to approach 0?",[
          ["Vì có số hạng bằng 0|Some terms equal 0","Thử dãy hằng bằng 0.|Consider the constant sequence 0."],
          ["Vì số hạng đầu nhỏ hơn 31|The first term is below 31","Một số hạng đầu quyết định cả đuôi dãy sao?|Can the first term determine the tail?"],
          ["Số 31 lặp lại mãi|The value 31 recurs arbitrarily late","Sau mọi mốc vẫn có chỉ số chẵn nằm ngoài dải.|After any cutoff an even index lies outside the band."]
        ],2,"Chọn sai số 1. Không thể tìm đoạn đuôi chỉ gồm các số cách 0 dưới 1.|Choose tolerance 1. No tail consists only of values less than 1 away from 0.",image([[0,31,0,31,0,31],'0 ; 31 ; …',0,1],"Các số hạng chẵn ngoài dải xanh|Even terms outside the green band"))),
        chain("Tính trên phần đuôi dãy","Calculate using the tail",[
          step([[5,4,3+2/3,3.5,3.4,3+2/6],'(3n + 2)/n',3],"Tách thành hằng số và phần nhỏ dần|Split into constant and vanishing parts","Chia tử và mẫu cho n được 3 + 2/n. Phần 2/n tiến về 0 nên giới hạn là 3.|Divide numerator and denominator by n to get 3 + 2/n. Since 2/n vanishes, the limit is 3."),
          step([[1,2,3,4,5,6],'n → +∞'],"Dãy vượt mọi ngưỡng cố định|Sequence eventually exceeds any fixed threshold","Dãy tiến tới +∞ nếu cuối cùng luôn vượt mọi ngưỡng cố định. Đổi dấu cho trường hợp −∞.|A sequence tends to +∞ if it eventually stays above any fixed threshold. Negate it for −∞."),
          step([[-1/2,1/4,-1/8,1/16,-1/32,1/64],'(−1/2)ⁿ → 0',0],"Dao động nhỏ dần|Shrinking oscillations","Khi −1 < q < 1 thì qⁿ tiến về 0, kể cả khi dấu thay đổi.|When −1 < q < 1, qⁿ approaches zero even if signs alternate."),
          step([[4,6,7,7.5,7.75,7.875],'4 + 2 + 1 + …',8],"Tổng riêng tiến tới tám|Partial sums approaching eight","Với số đầu a và q ≠ 1, tổng n số hạng đầu là Sₙ = a(1 − qⁿ)/(1 − q).|Adding n geometric terms gives Sₙ = a(1 − qⁿ)/(1 − q), with first term a and q ≠ 1."),
          step([[4,6,7,7.5,7.75,7.875],'4/(1 − 1/2) = 8',8,0.6],"Khoảng cách đến tám giảm một nửa|Gap to eight halves","Với −1 < q < 1, tổng vô hạn là giới hạn các tổng riêng, bằng a/(1 − q).|For −1 < q < 1 the infinite sum is the limit of partial sums, equal to a/(1 − q)."),
        ]),
        myth("Số hạng tiến về 0 không tự động bảo đảm tổng hội tụ. Công thức trên dành cho cấp số nhân.","Terms approaching zero alone do not guarantee convergence of a sum. This formula is for geometric series."),
        check(ask("c2","compute","Tìm giới hạn của (17n + 11)/(2n + 9) khi n tiến tới +∞.|Find the limit of (17n + 11)/(2n + 9) as n tends to +∞.",[
          ["17/2","Hai hệ số của n còn lại sau khi chia và lấy giới hạn.|The two leading coefficients remain after division and passage to the limit."],
          ["11/9","Các hằng số trở thành gì sau khi chia cho n?|What happens to constants after division by n?"],
          ["17/9","Con đã chia cả mẫu cho n chưa?|Did you divide the whole denominator by n?"]
        ],0,"Viết (17 + 11/n)/(2 + 9/n). Mẫu tiến về 2 khác 0 nên được lấy thương hai giới hạn.|Write (17 + 11/n)/(2 + 9/n). The denominator approaches nonzero 2, so use the quotient of limits.",null)),
      ]},
      summary:{figure:map([[art([1,1/2,1/3,1/4],'1/n',0),'L = 0','L = 0'],[art([1,1.5,1.75,1.875],'1 + 1/2 + …',2),'S = 2','S = 2']],"Giới hạn số hạng và tổng riêng","Limits of terms and partial sums"),keyPoints:[
          step([[1,1/2,1/3,1/4],'1/n',0,0.4],"Các số hạng sau lọt vào dải|Later terms enter the band","Mọi số hạng đủ muộn phải gần giới hạn tùy ý.|All sufficiently late terms must lie arbitrarily close to the limit."),
          step([[-0.5,0.25,-0.125,0.0625],'−1 < q < 1',0],"Đổi dấu vẫn tiến về không|Alternation still approaches zero","qⁿ tiến về 0 nếu −1 < q < 1.|qⁿ tends to 0 if −1 < q < 1."),
          step([[2,3,3.5,3.75],'a/(1 − q)',4],"Tổng riêng tăng tới bốn|Partial sums rising toward four","Với −1 < q < 1, tổng vô hạn bằng a/(1 − q).|For −1 < q < 1 the series sums to a/(1 − q)."),
      ],links:[{lesson:"m11-geometric",note:bi("Nhớ công thức tổng hữu hạn trước khi lấy giới hạn.|Recall the finite sum before passing to a limit.")}]},
      practice:{questions:[
        ask("p1","find-error","Một bạn bác bỏ giới hạn 41 của dãy 41 + 1/n vì không số hạng nào bằng 41. Bạn hiểu sai điều gì?|Someone rejects limit 41 for 41 + 1/n since no term equals 41. What is the misconception?",[
          ["Giới hạn phải dương|Limits must be positive","Điều này có giải thích việc bác bỏ số dương không?|Would that explain rejecting a positive number?"],
          ["Bắt buộc đạt đúng giới hạn|The limit must be attained","Hãy xét khoảng cách thay cho sự bằng nhau.|Consider distance instead of equality."],
          ["Dãy bắt buộc phải tăng nghiêm ngặt|The sequence must be strictly increasing","Lí do bạn nêu liên quan đến chiều biến thiên không?|Does the stated reason involve monotonicity?"]
        ],1,"Khoảng cách là 1/n. Nếu muốn nhỏ hơn 1/200 thì từ n = 201 trở đi đều được.|The gap is 1/n. For a gap below 1/200, every n from 201 onward works.",null),
        ask("p2","what-if","Dãy có giới hạn hữu hạn. Thay một triệu số hạng đầu bằng các số lớn tùy ý nhưng giữ phần còn lại. Điều gì xảy ra?|A sequence has a finite limit. Replace its first million terms by arbitrarily large numbers but keep the rest. What happens?",[
          ["Dãy nhất định tiến ra vô cực|It necessarily tends to infinity","Sau một triệu số hạng thì sao?|What happens after the first million terms?"],
          ["Giới hạn tăng lên|The limit increases","Xét cùng một dải quanh giới hạn ban đầu.|Consider a band around the original limit."],
          ["Giới hạn giữ nguyên|The limit stays fixed","Có thể chọn mốc sau phần bị thay.|Choose a cutoff beyond the changes."]
        ],2,"Với mỗi sai số, lấy mốc lớn hơn cả mốc cũ và chỉ số cuối bị đổi. Từ đó hai dãy giống nhau.|For each tolerance choose a cutoff beyond both the old cutoff and the last change. The sequences agree thereafter.",null),
        ask("p3","connect","Dãy uₙ = (−1/13)ⁿ đổi dấu liên tục. Điều gì giải thích việc dãy vẫn hội tụ?|The sequence uₙ = (−1/13)ⁿ alternates signs. What explains its convergence?",[
          ["Khoảng cách tới 0 co dần về 0|Distance to 0 shrinks to 0","Mỗi lần chỉ còn một phần mười ba độ lớn trước.|Each magnitude is one thirteenth of its predecessor."],
          ["Mọi số hạng đều nhỏ hơn 0|All terms are less than 0","Xét lũy thừa chẵn.|Consider even powers."],
          ["Hai số liên tiếp có tổng bằng 0|Consecutive terms sum to 0","Độ lớn hai số có bằng nhau không?|Are their magnitudes equal?"]
        ],0,"Sai số sau n bước là (1/13)ⁿ. Dấu chỉ quyết định chấm nằm phía nào của mức giới hạn.|The error after n steps is (1/13)ⁿ. Sign only determines which side of the limit a dot lies on.",image([[-1/13,1/13**2,-1/13**3,1/13**4,-1/13**5,1/13**6],'(−1/13)ⁿ',0],"Các chấm hai bên mức không|Dots on both sides of zero")),
        numeric(bi("Cấp số nhân có số đầu 78 và công bội 1/3. Tính tổng vô hạn.|A geometric sequence starts at 78 with common ratio 1/3. Find its infinite sum."),117,null,104,bi("Con mới cộng hai số đầu.|That adds only the first two terms."),bi("Kiểm tra phép chia cho một phân số.|Check division by a fraction."),bi("1 − 1/3 = 2/3 nên tổng là 78 × 3/2 = 117.|1 − 1/3 = 2/3 so the sum is 78 × 3/2 = 117.")),
        order(bi("Xếp cách tìm giới hạn (5n − 7)/(3n + 2) bằng cách chia cho n.|Order the steps for finding the limit of (5n − 7)/(3n + 2) by dividing by n."),["Chia cả tử lẫn mẫu cho n|Divide numerator and denominator by n","Xác định 7/n và 2/n vừa xuất hiện đều tiến về 0|Show the resulting 7/n and 2/n both approach 0","Vì mẫu mới tiến tới 3, kết luận giới hạn bằng 5/3|Since the new denominator approaches 3, conclude the limit is 5/3"].map(bi),bi("Các phân số nhỏ xuất hiện sau thao tác nào?|Which operation introduces the small fractions?"),bi("Mẫu có giới hạn khác không nên quy tắc thương áp dụng được.|The denominator has nonzero limit so the quotient rule applies.")),
        ask("p6","compute","Với uₙ = 12 − n², xu hướng khi n tăng vô hạn là gì?|For uₙ = 12 − n², what happens as n grows without bound?",[
          ["Tiến đến 12|Approaches 12","Phần n² có nhỏ dần không?|Does n² shrink?"],
          ["Tiến tới −∞|Tends to −∞","Bình phương ngày càng lớn được trừ khỏi hằng số.|Increasing squares are subtracted from a constant."],
          ["Tiến tới +∞|Tends to +∞","Kiểm tra dấu trước n².|Check the sign before n²."]
        ],1,"Muốn uₙ < −100 thì chỉ cần n² > 112. Tương tự, dãy cuối cùng thấp hơn mọi ngưỡng âm.|For uₙ < −100 it suffices that n² > 112. Likewise the sequence eventually falls below any negative threshold.",image([[11,8,3,-4,-13,-24],'12 − n²'],"Sáu giá trị giảm dần|Six decreasing values")),
      ]},
      apply:{intro:bi("Giả sử một máy rót nước theo đợt, mỗi đợt sau rót bằng một nửa đợt trước. Mô hình cho phép chia nhỏ tùy ý.|Suppose a dispenser delivers half as much water each round as in the previous round. The model allows arbitrarily small amounts."),questions:[
        ask("a1","real-world","Vì sao mỗi đợt vẫn thêm nước nhưng tổng lượng rót có thể bị chặn?|Why can the total remain bounded despite more water being added each round?",[
          ["Máy ngừng sau vài đợt|It stops after a few rounds","Mô hình có điều kiện dừng không?|Is there a stopping condition?"],
          ["Đợt sau lấy bớt nước ra|Later rounds remove water","Dấu của lượng thêm là gì?|What sign does the added amount have?"],
          ["Lượng thêm giảm theo cấp số nhân|Additions decay geometrically","Công bội dương nhỏ hơn một cho tổng hữu hạn.|A positive ratio below one gives a finite sum."]
        ],2,"Nếu đợt đầu là a thì sau n đợt đã rót 2a(1 − (1/2)ⁿ), luôn dưới 2a.|With first amount a, after n rounds the total is 2a(1 − (1/2)ⁿ), always below 2a.",null),
        ask("a2","real-world","Đợt đầu rót 185 ml. Tổng lượng rót tiến tới bao nhiêu?|The first round delivers 185 ml. What does the cumulative amount approach?",[
          ["370 ml","Giới hạn bằng hai lần lượng đầu.|The limit is twice the initial amount."],
          ["185 ml","Đã tính phần nước các đợt sau chưa?|Have later rounds been included?"],
          ["555 ml","Kiểm tra công bội trong mẫu số.|Check the ratio in the denominator."]
        ],0,"Chia 185 cho 1 − 1/2, tức nhân 185 với 2.|Divide 185 by 1 − 1/2, equivalent to multiplying 185 by 2.",null),
        open(bi("Nếu đợt đầu là 80 ml, sau ít nhất bao nhiêu đợt thì tổng lượng rót còn cách giới hạn dưới 6 ml? Giải thích.|If the first round is 80 ml, after how many rounds is the total first within less than 6 ml of its limit? Explain."),["Tính giới hạn và lượng còn thiếu.|Find the limit and remaining gap.","So với đợt liền trước để chứng minh ít nhất.|Compare the preceding round to prove minimality."].map(bi),bi("Giới hạn là 160 ml. Sau bốn đợt còn thiếu 10 ml, sau năm đợt thiếu 5 ml. Lần đầu đạt yêu cầu là đợt thứ năm.|The limit is 160 ml. Four rounds leave 10 ml and five leave 5 ml. Round five is the first that qualifies."),bi("Sai số giảm một nửa sau mỗi đợt nên các đợt sau vẫn đạt yêu cầu.|The gap halves every round, so later rounds still qualify."))],mission:bi("Gấp đôi một tờ giấy nhiều lần và ghi dãy diện tích phần nhìn thấy.|Fold a sheet in half repeatedly and record the visible areas.")},
      review:{cards:[
        flash(1,"Dãy phải đạt giới hạn không?|Must a sequence attain its limit?","Không, chỉ cần gần tùy ý từ một lúc trở đi.|No, it must eventually stay arbitrarily close."),
        flash(2,"Giới hạn của 1/n?|Limit of 1/n?","0"),
        flash(3,"Khi nào qⁿ tiến về không?|When does qⁿ approach zero?","−1 < q < 1"),
        flash(4,"Tổng vô hạn được định nghĩa ra sao?|How is an infinite sum defined?","Giới hạn hữu hạn của các tổng riêng nếu có.|The finite limit of the partial sums if it exists."),
        flash(5,"Khi nào áp dụng quy tắc thương cho hai giới hạn hữu hạn?|When does the quotient rule apply for finite limits?","Khi giới hạn mẫu khác không.|When the denominator limit is nonzero."),
      ]}}
  });
})(typeof window !== "undefined" ? window : globalThis);
