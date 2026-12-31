# SPEC — `m4-multiply-fractions` (Nhân, chia phân số — Toán 4)

## 1. Ý chính (4 ý)
1. Nhân hai phân số là lấy một phần **của** một phần: chia hình chữ nhật theo hai chiều rồi đếm ô tô hai lần.
2. Quy tắc nhân hai phân số: tử nhân tử, mẫu nhân mẫu — không cần quy đồng mẫu số.
3. Nhân phân số với số tự nhiên là lấy phân số đó lặp lại nhiều lần: nhân số tự nhiên với tử số, giữ nguyên mẫu số (`3 × 2/7 = 6/7`).
4. Chia cho một phân số là hỏi "có mấy lần phần ấy", tính bằng cách giữ nguyên số bị chia và nhân với phân số đảo ngược của số chia.

## 2. Ngộ nhận cần tháo gỡ
- Nghĩ rằng nhân hai số thì kết quả luôn lớn hơn (thực tế nhân với phân số bé hơn `1` làm kết quả nhỏ đi).
- Nghĩ rằng nhân phân số phải quy đồng mẫu hoặc cộng tử với tử, cộng mẫu với mẫu.
- Nhân số tự nhiên với cả tử lẫn mẫu (`4 × 2/9 = 8/36`).
- Nghĩ rằng chia thì kết quả luôn nhỏ đi (chia cho phân số bé hơn `1` làm kết quả lớn lên).
- Đảo ngược nhầm phân số thứ nhất khi chia hai phân số.

## 3. Kiểm chứng phép tính hai cách
- `hook`: `1/2 × 1/4` — Cách 1: `(1 × 1)/(2 × 4) = 1/8`. Cách 2: chia nửa thanh thành 4 phần, cả thanh có `2 × 4 = 8` phần, lấy 1 phần = `1/8`.
- `why` 1: `2/3 × 4/5` — Cách 1: `(2 × 4)/(3 × 5) = 8/15`. Cách 2: lưới 5 cột × 3 hàng = 15 ô, vùng chung 4 × 2 = 8 ô → `8/15`.
- `c-mul-grid`: `3/5 × 1/2` — Cách 1: `(3 × 1)/(5 × 2) = 3/10`. Cách 2: lưới 5 × 2 = 10 ô, 3 ô tô hai lần → `3/10`.
- `why` 2: `3 × 2/7` — Cách 1: `(3 × 2)/7 = 6/7`. Cách 2: `2/7 + 2/7 + 2/7 = 6/7`.
- `why` 3: `2 : 1/3` — Cách 1: `2 × 3/1 = 6`. Cách 2: mỗi băng có 3 đoạn `1/3`, 2 băng có `3 + 3 = 6` đoạn (thử ngược: `6 × 1/3 = 2`).
- `c-div-pic`: `3 : 1/4` — Cách 1: `3 × 4/1 = 12`. Cách 2: 3 băng × 4 đoạn/băng = 12 đoạn (thử ngược: `12 × 1/4 = 3`).
- `p-mul-connect`: `2/3 × 3/4` — Cách 1: `(2 × 3)/(3 × 4) = 6/12 = 1/2`. Cách 2: lưới 4 × 3 = 12 ô, 6 ô đậm → một nửa.
- `p-nat`: `4 × 2/9` — Cách 1: `(4 × 2)/9 = 8/9`. Cách 2: `2/9 + 2/9 + 2/9 + 2/9 = 8/9`.
- `p-error`: `3/5 : 2/7` — Cách 1: `3/5 × 7/2 = 21/10` (thử ngược `21/10 × 2/7 = 42/70 = 3/5`). Cách 2: Nam đảo nhầm `3/5` thành `5/3` ra `10/21` (`10/21 × 2/7 = 20/147 ≠ 3/5`).
- `p-whatif`: `4/5 × 3/2` vs `4/5` — Cách 1: `12/10 = 6/5 > 4/5`. Cách 2: `3/2 > 1` nên lấy hơn 1 lần của `4/5` sẽ lớn hơn `4/5`.
- `a-juice`: `7/2 : 1/4` — Cách 1: `7/2 × 4/1 = 28/2 = 14` cốc (thử ngược `14 × 1/4 = 14/4 = 7/2` lít). Cách 2: mỗi 1 lít rót được 4 cốc, `3` lít được 12 cốc, thêm nửa lít được 2 cốc → `12 + 2 = 14` cốc.
- `a-recipe`: `5/6 × 1/2` — Cách 1: `(5 × 1)/(6 × 2) = 5/12` cốc. Cách 2: nửa của `5/6` là `5/6 : 2 = 5/12` cốc (thử ngược `5/12 + 5/12 = 10/12 = 5/6`).

## 4. Đúng 2 kỹ năng đề xuất (mọi câu có mặt đúng một lần)
1. **`m4-mf-mul`** — *Nhân phân số* / *Multiplying fractions*
   - Câu hỏi: `c-mul-grid`, `p-mul-connect`, `p-nat`, `p-whatif`, `a-recipe` (5 câu)
2. **`m4-mf-div`** — *Chia phân số* / *Dividing fractions*
   - Câu hỏi: `c-div-pic`, `p-error`, `a-juice` (3 câu)

*(Ghi chú: câu mở bài `hook` là câu dự đoán không tính điểm kỹ năng; 8 câu chấm điểm chia gọn vào đúng 2 kỹ năng.)*

## 5. Nguồn tham khảo & bản quyền
- Phạm vi kiến thức: Chương trình GDPT 2018 môn Toán lớp 4 (chủ đề Phép nhân và phép chia phân số) — **CHỜ ĐỐI CHIẾU SGK**.
- Đối chiếu tránh trùng: đã rà soát `m3-fractions`, `m4-fractions`, `m6-fractions`, `m6-fraction-ops` trong `REPO-GOC`.
- Toàn bộ văn bản, câu hỏi, trò `m4-multiply-fractions/area` và hình SVG được biên soạn mới 100%, không dùng lại hay chuyển thể tài nguyên bên thứ ba.

## 6. Claude sửa khi ghép
Xem mô tả bản nháp trên GitHub của lô 263. Kiến thức vẫn chờ đối chiếu sách giáo khoa.
