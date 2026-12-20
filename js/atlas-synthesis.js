/* A summary is a labelled concept graph. It never adds a learning prerequisite.
 * Positions are [row, first column, span] in a 12-column grid. Rows grow with text.
 * Each edge owns a label cell, with a separate lane above and below it. */
(function (KL) {
  'use strict';
  var ui = KL.ui, h = ui.h, bi = ui.bi;
  function B(vi,en) { return {vi:vi,en:en}; }
  var diagrams = {
    chemistry: {
      title: B('Từ nguyên tử đến công thức hoá học','From atoms to chemical formulas'),
      nodes: [
        ['atom','c7-atom','mint',B('Nguyên tử','Atom'), '⚛', [1,3,4],[1,3,8]],
        ['element','c7-elements','blue',B('Nguyên tố hoá học','Chemical element'),'O', [3,1,3],[3,1,6]],
        ['molecule','c7-molecules','gold',B('Phân tử','Molecule'),'H₂O', [3,4,6],[5,7,6]],
        ['table','c7-periodic-table','violet',B('Bảng tuần hoàn','Periodic table'),'Z', [5,1,3],[5,1,6]],
        ['simple','c7-molecules','mint',B('Phân tử đơn chất','Molecule of an element'),'O₂', [5,4,3],[7,1,6]],
        ['compound','c7-molecules','mint',B('Phân tử hợp chất','Molecule of a compound'),'H₂O', [5,7,3],[7,7,6]],
        ['valence','c7-valence','rose',B('Hoá trị','Valency'),'H (I) · O (II)', [5,10,3],[9,1,6]],
        ['formula','c7-formula-write','violet',B('Công thức hoá học','Chemical formula'),'H₂O', [7,8,4],[11,3,8]]
      ],
      edges: [
        ['atom','element',B('Số proton xác định','Proton count determines'),[2,1,3],[2,1,6]],
        ['atom','molecule',B('Các nguyên tử có thể liên kết tạo thành','Atoms can bond to form'),[2,4,6],[4,7,6]],
        ['element','table',B('Xếp theo số hiệu nguyên tử tăng dần trong','Ordered by increasing atomic number in the'),[4,1,3],[4,1,6]],
        ['molecule','simple',B('Chỉ gồm một loại nguyên tử','Atoms of one element'),[4,4,3],[6,1,6]],
        ['molecule','compound',B('Gồm nguyên tử của nhiều nguyên tố','Atoms of different elements'),[4,7,3],[6,7,6]],
        ['compound','formula',B('Thành phần được biểu diễn bằng','Composition is shown by a'),[6,7,3],[10,7,6]],
        ['valence','formula',B('Giúp tìm tỉ lệ số nguyên tử khi lập','Helps find the atom ratio for a'),[6,10,3],[10,1,6]]
      ],
      note: B('Ví dụ, trong phân tử nước, hai nguyên tử H liên kết với một nguyên tử O. Chỉ số ₂ sau H cho biết số nguyên tử H. Không phải chất nào cũng gồm các phân tử riêng biệt.',
        'In a water molecule, two H atoms bond to one O atom. The subscript ₂ counts H atoms. Not all substances consist of discrete molecules.')
    },
    life: {
      title: B('Từ ánh sáng đến năng lượng cho sự sống','From light to energy for life'),
      nodes: [
        ['sun','p7-light-shadow','gold',B('Ánh sáng','Light'),B('Vật lý','Physics'),[1,1,6]],
        ['matter','c7-molecules','blue',B('Nước và CO₂','Water and CO₂'),B('Hoá học','Chemistry'),[1,7,6]],
        ['leaf','b7-photosynthesis','mint',B('Quang hợp','Photosynthesis'),B('Sinh học','Biology'),[3,3,8]],
        ['sugar','b7-photosynthesis','blue',B('Đường glucose','Glucose'),'C₆H₁₂O₆',[5,1,6]],
        ['oxygen','b7-photosynthesis','blue',B('Khí oxygen','Oxygen'),'O₂',[5,7,6]],
        ['cell','b7-respiration','violet',B('Hô hấp tế bào hiếu khí','Aerobic cellular respiration'),null,[7,3,8]],
        ['energy','b7-metabolism','peach',B('Năng lượng cho hoạt động sống','Energy for life processes'),null,[9,2,10]]
      ],
      edges: [
        ['sun','leaf',B('Cung cấp năng lượng cho','Provides energy for'),[2,1,6]],
        ['matter','leaf',B('Cung cấp nguyên liệu cho','Supply raw materials for'),[2,7,6]],
        ['leaf','sugar',B('Tạo ra','Produces'),[4,1,6]],
        ['leaf','oxygen',B('Giải phóng','Releases'),[4,7,6]],
        ['sugar','cell',B('Được phân giải trong','Is broken down during'),[6,1,6]],
        ['oxygen','cell',B('Được sử dụng trong','Is used in'),[6,7,6]],
        ['cell','energy',B('Giải phóng','Releases'),[8,3,8]]
      ],
      note: B('Cây cũng hô hấp cả ngày lẫn đêm. Hô hấp hiếu khí còn tạo ra CO₂ và nước. Sơ đồ này theo dõi dòng năng lượng và những chất chính.',
        'Plants respire day and night. Aerobic respiration also produces CO₂ and water. This map follows energy and the main substances.')
    }
  };

  // A row has one central idea or two parallel ideas. Adjacent rows split,
  // converge or continue in parallel. Relation captions belong to the links.
  function topic(title, rows, captions, note) {
    var nodes=[], edges=[];
    function cell(row,col,count) { return count===1 ? [row,2,10] : [row,1+6*col,6]; }
    rows.forEach(function(row,i){
      row.forEach(function(item,j){
        nodes.push([i+'-'+j,item[0],item[1],item[2],item[3],cell(2*i+1,j,row.length)]);
      });
      if(!i) return;
      var prev=rows[i-1];
      captions[i-1].forEach(function(label,j,labels){
        edges.push([(i-1)+'-'+(prev.length===1?0:j),i+'-'+(row.length===1?0:j),label,cell(2*i,j,labels.length)]);
      });
    });
    return {title:title,nodes:nodes,edges:edges,note:note};
  }

  diagrams.garden=topic(B('Cùng một khu vườn, vì sao có hai cách đo?','One garden, two measurements'),[
    [['m3-perimeter-area','mint',B('Vườn hình chữ nhật','Rectangular garden'),'6 m × 4 m']],
    [['m3-perimeter-area','blue',B('Độ dài đường bao','Length around the edge')],['m3-perimeter-area','gold',B('Phần mặt đất bên trong','Ground inside')]],
    [['m3-expressions','blue',B('Chu vi','Perimeter'),'(6 + 4) × 2 = 20 m'],['m3-mul-div','gold',B('Diện tích','Area'),'6 × 4 = 24 m²']],
    [['m3-perimeter-area','violet',B('20 m lưới rào','20 m of fencing')],['m3-perimeter-area','mint',B('24 m² cỏ','24 m² of turf')]]
  ],[
    [B('Rào quanh vườn cần biết','To fence it, find the'),B('Phủ cỏ cần biết','To lay turf, find the')],
    [B('Cộng độ dài bốn cạnh','Add all four side lengths'),B('Đếm 4 hàng, mỗi hàng 6 ô 1 m²','Count 4 rows of six 1 m² squares')],
    [B('Rào kín, không chừa cổng','Fence all sides without a gate'),B('Phủ kín, không chồng lên nhau','Cover once, without overlap')]
  ],B('Dùng ngón tay đi quanh mép bàn rồi xoa mặt bàn. Một lần con lần theo đường, một lần con phủ một vùng.',
      'Trace the edge of a desk, then sweep your hand across its top. One follows a line, the other covers a region.'));

  diagrams.water=topic(B('Một giọt nước có thể đi đâu?','Where can a drop of water go?'),[
    [['s3-states','blue',B('Nước lỏng','Liquid water')]],
    [['s3-states','violet',B('Nước đá','Ice')],['s3-states','gold',B('Hơi nước','Water vapour')]],
    [['s3-states','blue',B('Nước lỏng','Liquid water')]]
  ],[
    [B('Đủ lạnh thì đông đặc thành','Freezes when cold enough'),B('Bay hơi từ mặt thoáng thành','Evaporates from the surface')],
    [B('Nhận nhiệt và tan thành','Gains heat and melts into'),B('Gặp lạnh, ngưng tụ thành','Cools and condenses into')]
  ],B('Giọt nước ngoài thành cốc lạnh đến từ hơi nước trong không khí. Nước có thể bay hơi cả khi chưa sôi. Các chấm tượng trưng cho hơi nước vô hình.',
      'Drops outside a cold glass come from water vapour in the air. Water can evaporate without boiling. Dots represent invisible water vapour.'));

  diagrams.weather=topic(B('Buổi nào sân trường ấm hơn?','When was the schoolyard warmer?'),[
    [['s3-heat','gold',B('Đo trong bóng râm ở cùng một chỗ','Measure in the same shaded spot')]],
    [['m3-clock','blue',B('Lúc 7 giờ sáng','At 7 am'),'23 °C'],['m3-clock','peach',B('Lúc 2 giờ chiều','At 2 pm'),'29 °C']],
    [['m3-data-tables','violet',B('Bảng nhiệt độ trong ngày','Daily temperature table')]],
    [['m3-data-compare','mint',B('Lúc 2 giờ chiều cao hơn 6 °C','6 °C warmer at 2 pm'),'29 − 23 = 6']]
  ],[
    [B('Đọc nhiệt kế lần đầu','Read the thermometer'),B('Đọc lại cùng nhiệt kế','Read it again')],
    [B('Ghi vào cột buổi sáng','Record in the morning column'),B('Ghi vào cột buổi chiều','Record in the afternoon column')],
    [B('So sánh hai số đo','Compare the two readings')]
  ],B('Đây là số liệu ví dụ của một ngày. Muốn biết ngày mai có giống vậy không, con cần đo lại.',
      'These example readings describe one day. Measure again tomorrow to see whether the pattern repeats.'));

  diagrams.ratio=topic(B('Từ hai quyển vở đến tám quyển','From two notebooks to eight'),[
    [['m7-proportional','gold',B('2 quyển giá 6 nghìn đồng','2 books cost 6 thousand đồng')]],
    [['m7-rational','blue',B('1 quyển giá 3 nghìn đồng','1 book costs 3 thousand đồng'),'6 : 2 = 3'],['m7-proportion','violet',B('Số quyển gấp 4 lần','Four times as many books'),'8 : 2 = 4']],
    [['m7-proportional','mint',B('8 quyển giá 24 nghìn đồng','8 books cost 24 thousand đồng')]]
  ],[
    [B('Rút về một đơn vị','Find the unit price'),B('So sánh số quyển mới với số cũ','Compare the new count with the old')],
    [B('3 nghìn × 8 quyển','3 thousand × 8 books'),B('Tiền cũng gấp 4 lần','Total cost also quadruples')]
  ],B('Điều kiện là giá mỗi quyển không đổi. Một cách tìm đơn giá rồi nhân với 8. Cách kia giữ nguyên tỉ lệ và nhân cả số vở lẫn số tiền với 4.',
      'The unit price stays fixed. Find the unit price and multiply by 8, or scale both the number of books and total cost by 4.'));

  diagrams.stop=topic(B('Vì sao xe chưa dừng ngay khi thấy vật cản?','Why does a vehicle keep moving after a hazard appears?'),[
    [['p7-braking','peach',B('Từ lúc nhìn thấy đến lúc dừng','From spotting a hazard to stopping')]],
    [['p7-speed','blue',B('Quãng đường phản ứng','Reaction distance')],['p7-friction','gold',B('Quãng đường phanh','Braking distance')]],
    [['p7-braking','mint',B('Quãng đường dừng','Stopping distance')]]
  ],[
    [B('Trước khi phanh','Before braking'),B('Từ khi phanh đến khi dừng','From braking to rest')],
    [B('Ví dụ, đi đều 10 m/s trong 1 s được 10 m','At 10 m/s for 1 s the vehicle travels 10 m'),B('Cộng thêm đoạn xe chậm dần','Add the distance while slowing down')]
  ],B('Nếu xe đi thêm 8 m từ lúc bắt đầu phanh, tổng quãng đường dừng trong ví dụ là 10 + 8 = 18 m. Quãng đường phanh còn phụ thuộc vào độ bám đường.',
      'If the vehicle travels another 8 m while braking, this example gives 10 + 8 = 18 m. Braking distance also depends on grip.'));

  diagrams.plant=topic(B('Vì sao rễ và lá cần nhau?','How do roots and leaves depend on each other?'),[
    [['b7-water-nutrients','blue',B('Nước từ đất','Water from the soil')],['b7-plant-transport','gold',B('CO₂ từ không khí','CO₂ from the air')]],
    [['b7-photosynthesis','mint',B('Lá quang hợp nhờ năng lượng ánh sáng','Leaves use light energy for photosynthesis')]],
    [['b7-plant-transport','violet',B('Đường được vận chuyển tới rễ qua mạch rây','Sugars travel to roots through phloem')],['b7-respiration','blue',B('Oxygen có thể được tế bào sử dụng','Cells can use the oxygen')]],
    [['b7-growth','mint',B('Rễ có năng lượng để sinh trưởng','Roots have energy for growth')]]
  ],[
    [B('Rễ hút, mạch gỗ dẫn lên lá','Absorbed by roots and carried up in xylem'),B('Đi vào lá qua khí khổng','Enters through stomata')],
    [B('Tạo chất hữu cơ','Makes organic compounds'),B('Giải phóng oxygen','Releases oxygen')],
    [B('Đường cung cấp nguyên liệu hô hấp','Sugars fuel respiration'),B('Hô hấp hiếu khí giải phóng năng lượng','Aerobic respiration releases energy')]
  ],B('Rễ cũng lấy oxygen từ không khí trong các khe đất. Mạch rây đưa đường từ nơi tạo hoặc dự trữ đến nơi cần dùng, không chỉ theo chiều đi xuống.',
      'Roots also take up oxygen from air in soil pores. Phloem transports sugars from sources to sinks, not just downwards.'));

  var topics={hoahoc7:'chemistry',sinhhoc7:'plant',vatly7:'stop',toan7:'ratio',toan3:'garden',tnxh3:'water'};
  var across={3:'weather',7:'life'};
  // Each new situation checks the relationship rather than the labels on the map.
  var checks={
    chemistry:[B('CO₂ có ba nguyên tử. Đây là phân tử gì?','CO₂ has three atoms. What kind of molecule is it?'),B('Hợp chất','Compound'),B('Đơn chất','Element'),B('Đếm loại nguyên tử, không đếm tổng số. CO₂ có cả C và O.','Count types of atoms, not the total. CO₂ contains both C and O.')],
    life:[B('Trong tối, cây còn lấy năng lượng từ đường được không?','Can a plant still get energy from sugar in the dark?'),B('Có','Yes'),B('Không','No'),B('Quang hợp cần ánh sáng. Hô hấp tế bào vẫn có thể phân giải đường khi trời tối.','Photosynthesis needs light. Respiration can still break down sugar in darkness.')],
    garden:[B('Muốn dán dây viền quanh tấm thiệp, con cần biết gì?','What do you need for a ribbon around a card?'),B('Chu vi','Perimeter'),B('Diện tích','Area'),B('Dây chỉ chạy theo mép thiệp. Con cần độ dài, không cần số ô phủ mặt thiệp.','Ribbon follows the edge. Measure a length, not the number of squares covering the card.')],
    water:[B('Gương mờ sau khi tắm nước ấm. Điều gì xảy ra trên gương?','A mirror fogs after a warm shower. What happens on the mirror?'),B('Ngưng tụ','Condensation'),B('Bay hơi','Evaporation'),B('Hơi nước gặp mặt gương mát và tạo thành những giọt nước nhỏ.','Water vapour cools on the mirror and forms tiny liquid drops.')],
    weather:[B('Ngày khác, sáng 25 °C, chiều 28 °C. Chênh lệch có lớn hơn hôm trước không?','Another day has 25 °C and 28 °C. Is the difference greater?'),B('Không','No'),B('Có','Yes'),B('28 − 25 = 3. Chênh lệch 3 °C nhỏ hơn 6 °C.','28 − 25 = 3. The difference of 3 °C is smaller than 6 °C.')],
    ratio:[B('Cửa hàng giảm giá từ quyển thứ ba. Mua gấp đôi số vở có chắc trả gấp đôi tiền?','A discount starts at the third book. Does doubling the quantity guarantee twice the cost?'),B('Không chắc','Not necessarily'),B('Chắc chắn','Always'),B('Khi đơn giá thay đổi, không thể áp dụng ngay tỉ lệ thuận.','Direct proportion requires a constant price per book.')],
    stop:[B('Cùng tốc độ 8 m/s, phản ứng chậm thêm nửa giây. Xe đi thêm bao xa trước khi phanh?','At 8 m/s, how much farther does a car go before braking if reaction takes half a second longer?'),B('4 m','4 m'),B('8 m','8 m'),B('Đoạn tăng thêm là 8 × 0,5 = 4 m. Đây là phần trước khi phanh.','The extra distance is 8 × 0.5 = 4 m, before braking.')],
    plant:[B('Rễ bị ngập lâu dù xung quanh có nhiều nước. Rễ có thể thiếu gì để hô hấp hiếu khí?','Waterlogged roots have plenty of water. What might they lack for aerobic respiration?'),B('Oxygen','Oxygen'),B('Ánh sáng','Light'),B('Nước lấp các khe đất, làm oxygen khó đến rễ. Hô hấp hiếu khí cần oxygen.','Water fills soil pores, making it harder for oxygen to reach the roots. Aerobic respiration requires oxygen.')]
  };
  // The same catalog feeds course maps, cross-subject maps and the lesson summary.
  // B4: lightweight metadata (KL.synthesisIndexData) loads at boot; full diagrams
  // register lazily per grade via KL.registerSynthesis(items) or eagerly via
  // js/synthesis-content.js (?load=eager / localStorage kl-load=eager).
  var metaMap = {};
  var seenContent = {};

  function ingestMeta(list) {
    (list || []).forEach(function (m) {
      if (m && m.id && !metaMap[m.id]) metaMap[m.id] = m;
    });
  }
  function ingestContent(items) {
    if (!Array.isArray(KL.synthesisContent)) KL.synthesisContent = [];
    var store = KL.synthesisContent;
    (items || []).forEach(function (d) {
      if (!d || !d.id) return;
      if (!seenContent[d.id]) {
        seenContent[d.id] = true;
        if (store.indexOf(d) < 0) store.push(d);
      }
      if (!diagrams[d.id]) {
        var rows = d.rows.map(function (row) {
          return row.map(function (n) { return [n.lesson, n.tone, n.label, n.badge]; });
        });
        var map = diagrams[d.id] = topic(d.title, rows, d.captions, d.note);
        map.art = d.art;
        map.home = d.home; map.apply = d.apply; map.video = d.video;
        map.upward = d.upward || [];
        var q = d.check;
        checks[d.id] = [q.question, q.choices[q.correct], q.choices[1 - q.correct], q.why];
        map.reverse = q.correct === 1;
      }
      if (!metaMap[d.id]) {
        var lessons = [];
        d.rows.forEach(function (r) { r.forEach(function (n) { if (lessons.indexOf(n.lesson) < 0) lessons.push(n.lesson); }); });
        metaMap[d.id] = { id: d.id, grade: d.grade, course: d.course, home: d.home || null, title: d.title, firstLesson: lessons[0] || d.home || null, lessons: lessons };
      }
    });
  }
  // Sync if js/synthesis-content.js replaced window.KL.synthesisContent after boot.
  function syncContent() {
    var list = KL.synthesisContent;
    if (!Array.isArray(list) || !list.length) return;
    var needsSync = false;
    for (var i = 0; i < list.length; i++) {
      if (list[i] && list[i].id && !diagrams[list[i].id]) { needsSync = true; break; }
    }
    if (needsSync) ingestContent(list);
  }
  if (!Array.isArray(KL.synthesisContent)) KL.synthesisContent = [];
  ingestMeta(KL.synthesisIndexData);
  syncContent();
  KL.registerSynthesis = ingestContent;

  function catalog() {
    syncContent();
    var idx = KL.synthesisIndexData;
    return (Array.isArray(idx) && idx.length) ? idx : (KL.synthesisContent || []);
  }
  function hasDiagram(id) { return !!(diagrams[id] || metaMap[id]); }
  function titleOf(id) {
    if (diagrams[id]) return diagrams[id].title;
    if (metaMap[id]) return metaMap[id].title;
    return B(id, id);
  }
  function firstLessonOf(id) {
    if (diagrams[id] && diagrams[id].nodes && diagrams[id].nodes[0]) return diagrams[id].nodes[0][1];
    if (metaMap[id]) return metaMap[id].firstLesson || metaMap[id].home;
    return null;
  }

  function entries(grade) {
    var items=[];
    Object.keys(topics).forEach(function(course){
      if(KL.courses.get(course).grade===grade) items.push({id:topics[course],course:course});
    });
    if(across[grade]) items.push({id:across[grade],course:'cross'});
    return items.concat(catalog().filter(function(d){return d.grade===grade;}));
  }
  function thumbnail(id){
      var art=diagrams[id] && diagrams[id].art;
      if (art) return sketch(id,Object.keys(art)[0]);
      var builtIn = {
        chemistry:'⚛', life:'☀', garden:'6 × 4', water:'❄', weather:'°C',
        ratio:'2 ∶ 8', plant:'CO₂', stop:'m/s'
      }[id];
      if (builtIn) return builtIn;
      var m = metaMap[id];
      return m && m.course === 'cross' ? '⇄' : '✦';
  }

  // Where a map belongs: its home lesson, else the lesson of its first node.
  function homeOf(id){
    var m=diagrams[id];
    if (m) return m.home || m.nodes[0][1];
    var meta=metaMap[id];
    return meta ? (meta.home || meta.firstLesson) : null;
  }
  // Lesson id -> {rank, course, chapter} in the order the grade's courses teach them.
  function lessonOrder(grade){
    var order={}, n=0;
    KL.courses.list.forEach(function(c){
      if(c.grade!==grade || c.examOnly) return;
      KL.courses.chapters(c).forEach(function(ch){
        ch.ids.forEach(function(lid){ if(!order[lid]) order[lid]={rank:n++,course:c,chapter:ch}; });
      });
    });
    return order;
  }
  function byLesson(ids,order){
    return ids.slice().sort(function(a,b){
      var x=order[homeOf(a)], y=order[homeOf(b)];
      return (x?x.rank:1e6)-(y?y.rank:1e6);
    });
  }
  // Subject and chapter only when they change; the lesson title every time.
  function lessonHead(home,where,prev){
    if(!where) return [bi(B('Chủ đề chung','General'),'strong')];
    var same=prev && prev.course===where.course && prev.chapter===where.chapter;
    return [same ? null : bi(where.course.title,'span','syn-index-course'), same ? null : bi(where.chapter.title,'span','syn-index-chapter'),
      bi(KL.nodes[home].title,'strong')];
  }

  KL.synthesisIndex=function(grade) {
    var items=entries(grade);
    if(!items.length) return null;
    function normalize(s) {
      return s.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').trim();
    }
    var list=h('div.syn-index-list'), status=h('span.syn-count',{'aria-live':'polite'});
    var search=h('input',{type:'search',autocomplete:'off'});
    function optionText(t){
      var mode=KL.i18n ? KL.i18n.getMode() : 'vi';
      return mode==='both' ? t.vi+' · '+t.en : t[mode];
    }
    var subject=h('select',null,[h('option',{value:'',text:optionText(B('Tất cả','All'))})]);
    var courses=new Set();
    function filter(){
      var term=normalize(search.value),found=0;
      var shown={};
      Array.from(list.querySelectorAll('.syn-index-entry')).forEach(function(row){
        row.hidden=!!(subject.value && subject.value!==row.dataset.course) || !row.dataset.search.includes(term);
        if(!row.hidden) { found++; shown[row.dataset.group]=true; }
      });
      Array.from(list.querySelectorAll('.syn-index-head')).forEach(function(head){ head.hidden=!shown[head.dataset.head]; });
      status.textContent=found+' / '+items.length;
      if(!found) status.appendChild(bi(B(' · Thử từ khác nhé',' · Try another word')));
    }
    // Group catalog items under the chapter and lesson they belong to.
    var order=lessonOrder(grade), rank={};
    byLesson(items.map(function(it){return it.id;}),order).forEach(function(id,i){ rank[id]=i; });
    items=items.slice().sort(function(a,b){ return rank[a.id]-rank[b.id]; });
    var lastHead=null;
    items.forEach(function(item){
      var map=diagrams[item.id], meta=metaMap[item.id], course=item.course, home=homeOf(item.id), where=order[home];
      var head=where ? where.course.id+'|'+home : 'other';
      if(head!==lastHead){
        lastHead=head;
        list.appendChild(h('div.syn-index-head',{'data-head':head},lessonHead(home,where,null)));
      }
      var title=course==='cross'?B('Liên môn','Across subjects'):KL.courses.get(course).title;
      if(!courses.has(course)) {
        courses.add(course);
        subject.appendChild(h('option',{value:course,text:optionText(title)}));
      }
      var route=course==='cross'?'cross/'+grade:'subject/'+firstLessonOf(item.id);
      var term;
      if (map) {
        var words=[title,map.title,map.note].concat(map.nodes.map(function(n){return n[3];}),map.edges.map(function(e){return e[2];}));
        term=normalize(words.map(function(t){return t.vi+' '+t.en;}).join(' '));
      } else {
        term=normalize(title.vi+' '+title.en+' '+(meta && meta.search ? meta.search : ''));
      }
      var link=h('a.syn-index-entry',{href:'#/map/'+route+'/'+item.id,'data-search':term,'data-course':course,'data-group':head},[
        h('span.syn-thumb',{'aria-hidden':'true'},thumbnail(item.id)),bi(title,'span'),bi(titleOf(item.id),'strong'),ui.icon('next',20)
      ]);
      list.appendChild(link);
    });
    subject.addEventListener('change',filter);
    search.addEventListener('input',filter);
    filter();
    return h('details.syn-index',null,[
      h('summary',null,[bi(B('Thư viện sơ đồ · Lớp '+grade,'Map library · Grade '+grade)),status]),
      h('label',null,[bi(B('Chọn môn','Subject')),subject]),
      h('label',null,[bi(B('Tìm theo câu hỏi, môn hoặc từ khóa','Search by question, subject or keyword')),search]),list
    ]);
  };

  // Map links for a chapter page: every map of the grade whose home is one of these lessons,
  // in lesson order. Cross-subject maps and subject maps alike.
  KL.synthesisForLessons=function(lessonIds,grade){
    var want={}; lessonIds.forEach(function(id,i){ want[id]=i+1; });
    var items=entries(grade).filter(function(it){ return hasDiagram(it.id) && want[homeOf(it.id)]; });
    if(!items.length) return null;
    items.sort(function(a,b){ return want[homeOf(a.id)]-want[homeOf(b.id)]; });
    return h('div.syn-index-list.syn-chapter-maps',null,items.map(function(item){
      var cross=item.course==='cross';
      var route=cross ? 'cross/'+grade : 'subject/'+firstLessonOf(item.id);
      return h('a.syn-index-entry',{href:'#/map/'+route+'/'+item.id,'data-map':item.id,'data-home':homeOf(item.id)},[
        h('span.syn-thumb',{'aria-hidden':'true'},thumbnail(item.id)),
        bi(cross ? B('Liên môn · '+KL.nodes[homeOf(item.id)].title.vi,'Across subjects · '+KL.nodes[homeOf(item.id)].title.en)
          : B('Sơ đồ môn · '+KL.nodes[homeOf(item.id)].title.vi,'Subject map · '+KL.nodes[homeOf(item.id)].title.en),'span'),
        bi(titleOf(item.id),'strong'),ui.icon('next',20)
      ]);
    }));
  };

  KL.synthesisFor=function(course,grade,requested) {
    var first=course ? topics[course] : across[grade];
    var ids=catalog().filter(function(d){
      return course ? d.course===course : d.grade===grade && d.course==='cross';
    }).map(function(d){ return d.id; });
    // same order as the lessons: chapter by chapter, lesson by lesson
    var order=lessonOrder(course ? KL.courses.get(course).grade : grade);
    ids=byLesson(ids,order);
    if(first) ids.unshift(first);
    if(!ids.length) return null;
    if(ids.length===1) return KL.synthesis(ids[0]);
    var target=h('div.syn-active',{tabindex:'-1'});
    var list=h('div.syn-choices');
    var group=h('details.syn-picker',{open:true},[
      h('summary',null,bi(B('Chọn câu hỏi','Pick a question'))),list
    ]);
    function select(id,clicked){
      Array.from(list.querySelectorAll('.syn-choice')).forEach(function(btn){
        btn.setAttribute('aria-pressed',String(btn.dataset.topic===id));
      });
      target.replaceChildren(KL.synthesis(id));
      if(clicked) {
        var parts=location.hash.split('/').slice(0,3);
        if(!parts[2]) parts[2]=course ? KL.courses.lessons(KL.courses.get(course))[0] : String(grade);
        history.replaceState(history.state,'',parts.join('/')+'/'+id);
        if(matchMedia('(max-width:760px)').matches) group.open=false;
        target.focus({preventScroll:true});
        target.scrollIntoView({block:'start'});
      }
    }
    var lastHead=null, lastWhere=null;
    ids.forEach(function(id,i){
      var thumb=thumbnail(id), home=homeOf(id), where=order[home];
      var head=id===first ? 'first' : where ? where.course.id+'|'+home : 'other';
      if(head!==lastHead && head!=='first'){
        list.appendChild(h('div.syn-index-head.syn-choice-head',{'data-head':head},lessonHead(home,where,lastWhere)));
        lastWhere=where;
      }
      lastHead=head;
      list.appendChild(h('button.syn-choice',{type:'button','data-topic':id,onclick:function(){select(id,true);}},[
        h('span.syn-thumb',{'aria-hidden':'true'},thumb || String(i+1)),bi(titleOf(id))
      ]));
    });
    var directed=ids.indexOf(requested)>=0;
    select(directed ? requested : ids[0],false);
    if(directed) group.open=false;
    return h('div.syn-browser',null,[group,target]);
  };

  // Reuse the actual lab in a disclosure. Opening it cannot change lesson progress.
  var experiments={
    s92:['s3-day-night','m3-data-compare'],s94:['s3-plant-parts','m3-symmetry'],s95:['p7-magnet','m7-angles'],
    s93:['s3-animal-parts','m3-expressions'],s91:['s3-materials','m3-data-tables'],
    s90:['p9-mechanical-energy','m9-quadratic'],
    s89:['p8-circuits','m8-word-problems'],
    s87:['p8-density','m8-slope'],s88:['b8-skin-temperature','m8-functions-graphs'],
    s85:['b6-cell-division','m6-powers'],s86:['p6-measuring','m6-integers'],
    s83:['s5-soil','m5-decimals'],s84:['s5-flowers','m5-decimals'],
    s81:['s4-air','m4-fractions'],s82:['s4-wind','m4-angles'],
    s79:['p7-speed','m7-data'],s80:['p8-pressure','m8-functions-graphs'],
    s57:['s3-heat','m3-measure'],s59:['m3-symmetry','m3-shapes-make'],s60:['m3-clock','m3-roman'],
    s64:['m7-powers','m7-real'],s73:['b7-photosynthesis','p7-light-shadow'],
    s75:['b8-circulation','m8-functions-graphs'],s78:['p7-light-shadow','m7-proportional'],
    s70:['b7-animal-exchange','m7-data'],s72:['b7-responses','p7-sound-reflection'],
    s40:['m7-probability','m7-rational'],s44:['p7-reflection','m7-angles'],
    s51:['p6-measuring','m6-fractions'],s52:['m8-identities','m8-factoring'],
    chemistry:['c7-atom','c7-elements'],life:['b7-photosynthesis','p7-light-shadow'],
    water:['s3-heat','m3-measure'],weather:['s3-heat','m3-measure'],garden:['m3-perimeter-area','m3-mul-div'],
    ratio:['m7-proportion','m7-proportional'],stop:['p7-speed','p7-braking'],plant:['b7-plant-transport','b7-photosynthesis'],
    s09:['m3-money','m3-mul-div'],s10:['m3-perimeter-area','m3-mul-div'],s13:['m7-triangle-sides','m7-isosceles'],
    s14:['p7-methods','m7-data'],s15:['p7-sound','p7-sound-reflection'],s16:['c7-atom','c7-elements'],
    s17:['b7-photosynthesis','p7-light-shadow'],s19:['c7-molecules','c7-bonds'],s20:['b7-growth','m7-data-problems'] ,
    s26:["m7-triangle-sides","m7-isosceles"],s28:["c7-atom","c7-elements"],s29:["b7-respiration","b7-photosynthesis"],s31:["p7-speed","m7-proportional"],s32:["b7-growth","m7-data-problems"] ,
  };
  function experiment(kind){
    var ids=experiments[kind];
    if(!ids || !KL.atlasFigures) return null;
    var panel=h('details.syn-lab',null,h('summary',null,[
      ui.icon('bulb',20),bi(B('Thử với mô hình liên quan','Try a related model'))
    ]));
    panel.addEventListener('toggle',function(){
      if(panel.open && panel.children.length===1) {
        var model=KL.atlasFigures({a:ids[0],b:ids[1]});
        if(model) panel.appendChild(model);
      }
    });
    return panel;
  }
  function check(kind) {
    var q=checks[kind], result=h('div.syn-answer',{'aria-live':'polite'}), options=h('div.syn-options');
    var order=diagrams[kind].reverse || ['life','garden','ratio','plant'].indexOf(kind)>=0 ? [2,1] : [1,2];
    order.forEach(function(index){
      var button=h('button.btn.btn-ghost',{type:'button','aria-pressed':'false',onclick:function(){
        Array.from(options.children).forEach(function(b){ b.setAttribute('aria-pressed',String(button===b)); });
        ui.clear(result);
        ui.add(result,[bi(index===1?B('Đúng rồi!','Correct!'):B('Thử lại nhé.','Try again.'),'strong'),bi(q[3],'span')]);
      }},bi(q[index]));
      options.appendChild(button);
    });
    return h('section.syn-check',null,[bi(B('Thử đổi tình huống','Try a new situation'),'h3'),bi(q[0],'p'),options,result]);
  }

  KL.synthesisInLesson=function(id) {
    var seen={}, kinds=[];
    Object.keys(diagrams).forEach(function(kind) {
      var home=diagrams[kind].home;
      if (home ? home===id : diagrams[kind].nodes.some(function(n){return n[1]===id;})) {
        seen[kind]=true; kinds.push(kind);
      }
    });
    catalog().forEach(function(m) {
      if (!m || !m.id || seen[m.id]) return;
      var hit = m.home ? m.home===id : (Array.isArray(m.lessons) && m.lessons.indexOf(id)>=0);
      if (hit) { seen[m.id]=true; kinds.push(m.id); }
    });
    if (!kinds.length) return null;
    var area=h('section.syn-lessons',null,[bi(B('Bài này dùng vào đâu? Nối sang môn khác', 'Where is this used? Links to other subjects'),'h3')]);
    kinds.forEach(function(kind,i){
      var panel=h('details.syn-panel',{open:i===0},[h('summary',null,bi(titleOf(kind)))]);
      function show(){
        if(panel.open && panel.children.length===1) panel.appendChild(KL.synthesis(kind,id));
      }
      panel.addEventListener('toggle',show);
      show();
      area.appendChild(panel);
    });
    return area;
  };

  // Small, local illustrations encode the same quantities as the captions.
  function sketch(kind,id) {
    var artSet=diagrams[kind].art;
    if(artSet && artSet[id]) {
      return h('img.syn-art',{alt:'',src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(artSet[id])});
    }
    var drawings={
      'garden:1-0':'<rect x="14" y="6" width="72" height="48" rx="2" fill="#fff" stroke="#1d589e" stroke-width="4" stroke-dasharray="7 3"/>',
      'garden:1-1':'<path fill="#95ddb5" stroke="#207257" stroke-width="1.6" d="M14 6H86V54H14Z M26 6V54M38 6V54M50 6V54M62 6V54M74 6V54M14 18H86M14 30H86M14 42H86"/>',
      'life:sun':'<circle cx="50" cy="30" r="15" fill="#f3a41b"/><path stroke="#b97603" stroke-width="3" d="M50 2v8m0 40v8M22 30h8m40 0h8M30 10l6 6m28 28 6 6M30 50l6-6m28-28 6-6"/>',
      'life:leaf':'<path fill="#20a26e" d="M16 47Q17 4 86 6Q75 64 16 47"/><path stroke="#075946" stroke-width="3" d="M8 55L72 16M36 38L41 18M46 32L66 35" fill="none"/>',
      'water:1-0':'<path d="M23 15L48 3 77 13 53 27Z" fill="#fff"/><path d="M23 15V44L53 58V27Z" fill="#89c4ef"/><path d="M53 27L77 13V42L53 58Z" fill="#4b82bf"/>',
      'water:1-1':'<g fill="#497ac3"><circle cx="20" cy="12" r="4"/><circle cx="69" cy="9" r="4"/><circle cx="43" cy="28" r="4"/><circle cx="80" cy="41" r="4"/><circle cx="28" cy="51" r="4"/></g>',
      'chemistry:simple':'<g fill="#ce4550" stroke="#913546" stroke-width="2"><circle cx="34" cy="30" r="17"/><circle cx="66" cy="30" r="17"/></g>',
      'chemistry:compound':'<circle cx="50" cy="22" r="18" fill="#ce4550"/><g fill="#fff" stroke="#4573a4" stroke-width="2"><circle cx="29" cy="39" r="11"/><circle cx="71" cy="39" r="11"/></g>'
    };
    var art=drawings[kind+':'+id];
    if(!art) return null;
    var box=h('span.syn-sketch',{'aria-hidden':'true'});
    box.innerHTML='<svg viewBox="0 0 100 60">'+art+'</svg>';
    return box;
  }
  function position(el, wide, narrow) {
    [wide,narrow || wide].forEach(function (pos,i) {
      el.style.setProperty(i ? '--small-cell' : '--wide-cell',pos[0]+' / '+pos[1]+' / span 1 / span '+pos[2]);
    });
    return el;
  }
  // Offer a concrete follow-up question rather than an unexplained related link.
  var trails={
    life:['s69','s70','s71'],s69:['life','s71'],s70:['life','s69'],s71:['life','s69'],
    s15:['s72'],s18:['s72'],s72:['s15','s18','s74'],s74:['s72'],s73:['s78','s76'],s78:['s73'],s76:['s69','s73']
  };
  // Each bridge has one explicit reason. Never infer an unlock from a bridge.
  var reasons={};
  function connect(a,b,why){
    if(!hasDiagram(a) || !hasDiagram(b)) return;
    [[a,b],[b,a]].forEach(function(ids){
      var from=ids[0],to=ids[1],list=trails[from] || (trails[from]=[]);
      if(list.indexOf(to)<0) list.push(to);
      reasons[from+'|'+to]=why;
    });
  }
  connect('s57','s77',B('Một nhiệt kế cho biết nước nóng hay lạnh. Nhiệt độ mặt cốc còn ảnh hưởng tới hơi nước bên ngoài.',
    'A thermometer measures water temperature. The cup surface temperature also affects water vapour outside.'));
  connect('s81','s82',B('Không khí khó nhìn thấy. Bọt nước và cờ gió cho ta hai cách nhận ra nó.',
    'Air is hard to see. Bubbles and wind vanes make it visible in different ways.'));
  connect('s83','s84',B('Cùng một cách tính cho hai khu vườn: lấy tổng nhân với tỉ lệ để tìm một phần.',
    'Find a part by multiplying the total by a fraction, for both garden areas and flower counts.'));
  connect('s51','s86',B('Trên thước hay nhiệt kế, hãy đếm khoảng giữa các vạch và tìm giá trị mỗi khoảng.',
    'On rulers and thermometers, count intervals between marks and find the value of each interval.'));
  connect('s31','s79',B('Đọc tên hai trục trước. Độ dốc và thời điểm đến trả lời hai câu hỏi khác nhau.',
    'Read the axes first. Slope and arrival time answer different questions.'));
  connect('s79','s74',B('Giờ giữ quãng đường bằng nhau. Hai tín hiệu khác tốc độ sẽ đến cách nhau bao lâu?',
    'Now hold distance fixed. How far apart in time will two signals arrive?'));
  connect('s20','s32',B('Số cuối cùng chưa kể hết câu chuyện. Con cần biết mốc ban đầu hoặc tổng số hạt.',
    'The final count alone can mislead. Look for the starting height or total seed count.'));
  connect('s30','s78',B('Góc nắng làm bóng dài ngắn khác nhau. Vì vậy cần đo hai bóng cùng lúc.',
    'Sun angle changes shadow length. That is why both shadows must be measured together.'));
  connect('s73','s70',B('Ban ngày và ban đêm, ánh sáng thay đổi. Hãy theo dõi tác động của cây lên môi trường.',
    'Light changes from day to night. Follow how plants affect their surroundings.'));
  connect('s75','s88',B('Khi chạy, tim đập nhanh và da tiết mồ hôi. Hai đồ thị cho biết hai điều khác nhau.',
    'Running can raise heart rate and cause sweating. Each graph measures a different quantity.'));
  connect('s80','s87',B('Áp suất là lực trên diện tích. Khối lượng riêng là khối lượng trên thể tích. Hãy để ý mẫu số.',
    'Pressure is force per area. Density is mass per volume. Notice each denominator.'));
  function followUp(kind){
    // a catalog clean-up may remove a map: skip links to maps that no longer exist
    var next=(trails[kind] || []).filter(function(id){ return hasDiagram(id); });
    if(!next.length) return null;
    return h('section.syn-next',null,[
      bi(B('Từ đây, con muốn hiểu thêm điều gì?', 'What would you like to explore next?'),'h3'),
      h('div.syn-index-list',null,next.map(function(id){
        var item=metaMap[id] || catalog().find(function(d){return d.id===id;});
        var route=item && item.course!=='cross'?'subject/'+firstLessonOf(id):'cross/'+(item?item.grade:7);
        var reason=reasons[kind+'|'+id];
        return h('a.syn-next-link',{href:'#/map/'+route+'/'+id},[
          h('span.syn-thumb',{'aria-hidden':'true'},thumbnail(id)),
          h('div.syn-connection',null,[bi(titleOf(id),'strong'),reason?bi(reason,'p'):null]),ui.icon('next',18)
        ]);
      }))
    ]);
  }
  // One real-life use and one checked video come before the question.
  function uses(data){
    if(!data.apply && !data.video) return null;
    return h('section.syn-use',null,[
      bi(B('Trong đời sống','In real life'),'h3'),
      data.apply ? bi(data.apply,'p') : null,
      data.video && ui.videoList ? ui.videoList([data.video],{title:false,compact:true}) : null
    ]);
  }
  KL.synthesis = function (kind,current) {
    syncContent();
    var data=diagrams[kind];
    if (!data) {
      var placeholder = h('div.syn-frame-loading', { 'data-summary-loading': kind, role: 'status' }, [
        bi(B('Đang mở sơ đồ…', 'Loading diagram…'), 'p', 'muted')
      ]);
      if (KL.loader && KL.loader.ensureSynthesis) {
        KL.loader.ensureSynthesis(kind).then(function () {
          syncContent();
          if (!placeholder.parentNode) return;
          if (diagrams[kind]) placeholder.replaceWith(KL.synthesis(kind, current));
          else KL.loader.errorCard(placeholder, function () { placeholder.replaceWith(KL.synthesis(kind, current)); });
        });
      }
      return placeholder;
    }
    var nodes={}, paths=[];
    var svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
    svg.setAttribute('aria-hidden','true');
    var grid=h('div.syn-grid',null,[svg]), marked=false;
    var activeP = KL.store && KL.store.active ? KL.store.active() : null;
    function liveChip(lessonId) {
      if (!activeP || !KL.mastery) return null;
      var st = KL.mastery.state(activeP, lessonId);
      var lbl = st === 'mastered' ? B('🔵 Còn nhớ sau ôn', '🔵 Remembered')
        : st === 'passed' ? B('🟢 Đã tự làm được', '🟢 Solid')
        : st === 'needs-work' ? B('🔴 Cần luyện thêm', '🔴 Needs practice')
        : st === 'started' ? B('🟡 Đang khám phá', '🟡 Exploring')
        : B('⚪ Chưa học', '⚪ Not started');
      return bi(lbl, 'span', 'syn-live-state');
    }
    data.nodes.forEach(function (n) {
      var badge=n[4] && (typeof n[4]==='string' ? h('span.syn-symbol',{text:n[4]}) : bi(n[4],'span','syn-symbol'));
      var link=h('a.syn-node.'+n[2],{href:'#/lesson/'+n[1], 'data-concept':n[0]},[sketch(kind,n[0]),badge,bi(n[3],'strong'),liveChip(n[1])]);
      if(current===n[1]) {
        link.removeAttribute('href');
        link.setAttribute('aria-current','true');
        if(!marked) link.appendChild(bi(B('Con đang ở đây','You are here'),'small','syn-here'));
        marked=true;
      }
      nodes[n[0]]=link;
      grid.appendChild(position(link,n[5],n[6]));
    });
    data.edges.forEach(function(e,index){
      var label=position(h('button.syn-edge',{type:'button','aria-pressed':'false'},[bi(e[2]),bi(B('Xem lời nối','Reveal link'),'span','syn-reveal-label')]),e[3],e[4]);
      label.addEventListener('click',function(){
        if(grid.classList.contains('syn-recall')) {
          label.classList.toggle('syn-revealed');
          label.setAttribute('aria-pressed',String(label.classList.contains('syn-revealed')));
          return;
        }
        var active=label.getAttribute('aria-pressed')!=='true';
        Object.keys(nodes).forEach(function(id){
          nodes[id].classList.toggle('syn-lit',active && (id===e[0] || id===e[1]));
        });
        paths.forEach(function(p){
          var on=active && p.label===label;
          p.label.setAttribute('aria-pressed',String(on));
          p.path.classList.toggle('syn-lit',on);
        });
      });
      grid.appendChild(label);
      var path=document.createElementNS(svg.namespaceURI,'path');
      svg.appendChild(path);
      paths.push({up:data.upward && data.upward.includes(index),from:nodes[e[0]],to:nodes[e[1]],label:label,path:path});
    });
    function draw() {
      var origin=grid.getBoundingClientRect();
      if (!origin.width) return;
      function rect(el) {
        var b=el.getBoundingClientRect();
        return {x:b.left-origin.left+b.width/2,y:b.top-origin.top,end:b.bottom-origin.top,w:b.width};
      }
      function port(box,x) { return box.x + Math.sign(x-box.x)*Math.min(box.w*.32,Math.abs(x-box.x)); }
      paths.forEach(function(e){
        var a=rect(e.from),m=rect(e.label),b=rect(e.to);
        var start=port(a,m.x),finish=port(b,m.x),top=a.end+14,bottom=b.y-14;
        if(e.up) {
          e.path.setAttribute('d','M'+finish+' '+b.y+'V'+bottom+'H'+m.x+'V'+top+'H'+start+'V'+(a.end+3)+'m-4 5l4 -5 4 5');
          return;
        }
        e.path.setAttribute('d','M'+start+' '+a.end+'V'+top+'H'+m.x+'V'+bottom+'H'+finish+'V'+(b.y-3)+
          'm-4 -5l4 5 4 -5');
      });
    }
    var observer=new ResizeObserver(function(){
      if(!grid.isConnected){ observer.disconnect(); return; }
      draw();
    });
    observer.observe(grid);
    Array.from(grid.children).slice(1).forEach(function(el){observer.observe(el);});
    if(ui.onUnmount) ui.onUnmount(function(){ observer.disconnect(); });
    var guide=bi(B('Chạm vào lời nối để làm nổi hai ý. Chọn ô màu để mở bài.','Tap a link phrase to highlight both ideas. Select a coloured box to open a lesson.'),'p','syn-guide');
    var recall=h('button.syn-recall-btn',{type:'button','aria-pressed':'false',onclick:function(){
      var hidden=grid.classList.toggle('syn-recall');
      recall.setAttribute('aria-pressed',String(hidden));
      recall.replaceChildren(bi(hidden ? B('Hiện tất cả lời nối','Show all links') : B('Ẩn lời nối để tự kể lại','Hide links and retell')));
      guide.replaceChildren(bi(hidden ? B('Con thử nói vì sao hai ô nối với nhau, rồi chạm dấu ? để xem.','Explain each connection, then tap ? to check.') : B('Chạm vào lời nối để làm nổi hai ý. Chọn ô màu để mở bài.','Tap a link phrase to highlight both ideas. Select a coloured box to open a lesson.')));
      paths.forEach(function(p){
        p.label.classList.remove('syn-revealed');
        p.label.setAttribute('aria-pressed','false');
        p.path.classList.remove('syn-lit');
        p.from.classList.remove('syn-lit');
        p.to.classList.remove('syn-lit');
      });
    }},bi(B('Ẩn lời nối để tự kể lại','Hide links and retell')));
    var frame=h('section.syn-frame',{'data-summary-map':kind},[current ? null : bi(data.title,'h2'),recall,guide,grid,bi(data.note,'p','syn-foot'),uses(data),check(kind),experiment(kind),followUp(kind)]);
    return frame;
  };
})(window.KL);
