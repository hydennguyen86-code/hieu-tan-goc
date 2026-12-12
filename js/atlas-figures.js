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
    B('Số lần phân chia đồng loạt','Rounds of division'),[1,5,1,3],function(n) {
      var count=Math.pow(2,n);
      return pair(repeat(count,function(i) {
        var x=180-20*(Math.min(count,8)-1)+40*(i%8),y=89-20*(Math.ceil(count/8)-1)+40*Math.floor(i/8);
        return dot(x,y,17,'#87d8bc')+dot(x+2,y-2,6,teal);
      })+text(180,207,'2'+' ¹²³⁴⁵'[n]+' = '+count),
        'Bắt đầu từ 1 tế bào. Mỗi lượt, tất cả tế bào đều chia đôi và không có tế bào chết. Sau '+n+' lượt có '+count+' tế bào.',
        'Start with one cell. All cells split in two at each round and none die. After '+n+' rounds there are '+count+' cells.');
    });

  register('p8-density','m8-linear-function',B('Tại sao hai khối cùng chất có khối lượng khác nhau?','Why can blocks of the same material have different masses?'),
    B('Thể tích (cm³)','Volume (cm³)'),[1,5,1,3],function(n) {
      return pair(repeat(n,function(i){return box(22,149-i*26,70,24,'#79c7ca',3);})+
        line(155,18,155,174,ink,2)+line(155,174,340,174,ink,2)+
        line(155,174,315,34,blue,3)+line(155+32*n,174,155+32*n,174-n*28,teal,2)+
        dot(155+32*n,174-28*n,6,amber)+text(155+32*n,198,n)+text(130,180-n*28,2*n)+
        text(160,15,'g')+text(324,220,'cm³')+text(55,200,2*n+' g'),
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

  KL.atlasModelPairs = function () {
    return Array.from(models.keys(),function(k){return k.split('|');});
  };

  KL.atlasFigures = function(paired) {
    var model=models.get(key(paired.a,paired.b));
    if (!model) return null;
    var canvas=h('div.model-canvas'), result=h('p.model-result',{'aria-live':'polite'});
    var value=h('output'), r=model.range;
    var slider=h('input',{type:'range',min:String(r[0]),max:String(r[1]),step:String(r[2]),value:String(r[3])});
    function update() {
      var n=Number(slider.value), state=model.draw(n);
      canvas.innerHTML='<svg viewBox="0 0 360 224" aria-hidden="true">'+state.svg+'</svg>';
      value.textContent=n;
      KL.ui.clear(result);result.appendChild(bi(state.explain));
    }
    slider.addEventListener('input',update);update();
    return h('article.model-card',null,[
      bi(model.title,'h3'),h('div.model-grid',null,[canvas,h('div.model-tools',null,[
        h('label',null,[bi(model.control),value,slider]),result
      ])])
    ]);
  };
})(window.KL);
