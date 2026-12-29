# SPEC: `m4-bar-charts` — Biểu đồ cột: đọc nhanh, so nhanh

- **Lớp / Môn:** Toán 4 · Thống kê (CHỜ ĐỐI CHIẾU SGK)
- **Phạm vi:** 3 đến 6 cột, số tự nhiên không quá 500, trục số bắt đầu từ 0, các mức vạch chia quen thuộc (2, 5, 10, 20, 50). Không dùng số thập phân, phần trăm, biểu đồ cột kép hay số trung bình.

## Ý chính
1. Biểu đồ cột gồm tên biểu đồ, trục ghi số và nhãn từng cột; cột cao hơn ứng với số lớn hơn.
2. Đọc số của một cột bằng cách gióng ngang từ đỉnh cột sang trục; đỉnh nằm giữa hai vạch ứng với số ở giữa.
3. Trước khi đọc số, phải xem mỗi vạch trên trục ứng với bao nhiêu đơn vị (2, 5, 10, 20, 50).
4. Từ biểu đồ có thể so sánh, tìm hơn kém, tính tổng; biểu đồ chỉ cho biết điều nó ghi, không cho biết lí do vì sao.

## Ngộ nhận thường gặp
- Đếm số vạch rồi lấy luôn làm kết quả thay vì nhân theo giá trị mỗi vạch.
- Thấy cột trông cao hơn là kết luận số lớn hơn dù hai biểu đồ khác vạch chia.
- Tự suy diễn nguyên nhân ("vì lớp đó chăm hơn") dù biểu đồ không ghi lí do.
- Nghĩ đổi vạch chia trên trục sẽ làm thay đổi số liệu thật.

## Nguồn tham khảo
- Bộ Giáo dục và Đào tạo Việt Nam — *Chương trình Giáo dục phổ thông môn Toán* (Thông tư 32/2018/TT-BGDĐT ngày 26/12/2018), mạch *Một số yếu tố thống kê và xác suất* lớp 4 (đọc, mô tả và xử lí số liệu trên biểu đồ cột).
- Tài liệu nội bộ app *Hiểu Tận Gốc*: `AGENTS.md`, `docs/DOT4-LOP5-LOP9.md`, `docs/SPEC.md`, `docs/VIET-STYLE.md`, `LUAT-CHUNG-NEON.md` (tới luật 93).
- Claude đã sửa bản của Gemini: trò dựng cột không ghi sẵn số của cột (con phải đọc trục), hai biểu đồ phần Đoán trước vẽ trên cùng cỡ ô li, đoán sai vẫn xong nhiệm vụ; viết lại p1, p2, p3.
- Tự biên soạn mới 100%, chưa đối chiếu số trang SGK (CHỜ ĐỐI CHIẾU SGK).

## Hai kĩ năng đề xuất (mọi câu hỏi có mặt đúng một lần)
1. **`m4-bc-read`** — *Đọc biểu đồ cột và chú ý vạch chia* / *Reading bar charts and checking the scale*
   - Danh sách id câu: `m4bc-c1`, `m4bc-p2`, `m4bc-p3`, `m4bc-a1`
2. **`m4-bc-compare`** — *So sánh, tính toán và nhận biết giới hạn biểu đồ* / *Comparing, calculating and knowing chart limits*
   - Danh sách id câu: `m4bc-c2`, `m4bc-p1`, `m4bc-p4`, `m4bc-a2`
