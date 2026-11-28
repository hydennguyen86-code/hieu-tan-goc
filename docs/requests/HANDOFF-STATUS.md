# Trạng thái bàn giao (28/11/2026)

Bản này là ảnh chụp lúc agent Fable bị dừng giữa phase 6 (sửa lỗi theo docs/requests/audit.md).

- `npm test`: 166/166 xanh.
- `node tests/e2e/smoke.js`: ĐỎ. Bước "anti-guess: a wrong answer locks…" thất bại ở smoke.js:85
  (`[data-analysis] .fb-no` đếm được 0, mong đợi 1). Chưa rõ do test lỗi thời sau khi sửa
  cổng chống đoán hay do hồi quy thật. Đây là lõi chống đoán mò, cần điều tra TRƯỚC khi tin bản này.
- `node tests/e2e/full.js`: chưa có kết quả (quá thời gian). Cần `scratchpad/sonnet-e2e/*` (đã kèm).
- Phase 6 chưa xác nhận xong đủ 8 lỗi Nặng của audit.md (đã thấy: js/pin.js mới, sửa m3-mul-div, p7-friction).
- docs/requests/codex-review.md được Codex rà trên bản `app/` CŨ (trước phase 6): số dòng có thể lệch,
  vài mục đã sửa (vd. m3-fractions thiếu "bằng nhau"). Đối chiếu lại với mã hiện tại trước khi sửa.
- Đã kiểm 3 mục Codex thật sự đúng: m3-fractions (miếng 2/6 báo sai không phải 1/3), c7-elements (phản hồi lộ "3" và "6"),
  m7-parallel (câu chọn nhiều đáp án cần "luôn đúng").
- docs/screenshots/ không kèm theo (nặng ~300 MB); chạy lại e2e sẽ sinh ảnh mới.
