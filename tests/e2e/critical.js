/* The critical browser flows, one after the other (CI: .github/workflows/ci.yml; locally the same command).
 * Open a lesson, get a suggestion, practise, hand in a test, re-check later, switch profiles, offline/sync/backup, keyboard and 390 px.
 *   PLAYWRIGHT_PATH=<dir>/node_modules/playwright-core [CHROME_PATH=<chrome>] node tests/e2e/critical.js [name…]
 */
'use strict';
const path = require('path');
const { spawnSync } = require('child_process');

const FLOWS = [
  ['smoke', 'mở app, mở bài, đổi hồ sơ, 390 px'],
  ['today', '"Hôm nay học gì?": bắt đầu, học tiếp, luyện lỗi, hỏi lại sau 3 ngày, hai hồ sơ'],
  ['today-path', 'kiểm tra đầu vào, luyện kỹ năng, hỏi lại, ôn trộn, bài tiêu biểu (lớp 3, lớp 7)'],
  ['labs', 'Phòng thử Toán 3 và Toán × Lý 7: đoán, nút thay kéo, tải lại, gợi ý không lộ đáp án, bằng chứng một lần'],
  ['labs-all', 'Mọi phòng thử: mọi giá trị điều khiển, tự làm đúng một lần, VI/EN/VI+EN, chữ 200%, 390 và 1280 px'],
  ['htg2-home', 'Hiểu Tận Gốc 2.0 · Hôm nay: câu hỏi và nút chính trước khi cuộn, đổi môn, làm tiếp, quay về giao diện cũ'],
  ['today-report', 'nộp đề → luyện phần sai nhiều nhất, báo cáo bố mẹ, hồ sơ mới và cũ'],
  ['hoa7-bai-ngan', 'Hóa trị và công thức: ba bài đủ 7 bước và thao tác widget'],
  ['science8-path', 'Sinh học 8: đầu vào, luyện, ôn lại và báo cáo'],
  ['science7-path', 'Hóa 7, Vật lý 7 và Sinh 7: đầu vào, đề ôn, luyện, ôn lại và báo cáo'],
  ['gen-path-7', 'câu sinh Toán 7: lỗi sai điển hình, đáp số âm bằng nút ±, số thập phân, hỏi lại bằng câu khác'],
  ['mock-exams', 'đề thi thử: làm, nộp, xem lại'],
  ['family', 'chế độ gia đình: PIN, đồng bộ hai máy'],
  ['resilience', 'tải lại giữa bài, mất mạng rồi có lại, máy thứ hai, sao lưu và phục hồi'],
  ['focus-mode', 'iPad/iPhone: vào bài chỉ thấy bài đó, từng câu một, thoát và vuốt lùi đều hỏi lại'],
  ['path-a11y', 'bàn phím, chữ 200 %, 390 px, không cần kéo thả'],
  ['keep-right', 'xếp nhóm, sắp thứ tự: làm lại chỉ sửa mục sai, mục đúng được giữ (cả khi tải lại)'],
  ['fig-font', 'chữ trong hình và widget Toán 4–9, KHTN 6–9 cao ≥ 14px trên điện thoại'],
  ['apply-video', 'bước Vận dụng: video đã kiểm hiện trước câu hỏi'],
  ['chapter-maps', 'trang môn: sơ đồ nằm dưới bài của đúng chương'],
  ['arch-guard', 'bảo vệ kiến trúc: dữ liệu cũ kl.v1, khóa câu sai, file:// và đồng bộ today.labs hai máy']
,
  ['checkpoint-help', 'điểm nghỉ sau bước 4 và trợ giúp 5 tầng khi làm sai (Toán 3/7)']
,
  ['d1-d3', 'nguyên nhân gốc nhiều tầng, bản đồ sống 5 trạng thái và báo cáo tuần bố mẹ']
,
  ['c3-c4', 'đọc song ngữ VI/EN đủ 7 bước (lớp 3–9) và thẻ phần thưởng 4 chiều']
,
  ['synthesis-index', 'thư viện sơ đồ: tìm kiếm, mở sơ đồ, tải lại, đổi chủ đề'],
  ['synthesis-eager', 'sơ đồ B4: nạp theo lớp và chế độ dự phòng ?load=eager / kl-load=eager (308/308)'],
  ['labs-lazy', 'phòng thử B5: chỉ mục nhẹ, nạp theo nhu cầu, 12 làm thầy cô, ?load=eager và chống mở nhầm khi quay lại'],
  ['exams-drills-lazy', 'đề thi & bộ luyện B6: nạp theo nhu cầu (60 đề + 141 bộ luyện), tải lại giữa đề, ?load=eager'],
  ['lessons-lazy', 'bài học B7b: mặc định tải theo nhu cầu (file:// + HTTP), đường quay về ?load=eager, mất mạng/thử lại, đổi hồ sơ giữa lúc tải'],
  ['lazy-parity', 'tải theo nhu cầu hiện đúng nội dung như khi nạp sẵn mọi bài: trang chủ, môn, sổ lỗi, đầu vào, hỏi lại, đề ôn, bố mẹ (kể cả khi mất mạng)'],
  ['resilience-b7b', '12 kịch bản bảo vệ dữ liệu & tiến độ dưới ?load=lazy (2 máy, đổi máy, mất mạng, tải lỗi, kl.v1 cũ, sao lưu)'],
  ['two-tab-sync', 'hai tab cùng trình duyệt không reload: gộp 3 chiều, giữ hồ sơ riêng, chống lặp và fallback file://'],
  ['two-device-sync', 'hai thiết bị: gộp today.labs/bài học, lệch đồng hồ, xung đột giữ 2 bản, resetLesson và đăng xuất giữa lúc đồng bộ'],
  ['offline-pack', 'thử nghiệm học mất mạng bật cờ ?offline=1 (Blob URL, 0 eval, xác thực hash + metaFP, đồng bộ 1 lần, 0 SW)']
];
const only = process.argv.slice(2);
const env = Object.assign({}, process.env, { QUICK: '1' });
let failed = 0;
for (const [name, what] of FLOWS) {
  if (only.length && !only.includes(name)) continue;
  const t0 = Date.now();
  const r = spawnSync(process.execPath, [path.join(__dirname, name + '.js')], { env, encoding: 'utf8', timeout: 12 * 60 * 1000 });
  const ok = r.status === 0;
  if (!ok) failed++;
  console.log((ok ? 'ĐẠT  ' : 'LỖI  ') + name + ' (' + Math.round((Date.now() - t0) / 1000) + ' s) · ' + what);
  if (!ok) {
    const lines = ((r.stdout || '') + (r.stderr || '') + (r.error ? String(r.error) : '')).split('\n').filter((l) => !/^\s+at /.test(l));
    console.log(lines.length > 80 ? lines.slice(0, 40).concat(['…'], lines.slice(-40)).join('\n') : lines.join('\n'));
  }
}
console.log(failed ? failed + ' luồng lỗi' : 'Mọi luồng trọng yếu đạt');
process.exit(failed ? 1 : 0);
