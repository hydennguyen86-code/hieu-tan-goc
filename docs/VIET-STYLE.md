# Chuẩn tiếng Việt cho bài học Hiểu Tận Gốc

Người đọc là học sinh lớp 3 đến lớp 9 (8 đến 14 tuổi). Lớp 4–5 theo chuẩn câu của lớp 3, lớp 6, 8, 9 theo chuẩn của lớp 7. Các em tự đọc một mình trên máy. Câu nào trẻ phải đọc hai lần mới hiểu là câu hỏng. Mọi người viết bài (Claude, Codex, Qoder) đều theo file này.

## 1. Giọng văn
- Gọi học sinh là **con**. Người viết không tự xưng (không "cô", "thầy", "mình", "chúng ta" trừ khi thật tự nhiên như "ta thấy").
- Viết như một người lớn Việt Nam kiên nhẫn đang **nói** với con, không như bản dịch từ tiếng Anh.
- Lớp 3: câu ≤ 15 chữ là chính, mỗi câu một ý, từ quen thuộc ở nhà và ở trường. Lớp 7: câu ≤ 25 chữ, được dùng thuật ngữ SGK nhưng phải giải thích bằng lời thường ngay lần đầu.

## 2. Lỗi "văn dịch" phải sửa
| Đang viết | Sửa thành |
|---|---|
| Lạm dụng dấu hai chấm để nối hai ý ("Lạ thật: con đẩy mà tủ đứng im") | Dùng từ nối tiếng Việt: "Lạ thật, con đẩy mà tủ vẫn đứng im." / "vì", "nên", "nhưng", "tức là" |
| Danh từ hoá: "sự chống lại ấy chính là…", "việc tăng lực kéo dẫn đến…" | Động từ: "Hai mặt chống lại, đó chính là…", "Kéo mạnh hơn thì…" |
| Bị động kiểu Anh: "được tạo ra bởi", "được gây ra bởi" | Chủ động: "do … tạo ra", "… làm ra" |
| Trật tự Anh: "Nhiệt độ lúc trưa là bao nhiêu?" (ổn) nhưng "Lực nào lớn hơn, lực kéo hay ma sát?" | "Lực kéo và ma sát, lực nào lớn hơn?" |
| "Nối bài:", "Nhắc lại bài trước:", "Đúng hay sai:" làm nhãn đầu câu | Viết thành câu: "Ở bài trước con đã học…", "Câu sau đúng hay sai?" |
| Từ cứng, Hán Việt khó khi có từ thường: "tác động lên", "xác định", "tiến hành", "thực hiện" | "đẩy/kéo lên", "tìm", "làm" |
| "một cách + tính từ" ("một cách đều đặn") | "đều đều" |
| Chữ IN HOA để nhấn mạnh giữa câu ("về phía SAU") | Dùng **in đậm**, hoặc viết lại cho rõ |
| Câu cụt, gạch đầu dòng không động từ ("Chiều trước – sau, không đảo trên – dưới") | Viết thành câu đủ chủ vị |
| Đại từ "nó" lặp lại, không rõ chỉ cái gì | Nhắc lại danh từ |

## 3. Thuật ngữ theo SGK (Kết nối tri thức với cuộc sống)
- Giữ đúng tên SGK: lực ma sát, ma sát nghỉ, ma sát trượt, ma sát lăn, lực kế, niutơn (N), tốc độ, quãng đường, tia tới, tia phản xạ, pháp tuyến, góc tới, góc phản xạ, ảnh ảo, vùng tối, vùng nửa tối, nguồn âm, dao động, tần số, biên độ, độ to, độ cao, hạ âm, siêu âm, phản xạ âm, tiếng vang, nam châm điện, từ trường, đường sức từ, nguyên tử, hạt nhân, proton, neutron, electron, nguyên tố hoá học, kí hiệu hoá học, bảng tuần hoàn, phân tử, đơn chất, hợp chất, liên kết cộng hoá trị, liên kết ion, hoá trị, công thức hoá học, khối lượng phân tử, số hữu tỉ, số đối, trục số, giá trị tuyệt đối, góc kề bù, góc đối đỉnh, tia phân giác, hai đường thẳng song song, tiên đề Euclid.
- Tên nguyên tố theo SGK mới (IUPAC): hydrogen, oxygen, carbon, nitrogen, sodium, potassium… Giữ nguyên, không đổi sang "hiđro, oxi".
- Toán lớp 3: "phép nhân, phép chia, số bị chia, thương, chu vi, diện tích, xăng-ti-mét vuông (cm²), ki-lô-gam, mi-li-lít, đồng, nghìn đồng". Viết số như SGK: dấu phẩy thập phân (2,5), nhóm nghìn cách bằng khoảng trắng (10 000 đồng).
- Thuật ngữ mới lần đầu: thêm lời giải thích ngắn trong câu, không bắt trẻ tra.

## 4. Câu hỏi và lựa chọn
- Câu hỏi kết thúc bằng dấu "?" và hỏi đúng một điều.
- Các lựa chọn viết cùng kiểu câu, độ dài gần nhau; đáp án đúng **không** được dài hơn hẳn các lựa chọn sai (có test tự động kiểm tra).
- Lời giải thích (reveal, feedback, why): câu đầu nói thẳng đúng/sai vì sao, câu sau mới mở rộng.

## 5. Những thứ KHÔNG được đổi
- Nội dung khoa học, con số, đáp án, thứ tự lựa chọn, `id`, `correct`, khóa của object, phần `en`.
- Ký hiệu **in đậm** `**...**` vẫn giữ cú pháp markdown.
- Chuỗi trong SVG (hàm `T(x, y, vi, en, …)`) có chỗ hẹp: bản sửa không được dài hơn bản cũ quá ~10%.
- Dấu nháy đơn trong chuỗi JS phải escape (`\'`) hoặc dùng nháy kép “ ” kiểu Việt.
