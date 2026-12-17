(function (root) {
  'use strict';
  var KL = root.KL;
  var S = {
    wrap: function (w, h, inner) {
      return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg">' + inner + '</svg>';
    },
    rect: function (x, y, w, h, o) {
      o = o || {};
      return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"' +
        (o.rx ? ' rx="' + o.rx + '"' : '') +
        (o.fill ? ' fill="' + o.fill + '"' : '') +
        (o.stroke ? ' stroke="' + o.stroke + '"' : '') +
        (o.sw ? ' stroke-width="' + o.sw + '"' : '') + '/>';
    },
    line: function (x1, y1, x2, y2, o) {
      o = o || {};
      return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '"' +
        (o.stroke ? ' stroke="' + o.stroke + '"' : '') +
        (o.sw ? ' stroke-width="' + o.sw + '"' : '') + '/>';
    },
    t: function (x, y, vi, en, o) {
      o = o || {};
      return KL.svg.t(x, y, vi, en, {
        size: o.size || 19,
        anchor: o.anchor || 'middle',
        fill: o.fill,
        weight: o.bold ? 700 : o.weight
      });
    }
  };

  function q(vi, en) { return { vi: vi, en: en }; }

  function figHook() {
    return S.wrap(400, 220, [
      S.rect(8, 8, 384, 204, { rx: 12, fill: '#0f172a', stroke: '#334155', sw: 1.5 }),
      S.t(200, 34, 'Dưa hấu lưỡng bội và tam bội', 'Diploid vs triploid watermelon', { size: 19, anchor: 'middle', fill: '#fbbf24', bold: true }),
      S.rect(20, 68, 170, 126, { rx: 10, fill: '#1e293b', stroke: '#64748b', sw: 2 }),
      S.t(105, 108, 'Thể 2n: có hạt', '2n: has seeds', { size: 19, anchor: 'middle', fill: '#f8fafc', bold: true }),
      S.t(105, 156, 'Bình thường', 'Normal set', { size: 19, anchor: 'middle', fill: '#94a3b8' }),
      S.rect(210, 68, 170, 126, { rx: 10, fill: '#064e3b', stroke: '#34d399', sw: 2 }),
      S.t(295, 108, 'Thể 3n: quả to', '3n: large fruit', { size: 19, anchor: 'middle', fill: '#34d399', bold: true }),
      S.t(295, 156, 'Không hạt', 'Seedless', { size: 19, anchor: 'middle', fill: '#f8fafc' })
    ].join(''));
  }

  function figStruct4() {
    return S.wrap(400, 220, [
      S.rect(8, 8, 384, 204, { rx: 12, fill: '#0f172a', stroke: '#334155', sw: 1.5 }),
      S.t(200, 32, '4 dạng đột biến cấu trúc NST', '4 structural mutation types', { size: 19, anchor: 'middle', fill: '#fbbf24', bold: true }),
      S.rect(20, 58, 172, 66, { rx: 10, fill: '#450a0a', stroke: '#f87171', sw: 2 }),
      S.t(106, 86, 'Mất đoạn', 'Deletion', { size: 19, anchor: 'middle', fill: '#ffffff', bold: true }),
      S.rect(208, 58, 172, 66, { rx: 10, fill: '#0c4a6e', stroke: '#38bdf8', sw: 2 }),
      S.t(294, 86, 'Lặp đoạn', 'Duplication', { size: 19, anchor: 'middle', fill: '#ffffff', bold: true }),
      S.rect(20, 136, 172, 66, { rx: 10, fill: '#312e81', stroke: '#818cf8', sw: 2 }),
      S.t(106, 164, 'Đảo đoạn', 'Inversion', { size: 19, anchor: 'middle', fill: '#ffffff', bold: true }),
      S.rect(208, 136, 172, 66, { rx: 10, fill: '#7c2d12', stroke: '#fb923c', sw: 2 }),
      S.t(294, 164, 'Chuyển đoạn', 'Translocation', { size: 19, anchor: 'middle', fill: '#ffffff', bold: true })
    ].join(''));
  }

  function figStructEffect() {
    return S.wrap(400, 220, [
      S.rect(8, 8, 384, 204, { rx: 12, fill: '#0f172a', stroke: '#334155', sw: 1.5 }),
      S.t(200, 34, 'Ví dụ đột biến cấu trúc (SGK)', 'Structural mutation examples', { size: 19, anchor: 'middle', fill: '#fbbf24', bold: true }),
      S.rect(20, 64, 360, 62, { rx: 10, fill: '#450a0a', stroke: '#f87171', sw: 2 }),
      S.t(200, 92, 'Mất đoạn NST 5: mèo kêu', 'Chr 5 deletion: cri-du-chat', { size: 19, anchor: 'middle', fill: '#ffffff', bold: true }),
      S.rect(20, 138, 360, 62, { rx: 10, fill: '#7c2d12', stroke: '#fb923c', sw: 2 }),
      S.t(200, 166, 'Chuyển đoạn 9 & 22: bạch cầu', 'Chr 9 & 22 transloc: leukemia', { size: 19, anchor: 'middle', fill: '#ffffff', bold: true })
    ].join(''));
  }

  function figAneuploidy() {
    return S.wrap(400, 220, [
      S.rect(8, 8, 384, 204, { rx: 12, fill: '#0f172a', stroke: '#334155', sw: 1.5 }),
      S.t(200, 32, 'Đột biến lệch bội (1 vài cặp)', 'Aneuploidy (one or a few pairs)', { size: 19, anchor: 'middle', fill: '#fbbf24', bold: true }),
      S.rect(20, 64, 170, 130, { rx: 10, fill: '#1e293b', stroke: '#f87171', sw: 2 }),
      S.t(105, 102, 'Down: 3 NST 21', 'Down: 3 chr 21', { size: 19, anchor: 'middle', fill: '#f87171', bold: true }),
      S.t(105, 152, '2n + 1 = 47', '2n + 1 = 47', { size: 19, anchor: 'middle', fill: '#ffffff' }),
      S.rect(210, 64, 170, 130, { rx: 10, fill: '#1e293b', stroke: '#fb923c', sw: 2 }),
      S.t(295, 102, 'Edward: 3 NST 18', 'Edward: 3 chr 18', { size: 19, anchor: 'middle', fill: '#fb923c', bold: true }),
      S.t(295, 152, 'Klinefelter: XXY', 'Klinefelter: XXY', { size: 19, anchor: 'middle', fill: '#ffffff' })
    ].join(''));
  }

  function figPolyploidy() {
    return S.wrap(400, 220, [
      S.rect(8, 8, 384, 204, { rx: 12, fill: '#0f172a', stroke: '#334155', sw: 1.5 }),
      S.t(200, 32, 'Đột biến đa bội (tăng đều > 2n)', 'Polyploidy (all sets > 2n)', { size: 19, anchor: 'middle', fill: '#34d399', bold: true }),
      S.rect(20, 64, 170, 130, { rx: 10, fill: '#1e293b', stroke: '#64748b', sw: 2 }),
      S.t(105, 102, 'Củ cải đường 2n', 'Sugar beet 2n', { size: 19, anchor: 'middle', fill: '#f8fafc', bold: true }),
      S.t(105, 152, '2n = 18 NST', '2n = 18 chroms', { size: 19, anchor: 'middle', fill: '#94a3b8' }),
      S.rect(210, 64, 170, 130, { rx: 10, fill: '#064e3b', stroke: '#34d399', sw: 2 }),
      S.t(295, 102, 'Tam bội 3n', 'Triploid 3n', { size: 19, anchor: 'middle', fill: '#34d399', bold: true }),
      S.t(295, 152, '3n = 27 NST', '3n = 27 chroms', { size: 19, anchor: 'middle', fill: '#ffffff' })
    ].join(''));
  }

  function figSummary() {
    return S.wrap(400, 220, [
      S.rect(8, 8, 384, 204, { rx: 12, fill: '#0f172a', stroke: '#334155', sw: 1.5 }),
      S.t(200, 32, 'Hai nhóm đột biến NST', 'Two chromosome mutation groups', { size: 19, anchor: 'middle', fill: '#fbbf24', bold: true }),
      S.rect(20, 60, 172, 136, { rx: 10, fill: '#312e81', stroke: '#818cf8', sw: 2 }),
      S.t(106, 98, 'Cấu trúc NST', 'Structural', { size: 19, anchor: 'middle', fill: '#ffffff', bold: true }),
      S.t(106, 148, 'Mất · Lặp · Đảo · Chuyển', 'Del · Dup · Inv · Trans', { size: 19, anchor: 'middle', fill: '#c7d2fe' }),
      S.rect(208, 60, 172, 136, { rx: 10, fill: '#064e3b', stroke: '#34d399', sw: 2 }),
      S.t(294, 98, 'Số lượng NST', 'Numerical', { size: 19, anchor: 'middle', fill: '#ffffff', bold: true }),
      S.t(294, 148, 'Lệch bội · Đa bội', 'Aneuploid · Polyploid', { size: 19, anchor: 'middle', fill: '#a7f3d0' })
    ].join(''));
  }

  function figConnectGeneVsChrom() {
    return S.wrap(400, 220, [
      S.rect(8, 8, 384, 204, { rx: 12, fill: '#0f172a', stroke: '#334155', sw: 1.5 }),
      S.t(200, 32, 'Đột biến gene vs Đột biến NST', 'Gene vs Chromosome mutation', { size: 19, anchor: 'middle', fill: '#fbbf24', bold: true }),
      S.rect(20, 64, 172, 130, { rx: 10, fill: '#0c4a6e', stroke: '#38bdf8', sw: 2 }),
      S.t(106, 102, 'Đột biến gene', 'Gene mutation', { size: 19, anchor: 'middle', fill: '#ffffff', bold: true }),
      S.t(106, 152, 'Đổi cặp nucleotide', 'Alters base pairs', { size: 19, anchor: 'middle', fill: '#38bdf8' }),
      S.rect(208, 64, 172, 130, { rx: 10, fill: '#7c2d12', stroke: '#fb923c', sw: 2 }),
      S.t(294, 102, 'Đột biến NST', 'Chrom mutation', { size: 19, anchor: 'middle', fill: '#ffffff', bold: true }),
      S.t(294, 152, 'Đổi đoạn / số NST', 'Alters segment / count', { size: 19, anchor: 'middle', fill: '#fdba74' })
    ].join(''));
  }

  KL.registerLesson({
    id: 'b9-chromosome-mutation',
    version: 1,
    minutes: 30,
    summary: q(
      'Vì sao dưa hấu tam bội lại to và không hạt, còn thừa một chiếc NST số 21 lại gây hội chứng Down?',
      'Why are triploid watermelons large and seedless, while one extra chromosome 21 causes Down syndrome?'
    ),
    terms: [
      q('Đột biến cấu trúc NST', 'Structural chromosome mutation'),
      q('Mất đoạn / Lặp đoạn / Đảo đoạn / Chuyển đoạn', 'Deletion / Duplication / Inversion / Translocation'),
      q('Đột biến lệch bội', 'Aneuploidy'),
      q('Đột biến đa bội', 'Polyploidy')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Đột biến nhiễm sắc thể', en: 'Chromosome mutations' }, url: 'https://www.youtube.com/watch?v=9wjGWC8mEqw' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-17', title: { vi: 'Đột biến cấu trúc và số lượng', en: 'Structural and number mutations' }, url: 'https://www.youtube.com/watch?v=5PyEeAKy6ME' },
      { kind: 'video', lang: 'vi', source: 'CÔ HIẾU (SINH HỌC - HÓA HỌC - KHOA HỌC TỰ NHIÊN)', verified: '2026-12-17', title: { vi: 'Thể đa bội, lệch bội', en: 'Polyploidy and aneuploidy' }, url: 'https://www.youtube.com/watch?v=Ys3PHrQbWe0' },
      {
        kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Bốn dạng đột biến cấu trúc nhiễm sắc thể', 'Four types of chromosomal mutations explained'),
        url: 'https://www.youtube.com/results?search_query=chromosomal+mutations+deletion+duplication+inversion+translocation'
      },
      {
        kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Đa bội ở cây trồng như chuối và dưa hấu không hạt', 'Polyploidy in plants seedless watermelon and banana'),
        url: 'https://www.youtube.com/results?search_query=polyploidy+plants+seedless+watermelon+biology'
      }
    ],
    steps: {
      hook: {
        scenario: q(
          'Ngoài chợ có bán dưa hấu không hạt quả rất to. Người bán nói đó là giống tam bội (3n) tạo ra nhờ đột biến nhiễm sắc thể. Một bạn nghe thấy từ "đột biến" liền lo lắng rằng mọi đột biến NST đều có hại.',
          'A market sells large seedless watermelons labeled triploid (3n), created by chromosome mutation. Hearing the word "mutation," a student worries that every chromosome mutation must be harmful.'
        ),
        prompt: q(
          'Nhận xét nào đúng về đột biến đa bội ở thực vật như dưa hấu 3n hay chuối 3n?',
          'Which statement is accurate about polyploidy in plants like 3n watermelon or 3n banana?'
        ),
        figure: { svg: figHook(), alt: q('So sánh dưa hấu 2n có hạt và dưa hấu 3n quả to không hạt', 'Diploid seeded watermelon vs triploid large seedless watermelon') },
        options: [
          { text: q('Luôn làm cây còi cọc, chết non và không thể dùng trong nông nghiệp', 'It always stunts plants, kills them early, and has no farming use') },
          { text: q('Giúp cơ quan sinh dưỡng lớn, sinh trưởng nhanh và nhiều giống cho quả không hạt', 'It often yields larger organs, fast growth, and seedless fruit varieties') },
          { text: q('Chỉ xảy ra khi chiếu phóng xạ mạnh vào hạt dưa hấu ngoài ruộng', 'It happens only when heavy radiation hits watermelon seeds in the field') }
        ],
        answer: 1,
        reveal: q(
          'Không phải mọi đột biến NST đều có hại: thể đa bội phổ biến ở thực vật, thường có tế bào lớn, cơ quan sinh dưỡng to, chống chịu tốt và tạo giống quả không hạt có giá trị kinh tế.',
          'Not all chromosome mutations are harmful: polyploidy is common in plants and often produces larger organs, vigorous growth, and economically valuable seedless fruits.'
        )
      },
      explore: {
        intro: q(
          'Chọn từng dạng đột biến cấu trúc trên thanh NST gồm 5 đoạn A, B, C, D, E để quan sát số lượng và thứ tự các đoạn thay đổi ra sao.',
          'Select each structural mutation type on the 5-segment chromosome A, B, C, D, E to see how segment count and order change.'
        ),
        widget: 'b9-chromosome-mutation/chrom-editor',
        tasks: [
          { id: 'b9cm-t1', auto: true, text: q('So sánh Mất đoạn (còn 4 đoạn) và Lặp đoạn (tăng lên 6 đoạn).', 'Compare Deletion (4 segments left) with Duplication (6 segments).') },
          { id: 'b9cm-t2', auto: true, text: q('Chọn Đảo đoạn để thấy số đoạn giữ nguyên 5 nhưng thứ tự B-C-D đảo ngược.', 'Pick Inversion to see the count stay 5 while B-C-D reverses.') },
          { id: 'b9cm-t3', auto: true, text: q('Chọn Chuyển đoạn để xem đoạn M từ NST khác gắn thêm vào cuối.', 'Pick Translocation to see segment M from another chromosome attach.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('1. Đột biến cấu trúc nhiễm sắc thể', '1. Structural chromosome mutations'),
            items: [
              {
                svg: figStruct4(),
                alt: q('Bốn dạng đột biến cấu trúc: mất đoạn, lặp đoạn, đảo đoạn, chuyển đoạn', 'Four structural mutations: deletion, duplication, inversion, translocation'),
                text: q('Bốn dạng chính gồm mất đoạn, lặp đoạn, đảo đoạn và chuyển đoạn; xảy ra tự phát hoặc do tác nhân môi trường.', 'The four main types are deletion, duplication, inversion, and translocation, arising spontaneously or from environmental agents.')
              },
              {
                svg: figStructEffect(),
                alt: q('Mất đoạn NST 5 gây hội chứng mèo kêu; chuyển đoạn NST 9 và 22 gây ung thư bạch cầu', 'Chr 5 deletion causes cri-du-chat; chr 9 and 22 translocation causes leukemia'),
                text: q('Thường gây mất cân bằng gene (mèo kêu, bạch cầu), nhưng cũng tạo nguyên liệu tiến hoá.', 'Often disrupts gene balance (cri-du-chat, leukemia), yet also fuels evolution.')
              }
            ]
          },
          {
            type: 'chain',
            title: q('2. Đột biến số lượng nhiễm sắc thể', '2. Numerical chromosome mutations'),
            items: [
              {
                svg: figAneuploidy(),
                alt: q('Lệch bội: hội chứng Down 3 NST 21, Edward 3 NST 18, Klinefelter XXY', 'Aneuploidy: Down 3 chr 21, Edward 3 chr 18, Klinefelter XXY'),
                text: q('Lệch bội đổi số NST ở vài cặp (Down 3 NST 21, Edward 3 NST 18, Klinefelter XXY).', 'Aneuploidy alters a few pairs (Down 3 chr 21, Edward 3 chr 18, Klinefelter XXY).')
              },
              {
                svg: figPolyploidy(),
                alt: q('Củ cải đường lưỡng bội 2n = 18 và tam bội 3n = 27', 'Diploid sugar beet 2n = 18 and triploid 3n = 27'),
                text: q('Đa bội tăng đều mọi cặp > 2n (củ cải đường 3n = 27, chuối 3n, lúa mì 6n, bông 4n).', 'Polyploidy multiplies all sets > 2n (3n = 27 sugar beet, 3n banana, 6n wheat, 4n cotton).')
              }
            ]
          },
          {
            type: 'callout',
            kind: 'tip',
            text: q(
              'Phân biệt lệch bội và đa bội: lệch bội chỉ thay đổi ở một hoặc vài cặp (ví dụ 2n + 1 = 47 ở người), còn đa bội tăng theo bội số nguyên ở mọi cặp (3n, 4n, 6n).',
              'Aneuploidy changes only one or a few pairs (e.g., 2n + 1 = 47 in humans), whereas polyploidy multiplies every set together (3n, 4n, 6n).'
            )
          },
          {
            type: 'check',
            question: {
              id: 'b9cm-c1',
              type: 'mcq',
              kind: 'explain',
              prompt: q(
                'Một NST có trình tự đoạn A-B-C-D-E bị biến đổi thành A-D-C-B-E. Đây là dạng đột biến cấu trúc nào?',
                'A chromosome with segments A-B-C-D-E changes into A-D-C-B-E. Which structural mutation is this?'
              ),
              options: [
                { text: q('Mất đoạn vì đoạn B đã biến mất khỏi vị trí ban đầu', 'Deletion because segment B disappeared from its starting spot'), feedback: q('Đoạn B vẫn còn trên NST, chỉ đổi vị trí do quay ngược 180°.', 'Segment B is still present; it simply reversed position by 180 degrees.') },
                { text: q('Lặp đoạn vì số lượng đoạn trên NST đã tăng lên gấp đôi', 'Duplication because the total segment count doubled'), feedback: q('Cả trước và sau vẫn có đúng 5 đoạn A, B, C, D, E.', 'Both before and after still contain exactly 5 segments A, B, C, D, E.') },
                { text: q('Đảo đoạn (B-C-D quay ngược thành D-C-B)', 'Inversion (B-C-D flipped into D-C-B)'), correct: true, feedback: q('Chính xác! Đảo đoạn không làm thay đổi số lượng đoạn mà chỉ đảo ngược trình tự.', 'Spot on! Inversion keeps the segment count unchanged while reversing their order.') },
                { text: q('Chuyển đoạn vì có thêm đoạn mới từ NST khác gắn vào', 'Translocation because a new segment from another chromosome attached'), feedback: q('Không có đoạn mới nào từ NST khác xuất hiện ở đây.', 'No segment from another chromosome was added here.') }
              ],
              explain: q('Đảo đoạn xảy ra khi một đoạn NST đứt ra, quay ngược 180° và nối lại, biến A-B-C-D-E thành A-D-C-B-E.', 'Inversion occurs when a segment breaks, rotates 180 degrees, and rejoins, turning A-B-C-D-E into A-D-C-B-E.')
            }
          },
          {
            type: 'check',
            question: {
              id: 'b9cm-c2',
              type: 'mcq',
              kind: 'explain',
              prompt: q(
                'Hội chứng Edward ở người có bộ NST 2n + 1 = 47 (thừa một chiếc ở cặp số 18) thuộc dạng đột biến nào?',
                'Edward syndrome in humans has 2n + 1 = 47 chromosomes (an extra chromosome 18). Which mutation category is this?'
              ),
              options: [
                { text: q('Đột biến đa bội vì tổng số NST đã lớn hơn bộ lưỡng bội 2n', 'Polyploidy because the total chromosome count exceeds 2n'), feedback: q('Đa bội phải tăng đều ở tất cả các cặp (3n = 69), không phải tăng ở riêng cặp số 18.', 'Polyploidy multiplies every pair (3n = 69), not just pair 18.') },
                { text: q('Đột biến lệch bội (tăng ở một cặp NST)', 'Aneuploidy (extra in one pair)'), correct: true, feedback: q('Đúng rồi! Thay đổi số lượng ở một hoặc một số cặp NST là đột biến lệch bội.', 'Right! Changing chromosome count in one or a few pairs is aneuploidy.') },
                { text: q('Đột biến lặp đoạn vì cặp số 18 có thêm một đoạn nhỏ lặp lại', 'Duplication because pair 18 repeated a short segment'), feedback: q('Hội chứng Edward thừa hẳn một chiếc NST số 18 (đột biến số lượng), không chỉ lặp một đoạn.', 'Edward syndrome adds an entire chromosome 18 (numerical), not just a segment.') },
                { text: q('Đột biến đảo đoạn xảy ra trong quá trình phiên mã mRNA', 'Inversion occurring during mRNA transcription'), feedback: q('Đột biến lệch bội liên quan đến số lượng NST trong phân bào, không phải phiên mã.', 'Aneuploidy involves chromosome counts during cell division, not transcription.') }
              ],
              explain: q('Lệch bội là biến đổi số lượng ở một hoặc một số cặp NST tương đồng, như Down (3 NST 21), Edward (3 NST 18) và Klinefelter (XXY).', 'Aneuploidy alters chromosome number in one or a few pairs, such as Down (3 chr 21), Edward (3 chr 18), and Klinefelter (XXY).')
            }
          }
        ]
      },
      summary: {
        figure: { svg: figSummary(), alt: q('Tóm tắt đột biến cấu trúc và số lượng NST', 'Summary of structural and numerical chromosome mutations') },
        keyPoints: [
          { svg: figStruct4(), alt: q('Bốn dạng đột biến cấu trúc NST', 'Four structural mutation types'), text: q('Cấu trúc gồm mất đoạn, lặp đoạn, đảo đoạn, chuyển đoạn.', 'Structural types are deletion, duplication, inversion, translocation.') },
          { svg: figStructEffect(), alt: q('Hội chứng mèo kêu và ung thư bạch cầu', 'Cri-du-chat and leukemia'), text: q('Đột biến cấu trúc dễ gây rối loạn nhưng tạo nguyên liệu tiến hoá.', 'Structural changes often harm balance yet fuel evolution.') },
          { svg: figAneuploidy(), alt: q('Hội chứng Down, Edward, Klinefelter', 'Down, Edward, Klinefelter syndromes'), text: q('Lệch bội thay đổi một vài cặp, như Down có 3 NST 21.', 'Aneuploidy alters a few pairs, like Down with 3 chr 21.') },
          { svg: figPolyploidy(), alt: q('Củ cải đường 2n = 18 và 3n = 27', 'Sugar beet 2n = 18 and 3n = 27'), text: q('Đa bội tăng đều mọi cặp (> 2n), nhiều lợi ích ở cây trồng.', 'Polyploidy multiplies all sets (> 2n), often useful in crops.') }
        ],
        links: [
          {
            lesson: 'b9-chromosomes-division',
            note: q('Rối loạn phân li NST trong giảm phân (Bài 43) là nguyên nhân chính tạo giao tử thừa/thiếu NST gây lệch bội.', 'Chromosome nondisjunction in meiosis (Lesson 43) creates extra/missing gametes causing aneuploidy.')
          },
          {
            lesson: 'b9-translation-mutation',
            note: q('Khác đột biến gene (Bài 41) chỉ đổi một vài cặp nucleotide, đột biến NST làm đổi hẳn đoạn lớn hoặc số lượng chiếc NST.', 'Unlike gene mutations (Lesson 41) altering base pairs, chromosome mutations change whole segments or chromosome counts.')
          }
        ]
      },
      practice: {
        questions: [
          {
            id: 'b9cm-p1',
            type: 'mcq',
            kind: 'connect',
            figure: { svg: figConnectGeneVsChrom(), alt: q('So sánh đột biến gene và đột biến nhiễm sắc thể', 'Comparing gene mutation and chromosome mutation') },
            prompt: q(
              'Liên hệ Bài 41 (Đột biến gene): điểm khác biệt cơ bản nhất giữa đột biến gene và đột biến nhiễm sắc thể là gì?',
              'Connecting to Lesson 41 (Gene mutation): what is the core difference between gene mutation and chromosome mutation?'
            ),
            options: [
              { text: q('Đột biến gene chỉ xảy ra ở động vật, còn đột biến NST chỉ xảy ra ở thực vật', 'Gene mutations happen only in animals, whereas chromosome mutations happen only in plants'), feedback: q('Cả hai loại đột biến đều xảy ra ở mọi nhóm sinh vật có cấu tạo tế bào.', 'Both mutation types occur across animals, plants, and other cellular organisms.') },
              { text: q('Đột biến gene đổi cặp nucleotide; NST đổi đoạn hay số chiếc', 'Gene alters base pairs; chromosome alters segments or counts'), correct: true, feedback: q('Chuẩn xác! Quy mô biến đổi ở mức NST lớn hơn rất nhiều so với một điểm trên phân tử DNA.', 'Exact! Chromosome-level changes affect far larger regions than single-gene base-pair changes.') },
              { text: q('Đột biến gene không bao giờ di truyền, còn đột biến NST luôn di truyền cho con', 'Gene mutations never inherit, while chromosome mutations always pass to offspring'), feedback: q('Cả hai đều là biến dị di truyền khi xảy ra ở tế bào sinh dục hoặc sinh sản sinh dưỡng.', 'Both are heritable when present in germ cells or vegetatively propagated tissues.') },
              { text: q('Đột biến NST luôn có lợi cho người, còn đột biến gene luôn gây tử vong', 'Chromosome mutations always help humans, while gene mutations are always lethal'), feedback: q('Đa số đột biến lệch bội và mất đoạn lớn ở người đều gây bệnh nặng.', 'Most human aneuploidies and large deletions cause serious disorders.') }
            ],
            explain: q('Đột biến gene biến đổi một hay vài cặp nucleotide trong một gene; đột biến NST biến đổi cấu trúc đoạn chứa nhiều gene hoặc số lượng NST.', 'Gene mutations alter a few base pairs within a gene; chromosome mutations alter multi-gene segments or entire chromosome numbers.')
          },
          {
            id: 'b9cm-p2',
            type: 'mcq',
            kind: 'find-error',
            prompt: q(
              'Bạn Lan viết vào vở: "Đột biến nhiễm sắc thể chỉ phát sinh khi cơ thể bị nhiễm phóng xạ, không bao giờ tự xảy ra trong tự nhiên." Câu nào chỉ ra đúng chỗ sai?',
              'Lan writes: "Chromosome mutations arise only from radiation exposure and never happen naturally." Which statement identifies the error?'
            ),
            options: [
              { text: q('Sai, đột biến NST còn phát sinh tự phát khi phân bào', 'Wrong, chromosome mutations also arise spontaneously'), correct: true, feedback: q('Chính xác! Tác nhân môi trường làm tăng tần số đột biến, nhưng đột biến tự phát vẫn tồn tại ở tần số thấp.', 'Correct! Environmental agents raise mutation rates, yet spontaneous errors also occur naturally.') },
              { text: q('Đúng, vì tế bào sống luôn phân chia chính xác tuyệt đối nếu không có phóng xạ', 'Right, because living cells always divide with zero errors unless hit by radiation'), feedback: q('Quá trình tái bản và phân li NST vẫn có tỉ lệ sai sót tự phát dù không có phóng xạ.', 'Replication and chromosome segregation still have a small spontaneous error rate.') },
              { text: q('Sai, vì phóng xạ không hề gây ra bất kì đột biến nhiễm sắc thể nào', 'Wrong, because radiation never causes any chromosome mutations'), feedback: q('Phóng xạ là tác nhân vật lí mạnh làm đứt gãy hoặc rối loạn phân li NST.', 'Radiation is a strong physical mutagen that breaks chromosomes or disrupts segregation.') },
              { text: q('Sai, vì đột biến NST chỉ do ăn uống thiếu vitamin tạo thành', 'Wrong, because chromosome mutations come solely from vitamin deficiency'), feedback: q('Thiếu vitamin không phải nguyên nhân trực tiếp gây đứt đoạn hay đổi số lượng NST.', 'Vitamin deficiency is not the direct cause of structural or numerical chromosome changes.') }
            ],
            explain: q('Đột biến NST có thể phát sinh tự phát do rối loạn trong tế bào hoặc do các tác nhân vật lí, hoá học, sinh học từ môi trường.', 'Chromosome mutations can arise spontaneously during cell processes or be induced by physical, chemical, or biological agents.')
          },
          {
            id: 'b9cm-p3',
            type: 'mcq',
            kind: 'compute',
            prompt: q(
              'Củ cải đường lưỡng bội có 2n = 18 nhiễm sắc thể. Một cây củ cải đường thể tam bội (3n) có bao nhiêu nhiễm sắc thể trong tế bào sinh dưỡng?',
              'Diploid sugar beet has 2n = 18 chromosomes. How many chromosomes does a triploid (3n) sugar beet body cell contain?'
            ),
            options: [
              { text: q('19 NST (tăng thêm 1 chiếc ở một cặp)', '19 chromosomes (adding 1 to one pair)'), feedback: q('2n + 1 = 19 là thể lệch bội (thể ba), không phải thể tam bội 3n.', '2n + 1 = 19 is aneuploid (trisomy), not triploid 3n.') },
              { text: q('27 NST (vì n = 9 nên 3n = 27)', '27 chromosomes (since n = 9, 3n = 27)'), correct: true, feedback: q('Chuẩn! Từ 2n = 18 suy ra n = 9, nên thể tam bội 3n có 3 × 9 = 27 NST.', 'Exact! From 2n = 18 we get n = 9, so 3n = 3 × 9 = 27 chromosomes.') },
              { text: q('36 NST (gấp đôi bộ 2n thành 4n)', '36 chromosomes (doubling 2n to 4n)'), feedback: q('36 là bộ tứ bội 4n, còn đề bài hỏi thể tam bội 3n.', '36 is tetraploid 4n, while the question asks for triploid 3n.') },
              { text: q('54 NST (nhân 3 lần bộ 2n)', '54 chromosomes (3 times 2n)'), feedback: q('54 = 6n là thể lục bội; tam bội là 3n chứ không phải 3 × 2n.', '54 = 6n is hexaploid; triploid is 3n, not 3 × 2n.') }
            ],
            explain: q('Với 2n = 18 thì bộ đơn bội n = 9, nên thể tam bội 3n có 3 × 9 = 27 NST (đúng ví dụ củ cải đường trong SGK).', 'With 2n = 18, n = 9, so a triploid 3n plant has 3 × 9 = 27 chromosomes (matching the textbook sugar beet example).')
          },
          {
            id: 'b9cm-p4',
            type: 'mcq',
            kind: 'what-if',
            prompt: q(
              'Nếu trong giảm phân tạo trứng ở người, cặp NST số 21 không phân li rồi trứng thừa đó thụ tinh với tinh trùng bình thường, hợp tử tạo thành sẽ có bao nhiêu NST?',
              'If chromosome pair 21 fails to separate during human egg meiosis and the extra-chromosome egg meets a normal sperm, how many chromosomes will the zygote have?'
            ),
            options: [
              { text: q('45 NST (thiếu một chiếc ở cặp số 21)', '45 chromosomes (missing one in pair 21)'), feedback: q('Trứng thừa mang 24 NST cộng tinh trùng bình thường 23 NST sẽ ra 47, không phải 45.', 'An egg with 24 chromosomes plus a normal 23-chromosome sperm gives 47, not 45.') },
              { text: q('46 NST vì tinh trùng sẽ tự bỏ đi một chiếc số 21 để bù lại', '46 chromosomes because the sperm drops one chromosome 21 to balance'), feedback: q('Tinh trùng không tự xoá NST khi thụ tinh.', 'Sperm do not delete a chromosome during fertilization.') },
              { text: q('47 NST (có 3 chiếc NST số 21, gây hội chứng Down)', '47 chromosomes (three copies of chromosome 21, causing Down syndrome)'), correct: true, feedback: q('Đúng vậy! 24 + 23 = 47 NST (2n + 1), là cơ chế phổ biến nhất gây hội chứng Down.', 'Yes! 24 + 23 = 47 chromosomes (2n + 1), the most common cause of Down syndrome.') },
              { text: q('69 NST (tăng gấp rưỡi toàn bộ 23 cặp NST)', '69 chromosomes (increasing all 23 pairs by half)'), feedback: q('Chỉ riêng cặp số 21 không phân li nên chỉ tăng 1 chiếc, tạo 47 NST.', 'Only pair 21 failed to separate, adding just 1 chromosome to reach 47.') }
            ],
            explain: q('Giao tử (n + 1 = 24) kết hợp giao tử bình thường (n = 23) tạo hợp tử 2n + 1 = 47 có 3 NST số 21 (hội chứng Down).', 'An n + 1 (24) gamete plus a normal n (23) gamete forms a 2n + 1 = 47 zygote with trisomy 21 (Down syndrome).')
          },
          {
            id: 'b9cm-p5',
            type: 'mcq',
            kind: 'explain',
            prompt: q(
              'Bệnh ung thư bạch cầu tuỷ cấp tính được SGK nhắc đến liên quan tới dạng đột biến cấu trúc nào?',
              'Which structural chromosome mutation is cited in the textbook as linked to acute myeloid leukemia?'
            ),
            options: [
              { text: q('Mất đoạn trên cánh ngắn của NST số 5', 'Deletion on the short arm of chromosome 5'), feedback: q('Mất đoạn cánh ngắn NST số 5 gây hội chứng mèo kêu (cri-du-chat).', 'Deletion on chromosome 5 causes cri-du-chat syndrome.') },
              { text: q('Lặp đoạn trên NST giới tính X giống ở ruồi giấm mắt dẹt', 'Duplication on the X chromosome like bar-eye fruit flies'), feedback: q('Đó là ví dụ lặp đoạn ở ruồi giấm, không phải ung thư bạch cầu ở người.', 'That is the fruit-fly duplication example, not human leukemia.') },
              { text: q('Chuyển đoạn giữa NST số 9 và NST số 22', 'Translocation between chromosome 9 and chromosome 22'), correct: true, feedback: q('Chính xác! Chuyển đoạn giữa hai NST không tương đồng số 9 và 22 là ví dụ điển hình trong SGK.', 'Correct! Translocation between non-homologous chromosomes 9 and 22 is the textbook example.') },
              { text: q('Đa bội hoá toàn bộ bộ NST lên mức 4n', 'Polyploidization of the entire chromosome set to 4n'), feedback: q('Đa bội thuộc nhóm đột biến số lượng, không phải đột biến cấu trúc.', 'Polyploidy is a numerical mutation, not a structural one.') }
            ],
            explain: q('SGK nêu hai ví dụ người: mất đoạn cánh ngắn NST số 5 (hội chứng mèo kêu) và chuyển đoạn giữa NST số 9 và 22 (ung thư bạch cầu).', 'The textbook gives two human cases: chromosome 5 deletion (cri-du-chat) and chromosome 9–22 translocation (leukemia).')
          },
          {
            id: 'b9cm-p6',
            type: 'mcq',
            kind: 'what-if',
            prompt: q(
              'Vì sao trong trồng trọt, người ta ưa chuộng giống cây đa bội (như dâu tằm hay củ cải đường 3n) khi thu hoạch thân, lá hoặc củ?',
              'Why do farmers favor polyploid crops (such as 3n mulberry or sugar beet) when harvesting stems, leaves, or roots?'
            ),
            options: [
              { text: q('Vì cây đa bội không cần ánh sáng mặt trời và nước tưới vẫn lớn nhanh', 'Because polyploid plants grow rapidly without sunlight or water'), feedback: q('Cây đa bội vẫn quang hợp và hút nước như mọi thực vật khác.', 'Polyploid plants still require sunlight and water like other plants.') },
              { text: q('Tế bào to, cơ quan sinh dưỡng lớn, chống chịu tốt', 'Larger cells, bigger organs, stronger resilience'), correct: true, feedback: q('Tuyệt vời! Cơ quan sinh dưỡng to và sinh trưởng mạnh giúp tăng năng suất thân, lá, củ.', 'Great! Larger vegetative organs and vigorous growth raise stem, leaf, and root yields.') },
              { text: q('Vì cây đa bội lẻ (3n) luôn tạo ra rất nhiều hạt chắc để làm giống vụ sau', 'Because odd polyploids (3n) always produce abundant fertile seeds for next season'), feedback: q('Cây đa bội lẻ (3n) thường bất thụ nên cho quả không hạt.', 'Odd polyploids (3n) are typically sterile and yield seedless fruit.') },
              { text: q('Vì cây đa bội có số NST ít hơn một nửa so với cây lưỡng bội 2n', 'Because polyploids have half as many chromosomes as 2n plants'), feedback: q('Cây đa bội có số bộ NST lớn hơn 2n (3n, 4n, 6n...), không phải ít hơn.', 'Polyploids have more chromosome sets than 2n (3n, 4n, 6n...), not fewer.') }
            ],
            explain: q('Thể đa bội ở thực vật có hàm lượng DNA tăng, tế bào lớn, cơ quan sinh dưỡng to, sinh trưởng nhanh và chống chịu tốt.', 'Plant polyploids have more DNA per cell, larger vegetative organs, faster growth, and better stress tolerance.')
          }
        ]
      },
      apply: {
        intro: q(
          'Vận dụng kiến thức về đột biến cấu trúc và số lượng NST vào thực tế nông nghiệp và nuôi trồng thuỷ sản.',
          'Apply structural and numerical chromosome mutations to farming and aquaculture.'
        ),
        mission: q(
          'Giải thích cơ sở khoa học của các giống cây trồng, vật nuôi đa bội và cách phân biệt tác động của đột biến NST.',
          'Explain the scientific basis of polyploid crops and aquaculture breeds and weigh chromosome mutation impacts.'
        ),
        questions: [
          {
            id: 'b9cm-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: q(
              'Trong nuôi trồng thuỷ sản, người ta tạo ra giống tôm sú tam bội (3n) có tốc độ lớn nhanh và năng suất cao. Cơ sở khoa học của giống tôm này là gì?',
              'In aquaculture, breeders produce triploid (3n) black tiger shrimp that grow faster with higher yield. What is their scientific basis?'
            ),
            options: [
              { text: q('Ứng dụng đột biến đa bội làm tăng số bộ NST từ 2n lên 3n', 'Applying polyploidy to raise the chromosome set from 2n to 3n'), correct: true, feedback: q('Chính xác! Tôm sú 3n là ví dụ thực tế trong SGK về ứng dụng thể đa bội trong chọn giống.', 'Right! Triploid black tiger shrimp is a textbook example of polyploidy in breeding.') },
              { text: q('Ứng dụng đột biến mất đoạn để xoá bớt một nửa số gene trên NST', 'Applying deletion to remove half the genes on each chromosome'), feedback: q('Mất đoạn lớn thường làm giảm sức sống, không tạo giống tôm 3n lớn nhanh.', 'Large deletions typically reduce viability rather than creating fast-growing 3n shrimp.') },
              { text: q('Ứng dụng đột biến lệch bội làm mất cặp NST giới tính', 'Applying aneuploidy to remove the sex chromosome pair'), feedback: q('Tôm sú 3n thuộc đột biến đa bội (tăng đều tất cả các cặp lên 3n), không phải lệch bội.', 'Triploid shrimp is polyploidy (all sets tripled to 3n), not aneuploidy.') },
              { text: q('Chiếu tia UV trực tiếp lên tôm trưởng thành trước khi thu hoạch', 'Exposing adult shrimp to UV light right before harvest'), feedback: q('Tạo thể tam bội thực hiện ở giai đoạn phôi/trứng thụ tinh, không phải chiếu UV lên tôm trưởng thành.', 'Triploidy is induced at the fertilized egg stage, not by shining UV on adults.') }
            ],
            explain: q('Ngoài thực vật (dưa hấu 3n, chuối 3n, lúa mì 6n, bông 4n), thể đa bội còn được ứng dụng ở một số loài thuỷ sản như tôm sú 3n.', 'Besides crops (3n watermelon, 3n banana, 6n wheat, 4n cotton), polyploidy is also used in aquaculture such as 3n tiger shrimp.')
          },
          {
            id: 'b9cm-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: q(
              'Một nhà vườn trồng giống chuối 3n không hạt muốn nhân rộng diện tích cho vụ tới. Vì sao nhà vườn phải tách chồi (nhân giống sinh dưỡng) thay vì gieo hạt?',
              'A grower raising seedless 3n bananas wants to expand next season. Why must they propagate via shoots (vegetative propagation) instead of sowing seeds?'
            ),
            options: [
              { text: q('Vì cây chuối 3n có hạt quá to nên không nảy mầm được trong đất ẩm', 'Because 3n banana seeds are too large to sprout in moist soil'), feedback: q('Chuối tam bội không tạo hạt hữu thụ bình thường, chứ không phải do hạt quá to.', 'Triploid bananas do not produce normal fertile seeds.') },
              { text: q('Thể 3n bất thụ, quả không hạt nên cần tách chồi', 'Triploids are sterile and seedless, needing shoots'), correct: true, feedback: q('Chuẩn xác! Chính sự bất thụ ở 3n tạo nên quả không hạt ngon ngọt, đồng thời đòi hỏi nhân giống bằng chồi.', 'Spot on! Sterility in 3n creates seedless fruit and makes shoot propagation necessary.') },
              { text: q('Vì tách chồi sẽ biến chuối 3n quay trở lại thành giống chuối rừng 2n có hạt', 'Because shoot propagation turns 3n bananas back into seeded 2n wild bananas'), feedback: q('Nhân giống sinh dưỡng giữ nguyên bộ NST 3n của cây mẹ.', 'Vegetative propagation preserves the mother plant’s 3n chromosome set.') },
              { text: q('Vì chuối là loài không bao giờ có nhiễm sắc thể trong tế bào thân', 'Because banana stem cells never contain chromosomes'), feedback: q('Mọi tế bào sinh dưỡng của cây chuối 3n đều có đầy đủ bộ NST 3n.', 'Every body cell of a 3n banana carries the full 3n chromosome set.') }
            ],
            explain: q('Thể tam bội (3n) có số bộ NST lẻ nên thường không tạo giao tử bình thường (quả không hạt); nhân giống sinh dưỡng giúp giữ nguyên đặc tính quý.', 'Odd polyploids (3n) rarely produce normal gametes (giving seedless fruit), so vegetative propagation keeps the valuable trait intact.')
          },
          {
            id: 'b9cm-a3',
            type: 'open',
            kind: 'real-world',
            prompt: q(
              'Em hãy nêu 1 ví dụ cho thấy đột biến NST gây hại ở người và 1 ví dụ cho thấy đột biến NST có lợi trong chọn giống cây trồng.',
              'Give 1 example of a harmful chromosome mutation in humans and 1 example of a beneficial chromosome mutation in crop breeding.'
            ),
            points: [
              q('Nêu 1 ví dụ gây hại ở người (Down thừa NST 21, mèo kêu mất đoạn NST 5).', 'Name 1 harmful human case (Down trisomy 21 or chr 5 deletion).'),
              q('Nêu 1 ví dụ có lợi ở cây trồng (dưa hấu/chuối 3n không hạt, lúa mì 6n).', 'Name 1 useful crop case (3n seedless watermelon/banana, 6n wheat).'),
              q('Giải thích ngắn vì sao cùng là đột biến NST nhưng tác động khác nhau.', 'Briefly explain why the same broad category can be harmful or useful.')
            ],
            model: q(
              'Ở người, thừa một NST số 21 (2n + 1 = 47) gây hội chứng Down do mất cân bằng hệ gene. Ngược lại, ở cây trồng, thể đa bội như dưa hấu 3n hoặc chuối 3n cho quả to, không hạt và năng suất cao, rất có ích trong chọn giống.',
              'In humans, an extra chromosome 21 (2n + 1 = 47) causes Down syndrome by disrupting gene balance. In crops, 3n watermelon or banana yields large seedless fruit with higher productivity.'
            ),
            explain: q('Đột biến lệch bội ở người gây mất cân bằng hệ gene, còn đa bội ở thực vật thường tăng kích thước cơ quan sinh dưỡng và năng suất.', 'Human aneuploidy disrupts gene balance, whereas plant polyploidy often boosts organ size and crop yield.')
          }
        ]
      },
      review: {
        cards: [
          { id: 'b9cm-r1', front: q('Đột biến nhiễm sắc thể gồm hai nhóm lớn nào?', 'What are the two major groups of chromosome mutations?'), back: q('Đột biến cấu trúc NST (mất, lặp, đảo, chuyển đoạn) và đột biến số lượng NST (lệch bội, đa bội).', 'Structural mutations (deletion, duplication, inversion, translocation) and numerical mutations (aneuploidy, polyploidy).') },
          { id: 'b9cm-r2', front: q('Mất đoạn và lặp đoạn khác nhau thế nào về số lượng gene?', 'How do deletion and duplication differ in gene count?'), back: q('Mất đoạn làm giảm số lượng gene trên NST; lặp đoạn làm tăng số bản sao của một đoạn gene.', 'Deletion reduces gene count on a chromosome; duplication increases copies of a gene segment.') },
          { id: 'b9cm-r3', front: q('Đảo đoạn có làm thay đổi số lượng đoạn trên NST không?', 'Does inversion change the number of segments on a chromosome?'), back: q('Không; đảo đoạn chỉ quay ngược 180° trình tự các đoạn gene trên NST đó.', 'No; inversion only rotates the order of gene segments by 180 degrees.') },
          { id: 'b9cm-r4', front: q('Nêu 2 ví dụ đột biến cấu trúc ở người trong SGK.', 'Name 2 human structural mutation examples from the textbook.'), back: q('Mất đoạn cánh ngắn NST số 5 gây hội chứng mèo kêu; chuyển đoạn giữa NST số 9 và 22 gây ung thư bạch cầu tuỷ cấp tính.', 'Short-arm deletion on chromosome 5 causes cri-du-chat; translocation between chromosomes 9 and 22 causes acute myeloid leukemia.') },
          { id: 'b9cm-r5', front: q('Phân biệt lệch bội và đa bội.', 'Distinguish aneuploidy from polyploidy.'), back: q('Lệch bội tăng/giảm NST ở một vài cặp (Down 3 NST 21, Edward 3 NST 18, Klinefelter XXY); đa bội tăng đều mọi cặp (> 2n: 3n, 4n, 6n).', 'Aneuploidy alters one or a few pairs (Down 3 chr 21, Edward 3 chr 18, Klinefelter XXY); polyploidy multiplies every set (> 2n: 3n, 4n, 6n).') },
          { id: 'b9cm-r6', front: q('Kể 3 giống đa bội có ích trong nông nghiệp và thuỷ sản.', 'Name 3 useful polyploid varieties in farming and aquaculture.'), back: q('Dưa hấu/chuối/nho 3n không hạt, củ cải đường 3n = 27, lúa mì 6n, bông 4n, tôm sú 3n lớn nhanh.', 'Seedless 3n watermelon/banana/grape, 3n = 27 sugar beet, 6n wheat, 4n cotton, and fast-growing 3n tiger shrimp.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
