# Qoder · m7-rational (Số hữu tỉ, Toán 7 KNTT Bài 1–2) · 29/11/2026

- File mới: `lessons/m7-rational/lesson.js`, `lessons/m7-rational/widgets.js`, `tests/m7-rational.test.js`.
- Manifest: thêm đúng 1 dòng `m7-rational` (Grade 7 · Math, ref "Toán 7 · Bài 1–2"), đứng trước m7-angles.
- **Sửa ngoài phạm vi (đã được chủ nhà duyệt qua AskUserQuestion):** `tests/courses.test.js` dòng 29 đổi
  kỳ vọng chương đầu tiên của toan7 từ `['m7-angles','m7-parallel']` thành `['m7-rational']`, vì thêm manifest
  khiến Chương I (đã reservé sẵn m7-rational) thành chương không rỗng đầu tiên. Nhờ Codex rà lại dòng này.
- Nội dung: hook nhiệt độ Mẫu Sơn −2+5=3; explore trục số kéo thả −5..5 chia 1/6 với 4 nhiệm vụ tự tick
  (place/compare/mirror/walk); why 14 khối (3 chain, 3 check, 2 myth, 1 real); practice 8 câu, apply 4 câu + mission tủ lạnh.
- 7 hình SVG tự vẽ (therm, line, compare, add, grid, map, gauge), song ngữ, đã soi từng hình ở cả 2 viewport.
- Test bài tự kiểm lại MỌI số đáp án: 3, −3/2, −2/3>−3/4, 1/6, 2, 0.25, +1/2, 9/8, 5/6, −50, 1/4, 6, mission 22/−21.
- `npm test`: 319/319 xanh (gồm option-balance, lessons validator, courses).
- E2E Playwright Chromium (`scratchpad/qoder-m7-rational/drive.js`): phone 390×844 + desktop 1280×800, đi đủ 7 bước,
  4 nhiệm vụ explore tự tick từ thao tác thật (kéo chuột + thanh trượt), không lỗi console, không cuộn ngang; ảnh tự xem tại scratchpad/qoder-m7-rational/shots.
- Không sửa file nào khác ngoài 3 file bài + 1 dòng manifest + 1 dòng courses.test (đã duyệt) + báo cáo này.