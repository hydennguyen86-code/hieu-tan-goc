# Sơ đồ liên hệ cho bài học

Dùng `KL.conceptMap.render(spec)` để tạo một phần tử `figure`. Chọn mẫu theo câu hỏi con cần trả lời. Đọc từng đường nối thành một câu có nghĩa, kể cả khi các nhánh xếp dọc trên điện thoại.

## Dữ liệu

- `type` chọn một mẫu trong bảng. `title` nêu câu hỏi trọng tâm. `nodes` là mảng các ý theo thứ tự đọc.
- Từng ý có `title`, có thể thêm `body` cho phép tính hoặc kết luận ngắn. `via` giải thích vì sao đến được ý này. Cả ba dùng cặp `{vi, en}` của ứng dụng.
- `svg` tùy chọn là hình tĩnh do người soạn bài vẽ trong mã nguồn, có `viewBox`, không chứa script, sự kiện, tài nguyên ngoài hay dữ liệu người dùng. Hình chỉ minh họa. Ghi đủ ý vào chữ để trẻ dùng trình đọc màn hình cũng hiểu được. Nhãn nằm ngoài hình để tự xuống dòng.
- `skill` tùy chọn là mã kỹ năng đã đăng ký. Khi hồ sơ học được môn đó, cả ô trở thành liên kết mở đúng lượt luyện. Mỗi ô chỉ nên dẫn đến kỹ năng trực tiếp liên quan.

## Tám mẫu

| Mẫu | Thứ tự ý và cách dùng `via` | Ví dụ |
|---|---|---|
| `chain` | Từ hai ý. Mỗi ý sau ghi phép biến đổi từ ý liền trước. | Hai tỉ số bằng nhau → nhân chéo → tìm x |
| `converge` | Ý đầu là dữ kiện chung, các ý giữa là những cách giải độc lập, ý cuối là kết luận. Ghi cách làm trên từng nhánh và lý do hai cách cùng cho kết luận. | Tính theo số mẻ và tính bằng tam suất |
| `classify` | Ý đầu là tập lớn. Mỗi ý sau là một nhóm, ghi dấu hiệu phân biệt. | Chất tinh khiết → đơn chất, hợp chất |
| `special` | Các tập lồng nhau từ rộng đến hẹp. Mỗi bước bổ sung điều kiện. | Hình chữ nhật có hai cạnh kề bằng nhau là hình vuông |
| `cause` | Từ hai ý. Ghi cơ chế hoặc điều kiện dẫn đến hệ quả tiếp theo. | Tần số dao động tăng → âm cao hơn |
| `cycle` | Mỗi ý xuất hiện một lần. `via` của ý đầu giải thích đường quay về từ ý cuối. | Tim → phổi → tim trái → cơ thể → trở về tim phải |
| `parts` | Ý đầu là toàn thể. Mỗi nhánh sau diễn tả bộ phận và vị trí hoặc chức năng. | Nguyên tử gồm hạt nhân và vỏ electron |
| `compare` | Hai ý ngang hàng cùng xét một tiêu chí. `via` có thể ghi điều kiện riêng trên mỗi cột. | Tăng tần số và tăng biên độ |

## Ví dụ

```js
const spec = {
  type: 'special',
  title: { vi: 'Khi nào hình chữ nhật là hình vuông?', en: 'When is a rectangle a square?' },
  nodes: [
    { title: { vi: 'Hình chữ nhật', en: 'Rectangle' } },
    {
      via: { vi: 'Hai cạnh kề bằng nhau', en: 'Two adjacent sides are equal' },
      title: { vi: 'Hình vuông', en: 'Square' },
      body: { vi: 'Bốn cạnh bằng nhau', en: 'All four sides are equal' }
    }
  ]
};
host.appendChild(KL.conceptMap.render(spec));
```

Kiểm tra từng mũi tên với dữ kiện thật của bài, đổi VI, EN, VI+EN ở 390 px, tablet, máy tính và chữ 200%. Kiểm tra đường vào lượt luyện bằng phím Tab và Enter. Giữ ID, tiến độ, thẻ ghi nhớ và lời giải hiện có của bài gốc.

## Bàn giao cho người triển khai

Ngày 12–13/12/2026, Gemini Desktop (Neon) thực hiện, Claude chỉ rà theo AGENTS.md. Ưu tiên lô Toán 3 gồm `m3-measure`, `m3-km`, `m3-clock`, tiếp đến Toán 7 gồm `m7-angles`, `m7-parallel`, `m7-triangle-sides`. Bỏ qua bài đã có người nhận. Bàn giao mỗi lô bằng một bản tóm tắt gồm commit, mã bài, ảnh, kết quả thử, điểm cần Claude xem. Khi đổi người phụ trách, giữ nguyên người đang làm dở lô đó tới lúc bàn giao.

Lấy bản có đủ ba mẫu. Nếu nhánh chính chưa có `js/concept-map.js`, tách nhánh mới từ `origin/codex/ban-do-ky-nang`. Kiểm tra danh sách đang làm của Orca trước khi chọn bài. Mỗi lô gồm 3–5 bài cùng chủ đề. Ưu tiên Toán 3, Toán 7, rồi Lý 7, Hóa 7 và Sinh 7. Chỉ bổ sung nội dung được giao. Hai lượt rà bài cũ đã hoàn tất.

| Bài mẫu trong lessons/ | Tương tác | Sơ đồ |
|---|---|---|
| m3-perimeter-area | Đổi chiều rộng, đếm ô và đo đường bao | special |
| m7-proportion | Giữ nguyên 1 mẻ, thay số mẻ và giải bằng tam suất thuận | converge |
| p7-sound | Thay tần số hoặc biên độ trong cùng khoảng thời gian | compare |

Trong `lesson.js`, thêm `steps.summary.conceptMap` như ví dụ trên. Trình đọc tự dựng sơ đồ và giữ `figure` làm dự phòng. Kiểm tra kỹ năng bằng mã đang có trong `js/today.js` hoặc `js/skill-map.js`. Không tự tạo mã để chia nhỏ một thao tác.

Thêm trường `exploration` cùng cấp với `id` trong `KL.registerLesson`. Xem trọn ví dụ ở [bài pha nước cam](../lessons/m7-proportion/lesson.js). Khung tự thêm “Khám phá thêm” tại bước 1, 2 và 4. Các lựa chọn trong phần này chỉ giúp con thử và kiểm tra dự đoán, không chấm vào điểm bài chính.

- `base`, `start` và `draw(value)` giữ đề gốc và hình ban đầu. Mỗi lần vẽ trả về một phần tử DOM mới. Dùng `KL.explorations.picture(width, height, alt, children)` với các phần tử `KL.svg.el`.
- `predict`, `guesses`, `correct` cho trẻ dự đoán. Chỉ số đáp án bắt đầu từ 0.
- `control`, `choices`, `values` và `first` xác định biến được đổi. Hai mảng phải cùng thứ tự, `first` thuộc `values`. Hàm `explain(value)` trả về các dòng giải thích song ngữ và phép tính. Đối chiếu mọi giá trị với hình.
- `transfer`, `answers`, `solution`, `hint` và `proof` dùng tình huống mới. Cho thử lại khi sai. Đáp án đúng có giải thích.

Chạy `npm test` và `node tests/e2e/concept-maps.js` trong checkout có Playwright. Có thể đặt PLAYWRIGHT_PATH và CHROME_PATH theo tests/e2e/lib.js. Kịch bản này kiểm tra ba mẫu gốc. Với mỗi bài bổ sung, kiểm tra riêng qua giao diện và hồ sơ giả, từ dự đoán tới đổi dữ kiện, thử sai, sửa đúng, đóng bảng, tải lại và mở kỹ năng từ sơ đồ. Bàn giao mã bài, nhánh, commit, hình điện thoại và máy tính, kết quả và phần còn thiếu. Không tự gộp hoặc triển khai.

Ghi rõ nguồn và phiên bản đã tham khảo. Nếu dùng lại hoặc chuyển thể hình, câu hỏi hay mô phỏng, ghi tác giả, liên kết gốc, giấy phép và phần đã sửa.
