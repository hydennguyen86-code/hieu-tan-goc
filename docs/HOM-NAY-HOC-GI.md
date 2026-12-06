# “Hôm nay học gì?” (Toán 3 và Toán 7)

Thẻ này hiện trên trang chủ của hồ sơ lớp 3 (Toán 3) và lớp 7 (Toán 7), ngay dưới lời chào. Thẻ đưa ra **một** việc làm được ngay, kèm một câu lý do ngắn và nút bấm. Mã nằm ở `js/today.js` (logic) và `js/today-path.js` (các trang mới); mã kỹ năng dùng chung ở `js/skill-map.js` (Toán 3, thẻ gắn câu thi thử và bộ luyện) và bảng `SKILLS` trong `js/today.js` (Toán 7). Test: `tests/today.test.js`, `tests/skill-map.test.js`, `tests/e2e/today.js`, `tests/e2e/today-path.js`. Bảng phủ kỹ năng tự sinh: `docs/LO-TRINH-TOAN.md` (`node tools/skill-coverage.js --write`).

## Dữ liệu dùng lại
- Tiến độ bài học (`profile.lessons`, `KL.mastery`): bài đang học dở, bài chưa đạt, bài tiếp theo.
- Nhật ký lỗi (`profile.mistakes`, `KL.guard.groups`): câu sai chưa sửa, xếp theo số lần sai và độ gần đây.
- Thẻ ôn giãn cách (`profile.cards`, `KL.srs.due`): thẻ đến hạn.
- Mới: `profile.today.followups`, danh sách câu cần hỏi lại vài ngày sau khi bé sửa lỗi. Dữ liệu lưu riêng theo hồ sơ, đồng bộ cùng các trường khác: `js/store.js`, `js/gold-sync.js`, `serve-learning.py`.

## Quy tắc chọn (lấy quy tắc đầu tiên khớp; chỉ tính bài và đề thi thử Toán của đúng lớp)
0. **Con đang ở đâu?** Hồ sơ hoàn toàn mới (chưa mở bài Toán nào, chưa có lỗi, thẻ ôn hay bằng chứng nào) được mời làm 6 câu ngắn (`#/today/where`). Bỏ qua được bất cứ lúc nào. Hồ sơ cũ không bị hỏi; ai muốn thì bấm dòng “Con đang ở đâu?” dưới thẻ.
1. **Hỏi lại bằng câu khác.** Bé sửa đúng một lỗi ngay lần đầu trong phần “Luyện lại”. Từ 3 ngày sau, thẻ mời làm **1 câu khác cùng kỹ năng**. Không bao giờ hỏi lại đúng câu đã sai, và ưu tiên câu bé chưa sai lần nào. Nếu ngân hàng câu không có câu khác cùng kỹ năng (ví dụ kỹ năng chỉ có một câu `p-perp`), thẻ không đặt lịch hỏi lại.
2. **Lỗi chưa sửa.** Chọn kỹ năng có tổng trọng số lỗi lớn nhất. Ví dụ: “Con còn nhầm dấu khi thay số âm vào đa thức. Luyện 2 câu, khoảng 3 phút.” Nút mở trang Luyện lại của bài đó. Số câu bằng số câu còn lỗi của bài; mỗi câu tính khoảng 1,5 phút.
2b. **Kỹ năng được đề xuất sau kiểm tra đầu vào** mà bé chưa luyện: `#/today/skill/<mã>`, 3 câu cùng kỹ năng.
3. **Có từ 5 thẻ Toán đến hạn ôn trở lên** (nhiều kỹ năng đang chờ): ôn trước.
4. **Bài đang học dở:** học tiếp từ bước chưa xong. Bài chưa đạt thì làm lại phần Luyện tập.
5. **Có 1–4 thẻ đến hạn:** ôn.
5b. **Ôn trộn.** Từ 2 kỹ năng trở lên lần cuối làm đúng đã ≥ 3 ngày: mỗi kỹ năng 1 câu khác (`#/today/mix`), mỗi bài nhiều nhất 1 kỹ năng.
6. **Bài tiếp theo** theo thứ tự mở khoá. Hồ sơ mới (đã bỏ qua kiểm tra đầu vào) thì thẻ ghi “Bắt đầu Toán 3/Toán 7 với bài …”.
7. **Đã học hết** và không còn lỗi: thẻ báo như vậy.

Kỹ năng: 37 kỹ năng Toán 3 và 43 kỹ năng Toán 7 (mọi bài Toán 3, Toán 7 hiện có), phủ mọi câu kiểm tra, luyện tập và vận dụng. Test chặn câu chưa được xếp kỹ năng, câu nằm ở hai kỹ năng và thẻ gắn trỏ vào câu không có. Câu đề thi thử và bộ luyện Toán 7 đã gắn kỹ năng (`KL.skillMap.tags`); câu chưa gắn (chủ đề chưa có bài, ví dụ chia đa thức, xác suất lớp 3) vẫn được tính theo tên đề.

## Kiểm tra đầu vào “Con đang ở đâu?”
- Toán 3: cụm Các số đến 100 000, Cộng trừ trong phạm vi 100 000, Nhân chia trong phạm vi 100 000. Toán 7: Số hữu tỉ, Tỉ lệ, Đa thức. Mỗi cụm 2 kỹ năng, mỗi kỹ năng 1 câu (ưu tiên câu kiểm tra nhanh). Chỉ chọn kỹ năng còn ít nhất 2 câu khác để luyện và hỏi lại.
- Mỗi câu chỉ tính lần chọn đầu tiên; không ghi vào “Lỗi hay sai” (bé chưa học bài). Tải lại giữa chừng thì tiếp tục đúng câu đang làm (`profile.today.whereDraft`).
- Kết quả: tối đa 3 kỹ năng, kỹ năng sai trước; cụm đúng hết thì gợi ý kỹ năng khó hơn kế tiếp của cụm. Mỗi kỹ năng một câu giải thích ngắn và nút “Luyện ngay”.

## Bằng chứng theo kỹ năng (`profile.today.evidence`)
Mỗi câu đã gắn kỹ năng, ở bất cứ đâu (bài học, luyện lại lỗi, kiểm tra đầu vào, luyện kỹ năng, ôn trộn, hỏi lại, đề thi thử) ghi một dòng: `solo` (tự làm đúng ngay), `hint` (đúng sau khi sai và đọc giải thích, hoặc đúng khi luyện lại lỗi), `miss` (còn cần luyện), `re-ok`/`re-miss` (hỏi lại sau bằng câu khác). Trạng thái: ít hơn 2 câu → **cần kiểm tra thêm**; câu cuối sai → **còn cần luyện**; câu cuối đúng và 2/3 câu gần nhất tự làm, hoặc hỏi lại đúng → **tự làm được**; còn lại → **đúng sau gợi ý**. Hồ sơ cũ chưa có bằng chứng: giữ nguyên tiến độ bài, chỉ dùng nhật ký lỗi (lỗi chưa sửa → còn cần luyện; đã sửa nhưng chưa hỏi lại → cần kiểm tra thêm). Lưu trong `profile.today` nên đồng bộ như cũ (`js/store.js`, `js/gold-sync.js`, `serve-learning.py`), tối đa 20 dòng mỗi kỹ năng.

## Luyện kỹ năng và ôn lại
- `#/today/skill/<mã>`: 3 câu cùng kỹ năng, câu chưa làm bao giờ trước. Câu của bài được theo dõi như ở bài (sai thì khoá, đọc lời giải, vào “Lỗi hay sai”); câu bộ luyện Toán 7 chỉ ghi bằng chứng. Xong thì hẹn hỏi lại 1 câu **khác** sau 3 ngày (dùng chung danh sách `followups`).
- `#/today/mix`: ôn trộn, mỗi kỹ năng 1 câu mới, ghi `re-ok`/`re-miss`.

## Sau khi nộp đề thi thử
Kết quả hiện **phần con sai nhiều nhất** (kỹ năng có nhiều câu sai nhất trong các câu đã gắn kỹ năng) và nút **“Luyện phần này”** (`#/today/skill/<mã>`). Câu riêng của đề đã gắn kỹ năng có thêm link “Xem lại bài” tới bài của kỹ năng đó (bài chưa mở thì ghi bài nào mở nó). Câu chưa gắn kỹ năng vẫn vào “Lỗi hay sai” như cũ; nếu mọi câu sai đều chưa gắn, kết quả nói rõ phần đó chưa có bài luyện riêng.

## Trang phụ huynh
Mỗi hồ sơ lớp 3 và lớp 7 có mục **“Lộ trình Toán 3/Toán 7”** (`KL.today.report`): kỹ năng tự làm được, đúng sau gợi ý, lỗi còn lặp (mỗi dòng có nút “Mở lượt luyện”, bấm là chuyển sang đúng hồ sơ bé đó và mở lượt luyện), lần ôn gần nhất (hỏi lại, ôn trộn hoặc thẻ ôn), ghi chú “cần kiểm tra thêm” khi còn ít dữ liệu, và việc nên làm tiếp (đúng thẻ “Hôm nay học gì?” của bé, có nút mở). Bên dưới vẫn có mục “Toán 3/Toán 7: kỹ năng bé từng vướng”. Mỗi dòng ghi số lần sai và trạng thái: còn bao nhiêu lỗi chưa sửa, đã sửa, ngày hẹn hỏi lại câu khác, hoặc kết quả lần hỏi lại (đúng ngay hay còn sai).

## Chưa làm
- Chỉ chạy cho Toán 3 và Toán 7. Lớp và môn khác cần bảng kỹ năng riêng (hoãn theo yêu cầu).
- Vùng thiếu (kỹ năng chưa có câu thi, kỹ năng ít câu, câu thi chưa gắn kỹ năng) liệt kê ở `docs/LO-TRINH-TOAN.md`.
