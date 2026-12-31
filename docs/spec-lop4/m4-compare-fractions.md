# SPEC — `m4-compare-fractions`: Phân số nào lớn hơn?

## 1. Mục tiêu và ý chính
- **Lớp / môn:** Toán 4 (9–10 tuổi), đã học ý nghĩa phân số (`m4-fractions`), chưa học cộng trừ phân số.
- **Trạng thái đối chiếu:** `CHỜ ĐỐI CHIẾU SGK` — biên soạn theo Chương trình GDPT 2018 môn Toán lớp 4 (mạch Phân số: phân số bằng nhau, rút gọn, quy đồng, so sánh phân số), không dẫn số trang SGK cụ thể.
- **Ý chính:**
  1. Hai phân số bằng nhau khi tô cùng một phần trên hai thanh bằng nhau: nhân hoặc chia cả tử và mẫu với cùng một số tự nhiên lớn hơn 1 thì phân số không đổi (chia gọi là rút gọn).
  2. Cùng mẫu số: tử số lớn hơn thì phân số lớn hơn.
  3. Cùng tử số: mẫu số lớn hơn thì phân số bé hơn, vì chia càng nhiều phần thì mỗi phần càng nhỏ.
  4. Khác cả tử và mẫu: chia lại cho cùng cỡ phần (quy đồng) rồi so, hoặc so với 1/2 và với 1. Chỉ so thẳng khi hai vật gốc to bằng nhau.

## 2. Ngộ nhận thường gặp cần tháo gỡ
- Nghĩ 1/8 lớn hơn 1/4 vì 8 lớn hơn 4.
- Nghĩ 3/4 và 5/6 bằng nhau vì đều thiếu một phần.
- Nghĩ cộng cùng một số vào cả tử và mẫu thì phân số giữ nguyên.
- Nghĩ rút gọn làm phân số bé đi.
- Nghĩ 1/2 cái bánh nhỏ bằng 1/2 cái bánh to.

## 3. Nguồn tham khảo và tính nguyên bản
- **Nguồn tham khảo:** Chương trình Giáo dục phổ thông môn Toán (ban hành kèm Thông tư 32/2018/TT-BGDĐT, lớp 4 — Phân số) và khuôn bài/quy tắc trong `REPO-GOC` (`docs/SPEC.md`, `docs/VIET-STYLE.md`, `lessons/m4-average/`, `lessons/m4-fractions/`).
- **Tính nguyên bản:** Toàn bộ câu chuyện, hình vẽ SVG thanh phân số, widget `m4-compare-fractions/bars`, 9 câu hỏi và 5 thẻ ôn tập đều **viết mới 100%**, không sao chép hay chuyển thể từ bất kì nguồn ngoài nào.

## 4. Hai kĩ năng

| Mã | Kĩ năng | Câu |
|---|---|---|
| `m4-cf-equal` | Tìm phân số bằng nhau và rút gọn | c1, c2, p2 |
| `m4-cf-compare` | So sánh phân số khác mẫu số | p1, p3, p4, a1, a2 |

## Claude đã sửa khi ghép (29/12/2026)
- Trò: bé tự tô thanh dưới cho bằng 2/3 (bản đầu chỉ bấm nút là máy tô sẵn); chưa chọn thanh mà bấm Kiểm tra thì được nhắc.
- Đổi c2 (trò đã nói 3/4 = 9/12), p3, p4, a2 và các phương án vô lí ở c1, p2; đổi hiểu lầm 1/8 và 1/4 vì lớp 3 đã có.
- Vẽ lại hình c2, p3, p4, a1, a2.
