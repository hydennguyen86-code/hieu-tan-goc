# rewrite-r2: đề xuất cho manifest (s3-plant-parts, viết lại 30/11/2026)

Bài đã có trong manifest nên app hiện được ngay. Đề xuất đổi dòng hiện tại thành:

```js
{ id: 's3-plant-parts', grade: 3, subject: 'science', owner: 'rewrite-r2',
  title: { vi: 'Cây cần gì? Các bộ phận của cây', en: 'What does a plant need? The parts of a plant' },
  ref: { vi: 'TN&XH 3 · Thực vật và động vật (bộ phận, chức năng, nhu cầu sống của cây)', en: 'Nature & Society 3 · Plants and animals (parts, jobs, what plants need)' },
  prerequisites: [], related: ['s3-day-night'] },
```

- `title`: bài mới dạy cả "cây cần gì" (thí nghiệm hai cây). Tên cũ chỉ nói về bộ phận.
- `related: ['s3-day-night']`: lá chỉ làm thức ăn khi có ánh sáng. `summary.links` và thẻ ôn `day-night` đã nhắc tới bài này.
- `prerequisites`: không có. Bài này không cần bài nào học trước.
- Đề xuất cho người phụ trách `s3-day-night`: thêm `related: ['s3-plant-parts']` theo chiều ngược lại.
