# rewrite-r1: đề xuất cho manifest (p7-sound-reflection, viết lại 30/11/2026)

Bài đã viết lại (version 2). Đề xuất sửa dòng manifest (tôi không tự sửa `lessons/manifest.js`):

```js
{ id: 'p7-sound-reflection', grade: 7, subject: 'physics', owner: 'Codex',
  title: { vi: 'Phản xạ âm và chống ô nhiễm tiếng ồn', en: 'Sound reflection and noise control' },
  ref: { vi: 'KHTN 7 · Bài 14', en: 'Science 7 · Lesson 14' },
  prerequisites: ['p7-sound'], related: ['p7-speed', 'p7-reflection'] },
```

Lí do: bài dùng t = 2d : v (s = v × t của p7-speed) và so phản xạ âm với phản xạ ánh sáng (p7-reflection); cả hai đã có trong `summary.links`. Nên thêm chiều ngược lại: `p7-reflection.related` gồm `p7-sound-reflection`.
