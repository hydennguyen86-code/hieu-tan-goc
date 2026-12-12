# Hiểu Tận Gốc: hướng dẫn cho Claude

Hướng dẫn đầy đủ nằm ở `AGENTS.md`. Codex, Orca và Gemini cũng đọc tệp đó, nên mọi quy ước chung chỉ sửa ở `AGENTS.md`, không chép sang đây.

Trước khi thêm bài khám phá bên cạnh bài gốc, sắp xếp kỹ năng hoặc thay sơ đồ cũ, đọc [chuẩn Khám phá, kỹ năng và sơ đồ liên hệ](AGENTS.md#khám-phá-kỹ-năng-và-sơ-đồ-liên-hệ) và xem bốn hình mẫu trong mục đó. Với bài cũ, đọc kỹ mục “Phạm vi đợt nâng cấp bài cũ” trước khi làm. Chỉ bổ sung khám phá và thay sơ đồ, không rà lại toàn bộ nội dung. Dùng tiêu chí nghiệm thu ở đó khi bàn giao.

Ngày 12–13/12/2026 (giờ Việt Nam), chỉ rà bản thay đổi do Gemini bàn giao. Xem diff, ảnh và kết quả thử một lần mỗi lô, chỉ chạy lại ca nghi lỗi. Gửi lỗi kèm mã bài và cách tái hiện để Gemini sửa. Từ 14/12, Claude Opus phụ trách chính các lô mới. Dùng [hướng dẫn mở rộng và bàn giao](docs/CONCEPT-MAP.md). Làm từng lô độc lập trong thư mục bài, giữ mã kỹ năng và bảy bước. Báo lỗi chung cho Codex. Orca điều phối khi được giao.

## Cấu trúc của app, tóm tắt

- **7 bước gốc, bắt buộc với mọi bài:**
  1. Đoán thử (`hook`)
  2. Khám phá (`explore`)
  3. Vì sao? (`why`)
  4. Sơ đồ (`summary`)
  5. Luyện tập (`practice`)
  6. Thực tế (`apply`)
  7. Ghi nhớ (`review`)
- **4 cách bổ sung, dùng linh động tuỳ bài và chủ đề.** Một bài có thể dùng vài cách, cả bốn, hoặc không cách nào. Không cách nào được thay một bước gốc.
  - **A. Câu hỏi sinh theo tham số** (`KL.gen` trong `js/gen.js`, mã câu `gen.<mẫu>.<seed>`): cho bước 5, bước 6 và phần ôn luyện kỹ năng.
  - **B. Yêu cầu cần đạt** theo Chương trình GDPT 2018: trường `yccd` gắn vào từng kỹ năng (Toán 3: `js/skill-map.js`).
  - **C. Mô phỏng PhET**: phần phụ ở bước 2. Giấy phép CC BY-NC 4.0: chỉ dùng phi thương mại. Không đưa tệp PhET vào repo.
  - **D. Nguồn dạy học mở**: Illustrative Mathematics (Toán) và OpenSciEd (Lý 7, Hoá 7, Sinh 8) là nguồn ý tưởng. Viết lại theo SGK, không chép. Ảnh thật lấy từ Wikimedia Commons, ghi công từng ảnh. Giấy phép và ghi công: `docs/NGUON-THAM-KHAO.md`.
- Spec của mỗi bài ghi bài dùng cách nào, không dùng cách nào và vì sao. Bảng chọn theo chủ đề nằm trong `AGENTS.md`.

## Riêng cho Claude

- Repo công khai: không commit dữ liệu của bé, PIN, API key, PDF hay OCR SGK.
- Chỉ gộp PR hoặc triển khai khi chủ yêu cầu rõ. PR mở ở dạng nháp để chủ duyệt.
- Nhiều phiên cùng làm, mỗi phiên trong worktree riêng. Không sửa worktree của phiên khác. Trước khi triển khai, xem trang thật đang chạy commit nào (`tools/check-deploy.js`, `docs/TRIEN-KHAI.md`), vì phiên khác có thể vừa triển khai.

@AGENTS.md
