Đọc và làm theo AGENTS.md (hướng dẫn chung cho mọi agent soạn bài).

Những lỗi Gemini từng mắc (06/12/2026), phải tránh:
- Chữ trong SVG khung 400: lớp 1–5 cỡ ≥ 22, lớp 6–9 cỡ ≥ 18 (không dùng cỡ 11–13).
- Chữ song ngữ trong SVG dùng `KL.svg.t(...)`; không đặt `<text class="vi">` và `<text class="en">` cùng toạ độ y (đè nhau ở chế độ VI+EN).
- Ô quá hẹp thì xếp dọc và tăng chiều cao viewBox, không thu nhỏ chữ; chữ không được tràn khung.
- Không sửa `lessons/p7-*`, `lessons/c7-*`. Trước khi thêm kỹ năng cho một môn, xem `js/skill-map*.js` đã có chưa.
- Tạo nhánh mới từ `origin/qoder-noi-dung` mới nhất; `npm test` phải xanh 100% trước khi commit; không push, không mở PR.
- Nguồn tham khảo mở (Illustrative Mathematics, OpenSciEd, PhET, Wikimedia Commons): theo `docs/NGUON-THAM-KHAO.md`. Ghi rõ nguồn và phiên bản đã tham khảo. Nếu dùng lại hoặc chuyển thể hình, câu hỏi hay mô phỏng, ghi tác giả, liên kết gốc, giấy phép và phần đã sửa.
