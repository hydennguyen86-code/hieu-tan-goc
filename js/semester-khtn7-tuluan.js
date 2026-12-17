/* Phần tự luận (4 bài, tổng 3 điểm) cho đề ôn học kỳ 1 · Khoa học tự nhiên 7 (Kết nối tri thức với cuộc sống,
 * NXB Giáo dục Việt Nam, GDPT 2018; phạm vi Bài 1–17).
 * Nguồn đối chiếu: mục lục SGK-OCR/k7/005.txt, các bài HK1 trong lessons/c7-* và p7-*,
 * khuôn mã written trong js/semester-math7.js và js/semester-review.js.
 * Bản quyền: Toàn bộ 4 bài tự luận song ngữ và lời giải từng bước được biên soạn mới hoàn toàn cho Hiểu Tận Gốc,
 * không sao chép câu hỏi từ bài học hay nguồn bên ngoài.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.semesterExams || !KL.semesterExams.science7) return;

  KL.semesterExams.science7.written = [
    {
      id: 'w1',
      points: 0.75,
      prompt: {
        vi: '**Bài 1** (0,75 điểm). Hợp chất tạo bởi sulfur (S, hoá trị IV) và oxygen (O, hoá trị II). Biết khối lượng nguyên tử: S = 32 amu, O = 16 amu.\na) Lập công thức hoá học của hợp chất.\nb) Tính khối lượng phân tử và phần trăm khối lượng của sulfur trong hợp chất.',
        en: '**Problem 1** (0.75 pts). A compound consists of sulfur (S, valence IV) and oxygen (O, valence II). Atomic masses: S = 32 amu, O = 16 amu.\na) Write the chemical formula of the compound.\nb) Calculate its molecular mass and the mass percentage of sulfur.'
      },
      solution: {
        vi: 'a) (0,35 điểm) Đặt công thức chung là SₓOᵧ. Theo quy tắc hoá trị: IV × x = II × y ⇒ x : y = 2 : 4 = 1 : 2. Chọn x = 1, y = 2. Công thức hoá học là **SO₂**.\nb) (0,40 điểm) Khối lượng phân tử: 32 × 1 + 16 × 2 = **64 amu**.\nPhần trăm khối lượng của sulfur: (32 : 64) × 100% = **50%**.',
        en: 'a) (0.35 pts) Let the formula be SₓOᵧ. By the valence rule: 4 × x = 2 × y, so x : y = 1 : 2. Choose x = 1, y = 2. The formula is **SO₂**.\nb) (0.40 pts) Molecular mass: 32 × 1 + 16 × 2 = **64 amu**.\nMass percentage of sulfur: (32 / 64) × 100% = **50%**.'
      }
    },
    {
      id: 'w2',
      points: 0.75,
      prompt: {
        vi: '**Bài 2** (0,75 điểm). Xe máy đi trên quốc lộ có số liệu: t (h) = 0; 0,5; 1; 1,5 ứng với s (km) = 0; 18; 36; 54.\na) Tính tốc độ xe ra km/h và m/s.\nb) Nêu một lí do con cần giữ khoảng cách an toàn khi trời mưa.',
        en: '**Problem 2** (0.75 pts). A motorbike on a highway has distance-time data: t = 0 h, 0.5 h, 1 h, 1.5 h for s = 0 km, 18 km, 36 km, 54 km.\na) Calculate the bike\'s speed in km/h and m/s.\nb) Give one reason to keep a larger safe distance in rain.'
      },
      solution: {
        vi: 'a) (0,45 điểm) Tốc độ của xe: v = s : t = 54 : 1,5 = **36 km/h** (kiểm tra: 18 : 0,5 = 36 km/h).\nĐổi sang m/s: 36 : 3,6 = **10 m/s**.\nb) (0,30 điểm) Khi trời mưa, mặt đường trơn khiến **quãng đường phanh dài hơn**, nên cần đi chậm và giữ khoảng cách an toàn lớn hơn để kịp dừng xe.',
        en: 'a) (0.45 pts) Speed: v = s / t = 54 / 1.5 = **36 km/h** (check: 18 / 0.5 = 36 km/h).\nConvert to m/s: 36 / 3.6 = **10 m/s**.\nb) (0.30 pts) Wet roads are slippery, so the **braking distance becomes longer**; keeping a larger safe distance gives enough room to stop safely.'
      }
    },
    {
      id: 'w3',
      points: 0.75,
      prompt: {
        vi: '**Bài 3** (0,75 điểm). Trong 10 s, dây đàn A ở phòng nhạc dao động 2 200 lần, dây đàn B dao động 4 400 lần.\na) Tính tần số mỗi dây và cho biết dây nào phát âm cao hơn.\nb) Nêu hai biện pháp giảm ô nhiễm tiếng ồn cho lớp học gần đường lớn.',
        en: '**Problem 3** (0.75 pts). In 10 s, music-room string A vibrates 2,200 times and string B vibrates 4,400 times.\na) Find the frequency of each string and state which makes a higher-pitched sound.\nb) Suggest two ways to reduce noise pollution for a classroom near a busy road.'
      },
      solution: {
        vi: 'a) (0,45 điểm) Tần số dây A: 2 200 : 10 = **220 Hz**; dây B: 4 400 : 10 = **440 Hz**.\nVì 440 Hz > 220 Hz, tần số càng lớn âm càng cao nên **dây B phát âm cao hơn**.\nb) (0,30 điểm) Con có thể nêu hai biện pháp: đóng cửa kính (hoặc lắp cửa hai lớp) để cản âm; treo rèm vải dày, trồng hàng cây xanh quanh trường để hấp thụ và phân tán âm.',
        en: 'a) (0.45 pts) Frequency of A: 2,200 / 10 = **220 Hz**; frequency of B: 4,400 / 10 = **440 Hz**.\nSince 440 Hz > 220 Hz, higher frequency means higher pitch, so **string B sounds higher**.\nb) (0.30 pts) Two measures: close glass windows (or install double glazing) to block sound; hang thick curtains or plant trees around the school to absorb sound.'
      }
    },
    {
      id: 'w4',
      points: 0.75,
      prompt: {
        vi: '**Bài 4** (0,75 điểm). Chiếu một tia sáng tới gương phẳng hợp với mặt gương một góc 35°.\na) Tính góc tới và góc phản xạ theo định luật phản xạ ánh sáng.\nb) Đặt một cây nến cao 12 cm cách gương phẳng 20 cm. Ảnh của cây nến cao bao nhiêu và cách gương bao nhiêu?',
        en: '**Problem 4** (0.75 pts). A light ray strikes a plane mirror at 35° to the mirror surface.\na) Find the angle of incidence and angle of reflection using the law of reflection.\nb) A 12 cm candle stands 20 cm in front of the mirror. State its image height and distance to the mirror.'
      },
      solution: {
        vi: 'a) (0,45 điểm) Pháp tuyến vuông góc với mặt gương (90°), nên góc tới i = 90° − 35° = **55°**.\nTheo định luật phản xạ ánh sáng, góc phản xạ bằng góc tới nên i\' = i = **55°**.\nb) (0,30 điểm) Ảnh qua gương phẳng là ảnh ảo, có độ lớn bằng vật và đối xứng qua gương, nên ảnh cao **12 cm** và cách gương **20 cm**.',
        en: 'a) (0.45 pts) The normal is perpendicular (90°) to the mirror, so the angle of incidence is i = 90° − 35° = **55°**.\nBy the law of reflection, the angle of reflection equals the angle of incidence: i\' = **55°**.\nb) (0.30 pts) A plane mirror forms a virtual image of the same size and symmetric distance, so the image is **12 cm** tall and **20 cm** behind the mirror.'
      }
    }
  ];
})(typeof window === 'undefined' ? globalThis : window);
