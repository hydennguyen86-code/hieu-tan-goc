/* One relationship, one manipulable model. All SVG values come from bounded controls. */
(function (KL) {
  'use strict';
  var h = KL.ui.h, bi = KL.ui.bi, models = new Map();
  var blue = '#2353bc', teal = '#087968', amber = '#b64c12', ink = '#1f3155';
  function B(vi,en) { return {vi:vi,en:en}; }
  function key(a,b) { return [a,b].sort().join('|'); }
  function register(a,b,title,control,range,draw) {
    models.set(key(a,b),{title:title,control:control,range:range,draw:draw});
  }
  function repeat(n,f) { return Array.from({length:n},function (_,i) {return f(i);}).join(''); }
  function dot(x,y,r,fill) { return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'"/>'; }
  function line(x,y,u,v,c,w) { return '<path d="M'+x+' '+y+'L'+u+' '+v+'" stroke="'+c+'" stroke-width="'+(w||3)+'" stroke-linecap="round"/>'; }
  function text(x,y,s,c) { return '<text x="'+x+'" y="'+y+'" text-anchor="middle" font-size="19" font-weight="750" fill="'+(c||ink)+'">'+s+'</text>'; }
  function box(x,y,w,d,c,r) { return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+d+'" rx="'+(r||0)+'" fill="'+c+'"/>'; }
  function pair(svg,vi,en) { return {svg:svg,explain:B(vi,en)}; }

  register('p7-reflection','m7-angles',B('Góc nào cộng lại bằng 90°?','Which angles add to 90°?'),
    B('Góc tới','Angle of incidence'),[15,75,5,35],function (n) {
      var a=n*Math.PI/180, dx=137*Math.sin(a), dy=137*Math.cos(a);
      function ray(sign,c) {
        var angle=sign<0 ? 90-n : n-90;
        return line(180,170,180+sign*dx,170-dy,c,4)+
          '<path d="M-9 -6 L5 0 L-9 6Z" fill="'+c+'" transform="translate('+(180+sign*dx*.7)+' '+(170-dy*.7)+') rotate('+angle+')"/>';
      }
      function sector(lo,hi,c) {
        function at(t) { return (180-62*Math.cos(t))+' '+(170-62*Math.sin(t)); }
        return '<path d="M180 170 L'+at(lo)+' A62 62 0 0 1 '+at(hi)+'Z" fill="'+c+'"/>';
      }
      return pair(box(14,170,332,12,'#a6c3e9',4)+sector(0,Math.PI/2-a,'#ffdaba')+
        sector(Math.PI/2-a,Math.PI/2,'#bbd9ff')+line(180,14,180,170,ink,2)+
        line(180,157,193,157,ink,2)+line(193,157,193,170,ink,2)+
        ray(-1,blue)+ray(1,teal)+dot(180,170,4,ink)+
        text(180,211,n+'° + '+(90-n)+'° = 90°'),
        'Góc tới (xanh lam) đo từ pháp tuyến là '+n+'°. Tia tới hợp với mặt gương một góc '+(90-n)+'° (cam). Góc phản xạ cũng bằng '+n+'°.',
        'The incidence angle from the normal is '+n+'° (blue). The angle to the mirror is '+(90-n)+'° (orange). The reflection angle is also '+n+'°.');
    });

  register('b7-photosynthesis','p7-light-shadow',B('Vì sao lá trong bóng râm nhận ít ánh sáng hơn?','Why does a shaded leaf get less light?'),
    B('Số tia bị chắn','Blocked rays'),[0,5,1,2],function(n) {
      var rays=repeat(5,function(i) {
        var x=100+i*40, y=i<n?81:133;
        return line(x,25,x,y,'#ed9e1b',4)+'<path d="M'+(x-7)+' '+(y-6)+'l7 11 7 -11" fill="#ed9e1b"/>';
      });
      return pair(rays+box(80,86,n*40,10,ink,3)+
        '<path d="M42 176 Q122 97 317 147 Q221 240 42 176Z" fill="#44b984"/>'+
        line(28,179,304,149,teal)+repeat(4,function(i){return line(96+i*44,172-i*5,123+i*44,147-i*3,teal,2);})+
        text(312,56,(5-n)+'/5',amber),
        'Có '+(5-n)+' trong 5 tia trực tiếp đến lá. Lá dùng năng lượng ánh sáng để quang hợp. Trong bóng râm, lá vẫn có thể nhận ánh sáng tán xạ.',
        (5-n)+' of 5 direct rays reach the leaf. Photosynthesis uses light energy. Scattered light can still reach a shaded leaf.');
    });

  register('s3-heat','m3-measure',B('Đọc nhiệt kế như đọc thước thế nào?','How is a thermometer like a ruler?'),
    B('Vạch nhiệt độ','Temperature mark'),[0,40,1,24],function(n) {
      return pair(box(78,10,34,182,'#c8deef',15)+box(87,18,16,175,'white',8)+
        box(88,180-n*4,14,n*4+12,'#df4a42',5)+dot(95,194,19,'#df4a42')+
        repeat(41,function(i){var y=180-i*4;return line(118,y,i%10?128:145,y,ink,1.4)+(i%10?'':text(166,y+6,i));})+
        line(100,180-n*4,232,180-n*4,amber,2)+text(285,186-n*4,n+' °C',amber),
        'Giữa 20 và 30 có 10 khoảng bằng nhau. Mỗi khoảng là 1 °C. Cột đỏ dừng ở '+n+' °C.',
        'Ten equal intervals separate 20 and 30. Each is 1 °C. The red column ends at '+n+' °C.');
    });

  register('m3-perimeter-area','m3-mul-div',B('Vì sao diện tích dùng phép nhân?','Why multiply to find area?'),
    B('Số cột','Columns'),[1,6,1,4],function(n) {
      return pair(repeat(3*n,function(i){return box(180-23*n+i%n*46,21+Math.floor(i/n)*46,43,43,['#a4dbff','#7dcfc1','#ffd596'][Math.floor(i/n)],5);})+
        text(180,201,'3 × '+n+' = '+(3*n)+' cm²'),
        'Mỗi ô có diện tích 1 cm². Có 3 hàng, mỗi hàng '+n+' ô. Đếm theo hàng cho cùng kết quả với phép nhân.',
        'Each square covers 1 cm². Three rows of '+n+' squares give the same total as multiplying.');
    });

  register('c7-atom','c7-elements',B('Đổi số proton thì nguyên tố có đổi không?','Do protons determine the element?'),
    B('Số proton','Protons'),[3,10,1,8],function(n) {
      var symbol=['Li','Be','B','C','N','O','F','Ne'][n-3];
      function shell(r,count) {
        return '<circle cx="110" cy="110" r="'+r+'" fill="none" stroke="#98b2db" stroke-width="2"/>'+
          repeat(count,function(i){var a=i*2*Math.PI/count;return dot(110+Math.cos(a)*r,110+Math.sin(a)*r,7,blue);});
      }
      return pair(shell(47,2)+shell(90,n-2)+dot(110,110,28,'#ffdfb2')+text(110,116,n+' p⁺',amber)+
        box(228,53,110,116,'#c8f2e5',15)+text(251,83,n,teal)+
        '<text x="283" y="139" text-anchor="middle" font-size="46" font-weight="800" fill="'+teal+'">'+symbol+'</text>',
        'Nguyên tử trung hoà này có '+n+' proton và '+n+' electron. Số proton là số hiệu nguyên tử của '+symbol+'. Mỗi chấm xanh là một electron.',
        'This neutral atom has '+n+' protons and '+n+' electrons. The proton count is the atomic number of '+symbol+'. Each blue dot is one electron.');
    });

  register('p7-speed','p7-braking',B('Trước khi phanh, xe đã đi bao xa?','How far does the car travel before braking?'),
    B('Tốc độ (m/s)','Speed (m/s)'),[5,25,5,15],function(n) {
      function car(x,c) {return box(x-19,85,38,18,c,5)+box(x-12,74,23,15,c,5)+dot(x-11,105,6,ink)+dot(x+11,105,6,ink);}
      return pair(line(26,115,334,115,ink)+car(40,'#9baac4')+car(40+n*11,blue)+
        repeat(6,function(i){return line(40+i*55,120,40+i*55,130,ink,2)+text(40+i*55,153,i*5);})+
        line(40,51,40+n*11,51,teal,4)+text(40+n*5.5,36,'1 s',teal)+text(180,200,n+' m/s × 1 s = '+n+' m'),
        'Nếu xe giữ nguyên tốc độ trong 1 giây phản ứng, xe đi thêm '+n+' m. Quãng đường phanh còn phải cộng riêng.',
        'At constant speed during one second of reaction time the car travels '+n+' m. Braking distance comes after that.');
    });

  register('m7-angles','m7-parallel',B('Hai góc so le trong có gì giống nhau?','What do alternate interior angles share?'),
    B('Góc tại giao điểm trên','Angle at the upper crossing'),[35,80,5,55],function(n) {
      var a=n*Math.PI/180,d=42/Math.tan(a),x=180+d,y=180-d;
      var wedge='<path d="M0 0H-36 A36 36 0 0 0 '+(-36*Math.cos(a))+' '+(36*Math.sin(a))+'Z" fill="#ffc477"/>';
      return pair('<g transform="translate('+x+' 67)">'+wedge+'</g><g transform="translate('+y+' 151) rotate(180)">'+wedge+'</g>'+
        line(20,67,340,67,blue)+line(20,151,340,151,blue)+line(180+2.35*d,10.3,180-2.35*d,207.7,teal)+
        text(x-69,94,n+'°',amber)+text(y+69,138,n+'°',amber),
        'Hai đường xanh lam song song. Khi đường cắt đổi hướng, hai góc so le trong vẫn cùng bằng '+n+'°.',
        'The blue lines are parallel. As the transversal turns, both alternate interior angles remain '+n+'°.');
    });

  register('m7-proportion','m7-proportional',B('Cùng đơn giá, gấp số vở thì số tiền đổi ra sao?','At a fixed price, what happens when the quantity doubles?'),
    B('Gấp số vở lên','Scale the quantity by'),[1,4,1,2],function(n) {
      function books(k,y) {
        return repeat(k*2,function(i) {
          return box(12+i*24,y,20,30,blue,3)+line(17+i*24,y+6,17+i*24,y+25,'#bcdcff',2);
        });
      }
      return pair(books(1,18)+books(n,111)+text(274,41,'6 000 đ')+
        text(274,134,6*n+' 000 đ')+text(92,88,'↓ × '+n,teal)+text(274,88,'↓ × '+n,teal)+
        text(180,194,'2 : 6 = '+(2*n)+' : '+(6*n),blue),
        'Gốc: 2 quyển giá 6 nghìn đồng. Một quyển giá 6 : 2 = 3 nghìn. Vậy '+2*n+' quyển giá '+2*n+' × 3 = '+6*n+' nghìn đồng. Cả số vở và số tiền cùng gấp '+n+' lần.',
        'Start with 2 books for 6 thousand đồng. Each costs 3 thousand. So '+2*n+' books cost '+6*n+' thousand đồng. Both quantities scale by '+n+'.');
    });

  register('p7-speed','m7-proportional',B('Đi đều thì quãng đường có tỉ lệ thuận với thời gian?','At constant speed, is distance proportional to time?'),
    B('Thời gian (giây)','Time (seconds)'),[1,5,1,3],function(n) {
      return pair(line(46,16,46,178,ink,2)+line(46,178,334,178,ink,2)+
        repeat(6,function(i){return text(46+i*54,204,i)+text(22,184-i*29,i*2)+
          (i?line(48,178-i*29,316,178-i*29,'#c7dbea',1):'');})+
        line(46,178,316,33,blue,3)+line(46+n*54,178,46+n*54,178-n*29,teal,2)+
        line(46,178-n*29,46+n*54,178-n*29,teal,2)+dot(46+n*54,178-n*29,7,amber)+
        text(76,22,'m')+text(341,205,'s'),
        'Mỗi giây đi thêm 2 m. Sau '+n+' giây đi được '+2*n+' m. Thương '+2*n+' : '+n+' luôn là 2 m/s. Các điểm nằm trên đường thẳng qua gốc.',
        'At 2 m/s, '+n+' seconds gives '+2*n+' m. The ratio stays at 2 m/s. The graph is a straight line through the origin.');
    });

  register('s3-static','m3-clock',B('Tại sao thấy chớp rồi mới nghe sấm?','Why do we see lightning before hearing thunder?'),
    B('Khoảng chờ (giây)','Delay (seconds)'),[1,6,1,3],function(n) {
      var x=45+n*45;
      return pair(dot(38,40,19,'#a3bdd5')+dot(59,34,24,'#a3bdd5')+dot(81,43,15,'#a3bdd5')+
        '<path d="M46 49L21 98H43L31 132L71 78H49L66 49Z" fill="#f0aa13"/>'+
        repeat(n,function(i){return '<path d="M'+(55+i*45)+' 89q22 22 0 44" fill="none" stroke="#267ac4" stroke-width="3"/>';})+
        dot(x,110,9,teal)+line(x,120,x,143,teal,5)+line(45,154,x,154,ink,2)+text(180,194,n+' × 340 m = '+340*n+' m'),
        'Ánh sáng đến nhanh hơn âm thanh. Mỗi giây chờ tương ứng khoảng 340 m âm truyền trong không khí. Chờ '+n+' giây nghĩa là âm đi khoảng '+340*n+' m.',
        'Light arrives before sound. Sound travels roughly 340 m per second in air. In '+n+' seconds it travels about '+340*n+' m.');
    });

  register('b7-respiration','b7-photosynthesis',B('Cây có hô hấp khi đang quang hợp không?','Do plants respire while photosynthesising?'),
    B('Ánh sáng (0 = tối, 1 = sáng)','Light (0 = dark, 1 = light)'),[0,1,1,1],function(n) {
      return pair(box(0,0,360,224,n?'#eefaf3':'#182c51',12)+dot(50,42,22,n?'#ffbf47':'#f3f7ff')+
        (n?line(70,61,118,99,'#dd8b1f',5):dot(59,34,20,'#182c51'))+
        '<path d="M38 147Q70 64 158 77Q142 162 38 147Z" fill="#48b982"/>'+line(24,162,130,99,teal,5)+
        (n?text(239,60,'CO₂ + H₂O',blue)+text(241,87,'↓',blue)+text(241,116,'C₆H₁₂O₆ + O₂',blue):
          text(240,105,'C₆H₁₂O₆ + O₂','#fff'))+
        text(240,149,'↓',n?amber:'#ffd491')+text(238,182,'CO₂ + H₂O',n?amber:'#ffd491'),
        n?'Có. Khi đủ ánh sáng, lá quang hợp tạo glucose và oxygen. Tế bào vẫn hô hấp để giải phóng năng lượng. Đây là sơ đồ chất, chưa cân bằng số phân tử.':
          'Trong tối, lá ngừng quang hợp. Tế bào vẫn dùng glucose và oxygen để hô hấp hiếu khí, tạo carbon dioxide, nước và giải phóng năng lượng.',
        n?'Yes. With enough light, photosynthesis produces glucose and oxygen. Respiration continues to release energy. This diagram shows substances, not balanced equations.':
          'In darkness photosynthesis stops. Aerobic respiration continues using glucose and oxygen and releases energy, carbon dioxide and water.');
    });

  // Each model explains both the observation and the mathematical representation.
  register('s1-sky','m1-numbers-10',B('Con nhìn thấy mấy ngôi sao?','How many stars can you see?'),
    B('Số sao','Stars'),[1,10,1,5],function(n) {
      return pair(box(0,0,360,224,'#162956',16)+repeat(n,function(i) {
        return '<path transform="translate('+(48+66*(i%5))+' '+(54+68*Math.floor(i/5))+')" d="M0 -24L6 -7 24 -7 10 4 15 22 0 11 -15 22 -10 4 -24 -7 -6 -7Z" fill="#ffdd76"/>';
      })+text(180,196,n,'white'), 'Nhìn trời đêm. Đếm từng sao một. Có '+n+' ngôi sao trong hình.',
        'Look at the night sky. Count each star once. The picture shows '+n+' stars.');
    });

  register('s2-habitats','m2-more-less',B('Nhóm nào đông hơn bên bờ ao?','Which group is larger at the pond?'),
    B('Số cá trong ao','Fish in the pond'),[1,7,1,6],function(n) {
      var fish=repeat(n,function(i) {
        return '<g transform="translate('+(32+48*i)+' 155)"><path d="M-7 0L-20 -10V10Z" fill="#de6420"/><ellipse rx="14" ry="9" fill="#ff9638"/>'+dot(7,-2,2,ink)+'</g>';
      });
      var birds=repeat(4,function(i) {
        return '<g transform="translate('+(32+48*i)+' 63)">'+line(-4,3,-4,22,ink,2)+dot(0,0,13,teal)+dot(6,-11,8,teal)+dot(8,-13,2,'white')+'<path d="M13 -13l9 3 -9 3Z" fill="#e28221"/></g>';
      });
      var vi=n===4?'Hai nhóm bằng nhau.':n>4?'Cá nhiều hơn chim '+(n-4)+' con.':'Chim nhiều hơn cá '+(4-n)+' con.';
      var en=n===4?'The groups are equal.':n>4?'There are '+(n-4)+' more fish than birds.':'There are '+(4-n)+' more birds than fish.';
      return pair(box(0,82,360,28,'#94d590')+box(0,110,360,114,'#b9e6ff')+birds+fish+
        text(180,207,Math.max(n,4)+' − '+Math.min(n,4)+' = '+Math.abs(n-4)),
        'Chim đứng trên bờ. Cá sống dưới nước. Ghép từng cặp để so sánh. '+vi,
        'Birds stand on the bank. Fish live in water. Match one to one. '+en);
    });

  register('s4-water','m4-fractions',B('Nước đá tan được mấy phần?','What fraction of the ice has melted?'),
    B('Số viên đã tan hết','Fully melted cubes'),[0,8,1,3],function(n) {
      return pair(repeat(8,function(i) {
        var x=58+81*(i%4),y=52+78*Math.floor(i/4);
        return i<n?'<path transform="translate('+x+' '+y+')" d="M0 -30Q34 9 13 23Q0 32 -13 23Q-34 9 0 -30" fill="#2472c5"/>':
          box(x-26,y-26,52,52,'#a9def6',9)+line(x-16,y-7,x-7,y-16,'white',4);
      })+text(180,202,n+'/8',blue),
        'Ban đầu có 8 viên đá cùng khối lượng. '+n+' viên tan hết, các viên khác còn nguyên. Phần khối lượng đã chuyển từ rắn sang lỏng là '+n+'/8. Giọt nước là kí hiệu cho một viên tan hết.',
        'Start with 8 equal masses of ice. Each drop represents a fully melted cube. The others remain intact. The liquid fraction by mass is '+n+'/8.');
    });

  register('s5-soil','m5-area-units',B('Vùng đất trồng cây rộng bao nhiêu?','How much land is planted?'),
    B('Số dải đất đã trồng','Planted strips'),[1,10,1,4],function(n) {
      return pair(box(96,28,160,160,'#eac7a1')+box(96,28,16*n,160,'#78ca93')+
        repeat(11,function(i){return line(96+16*i,28,96+16*i,188,'white',1)+line(96,28+16*i,256,28+16*i,'white',1);})+
        text(176,21,'1 km')+text(51,114,'1 km')+text(176,213,n*10+' ha',teal),
        'Ô đất vuông cạnh 1 km rộng 100 ha. Mỗi ô nhỏ là 1 ha. Trồng cây phủ đất ở '+n+' dải tạo vùng phủ xanh '+n*10+' ha. Rễ cây giúp giữ đất.',
        'The square is 1 km on each side, or 100 ha. Each cell is 1 ha. The '+n+' green strips cover '+n*10+' ha. Roots help hold soil in place.');
    });

  register('b6-cell-division','m6-powers',B('Vì sao số tế bào là một luỹ thừa của 2?','Why is the cell count a power of two?'),
    B('Số lần phân chia đồng loạt','Rounds of division'),[0,5,1,3],function(n) {
      var count=Math.pow(2,n);
      return pair(repeat(count,function(i) {
        var x=180-20*(Math.min(count,8)-1)+40*(i%8),y=89-20*(Math.ceil(count/8)-1)+40*Math.floor(i/8);
        return dot(x,y,17,'#87d8bc')+dot(x+2,y-2,6,teal);
      })+text(180,207,'2'+'⁰¹²³⁴⁵'[n]+' = '+count),
        'Bắt đầu từ 1 tế bào. Mỗi lượt, tất cả tế bào đều chia đôi và không có tế bào chết. Sau '+n+' lượt có '+count+' tế bào.',
        'Start with one cell. All cells split in two at each round and none die. After '+n+' rounds there are '+count+' cells.');
    });

  register('p8-density','m8-linear-function',B('Tại sao hai khối cùng chất có khối lượng khác nhau?','Why can blocks of the same material have different masses?'),
    B('Thể tích (cm³)','Volume (cm³)'),[1,5,1,3],function(n) {
      return pair(repeat(n,function(i){return box(22,149-i*26,70,24,'#79c7ca',3);})+
        line(155,18,155,174,ink,2)+line(155,174,340,174,ink,2)+
        line(155,174,315,34,blue,3)+line(155+32*n,174,155+32*n,174-n*28,teal,2)+
        dot(155+32*n,174-28*n,6,amber)+text(155+32*n,198,n)+text(130,180-n*28,2*n)+
        text(134,22,'g')+text(272,215,'cm³')+text(55,200,2*n+' g'),
        'Vật liệu đồng nhất có khối lượng riêng 2 g/cm³. Mỗi khối 1 cm³ nặng 2 g. Khối lượng m = 2V nên đồ thị là đường thẳng đi qua gốc. Với V = '+n+' cm³, m = '+2*n+' g.',
        'Density is 2 g/cm³. Each 1 cm³ block has mass 2 g. The graph of m = 2V passes through the origin. At '+n+' cm³ the mass is '+2*n+' g.');
    });

  register('p9-mechanical-energy','m9-square-roots',B('Động năng tăng bốn lần thì tốc độ tăng mấy lần?','What if kinetic energy quadruples?'),
    B('Tốc độ (m/s)','Speed (m/s)'),[1,5,1,2],function(n) {
      return pair(dot(42,44,20,blue)+line(68,44,68+n*48,44,teal,5)+
        '<path transform="translate('+(68+n*48)+' 44)" d="M-6 -10L12 0 -6 10Z" fill="'+teal+'"/>'+
        repeat(n*n,function(i){return box(31+i%5*25,78+24*Math.floor(i/5),22,21,'#f3aa50',4);})+
        text(249,110,n*n+' J',amber)+text(249,153,'√'+n*n+' = '+n,blue),
        'Giữ khối lượng 2 kg. Mỗi ô cam biểu diễn 1 J động năng. Với đơn vị đã chọn, động năng bằng bình phương tốc độ. Tốc độ là căn bậc hai không âm của '+n*n+', tức '+n+' m/s.',
        'Keep mass at 2 kg. Each orange square represents 1 J. In these units, kinetic energy equals speed squared. Speed is the nonnegative square root of '+n*n+', or '+n+' m/s.');
    });

  // Lô 01 · Toán 3 (cùng môn): Tiền Việt Nam + Phép nhân, phép chia; Xem đồng hồ + Chữ số La Mã
  register('m3-money','m3-mul-div',B('20 000 đồng mua được tối đa mấy quyển vở?','How many notebooks can 20,000 đồng buy?'),
    B('Giá mỗi quyển (nghìn đồng)','Price per notebook (thousand đồng)'),[3,9,1,6],function(n) {
      var q=Math.floor(20/n), r=20%n, w=n*16, remW=r*16;
      var chunks=repeat(q,function(i) {
        var x=20+i*w;
        return box(x+2,68,w-4,46,i%2?'#7dcfc1':'#8ec6fa',6)+
          line(x+8,75,x+8,107,i%2?teal:blue,2)+text(x+w/2+2,98,n,ink);
      });
      var remBox=r?('<rect x="'+(20+q*w+2)+'" y="68" width="'+(remW-4)+'" height="46" rx="6" fill="#ffe1bd" stroke="'+amber+'" stroke-width="2" stroke-dasharray="5 3"/>'+
        text(Math.min(334,20+q*w+remW/2),98,r,amber)):'';
      var ticks=repeat(5,function(i){var x=20+i*80;return line(x,30,x,50,ink,1.5);});
      var cmp=r?text(180,152,r+' < '+n,amber):text(180,152,'0 < '+n,teal);
      var vi=r
        ?'Có cố định 20 000 đồng, mỗi quyển giá '+n+' 000 đồng. Chia 20 cho '+n+' được tối đa '+q+' quyển, hết '+(q*n)+' 000 đồng và còn dư '+r+' 000 đồng. Vì '+r+' < '+n+' nên tiền thừa không đủ mua thêm một quyển.'
        :'Có cố định 20 000 đồng, mỗi quyển giá '+n+' 000 đồng. Chia hết 20 cho '+n+' được đúng '+q+' quyển, hết '+(q*n)+' 000 đồng và không còn tiền thừa (dư 0 đồng).';
      var en=r
        ?'With a fixed 20,000 đồng and '+n+',000 đồng per notebook, you can buy at most '+q+' notebooks for '+(q*n)+',000 đồng with '+r+',000 đồng left. Since '+r+' < '+n+', the remainder cannot buy another notebook.'
        :'With a fixed 20,000 đồng and '+n+',000 đồng per notebook, 20 divides evenly by '+n+' into '+q+' notebooks for '+(q*n)+',000 đồng with 0 đồng left.';
      return pair(text(180,22,'20 000 đ',ink)+box(20,30,320,20,'#dce9f7',5)+ticks+
        chunks+remBox+cmp+text(180,198,q+' × '+n+' + '+r+' = 20',ink),vi,en);
    });

  register('m3-clock','m3-roman',B('Kim giờ chỉ số La Mã nào vào giờ đúng?','Which Roman numeral shows each exact hour?'),
    B('Giờ đúng','Exact hour'),[1,12,1,4],function(n) {
      var romans=['I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII'];
      var rom=romans[n-1], cx=112, cy=112, a=(n%12)*Math.PI/6-Math.PI/2;
      var hx=Math.round((cx+44*Math.cos(a))*10)/10, hy=Math.round((cy+44*Math.sin(a))*10)/10;
      var rx=Math.round((cx+84*Math.cos(a))*10)/10, ry=Math.round((cy+84*Math.sin(a))*10)/10;
      var ticks=repeat(12,function(i) {
        var ang=i*Math.PI/6-Math.PI/2, r1=i%3?82:78;
        return line(Math.round((cx+r1*Math.cos(ang))*10)/10,Math.round((cy+r1*Math.sin(ang))*10)/10,
          Math.round((cx+90*Math.cos(ang))*10)/10,Math.round((cy+90*Math.sin(ang))*10)/10,ink,i%3?2:3);
      });
      var cardinals=text(112,51,'XII',ink)+text(180,119,'III',ink)+text(112,187,'VI',ink)+text(44,119,'IX',ink);
      var otherHours=repeat(12,function(i){
        if(i%3===0) return '';
        var rad=i*Math.PI/6-Math.PI/2;
        return '<text x="'+(112+68*Math.cos(rad))+'" y="'+(118+68*Math.sin(rad))+'" text-anchor="middle" font-size="19" font-weight="700" fill="'+ink+'">'+romans[i-1]+'</text>';
      });
      var minHand=line(cx,cy,112,61,teal,4)+'<path d="M107 64L112 55L117 64Z" fill="'+teal+'"/>';
      var hrHand=line(cx,cy,hx,hy,amber,7);
      var noteVi=n===4?' Lưu ý IV = 5 − 1 = 4 (một số đồng hồ ngoài đời in IIII, ở đây dùng chuẩn IV).':
        n===9?' Lưu ý IX = 10 − 1 = 9 (đặt I bên trái X để bớt 1).':
        n===12?' Lúc 12 giờ, kim ngắn (cam) chồng lên kim dài (xanh) cùng chỉ XII.':'';
      var noteEn=n===4?' Note IV = 5 − 1 = 4 (some real clocks print IIII; here we use standard IV).':
        n===9?' Note IX = 10 − 1 = 9 (I before X subtracts 1).':
        n===12?' At 12:00, the shorter orange hour hand overlaps the longer teal minute hand at XII.':'';
      return pair('<circle cx="'+cx+'" cy="'+cy+'" r="94" fill="#ffffff" stroke="#8aa8d1" stroke-width="4"/>'+
        ticks+cardinals+otherHours+dot(rx,ry,4,amber)+minHand+hrHand+dot(cx,cy,6,ink)+
        '<rect x="228" y="34" width="118" height="156" rx="14" fill="#eef5ff" stroke="#b6cde9" stroke-width="2"/>'+
        '<text x="287" y="102" text-anchor="middle" font-size="38" font-weight="800" fill="'+amber+'">'+rom+'</text>'+
        line(248,122,326,122,'#bdd2ee',2)+text(287,162,n+':00',blue),
        'Kim phút cố định ở XII để chỉ giờ đúng. Kim giờ chỉ vào '+rom+', ứng với '+n+' giờ đúng.'+noteVi,
        'The minute hand stays fixed at XII for an exact hour. The hour hand points to '+rom+', showing '+n+':00.'+noteEn);
    });

  // Lô 02 · Liên môn Lớp 3: Cây đậu + Bảng số liệu; Ngày đêm + Đồng hồ 24 giờ
  register('s3-plant-parts','m3-data-tables',B('Đếm lá cây đậu rồi ghi vào bảng như thế nào?','How do we record a bean plant’s leaves in a table?'),
    B('Ngày quan sát','Observation day'),[2,8,2,4],function(n) {
      var days=[2,4,6,8], counts=[0,2,4,6], idx=days.indexOf(n), c=counts[idx];
      var stemTop=150-(28+idx*24);
      var roots=line(86,154,86,184,'#7c4d25',3)+line(86,164,62,188,'#7c4d25',2.5)+
        line(86,164,110,188,'#7c4d25',2.5)+line(86,174,72,196,'#7c4d25',2)+line(86,174,100,196,'#7c4d25',2);
      var leavesSvg=repeat(c/2,function(i) {
        var ly=126-i*26;
        return '<path d="M86 '+ly+'Q54 '+(ly-14)+' 46 '+(ly-2)+'Q58 '+(ly+10)+' 86 '+ly+'Z" fill="#44b984" stroke="'+teal+'" stroke-width="1.5"/>'+
          '<path d="M86 '+ly+'Q118 '+(ly-14)+' 126 '+(ly-2)+'Q114 '+(ly+10)+' 86 '+ly+'Z" fill="#44b984" stroke="'+teal+'" stroke-width="1.5"/>'+
          line(86,ly,54,ly-2,teal,1.5)+line(86,ly,118,ly-2,teal,1.5);
      });
      var shoot=c===0?dot(86,stemTop,5,'#8ad49c'):'';
      var header='<rect x="184" y="20" width="158" height="32" rx="8" fill="#dce9f7"/>'+
        dot(224,36,8,'#f0aa13')+line(224,24,224,21,'#f0aa13',2)+line(224,48,224,51,'#f0aa13',2)+
        '<path d="M294 42Q304 24 316 32Q308 46 294 42Z" fill="#44b984" stroke="'+teal+'" stroke-width="1.5"/>'+
        line(264,20,264,196,'#b6cde9',1.5);
      var rows=repeat(4,function(i) {
        var y=58+i*34, active=i===idx;
        return '<rect x="184" y="'+y+'" width="158" height="30" rx="6" fill="'+(active?'#ffe5c2':'#f7faff')+
          '" stroke="'+(active?amber:'#c8daef')+'" stroke-width="'+(active?2.2:1.2)+'"/>'+
          (active?'<path d="M170 '+(y+9)+'L180 '+(y+15)+'L170 '+(y+21)+'Z" fill="'+amber+'"/>':'')+
          text(224,y+22,days[i],active?amber:ink)+text(304,y+22,counts[i],active?amber:teal);
      });
      return pair(box(20,154,132,52,'#dfc09a',8)+line(20,154,152,154,'#8f6234',2.5)+
        roots+line(86,154,86,stemTop,teal,5)+leavesSvg+shoot+header+rows,
        'Số liệu mẫu giả định của một cây đậu: rễ ở dưới đất, thân ở giữa, lá xanh có gân. Ở ngày '+n+', hàng ngày '+n+' và cột số lá cắt nhau ở '+c+' lá thật. Không phải mọi loài cây đều mọc lá đúng theo lịch này.',
        'Assumed sample data for one bean plant: roots stay in soil, stem stands upright, and green veined leaves grow above. On day '+n+', row '+n+' meets the leaf column at '+c+' true leaves. Not all plants follow this exact schedule.');
    });

  register('s3-day-night','m3-clock',B('Trái Đất quay thì giờ và ngày đêm đổi ra sao?','How does Earth’s spin link day, night, and clock time?'),
    B('Giờ Mặt Trời (24 giờ)','Solar hour (24-hour)'),[0,20,4,12],function(n) {
      var cx=146, cy=112, r=66;
      var rad=Math.PI-(n-12)*Math.PI/12;
      var mx=Math.round((cx+r*Math.cos(rad))*10)/10, my=Math.round((cy+r*Math.sin(rad))*10)/10;
      var isDay=(n===8||n===12||n===16);
      var sunRays=repeat(5,function(i){var y=44+i*34;return line(16,y,54,y,'#f0aa13',3.5)+'<path d="M50 '+(y-6)+'L62 '+y+'L50 '+(y+6)+'Z" fill="#f0aa13"/>';});
      var earth='<path d="M'+cx+' '+(cy-r)+'A'+r+' '+r+' 0 0 0 '+cx+' '+(cy+r)+'Z" fill="#bce4ff"/>'+
        '<path d="M'+cx+' '+(cy-r)+'A'+r+' '+r+' 0 0 1 '+cx+' '+(cy+r)+'Z" fill="#1e335c"/>'+
        '<circle cx="'+cx+'" cy="'+cy+'" r="'+r+'" fill="none" stroke="'+ink+'" stroke-width="2.5"/>'+
        '<line x1="'+cx+'" y1="'+(cy-r)+'" x2="'+cx+'" y2="'+(cy+r)+'" stroke="#ffffff" stroke-width="2" stroke-dasharray="5 4"/>'+
        dot(176,84,2.5,'#ffffff')+dot(192,126,2,'#ffffff')+dot(172,148,2.5,'#ffffff')+
        '<path d="M132 104A16 16 0 1 0 158 100" fill="none" stroke="'+ink+'" stroke-width="2"/>'+
        '<path d="M153 96L161 101L152 106Z" fill="'+ink+'"/>'+dot(cx,cy,3.5,ink);
      var marker=dot(mx,my,10,'#d93829')+dot(mx,my,4,'#ffffff');
      var hAng=(n%12)*Math.PI/6-Math.PI/2;
      var chx=Math.round((294+22*Math.cos(hAng))*10)/10, chy=Math.round((96+22*Math.sin(hAng))*10)/10;
      var hh=(n<10?'0':'')+n+':00';
      var badge=isDay?dot(294,42,10,'#f0aa13'):'<path d="M298 33A10 10 0 1 0 298 51A7.5 7.5 0 1 1 298 33Z" fill="#2c4a82"/>';
      var clockCard='<rect x="240" y="22" width="108" height="178" rx="14" fill="'+(isDay?'#eef7ff':'#e6ecf7')+'" stroke="#b6cde9" stroke-width="2"/>'+
        badge+'<circle cx="294" cy="96" r="34" fill="#ffffff" stroke="#8aa8d1" stroke-width="3"/>'+
        line(294,96,294,70,teal,3)+line(294,96,chx,chy,amber,5)+dot(294,96,4,ink)+
        text(294,168,hh,isDay?amber:ink);
      var phaseVi=n===12?'chính trưa (nửa sáng, đối diện Mặt Trời)':n===0?'nửa đêm (nửa tối, khuất hẳn nắng)':isDay?'ban ngày (trong nửa sáng)':'ban đêm (trong nửa tối)';
      var phaseEn=n===12?'solar noon (lit half, facing the Sun)':n===0?'midnight (dark half, facing away)':isDay?'daytime (inside the lit half)':'nighttime (inside the dark half)';
      return pair(sunRays+earth+marker+clockCard,
        'Nhìn từ trên cực Bắc, nắng cố định từ bên trái còn Trái Đất tự quay ngược chiều kim đồng hồ. Lúc '+hh+', điểm đỏ ở '+phaseVi+'. Mô hình dùng quy ước đơn giản 12:00 trưa, 00:00 nửa đêm ở xích đạo; không phải mọi nơi đều mọc lúc 6:00.',
        'Viewed from above the North Pole, sunlight comes from the left while Earth spins counter-clockwise. At '+hh+', the red marker is in '+phaseEn+'. This simplified equatorial solar-time model uses 12:00 noon and 00:00 midnight; sunrise is not 6:00 everywhere.');
    });

  // Lô 03 · Toán 7 (cùng môn): Bất đẳng thức tam giác + Tam giác cân; Đa thức + Biểu thức đại số
  register('m7-triangle-sides','m7-isosceles',B('Hai cạnh bên 5 cm, cạnh đáy nào ghép thành tam giác cân?','With two 5 cm sides, which bases form an isosceles triangle?'),
    B('Độ dài cạnh đáy (cm)','Base length (cm)'),[2,12,1,6],function(n) {
      var u=24, cx=180, by=158, xL=Math.round((cx-n*u/2)*10)/10, xR=Math.round((cx+n*u/2)*10)/10;
      var svg='', vi='', en='';
      if (n<10) {
        var h=Math.sqrt(25-n*n/4)*u, ay=Math.round((by-h)*10)/10;
        var mLx=Math.round(((xL+cx)/2-18)*10)/10, mRx=Math.round(((xR+cx)/2+18)*10)/10, mY=Math.round(((by+ay)/2-4)*10)/10;
        svg='<polygon points="'+xL+','+by+' '+xR+','+by+' '+cx+','+ay+'" fill="'+(n===5?'#d8f5ea':'#dcebff')+'"/>'+
          line(xL,by,cx,ay,blue,4)+line(xR,by,cx,ay,blue,4)+line(xL,by,xR,by,n===5?blue:amber,4)+
          dot(xL,by,4,ink)+dot(xR,by,4,ink)+dot(cx,ay,4,ink)+
          text(mLx,mY,'5',blue)+text(mRx,mY,'5',blue)+text(cx,182,n+' cm',n===5?blue:amber)+
          text(cx,212,n===5?'5 = 5 = 5 (5 + 5 > 5)':'5 + 5 > '+n,teal);
        vi=n===5
          ?'Hai cạnh bên cố định đều 5 cm. Khi đáy cũng bằng 5 cm, bất đẳng thức 5 + 5 > 5 đúng và cả ba cạnh bằng nhau, tạo thành tam giác đều (trường hợp đặc biệt của tam giác cân).'
          :'Hai cạnh bên cố định đều 5 cm. Vì tổng hai cạnh bên 5 + 5 = 10 cm lớn hơn đáy '+n+' cm nên hai đầu que khép kín thành một tam giác cân có đáy '+n+' cm.';
        en=n===5
          ?'Both fixed legs are 5 cm. With a 5 cm base, 5 + 5 > 5 holds and all three sides are equal, forming an equilateral triangle (a special isosceles triangle).'
          :'Both fixed legs are 5 cm. Since 5 + 5 = 10 cm is greater than the '+n+' cm base, the two legs meet above the base to form an isosceles triangle.';
      } else if (n===10) {
        svg=line(xL,by,xR,by,amber,4)+line(xL,142,cx-2,142,blue,4)+line(cx+2,142,xR,142,blue,4)+
          dot(xL,by,4,ink)+dot(xR,by,4,ink)+'<circle cx="'+cx+'" cy="142" r="5" fill="#fff" stroke="'+amber+'" stroke-width="2.5"/>'+
          text(cx-60,128,'5',blue)+text(cx+60,128,'5',blue)+text(cx,182,'10 cm',amber)+
          text(cx,212,'5 + 5 = 10 (×)',amber);
        vi='Khi đáy bằng 10 cm, tổng hai cạnh bên 5 + 5 = 10 cm chỉ vừa đủ nằm bẹt thành đoạn thẳng trên đáy, chiều cao bằng 0 nên không tạo thành tam giác.';
        en='At a 10 cm base, 5 + 5 = 10 cm so the two legs lie flat along the base with zero height; no triangle can form.';
      } else {
        var eLx=Math.round((xL+118)*10)/10, eRx=Math.round((xR-118)*10)/10;
        svg=line(xL,by,xR,by,amber,4)+line(xL,by,eLx,136,blue,4)+line(xR,by,eRx,136,blue,4)+
          '<line x1="'+eLx+'" y1="136" x2="'+eRx+'" y2="136" stroke="#d93829" stroke-width="2.5" stroke-dasharray="4 3"/>'+
          dot(xL,by,4,ink)+dot(xR,by,4,ink)+dot(eLx,136,4,'#d93829')+dot(eRx,136,4,'#d93829')+
          text(Math.round((xL+eLx)/2),126,'5',blue)+text(Math.round((xR+eRx)/2),126,'5',blue)+
          text(cx,182,n+' cm',amber)+text(cx,212,'5 + 5 < '+n+' (×)',amber);
        vi='Khi đáy bằng '+n+' cm, tổng hai cạnh bên 5 + 5 = 10 cm nhỏ hơn '+n+' cm nên còn hở '+(n-10)+' cm, hai cạnh bên không chạm nhau và không tạo thành tam giác.';
        en='At a '+n+' cm base, 5 + 5 = 10 cm is shorter than '+n+' cm, leaving a '+(n-10)+' cm gap; the legs cannot meet and no triangle forms.';
      }
      return pair(svg,vi,en);
    });

  register('m7-polynomial','m7-algebraic-expressions',B('Ghép n hình vuông liền nhau cần bao nhiêu que?','How many sticks build a row of n touching squares?'),
    B('Số hình vuông (n)','Number of squares (n)'),[1,6,1,4],function(n) {
      var s=46, x0=Math.round(180-n*s/2), y0=38, y1=84, total=3*n+1;
      var first=line(x0,y0,x0,y1,blue,5)+line(x0,y0,x0+s,y0,blue,5)+line(x0,y1,x0+s,y1,blue,5)+line(x0+s,y0,x0+s,y1,blue,5);
      var rest=repeat(n-1,function(k) {
        var i=k+1, xL=x0+i*s, xR=xL+s;
        return line(xL,y0,xR,y0,teal,5)+line(xL,y1,xR,y1,teal,5)+line(xR,y0,xR,y1,teal,5);
      });
      var joints=repeat(n+1,function(i){var x=x0+i*s;return dot(x,y0,3.5,ink)+dot(x,y1,3.5,ink);});
      var nums=repeat(n,function(i){return text(x0+i*s+s/2,68,i+1,ink);});
      var shared=n-1;
      return pair(first+rest+joints+nums+
        text(180,138,'4 + 3 × '+shared+' = '+total,teal)+
        text(180,184,'3n + 1 = '+total,blue),
        'Hình vuông đầu cần 4 que (xanh lam). Mỗi trong '+shared+' hình vuông nối tiếp dùng chung một cạnh đứng nên chỉ thêm 3 que (xanh ngọc). Tổng số que là 4 + 3(n − 1) = 3n + 1 = '+total+' que (không phải 4n = '+(4*n)+' vì tránh đếm trùng '+shared+' cạnh chung).',
        'The first square uses 4 sticks (blue). Each of the '+shared+' added squares shares one vertical edge, adding only 3 sticks (teal). The total is 4 + 3(n − 1) = 3n + 1 = '+total+' sticks (not 4n = '+(4*n)+', which double-counts '+shared+' shared edges).');
    });

  // Lô 04 · Lý 7 & Liên môn Lớp 7: Sóng âm + Phản xạ âm; Phương pháp KHTN + Biểu đồ dữ liệu
  register('p7-sound','p7-sound-reflection',B('Vì sao đứng gần tường không nghe thấy tiếng vang?','Why don’t you hear an echo close to a wall?'),
    B('Khoảng cách tới tường (m)','Distance to wall (m)'),[5,35,5,15],function(n) {
      var wx=40+n*8, t=(2*n)/340, tStr=t.toFixed(3), isEcho=t>=1/15;
      var tx=Math.round((34+t*1200)*10)/10, threshX=114;
      var wall=box(wx,24,14,82,'#8ea7c7',3)+repeat(4,function(i){return line(wx+3,34+i*18,wx+11,28+i*18,ink,1.5);});
      var outRay=line(50,48,wx-6,48,blue,3.5)+'<path d="M'+(wx-12)+' 42L'+(wx-2)+' 48L'+(wx-12)+' 54Z" fill="'+blue+'"/>';
      var retRay='<path d="M'+(wx-6)+' 82L50 82" stroke="'+teal+'" stroke-width="3.5" stroke-dasharray="6 4" stroke-linecap="round"/>'+
        '<path d="M56 76L46 82L56 88Z" fill="'+teal+'"/>';
      var timeline=box(34,158,292,16,'#eaf2fb',6)+box(34,158,threshX-34,16,'#ffd9b8',6)+
        '<line x1="'+threshX+'" y1="146" x2="'+threshX+'" y2="184" stroke="'+amber+'" stroke-width="2" stroke-dasharray="4 3"/>'+
        dot(tx,166,7,isEcho?teal:amber);
      return pair(dot(34,65,12,blue)+'<path d="M48 56Q54 65 48 74" fill="none" stroke="'+blue+'" stroke-width="2.5"/>'+
        wall+outRay+retRay+text(180,130,'d = '+n+' m  →  2d = '+(2*n)+' m',ink)+timeline+
        text(180,210,'t = '+tStr+' s '+(isEcho?'≥ 1/15 s':'< 1/15 s'),isEcho?teal:amber),
        'Giả định tốc độ âm trong không khí là 340 m/s và tường cứng phẳng. Âm đi tới tường rồi dội về hết 2d = '+(2*n)+' m trong t = '+tStr+' s. '+(isEcho?'Vì t ≥ 1/15 s (≈ 0,067 s) nên tai tách được tiếng vang riêng biệt.':'Vì t < 1/15 s (≈ 0,067 s) nên âm phản xạ hòa vào âm trực tiếp, chưa thành tiếng vang.'),
        'Assuming sound travels at 340 m/s in air off a hard wall, the round trip is 2d = '+(2*n)+' m in t = '+tStr+' s. '+(isEcho?'Since t ≥ 1/15 s (≈ 0.067 s), you hear a distinct echo.':'Since t < 1/15 s (≈ 0.067 s), the reflected sound blends with the original sound instead of forming an echo.'));
    });

  register('p7-methods','m7-data',B('Khi đo lặp lại 5 lần, điểm lệch hẳn nói lên điều gì?','In 5 repeated measurements, what does a far-off reading tell you?'),
    B('Lần đo đang xem','Selected trial'),[1,5,1,4],function(n) {
      var vals=[2.4,2.5,2.4,3.6,2.5], idx=n-1, v=vals[idx], diff=Math.abs(v-2.5).toFixed(1);
      var hdr=box(14,14,132,26,'#dce9f7',6)+text(46,34,'#',ink)+text(106,34,'s',ink);
      var rows=repeat(5,function(i) {
        var y=44+i*33, active=i===idx, isOut=i===3;
        return '<rect x="14" y="'+y+'" width="132" height="29" rx="6" fill="'+(active?'#ffe5c2':'#f7faff')+
          '" stroke="'+(active?amber:isOut?'#d93829':'#c8daef')+'" stroke-width="'+(active?2.2:1.4)+'"'+(isOut&&!active?' stroke-dasharray="4 2"':'')+'/>'+
          text(46,y+21,i+1,active?amber:ink)+text(106,y+21,vals[i].toFixed(1),active?amber:isOut?'#d93829':teal);
      });
      function py(val){return Math.round((174-(val-2.0)*62)*10)/10;}
      var grid=line(188,44,188,178,ink,2)+line(188,178,346,178,ink,2)+
        repeat(3,function(k){var val=2+k, y=py(val);return line(188,y,342,y,'#dce6f2',1.2)+text(172,y+6,val,ink);});
      var pts=vals.map(function(val,i){return (206+i*32)+','+py(val);}).join(' ');
      var marks=repeat(5,function(i) {
        var x=206+i*32, y=py(vals[i]), active=i===idx, isOut=i===3;
        var shape=isOut
          ?'<path d="M'+x+' '+(y-8)+'L'+(x+8)+' '+y+'L'+x+' '+(y+8)+'L'+(x-8)+' '+y+'Z" fill="'+(active?amber:'#d93829')+'"/>'
          :dot(x,y,active?7:5.5,active?amber:blue);
        return (active?'<line x1="'+x+'" y1="44" x2="'+x+'" y2="178" stroke="'+amber+'" stroke-width="1.8" stroke-dasharray="4 3"/>':'')+
          shape+text(x,204,i+1,active?amber:ink);
      });
      var noteVi=idx===3
        ?'Số liệu giả định của 5 lần bấm giờ xe lăn (đơn vị s). Lần 4 đo được 3,6 s, lệch 1,1 s so với mốc 2,5 s của nhóm còn lại (2,4–2,5 s). Không tự ý xóa bỏ hay kết luận hỏng đồng hồ khi chưa có bằng chứng; cần kiểm tra thao tác và đo lại.'
        :'Số liệu giả định của 5 lần bấm giờ xe lăn (đơn vị s). Lần '+n+' cho '+v.toFixed(1)+' s, chênh '+diff+' s so với mốc 2,5 s và nằm sát nhóm các lần đo ổn định. So sánh cùng lần 4 (3,6 s) để thấy vai trò của đo lặp lại.';
      var noteEn=idx===3
        ?'Assumed data for 5 repeated cart-timing trials (in seconds). Trial 4 reads 3.6 s, differing by 1.1 s from 2.5 s while the other four cluster at 2.4–2.5 s. Do not discard it or blame a broken timer without proof; check the procedure and re-measure.'
        :'Assumed data for 5 repeated cart-timing trials (in seconds). Trial '+n+' reads '+v.toFixed(1)+' s, differing by '+diff+' s from 2.5 s and staying close to the main cluster. Compare with trial 4 (3.6 s) to see why repeated trials matter.';
      return pair(hdr+rows+grid+'<polyline points="'+pts+'" fill="none" stroke="#7ca3d6" stroke-width="2.5"/>'+
        marks+text(274,30,v.toFixed(1)+' s',amber),noteVi,noteEn);
    });

  // Lô 05 · Hóa 7 & Liên môn Lớp 7: Phân tử + Liên kết; Lập công thức theo hoá trị + Tỉ lệ thức
  register('c7-molecules','c7-bonds',B('Chỉ số trong công thức có phải là số liên kết không?','Is a formula subscript the same as the number of bonds?'),
    B('Phân tử (1: H₂, 2: O₂, 3: H₂O)','Molecule (1: H₂, 2: O₂, 3: H₂O)'),[1,3,1,2],function(n) {
      function cross(x,y){return '<path d="M'+(x-4)+' '+(y-4)+'L'+(x+4)+' '+(y+4)+'M'+(x+4)+' '+(y-4)+'L'+(x-4)+' '+(y+4)+'" stroke="'+amber+'" stroke-width="2.5" stroke-linecap="round"/>';}
      function sharedPair(x,y){return '<rect x="'+(x-14)+'" y="'+(y-11)+'" width="28" height="22" rx="11" fill="#e6f8f1" stroke="'+teal+'" stroke-width="1.8" stroke-dasharray="4 2"/>'+dot(x-5,y,4.5,blue)+cross(x+6,y);}
      var svg='', vi='', en='';
      if (n===1) {
        svg='<circle cx="136" cy="92" r="52" fill="none" stroke="#8aa8d1" stroke-width="2.5"/>'+
          '<circle cx="224" cy="92" r="52" fill="none" stroke="#d89b6a" stroke-width="2.5"/>'+
          dot(114,92,19,'#dcebff')+text(114,99,'H',blue)+dot(246,92,19,'#ffe5c9')+text(246,99,'H',amber)+
          sharedPair(180,92)+text(180,178,'H₂   (H — H)',blue)+text(180,210,'2 × H',ink);
        vi='Phân tử H₂ gồm 2 nguyên tử H (chỉ số 2) góp chung 1 cặp electron tạo 1 liên kết đơn để mỗi H có 2 electron lớp ngoài. Chỉ số 2 cho biết số nguyên tử, không phải số liên kết. Đây là sơ đồ phẳng, không thể hiện hình dạng không gian thật.';
        en='H₂ has 2 H atoms (subscript 2) sharing 1 electron pair (a single bond) so each H reaches 2 outer electrons. The subscript 2 counts atoms, not bonds. This flat diagram is a simplified model, not a true 3D shape.';
      } else if (n===2) {
        svg='<circle cx="132" cy="92" r="56" fill="none" stroke="#8aa8d1" stroke-width="2.5"/>'+
          '<circle cx="228" cy="92" r="56" fill="none" stroke="#d89b6a" stroke-width="2.5"/>'+
          dot(110,92,20,'#dcebff')+text(110,99,'O',blue)+dot(250,92,20,'#ffe5c9')+text(250,99,'O',amber)+
          sharedPair(180,74)+sharedPair(180,110)+
          dot(86,58,4,blue)+dot(96,52,4,blue)+dot(86,126,4,blue)+dot(96,132,4,blue)+
          cross(274,58)+cross(264,52)+cross(274,126)+cross(264,132)+
          text(180,178,'O₂   (O = O)',blue)+text(180,210,'2 × O',ink);
        vi='Phân tử O₂ gồm 2 nguyên tử O (chỉ số 2) dùng chung 2 cặp electron (liên kết đôi) để mỗi O đủ 8 electron lớp ngoài. Chỉ số 2 chỉ số nguyên tử O; số cặp electron chung quyết định liên kết đôi. Sơ đồ phẳng không biểu diễn kích thước thật.';
        en='O₂ has 2 O atoms (subscript 2) sharing 2 electron pairs (a double bond) so each O reaches 8 outer electrons. The subscript 2 counts O atoms, while the 2 shared pairs form a double bond. This flat model omits true 3D size.';
      } else {
        svg='<circle cx="90" cy="92" r="42" fill="none" stroke="#8aa8d1" stroke-width="2.5"/>'+
          '<circle cx="180" cy="92" r="52" fill="none" stroke="#d89b6a" stroke-width="2.5"/>'+
          '<circle cx="270" cy="92" r="42" fill="none" stroke="#8aa8d1" stroke-width="2.5"/>'+
          dot(74,92,18,'#dcebff')+text(74,99,'H',blue)+dot(180,92,20,'#ffe5c9')+text(180,99,'O',amber)+
          dot(286,92,18,'#dcebff')+text(286,99,'H',blue)+
          sharedPair(130,92)+sharedPair(230,92)+
          cross(172,50)+cross(188,50)+cross(172,134)+cross(188,134)+
          text(180,178,'H₂O   (H — O — H)',blue)+text(180,210,'2 × H + 1 × O',ink);
        vi='Phân tử H₂O gồm 2 nguyên tử H và 1 nguyên tử O. Nguyên tử O góp chung 1 cặp electron với mỗi H (tổng 2 cặp dùng chung) để O đạt 8 và mỗi H đạt 2 electron lớp ngoài. Sơ đồ phẳng chỉ minh hoạ sự dùng chung electron, không thể hiện góc liên kết thật.';
        en='H₂O has 2 H atoms and 1 O atom. Oxygen shares 1 electron pair with each H (2 shared pairs total) so O reaches 8 and each H reaches 2 outer electrons. This flat diagram illustrates sharing only, not the real bent bond angle.';
      }
      return pair(svg,vi,en);
    });

  register('c7-formula-write','m7-proportion',B('Vì sao tỉ số nguyên tử ngược với tỉ số hoá trị?','Why is the atom ratio the inverse of the valence ratio?'),
    B('Hợp chất (1: MgO, 2: Al₂O₃, 3: CO₂)','Compound (1: MgO, 2: Al₂O₃, 3: CO₂)'),[1,3,1,2],function(n) {
      var list=[
        {f:'MgO',aSym:'Mg',bSym:'O',a:2,b:2,x:1,y:1,romA:'II',romB:'II'},
        {f:'Al₂O₃',aSym:'Al',bSym:'O',a:3,b:2,x:2,y:3,romA:'III',romB:'II'},
        {f:'CO₂',aSym:'C',bSym:'O',a:4,b:2,x:1,y:2,romA:'IV',romB:'II'}
      ];
      var d=list[n-1], T=d.x*d.a, W=288, sw=W/T;
      var topBar=repeat(d.x,function(i) {
        var bx=36+i*d.a*sw, bw=d.a*sw;
        var ticks=repeat(d.a-1,function(k){var tx=bx+(k+1)*sw;return '<line x1="'+tx+'" y1="42" x2="'+tx+'" y2="82" stroke="#ffffff" stroke-width="1.5" stroke-dasharray="3 3"/>';});
        return box(bx+2,42,bw-4,40,'#8ec6fa',7)+ticks+text(bx+bw/2,69,d.aSym+' ('+d.romA+')',ink);
      });
      var botBar=repeat(d.y,function(i) {
        var bx=36+i*d.b*sw, bw=d.b*sw;
        var ticks=repeat(d.b-1,function(k){var tx=bx+(k+1)*sw;return '<line x1="'+tx+'" y1="94" x2="'+tx+'" y2="134" stroke="#ffffff" stroke-width="1.5" stroke-dasharray="3 3"/>';});
        return box(bx+2,94,bw-4,40,'#7dcfc1',7)+ticks+text(bx+bw/2,121,d.bSym+' ('+d.romB+')',ink);
      });
      var guides='<line x1="36" y1="34" x2="36" y2="142" stroke="'+amber+'" stroke-width="2" stroke-dasharray="4 3"/>'+
        '<line x1="324" y1="34" x2="324" y2="142" stroke="'+amber+'" stroke-width="2" stroke-dasharray="4 3"/>';
      return pair(text(180,26,d.f,amber)+guides+topBar+botBar+
        text(180,170,d.x+' × '+d.a+' = '+d.y+' × '+d.b+' = '+T,ink)+
        text(180,204,d.x+'/'+d.y+' = '+d.b+'/'+d.a,blue),
        'Sơ đồ đếm suất hoá trị cho '+d.f+': '+d.aSym+' hoá trị '+d.romA+', '+d.bSym+' hoá trị '+d.romB+'. Để hai tổng bằng nhau ('+d.x+' × '+d.a+' = '+d.y+' × '+d.b+' = '+T+'), tỉ số nguyên tử '+d.x+'/'+d.y+' bằng nghịch đảo tỉ số hoá trị '+d.b+'/'+d.a+'. Đây là sơ đồ đếm suất cho hợp chất hai nguyên tố thông thường (không tự ý rút gọn mọi công thức phân tử và khác cấu tạo liên kết thật).',
        'Valence-slot diagram for '+d.f+': '+d.aSym+' has valence '+d.romA+' and '+d.bSym+' has valence '+d.romB+'. Equal totals ('+d.x+' × '+d.a+' = '+d.y+' × '+d.b+' = '+T+') force the atom ratio '+d.x+'/'+d.y+' to equal the inverse valence ratio '+d.b+'/'+d.a+'. This counting diagram applies to standard binary compounds—it is not a bond-structure drawing, and not every molecular formula can be reduced.');
    });

  // Lô 06 · Sinh 7 & Liên môn Lớp 7: Vận chuyển ở thực vật + Quang hợp; Sinh trưởng + Bài toán dữ liệu
  register('b7-plant-transport','b7-photosynthesis',B('Nước và chất hữu cơ đi theo hai con đường nào trong cây?','Which two pathways carry water and organic sugar in a plant?'),
    B('Dòng vận chuyển (0: mạch gỗ, 1: mạch rây)','Pathway (0: xylem, 1: phloem)'),[0,1,1,0],function(n) {
      var isPhloem=n===1;
      var soil=box(36,164,168,46,'#dfc09a',8)+line(36,164,204,164,'#8f6234',2.5)+
        line(118,164,118,196,'#7c4d25',3)+line(118,174,90,198,'#7c4d25',2.5)+line(118,174,146,198,'#7c4d25',2.5);
      var stem='<rect x="102" y="42" width="34" height="124" rx="8" fill="#daf2e6" stroke="'+teal+'" stroke-width="2"/>';
      var bud=dot(119,30,11,'#62c28e')+dot(132,36,6,'#f0aa13');
      var leaf='<path d="M136 102Q178 66 208 94Q178 126 136 102Z" fill="#44b984" stroke="'+teal+'" stroke-width="1.8"/>'+
        line(136,102,194,95,teal,1.5)+dot(186,44,12,'#f0aa13');
      var xylColor=isPhloem?'#b5c7de':blue, xylW=isPhloem?2:4.5;
      var phlColor=isPhloem?amber:'#dec3ae', phlW=isPhloem?4.5:2;
      var xylem=line(112,162,112,50,xylColor,xylW)+line(112,102,148,100,xylColor,isPhloem?1.5:3.5)+
        (isPhloem?'':'<path d="M106 144L112 132L118 144Z" fill="'+blue+'"/><path d="M106 106L112 94L118 106Z" fill="'+blue+'"/><path d="M106 68L112 56L118 68Z" fill="'+blue+'"/>');
      var phloem='<path d="M126 48L126 162" stroke="'+phlColor+'" stroke-width="'+phlW+'" stroke-dasharray="6 3" stroke-linecap="round"/>'+
        '<path d="M150 104L126 104" stroke="'+phlColor+'" stroke-width="'+(isPhloem?3.5:1.5)+'" stroke-dasharray="5 3"/>'+
        (isPhloem?'<path d="M120 68L126 56L132 68Z" fill="'+amber+'"/><path d="M120 134L126 146L132 134Z" fill="'+amber+'"/>':'');
      var card='<rect x="224" y="34" width="122" height="148" rx="14" fill="'+(isPhloem?'#fff4e6':'#eef5ff')+'" stroke="'+(isPhloem?amber:blue)+'" stroke-width="2"/>'+
        '<text x="285" y="92" text-anchor="middle" font-size="'+(isPhloem?'22':'28')+'" font-weight="800" fill="'+(isPhloem?amber:blue)+'">'+(isPhloem?'C₆H₁₂O₆':'H₂O')+'</text>'+
        '<text x="285" y="144" text-anchor="middle" font-size="28" font-weight="800" fill="'+(isPhloem?amber:blue)+'">'+(isPhloem?'↑  ↓':'↑')+'</text>';
      return pair(soil+stem+bud+leaf+xylem+phloem+card,
        isPhloem
          ?'Mạch rây (nét đứt cam) vận chuyển chất hữu cơ tạo ra từ quang hợp ở lá đến nơi cần dùng hoặc dự trữ: vừa có thể đi lên ngọn, quả non vừa có thể đi xuống thân và rễ (không phải luôn chỉ đi xuống).'
          :'Mạch gỗ (nét liền xanh lam) vận chuyển nước và muối khoáng từ đất qua rễ lên thân tới lá để cung cấp nước cho quang hợp. Rễ hút nước và muối khoáng, không hút đường từ đất.',
        isPhloem
          ?'Phloem (dashed orange) carries organic sugar made by photosynthesis in leaves from source to sinks—moving both upward to growing shoots/fruits and downward to stems and roots, not strictly downward.'
          :'Xylem (solid blue) carries water and dissolved minerals upward from roots through the stem to leaves to supply photosynthesis. Roots absorb water and minerals, not sugar from soil.');
    });

  register('b7-growth','m7-data-problems',B('Tuần cây cao nhất có phải tuần cây lớn nhanh nhất không?','Is the tallest week the same as the fastest-growing week?'),
    B('Mốc tuần đang xem','Selected week'),[1,4,1,2],function(n) {
      var hs=[0,4,14,20,22], hNow=hs[n], dh=hs[n]-hs[n-1];
      function py(cm){return Math.round((184-cm*6)*10)/10;}
      var yNow=py(hNow);
      var ruler=box(44,36,12,148,'#dce9f7',4)+line(56,184,122,184,'#8f6234',2.5)+
        repeat(3,function(k){var cm=k*10, y=py(cm);return line(44,y,60,y,ink,1.8)+text(24,y+6,cm,ink);});
      var plant=line(88,184,88,yNow,teal,5)+
        '<path d="M88 '+yNow+'Q72 '+(yNow-10)+' 66 '+(yNow-2)+'Q74 '+(yNow+6)+' 88 '+yNow+'Z" fill="#44b984"/>'+
        '<path d="M88 '+yNow+'Q104 '+(yNow-10)+' 110 '+(yNow-2)+'Q102 '+(yNow+6)+' 88 '+yNow+'Z" fill="#44b984"/>'+
        '<line x1="56" y1="'+yNow+'" x2="'+(166+n*40)+'" y2="'+yNow+'" stroke="'+amber+'" stroke-width="1.5" stroke-dasharray="4 3"/>';
      var axes=line(166,36,166,184,ink,2)+line(166,184,342,184,ink,2)+
        line(166,py(10),336,py(10),'#dce6f2',1.2)+line(166,py(20),336,py(20),'#dce6f2',1.2)+
        text(166,24,'cm',ink);
      var pts=hs.map(function(v,i){return (166+i*40)+','+py(v);}).join(' ');
      var seg=line(166+(n-1)*40,py(hs[n-1]),166+n*40,yNow,amber,5);
      var dots=repeat(5,function(i) {
        var x=166+i*40, y=py(hs[i]), active=i===n;
        return dot(x,y,active?7:5,active?amber:blue)+text(x,208,i,active?amber:ink);
      });
      var cmpVi=n===2?'Đây là khoảng tuần tăng mạnh nhất (+10 cm), dù chưa phải tuần cây cao nhất (tuần 4 đạt 22 cm).':
        n===4?'Đây là tuần cây cao nhất (22 cm), nhưng mức tăng tuần này chỉ +2 cm—thấp hơn nhiều so với khoảng tuần 1→2 (+10 cm).':
        'So sánh độ dốc: tuần 1→2 tăng mạnh nhất (+10 cm), còn tuần 4 mới là điểm cao nhất (22 cm).';
      var cmpEn=n===2?'This is the largest weekly increase (+10 cm), even though the plant is tallest at week 4 (22 cm).':
        n===4?'This is the tallest week (22 cm), yet the weekly gain is only +2 cm—much smaller than week 1→2 (+10 cm).':
        'Compare slope and height: week 1→2 has the largest jump (+10 cm), whereas week 4 reaches the greatest height (22 cm).';
      return pair(ruler+plant+axes+'<polyline points="'+pts+'" fill="none" stroke="#7ca3d6" stroke-width="2.5"/>'+
        seg+dots+text(274,26,hNow+' cm (+'+dh+')',amber),
        'Số liệu giả định chiều cao cây (trục bắt đầu từ 0 cm). Tuần '+n+': cây cao '+hNow+' cm, tăng +'+dh+' cm so với tuần '+(n-1)+'. '+cmpVi+' Chiều cao tăng phản ánh sinh trưởng, không bao gồm toàn bộ phát triển và không suy đoán nguyên nhân ngoài dữ liệu.',
        'Assumed plant height data (axis starts at 0 cm). Week '+n+': height is '+hNow+' cm, up +'+dh+' cm from week '+(n-1)+'. '+cmpEn+' Height gain reflects growth rather than full development, and no outside cause is assumed.');
    });

  register('m7-probability','m7-rational',B('Vẫn ba màu, cơ hội có đổi không?','Three colours. Do the odds change?'),
    B('Số phần xanh trong 8 phần bằng nhau','Blue sectors out of 8 equal sectors'),[1,6,1,3],function(n){
      var wheel=repeat(8,function(i){
        function at(j){var a=j*Math.PI/4;return (108+84*Math.sin(a))+' '+(111-84*Math.cos(a));}
        var fill=i<n?blue:i===7?teal:'#f7b54a';
        return '<path d="M108 111 L'+at(i)+' A84 84 0 0 1 '+at(i+1)+'Z" fill="'+fill+'" stroke="white" stroke-width="2"/>'+
          (i<n?dot(108+59*Math.sin((i+.5)*Math.PI/4),111-59*Math.cos((i+.5)*Math.PI/4),4,'white'):'');
      });
      return pair(wheel+dot(108,111,6,ink)+text(270,81,n+' / 8',blue)+text(270,111,'=',ink)+text(270,142,n*12.5+'%',blue),
        'Kim quay công bằng. Có '+n+' phần xanh có chấm trắng trong 8 phần bằng nhau. Xác suất trúng màu xanh là '+n+'/8, tức '+String(n*12.5).replace('.',',')+'%.',
        'On a fair spin, '+n+' of 8 equal sectors are blue with white dots. The probability of blue is '+n+'/8, or '+n*12.5+'%.');
    });

  register('p6-measuring','m6-fractions',B('Thêm vạch chia, điểm đo có đổi chỗ?','More ticks. Does the point move?'),
    B('Số khoảng tính từ 0 trên thước trên','Intervals from zero on the top ruler'),[1,5,1,3],function(n){
      function ruler(y,k,c){
        var x=40+56*n;
        return box(40,y,280,32,'#e8eff9',4)+box(40,y,56*n,32,c,3)+
          repeat(k+1,function(i){return line(40+i*280/k,y,40+i*280/k,y+17,ink,2);})+
          dot(x,y,6,'#c13c24')+text(40,y+57,'0')+text(300,y+57,'1 cm')+text(165,y+57,(n*k/5)+'/'+k+' cm',ink);
      }
      return pair(line(40+56*n,18,40+56*n,68,'#c13c24',2)+line(40+56*n,99,40+56*n,146,'#c13c24',2)+ruler(32,5,'#8ac5ff')+ruler(139,10,'#80ded0'),
        'Hai chấm đỏ thẳng hàng. Mỗi khoảng trên được chia đôi ở thước dưới nên '+n+'/5 cm = '+2*n+'/10 cm.',
        'The red dots line up. Each top interval is split in two below, so '+n+'/5 cm = '+2*n+'/10 cm.');
    });

  register('m8-identities','m8-factoring',B('Cắt một góc, diện tích còn bao nhiêu?','What area remains after cutting off a corner?'),
    B('Cạnh hình vuông bị cắt (cm)','Side of the removed square (cm)'),[1,5,1,2],function(n){
      var u=15,d=(6-n)*u,t=n*u;
      return pair(text(77,29,'6² − '+n+'²')+text(249,29,'('+6+' − '+n+')('+6+' + '+n+')')+
        box(32,57,d,t,'#92bdfd')+box(32,57+t,90,d,'#65d6b7')+
        '<rect x="'+(32+d)+'" y="57" width="'+t+'" height="'+t+'" fill="#fff4ed" stroke="'+amber+'" stroke-dasharray="4 3"/>'+
        text(144,109,'=')+box(166,102-d/2,90,d,'#65d6b7')+box(256,102-d/2,t,d,'#92bdfd')+
        text(180,190,'36 − '+n*n+' = '+(6-n)+' × '+(6+n)+' = '+(36-n*n)+' cm²'),
        'Cạnh ban đầu luôn là 6 cm. Xoay mảnh xanh lam rồi ghép vào bên phải. Hai mảnh giữ nguyên diện tích, được hình chữ nhật '+(6-n)+' cm × '+(6+n)+' cm.',
        'The original side stays at 6 cm. Rotate the blue piece and move it to the right. The same area forms a '+(6-n)+' cm × '+(6+n)+' cm rectangle.');
    });

  register('b7-animal-exchange','m7-data',B('Một ngày đêm trong ao','A day and night in a pond'),
    B('Số giờ kể từ 6 giờ sáng','Hours since 6 am'),[0,24,1,12],function(n){
      // A fictional series for reading a graph, not an oxygen forecast.
      var readings=[4,4,5,5,6,7,7,8,8,9,9,10,10,9,9,8,8,7,7,6,6,5,5,4,4];
      function x(i){return 42+i*12;}
      function y(i){return 174-11*readings[i];}
      var hr=(6+n)%24, time=String(hr).padStart(2,'0')+':00';
      var chart=box(42,50,144,124,'#fff1be')+box(186,50,144,124,'#d9defa')+
        repeat(3,function(i){return text(23,180-55*i,5*i)+line(42,174-i*55,330,174-i*55,'#98a7c1',1);})+
        repeat(24,function(i){return line(x(i),y(i),x(i+1),y(i+1),teal,3);})+
        repeat(5,function(i){return text(x(i*6),202,['6h','12h','18h','0h','6h'][i]);});
      return pair(chart+line(x(n),y(n),x(n),174,amber,2)+dot(x(n),y(n),6,amber)+
        text(180,30,time+'   ·   O₂ '+readings[n]+' mg/L'),
        'Số liệu minh họa. '+time+(n>=18?' hôm sau':'')+', mỗi lít nước có '+readings[n]+' mg O₂. '+(n<12?'Khi đủ sáng, quang hợp có thể tạo nhiều O₂ hơn lượng được dùng.':'Trong đêm, hô hấp vẫn dùng O₂ dù không còn quang hợp.'),
        'Illustrative data. At '+time+(n>=18?' the next day':'')+', each litre contains '+readings[n]+' mg of O₂. '+(n<12?'In daylight, production can exceed use.':'At night, respiration continues using O₂ without photosynthesis.'));
    });

  register('b7-responses','p7-sound-reflection',B('Tiếng vọng đi qua mấy lượt?','How far does the echo travel?'),
    B('Thời gian chờ tiếng vọng (ms)','Echo delay (ms)'),[5,40,5,20],function(n){
      var end=55+n*7, d=Number((340*n/2000).toFixed(2));
      var scene='<path d="M30 77 Q15 62 3 68 L12 91 Q21 88 30 103 Q39 88 48 91 L57 68 Q45 62 30 77" fill="#543479"/>'+
        box(end,33,13,104,'#526688',3)+line(55,57,end-6,57,blue,3)+line(55,114,end-6,114,teal,3)+
        '<path d="M'+(end-15)+' 50l11 7 -11 7Z" fill="'+blue+'"/><path d="M65 107l-11 7 11 7Z" fill="'+teal+'"/>';
      function vi(v){return String(v).replace('.',',');}
      return pair(scene+text(180,23,n+' ms')+text(180,169,'340 × '+n+' / 1000 = '+(2*d)+' m')+text(180,202,(2*d)+' m ÷ 2 = '+d+' m',teal),
        'Âm đi '+vi(d)+' m rồi quay lại '+vi(d)+' m. Đó là '+vi(2*d)+' m cho cả hai lượt. Khoảng cách tới vật chỉ là '+vi(d)+' m.',
        'Sound travels '+d+' m out and '+d+' m back. The round trip is '+(2*d)+' m. The obstacle is only '+d+' m away.');
    });

  register('m3-symmetry','m3-shapes-make',B('Gấp theo nét đứt có khít không?','Will the halves match along the fold?'),
    B('Dời ô cam xuống bao nhiêu hàng?','Rows to move the orange tile down'),[0,3,1,1],function(n){
      var grid=repeat(8,function(i){return repeat(4,function(j){return box(32+37*i,21+37*j,35,35,'#e6effa',4);});});
      var tiles=[[0,0],[1,0],[1,1],[2,2]];
      var pieces=tiles.map(function(t,i){
        return box(143-37*t[0],21+37*t[1],35,35,blue,4)+box(180+37*t[0],21+37*(i===0?n:t[1]),35,35,i===0?'#f39b33':teal,4);
      }).join('');
      return pair(grid+pieces+'<path d="M179 9V180" stroke="'+ink+'" stroke-width="2" stroke-dasharray="5 4"/>'+
        '<rect x="183" y="24" width="29" height="29" rx="4" stroke="'+ink+'" stroke-width="2" stroke-dasharray="4 3" fill="none"/>'+text(105,205,'4')+text(254,205,'4'),
        n?'Mỗi bên có 4 ô. Ô cam cách vị trí cần gấp khít '+n+' hàng. Đưa ô cam lên để thử lại.':'Cả 4 cặp ô đều trùng nhau khi gấp. Nét đứt là trục đối xứng.',
        n?'Four tiles on each side. The orange tile is '+n+' row(s) below its matching position. Move it up.':'All four pairs match when folded. The dashed line is an axis of symmetry.');
    });

  register('m7-powers','m7-real',B('Bình phương rồi lấy căn, dấu âm đi đâu?','Square and take the square root. Where did the minus sign go?'),
    B('Số ban đầu a','Starting number a'),[-5,5,1,-3],function(n){
      var m=Math.abs(n),x=180+n*29, y=180+m*29;
      var squares=repeat(m,function(i){return repeat(m,function(j){return box(180-m*10+i*20,50+j*20,19,19,teal,2);});});
      return pair(text(180,29,'√(('+String(n).replace('-','−')+')²) = √'+m*m+' = '+m)+squares+
        line(35,176,325,176,ink,2)+repeat(11,function(i){return line(35+i*29,170,35+i*29,182,ink,2);})+
        dot(x,176,7,blue)+'<circle cx="'+y+'" cy="176" r="10" fill="none" stroke="'+amber+'" stroke-width="3"/>'+
        text(35,209,'−5')+text(180,209,'0')+text(325,209,'5'),
        'Chấm xanh là '+n+', vòng cam là '+m+'. '+(n<0?'Hai số đối nhau cách 0 bằng nhau. Căn bậc hai số học luôn không âm.':'Hai dấu trùng nhau vì số ban đầu không âm.'),
        'Blue dot: '+n+'. Orange ring: '+m+'. '+(n<0?'Opposites are equally far from zero. The principal square root is nonnegative.':'The markers coincide because the input is nonnegative.'));
    });

  register('b8-circulation','m8-functions-graphs',B('Dừng chạy thì tim đã về nhịp ban đầu chưa?','Does heart rate return to baseline as soon as running stops?'),
    B('Phút từ lúc bắt đầu chạy','Minutes since starting the run'),[0,8,1,4],function(n){
      var rate=[80,110,130,140,115,100,90,85,80],x=function(i){return 58+34*i;},y=function(i){return 162-1.6*(rate[i]-80);};
      var graph=box(58,46,102,116,'#ffedd6')+box(160,46,170,116,'#d9f4f1')+
        line(58,162,330,162,teal,2)+line(58,46,58,162,ink,2)+text(29,168,'80')+text(29,72,'140')+
        repeat(8,function(i){return line(x(i),y(i),x(i+1),y(i+1),i<3?amber:blue,3);})+
        repeat(9,function(i){return text(x(i),193,i);});
      return pair(graph+line(x(n),y(n),x(n),162,ink,2)+dot(x(n),y(n),6,ink)+text(180,29,'t = '+n+' min   ·   '+rate[n]+' bpm'),
        'Ví dụ giả định. Phút '+n+': '+rate[n]+' nhịp/phút. '+(n<3?'Mốc ban đầu là 80 nhịp/phút.':n===3?'Bạn vừa dừng chạy.':n===8?'Đã trở về mức ban đầu.':'Đã giảm nhưng vẫn cao hơn ban đầu '+(rate[n]-80)+' nhịp/phút.'),
        'Illustrative data. Minute '+n+': '+rate[n]+' bpm. '+(n<3?'Baseline is 80 bpm.':n===3?'The runner stops now.':n===8?'Back at baseline.':'Falling but still '+(rate[n]-80)+' bpm above baseline.'));
    });

  register('p7-light-shadow','m7-proportional',B('Đo cây bằng bóng của cọc chuẩn','Measure a tree using a reference shadow'),
    B('Bóng cây dài gấp mấy lần bóng cọc?','Tree shadow as a multiple of the stake shadow'),[1,4,1,3],function(n){
      function ray(x,k){return '<path d="M'+x+' '+(165-32*k)+'l'+24*k+' '+32*k+'" stroke="'+amber+'" stroke-width="2.5" stroke-dasharray="5 4"/>'+line(x,165,x+24*k,165,blue,5);}
      return pair(line(16,168,345,168,ink,2)+box(58,133,4,32,ink)+ray(60,1)+
        box(201,165-24*n,6,24*n,'#885038')+'<ellipse cx="204" cy="'+(165-22*n)+'" rx="'+8*n+'" ry="'+10*n+'" fill="'+teal+'"/>'+ray(204,n)+
        text(33,142,'2 m')+text(72,195,'1.5 m',blue)+text(151,165-16*n,2*n+' m')+text(246,195,1.5*n+' m',blue),
        'Cọc cao 2 m, bóng dài 1,5 m. Cùng góc nắng, bóng cây dài '+String(1.5*n).replace('.',',')+' m, gấp '+n+' lần. Cây cao 2 × '+n+' = '+2*n+' m.',
        'A 2 m stake casts a 1.5 m shadow. At the same sun angle the tree shadow is '+1.5*n+' m, a factor of '+n+'. Tree height: 2 × '+n+' = '+2*n+' m.');
    });

  register('p8-pressure','m8-functions-graphs',B('Cùng lực ép, đổi diện tích đế giày','Same force, different contact area'),
    B('Diện tích tiếp xúc (cm²)','Contact area (cm²)'),[100,400,50,200],function(n){
      // Top view of a contact patch of fixed length. The graph uses kPa.
      function x(a){return 161+a*.44;}
      function y(a){return 166-1.8*(6000/a);}
      var g=line(161,38,161,166,ink,2)+line(161,166,346,166,ink,2)+
        repeat(60,function(i){var a=100+5*i;return line(x(a),y(a),x(a+5),y(a+5),blue,3);})+
        line(x(n),y(n),x(n),166,amber,2)+line(161,y(n),x(n),y(n),amber,2)+dot(x(n),y(n),6,amber);
      var pressure=6000/n;
      return pair(text(65,25,'600 N')+box(65-n*.12,47,n*.24,120,'#85ddc4',3)+
        text(65,193,n+' cm²')+text(181,24,'kPa')+text(308,195,'cm²')+text(138,65,'60')+
        text(138,146,'15')+g+text(276,42,Number(pressure.toFixed(2))+' kPa',blue),
        'Nhìn từ trên xuống, phần xanh là diện tích chịu lực. Với lực ép 600 N, diện tích '+n+' cm² = '+String(n/10000).replace('.',',')+' m². Áp suất '+(6000000%n?'≈ ':'= ')+Math.round(6000000/n)+' Pa. Chưa thể suy ra độ lún.',
        'The green area is the contact patch seen from above. At 600 N over '+n+' cm² = '+n/10000+' m², pressure '+(6000000%n?'≈ ':'= ')+Math.round(6000000/n)+' Pa. This alone does not tell us how deep the footprint is.');
    });

  register('p7-speed','m7-data',B('Đi nhanh hơn, có chắc đến trước?','Does faster mean arriving first?'),
    B('Tốc độ của Bình (m/phút)','Binh’s speed (m/min)'),[60,150,10,80],function(n){
      // Both start at t=0. Keep the scales fixed as Bình changes speed.
      var t=1200/n, x=200+7*t, minutes=(1200%n?'≈ ':'= ')+Number(t.toFixed(2));
      var routes=line(15,138,129,138,blue,5)+
        '<path d="M15 138V81H129V138" fill="none" stroke="'+amber+'" stroke-width="4" stroke-dasharray="7 4"/>'+
        dot(15,138,5,ink)+dot(129,138,5,ink)+text(15,164,'A')+text(129,164,'B')+
        text(72,62,'1 200 m',amber)+text(72,186,'600 m',blue);
      var chart=line(200,35,200,173,ink,2)+line(200,173,345,173,ink,2)+
        text(200,23,'m')+text(191,196,'0')+text(270,196,'10')+text(340,196,'20')+text(302,218,'min')+
        '<path d="M200 53H'+x+'V173M200 113H270V173" fill="none" stroke="#8492ab" stroke-dasharray="3 3"/>'+
        line(200,173,270,113,blue,4)+dot(270,113,5,blue)+
        '<path d="M200 173L'+x+' 53" stroke="'+amber+'" stroke-width="4" stroke-dasharray="6 3"/>'+box(x-5,48,10,10,amber);
      return pair(routes+chart+dot(22,18,5,blue)+text(48,25,'An',blue)+box(84,13,10,10,amber)+text(125,25,'Bình',amber),
        'An đi 600 m với tốc độ 60 m/phút, mất 10 phút. Bình đi đường vòng dài gấp đôi, mất 1 200 : '+n+' '+minutes.replace('.',',')+' phút. '+
        (n===120?'Hai bạn đến cùng lúc.':n<120?'An đến trước.':'Bình đến trước.')+' Từ mỗi điểm cuối, dóng xuống trục thời gian để so sánh.',
        'An travels 600 m at 60 m/min in 10 minutes. Bình travels twice as far in 1,200 ÷ '+n+' '+minutes+' min. '+
        (n===120?'They arrive together.':n<120?'An arrives first.':'Bình arrives first.')+' Trace down from each endpoint to compare arrival times.');
    });

  register('s4-air','m4-fractions',B('Trong cốc còn bao nhiêu chỗ cho không khí?','How much space is left for air?'),
    B('Số phần nước trong 4 phần bằng nhau','Parts filled with water out of four'),[0,4,1,1],function(n){
      // A volume diagram, not a prediction of the water level at a given tilt.
      var water=40*n,air=4-n;
      return pair(box(36,30,112,160,'#ffdf9b')+box(36,190-water,112,water,'#78c6fc')+
        '<path d="M36 190V30H148V190" fill="none" stroke="'+ink+'" stroke-width="4"/>'+
        repeat(3,function(i){return '<path d="M36 '+(70+i*40)+'h112" stroke="'+ink+'" stroke-width="2" stroke-dasharray="4 4"/>';})+
        repeat(4,function(i){return text(92,57+40*i,i<air?'○':'≈',ink);})+
        box(190,35,42,40,'#ffdf9b',8)+text(211,62,'○')+text(280,62,air+'/4')+
        box(190,95,42,40,'#78c6fc',8)+text(211,122,'≈')+text(280,122,n+'/4')+
        text(260,177,air+'/4 + '+n+'/4 = 1'),
        'Cốc hình trụ chia thành 4 phần bằng nhau. Nước (≈) chiếm '+n+'/4 cốc. Không khí (○) chiếm '+air+'/4 cốc. Hình cho biết thể tích, không đo lượng khí.',
        'The cylinder has four equal parts. Water (≈) fills '+n+'/4 and air (○) fills '+air+'/4. This shows volume, not the amount of gas.');
    });

  register('s4-wind','m4-angles',B('Gió thổi từ đâu?','Where is the wind coming from?'),
    B('Góc quay theo chiều kim đồng hồ từ hướng Bắc (°)','Clockwise angle from north (°)'),[0,270,90,90],function(n){
      var direction=[B('Bắc','north'),B('Đông','east'),B('Nam','south'),B('Tây','west')];
      var from=direction[n/90],to=direction[(n/90+2)%4];
      var arc=n?'<path d="M112 49A63 63 0 '+(n>180?1:0)+' 1 '+({90:'175 112',180:'112 175',270:'49 112'})[n]+'" fill="none" stroke="'+amber+'" stroke-width="5"/>':'';
      return pair(dot(112,112,77,'#d9ecfa')+text(112,26,'N')+text(207,119,'E')+text(112,215,'S')+text(16,119,'W')+
        line(112,38,112,186,'#96afcc',1)+line(38,112,186,112,'#96afcc',1)+arc+
        '<g transform="rotate('+n+' 112 112)"><path d="M112 57l-18 32h14v48l-14 16v15l18-8 18 8v-15l-14-16V89h14Z" fill="'+blue+'"/></g>'+
        dot(112,112,6,ink)+text(288,42,n+'°',amber)+
        '<g transform="rotate('+n+' 288 123)">'+repeat(3,function(i){var x=260+i*28;return line(x,80,x,159,teal,4)+'<path d="M'+(x-8)+' 153l8 13 8-13Z" fill="'+teal+'"/>';})+'</g>',
        'Đầu nhọn cờ gió chỉ về phía '+from.vi+'. Gió thổi từ '+from.vi+' sang '+to.vi+', theo các mũi tên xanh lá. N là Bắc, E là Đông, S là Nam, W là Tây.',
        'The vane points '+from.en+'. The green arrows show air moving from '+from.en+' to '+to.en+'. N, E, S and W mean north, east, south and west.');
    });

  register('s5-soil','m5-decimals',B('Cùng tỉ lệ cây che phủ, đất trống có bằng nhau?','Same cover fraction, same bare area?'),
    B('Số dải có cây trong 5 dải ở mỗi vườn','Planted strips out of five in each garden'),[0,5,1,3],function(n){
      function garden(left,rows){
        return repeat(5*rows,function(i){
          var x=left+(i%5)*29,y=68+Math.floor(i/5)*29;
          return box(x,y,27,27,i%5<n?'#8ae1b6':'#f6cea1',3)+(i%5<n?dot(x+13,y+13,6,teal):line(x+8,y+13,x+18,y+13,amber,3));
        });
      }
      var a=5-n,b=3*a;
      return pair(text(86,42,'A · 0.5 ha')+text(270,42,'B · 1.5 ha')+garden(14,1)+garden(198,3)+
        text(86,188,a+' × 0.1 ha',amber)+text(270,188,b+' × 0.1 ha',amber),
        'Mỗi ô là 0,1 ha. Cây che '+n+'/5 mỗi vườn. Đếm ô có dấu gạch ngang: A còn '+a+' ô đất trống ('+String(a/10).replace('.',',')+' ha), B còn '+b+' ô ('+String(b/10).replace('.',',')+' ha). Chưa thể kết luận lượng đất bị rửa trôi.',
        'Each square is 0.1 ha. Plants cover '+n+'/5 of each garden. Count the dashes: A has '+a+' bare squares ('+a/10+' ha), B has '+b+' ('+b/10+' ha). This alone cannot tell us soil loss.');
    });

  register('s5-flowers','m5-decimals',B('Nhiều hoa hơn, có chắc nhiều quả hơn?','Do more flowers guarantee more fruit?'),
    B('Số hoa đậu quả trên 20 hoa của cây B','Flowers that set fruit out of 20 on plant B'),[0,20,1,6],function(n){
      function crop(y,size,fruit){
        return repeat(size,function(i){
          var x=36+32*(i%10),cy=y+32*Math.floor(i/10);
          if(i<fruit) return dot(x,cy,11,'#df503a')+line(x-4,cy-9,x+5,cy-9,teal,4);
          return repeat(5,function(k){return dot(x+7*Math.cos(k*2*Math.PI/5),cy+7*Math.sin(k*2*Math.PI/5),5,'#ffcd6b');})+dot(x,cy,4,amber);
        });
      }
      return pair(text(180,27,'A · 7 / 10')+crop(54,10,7)+line(20,84,340,84,'#b4cada',1)+
        text(180,113,'B · '+n+' / 20')+crop(140,20,n)+text(180,214,'7 '+(n<7?'>':n===7?'=':'<')+' '+n,teal),
        'Mỗi hình ứng với một hoa ban đầu. Quả đỏ là hoa đã đậu quả. Tỉ lệ đậu quả của A là 0,7, của B là '+String(n/20).replace('.',',')+'. '+(n===7?'Hai cây có số quả bằng nhau.':n>7?'B có nhiều quả hơn.':'A có nhiều quả hơn.'),
        'Each symbol stands for one original flower. Red fruits show successful fruit set. The fractions are 0.7 for A and '+n/20+' for B. '+(n===7?'Both have the same count.':n>7?'B has more fruit.':'A has more fruit.'));
    });

  register('p6-measuring','m6-integers',B('Từ −3 °C, tăng hay giảm 5 độ?','From −3 °C, up or down five degrees?'),
    B('Thay đổi nhiệt độ (°C)','Temperature change (°C)'),[-5,5,1,5],function(n){
      var t=n-3,x=210+n*25,y=65-t*14;
      var eq='−3 '+(n<0?'− ':'+ ')+Math.abs(n)+' = '+String(t).replace('-','−')+' °C';
      var vi=n>0?'Sang phải '+n+' đơn vị':n<0?'Sang trái '+(-n)+' đơn vị':'Đứng yên';
      var en=n>0?'Move '+n+' steps right':n<0?'Move '+(-n)+' steps left':'Stay at the starting point';
      return pair(box(16,21,18,174,'#dce6f5',9)+box(21,y,8,199-y,blue,4)+dot(25,199,14,blue)+
        repeat(11,function(i){return line(35,177-14*i,i===8?54:44,177-14*i,ink,2);})+
        text(61,72,'0')+line(80,147,341,147,ink,2)+
        repeat(11,function(i){var xi=85+i*25;return line(xi,142,xi,153,ink,2)+text(xi,i%2?201:177,String(i-8).replace('-','−'));})+
        line(210,118,x,118,teal,4)+dot(210,118,5,ink)+dot(x,118,7,teal)+
        text(210,43,eq,teal)+text(210,84,'ΔT = '+(n>0?'+':'')+String(n).replace('-','−')+' °C',blue),
        'Ban đầu −3 °C. '+vi+', nhiệt độ là '+String(t).replace('-','−')+' °C. '+(t===0?'Chạm 0 °C chưa cho biết nước đã đông hết hay chưa.':'Độ thay đổi khác với số chỉ cuối cùng.'),
        'Start at −3 °C. '+en+' to reach '+t+' °C. '+(t===0?'A reading of 0 °C alone cannot tell us whether the water has frozen completely.':'The change differs from the final reading.'));
    });

  register('p8-density','m8-slope',B('Cùng thể tích, vì sao cân khác nhau?','Same volume, different masses?'),
    B('Thể tích mỗi mẫu (cm³)','Volume of each sample (cm³)'),[0,10,1,10],function(n){
      var x=170+16*n,al=27*n/10,fe=78*n/10;
      function sample(y,c){return repeat(n,function(i){return box(9+i%5*21,y+Math.floor(i/5)*20,19,18,c,3);});}
      function vi(m){return String(m).replace('.',',');}
      return pair(sample(22,blue)+sample(122,amber)+text(60,89,'Al · '+al+' g',blue)+text(60,189,'Fe · '+fe+' g',amber)+
        line(170,34,170,174,ink,2)+line(170,174,344,174,ink,2)+text(170,22,'g')+text(279,216,'cm³')+
        line(170,174,330,133.5,blue,3)+line(170,174,330,57,amber,3)+line(x,174,x,174-1.5*fe,ink,1)+
        dot(x,174-1.5*al,5,blue)+box(x-5,169-1.5*fe,10,10,amber)+text(x,195,n)+
        text(145,62,'78',amber)+text(145,139,'27',blue)+
        '<path d="M170 57H330M170 133.5H330" stroke="#7086a3" stroke-dasharray="3 4" fill="none"/>',
        'Mỗi ô là 1 cm³. Trong ví dụ, 1 cm³ nhôm có khối lượng 2,7 g, 1 cm³ sắt là 7,8 g. Với '+n+' cm³, nhôm (Al) có khối lượng '+vi(al)+' g, sắt (Fe) '+vi(fe)+' g. Đường biểu diễn của sắt dốc hơn.',
        'Each square is 1 cm³. Here each cubic centimetre adds 2.7 g of aluminium or 7.8 g of iron. At '+n+' cm³, aluminium (Al) has mass '+al+' g and iron (Fe) '+fe+' g. The iron line is steeper.');
    });

  register('b8-skin-temperature','m8-functions-graphs',B('Nước trên da hay nước bay hơi làm mát?','Water on skin or evaporation?'),
    B('Thời gian trong ví dụ (phút)','Time in the example (min)'),[0,5,1,2],function(n){
      // Two illustrative cumulative readings, equal starting amount (10 units).
      var a=[0,3,5,7,8,9],b=[0,1,2,3,4,5];
      function x(i){return 174+32*i;}
      function y(v){return 177-v*14;}
      function curve(series,color,square){
        return repeat(5,function(i){return line(x(i),y(series[i]),x(i+1),y(series[i+1]),color,3);})+
          (square?box(x(n)-5,y(series[n])-5,10,10,color):dot(x(n),y(series[n]),6,color));
      }
      function strip(v,top,c){
        return repeat(10,function(i){return box(16+i%5*20,top+20*Math.floor(i/5),17,17,i<v?c:'#dbe3ef',3);});
      }
      return pair(strip(a[n],43,teal)+strip(b[n],137,blue)+text(66,31,'A · '+a[n]+'/10',teal)+text(66,125,'B · '+b[n]+'/10',blue)+
        line(174,30,174,177,ink,2)+line(174,177,344,177,ink,2)+text(148,43,10)+text(157,183,0)+text(275,216,'min')+
        line(x(n),37,x(n),177,'#98afc7',1)+curve(a,teal,false)+curve(b,blue,true)+text(x(n),197,n),
        'A có gió khô, B ẩm và lặng gió. Mỗi bên ban đầu có 10 phần nước. Sau '+n+' phút, A đã bay hơi '+a[n]+' phần, B '+b[n]+' phần (ô màu). Nước bay hơi lấy nhiệt từ da và môi trường. Đồ thị không đo thân nhiệt.',
        'A has dry moving air, B humid still air. Both start with 10 units of water. At '+n+' min, '+a[n]+' units have evaporated in A and '+b[n]+' in B (coloured squares). Evaporation takes heat from skin and surroundings. These sample curves do not show body temperature.');
    });

  register('p8-circuits','m8-linear-eq',B('Có đủ thẻ để ghép mấy sơ đồ kín?','How many closed loops can the cards make?'),
    B('Số thẻ công tắc đóng trong 4 thẻ','Closed switch cards out of four'),[0,4,1,2],function(n){
      return pair(repeat(4,function(i){
        var closed=i<n;
        return '<g transform="translate('+(12+86*i)+' 18)">'+
          '<path d="M18 30H4V118H30 M40 118H66V30H52" stroke="'+ink+'" stroke-width="3" fill="none"/>'+
          line(30,101,30,135,ink,3)+line(40,109,40,127,ink,3)+
          line(18,30,52,closed?30:9,blue,4)+dot(18,30,4,blue)+dot(52,30,4,blue)+
          dot(66,73,15,ink)+dot(66,73,12,closed?'#ffd255':'white')+
          line(58,65,74,81,ink,2)+line(58,81,74,65,ink,2)+'</g>';
      })+text(180,193,n+' + '+(4-n)+' = 4'),
        'Mô hình giấy. Mỗi sơ đồ có một thẻ công tắc và các phần khác đều bình thường. Có '+n+' mạch kín. Số thẻ mở x thỏa mãn '+n+' + x = 4, nên x = '+(4-n)+'.',
        'Paper models with one switch each. All other parts work. There are '+n+' closed circuits. The open switches satisfy '+n+' + x = 4, so x = '+(4-n)+'.');
    });

  register('p9-mechanical-energy','m9-quadratic',B('Tốc độ tăng đều, động năng có tăng đều?','Equal speed steps, equal energy steps?'),
    B('Tốc độ xe đồ chơi (m/s)','Toy car speed (m/s)'),[0,5,1,2],function(n){
      function x(v){return 166+34*v;}
      function y(v){return 175-5.6*v*v;}
      return pair(text(69,27,'2 kg')+text(69,197,n*n+' J',amber)+
        repeat(n*n,function(i){return box(15+i%n*22,148-22*Math.floor(i/n),20,20,'#ec973e',3);})+
        line(166,30,166,175,ink,2)+line(166,175,344,175,ink,2)+text(184,22,'J')+text(265,216,'m/s')+
        repeat(50,function(i){return line(x(i/10),y(i/10),x((i+1)/10),y((i+1)/10),blue,3);})+
        line(x(n),y(n),x(n),175,amber,2)+line(166,y(n),x(n),y(n),amber,2)+dot(x(n),y(n),6,teal)+
        text(x(n),196,n)+text(146,y(n)+5,n*n),
        'Xe có khối lượng 2 kg. Mỗi ô là 1 J. Động năng bằng ½ × 2 × '+n+'² = '+n*n+' J. '+(n?'So với '+(n-1)+' m/s, tăng thêm '+(2*n-1)+' J.':'Xe đứng yên.'),
        'The car has mass 2 kg. Each square is 1 J. Kinetic energy is ½ × 2 × '+n+'² = '+n*n+' J. '+(n?'That is '+(2*n-1)+' J more than at '+(n-1)+' m/s.':'The car is at rest.'));
    });

  register('p8-circuits','m8-word-problems',B('Tách chi phí cố định khỏi tiền mua bóng đèn','Separate the fixed cost from the cost of lamps'),
    B('Số thẻ bóng đèn trong bộ mô hình','Lamp cards in the model kit'),[0,6,1,4],function(n){
      // Each unit on both cost bars is 2.4 px per thousand dong.
      var total=40+15*n;
      return pair(text(180,29,'40 + 15 × '+n+' = '+total)+
        box(24,49,96,42,blue,4)+text(72,77,'40','white')+
        repeat(n,function(i){return box(120+36*i,49,36,42,teal,5)+text(138+36*i,77,'15','white');})+
        box(24,104,total*2.4,30,'#c3e4fa',4)+text(24+total*1.2,126,total)+
        repeat(n,function(i){var x=50+i*50;return dot(x,178,17,amber)+dot(x,178,14,'#ffedb2')+
          line(x-10,168,x+10,188,amber,2)+line(x-10,188,x+10,168,amber,2);}),
        'Ví dụ trên giấy, đơn vị nghìn đồng. Bộ đế pin và công tắc luôn giá 40. Mỗi thẻ bóng đèn thêm 15. Từ tổng '+total+', lấy ('+total+' − 40) : 15 = '+n+' thẻ.',
        'Paper example in thousands of dong. The holder and switch cost 40 together. Each lamp card adds 15. Work backwards: ('+total+' − 40) ÷ 15 = '+n+' cards.');
    });

  register('s3-animal-parts','m3-expressions',B('Sáu con gà và thỏ có bao nhiêu chân?','How many legs do six chickens and rabbits have?'),
    B('Số thỏ trong 6 con','Rabbits among the six animals'),[0,6,1,1],function(n){
      function animal(i){
        var rabbit=i<n,feet=rabbit?4:2;
        var head=rabbit?
          '<ellipse cx="36" cy="15" rx="6" ry="14" fill="#7953aa" transform="rotate(-12 36 15)"/>'+
          '<ellipse cx="51" cy="15" rx="6" ry="14" fill="#7953aa" transform="rotate(12 51 15)"/>'+
          dot(44,31,15,'#ad92d8')+dot(38,29,2,ink)+dot(50,29,2,ink)+dot(44,35,3,'#6c3781'):
          dot(37,14,5,'#ca422e')+dot(44,11,6,'#ca422e')+dot(51,14,5,'#ca422e')+
          dot(44,28,15,'#ffd166')+dot(38,26,2,ink)+dot(50,26,2,ink)+
          '<path d="M38 31h12l-6 7Z" fill="#aa4111"/>';
        return '<g transform="translate('+(25+i%3*111)+' '+(5+Math.floor(i/3)*84)+')">'+
          box(0,0,88,80,rabbit?'#f1eafd':'#fff5d6',14)+
          '<ellipse cx="44" cy="47" rx="22" ry="14" fill="'+(rabbit?'#9474c8':'#f6b63a')+'"/>'+
          (rabbit?'':dot(24,44,8,'#df8723')+dot(64,44,8,'#df8723'))+head+
          repeat(feet,function(j){var x=44+(j-(feet-1)/2)*15;
            return line(x,58,x,68,ink,3)+box(x-5,67,10,6,ink,3);})+'</g>';
      }
      return pair(repeat(6,animal)+text(180,204,(6-n)+' × 2 + '+n+' × 4 = '+(12+2*n)),
        'Luôn có 6 con. '+(6-n)+' con gà có '+2*(6-n)+' chân. '+n+' con thỏ có '+4*n+' chân. Tổng cộng '+(12+2*n)+' chân.',
        'There are always six animals. Chickens: '+(6-n)+' with '+2*(6-n)+' legs. Rabbits: '+n+' with '+4*n+' legs. Total: '+(12+2*n)+' legs.');
    });

  register('p7-magnet','m7-angles',B('Kim la bàn lệch bao nhiêu?','How far did the needle turn?'),
    B('Hướng đầu đỏ theo chiều kim đồng hồ từ Bắc (°)','Red tip clockwise from north (°)'),[0,345,15,60],function(n){
      var angle=Math.min(n,360-n),rad=n*Math.PI/180;
      var arc=angle?'<path d="M125 49A63 63 0 0 '+(n<=180?1:0)+' '+(125+63*Math.sin(rad))+' '+(112-63*Math.cos(rad))+'" fill="none" stroke="'+amber+'" stroke-width="5"/>':'';
      var ticks=repeat(24,function(i){var a=i*Math.PI/12;
        return line(125+81*Math.sin(a),112-81*Math.cos(a),125+(i%6?76:71)*Math.sin(a),112-(i%6?76:71)*Math.cos(a),ink,2);});
      return pair(dot(125,112,84,'#dbe8fa')+dot(125,112,72,'#fff')+ticks+
        text(125,22,'N')+text(222,118,'E')+text(125,218,'S')+text(27,118,'W')+
        '<path d="M125 112V32" stroke="'+ink+'" stroke-width="2" stroke-dasharray="5 3"/>'+arc+
        '<g transform="rotate('+n+' 125 112)"><path d="M125 52L136 112H114Z" fill="#c4322c"/><path d="M125 172L136 112H114Z" fill="'+blue+'"/></g>'+
        dot(125,112,6,ink)+text(288,94,'∠',amber)+text(288,127,angle+'°',amber),
        'Lấy hướng Bắc (N) làm mốc. '+(n>180?'Đi theo cung ngắn: 360° − '+n+'° = '+angle+'°.':'Góc lệch so với hướng Bắc là '+angle+'°.')+' Kim chỉ theo từ trường tại chỗ. Chỉ biết góc lệch thì chưa biết độ mạnh của nam châm.',
        'North is the reference direction. '+(n>180?'Use the shorter arc: 360° − '+n+'° = '+angle+'°.':'The angle from north is '+angle+'°.')+' The needle follows the local magnetic field. The angle alone cannot tell us magnet strength.');
    });

  register('s3-materials','m3-data-tables',B('Cốc vơi hơn, khăn hút nhiều hơn?','Less water left, more absorbed?'),
    B('Nước còn trong cốc B (ml)','Water left in cup B (ml)'),[0,100,10,90],function(n){
      function cup(x,v,id){
        return text(x,26,id)+box(x-45,49,90,110,'#dbeafe')+box(x-45,159-v,90,v,'#66c7ea')+
          '<path d="M'+(x-45)+' 43v116h90V43" fill="none" stroke="'+ink+'" stroke-width="3"/>'+
          repeat(11,function(i){return line(x-45,159-10*i,x-45+(i%5?6:14),159-10*i,ink,1.5);})+
          text(x,101,v+' ml')+text(x,198,'100 − '+v+' = '+(100-v),teal);
      }
      return pair(cup(90,40,'A')+cup(270,n,'B'),
        'Ví dụ giả định. Mỗi cốc có 100 ml lúc đầu. Nước chỉ mất đi do khăn hút. A hút 60 ml, B hút '+(100-n)+' ml. '+(n===40?'Hai khăn hút bằng nhau.':n<40?'B hút nhiều hơn.':'A hút nhiều hơn.'),
        'Sample readings. Each cup starts with 100 ml. Only the cloth removes water. A absorbs 60 ml and B absorbs '+(100-n)+' ml. '+(n===40?'They absorb the same amount.':n<40?'B absorbs more.':'A absorbs more.'));
    });

  register('s3-day-night','m3-data-compare',B('Cùng một giờ, cả hai ngày đều là ban ngày?','Is it daytime on both dates?'),
    B('Giờ xem (mỗi nấc 30 phút)','Observation hour (30-minute steps)'),[5,19,0.5,6],function(n){
      function x(t){return 40+(t-5)*21;}
      function row(id,y,start,end){
        return text(18,y+21,id)+box(40,y,294,17,'#364470',5)+box(x(start),y,x(end)-x(start),17,'#ffda75',3)+
          text(187,y+38,start===5.5?'05:30 – 18:30':'06:30 – 17:30');
      }
      var time=String(Math.floor(n)).padStart(2,'0')+(n%1?':30':':00');
      var both=n>=6.5&&n<=17.5,one=n>=5.5&&n<=18.5;
      return pair(text(180,24,time,teal)+row(1,42,5.5,18.5)+row(2,98,6.5,17.5)+
        repeat(8,function(i){return text(x(5+i*2),161,5+i*2);})+
        '<path d="M'+x(n)+' 33v26M'+x(n)+' 90v25" stroke="#b12441" stroke-width="3" stroke-dasharray="4 3"/>'+
        dot(x(n),34,5,'#b12441')+dot(x(n),115,5,'#b12441')+
        line(x(6.5),184,x(17.5),184,teal,4)+line(x(6.5),178,x(6.5),190,teal,3)+line(x(17.5),178,x(17.5),190,teal,3)+text(187,213,'11 h',teal),
        'Ví dụ tại cùng một nơi. Màu vàng từ lúc Mặt Trời mọc đến lúc lặn. '+time+' '+(both?'nằm trong khoảng vàng của cả hai ngày.':one?'chỉ nằm trong khoảng vàng của ngày 1.':'nằm ngoài cả hai khoảng vàng.')+' Khoảng chung dài 11 giờ.',
        'Example at one location. Gold runs from sunrise to sunset. '+time+(both?' falls in both intervals.':one?' falls only in the first interval.':' falls outside both intervals.')+' The overlap lasts 11 hours.');
    });

  register('s3-plant-parts','m3-symmetry',B('Gấp theo gân giữa, hai nửa có khít?','Do the halves match along the midrib?'),
    B('Độ sâu vết khuyết bên phải (ô)','Depth of the notch on the right (squares)'),[0,3,1,2],function(n){
      var edge=271-24*n;
      // Reflect the entire left contour; the midline is x=175.
      var left='M175 14Q93 44 79 96L79 134Q103 181 175 198Z';
      var right='M175 14Q257 44 271 96L'+edge+' 115L271 134Q247 181 175 198Z';
      return pair('<path d="'+left+'" fill="#8addbc"/><path d="'+right+'" fill="#51bb92"/>'+
        repeat(9,function(i){return line(79+i*24,95,79+i*24,135,'#607d88',1);})+
        '<path d="'+left+'" transform="translate(350 0) scale(-1 1)" fill="none" stroke="'+amber+'" stroke-width="3" stroke-dasharray="5 4"/>'+
        line(175,14,175,212,teal,4)+line(79,115,175,115,blue,3)+line(175,115,edge,115,blue,3)+
        dot(79,115,5,blue)+dot(edge,115,5,blue)+text(127,85,4)+text(220,85,4-n)+
        text(322,122,'↔ '+n,amber),
        'Nét cam là mép trái khi gấp sang phải. Ở hàng đang đo, bên trái dài 4 ô, bên phải dài '+(4-n)+' ô. '+(n?'Chỉ cần một chỗ lệch là hai nửa không khít.':'Hai mép trùng nhau ở mọi hàng của hình mẫu.'),
        'Orange shows the folded left edge. At this row the left side spans 4 squares and the right spans '+(4-n)+'. '+(n?'One mismatch rules out symmetry.':'The edges match at every row in this model.'));
    });

  KL.atlasModelPairs = function () {
    return Array.from(models.keys(),function(k){return k.split('|');});
  };

  // Optional transfer questions. These experiments never write to assessed progress.
  var challenges = {};
  function challenge(a,b,question,choices,answer,hint,why) {
    challenges[key(a,b)]={question:question,choices:choices,answer:answer,hint:hint,why:why};
  }
  challenge('p7-speed','m7-data',
    B('Hai bạn xuất phát cùng lúc. An mất 10 phút. Bình đi 900 m với tốc độ 100 m/phút. Ai tới trước?',
      'Both start together. An takes 10 minutes. Binh travels 900 m at 100 m/min. Who arrives first?'),
    [B('An','An'),B('Bình','Binh')],1,
    B('Chia quãng đường của Bình cho tốc độ rồi so với 10 phút.','Divide the distance by the speed, then compare with 10 minutes.'),
    B('Bình mất 900 : 100 = 9 phút, sớm hơn An 1 phút.','Binh takes 900 ÷ 100 = 9 minutes, one minute less than An.'));
  challenge('p8-pressure','m8-functions-graphs',
    B('Lực ép và diện tích tiếp xúc đều tăng gấp đôi. Áp suất thay đổi thế nào?',
      'Both force and contact area double. What happens to pressure?'),
    [B('Giữ nguyên','It stays the same'),B('Tăng gấp đôi','It doubles')],0,
    B('Diện tích cũng tăng. Thử chia cả lực mới và diện tích mới cho 2.','The area grows too. Divide both new quantities by two.'),
    B('Hai lần lực trải trên hai lần diện tích. (2F) : (2S) = F : S.','Twice the force acts over twice the area. (2F) ÷ (2S) = F ÷ S.'));
  challenge('p7-light-shadow','m7-proportional',
    B('Trên nền phẳng ngang, cùng lúc cọc thẳng đứng cao 1 m có bóng 2 m, cột cờ thẳng đứng có bóng 8 m. Cột cao bao nhiêu?',
      'On level ground a vertical 1 m stake casts a 2 m shadow. At the same time a vertical flagpole casts an 8 m shadow. How tall is it?'),
    [B('4 m','4 m'),B('16 m','16 m')],0,
    B('Bóng cọc dài gấp đôi chiều cao. Cột cờ cũng vậy.','The shadow is twice the height for both objects.'),
    B('Bóng dài gấp 8 : 2 = 4 lần, nên cột cao 1 × 4 = 4 m.','The shadow is 8 ÷ 2 = 4 times as long. The pole is 1 × 4 = 4 m tall.'));
  challenge('b7-responses','p7-sound-reflection',
    B('Âm truyền với tốc độ 340 m/s. Sau 0,1 giây, âm phản xạ trở về chỗ phát. Vách cách đó bao xa?',
      'Sound travels at 340 m/s. An echo returns to its source in 0.1 s. How far away is the wall?'),
    [B('34 m','34 m'),B('17 m','17 m')],1,
    B('Thời gian chờ tính cả lượt đi và lượt về.','The wait includes both the outward and return trips.'),
    B('Âm đi tổng cộng 34 m. Một lượt dài 34 : 2 = 17 m.','Sound travels 34 m in total. One way is 34 ÷ 2 = 17 m.'));
  challenge('b8-circulation','m8-functions-graphs',
    B('Mai có nhịp ban đầu 75 nhịp/phút. Sau khi chạy, hai lần đo lần lượt là 110 và 85. Lần sau đã về mức ban đầu chưa?',
      'Mai starts at 75 bpm. Two readings after a run are 110 and 85 bpm. Is the second reading back at baseline?'),
    [B('Đã về','Yes'),B('Chưa về','No')],1,
    B('So với lúc trước khi chạy, thay vì lần đo ngay trước đó.','Compare with the reading before the run.'),
    B('Đã giảm 25 nhịp/phút nhưng vẫn cao hơn mức ban đầu 10 nhịp/phút.','It fell by 25 bpm but is still 10 bpm above baseline.'));
  challenge('b7-animal-exchange','m7-data',
    B('Một ao khác có 8 mg O₂/L lúc 18 giờ và 5 mg O₂/L lúc 6 giờ sáng hôm sau. Hai số đo có chứng minh O₂ giảm đều suốt đêm?',
      'Another pond has 8 mg O₂/L at 6 pm and 5 mg O₂/L at 6 am. Do these readings prove a steady fall all night?'),
    [B('Chưa đủ dữ liệu','Not enough data'),B('Có','Yes')],0,
    B('Con có biết số đo lúc nửa đêm không?','Do you know the midnight reading?'),
    B('Chỉ biết mức cuối thấp hơn 3 mg/L. Cần đo thêm giữa hai mốc để biết diễn biến.','The final reading is 3 mg/L lower. We need more readings in between to see how it changed.'));

  challenge('s4-air','m4-fractions',
    B('Một bình có 8 phần bằng nhau, nước chiếm 5 phần. Không khí chiếm phần nào của cả bình?',
      'Water fills five of eight equal parts in a jar. What fraction of the jar is air?'),
    [B('3/8','3/8'),B('3/5','3/5')],0,
    B('Mẫu số đếm số phần của cả bình.','Count all the parts for the denominator.'),
    B('Còn 8 − 5 = 3 phần trong 8 phần của bình.','There are 8 − 5 = 3 parts left out of 8.'));
  challenge('s4-wind','m4-angles',
    B('Nếu lá khô bay theo gió về phía Đông, đầu nhọn cờ gió chỉ phía nào?',
      'Dry leaves blow east. Which way does the wind vane point?'),
    [B('Đông','East'),B('Tây','West')],1,
    B('Lá bay xuôi gió. Đầu nhọn đón gió.','The leaves move with the wind. The pointer faces into it.'),
    B('Gió thổi từ Tây sang Đông nên đầu nhọn chỉ hướng Tây.','Air moves from west to east, so the pointer faces west.'));

  challenge('s5-soil','m5-decimals',
    B('Vườn A rộng 1 ha, còn trống 0,4 diện tích. Vườn B rộng 2 ha. Muốn hai vườn có cùng diện tích trống thì B cần để trống phần nào?',
      'Garden A has 0.4 of its 1 ha bare. Garden B is 2 ha. What fraction of B must be bare to match the bare area of A?'),
    [B('0,4','0.4'),B('0,2','0.2')],1,
    B('Cùng một phần của vườn rộng gấp đôi sẽ cho diện tích gấp đôi.','The same fraction of a garden twice as large gives twice the area.'),
    B('A còn 0,4 ha trống. Ở B, 0,4 : 2 = 0,2 diện tích.','A has 0.4 ha bare. In B the fraction is 0.4 ÷ 2 = 0.2.'));
  challenge('s5-flowers','m5-decimals',
    B('Cây C có 12 quả từ 30 hoa. Cây D có 9 quả từ 15 hoa. Cây nào có tỉ lệ đậu quả cao hơn?',
      'C has 12 fruits from 30 flowers. D has 9 fruits from 15 flowers. Which has a higher fruit set rate?'),
    [B('Cây D','Plant D'),B('Cây C','Plant C')],0,
    B('So số quả trên cùng 30 hoa. Nhân cả hai số của D với 2.','Compare both per 30 flowers. Double both counts for D.'),
    B('D đạt 9/15 = 18/30, cao hơn 12/30 của C dù ít quả hơn.','D has 9/15 = 18/30, higher than 12/30 despite having fewer fruits.'));
  challenge('b6-cell-division','m6-powers',
    B('Sau ba lượt chia đôi đồng loạt có 24 tế bào. Không tế bào nào chết. Ban đầu có mấy tế bào?',
      'After three rounds of doubling there are 24 cells. None died. How many were there at first?'),
    [B('8 tế bào','8 cells'),B('3 tế bào','3 cells')],1,
    B('Đi ngược một lượt thì chia cho 2. Hãy làm ba lần.','Going back one round halves the count. Go back three times.'),
    B('Đi ngược từ 24 → 12 → 6 → 3. Kiểm tra lại bằng 3 × 2³ = 24.','Work backwards: 24 → 12 → 6 → 3. Check that 3 × 2³ = 24.'));
  challenge('p6-measuring','m6-integers',
    B('Sau khi ấm thêm 4 °C, nhiệt kế chỉ −1 °C. Lúc đầu là bao nhiêu?',
      'After a rise of 4 °C the thermometer reads −1 °C. What was the starting temperature?'),
    [B('−5 °C','−5 °C'),B('3 °C','3 °C')],0,
    B('Muốn tìm mốc ban đầu, đi ngược chiều tăng.','Undo the rise to find the start.'),
    B('−1 − 4 = −5. Thử lại, −5 + 4 = −1.','−1 − 4 = −5. Check: −5 + 4 = −1.'));
  challenge('p8-density','m8-slope',
    B('Hai mẫu có khối lượng riêng 2 và 4 g/cm³. Muốn tăng khối lượng mỗi mẫu thêm 8 g, mẫu nào cần thêm ít thể tích hơn?',
      'Two materials have densities of 2 and 4 g/cm³. Which needs less added volume to gain 8 g?'),
    [B('2 g/cm³','2 g/cm³'),B('4 g/cm³','4 g/cm³')],1,
    B('Đường dốc hơn thì để tăng cùng số gam, cần đi ngang ít hơn.','A steeper line needs less horizontal change for the same rise.'),
    B('Với 4 g/cm³ cần 8 : 4 = 2 cm³. Với 2 g/cm³ cần 4 cm³.','At 4 g/cm³ the added volume is 8 ÷ 4 = 2 cm³. At 2 g/cm³ it is 4 cm³.'));
  challenge('b8-skin-temperature','m8-functions-graphs',
    B('Hai đường cùng kết thúc ở mức 6 phần nước bay hơi sau 5 phút. Có chắc trong phút đầu hai bên bay hơi bằng nhau?',
      'Both curves end at 6 units evaporated after five minutes. Must the first minute be the same?'),
    [B('Chưa chắc','Not necessarily'),B('Chắc chắn','Yes')],0,
    B('Điểm cuối có cho biết độ dốc của đoạn đầu không?','Does the endpoint determine the first slope?'),
    B('Một bên có thể bay hơi nhanh lúc đầu rồi chậm lại. Cần so ở phút thứ nhất.','One may start faster and then slow down. Compare the values at one minute.'));
  challenge('p8-circuits','m8-linear-eq',
    B('Trên giấy có 5 sơ đồ, mỗi sơ đồ một đèn và một công tắc. Ba đèn sáng. Chỉ công tắc có thể ngắt mạch. Phương trình nào tìm số công tắc mở x?',
      'Five paper loops have one lamp and one switch each. Three lamps glow. Only a switch can break a loop. Which equation gives the open switch count x?'),
    [B('x + 3 = 5','x + 3 = 5'),B('x − 3 = 5','x − 3 = 5')],0,
    B('Hai nhóm mạch kín và mạch hở hợp lại thành cả năm.','Closed and open loops together make five.'),
    B('Ba mạch kín, còn 5 − 3 = 2 mạch hở.','Three are closed, so 5 − 3 = 2 are open.'));
  challenge('p9-mechanical-energy','m9-quadratic',
    B('Xe B có khối lượng gấp đôi xe A và tốc độ bằng một nửa. Động năng của B bằng bao nhiêu so với A?',
      'B has twice the mass and half the speed of A. How does its kinetic energy compare?'),
    [B('Bằng nhau','The same'),B('Bằng một nửa','Half as much')],1,
    B('Khối lượng nhân 2. Hệ số tốc độ phải được bình phương.','Mass doubles. Square the speed factor.'),
    B('Tỉ số động năng là 2 × (1/2)² = 1/2.','The kinetic energy ratio is 2 × (1/2)² = 1/2.'));

  challenge('p8-circuits','m8-word-problems',
    B('Bộ đế và công tắc giá 40 nghìn. Sau khi mua thêm 3 thẻ bóng đèn cùng giá, tổng là 94 nghìn. Mỗi thẻ giá bao nhiêu?',
      'A holder and switch cost 40 thousand dong. With three equally priced lamp cards, the total is 94 thousand. How much is each card?'),
    [B('18 nghìn','18 thousand'),B('54 nghìn','54 thousand')],0,
    B('Phần còn lại sau khi trừ 40 là tiền của cả ba thẻ.','The amount left after subtracting 40 pays for all three cards.'),
    B('Mỗi thẻ giá (94 − 40) : 3 = 18 nghìn đồng.','Each card costs (94 − 40) ÷ 3 = 18 thousand dong.'));

  challenge('s3-animal-parts','m3-expressions',
    B('Đổi một con thỏ thành một con gà. Tổng số chân thay đổi thế nào?', 'Replace one rabbit with a chicken. What happens to the leg count?'),
    [B('Bớt 2 chân','Two fewer legs'),B('Bớt 4 chân','Four fewer legs')],0,
    B('Thỏ rời đi, nhưng gà cũng bước vào.','The rabbit leaves but a chicken comes in.'),
    B('Bớt 4 chân thỏ rồi thêm 2 chân gà. Vậy bớt 2 chân.','Remove four rabbit legs and add two chicken legs. That is two fewer legs.'));
  challenge('p7-magnet','m7-angles',
    B('Hai lần đo, đầu đỏ lần lượt ở 330° và 30° tính từ Bắc theo chiều kim đồng hồ. Góc nhỏ giữa hai hướng là bao nhiêu?', 'Two readings are 330° and 30° clockwise from north. What is the smaller angle between them?'),
    [B('300°','300°'),B('60°','60°')],1,
    B('Thử đi qua hướng Bắc thay vì vòng qua hướng Nam.','Try crossing north instead of passing south.'),
    B('Từ 330° đến Bắc là 30°. Đi thêm 30° nữa, tổng là 60°.','It is 30° from 330° to north and another 30° to the second reading, making 60°.'));

  challenge('s3-materials','m3-data-tables',
    B('Cốc A từ 80 ml còn 20 ml. Cốc B từ 100 ml còn 30 ml. Không đổ tràn. Khăn nào hút nhiều hơn?', 'A goes from 80 to 20 ml. B goes from 100 to 30 ml. None spills. Which cloth absorbs more?'),
    [B('Khăn A','Cloth A'),B('Khăn B','Cloth B')],1,
    B('Hai cốc có lượng nước ban đầu khác nhau.','The cups start with different amounts.'),
    B('A hút 80 − 20 = 60 ml. B hút 100 − 30 = 70 ml.','A absorbs 80 − 20 = 60 ml. B absorbs 100 − 30 = 70 ml.'));

  challenge('s3-day-night','m3-data-compare',
    B('Ngày A từ 6 giờ đến 17 giờ. Ngày B từ 8 giờ đến 18 giờ. Hai ngày chung bao nhiêu giờ ban ngày?', 'A runs from 06:00 to 17:00 and B from 08:00 to 18:00. How many daytime hours overlap?'),
    [B('9 giờ','9 hours'),B('12 giờ','12 hours')],0,
    B('Bắt đầu khi cả hai đều đã mọc.','Start after sunrise on both dates.'),
    B('Từ 8 giờ đến 17 giờ có 17 − 8 = 9 giờ.','From 08:00 to 17:00 is 9 hours.'));
  challenge('s3-plant-parts','m3-symmetry',
    B('Hai mép khít ở giữa nhưng lệch ở đầu lá. Hình có đối xứng qua gân giữa không?', 'The edges match in the middle but differ at the tip. Is the midrib a symmetry line?'),
    [B('Có','Yes'),B('Không','No')],1,
    B('Hãy nhìn cả đầu lá khi gấp.','Check the tip as well when folding.'),
    B('Phải khít cả hai nửa. Chỉ khít một chỗ chưa đủ.','Both halves must match everywhere, not just at one point.'));
  function transfer(q) {
    if (!q) return null;
    var feedback=h('div.model-feedback',{role:'status'});
    var buttons=q.choices.map(function(choice,i){
      return h('button',{type:'button',onclick:function(){
        var right=i===q.answer;
        buttons.forEach(function(btn,j){btn.setAttribute('aria-pressed',String(i===j));});
        KL.ui.clear(feedback);
        feedback.appendChild(bi(right?B('Đúng rồi!','Correct!'):B('Thử lại nhé','Try again'),'strong'));
        feedback.appendChild(bi(right?q.why:q.hint,'div'));
      }},bi(choice));
    });
    return h('details.model-transfer',null,[
      h('summary',null,bi(B('Thử một tình huống mới','Try a new situation'))),
      bi(q.question,'p'),h('div.model-actions',null,buttons),feedback
    ]);
  }

  // Slider targets use the same units as the controls. No account or score required.
  var goals={};
  function target(a,b,value,vi,en){
    var id=key(a,b),r=models.get(id).range;
    if(value===r[3] || value<r[0] || value>r[1] || (value-r[0])%r[2]) return;
    goals[id]={value:value,question:B(vi,en)};
  }
  target('p7-speed','m7-data',120,'Tìm tốc độ để Bình đến cùng lúc với An.','Find the speed that brings Binh and An in together.');
  target('p8-pressure','m8-functions-graphs',400,'Giữ lực ép 600 N. Tìm diện tích để áp suất còn 15 kPa.','Keep the force at 600 N. Find the area that gives 15 kPa.');
  target('s4-air','m4-fractions',2,'Chia đều chỗ trong cốc cho nước và khí.','Give water and air equal space.');
  target('s4-wind','m4-angles',270,'Chỉnh cờ để gió thổi lá về phía Đông.','Set the vane so leaves blow east.');
  target('s5-soil','m5-decimals',4,'Để vườn A còn đúng một ô đất trống. Vườn B còn mấy ô?','Leave one bare square in A. How many remain in B?');
  target('s5-flowers','m5-decimals',14,'Chỉnh để hai cây có cùng tỉ lệ đậu quả.','Make the two fruit set rates equal.');
  target('b6-cell-division','m6-powers',4,'Tìm lượt đầu tiên có hơn 10 tế bào.','Find the first round with more than ten cells.');
  target('p6-measuring','m6-integers',3,'Đưa nhiệt độ từ −3 °C về đúng 0 °C.','Move from −3 °C to exactly 0 °C.');
  target('p8-density','m8-slope',5,'Tìm thể tích để mẫu sắt có khối lượng 39 g.','Find the volume for 39 g of iron.');
  target('b8-skin-temperature','m8-functions-graphs',3,'Tìm mốc phút đầu tiên A đã bay hơi hơn một nửa.','Find the first whole minute when more than half has evaporated in A.');
  target('p8-circuits','m8-linear-eq',3,'Để đúng một đèn tắt trong bốn sơ đồ.','Leave exactly one of the four lamps off.');
  target('p8-circuits','m8-word-problems',2,'Chọn số thẻ để tổng chi phí là 70 nghìn đồng.','Choose a card count that costs 70 thousand dong in total.');
  target('p9-mechanical-energy','m9-quadratic',4,'Tìm tốc độ để xe 2 kg có động năng 16 J.','Find the speed that gives the 2 kg car 16 J.');
  target('b7-responses','p7-sound-reflection',10,'Tìm thời gian chờ nếu vật cản cách 1,7 m.','Find the echo delay for an obstacle 1.7 m away.');
  target('b8-circulation','m8-functions-graphs',8,'Sau khi dừng chạy, lúc nào nhịp tim về lại 80 nhịp/phút?','After the run, when does heart rate return to 80 bpm?');
  target('p7-light-shadow','m7-proportional',4,'Tìm tỉ số bóng khi cây cao 8 m.','Find the shadow ratio for an 8 m tree.');
  target('b7-animal-exchange','m7-data',9,'Tìm lần đầu lượng O₂ đạt 9 mg/L trong ngày mẫu.','Find the first reading of 9 mg/L in the sample day.');

  target('s3-day-night','m3-data-compare',17.5,'Tìm giờ muộn nhất còn thuộc cả hai khoảng vàng.','Find the latest time in both gold intervals.');
  target('s3-plant-parts','m3-symmetry',0,'Làm cho cả hai nửa khít nhau.','Make the halves match.');
  target('s3-materials','m3-data-tables',20,'Để B hút nhiều hơn A đúng 20 ml.','Make B absorb exactly 20 ml more than A.');
  target('s3-animal-parts','m3-expressions',4,'Tìm cách để 6 con có 20 chân.','Make 20 legs with six animals.');
  target('p7-magnet','m7-angles',315,'Tìm hướng lệch 45° về phía Tây so với Bắc.','Find the direction 45° west of north.');

  KL.atlasFigures = function(paired) {
    var id=key(paired.a,paired.b),model=models.get(id);
    if (!model) return null;
    var goal=goals[id],mark=h('strong',{role:'status'});
    var mission=goal?h('div.model-mission',null,[bi(goal.question),mark]):null;
    var canvas=h('div.model-canvas'), result=h('p.model-result',{'aria-live':'polite'});
    var value=h('output'), r=model.range;
    var slider=h('input',{type:'range',min:String(r[0]),max:String(r[1]),step:String(r[2]),value:String(r[3])});
    function update() {
      var n=Number(slider.value), state=model.draw(n);
      canvas.innerHTML='<svg viewBox="0 0 360 224" aria-hidden="true">'+state.svg+'</svg>';
      value.textContent=id==='m3-data-compare|s3-day-night'?String(Math.floor(n)).padStart(2,'0')+(n%1?':30':':00'):n;
      if(goal){
        var reached=n===goal.value;
        mission.setAttribute('data-reached',String(reached));
        KL.ui.clear(mark);
        if(reached) mark.appendChild(bi(B('✓ Đúng rồi!','✓ That’s it!')));
      }
      KL.ui.clear(result);result.appendChild(bi(state.explain));
    }
    slider.addEventListener('input',update);update();
    var now=h('strong.model-now',{hidden:true});
    var saved=h('div.model-saved',{hidden:true}), live=h('div.model-live',null,[now,canvas,result]);
    var grid=h('div.model-grid',null,[saved,live]);
    var pinLabel=B('Ghim để so sánh','Pin to compare');
    var pin=h('button.model-pin',{type:'button','aria-pressed':'false'},bi(pinLabel));
    var reset=h('button.model-reset',{type:'button'},bi(B('Về ban đầu','Reset')));
    var pinned=false;
    function togglePin() {
      pinned=!pinned;
      saved.hidden=now.hidden=!pinned;
      KL.ui.clear(now);now.appendChild(bi(B('Đang thử','Current trial')));
      grid.setAttribute('data-compare',String(pinned));
      pin.setAttribute('aria-pressed',String(pinned));
      KL.ui.clear(saved);KL.ui.clear(pin);
      pin.appendChild(bi(pinned?B('Bỏ ghim','Unpin'):pinLabel));
      if (!pinned) return;
      var n=Number(slider.value),snapshot=model.draw(n),figure=h('div.model-canvas');
      figure.innerHTML=canvas.innerHTML;
      saved.appendChild(bi(B('Đã ghim · '+value.textContent,'Pinned · '+value.textContent),'strong'));
      saved.appendChild(figure);
      saved.appendChild(bi(snapshot.explain,'p'));
    }
    pin.addEventListener('click',togglePin);
    var quiz=challenges[id],task=h('div.model-task',null,transfer(quiz));
    reset.addEventListener('click',function(){
      if(pinned) togglePin();
      slider.value=String(r[3]);update();
      if(quiz){KL.ui.clear(task);task.appendChild(transfer(quiz));}
    });
    var controls=h('div.model-tools',null,[
      h('label',null,[bi(model.control),value,slider]),h('div.model-actions',null,[pin,reset])
    ]);
    return h('article.model-card',null,[
      bi(model.title,'h3'),mission,controls,grid,task
    ]);
  };
})(window.KL);
