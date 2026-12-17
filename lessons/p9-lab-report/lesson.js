(function (root) {
  'use strict';

  var KL = root.KL;
  var S = {
    wrap: function (inner, h) {
      return '<svg viewBox="0 0 400 ' + (h || 220) + '" xmlns="http://www.w3.org/2000/svg">' + inner + '</svg>';
    },
    rect: function (x, y, w, h, rx, fill, stroke, sw) {
      return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx || 8) + '" fill="' + fill + '" stroke="' + (stroke || 'none') + '" stroke-width="' + (sw || 1.5) + '"/>';
    },
    line: function (x1, y1, x2, y2, stroke, sw) {
      return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + stroke + '" stroke-width="' + (sw || 2) + '"/>';
    },
    t: function (x, y, vi, en, o) {
      o = o || {};
      return KL.svg.t(x, y, vi, en, {
        size: o.size || 19,
        weight: o.bold ? 700 : (o.weight || 500),
        fill: o.fill || '#0f172a',
        anchor: o.anchor || 'middle'
      });
    }
  };

  var svgHook = S.wrap(
    S.rect(10, 10, 380, 200, 14, '#f8fafc', '#cbd5e1', 1.5) +
    S.rect(24, 30, 162, 152, 12, '#fef2f2', '#dc2626', 2) +
    S.t(105, 72, 'Chỉ có Kết luận', 'Conclusion only', { bold: true, fill: '#991b1b', size: 19 }) +
    S.t(105, 126, 'Thiếu cách đo', 'No method', { fill: '#7f1d1d', size: 19 }) +
    S.rect(214, 30, 162, 152, 12, '#f0fdf4', '#16a34a', 2) +
    S.t(295, 72, 'Đủ 8 mục chuẩn', 'All 8 sections', { bold: true, fill: '#166534', size: 19 }) +
    S.t(295, 126, 'Kiểm chứng được', 'Verifiable', { fill: '#14532d', size: 19 })
  );

  var svgOptics = S.wrap(
    S.rect(8, 8, 384, 204, 14, '#f8fafc', '#cbd5e1', 1.5) +
    S.rect(20, 26, 172, 168, 10, '#eff6ff', '#2563eb', 2) +
    S.t(106, 62, 'Quang học', 'Optics', { bold: true, fill: '#1d4ed8', size: 19 }) +
    S.t(106, 108, 'Bản bán trụ', 'Semicircle', { size: 19 }) +
    S.t(106, 152, 'Laser, thấu kính', 'Laser, lenses', { size: 19 }) +
    S.rect(208, 26, 172, 168, 10, '#fefce8', '#ca8a04', 2) +
    S.t(294, 62, 'Điện từ', 'Electricity', { bold: true, fill: '#854d0e', size: 19 }) +
    S.t(294, 108, 'Điện kế 0 giữa', 'Galvanometer', { size: 19 }) +
    S.t(294, 152, 'Đồng hồ đa năng', 'Multimeter', { size: 19 })
  );

  var svgChem = S.wrap(
    S.rect(8, 8, 384, 204, 14, '#f8fafc', '#cbd5e1', 1.5) +
    S.rect(20, 26, 172, 168, 10, '#ecfdf5', '#059669', 2) +
    S.t(106, 62, 'Hoá & Sinh', 'Chem & Bio', { bold: true, fill: '#047857', size: 19 }) +
    S.t(106, 108, 'Bát sứ, phễu', 'Basin, funnel', { size: 19 }) +
    S.t(106, 152, 'Dầu soi 100x', '100x oil', { size: 19 }) +
    S.rect(208, 26, 172, 168, 10, '#fff7ed', '#ea580c', 2) +
    S.t(294, 62, 'Lọ tối màu', 'Dark glass', { bold: true, fill: '#c2410c', size: 19 }) +
    S.t(294, 108, 'KMnO4, AgNO3', 'KMnO4, AgNO3', { size: 19 }) +
    S.t(294, 152, 'Kín nắp, có nhãn', 'Sealed, labeled', { size: 19 })
  );

  var svgReport8 = S.wrap(
    S.rect(8, 8, 384, 204, 14, '#f8fafc', '#cbd5e1', 1.5) +
    S.rect(22, 26, 168, 72, 10, '#e0f2fe', '#0284c7', 1.8) +
    S.t(106, 56, '1–4: Mở & Cách', '1–4: Method', { bold: true, fill: '#0369a1', size: 19 }) +
    S.rect(210, 26, 168, 72, 10, '#dcfce7', '#16a34a', 1.8) +
    S.t(294, 56, '5–8: KQ & Nguồn', '5–8: Results', { bold: true, fill: '#15803d', size: 19 }) +
    S.line(190, 62, 210, 62, '#0284c7', 3) +
    S.rect(22, 120, 356, 74, 10, '#fef9c3', '#ca8a04', 1.8) +
    S.t(200, 152, 'Phương pháp → Kết quả → Thảo luận', 'Methods -> Results -> Discussion', { bold: true, fill: '#854d0e', size: 19 })
  );

  var svgPresent = S.wrap(
    S.rect(8, 8, 384, 204, 14, '#f8fafc', '#cbd5e1', 1.5) +
    S.rect(20, 28, 170, 164, 10, '#ede9fe', '#7c3aed', 2) +
    S.t(105, 62, 'Trình chiếu', 'Slideshow', { bold: true, fill: '#5b21b6', size: 19 }) +
    S.t(105, 108, '8 trang theo mạch', '8 slides', { size: 19 }) +
    S.t(105, 152, 'Có trang câu hỏi', 'Q&A slide', { size: 19 }) +
    S.rect(210, 28, 170, 164, 10, '#fce7f3', '#db2777', 2) +
    S.t(295, 62, 'Treo tường', 'Wall poster', { bold: true, fill: '#9d174d', size: 19 }) +
    S.t(295, 108, 'Cỡ A0 hoặc A1', 'A0 or A1', { size: 19 }) +
    S.t(295, 152, 'Ít chữ, rõ hình', 'Visual focus', { size: 19 })
  );

  var svgGalvano = S.wrap(
    S.rect(10, 10, 380, 200, 14, '#f8fafc', '#cbd5e1', 1.5) +
    '<circle cx="200" cy="118" r="68" fill="#ffffff" stroke="#334155" stroke-width="2.5"/>' +
    S.line(200, 118, 240, 76, '#dc2626', 3.5) +
    '<circle cx="200" cy="118" r="6" fill="#334155"/>' +
    S.t(200, 36, '0 ở giữa', 'Center 0', { bold: true, fill: '#1e3a8a', size: 19 }) +
    S.t(82, 114, 'Trái', 'Left', { fill: '#475569', size: 19 }) +
    S.t(318, 114, 'Phải', 'Right', { fill: '#dc2626', size: 19 })
  );

  var svgSummary = S.wrap(
    S.rect(8, 8, 384, 204, 14, '#f8fafc', '#cbd5e1', 1.5) +
    S.rect(18, 28, 114, 164, 10, '#dbeafe', '#2563eb', 2) +
    S.t(75, 72, 'Dụng cụ', 'Tools', { bold: true, fill: '#1d4ed8', size: 19 }) +
    S.t(75, 126, 'Đo & nhìn', 'Measure', { size: 19 }) +
    S.rect(143, 28, 114, 164, 10, '#ffedd5', '#ea580c', 2) +
    S.t(200, 72, 'Hoá chất', 'Chemicals', { bold: true, fill: '#c2410c', size: 19 }) +
    S.t(200, 126, 'An toàn', 'Safety', { size: 19 }) +
    S.rect(268, 28, 114, 164, 10, '#dcfce7', '#16a34a', 2) +
    S.t(325, 72, 'Báo cáo', 'Report', { bold: true, fill: '#15803d', size: 19 }) +
    S.t(325, 126, '8 mục rõ', '8 parts', { size: 19 })
  );

  var svgSafety = S.wrap(
    S.rect(8, 8, 384, 204, 14, '#fff7ed', '#ea580c', 2) +
    S.t(200, 62, 'An toàn phòng thực hành', 'Lab safety rules', { bold: true, fill: '#c2410c', size: 19 }) +
    S.t(200, 116, 'Tránh laser vào mắt', 'No laser in eyes', { size: 19 }) +
    S.t(200, 162, 'Đọc nhãn, tránh H2SO4 đặc', 'Read labels, H2SO4 care', { size: 19 })
  );

  var svgConnect = S.wrap(
    S.rect(8, 8, 384, 204, 14, '#f8fafc', '#cbd5e1', 1.5) +
    S.rect(18, 28, 162, 164, 10, '#e0f2fe', '#0284c7', 2) +
    S.t(99, 64, 'KHTN 6 (Bài 1–4)', 'Grade 6 (L1–4)', { bold: true, fill: '#0369a1', size: 19 }) +
    S.t(99, 112, 'Kính hiển vi', 'Microscope', { size: 19 }) +
    S.t(99, 154, 'An toàn cơ bản', 'Basic safety', { size: 19 }) +
    S.line(182, 110, 214, 110, '#0f172a', 3) +
    '<polygon points="218,110 206,103 206,117" fill="#0f172a"/>' +
    S.rect(220, 28, 162, 164, 10, '#dcfce7', '#16a34a', 2) +
    S.t(301, 64, 'KHTN 9 (Bài 1)', 'Grade 9 (L1)', { bold: true, fill: '#15803d', size: 19 }) +
    S.t(301, 112, 'Dầu soi 100x', '100x oil', { size: 19 }) +
    S.t(301, 154, 'Laser, H2SO4', 'Laser, H2SO4', { size: 19 })
  );

  KL.registerLesson({
    id: 'p9-lab-report',
    version: 1,
    minutes: 25,
    summary: {
      vi: 'Làm sao dùng đúng dụng cụ, giữ an toàn hoá chất và trình bày báo cáo khoa học thuyết phục?',
      en: 'How do you use lab tools safely and present a convincing scientific report?'
    },
    terms: [
      { vi: 'điện kế', en: 'galvanometer' },
      { vi: 'phễu chiết', en: 'separating funnel' },
      { vi: 'lưới tản nhiệt', en: 'wire gauze' },
      { vi: 'báo cáo treo tường', en: 'wall poster' }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'KHTN EduTech', verified: '2026-12-17', title: { vi: 'Dụng cụ, hoá chất, thuyết trình', en: 'Lab tools and presenting' }, url: 'https://www.youtube.com/watch?v=AoHI_9czRVc' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-17', title: { vi: 'Nhận biết dụng cụ, hoá chất', en: 'Identifying lab equipment' }, url: 'https://www.youtube.com/watch?v=mTN7ijVi8GQ' },
      { kind: 'video', lang: 'vi', source: 'Khoa học tự nhiên - KNTT', verified: '2026-12-17', title: { vi: 'Thuyết trình một vấn đề khoa học', en: 'Presenting a science topic' }, url: 'https://www.youtube.com/watch?v=6cMcUsoyaF4' },
      {
        kind: 'search',
        lang: 'en',
        source: 'YouTube',
        title: { vi: 'Dụng cụ và an toàn phòng thí nghiệm (tiếng Anh)', en: 'Middle school science lab equipment and safety' },
        url: 'https://www.youtube.com/results?search_query=middle+school+science+lab+equipment+and+safety+rules'
      },
      {
        kind: 'search',
        lang: 'en',
        source: 'YouTube',
        title: { vi: 'Viết báo cáo và làm poster khoa học (tiếng Anh)', en: 'How to write a scientific report and poster' },
        url: 'https://www.youtube.com/results?search_query=how+to+write+a+scientific+lab+report+and+science+poster'
      }
    ],
    steps: {
      hook: {
        scenario: {
          vi: 'Nhóm bạn đo góc khúc xạ qua bản bán trụ thuỷ tinh rồi nộp báo cáo chỉ gồm đúng một câu kết luận.',
          en: 'A group measures refraction through a glass semicircle and submits a report with only one conclusion sentence.'
        },
        prompt: {
          vi: 'Điểm yếu lớn nhất của bản báo cáo chỉ có một câu kết luận là gì?',
          en: 'What is the biggest weakness of a report containing only a conclusion sentence?'
        },
        figure: {
          svg: svgHook,
          alt: {
            vi: 'So sánh bản báo cáo chỉ có kết luận thiếu cách đo với bản báo cáo đủ 8 mục có thể kiểm chứng.',
            en: 'Comparison between a conclusion-only report lacking methods and a verifiable 8-section report.'
          }
        },
        options: [
          { text: { vi: 'Người đọc không có phương pháp và số liệu để kiểm chứng', en: 'Readers have no method or data to verify it' } },
          { text: { vi: 'Bài viết quá ngắn nên không đủ trang trình chiếu', en: 'The text is too short to fill all slides' } },
          { text: { vi: 'Kết luận luôn phải đặt trước phần giới thiệu', en: 'The conclusion must always precede the introduction' } }
        ],
        answer: 0,
        reveal: {
          vi: 'Báo cáo khoa học cần đủ 8 mục chuẩn, đặc biệt là Phương pháp và Kết quả, để người khác có thể kiểm chứng.',
          en: 'A science report needs all 8 standard sections, especially Methods and Results, so others can verify the work.'
        }
      },

      explore: {
        intro: {
          vi: 'Sắp xếp 8 mục của một bài báo cáo khoa học theo đúng thứ tự chuẩn trong SGK KHTN 9.',
          en: 'Arrange the 8 sections of a scientific report in the standard textbook order.'
        },
        widget: 'p9-lab-report/report-order',
        tasks: [
          {
            id: 'p9lr-t1',
            auto: true,
            text: { vi: 'Di chuyển ít nhất một mục báo cáo bằng nút Lên hoặc Xuống.', en: 'Move at least one report section with Up or Down.' }
          },
          {
            id: 'p9lr-t2',
            auto: true,
            text: { vi: 'Xếp đúng cả 8 mục từ Tiêu đề đến Tài liệu tham khảo.', en: 'Place all 8 sections from Title to References in order.' }
          },
          {
            id: 'p9lr-t3',
            text: { vi: 'Giải thích vì sao Phương pháp phải đứng trước Kết quả và Thảo luận.', en: 'Explain why Methods must come before Results and Discussion.' }
          }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            items: [
              {
                text: {
                  vi: 'Quang học dùng bản bán trụ, bảng chia độ, laser; điện từ dùng điện kế 0 giữa và đồng hồ đa năng.',
                  en: 'Optics uses a semicircle, protractor, and laser; electricity uses a center-zero galvanometer and multimeter.'
                },
                alt: {
                  vi: 'Nhóm dụng cụ quang học và điện từ trong phòng thực hành KHTN 9.',
                  en: 'Optics and electromagnetism lab tools in Science 9.'
                },
                svg: svgOptics
              },
              {
                text: {
                  vi: 'Hoá dùng bát sứ, phễu chiết, lưới tản nhiệt; soi 100x dùng dầu soi; KMnO4, AgNO3 đựng lọ tối màu.',
                  en: 'Chemistry uses basins, funnels, and gauze; 100x lenses use oil; KMnO4 and AgNO3 go in dark bottles.'
                },
                alt: {
                  vi: 'Nhóm dụng cụ hoá học, dầu soi kính hiển vi 100x và bảo quản hoá chất trong lọ tối màu.',
                  en: 'Chemistry tools, 100x immersion oil, and dark-bottle chemical storage.'
                },
                svg: svgChem
              }
            ]
          },
          {
            type: 'callout',
            kind: 'warning',
            text: {
              vi: 'An toàn phòng thực hành: không chiếu tia laser vào mắt; đọc kĩ nhãn trước khi lấy hoá chất; không tự ý trộn chất; thận trọng với H2SO4 đặc và nguồn nhiệt.',
              en: 'Lab safety: never aim a laser at eyes; read labels first; never mix chemicals freely; handle concentrated H2SO4 and heat sources carefully.'
            }
          },
          {
            type: 'check',
            question: {
              id: 'p9lr-c1',
              type: 'mcq',
              kind: 'explain',
              prompt: {
                vi: 'Vì sao dung dịch AgNO3 và KMnO4 được bảo quản trong lọ tối màu đặt ở chỗ tối?',
                en: 'Why are AgNO3 and KMnO4 stored in dark bottles kept away from light?'
              },
              explain: {
                vi: 'KMnO4 và AgNO3 dễ bị ánh sáng làm phân huỷ nên cần lọ tối màu để chắn sáng.',
                en: 'KMnO4 and AgNO3 decompose under light, so dark bottles protect them.'
              },
              options: [
                { text: { vi: 'Để hạn chế bị ánh sáng làm phân huỷ', en: 'To prevent light from decomposing them' }, correct: true, feedback: { vi: 'Chính xác! Hai hoá chất này rất nhạy sáng và dễ bị phân huỷ.', en: 'Correct! Both chemicals are light-sensitive and decompose easily.' } },
                { text: { vi: 'Để tăng tốc độ bay hơi của dung dịch trong lọ', en: 'To speed up evaporation of the solution inside' }, feedback: { vi: 'Lọ hoá chất luôn cần đậy kín nắp để tránh bay hơi và biến chất.', en: 'Chemical bottles stay tightly capped to prevent evaporation.' } },
                { text: { vi: 'Để dung dịch nóng lên nhanh hơn trước khi đun', en: 'To warm the solution faster before heating' }, feedback: { vi: 'Lọ tối màu dùng để chắn ánh sáng, không phải để làm nóng chất.', en: 'Dark glass blocks light rather than heating the substance.' } },
                { text: { vi: 'Để học sinh không nhìn thấy màu sắc bên trong', en: 'To hide the color of the chemical from students' }, feedback: { vi: 'Nhãn dán luôn ghi rõ tên chất; lọ tối chỉ nhằm chống phân huỷ.', en: 'Labels state the chemical clearly; dark glass prevents light decay.' } }
              ]
            }
          },
          {
            type: 'chain',
            items: [
              {
                text: {
                  vi: 'Báo cáo gồm 8 mục từ Tiêu đề, Phương pháp, Kết quả, Thảo luận đến Kết luận và Tài liệu tham khảo.',
                  en: 'Reports follow 8 sections from Title, Methods, Results, and Discussion to Conclusion and References.'
                },
                alt: {
                  vi: 'Sơ đồ 8 mục báo cáo khoa học với mạch Phương pháp đến Kết quả và Thảo luận.',
                  en: 'Diagram of the 8 science report sections from Methods to Results and Discussion.'
                },
                svg: svgReport8
              },
              {
                text: {
                  vi: 'Thuyết trình bằng bản trình chiếu 8 trang có trang câu hỏi hoặc báo cáo treo tường khổ A0, A1.',
                  en: 'Present with an 8-slide deck ending in Q&A, or a clear A0/A1 wall poster.'
                },
                alt: {
                  vi: 'So sánh hai hình thức thuyết trình: trình chiếu 8 trang và báo cáo treo tường A0 hoặc A1.',
                  en: 'Comparison of 8-slide presentation and A0/A1 wall poster.'
                },
                svg: svgPresent
              }
            ]
          },
          {
            type: 'check',
            question: {
              id: 'p9lr-c2',
              type: 'mcq',
              kind: 'predict',
              figure: {
                svg: svgGalvano,
                alt: {
                  vi: 'Mặt điện kế có vạch 0 ở chính giữa và kim đang lệch sang phải.',
                  en: 'Galvanometer dial with center zero and needle deflected to the right.'
                }
              },
              prompt: {
                vi: 'Vạch 0 nằm chính giữa thang đo của điện kế giúp người làm thí nghiệm nhận biết thêm điều gì?',
                en: 'What extra detail does the center-zero scale on a galvanometer reveal?'
              },
              explain: {
                vi: 'Kim lệch phải hay trái quanh vạch 0 cho biết chiều của dòng điện cảm ứng.',
                en: 'Left or right deflection from zero shows the direction of the induced current.'
              },
              options: [
                { text: { vi: 'Chiều của dòng điện cảm ứng qua hướng kim lệch', en: 'Direction of induced current from needle deflection' }, correct: true, feedback: { vi: 'Tuyệt vời! Kim lệch phải hay trái cho biết ngay chiều dòng điện vào chốt nào.', en: 'Great! Left or right deflection shows which terminal the current enters.' } },
                { text: { vi: 'Nhiệt độ của cuộn dây đồng trong mạch thí nghiệm', en: 'Temperature of the copper coil in the circuit' }, feedback: { vi: 'Điện kế chỉ phát hiện dòng điện yếu, không đo nhiệt độ dây dẫn.', en: 'A galvanometer detects weak current, not wire temperature.' } },
                { text: { vi: 'Khối lượng của nam châm đang đưa lại gần ống dây', en: 'Mass of the magnet moving near the coil' }, feedback: { vi: 'Độ lệch kim phụ thuộc vào dòng điện cảm ứng, không phụ thuộc khối lượng nam châm.', en: 'Deflection depends on induced current, not magnet mass.' } },
                { text: { vi: 'Điện trở của bóng đèn dây tóc đang mắc song song', en: 'Resistance of a filament bulb wired in parallel' }, feedback: { vi: 'Muốn đo điện trở ta dùng đồng hồ đo điện đa năng ở thang đo ohm.', en: 'To measure resistance, use a multimeter on its ohm range.' } }
              ]
            }
          }
        ]
      },

      summary: {
        links: [
          { lesson: 'p6-intro-safety', note: { vi: 'Quy tắc an toàn và cách dùng kính hiển vi đã học ở KHTN 6 vẫn dùng mỗi giờ thực hành lớp 9.', en: 'The safety rules and microscope skills from Grade 6 still apply in every Grade 9 practical.' } }
        ],
        figure: {
          svg: svgSummary,
          alt: {
            vi: 'Ba trụ cột Bài 1 KHTN 9: dụng cụ thí nghiệm, hoá chất an toàn và báo cáo 8 mục.',
            en: 'Three pillars of Lesson 1: lab tools, chemical safety, and 8-section reports.'
          }
        },
        keyPoints: [
          {
            text: { vi: 'Chọn đúng dụng cụ quang, điện, hoá, sinh cho từng thí nghiệm.', en: 'Match optics, electric, chem, and bio tools to each task.' },
            alt: { vi: 'Nhóm dụng cụ quang học và điện từ.', en: 'Optics and electromagnetism tools.' },
            svg: svgOptics
          },
          {
            text: { vi: 'Hoá chất đậy kín, dán nhãn; chất nhạy sáng đựng lọ tối màu.', en: 'Seal and label chemicals; store light-sensitive ones in dark bottles.' },
            alt: { vi: 'Dụng cụ hoá học và bảo quản lọ tối màu.', en: 'Chemistry tools and dark-bottle storage.' },
            svg: svgChem
          },
          {
            text: { vi: 'Không chiếu laser vào mắt; thận trọng H2SO4 đặc và nguồn nhiệt.', en: 'Never aim lasers at eyes; handle concentrated H2SO4 and heat safely.' },
            alt: { vi: 'Quy tắc an toàn phòng thực hành.', en: 'Lab safety rules card.' },
            svg: svgSafety
          },
          {
            text: { vi: 'Báo cáo đủ 8 mục; thuyết trình bằng 8 trang chiếu hoặc poster A0/A1.', en: 'Use 8 report sections; present with 8 slides or an A0/A1 poster.' },
            alt: { vi: 'Sơ đồ 8 mục báo cáo khoa học.', en: '8-section scientific report flow.' },
            svg: svgReport8
          }
        ],
      },

      practice: {
        questions: [
          {
            id: 'p9lr-p1',
            type: 'mcq',
            kind: 'explain',
            prompt: {
              vi: 'Khi đun chất lỏng trong cốc thuỷ tinh trên đèn cồn, đặt lưới tản nhiệt ở giữa để làm gì?',
              en: 'Why place wire gauze between an alcohol burner and a glass beaker when heating liquid?'
            },
            explain: {
              vi: 'Lưới tản nhiệt phân bố nhiệt đều khắp đáy cốc, hạn chế nứt vỡ thuỷ tinh.',
              en: 'Wire gauze spreads heat evenly across the beaker bottom to prevent cracking.'
            },
            options: [
              { text: { vi: 'Phân tán nhiệt đều, tránh nứt vỡ cốc', en: 'Spread heat evenly to prevent cracking' }, correct: true, feedback: { vi: 'Đúng rồi! Lưới tản nhiệt giúp đáy cốc nóng đều thay vì nóng cục bộ.', en: 'Right! Wire gauze spreads heat so the glass does not crack.' } },
              { text: { vi: 'Lọc cặn rắn khỏi chất lỏng đang đun trong cốc thuỷ tinh', en: 'Filter solid sediment out of the liquid being heated' }, feedback: { vi: 'Muốn lọc cặn rắn cần dùng phễu và giấy lọc, không phải lưới tản nhiệt.', en: 'Filtering solids requires a funnel and filter paper, not wire gauze.' } },
              { text: { vi: 'Giảm nhiệt độ sôi của nước xuống dưới mức bình thường', en: 'Lower the boiling point of water below its normal value' }, feedback: { vi: 'Lưới tản nhiệt chỉ phân bố nhiệt, không đổi nhiệt độ sôi của nước.', en: 'Wire gauze spreads heat without changing the boiling point.' } },
              { text: { vi: 'Tách riêng hai chất lỏng không tan vào nhau trong cốc', en: 'Separate two immiscible liquids inside the glass beaker' }, feedback: { vi: 'Tách hai chất lỏng không tan vào nhau cần dùng phễu chiết.', en: 'Separating two immiscible liquids requires a separating funnel.' } }
            ]
          },
          {
            id: 'p9lr-p2',
            type: 'mcq',
            kind: 'find-error',
            prompt: {
              vi: 'Bạn An nói: "Dung dịch trong suốt không màu giống nước nên chắc chắn an toàn, không cần xem nhãn." Lỗi sai ở đâu?',
              en: 'An says: "A clear colorless liquid looks like water, so it is safe without reading the label." What is wrong?'
            },
            explain: {
              vi: 'Nhiều acid, base ăn mòn như H2SO4 đặc, HCl, NaOH cũng không màu; luôn phải đọc nhãn.',
              en: 'Many corrosive acids and bases like H2SO4, HCl, and NaOH are colorless; always read labels.'
            },
            options: [
              { text: { vi: 'Nhiều acid, base nguy hiểm như H2SO4, HCl, NaOH cũng không màu', en: 'Hazardous acids and bases like H2SO4, HCl, NaOH are also colorless' }, correct: true, feedback: { vi: 'Chuẩn xác! Không bao giờ đoán tính an toàn của hoá chất bằng màu sắc.', en: 'Spot on! Never judge chemical safety by color or clarity.' } },
              { text: { vi: 'Mọi hoá chất nguy hiểm trong phòng thí nghiệm đều có màu tím đậm rất dễ thấy', en: 'Every dangerous lab chemical has an obvious deep purple color' }, feedback: { vi: 'Chỉ một số chất như KMnO4 có màu tím; nhiều chất độc hại hoàn toàn không màu.', en: 'Only some chemicals like KMnO4 are purple; many hazards are colorless.' } },
              { text: { vi: 'Chỉ cần ghé sát mũi ngửi trực tiếp miệng lọ là biết ngay chất có độc hay không', en: 'Sniffing directly over the bottle mouth immediately tells if it is toxic' }, feedback: { vi: 'Tuyệt đối không ngửi trực tiếp miệng lọ hoá chất vì hơi độc có thể gây hại.', en: 'Never sniff directly over a chemical bottle because fumes can injure you.' } },
              { text: { vi: 'Hoá chất trong suốt không màu chỉ cần dán nhãn khi đựng trong lọ tối màu', en: 'Colorless liquids only need labels when stored inside dark glass bottles' }, feedback: { vi: 'Mọi chai lọ hoá chất đều bắt buộc có nắp đậy kín và dán nhãn rõ ràng.', en: 'Every chemical bottle must be capped and clearly labeled.' } }
            ]
          },
          {
            id: 'p9lr-p3',
            type: 'mcq',
            kind: 'what-if',
            prompt: {
              vi: 'Điều gì xảy ra nếu một bài báo cáo nghiên cứu bỏ hẳn mục Phương pháp?',
              en: 'What happens if a research report completely omits the Methods section?'
            },
            explain: {
              vi: 'Thiếu Phương pháp khiến người đọc không thể lặp lại thí nghiệm để kiểm chứng kết quả.',
              en: 'Without Methods, others cannot repeat the experiment to verify the findings.'
            },
            options: [
              { text: { vi: 'Người khác không thể lặp lại để kiểm chứng', en: 'Others cannot repeat it to verify results' }, correct: true, feedback: { vi: 'Chính xác! Tính kiểm chứng khoa học đòi hỏi nêu rõ dụng cụ và cách tiến hành.', en: 'Exactly! Scientific verification requires stating tools and steps clearly.' } },
              { text: { vi: 'Bài báo cáo sẽ không thể đặt được tiêu đề ngắn gọn ở trang đầu', en: 'The report can no longer have a concise title on page one' }, feedback: { vi: 'Tiêu đề vẫn đặt được, nhưng dữ liệu mất độ tin cậy vì thiếu cách thu thập.', en: 'A title is still possible, yet data loses credibility without methods.' } },
              { text: { vi: 'Tất cả số liệu trong bảng kết quả tự động bị sai số học hoàn toàn', en: 'Every number in the results table automatically becomes arithmetically wrong' }, feedback: { vi: 'Số liệu có thể đúng, nhưng người đọc không biết chúng được đo bằng cách nào.', en: 'Numbers might be fine, yet readers cannot tell how they were measured.' } },
              { text: { vi: 'Báo cáo không được phép liệt kê tài liệu tham khảo ở cuối bài', en: 'The report is forbidden from listing references at the end' }, feedback: { vi: 'Tài liệu tham khảo vẫn có thể ghi, nhưng thiếu phương pháp làm đứt mạch logic.', en: 'References can still appear, but omitting methods breaks scientific logic.' } }
            ]
          },
          {
            id: 'p9lr-p4',
            type: 'mcq',
            kind: 'predict',
            prompt: {
              vi: 'Khi dùng kính hiển vi quan sát tiêu bản nhiễm sắc thể ở độ phóng đại lớn 100x, vì sao cần nhỏ dầu soi kính hiển vi?',
              en: 'When viewing chromosomes under a microscope at 100x, why add immersion oil?'
            },
            explain: {
              vi: 'Dầu soi kính hiển vi trong suốt, chiết suất cao giúp nhìn rõ các vật rất nhỏ ở 100x.',
              en: 'Clear, high-refractive-index immersion oil sharpens very small specimens at 100x.'
            },
            options: [
              { text: { vi: 'Dầu trong suốt, chiết suất cao làm ảnh rõ nét', en: 'Clear high-index oil sharpens the tiny image' }, correct: true, feedback: { vi: 'Đúng! Dầu soi kính hiển vi giúp giảm thất thoát ánh sáng và nhìn rõ mẫu rất nhỏ.', en: 'Correct! Immersion oil improves light focus so tiny structures look sharp.' } },
              { text: { vi: 'Dầu nhuộm màu tím đậm cho các nhiễm sắc thể trên tiêu bản cố định', en: 'The oil stains the chromosomes deep purple on the fixed slide' }, feedback: { vi: 'Dầu soi kính hiển vi trong suốt, không phải thuốc nhuộm màu.', en: 'Immersion oil is transparent, not a dye or stain.' } },
              { text: { vi: 'Dầu làm tiêu bản nóng lên để tế bào tiếp tục phân chia nhanh hơn', en: 'The oil warms the slide so the cells keep dividing faster' }, feedback: { vi: 'Tiêu bản NST là tiêu bản cố định, tế bào không còn phân chia nữa.', en: 'Chromosome slides are fixed specimens and no longer divide.' } },
              { text: { vi: 'Dầu thay thế hoàn toàn đèn chiếu sáng dưới bàn kính hiển vi', en: 'The oil completely replaces the light lamp under the microscope stage' }, feedback: { vi: 'Kính hiển vi vẫn cần nguồn sáng; dầu chỉ hỗ trợ đường truyền ánh sáng.', en: 'The microscope still needs light; oil only improves light transmission.' } }
            ]
          },
          {
            id: 'p9lr-p5',
            type: 'mcq',
            kind: 'find-error',
            prompt: {
              vi: 'Một nhóm làm báo cáo treo tường cỡ A1: nền đỏ rực, chữ cam nhỏ dày đặc toàn trang và không có biểu đồ. Lỗi chính là gì?',
              en: 'A team makes an A1 wall poster with bright red background, tiny dense orange text, and no charts. What is the main flaw?'
            },
            explain: {
              vi: 'Poster cần nền dịu tương phản tốt với chữ, ít chữ và truyền đạt thông điệp qua hình ảnh, đồ thị.',
              en: 'Posters need calm backgrounds, clear contrast, brief text, and visuals or graphs.'
            },
            options: [
              { text: { vi: 'Nền quá rực, chữ khó đọc, thiếu hình và đồ thị', en: 'Loud background, unreadable dense text, no visuals' }, correct: true, feedback: { vi: 'Chuẩn! Poster cần nền dịu, chữ tương phản rõ, ít chữ và giàu hình ảnh, đồ thị.', en: 'Right! Posters need calm backgrounds, strong contrast, brief text, and visuals.' } },
              { text: { vi: 'Khổ giấy A1 không thuộc kích thước tiêu chuẩn của báo cáo treo tường', en: 'A1 paper is not a standard size for a scientific wall poster' }, feedback: { vi: 'SGK nêu kích thước tiêu chuẩn của báo cáo treo tường là A0 hoặc A1.', en: 'The textbook states A0 and A1 are both standard wall poster sizes.' } },
              { text: { vi: 'Báo cáo treo tường không được phép chia thành các khu vực riêng biệt', en: 'A wall poster is not allowed to divide content into separate sections' }, feedback: { vi: 'Poster cần chia khu vực rõ ràng: giới thiệu, phương pháp, kết quả, thảo luận, kết luận.', en: 'Posters should divide clearly into intro, methods, results, discussion, and conclusion.' } },
              { text: { vi: 'Phần tài liệu tham khảo bắt buộc dùng cỡ chữ to nhất trên toàn trang giấy', en: 'The references section must use the largest font across the whole page' }, feedback: { vi: 'Tiêu đề mới dùng chữ to nhất; tài liệu tham khảo có thể dùng chữ nhỏ hơn.', en: 'The title is largest; references may use smaller text to save space.' } }
            ]
          },
          {
            id: 'p9lr-p6',
            type: 'mcq',
            kind: 'explain',
            prompt: {
              vi: 'Trong cấu trúc 8 mục chuẩn của bài báo cáo khoa học, hai mục nào đứng nối tiếp ngay sau mục Phương pháp?',
              en: 'In the standard 8-section scientific report, which two sections immediately follow Methods?'
            },
            explain: {
              vi: 'Thứ tự 8 mục chuẩn: Tiêu đề, Tóm tắt, Giới thiệu, Phương pháp, Kết quả, Thảo luận, Kết luận, Tài liệu tham khảo.',
              en: 'Standard order: Title, Abstract, Introduction, Methods, Results, Discussion, Conclusion, References.'
            },
            options: [
              { text: { vi: 'Kết quả rồi đến Thảo luận', en: 'Results followed by Discussion' }, correct: true, feedback: { vi: 'Rất tốt! Sau khi nêu cách làm (Phương pháp), ta trình bày Kết quả rồi Thảo luận ý nghĩa.', en: 'Well done! After Methods come Results, then Discussion of what they mean.' } },
              { text: { vi: 'Tóm tắt rồi đến Giới thiệu', en: 'Abstract followed by Introduction' }, feedback: { vi: 'Tóm tắt và Giới thiệu đứng trước Phương pháp, không đứng sau.', en: 'Abstract and Introduction come before Methods, not after.' } },
              { text: { vi: 'Kết luận rồi đến Tài liệu tham khảo', en: 'Conclusion followed by References' }, feedback: { vi: 'Kết luận và Tài liệu tham khảo ở cuối, sau khi đã có Kết quả và Thảo luận.', en: 'Conclusion and References come last, after Results and Discussion.' } },
              { text: { vi: 'Tiêu đề rồi đến Kết luận', en: 'Title followed by Conclusion' }, feedback: { vi: 'Tiêu đề là mục 1 ở đầu bài; giữa Phương pháp và Kết luận còn Kết quả và Thảo luận.', en: 'Title is section 1; Results and Discussion sit between Methods and Conclusion.' } }
            ]
          },
          {
            id: 'p9lr-k1',
            type: 'mcq',
            kind: 'connect',
            figure: {
              svg: svgConnect,
              alt: {
                vi: 'Sơ đồ nối kiến thức an toàn phòng thực hành và kính hiển vi từ KHTN 6 (Bài 1–4) lên KHTN 9 (Bài 1).',
                en: 'Diagram connecting lab safety and microscope skills from Grade 6 (Lessons 1–4) to Grade 9 (Lesson 1).'
              }
            },
            prompt: {
              vi: 'Liên hệ bài Giới thiệu KHTN, an toàn và kính hiển vi (KHTN 6): khi lên lớp 9 làm thí nghiệm có laser và H2SO4 đặc, quy tắc nào từ lớp 6 vẫn phải giữ nguyên đầu tiên?',
              en: 'Connecting to Grade 6 Lab Safety and Microscopes: in Grade 9 labs with lasers and concentrated H2SO4, which Grade 6 rule still comes first?'
            },
            explain: {
              vi: 'Quy tắc an toàn cốt lõi từ KHTN 6 luôn áp dụng lên lớp 9: đọc kĩ nhãn, mặc đồ bảo hộ và tuân theo hướng dẫn giáo viên.',
              en: 'Core Grade 6 safety rules still apply in Grade 9: read labels, wear protection, and follow teacher instructions.'
            },
            options: [
              { text: { vi: 'Đọc kĩ nhãn, mang đồ bảo hộ và làm đúng hướng dẫn giáo viên', en: 'Read labels, wear safety gear, and follow teacher instructions' }, correct: true, feedback: { vi: 'Chuẩn xác! Nguyên tắc an toàn từ KHTN 6 là nền tảng khi dùng hoá chất mạnh và tia laser ở lớp 9.', en: 'Right! Grade 6 safety habits remain essential with strong chemicals and lasers in Grade 9.' } },
              { text: { vi: 'Lớp 9 đã quen phòng thí nghiệm nên được tự ý trộn hoá chất để thử', en: 'Grade 9 students know the lab well enough to mix chemicals freely' }, feedback: { vi: 'Ở mọi lớp học đều tuyệt đối không tự ý trộn hoá chất vì có thể gây bỏng hoặc nổ.', en: 'At every grade, never mix chemicals freely because burns or explosions can happen.' } },
              { text: { vi: 'Chỉ cần giữ an toàn khi soi kính hiển vi, không cần đọc nhãn lọ', en: 'Safety only matters with microscopes, not when reading bottle labels' }, feedback: { vi: 'Đọc kĩ nhãn lọ hoá chất trước khi lấy là quy tắc bắt buộc ở cả lớp 6 và lớp 9.', en: 'Reading chemical labels before use is mandatory in both Grade 6 and Grade 9.' } },
              { text: { vi: 'Có thể nhìn thẳng vào tia laser vì cường độ nhỏ hơn kính hiển vi', en: 'It is safe to look straight into a laser beam during optics labs' }, feedback: { vi: 'Tuyệt đối không chiếu tia laser vào mắt vì có thể gây tổn thương thị giác.', en: 'Never shine a laser into eyes as it can damage vision.' } }
            ]
          }
        ]
      },

      apply: {
        intro: {
          vi: 'Vận dụng hiểu biết về dụng cụ, hoá chất và thuyết trình vào các tình huống thực tế ở trường.',
          en: 'Apply your knowledge of lab tools, chemicals, and presentations to real school scenarios.'
        },
        questions: [
          {
            id: 'p9lr-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Nhóm em cần tách lớp dầu ăn nổi trên nước trong giờ thực hành và đo góc khúc xạ tia sáng. Cặp dụng cụ nào phù hợp?',
              en: 'Your team must separate floating oil from water and measure a refraction angle. Which pair of tools fits?'
            },
            explain: {
              vi: 'Phễu chiết tách hai chất lỏng không trộn lẫn; bản bán trụ kèm bảng chia độ đo góc khúc xạ.',
              en: 'A separating funnel splits immiscible liquids; a glass semicircle with protractor measures refraction.'
            },
            options: [
              { text: { vi: 'Phễu chiết và bản bán trụ kèm bảng chia độ', en: 'Separating funnel and semicircle with protractor' }, correct: true, feedback: { vi: 'Hợp lí! Phễu chiết tách dầu với nước; bản bán trụ và bảng chia độ đo góc khúc xạ.', en: 'Great match! Separating funnels split oil and water; semicircle and protractor measure refraction.' } },
              { text: { vi: 'Bát sứ chịu nhiệt và điện kế có vạch 0 nằm giữa thang đo', en: 'Heat-resistant porcelain basin and center-zero galvanometer' }, feedback: { vi: 'Bát sứ dùng đun hoặc cô đặc chất, còn điện kế phát hiện dòng cảm ứng.', en: 'Porcelain basins are for heating, and galvanometers detect induced current.' } },
              { text: { vi: 'Lưới tản nhiệt và cuộn dây dẫn gắn hai đèn LED ngược cực', en: 'Wire gauze and wire coil with two opposite LEDs' }, feedback: { vi: 'Hai dụng cụ này dùng để đun thuỷ tinh an toàn và phát hiện dòng cảm ứng.', en: 'Those are for safe heating and detecting induced current.' } },
              { text: { vi: 'Dầu soi kính hiển vi 100x và đồng hồ đo điện đa năng', en: '100x microscope immersion oil and digital multimeter' }, feedback: { vi: 'Dầu soi dùng cho kính hiển vi 100x, còn đồng hồ đa năng đo mạch điện.', en: 'Immersion oil is for 100x microscopy, and multimeters measure circuits.' } }
            ]
          },
          {
            id: 'p9lr-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Khi trình bày dự án khảo sát an toàn thực phẩm trước cả lớp bằng phần mềm trình chiếu, trang cuối cùng (trang 8) nên dành cho nội dung gì?',
              en: 'When presenting a local food-safety survey to your class using slides, what belongs on the final slide (slide 8)?'
            },
            explain: {
              vi: 'Cấu trúc trình chiếu 8 trang kết thúc bằng Trang câu hỏi để trao đổi với người nghe.',
              en: 'The 8-slide structure ends with a Questions slide to engage the audience.'
            },
            options: [
              { text: { vi: 'Trang câu hỏi để mời lớp trao đổi', en: 'A questions slide for class discussion' }, correct: true, feedback: { vi: 'Chính xác! Theo cấu trúc 8 trang SGK, trang cuối là Trang câu hỏi để tương tác.', en: 'Correct! In the 8-slide layout, the final slide invites audience questions.' } },
              { text: { vi: 'Chép toàn bộ bảng phiếu hỏi thô của mọi hộ gia đình đã khảo sát', en: 'Copy every raw household survey form onto the final slide' }, feedback: { vi: 'Dữ liệu thô quá dài cho trang chiếu; chỉ nên tóm tắt bằng biểu đồ ở trang Kết quả.', en: 'Raw forms overwhelm a slide; summarize them in charts on the Results slide.' } },
              { text: { vi: 'Ghi mới lại mục tiêu nghiên cứu chưa từng nhắc tới từ đầu bài', en: 'Introduce brand-new research goals never mentioned earlier' }, feedback: { vi: 'Mục tiêu nghiên cứu nằm ở trang 3 ngay sau phần giới thiệu.', en: 'Research goals belong on slide 3 right after the introduction.' } },
              { text: { vi: 'Chèn thật nhiều hiệu ứng chuyển chữ che kín biểu đồ số liệu', en: 'Add heavy text animations covering up all the data charts' }, feedback: { vi: 'Hiệu ứng rối mắt làm giảm sự tập trung vào nội dung khoa học.', en: 'Distracting animations pull attention away from the science.' } }
            ]
          },
          {
            id: 'p9lr-a3',
            type: 'open',
            kind: 'real-world',
            prompt: {
              vi: 'So sánh nhanh một điểm mạnh của thuyết trình trình chiếu và một điểm mạnh của báo cáo treo tường (poster) khi báo cáo ở hội khoa học trường.',
              en: 'Compare one strength of a slideshow and one strength of a wall poster at a school science fair.'
            },
            explain: {
              vi: 'Mỗi hình thức phù hợp một bối cảnh trình bày khác nhau.',
              en: 'Each format fits a different presentation setting.'
            },
            points: [
              { vi: 'Trình chiếu dẫn dắt theo từng trang, dễ nói trước đông người.', en: 'Slideshows guide a large audience step by step.' },
              { vi: 'Báo cáo treo tường A0/A1 giúp người xem tự đọc, quan sát biểu đồ lâu hơn.', en: 'An A0/A1 poster lets viewers inspect charts at their own pace.' }
            ],
            model: {
              vi: 'Trình chiếu giúp người nói dẫn dắt cả hội trường theo mạch 8 trang và dễ chèn câu hỏi tương tác. Báo cáo treo tường (A0/A1) trưng bày trực quan toàn bộ phương pháp và đồ thị để nhiều người tự xem và trao đổi trực tiếp bất cứ lúc nào.',
              en: 'A slideshow guides a whole room through 8 ordered slides and ends with live Q&A. A wall poster (A0/A1) displays methods and graphs all at once so visitors can read and discuss with the author anytime.'
            }
          }
        ]
      },

      review: {
        cards: [
          {
            id: 'p9lr-r1',
            front: { vi: 'Bản bán trụ & bảng chia độ', en: 'Glass semicircle & protractor' },
            back: { vi: 'Đo góc tới, góc khúc xạ, góc phản xạ ánh sáng.', en: 'Measure incidence, refraction, and reflection angles.' }
          },
          {
            id: 'p9lr-r2',
            front: { vi: 'Điện kế (vạch 0 ở giữa)', en: 'Center-zero galvanometer' },
            back: { vi: 'Phát hiện dòng điện cảm ứng và nhận biết chiều dòng điện.', en: 'Detects induced current and shows its direction.' }
          },
          {
            id: 'p9lr-r3',
            front: { vi: 'Bát sứ, phễu chiết, lưới tản nhiệt', en: 'Porcelain basin, funnel, gauze' },
            back: { vi: 'Đun nóng chất rắn, tách chất lỏng chiết, phân tán nhiệt khi đốt.', en: 'Heat solids, separate immiscible liquids, spread burner heat.' }
          },
          {
            id: 'p9lr-r4',
            front: { vi: 'Bảo quản KMnO4, AgNO3', en: 'Storing KMnO4 and AgNO3' },
            back: { vi: 'Đựng trong lọ tối màu, đậy kín, dán nhãn, tránh ánh sáng.', en: 'Keep in sealed, labeled dark bottles away from light.' }
          },
          {
            id: 'p9lr-r5',
            front: { vi: '8 mục báo cáo khoa học', en: '8 science report sections' },
            back: { vi: 'Tiêu đề, Tóm tắt, Giới thiệu, Phương pháp, Kết quả, Thảo luận, Kết luận, Tài liệu tham khảo.', en: 'Title, Abstract, Intro, Methods, Results, Discussion, Conclusion, References.' }
          },
          {
            id: 'p9lr-r6',
            front: { vi: 'Báo cáo treo tường (Poster)', en: 'Wall poster' },
            back: { vi: 'Khổ A0 hoặc A1, nền dịu tương phản tốt, ít chữ, giàu hình và đồ thị.', en: 'A0 or A1 size, clear contrast, concise text, strong visuals.' }
          }
        ]
      }
    }
  });
})(typeof window === 'undefined' ? globalThis : window);
