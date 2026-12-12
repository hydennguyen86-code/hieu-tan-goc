# Sơ đồ tổng hợp ở bước 4

Mỗi sơ đồ giúp trẻ giải thích một hiện tượng hoặc chọn cách giải trong tình huống mới. Trước khi vẽ, viết một câu trẻ sẽ nói được sau khi học, chẳng hạn “Con đo đường bao để mua lưới, đo phần bên trong để mua cỏ”.

## Biên soạn

1. Chọn một câu hỏi gần gũi. Nêu rõ điều giữ nguyên, điều thay đổi và đơn vị. Nếu dùng số liệu giả định, nói rõ đó là ví dụ.
2. Chọn những bài cần thiết để giải thích câu hỏi. Ở sơ đồ liên môn, từng môn phải đóng góp một ý riêng cho cùng một hiện tượng.
3. Đọc từng đường nối thành câu có nghĩa. Dùng động từ chính xác. Phân biệt nguyên nhân với tương quan, ví dụ với quy luật, điều kiện áp dụng với điều kiện mở bài. Chỉ vẽ mũi tên khi giải thích được chiều của nó.
4. Tạo một câu vận dụng khác bối cảnh. Mỗi lựa chọn sai nhắm đến một ngộ nhận cụ thể. Lời giải giải thích cách suy ra đáp án. Không cộng điểm hoặc khóa bài bằng câu này.

## Tích hợp

- Trong `js/atlas-synthesis.js`, dùng `topic` cho các hàng một hoặc hai nút. Xem `garden` cho hai nhánh song song, `ratio` cho hai cách giải hội tụ. Bố cục phức tạp dùng hai bộ vị trí như `chemistry`.
- Dùng đúng ID bài đích. Mỗi ID ở nút cũng xác định nơi sơ đồ xuất hiện trong bài. Kiểm tra từng liên kết, nhất là khi cùng một bài có nhiều nút. Không sửa `prerequisites` để tạo đường nối khái niệm.
- Với tám mẫu nền, câu thử nằm trong `checks`, môn trong `topics` hoặc `across`. Chủ đề mới dùng thư viện bên dưới.
- Kiểm tra ảnh và từ ngữ ở VI, EN, VI+EN. Màu chỉ hỗ trợ đọc. Đường nối phải tránh các nút và nhãn khác sau khi xuống dòng.
- Mở rộng `tests/e2e/atlas-synthesis.js`, chạy kiểm thử đó cùng `atlas-figures.js`, `journey.js`, `map-subjects.js`, `smoke.js` trong tests/e2e và `npm test`. Thử cả hai đáp án, liên kết mở bài, thu gọn, dấu “Con đang ở đây” và thử lại sau khi thay đổi kích thước màn hình.

## Thư viện theo lớp

Trang Hành trình cho tìm theo tên môn, câu hỏi và nội dung các nút, kể cả khi gõ tiếng Việt không dấu. Trang từng môn và Liên môn cho chọn câu hỏi. Đường dẫn có dạng `#/map/subject/<lesson>/<id>` hoặc `#/map/cross/<grade>/<id>`. Trong bước tổng kết, chỉ hiện các sơ đồ chứa bài đang học.

- Giữ tám sơ đồ nền. Thêm chủ đề vào `js/synthesis-content.js` với mã ổn định, lớp, môn hoặc `cross`, tiêu đề, các hàng nút, lời nối, lời đúc kết và một câu vận dụng có giải thích. Dùng hai ngôn ngữ. Không cần sửa danh sách trong từng bài.
- Mỗi khoá trong `art` là hàng-cột tính từ 0. Dùng SVG nội tuyến chỉ gồm nét và hình cơ bản. Đưa ý nghĩa của hình vào chữ đọc được. Không chèn mã thực thi, liên kết ngoài hay chữ quá nhỏ.
- Đọc từng đường theo chiều mũi tên thành một câu đúng. Mặc định đi xuống. Trường `upward` liệt kê chỉ số đường đi ngược, đếm từ 0 theo hàng rồi theo cột. Ở s29, O₂ đi xuống từ phổi tới mô, CO₂ đi lên theo chiều ngược lại. Không dùng hướng này để biểu diễn thứ tự mở bài.
- Thử ẩn lời nối và kể lại bằng hình. Bấm từng dấu hỏi rồi kiểm tra câu vận dụng. Chỉ ghép một mô hình trong `experiments` khi thao tác thực sự giúp kiểm chứng hoặc mở rộng ý trong sơ đồ.
- Chạy thêm `node --test tests/synthesis-content.test.js` và `node tests/e2e/synthesis-index.js`. Kiểm tra tìm kiếm, đường dẫn sau khi tải lại và đổi môn. Dùng hồ sơ thử.

## Kiểm tra mô hình gắn với sơ đồ

Mỗi thanh kéo cần nêu rõ đại lượng thay đổi và giữ cố định các đại lượng còn lại. Kiểm tra cả hai đầu và từng nấc ở giữa. Đo trên hình thay vì chỉ đối chiếu lời giải.

| Sơ đồ | Điều bé có thể tự kiểm |
| --- | --- |
| s40 · Xác suất | Vòng quay luôn có 8 phần bằng nhau và 3 màu. Đếm phần có chấm trắng rồi đối chiếu với phân số và phần trăm. |
| s51 · Độ chia và phân số | Hai thước cùng mốc 0 và cùng độ dài 1 cm. Hai điểm đánh dấu phải thẳng hàng ở cả 5 vị trí. |
| s52 · Hiệu hai bình phương | Cạnh hình vuông ban đầu giữ ở 6 cm. Hai mảnh sau khi chuyển chỗ có tổng diện tích bằng 36 − b² cm². |

Dùng `tests/atlas-models-neon.test.js` để kiểm tra các giá trị và diện tích. Trong `tests/e2e/atlas-synthesis.js`, tạo hồ sơ thử đúng lớp và dùng ID do kho hồ sơ cấp. Tránh giả định mọi lớp đã có hồ sơ mặc định.
