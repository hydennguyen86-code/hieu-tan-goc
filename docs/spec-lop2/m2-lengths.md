# SPEC — `m2-lengths` (Đề-xi-mét, mét, ki-lô-mét)

## Ý chính
- Quan hệ đơn vị đo độ dài: `1 dm = 10 cm`, `1 m = 10 dm = 100 cm`, `1 km = 1 000 m`.
- Chọn đơn vị đo phù hợp với độ dài thực tế: bút chì (`cm`), bàn học (`dm`), cửa lớp (`m`), đường giữa hai xã (`km`).
- Khi đo phải đặt một đầu vật trùng vạch `0`; muốn cộng, trừ hoặc so sánh phải đổi về cùng một đơn vị.

## Ngộ nhận cần tháo gỡ
- Nhầm `1 m = 10 cm`.
- Nghĩ số lớn hơn thì dài hơn dù khác đơn vị (`40 cm` và `1 m`).
- Đọc luôn vạch ở đầu phải mà không để ý đầu trái đặt ở vạch nào (`2` tới `11` tưởng `11 cm`).
- Cho rằng mọi vật lớn đều đo bằng `km`.

## Nguồn tham khảo
- Chương trình GDPT 2018 môn Toán (Thông tư 32/2018/TT-BGDĐT ngày 26/12/2018). Trạng thái: **CHỜ ĐỐI CHIẾU SGK** *Toán 2* (*Kết nối tri thức với cuộc sống*).
- Khuôn mẫu nội bộ: `REPO-GOC/lessons/m2-kg-litre/`, `REPO-GOC/docs/LOP1-LOP2.md`. Toàn bộ nội dung và SVG tự soạn mới.

## Kĩ năng đề xuất (2 kĩ năng)
1. **`m2-le-units`** — *Đổi và chọn đơn vị dm, m, km* (*Convert and choose dm, m, km*)
   - Câu hỏi: `w-unit-pick`, `w-dm-cm`, `p-compare-err`, `a-desk-unit`, `a-town-km`
2. **`m2-le-measure`** — *Đo từ vạch 0 và tính độ dài* (*Measure from zero and calculate lengths*)
   - Câu hỏi: `hook`, `p-shift-whatif`, `p-rope-add`, `p-road-sub`

## Cách bổ sung
- Không dùng câu sinh theo tham số (câu cần hình), không dùng PhET. Yêu cầu cần đạt lớp 2 chưa có danh sách trong `js/skill-map.js`.
