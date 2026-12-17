(function (root) {
  'use strict';
  var KL = root.KL;
  var q = function (vi, en) { return { vi: vi, en: en }; };
  var search = function (term) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(term); };

  var PAPER = '#f8fafc';
  var INK = '#1e293b';
  var MUTED = '#64748b';
  var BLUE = '#2563eb';
  var GREEN = '#16a34a';
  var ORANGE = '#ea580c';
  var RED = '#dc2626';
  var PURPLE = '#7c3aed';
  var GRID = '#e2e8f0';

  var FIG_HOOK = '<svg viewBox="0 0 360 205" width="100%">' +
    '<rect width="360" height="205" rx="10" fill="' + PAPER + '"/>' +
    '<rect x="24" y="54" width="144" height="86" rx="8" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2"/>' +
    '<rect x="192" y="54" width="144" height="86" rx="8" fill="#f0fdf4" stroke="' + GREEN + '" stroke-width="2"/>' +
    '<circle cx="180" cy="97" r="22" fill="#fef2f2" stroke="' + RED + '" stroke-width="2.2"/>' +
    '<text x="180" y="103" text-anchor="middle" font-size="16" font-weight="700" fill="' + RED + '">160</text>' +
    '<text x="96" y="102" text-anchor="middle" font-size="16" font-weight="700" fill="' + BLUE + '">[150; 160)</text>' +
    '<text x="264" y="102" text-anchor="middle" font-size="16" font-weight="700" fill="' + GREEN + '">[160; 170)</text>' +
    '<g class="bi-svg">' +
    '<text class="vi" x="180" y="30" text-anchor="middle" font-size="16" font-weight="700" fill="' + INK + '">Chiều cao 160 cm xếp vào nhóm nào?</text>' +
    '<text class="en en-swap" x="180" y="30" text-anchor="middle" font-size="16" font-weight="700" fill="' + INK + '">Which interval holds height 160 cm?</text>' +
    '<text class="vi" x="180" y="176" text-anchor="middle" font-size="15" font-weight="700" fill="' + ORANGE + '">Nửa khoảng [a; b): lấy a, không lấy b</text>' +
    '<text class="en en-swap" x="180" y="176" text-anchor="middle" font-size="15" font-weight="700" fill="' + ORANGE + '">Half-open [a; b): includes a, excludes b</text>' +
    '</g></svg>';

  var FIG_CHAIN_1 = '<svg viewBox="0 0 360 190" width="100%">' +
    '<rect width="360" height="190" rx="10" fill="' + PAPER + '"/>' +
    '<rect x="20" y="22" width="152" height="142" rx="8" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="1.8"/>' +
    '<rect x="188" y="22" width="152" height="142" rx="8" fill="#f0fdf4" stroke="' + GREEN + '" stroke-width="1.8"/>' +
    '<g class="bi-svg">' +
    '<text class="vi" x="96" y="54" text-anchor="middle" font-size="16" font-weight="700" fill="' + BLUE + '">Tần số (mᵢ)</text>' +
    '<text class="en en-swap" x="96" y="54" text-anchor="middle" font-size="16" font-weight="700" fill="' + BLUE + '">Frequency (mᵢ)</text>' +
    '<text class="vi" x="96" y="92" text-anchor="middle" font-size="15" fill="' + INK + '">Số lần xuất hiện</text>' +
    '<text class="en en-swap" x="96" y="92" text-anchor="middle" font-size="15" fill="' + INK + '">Number of times</text>' +
    '<text class="vi" x="264" y="54" text-anchor="middle" font-size="15" font-weight="700" fill="' + GREEN + '">Tần số tương đối</text>' +
    '<text class="en en-swap" x="264" y="54" text-anchor="middle" font-size="15" font-weight="700" fill="' + GREEN + '">Relative freq (fᵢ)</text>' +
    '</g>' +
    '<g class="bi-svg">' +
    '<text class="vi" x="96" y="136" text-anchor="middle" font-size="16" font-weight="700" fill="' + BLUE + '">Tổng = N</text>' +
    '<text class="en en-swap" x="96" y="136" text-anchor="middle" font-size="16" font-weight="700" fill="' + BLUE + '">Total = N</text>' +
    '<text class="vi" x="264" y="136" text-anchor="middle" font-size="16" font-weight="700" fill="' + GREEN + '">Tổng = 100%</text>' +
    '<text class="en en-swap" x="264" y="136" text-anchor="middle" font-size="16" font-weight="700" fill="' + GREEN + '">Total = 100%</text>' +
    '</g>' +
    '<text x="264" y="96" text-anchor="middle" font-size="16" font-weight="700" fill="' + GREEN + '">fᵢ = (mᵢ / N) · 100%</text>' +
    '</svg>';

  var FIG_CHAIN_2 = '<svg viewBox="0 0 360 190" width="100%">' +
    '<rect width="360" height="190" rx="10" fill="' + PAPER + '"/>' +
    '<line x1="36" y1="106" x2="324" y2="106" stroke="' + INK + '" stroke-width="2.5"/>' +
    '<circle cx="80" cy="106" r="7" fill="' + BLUE + '"/>' +
    '<circle cx="180" cy="106" r="7" fill="#fff" stroke="' + BLUE + '" stroke-width="2.5"/>' +
    '<circle cx="180" cy="106" r="4" fill="' + GREEN + '"/>' +
    '<circle cx="280" cy="106" r="7" fill="#fff" stroke="' + GREEN + '" stroke-width="2.5"/>' +
    '<text x="80" y="136" text-anchor="middle" font-size="15" font-weight="700" fill="' + INK + '">10</text>' +
    '<text x="180" y="136" text-anchor="middle" font-size="15" font-weight="700" fill="' + RED + '">15</text>' +
    '<text x="280" y="136" text-anchor="middle" font-size="15" font-weight="700" fill="' + INK + '">20</text>' +
    '<text x="130" y="84" text-anchor="middle" font-size="16" font-weight="700" fill="' + BLUE + '">[10; 15)</text>' +
    '<text x="230" y="84" text-anchor="middle" font-size="16" font-weight="700" fill="' + GREEN + '">[15; 20)</text>' +
    '<g class="bi-svg">' +
    '<text class="vi" x="180" y="34" text-anchor="middle" font-size="16" font-weight="700" fill="' + INK + '">Quy ước ghép nhóm [aᵢ; aᵢ₊₁)</text>' +
    '<text class="en en-swap" x="180" y="34" text-anchor="middle" font-size="16" font-weight="700" fill="' + INK + '">Half-open grouping [aᵢ; aᵢ₊₁)</text>' +
    '<text class="vi" x="180" y="170" text-anchor="middle" font-size="15" font-weight="700" fill="' + RED + '">15 thuộc [15; 20), không thuộc [10; 15)</text>' +
    '<text class="en en-swap" x="180" y="170" text-anchor="middle" font-size="15" font-weight="700" fill="' + RED + '">15 belongs to [15; 20), not [10; 15)</text>' +
    '</g></svg>';

  var FIG_CHAIN_3 = '<svg viewBox="0 0 360 210" width="100%">' +
    '<rect width="360" height="210" rx="10" fill="' + PAPER + '"/>' +
    '<line x1="46" y1="168" x2="334" y2="168" stroke="' + INK + '" stroke-width="1.6"/>' +
    '<line x1="46" y1="168" x2="46" y2="38" stroke="' + INK + '" stroke-width="1.6"/>' +
    '<rect x="64" y="118" width="60" height="50" fill="#bfdbfe" stroke="' + BLUE + '" stroke-width="1.5"/>' +
    '<rect x="124" y="78" width="60" height="90" fill="#bfdbfe" stroke="' + BLUE + '" stroke-width="1.5"/>' +
    '<rect x="184" y="78" width="60" height="90" fill="#bfdbfe" stroke="' + BLUE + '" stroke-width="1.5"/>' +
    '<rect x="244" y="118" width="60" height="50" fill="#bfdbfe" stroke="' + BLUE + '" stroke-width="1.5"/>' +
    '<polyline fill="none" stroke="' + ORANGE + '" stroke-width="3" points="94,118 154,78 214,78 274,118"/>' +
    '<circle cx="94" cy="118" r="4.5" fill="' + ORANGE + '"/>' +
    '<circle cx="154" cy="78" r="4.5" fill="' + ORANGE + '"/>' +
    '<circle cx="214" cy="78" r="4.5" fill="' + ORANGE + '"/>' +
    '<circle cx="274" cy="118" r="4.5" fill="' + ORANGE + '"/>' +
    '<text x="94" y="190" text-anchor="middle" font-size="15" fill="' + INK + '">12,5</text>' +
    '<text x="154" y="190" text-anchor="middle" font-size="15" fill="' + INK + '">17,5</text>' +
    '<text x="214" y="190" text-anchor="middle" font-size="15" fill="' + INK + '">22,5</text>' +
    '<text x="274" y="190" text-anchor="middle" font-size="15" fill="' + INK + '">27,5</text>' +
    '<g class="bi-svg">' +
    '<text class="vi" x="188" y="24" text-anchor="middle" font-size="15" font-weight="700" fill="' + INK + '">Cột ghép nhóm &amp; đoạn thẳng qua giá trị đại diện</text>' +
    '<text class="en en-swap" x="188" y="24" text-anchor="middle" font-size="15" font-weight="700" fill="' + INK + '">Histogram &amp; polygon via interval midpoints</text>' +
    '</g></svg>';

  var FIG_CONNECT = '<svg viewBox="0 0 360 190" width="100%">' +
    '<rect width="360" height="190" rx="10" fill="' + PAPER + '"/>' +
    '<rect x="16" y="24" width="152" height="140" rx="8" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="1.8"/>' +
    '<rect x="192" y="24" width="152" height="140" rx="8" fill="#f5f3ff" stroke="' + PURPLE + '" stroke-width="1.8"/>' +
    '<g class="bi-svg">' +
    '<text class="vi" x="92" y="54" text-anchor="middle" font-size="15" font-weight="700" fill="' + BLUE + '">Lớp 8: Rời rạc</text>' +
    '<text class="en en-swap" x="92" y="54" text-anchor="middle" font-size="15" font-weight="700" fill="' + BLUE + '">Gr 8: Discrete</text>' +
    '<text class="vi" x="268" y="54" text-anchor="middle" font-size="15" font-weight="700" fill="' + PURPLE + '">Lớp 9: Ghép nhóm</text>' +
    '<text class="en en-swap" x="268" y="54" text-anchor="middle" font-size="15" font-weight="700" fill="' + PURPLE + '">Gr 9: Grouped</text>' +
    '<text class="vi" x="92" y="96" text-anchor="middle" font-size="15" fill="' + INK + '">Ít giá trị khác nhau</text>' +
    '<text class="en en-swap" x="92" y="96" text-anchor="middle" font-size="15" fill="' + INK + '">Few distinct values</text>' +
    '<text class="vi" x="268" y="96" text-anchor="middle" font-size="15" fill="' + INK + '">Nhiều số đo liên tục</text>' +
    '<text class="en en-swap" x="268" y="96" text-anchor="middle" font-size="15" fill="' + INK + '">Many continuous data</text>' +
    '<text class="vi" x="92" y="136" text-anchor="middle" font-size="15" font-weight="700" fill="' + BLUE + '">Cột rời nhau</text>' +
    '<text class="en en-swap" x="92" y="136" text-anchor="middle" font-size="15" font-weight="700" fill="' + BLUE + '">Separated bars</text>' +
    '<text class="vi" x="268" y="136" text-anchor="middle" font-size="15" font-weight="700" fill="' + PURPLE + '">Cột liền kề [a; b)</text>' +
    '<text class="en en-swap" x="268" y="136" text-anchor="middle" font-size="15" font-weight="700" fill="' + PURPLE + '">Adjacent bars [a; b)</text>' +
    '</g></svg>';

  var FIG_APPLY = '<svg viewBox="0 0 360 210" width="100%">' +
    '<rect width="360" height="210" rx="10" fill="' + PAPER + '"/>' +
    '<line x1="46" y1="166" x2="334" y2="166" stroke="' + INK + '" stroke-width="1.6"/>' +
    '<line x1="46" y1="166" x2="46" y2="40" stroke="' + INK + '" stroke-width="1.6"/>' +
    '<rect x="64" y="126" width="60" height="40" fill="' + BLUE + '" opacity="0.85"/>' +
    '<rect x="124" y="76" width="60" height="90" fill="' + GREEN + '" opacity="0.85"/>' +
    '<rect x="184" y="96" width="60" height="70" fill="' + ORANGE + '" opacity="0.85"/>' +
    '<rect x="244" y="146" width="60" height="20" fill="' + PURPLE + '" opacity="0.85"/>' +
    '<text x="94" y="120" text-anchor="middle" font-size="15" font-weight="700" fill="' + BLUE + '">20%</text>' +
    '<text x="154" y="70" text-anchor="middle" font-size="15" font-weight="700" fill="' + GREEN + '">45%</text>' +
    '<text x="214" y="90" text-anchor="middle" font-size="15" font-weight="700" fill="' + ORANGE + '">25%</text>' +
    '<text x="274" y="140" text-anchor="middle" font-size="15" font-weight="700" fill="' + PURPLE + '">10%</text>' +
    '<text x="94" y="188" text-anchor="middle" font-size="15" fill="' + INK + '">[4;6)</text>' +
    '<text x="154" y="188" text-anchor="middle" font-size="15" fill="' + INK + '">[6;8)</text>' +
    '<text x="214" y="188" text-anchor="middle" font-size="15" fill="' + INK + '">[8;10)</text>' +
    '<text x="274" y="188" text-anchor="middle" font-size="15" fill="' + INK + '">[10;12)</text>' +
    '<g class="bi-svg">' +
    '<text class="vi" x="188" y="24" text-anchor="middle" font-size="15" font-weight="700" fill="' + INK + '">Thời gian tự học/tuần của 40 học sinh (giờ)</text>' +
    '<text class="en en-swap" x="188" y="24" text-anchor="middle" font-size="15" font-weight="700" fill="' + INK + '">Weekly self-study hours of 40 students</text>' +
    '</g></svg>';

  KL.registerLesson({
    id: 'm9-frequency',
    version: 1,
    minutes: 30,
    summary: q(
      'Làm sao tóm tắt hàng chục số liệu đo thực tế bằng bảng tần số tương đối và biểu đồ ghép nhóm?',
      'How do you summarize dozens of measurements using relative frequency tables and grouped charts?'
    ),
    terms: [
      { vi: 'Tần số (mᵢ)', en: 'Frequency (mᵢ)', note: q('Số lần một giá trị hoặc nhóm giá trị xuất hiện trong mẫu số liệu cỡ N.', 'Number of times a value or interval appears in a dataset of size N.') },
      { vi: 'Tần số tương đối (fᵢ)', en: 'Relative frequency (fᵢ)', note: q('Tỉ số phần trăm fᵢ = (mᵢ / N) · 100%; tổng tất cả fᵢ luôn bằng 100%.', 'Percentage fᵢ = (mᵢ / N) · 100%; all fᵢ always sum to 100%.') },
      { vi: 'Nhóm nửa khoảng [a; b)', en: 'Half-open interval [a; b)', note: q('Gồm các số x thỏa mãn a ≤ x < b: lấy đầu mút trái a, không lấy đầu mút phải b.', 'Contains values a ≤ x < b: includes left endpoint a, excludes right endpoint b.') },
      { vi: 'Giá trị đại diện', en: 'Interval midpoint', note: q('Trung bình cộng hai đầu mút xᵢ = (a + b) / 2, dùng để vẽ biểu đồ đoạn thẳng.', 'Average of endpoints xᵢ = (a + b) / 2, used to plot frequency polygons.') }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Bảng và biểu đồ tần số', en: 'Frequency tables and charts' }, url: 'https://www.youtube.com/watch?v=_lfh_SoX8H4' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Tần số ghép nhóm', en: 'Grouped frequency' }, url: 'https://www.youtube.com/watch?v=XMXzfC3Lht0' },
      { kind: 'video', lang: 'vi', source: 'Thầy Lê Ngọc Diên - Toán THCS', verified: '2026-12-17', title: { vi: 'Tần số tương đối', en: 'Relative frequency' }, url: 'https://www.youtube.com/watch?v=GlY7wbWC384' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Frequency and relative frequency tables (Khan Academy)', 'Frequency and relative frequency tables (Khan Academy)'), url: search('Khan Academy relative frequency table histogram') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Histograms and frequency polygons explained', 'Histograms and frequency polygons explained'), url: search('grouped frequency histogram polygon midpoint') }
    ],
    steps: {
      hook: {
        scenario: q('Khi thống kê chiều cao 40 học sinh lớp 9, thầy giáo chia các nhóm [150; 160) và [160; 170) (đơn vị cm).', 'When recording heights of 40 ninth-graders, the teacher creates intervals [150; 160) and [160; 170) cm.'),
        figure: { svg: FIG_HOOK, alt: q('Số đo 160 cm nằm ở ranh giới giữa hai nhóm [150; 160) và [160; 170)', 'Height 160 cm at the boundary between [150; 160) and [160; 170)') },
        text: q('Bạn Nam cao đúng 160 cm — nằm ngay tại ranh giới giữa hai nhóm.', 'Nam is exactly 160 cm tall — right on the boundary between the two groups.'),
        prompt: q('Theo quy ước nửa khoảng [a; b), chiều cao 160 cm của Nam được xếp vào nhóm nào?', 'Under the half-open [a; b) convention, which interval includes Nam’s 160 cm height?'),
        options: [
          { text: q('Chỉ xếp vào nhóm [160; 170).', 'Only into [160; 170).') },
          { text: q('Xếp vào cả hai nhóm [150; 160) và [160; 170) để không bỏ sót.', 'Into both [150; 160) and [160; 170) so nothing is missed.') },
          { text: q('Chỉ xếp vào nhóm [150; 160) vì 160 đứng ở cuối nhóm đầu.', 'Only into [150; 160) since 160 ends the first group.') }
        ],
        answer: 0,
        reveal: q('Chính xác! Dấu ngoặc vuông "[" lấy đầu mút trái 160, còn ngoặc tròn ")" không lấy 160 ở nhóm trước — nhờ đó không bao giờ bị đếm trùng!', 'Spot on! Square bracket "[" includes 160 while parenthesis ")" excludes it from the previous bin — preventing double counting!')
      },
      explore: {
        intro: q('Thay đổi độ rộng nhóm (4, 5 hoặc 10 phút) cho cùng bộ 20 số liệu thời gian làm bài để xem bảng và biểu đồ thay đổi ra sao.', 'Switch bin widths (4, 5, or 10 minutes) for the same 20 study-time values to see how the table and chart update.'),
        widget: 'm9-frequency/group-data',
        tasks: [
          { id: 'try-width-4', auto: true, text: q('Chọn độ rộng nhóm 4 phút để xem số nhóm tăng thành 5 và kiểm tra tổng vẫn là 100%.', 'Select width 4 min to see 5 bins and verify the total stays 100%.') },
          { id: 'try-width-10', auto: true, text: q('Chọn độ rộng nhóm 10 phút để thấy hai nhóm lớn [10; 20) và [20; 30).', 'Select width 10 min to compare the two wide bins [10; 20) and [20; 30).') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Từ số liệu thô đến biểu đồ tần số tương đối ghép nhóm', 'From raw data to grouped relative frequency charts'),
            items: [
              { svg: FIG_CHAIN_1, alt: q('So sánh tần số mᵢ và tần số tương đối fᵢ = mᵢ/N × 100%', 'Comparing frequency mᵢ and relative frequency fᵢ'), text: q('Tần số mᵢ là số lần xuất hiện; tần số tương đối fᵢ = (mᵢ / N) · 100% có tổng bằng 100%.', 'Frequency mᵢ counts occurrences; relative frequency fᵢ = (mᵢ/N)·100% sums to 100%.') },
              { svg: FIG_CHAIN_2, alt: q('Quy ước nửa khoảng [10; 15) và [15; 20) không đếm trùng biên', 'Half-open intervals [10; 15) and [15; 20) prevent double counting'), text: q('Khi số liệu trải rộng, ghép thành các nửa khoảng [aᵢ; aᵢ₊₁) gồm aᵢ ≤ x < aᵢ₊₁.', 'For spread-out data, group into half-open intervals [aᵢ; aᵢ₊₁) with aᵢ ≤ x < aᵢ₊₁.') },
              { svg: FIG_CHAIN_3, alt: q('Biểu đồ cột ghép nhóm và biểu đồ đoạn thẳng qua giá trị đại diện', 'Grouped histogram and line polygon through midpoints'), text: q('Biểu đồ cột vẽ các cột liền kề; biểu đồ đoạn thẳng nối giá trị đại diện xᵢ = (a + b)/2.', 'Histograms use adjacent bars; line polygons connect interval midpoints xᵢ = (a+b)/2.') }
            ]
          },
          {
            type: 'callout',
            kind: 'warning',
            text: q('Hai lỗi hay mất điểm nhất: (1) đếm trùng giá trị biên vào cả hai nhóm liền kề làm tổng tần số lớn hơn N; (2) cộng các tần số tương đối không ra 100%.', 'Two classic pitfalls: (1) double-counting boundary values into two adjacent bins so total > N; (2) relative frequencies not summing to 100%.')
          },
          {
            type: 'callout',
            kind: 'tip',
            text: q('Khi so sánh hai lớp có sĩ số khác nhau (ví dụ 35 bạn và 50 bạn), hãy dùng tần số tương đối (%) thay vì tần số đếm để so sánh công bằng.', 'When comparing two groups of different sizes (e.g., 35 vs 50 students), use relative frequency (%) for a fair comparison.')
          },
          {
            type: 'check',
            question: {
              id: 'm9fq-chk-1',
              type: 'mcq',
              kind: 'predict',
              prompt: q('Trong một khảo sát gồm N = 50 học sinh, có 15 học sinh chọn môn Bóng đá. Tần số tương đối của giá trị này là bao nhiêu?', 'In a survey of N = 50 students, 15 chose Soccer. What is its relative frequency?'),
              options: [
                { text: q('15% vì tần số đếm bằng 15 học sinh.', '15% because the count is 15 students.'), feedback: q('15 mới là tần số mᵢ; cần chia cho tổng N = 50 rồi nhân 100%.', '15 is only the count mᵢ; divide by N = 50 and multiply by 100%.') },
                { text: q('30%.', '30%.'), correct: true, feedback: q('Chuẩn xác! f = (15 / 50) · 100% = 30%.', 'Exact! f = (15 / 50) · 100% = 30%.') },
                { text: q('35% vì lấy 50 trừ 15.', '35% by subtracting 15 from 50.'), feedback: q('50 − 15 = 35 là số học sinh không chọn Bóng đá, không phải phần trăm.', '50 − 15 = 35 is the remaining count, not a percentage.') },
                { text: q('0,3% vì quên nhân thêm 100 khi đổi ra phần trăm.', '0.3% by forgetting to multiply by 100.'), feedback: q('15 / 50 = 0,3 = 30%, không phải 0,3%.', '15 / 50 = 0.3 = 30%, not 0.3%.') }
              ],
              explain: q('Tần số tương đối f = (15 / 50) · 100% = 30%.', 'Relative frequency f = (15 / 50) · 100% = 30%.')
            }
          },
          {
            type: 'check',
            question: {
              id: 'm9fq-chk-2',
              type: 'mcq',
              kind: 'predict',
              prompt: q('Để vẽ biểu đồ tần số tương đối ghép nhóm dạng đoạn thẳng, ta chọn giá trị đại diện nào cho nhóm [20; 30)?', 'To plot a grouped relative frequency polygon, which representative midpoint is used for [20; 30)?'),
              options: [
                { text: q('20 vì đầu mút trái luôn nằm trong nửa khoảng.', '20 since the left endpoint is included.'), feedback: q('Giá trị đại diện là trung bình cộng hai đầu mút, không phải đầu mút trái.', 'The midpoint is the average of both endpoints, not the left endpoint.') },
                { text: q('25.', '25.'), correct: true, feedback: q('Chính xác! Giá trị đại diện xᵢ = (20 + 30) / 2 = 25.', 'Correct! Midpoint xᵢ = (20 + 30) / 2 = 25.') },
                { text: q('30 vì lấy đầu mút phải làm mốc đại diện.', '30 using the right endpoint.'), feedback: q('30 thậm chí không thuộc nửa khoảng [20; 30).', '30 is not even inside [20; 30).') },
                { text: q('10 vì độ rộng của nhóm bằng 30 − 20 = 10.', '10 since the bin width is 30 − 20 = 10.'), feedback: q('10 là độ rộng nhóm (hiệu), còn giá trị đại diện là (20 + 30)/2 = 25.', '10 is the bin width; the midpoint is (20 + 30)/2 = 25.') }
              ],
              explain: q('Giá trị đại diện của nhóm [a; b) là trung điểm x = (a + b)/2 = (20 + 30)/2 = 25.', 'The representative value of [a; b) is its midpoint (20 + 30)/2 = 25.')
            }
          }
        ]
      },
      summary: {
        figure: { svg: FIG_CHAIN_3, alt: q('Biểu đồ cột và đoạn thẳng ghép nhóm', 'Grouped histogram and frequency polygon') },
        keyPoints: [
          { svg: FIG_CHAIN_1, alt: q('Tần số tương đối', 'Relative frequency'), text: q('Tần số tương đối fᵢ = (mᵢ/N)·100%, tổng luôn bằng 100%.', 'Relative frequency fᵢ = (mᵢ/N)·100% always sums to 100%.') },
          { svg: FIG_CHAIN_2, alt: q('Nửa khoảng [a; b)', 'Half-open [a; b)'), text: q('Nhóm [a; b) gồm a≤x<b, không đếm trùng giá trị biên.', 'Interval [a; b) means a≤x<b, never double-counting boundaries.') },
          { svg: FIG_CHAIN_3, alt: q('Giá trị đại diện', 'Interval midpoint'), text: q('Biểu đồ đoạn thẳng nối giá trị đại diện (a+b)/2.', 'Frequency polygons connect interval midpoints (a+b)/2.') }
        ],
        links: [
          { lesson: 'm8-data-charts', note: q('Nâng cấp từ bảng tần số và biểu đồ rời rạc lớp 8 sang dữ liệu ghép nhóm liên tục lớp 9.', 'Builds on Grade 8 discrete charts to handle continuous grouped intervals in Grade 9.') }
        ]
      },
      practice: {
        questions: [
          {
            id: 'm9fq-p1',
            type: 'mcq',
            kind: 'compute',
            prompt: q('Cho mẫu số liệu 8 điểm kiểm tra: 6; 7; 7,5; 8; 8; 8,5; 9; 10. Tần số của nhóm [7; 8) là bao nhiêu?', 'Given 8 scores: 6, 7, 7.5, 8, 8, 8.5, 9, 10. What is the frequency of interval [7; 8)?'),
            options: [
              { text: q('4 vì đếm gồm 7; 7,5; 8 và 8.', '4 counting 7, 7.5, 8, and 8.'), feedback: q('Nhóm [7; 8) không lấy đầu mút phải 8; hai điểm 8 thuộc nhóm [8; 9).', '[7; 8) excludes 8; both 8s belong to [8; 9).') },
              { text: q('2.', '2.'), correct: true, feedback: q('Chính xác! Chỉ có 7 và 7,5 thỏa mãn 7 ≤ x < 8 nên tần số bằng 2.', 'Correct! Only 7 and 7.5 satisfy 7 ≤ x < 8, giving frequency 2.') },
              { text: q('1 vì chỉ lấy duy nhất 7,5 nằm nghiêm ngặt giữa 7 và 8.', '1 counting only 7.5 strictly between 7 and 8.'), feedback: q('Dấu "[" lấy đầu mút trái 7, nên phải đếm cả 7 và 7,5.', 'Bracket "[" includes 7, so count both 7 and 7.5.') },
              { text: q('3 vì đếm cả 6; 7 và 7,5.', '3 counting 6, 7, and 7.5.'), feedback: q('6 nhỏ hơn 7 nên không thuộc nhóm [7; 8).', '6 is less than 7, so it is outside [7; 8).') }
            ],
            explain: q('Nhóm [7; 8) gồm các giá trị 7 ≤ x < 8: chỉ có 7 và 7,5, nên tần số là 2.', '[7; 8) includes 7 ≤ x < 8: only 7 and 7.5, so frequency is 2.')
          },
          {
            id: 'm9fq-p2',
            type: 'mcq',
            kind: 'find-error',
            prompt: q('Một bảng tần số tương đối gồm 4 nhóm ghi các tỉ lệ: 15%, 35%, 30%, 25%. Bảng này sai ở điểm nào?', 'A 4-bin relative frequency table lists: 15%, 35%, 30%, 25%. What is wrong with this table?'),
            options: [
              { text: q('Tổng các tần số tương đối bằng 105% ≠ 100%.', 'The relative frequencies sum to 105% ≠ 100%.'), correct: true, feedback: q('Phát hiện rất nhanh! 15% + 35% + 30% + 25% = 105% — có thể đã đếm trùng giá trị biên hoặc tính nhầm.', 'Quick catch! 15 + 35 + 30 + 25 = 105% — likely from double-counting a boundary or arithmetic error.') },
              { text: q('Tần số tương đối không được phép là bội số của 5%.', 'Relative frequencies cannot be multiples of 5%.'), feedback: q('Khi N = 20 hoặc 40, các phần trăm hoàn toàn có thể là bội của 5%.', 'For N = 20 or 40, multiples of 5% are completely normal.') },
              { text: q('Thiếu một nhóm có tần số tương đối bằng 0%.', 'Missing a group with 0% relative frequency.'), feedback: q('Không cần nhóm 0%; lỗi là tổng đang vượt quá 100%.', 'A 0% bin is unnecessary; the error is summing over 100%.') },
              { text: q('Các tỉ lệ phải sắp xếp theo thứ tự tăng dần từ trái sang phải.', 'Percentages must be sorted in ascending order.'), feedback: q('Các nhóm sắp xếp theo giá trị số liệu tăng dần, không phải theo tỉ lệ %.', 'Bins are ordered by data values, not by percentages.') }
            ],
            explain: q('Tổng tần số tương đối của mọi bảng thống kê đầy đủ phải bằng 100%, ở đây tổng là 105% nên chắc chắn sai.', 'A complete relative frequency table must sum to 100%; here it totals 105%.')
          },
          {
            id: 'm9fq-p3',
            type: 'mcq',
            kind: 'compute',
            prompt: q('Bảng tần số tương đối của N = 40 sản phẩm có 4 nhóm, trong đó ba nhóm đầu chiếm 20%, 35%, 30%. Nhóm thứ tư có bao nhiêu sản phẩm?', 'A relative frequency table of N = 40 items has 4 groups; the first three are 20%, 35%, and 30%. How many items are in the fourth group?'),
            options: [
              { text: q('15 sản phẩm vì 100% − 85% = 15%.', '15 items because 100% − 85% = 15%.'), feedback: q('15% là tần số tương đối, cần nhân với N = 40 để ra số sản phẩm.', '15% is the percentage; multiply by N = 40 to get the count.') },
              { text: q('6 sản phẩm.', '6 items.'), correct: true, feedback: q('Chính xác! Nhóm thứ tư chiếm 100% − (20% + 35% + 30%) = 15%, ứng với 40 · 15% = 6 sản phẩm.', 'Correct! Group 4 is 15%, which equals 40 · 0.15 = 6 items.') },
              { text: q('8 sản phẩm vì lấy 40 chia đều cho 5.', '8 items by dividing 40 by 5.'), feedback: q('8 sản phẩm tương ứng 20%, không phải 15%.', '8 items would be 20%, not 15%.') },
              { text: q('12 sản phẩm vì 30% của 40 là 12.', '12 items since 30% of 40 is 12.'), feedback: q('30% là tỉ lệ của nhóm thứ ba, còn nhóm thứ tư là 15%.', '30% is the third group; the fourth group is 15%.') }
            ],
            explain: q('Tần số tương đối nhóm 4 là 100% − 85% = 15%. Tần số tương ứng là 40 · 15% = 6 sản phẩm.', 'Fourth group share is 15%, so its frequency is 40 · 15% = 6 items.')
          },
          {
            id: 'm9fq-p4',
            type: 'mcq',
            kind: 'what-if',
            prompt: q('Nếu gộp hai nhóm liền kề [10; 15) (tần số tương đối 20%) và [15; 20) (tần số tương đối 30%) thành một nhóm lớn [10; 20), điều gì xảy ra với tần số tương đối của nhóm mới?', 'If adjacent bins [10; 15) (20%) and [15; 20) (30%) are merged into [10; 20), what happens to the new bin’s relative frequency?'),
            options: [
              { text: q('Bằng 25% vì lấy trung bình cộng của 20% và 30%.', 'Becomes 25% by averaging 20% and 30%.'), feedback: q('Gộp hai nhóm là cộng số phần tử của cả hai nhóm, không phải lấy trung bình.', 'Merging bins adds their counts and percentages rather than averaging.') },
              { text: q('Bằng 50% (tổng 20% + 30%).', 'Becomes 50% (sum 20% + 30%).'), correct: true, feedback: q('Rất chuẩn! Hai nửa khoảng [10; 15) và [15; 20) rời nhau nên tần số tương đối cộng trực tiếp: 20% + 30% = 50%.', 'Spot on! Disjoint intervals [10; 15) and [15; 20) add directly: 20% + 30% = 50%.') },
              { text: q('Giảm xuống dưới 50% vì phải trừ đi các giá trị tại biên 15.', 'Drops below 50% by subtracting boundary values at 15.'), feedback: q('Giá trị 15 chỉ nằm trong [15; 20), chưa từng nằm ở [10; 15) nên không bị trùng.', '15 was only in [15; 20), never in [10; 15), so there is no overlap.') },
              { text: q('Không xác định được nếu chưa biết cỡ mẫu N.', 'Cannot be determined without knowing sample size N.'), feedback: q('Vì hai nhóm không giao nhau, tổng tỉ lệ phần trăm luôn là 20% + 30% = 50% với mọi N.', 'Since the bins are disjoint, the combined share is always 20% + 30% = 50%.') }
            ],
            explain: q('Do [10; 15) và [15; 20) không có phần tử chung, hợp của chúng là [10; 20) có tần số tương đối 20% + 30% = 50%.', 'Because [10; 15) and [15; 20) are disjoint, their union [10; 20) has relative frequency 20% + 30% = 50%.')
          },
          {
            id: 'm9fq-p5',
            type: 'mcq',
            kind: 'connect',
            figure: { svg: FIG_CONNECT, alt: q('So sánh biểu đồ cột rời rạc lớp 8 và biểu đồ ghép nhóm lớp 9', 'Comparing Grade 8 discrete bar chart vs Grade 9 grouped histogram') },
            prompt: q('Nối với kiến thức biểu đồ lớp 8: vì sao biểu đồ tần số tương đối ghép nhóm dạng cột vẽ các cột liền kề sát nhau, còn biểu đồ cột rời rạc lớp 8 vẽ các cột tách nhau?', 'Connecting to Grade 8 charts: why do grouped histograms draw adjacent touching bars while discrete bar charts leave gaps?'),
            options: [
              { text: q('Vì các nhóm [aᵢ; aᵢ₊₁) là các khoảng liên tiếp nhau trên trục số.', 'Because intervals [aᵢ; aᵢ₊₁) are contiguous ranges along the number line.'), correct: true, feedback: q('Hiểu bản chất rất tốt! Đầu mút phải của nhóm trước chính là đầu mút trái của nhóm sau nên các cột ghép sát nhau.', 'Deep understanding! Each bin’s right edge is the next bin’s left edge, so bars touch continuously.') },
              { text: q('Vì vẽ sát nhau để tiết kiệm giấy hơn khi có nhiều nhóm.', 'Only to save horizontal space on paper.'), feedback: q('Cột liền kề thể hiện tính liên tục của khoảng số liệu, không phải để tiết kiệm chỗ.', 'Touching bars represent continuous intervals, not space-saving.') },
              { text: q('Vì biểu đồ ghép nhóm không có trục tung ghi phần trăm.', 'Because grouped charts omit the vertical percentage axis.'), feedback: q('Cả hai loại biểu đồ đều có trục tung biểu diễn tần số hoặc tần số tương đối.', 'Both chart types have a vertical axis.') },
              { text: q('Vì dữ liệu ghép nhóm chỉ dùng cho dữ liệu định tính như màu sắc.', 'Because grouped charts are only for categorical data like colors.'), feedback: q('Ngược lại: ghép nhóm dùng cho dữ liệu định lượng (số đo liên tục), còn màu sắc là dữ liệu định tính.', 'The opposite: grouped histograms are for continuous quantitative data.') }
            ],
            explain: q('Biểu đồ cột ghép nhóm vẽ các cột sát nhau để thể hiện trục hoành là dãy các khoảng số liên tiếp [a₁; a₂), [a₂; a₃), ...', 'Adjacent bars visually indicate consecutive numeric intervals [a₁; a₂), [a₂; a₃), ...')
          },
          {
            id: 'm9fq-p6',
            type: 'mcq',
            kind: 'predict',
            prompt: q('Lớp 9A (40 học sinh) có 12 bạn đạt Giỏi; lớp 9B (30 học sinh) có 12 bạn đạt Giỏi. Tần số tương đối học sinh Giỏi của lớp nào cao hơn?', 'Class 9A (40 students) has 12 honor students; Class 9B (30 students) has 12 honor students. Which class has a higher relative frequency?'),
            options: [
              { text: q('Hai lớp bằng nhau vì cùng có 12 học sinh đạt Giỏi.', 'Both are equal since each has 12 honor students.'), feedback: q('12 là tần số, nhưng sĩ số hai lớp khác nhau (40 so với 30).', '12 is the count, but class sizes differ (40 vs 30).') },
              { text: q('Lớp 9A cao hơn vì tổng sĩ số 40 lớn hơn 30.', 'Class 9A is higher since 40 > 30.'), feedback: q('Chia cho mẫu số lớn hơn sẽ cho tỉ lệ nhỏ hơn: 12/40 = 30% < 40%.', 'Dividing by a larger denominator yields a smaller percentage.') },
              { text: q('Lớp 9B cao hơn (40% so với 30%).', 'Class 9B is higher (40% vs 30%).'), correct: true, feedback: q('Chuẩn xác! 9A đạt 12/40 = 30%, còn 9B đạt 12/30 = 40%.', 'Exact! 9A is 12/40 = 30%, while 9B is 12/30 = 40%.') },
              { text: q('Không so sánh được vì cỡ mẫu N khác nhau.', 'Cannot be compared since sample sizes differ.'), feedback: q('Chính tần số tương đối sinh ra để so sánh công bằng khi N khác nhau.', 'Relative frequency is specifically designed for comparing different sample sizes.') }
            ],
            explain: q('Tần số tương đối của 9A là 12/40 = 30%, của 9B là 12/30 = 40%, nên lớp 9B cao hơn.', '9A has 12/40 = 30% and 9B has 12/30 = 40%, so 9B is higher.')
          }
        ]
      },
      apply: {
        intro: q('Biểu đồ bên dưới thống kê thời gian tự học mỗi tuần (giờ) của N = 40 học sinh lớp 9 chia thành 4 nhóm: [4; 6) 20%, [6; 8) 45%, [8; 10) 25%, [10; 12) 10%.', 'The chart shows weekly self-study hours of N = 40 ninth-graders across 4 bins: [4; 6) 20%, [6; 8) 45%, [8; 10) 25%, [10; 12) 10%.'),
        figure: { svg: FIG_APPLY, alt: q('Biểu đồ tần số tương đối ghép nhóm thời gian tự học của 40 học sinh', 'Grouped relative frequency chart of 40 students self-study hours') },
        mission: q('Đọc biểu đồ tần số tương đối ghép nhóm để rút ra số lượng học sinh và tỉ lệ đạt mục tiêu tự học.', 'Read the grouped relative frequency chart to compute student counts and target-meeting shares.'),
        questions: [
          {
            id: 'm9fq-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Có bao nhiêu học sinh tự học từ 6 giờ đến dưới 8 giờ mỗi tuần (nhóm [6; 8))?', 'How many students study from 6 to under 8 hours per week (bin [6; 8))?'),
            options: [
              { text: q('45 học sinh vì cột [6; 8) ghi 45%.', '45 students because the bar shows 45%.'), feedback: q('Cả lớp chỉ có N = 40 học sinh; cần tính 45% của 40.', 'Total class size is only 40; compute 45% of 40.') },
              { text: q('18 học sinh.', '18 students.'), correct: true, feedback: q('Chính xác! Tần số nhóm [6; 8) là 40 · 45% = 18 học sinh.', 'Correct! Frequency of [6; 8) is 40 · 0.45 = 18 students.') },
              { text: q('16 học sinh vì 40% của 40 là 16.', '16 students using 40% of 40.'), feedback: q('Tỉ lệ nhóm [6; 8) là 45%, không phải 40%: 40 · 0,45 = 18.', 'The bar is 45%, not 40%: 40 · 0.45 = 18.') },
              { text: q('20 học sinh vì lấy một nửa tổng số học sinh.', '20 students as half the class.'), feedback: q('Một nửa là 50%, ở đây nhóm [6; 8) chiếm 45% = 18 học sinh.', 'Half is 50%; here [6; 8) is 45% = 18 students.') }
            ],
            explain: q('Nhóm [6; 8) có tần số tương đối 45%, ứng với 40 · 45% = 18 học sinh.', 'Bin [6; 8) has 45% relative frequency, which is 40 · 45% = 18 students.')
          },
          {
            id: 'm9fq-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Nhà trường đặt mục tiêu học sinh tự học ít nhất 8 giờ/tuần. Tỉ lệ học sinh đạt mục tiêu là bao nhiêu?', 'The school sets a goal of at least 8 self-study hours/week. What percentage of students meet this goal?'),
            options: [
              { text: q('25% vì chỉ tính nhóm [8; 10).', '25% counting only [8; 10).'), feedback: q('Ít nhất 8 giờ gồm cả nhóm [8; 10) lẫn nhóm [10; 12).', 'At least 8 hours includes both [8; 10) and [10; 12).') },
              { text: q('35%.', '35%.'), correct: true, feedback: q('Chuẩn! Cộng hai nhóm từ 8 giờ trở lên: 25% + 10% = 35% (tức 14 học sinh).', 'Spot on! Sum both bins from 8 hours up: 25% + 10% = 35% (14 students).') },
              { text: q('80% vì cộng cả nhóm [6; 8) vào.', '80% by including [6; 8) too.'), feedback: q('Nhóm [6; 8) là các bạn học dưới 8 giờ (ngoặc tròn không lấy 8).', '[6; 8) is strictly under 8 hours (parenthesis excludes 8).') },
              { text: q('10% vì chỉ tính nhóm cao nhất [10; 12).', '10% counting only the top bin [10; 12).'), feedback: q('Cần cộng thêm 25% của nhóm [8; 10).', 'Add the 25% from [8; 10) as well.') }
            ],
            explain: q('Từ 8 giờ trở lên gồm hai nhóm [8; 10) (25%) và [10; 12) (10%), tổng cộng 35%.', 'At least 8 hours covers [8; 10) (25%) and [10; 12) (10%), totaling 35%.')
          },
          {
            id: 'm9fq-a3',
            type: 'open',
            kind: 'explain',
            prompt: q('Dựa vào biểu đồ, hãy cho biết nhóm thời gian tự học nào phổ biến nhất và giải thích vì sao cần kiểm tra tổng phần trăm các cột bằng 100%.', 'From the chart, identify the most common study-hour group and explain why the bar percentages must sum to 100%.'),
            points: [
              q('Nhóm phổ biến nhất là [6; 8) giờ với 45% (18 học sinh).', 'Most common group is [6; 8) hours at 45% (18 students).'),
              q('Mọi học sinh thuộc đúng một nửa khoảng [a; b), không sót và không trùng.', 'Every student falls in exactly one [a; b) bin, with no omissions or overlaps.'),
              q('Do đó tổng tần số tương đối 20% + 45% + 25% + 10% bắt buộc bằng 100%.', 'Thus relative frequencies 20% + 45% + 25% + 10% must total 100%.')
            ],
            model: q('Nhóm phổ biến nhất là [6; 8) giờ (45%). Tổng 20% + 45% + 25% + 10% = 100% giúp xác nhận mọi học sinh đều được đếm đúng một lần, không bỏ sót hay đếm trùng biên.', 'The mode bin is [6; 8) hours (45%). Checking 20% + 45% + 25% + 10% = 100% confirms every student was counted exactly once without boundary overlaps.'),
            explain: q('Tổng 100% là phép kiểm tra nhanh bảo đảm phân nhóm đầy đủ và không trùng lặp.', 'Summing to 100% is a quick sanity check that grouping is exhaustive and mutually exclusive.')
          }
        ]
      },
      review: {
        cards: [
          { id: 'r-fq-1', front: q('Công thức tính tần số tương đối fᵢ và tổng của tất cả fᵢ?', 'Formula for relative frequency fᵢ and sum of all fᵢ?'), back: q('fᵢ = (mᵢ / N) · 100%; tổng tất cả fᵢ luôn bằng 100%.', 'fᵢ = (mᵢ / N) · 100%; sum of all fᵢ is always 100%.'), figure: { svg: FIG_CHAIN_1, alt: q('Tần số và tần số tương đối', 'Frequency vs relative frequency') } },
          { id: 'r-fq-2', front: q('Nửa khoảng [a; b) chứa những giá trị x nào?', 'Which x values belong to half-open interval [a; b)?'), back: q('Các giá trị thỏa mãn a ≤ x < b (lấy a, không lấy b).', 'Values with a ≤ x < b (includes a, excludes b).'), figure: { svg: FIG_CHAIN_2, alt: q('Nửa khoảng [10; 15) và [15; 20)', 'Half-open intervals') } },
          { id: 'r-fq-3', front: q('Giá trị đại diện của nhóm [a; b) tính thế nào?', 'How is the midpoint of [a; b) computed?'), back: q('xᵢ = (a + b) / 2, dùng để vẽ biểu đồ tần số tương đối ghép nhóm dạng đoạn thẳng.', 'xᵢ = (a + b) / 2, used for grouped relative frequency polygons.'), figure: { svg: FIG_CHAIN_3, alt: q('Biểu đồ đoạn thẳng', 'Frequency polygon') } },
          { id: 'r-fq-4', front: q('Khi nào dùng tần số tương đối thay cho tần số đếm?', 'When should you use relative frequency over raw count?'), back: q('Khi so sánh tỉ trọng giữa các tập số liệu có cỡ mẫu N khác nhau.', 'When comparing distributions across datasets with different sample sizes N.'), figure: { svg: FIG_APPLY, alt: q('Biểu đồ 40 học sinh', '40-student chart') } },
          { id: 'r-fq-5', front: q('Khác biệt hình vẽ giữa biểu đồ cột rời rạc và cột ghép nhóm?', 'Visual difference between discrete bar chart and grouped histogram?'), back: q('Biểu đồ ghép nhóm vẽ các cột liền kề sát nhau vì các khoảng [aᵢ; aᵢ₊₁) liên tiếp.', 'Grouped histograms draw touching adjacent bars for consecutive intervals.'), figure: { svg: FIG_CONNECT, alt: q('Rời rạc và ghép nhóm', 'Discrete vs grouped') } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
