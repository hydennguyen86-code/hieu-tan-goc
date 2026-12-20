/* Yêu cầu cần đạt (Chương trình GDPT 2018, môn Toán, lớp 7) và bảng gắn mỗi kỹ năng Toán 7 với đúng một yêu cầu.
 * Nạp SAU js/skill-map.js, TRƯỚC js/today.js. Gắn vào KL.skillMap.yccd.toan7 và KL.skillMap.yccdOf.toan7
 * (giữ nguyên KL.skillMap.yccd.toan3 đã có).
 * NGUYÊN VĂN Chương trình giáo dục phổ thông môn Toán 2018 (ban hành kèm Thông tư 32/2018/TT-BGDĐT), bảng
 * "Nội dung | Yêu cầu cần đạt" của lớp 7; đối chiếu ngày 06/12/2026 với bản đăng trên
 * hoatieu.vn/phap-luat/chuong-trinh-giao-duc-pho-thong-tong-the-mon-toan-161480. Một mã cho mỗi ô "nội dung" (cột hẹp nhất
 * của bảng); mã do app đặt theo mạch, xếp theo thứ tự của văn bản: SO số hữu tỉ, số thực; TL tỉ lệ thức và đại lượng tỉ lệ
 * (hai ô cuối của mục Số); DS biểu thức đại số, đa thức một biến; HK hình khối trong thực tiễn; HH hình học phẳng;
 * TK thống kê; XS xác suất. Trong T7-HH-4, "180°" bản gốc viết 180 với chữ o đặt chỉ số trên; viết lại bằng dấu độ.
 * Vài câu bị ngắt dòng giữa chừng trong bản đăng (T7-SO-1, T7-TL-1) được nối lại thành một câu.
 * T7-XS-2 là ô "Thực hành trong phòng máy tính" đứng sau ô xác suất trong bảng (lời nói về biểu đồ thống kê).
 * tools/skill-coverage.js báo mã nào chưa có kỹ năng. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.skillMap) return;

  var SD = 'Số và đại số', HD = 'Hình học và đo lường', TX = 'Một số yếu tố thống kê và xác suất';
  function Y(id, strand, content, vi) { return { id: id, strand: strand, content: content, vi: vi, checked: true }; }
  var yccd7 = [
    Y('T7-SO-1', SD, 'Số hữu tỉ và tập hợp các số hữu tỉ. Thứ tự trong tập hợp các số hữu tỉ', [
      'Nhận biết được số hữu tỉ và lấy được ví dụ về số hữu tỉ.',
      'Nhận biết được tập hợp các số hữu tỉ.',
      'Biểu diễn được số hữu tỉ trên trục số.',
      'Nhận biết được số đối của một số hữu tỉ.',
      'Nhận biết được thứ tự trong tập hợp các số hữu tỉ. So sánh được hai số hữu tỉ.']),
    Y('T7-SO-2', SD, 'Các phép tính với số hữu tỉ', [
      'Thực hiện được các phép tính: cộng, trừ, nhân, chia trong tập hợp số hữu tỉ.',
      'Mô tả được phép tính luỹ thừa với số mũ tự nhiên của một số hữu tỉ và một số tính chất của phép tính đó (tích và thương của hai luỹ thừa cùng cơ số, luỹ thừa của luỹ thừa).',
      'Mô tả được thứ tự thực hiện các phép tính, quy tắc dấu ngoặc, quy tắc chuyển vế trong tập hợp số hữu tỉ.',
      'Vận dụng được các tính chất giao hoán, kết hợp, phân phối của phép nhân đối với phép cộng, quy tắc dấu ngoặc với số hữu tỉ trong tính toán (tính viết và tính nhẩm, tính nhanh một cách hợp lí).',
      'Giải quyết được một số vấn đề thực tiễn gắn với các phép tính về số hữu tỉ (ví dụ: các bài toán liên quan đến chuyển động trong Vật lí, trong đo đạc,...).']),
    Y('T7-SO-3', SD, 'Căn bậc hai số học', [
      'Nhận biết được khái niệm căn bậc hai số học của một số không âm.',
      'Tính được giá trị (đúng hoặc gần đúng) căn bậc hai số học của một số nguyên dương bằng máy tính cầm tay.']),
    Y('T7-SO-4', SD, 'Số vô tỉ. Số thực', [
      'Nhận biết được số thập phân hữu hạn và số thập phân vô hạn tuần hoàn.',
      'Nhận biết được số vô tỉ, số thực, tập hợp các số thực.',
      'Nhận biết được trục số thực và biểu diễn được số thực trên trục số trong trường hợp thuận lợi.',
      'Nhận biết được số đối của một số thực.',
      'Nhận biết được thứ tự trong tập hợp các số thực.',
      'Nhận biết được giá trị tuyệt đối của một số thực.',
      'Thực hiện được ước lượng và làm tròn số căn cứ vào độ chính xác cho trước.']),
    Y('T7-TL-1', SD, 'Tỉ lệ thức và dãy tỉ số bằng nhau', [
      'Nhận biết được tỉ lệ thức và các tính chất của tỉ lệ thức.',
      'Vận dụng được tính chất của tỉ lệ thức trong giải toán.',
      'Nhận biết được dãy tỉ số bằng nhau.',
      'Vận dụng được tính chất của dãy tỉ số bằng nhau trong giải toán (ví dụ: chia một số thành các phần tỉ lệ với các số cho trước,...).']),
    Y('T7-TL-2', SD, 'Giải toán về đại lượng tỉ lệ', [
      'Giải được một số bài toán đơn giản về đại lượng tỉ lệ thuận (ví dụ: bài toán về tổng sản phẩm thu được và năng suất lao động,...).',
      'Giải được một số bài toán đơn giản về đại lượng tỉ lệ nghịch (ví dụ: bài toán về thời gian hoàn thành kế hoạch và năng suất lao động,...).']),
    Y('T7-DS-1', SD, 'Biểu thức đại số', [
      'Nhận biết được biểu thức số.',
      'Nhận biết được biểu thức đại số.',
      'Tính được giá trị của một biểu thức đại số.']),
    Y('T7-DS-2', SD, 'Đa thức một biến', [
      'Nhận biết được định nghĩa đa thức một biến.',
      'Nhận biết được cách biểu diễn đa thức một biến; xác định được bậc của đa thức một biến.',
      'Tính được giá trị của đa thức khi biết giá trị của biến.',
      'Nhận biết được khái niệm nghiệm của đa thức một biến.',
      'Thực hiện được các phép tính: phép cộng, phép trừ, phép nhân, phép chia trong tập hợp các đa thức một biến; vận dụng được những tính chất của các phép tính đó trong tính toán.']),
    Y('T7-HK-1', HD, 'Hình hộp chữ nhật và hình lập phương', [
      'Mô tả được một số yếu tố cơ bản (đỉnh, cạnh, góc, đường chéo) của hình hộp chữ nhật và hình lập phương.',
      'Giải quyết được một số vấn đề thực tiễn gắn với việc tính thể tích, diện tích xung quanh của hình hộp chữ nhật, hình lập phương (ví dụ: tính thể tích hoặc diện tích xung quanh của một số đồ vật quen thuộc có dạng hình hộp chữ nhật, hình lập phương,...).']),
    Y('T7-HK-2', HD, 'Lăng trụ đứng tam giác, lăng trụ đứng tứ giác', [
      'Mô tả được hình lăng trụ đứng tam giác, hình lăng trụ đứng tứ giác (ví dụ: hai mặt đáy là song song; các mặt bên đều là hình chữ nhật) và tạo lập được hình lăng trụ đứng tam giác, hình lăng trụ đứng tứ giác.',
      'Tính được diện tích xung quanh, thể tích của hình lăng trụ đứng tam giác, hình lăng trụ đứng tứ giác.',
      'Giải quyết được một số vấn đề thực tiễn gắn với việc tính thể tích, diện tích xung quanh của một lăng trụ đứng tam giác, hình lăng trụ đứng tứ giác (ví dụ: tính thể tích hoặc diện tích xung quanh của một số đồ vật quen thuộc có dạng lăng trụ đứng tam giác, lăng trụ đứng tứ giác,...).']),
    Y('T7-HH-1', HD, 'Góc ở vị trí đặc biệt. Tia phân giác của một góc', [
      'Nhận biết được các góc ở vị trí đặc biệt (hai góc kề bù, hai góc đối đỉnh).',
      'Nhận biết được tia phân giác của một góc.',
      'Nhận biết được cách vẽ tia phân giác của một góc bằng dụng cụ học tập.']),
    Y('T7-HH-2', HD, 'Hai đường thẳng song song. Tiên đề Euclid về đường thẳng song song', [
      'Mô tả được một số tính chất của hai đường thẳng song song.',
      'Mô tả được dấu hiệu song song của hai đường thẳng thông qua cặp góc đồng vị, cặp góc so le trong.',
      'Nhận biết được tiên đề Euclid về đường thẳng song song.']),
    Y('T7-HH-3', HD, 'Khái niệm định lí, chứng minh một định lí', [
      'Nhận biết được thế nào là một định lí, chứng minh một định lí.']),
    Y('T7-HH-4', HD, 'Tam giác. Tam giác bằng nhau. Tam giác cân. Quan hệ giữa đường vuông góc và đường xiên. Các đường đồng quy của tam giác', [
      'Giải thích được định lí về tổng các góc trong một tam giác bằng 180°.',
      'Nhận biết được liên hệ về độ dài của ba cạnh trong một tam giác.',
      'Nhận biết được khái niệm hai tam giác bằng nhau.',
      'Giải thích được các trường hợp bằng nhau của hai tam giác, của hai tam giác vuông.',
      'Mô tả được tam giác cân và giải thích được tính chất của tam giác cân (ví dụ: hai cạnh bên bằng nhau; hai góc đáy bằng nhau).',
      'Nhận biết được khái niệm: đường vuông góc và đường xiên; khoảng cách từ một điểm đến một đường thẳng. Giải thích được quan hệ giữa đường vuông góc và đường xiên dựa trên mối quan hệ giữa cạnh và góc đối trong tam giác (đối diện với góc lớn hơn là cạnh lớn hơn và ngược lại).',
      'Nhận biết được đường trung trực của một đoạn thẳng và tính chất cơ bản của đường trung trực.',
      'Nhận biết được: các đường đặc biệt trong tam giác (đường trung tuyến, đường cao, đường phân giác, đường trung trực); sự đồng quy của các đường đặc biệt đó.']),
    Y('T7-HH-5', HD, 'Giải bài toán có nội dung hình học và vận dụng giải quyết vấn đề thực tiễn liên quan đến hình học', [
      'Diễn đạt được lập luận và chứng minh hình học trong những trường hợp đơn giản (ví dụ: lập luận và chứng minh được các đoạn thẳng bằng nhau, các góc bằng nhau từ các điều kiện ban đầu liên quan đến tam giác,...).',
      'Giải quyết được một số vấn đề thực tiễn liên quan đến ứng dụng của hình học như: đo, vẽ, tạo dựng các hình đã học.']),
    Y('T7-HH-6', HD, 'Thực hành trong phòng máy tính với phần mềm toán học (nếu nhà trường có điều kiện thực hiện)', [
      'Sử dụng phần mềm để hỗ trợ việc học các kiến thức hình học.',
      'Thực hành sử dụng phần mềm để vẽ hình và thiết kế đồ hoạ liên quan đến các khái niệm: tia phân giác của một góc, đường trung trực của một đoạn thẳng, các đường đặc biệt trong tam giác.']),
    Y('T7-TK-1', TX, 'Thu thập, phân loại, biểu diễn dữ liệu theo các tiêu chí cho trước', [
      'Thực hiện và lí giải được việc thu thập, phân loại dữ liệu theo các tiêu chí cho trước từ những nguồn: văn bản, bảng biểu, kiến thức trong các môn học khác và trong thực tiễn.',
      'Giải thích được tính hợp lí của dữ liệu theo các tiêu chí toán học đơn giản (ví dụ: tính hợp lí, tính đại diện của một kết luận trong phỏng vấn; tính hợp lí của các quảng cáo;...).']),
    Y('T7-TK-2', TX, 'Mô tả và biểu diễn dữ liệu trên các bảng, biểu đồ', [
      'Đọc và mô tả thành thạo các dữ liệu ở dạng biểu đồ thống kê: biểu đồ hình quạt tròn (pie chart); biểu đồ đoạn thẳng (line graph).',
      'Lựa chọn và biểu diễn được dữ liệu vào bảng, biểu đồ thích hợp ở dạng: biểu đồ hình quạt tròn (cho sẵn) (pie chart); biểu đồ đoạn thẳng (line graph).',
      'Nhận biết được những dạng biểu diễn khác nhau cho một tập dữ liệu.']),
    Y('T7-TK-3', TX, 'Hình thành và giải quyết vấn đề đơn giản xuất hiện từ các số liệu và biểu đồ thống kê đã có', [
      'Nhận ra được vấn đề hoặc quy luật đơn giản dựa trên phân tích các số liệu thu được ở dạng: biểu đồ hình quạt tròn (cho sẵn) (pie chart); biểu đồ đoạn thẳng (line graph).',
      'Giải quyết được những vấn đề đơn giản liên quan đến các số liệu thu được ở dạng: biểu đồ hình quạt tròn (cho sẵn) (pie chart); biểu đồ đoạn thẳng (line graph).',
      'Nhận biết được mối liên hệ giữa thống kê với những kiến thức trong các môn học khác trong Chương trình lớp 7 (ví dụ: Lịch sử và Địa lí lớp 7, Khoa học tự nhiên lớp 7,...) và trong thực tiễn (ví dụ: môi trường, y học, tài chính,...).']),
    Y('T7-XS-1', TX, 'Làm quen với biến cố ngẫu nhiên. Làm quen với xác suất của biến cố ngẫu nhiên trong một số ví dụ đơn giản', [
      'Làm quen với các khái niệm mở đầu về biến cố ngẫu nhiên và xác suất của biến cố ngẫu nhiên trong các ví dụ đơn giản.',
      'Nhận biết được xác suất của một biến cố ngẫu nhiên trong một số ví dụ đơn giản (ví dụ: lấy bóng trong túi, tung xúc xắc,...).']),
    Y('T7-XS-2', TX, 'Thực hành trong phòng máy tính với phần mềm toán học (nếu nhà trường có điều kiện thực hiện)', [
      'Sử dụng được phần mềm để tổ chức dữ liệu vào biểu đồ hình quạt tròn (pie chart); biểu đồ đoạn thẳng (line graph).'])
  ];

  /* Mỗi kỹ năng Toán 7 (SKILLS trong js/today.js) gắn đúng một mã, theo ô "nội dung" chứa nó. Hiện mọi kỹ năng đều thuộc
   * một ô của lớp 7; chưa có kỹ năng nào là phần mở rộng. Chưa có bài: T7-HK-1 (hộp chữ nhật, lập phương riêng),
   * hai ô thực hành phòng máy (T7-HH-6, T7-XS-2). T7-TK-3 có bài m7-data-problems, T7-HH-5 có bài m7-geo-real. */
  var yccdOf7 = {
    'r-order': 'T7-SO-1', 'r-sign': 'T7-SO-2', 'r-frac': 'T7-SO-2',
    'pow-sign': 'T7-SO-2', 'pow-rules': 'T7-SO-2', 'pow-value': 'T7-SO-2',
    'ot-order': 'T7-SO-2', 'ot-move': 'T7-SO-2',
    'real-sqrt': 'T7-SO-3', 'real-sets': 'T7-SO-4', 'real-line': 'T7-SO-4', 'real-round': 'T7-SO-4',
    'prop-cross': 'T7-TL-1', 'prop-share': 'T7-TL-1', 'pq-kind': 'T7-TL-2', 'pq-direct': 'T7-TL-2', 'pq-inverse': 'T7-TL-2', 'm7-pk-direct': 'T7-TL-2', 'm7-pk-cover': 'T7-TL-2',
    'aexpr-words': 'T7-DS-1',   // PR #51 (lập biểu thức đại số), chưa có ở nhánh này
    'poly-collect': 'T7-DS-2', 'poly-root': 'T7-DS-2', 'poly-value': 'T7-DS-2',
    'pop-addsub': 'T7-DS-2', 'pop-mul': 'T7-DS-2', 'pop-check': 'T7-DS-2',
    'pdiv-mono': 'T7-DS-2', 'pdiv-long': 'T7-DS-2',   // PR #51 (chia đa thức một biến), chưa có ở nhánh này
    'box-cube': 'T7-HK-1', 'prism-faces': 'T7-HK-2', 'prism-volume': 'T7-HK-2',   // bài m7-prisms: lăng trụ đứng (hình hộp là lăng trụ đứng tứ giác)
    'prism-lateral': 'T7-HK-2',   // Sxq hình hộp, lập phương và lăng trụ đứng (PR #46): gắn ô lăng trụ đứng, ô chứa công thức chung
    'ang-pair': 'T7-HH-1', 'ang-bisect': 'T7-HH-1',
    'par-test': 'T7-HH-2', 'par-pairs': 'T7-HH-2',
    'ang-proof': 'T7-HH-3', 'thm-gtkl': 'T7-HH-3', 'thm-proof': 'T7-HH-3',
    'cong-sum': 'T7-HH-4', 'rt-angle': 'T7-HH-4', 'tri-ineq': 'T7-HH-4', 'tri-angle': 'T7-HH-4',
    'cong-case': 'T7-HH-4', 'rt-case': 'T7-HH-4', 'iso-angle': 'T7-HH-4', 'iso-axis': 'T7-HH-4', 'tri-perp': 'T7-HH-4',
    'tm-centroid': 'T7-HH-4', 'tm-bisector': 'T7-HH-4', 'tm-tell': 'T7-HH-4', 'alt-foot': 'T7-HH-4', 'alt-circum': 'T7-HH-4',
    'data-kind': 'T7-TK-1', 'data-pie': 'T7-TK-2', 'data-line': 'T7-TK-2',
    'dp-check': 'T7-TK-3', 'dp-decide': 'T7-TK-3',   // bài m7-data-problems
    'prob-kind': 'T7-XS-1', 'prob-value': 'T7-XS-1',
    'gr-measure': 'T7-HH-5', 'gr-shortest': 'T7-HH-5'   // m7-geo-real
  };

  KL.skillMap.yccd = KL.skillMap.yccd || {};
  KL.skillMap.yccd.toan7 = yccd7;
  KL.skillMap.yccdOf = KL.skillMap.yccdOf || {};
  KL.skillMap.yccdOf.toan7 = yccdOf7;
})(typeof window !== 'undefined' ? window : globalThis);
