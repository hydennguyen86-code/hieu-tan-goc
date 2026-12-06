# BRIEF — Kid Learning App

## Người dùng
Hai anh em, mỗi bé một máy tính (không cần hỗ trợ điện thoại ở v1, nhưng layout không được vỡ ở 390px).
- Bé lớn: lớp 7, SGK Kết nối tri thức (KNTT). **Trọng tâm: Khoa học tự nhiên — Vật lý và Hoá học.** Toán là phụ; bé thấy "góc so le trong" khó hình dung.
- Bé nhỏ: lớp 3. Nội dung do ta chọn (Toán là chính + Tự nhiên & Xã hội), bám chương trình GDPT 2018.
- Bố muốn: học hiểu thấu theo first principles, không học vẹt; nhiều hình minh hoạ và sơ đồ tóm tắt (bé học qua hình tốt hơn đọc chữ); câu hỏi định tính, gắn thực tế, có quan hệ giữa các kiến thức; nhớ lâu; video YouTube tham khảo khi bài khó.
- **Song ngữ Anh–Việt**: tiếng Việt là chính; mọi thuật ngữ, tiêu đề, câu hỏi có bản tiếng Anh, bật/tắt hoặc hiện song song (bố muốn con học thuật ngữ khoa học/toán bằng tiếng Anh cùng lúc).

## Phương pháp (đã chốt với người dùng)
Mỗi khái niệm là một nút trong **đồ thị kiến thức** (prerequisites / dẫn tới). Mỗi bài đi qua 7 bước:
1. Câu hỏi thực tế mở đầu — bé dự đoán trước khi học.
2. Khám phá bằng hình/mô phỏng tương tác (kéo, thả, quan sát) — SVG/canvas tự viết, hoặc nhúng PhET.
3. Vì sao — suy ra quy tắc từ gốc, không đưa công thức trước.
4. Sơ đồ tóm tắt — một hình, có mũi tên nối bài trước/bài sau.
5. Bài tập định tính — giải thích, tìm lỗi sai, "nếu đổi X thì sao"; phản hồi giải thích vì sao từng lựa chọn sai.
6. Áp dụng thực tế — tình huống ở nhà/ngoài đời.
7. Ôn ngắt quãng, xen kẽ (FSRS) — sai 2 lần thì gợi ý video.
Mastery: chưa vững bài nền thì bài sau còn khoá (bố mẹ có thể mở khoá).

## Phạm vi v1 (gợi ý — Fable quyết định số lượng cuối, ưu tiên chất lượng hơn số lượng)
- Lớp 7 KHTN: ~3 bài Vật lý (vd tốc độ; âm thanh/sóng âm; ánh sáng – phản xạ) + ~3 bài Hoá (nguyên tử; nguyên tố & bảng tuần hoàn; phân tử – liên kết hoá học/hoá trị) + 1 bài Toán (góc so le trong, hai đường thẳng song song).
- Lớp 3: ~3 bài Toán (vd ý nghĩa phép nhân/chia & chia có dư; phân số đơn giản 1/2, 1/3…; chu vi – diện tích hình chữ nhật) + ~1–2 bài TN&XH.
- Trang chủ theo từng bé (2 hồ sơ), bản đồ kiến thức trực quan, hàng đợi ôn tập hôm nay, trang tiến độ cho bố mẹ.
- Định dạng dữ liệu bài học phải dễ thêm bài mới sau này (một bài = một file dữ liệu + widget tuỳ chọn).

## Ràng buộc kỹ thuật
- **Web tĩnh, mở là chạy**: ưu tiên chạy được khi double-click `index.html` (file://) trên macOS/Windows, không cần cài Node/Python trên máy bé. Nếu buộc phải có server thì kèm script 1 cú click và nêu lý do trong SPEC.
- Không build step bắt buộc trên máy người dùng; thư viện vendor sẵn trong repo (FSRS: vendor ts-fsrs bản UMD, MIT; hoặc tự cài thuật toán nếu vendor không khả thi).
- Tiến độ lưu localStorage (bọc try/catch), có xuất/nhập JSON để sao lưu.
- Nội dung học chạy offline; chỉ PhET iframe và video YouTube cần mạng — phải có trạng thái dự phòng khi mất mạng.
- PhET: nhúng iframe `https://phet.colorado.edu/sims/html/<sim>/latest/<sim>_vi.html` (hoặc `_en` nếu không có bản Việt), ghi công "PhET Interactive Simulations, University of Colorado Boulder, CC BY-NC 4.0" (đổi từ CC BY 4.0 ngày 29/03/2026). Dùng gia đình, phi thương mại.
- **Video YouTube: KHÔNG bịa link.** Chỉ dùng link đã kiểm chứng bằng WebSearch/WebFetch; nếu không kiểm chứng được thì dùng link tìm kiếm YouTube (`https://www.youtube.com/results?search_query=...`) với từ khoá tốt. Ưu tiên Khan Academy tiếng Việt, kênh giáo dục uy tín; kèm một video tiếng Anh nếu có.
- **Không chép nội dung có bản quyền** (SGK, Mathigon, Khan, Brilliant). Mọi lời giải thích, câu hỏi, hình vẽ đều tự viết/tự vẽ (SVG). Không dùng nhân vật/hình ảnh có bản quyền.
- Độ chính xác khoa học là ràng buộc số 1: mô hình nguyên tử, hoá trị, tốc độ, phản xạ… phải đúng với chương trình KHTN 7 và đúng khoa học; chỗ nào là mô hình đơn giản hoá thì nói rõ.
- Giao diện thân thiện trẻ em, chữ to, ít chữ nhiều hình; không quảng cáo, không gọi mạng ngoài PhET/YouTube.

## Môi trường dựng
- Thư mục làm việc: `/home/claude/kid-learning` (Linux cloud). Có Node, npm (registry OK), Python. Shell không truy cập web tuỳ ý (chỉ registry + GitHub); dùng công cụ WebSearch/WebFetch để tra cứu.
- Có thể dùng Playwright/Chromium nếu cài được qua npm để chụp ảnh kiểm tra; nếu không thì kiểm bằng jsdom/unit test.
- Sản phẩm cuối sẽ được chép về máy người dùng: `/Users/admin/Documents/Kid learning`.
