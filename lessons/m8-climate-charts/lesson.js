/* Lesson: m8-climate-charts — Đọc biểu đồ khí hậu: Hà Nội và Thành phố Hồ Chí Minh (Toán 8 KNTT tập 1 · Hoạt động trải nghiệm).
 * Data: World Meteorological Organization, World Weather Information Service, pages "Hanoi" and "Ho Chi Minh City"
 * (https://worldweather.wmo.int/en/city.html?cityId=308 and cityId=309), averages 1991–2020. The table lives in widgets.js;
 * all charts and tables here are drawn from it. */
(function (root) {
  'use strict';
  var D = root.KL.widgets['m8-climate-charts/two-axes'].model;

  var picHook = D.totals('WMO, trung bình 1991–2020', 'WMO, averages 1991–2020');
  var picTotals = D.totals('hơn kém nhau 25 mm', '25 mm apart');
  var picBars = D.combo('hn', { line: false, right: false, hi: 7, guide: 'rain' });
  var picLine = D.combo('hn', { bars: false, left: false, hi: 11, guide: 'temp' });
  var picBoth = D.combo('hn');
  var picPair = D.pair(400, 400);
  var sum678 = function (c) { return (D.read(c, 6, 'rain') + D.read(c, 7, 'rain') + D.read(c, 8, 'rain')) / D.total(c); };

  root.KL.registerLesson({
    id: 'm8-climate-charts',
    version: 1,
    minutes: 30,
    summary: {
      vi: 'Hà Nội và TP.HCM mưa cả năm gần bằng nhau, vậy khí hậu có giống nhau không? Con đọc cột, đường và hai trục để trả lời.',
      en: 'Hanoi and Ho Chi Minh City get almost the same rain in a year. Is their climate the same? Read bars, lines and two axes to find out.'
    },
    terms: [
      { vi: 'biểu đồ kết hợp', en: 'combined chart', note: { vi: 'Cột và đường vẽ chung một hình.', en: 'Bars and a line drawn in one picture.' } },
      { vi: 'trục đứng', en: 'vertical axis' },
      { vi: 'thang của trục', en: 'scale of an axis', note: { vi: 'Mỗi khoảng trên trục ứng với bao nhiêu đơn vị.', en: 'How many units each space on the axis stands for.' } },
      { vi: 'lượng mưa', en: 'rainfall' },
      { vi: 'nhiệt độ cao nhất trong ngày', en: 'daily maximum temperature' },
      { vi: 'Thành phố Hồ Chí Minh (TP.HCM)', en: 'Ho Chi Minh City (HCMC)' }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Tech12h - Kênh học tập tốt nhất', verified: '2026-12-26', title: { vi: 'Bài giảng vẽ và phân tích biểu đồ khí hậu, Địa lí 8', en: 'Lesson on drawing and analysing climate charts (in Vietnamese)' }, url: 'https://www.youtube.com/watch?v=OhshdR17AVU' },
      { kind: 'video', lang: 'vi', source: 'Lớp học', verified: '2026-12-26', title: { vi: 'Vẽ và phân tích biểu đồ khí hậu trạm Láng, Hà Nội', en: 'The climate chart of Lang station, Hanoi (in Vietnamese)' }, url: 'https://www.youtube.com/watch?v=nRj0PE_uiAI' },
      { kind: 'search', lang: 'vi', source: 'YouTube', title: { vi: 'Cách đọc biểu đồ nhiệt độ và lượng mưa', en: 'How to read a temperature and rainfall chart' }, url: 'https://www.youtube.com/results?search_query=c%C3%A1ch+%C4%91%E1%BB%8Dc+bi%E1%BB%83u+%C4%91%E1%BB%93+nhi%E1%BB%87t+%C4%91%E1%BB%99+v%C3%A0+l%C6%B0%E1%BB%A3ng+m%C6%B0a' },
      { kind: 'search', lang: 'vi', source: 'YouTube', title: { vi: 'Phân tích dữ liệu và biểu đồ, Toán 8', en: 'Data and charts, Grade 8 maths' }, url: 'https://www.youtube.com/results?search_query=to%C3%A1n+8+k%E1%BA%BFt+n%E1%BB%91i+tri+th%E1%BB%A9c+ph%C3%A2n+t%C3%ADch+d%E1%BB%AF+li%E1%BB%87u+bi%E1%BB%83u+%C4%91%E1%BB%93' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: { vi: 'Cách đọc biểu đồ khí hậu (tiếng Anh)', en: 'How to read a climate graph' }, url: 'https://www.youtube.com/results?search_query=how+to+read+a+climate+graph' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: { vi: 'Đọc biểu đồ có hai trục đứng (tiếng Anh)', en: 'Reading a chart with two vertical axes' }, url: 'https://www.youtube.com/results?search_query=reading+dual+axis+chart+bar+and+line' }
    ],
    steps: {
      hook: {
        scenario: {
          vi: 'Theo Tổ chức Khí tượng Thế giới, trung bình 1991–2020, mỗi năm Hà Nội mưa 1 628 mm, còn TP.HCM mưa 1 653 mm. Hai con số gần bằng nhau.',
          en: 'According to the World Meteorological Organization, on average over 1991–2020, Hanoi gets 1,628 mm of rain a year and Ho Chi Minh City gets 1,653 mm. The two numbers are almost equal.'
        },
        prompt: { vi: 'Con đoán xem, tính gộp ba tháng 1, 2 và 3 thì nơi nào mưa nhiều hơn?', en: 'Take a guess: over January, February and March together, which city gets more rain?' },
        figure: {
          svg: picHook,
          alt: { vi: 'Hai thanh ngang: Hà Nội 1 628 mm và TP.HCM 1 653 mm, dài gần bằng nhau', en: 'Two horizontal bars: Hanoi 1,628 mm and HCMC 1,653 mm, almost the same length' },
          caption: { vi: 'Nguồn: Tổ chức Khí tượng Thế giới (WMO), World Weather Information Service, trung bình 1991–2020.', en: 'Source: World Meteorological Organization (WMO), World Weather Information Service, averages 1991–2020.' }
        },
        options: [
          { text: { vi: 'TP.HCM, vì cả năm mưa nhiều hơn', en: 'Ho Chi Minh City, because it has more rain in the year' } },
          { text: { vi: 'Hai nơi gần bằng nhau, giống như cả năm', en: 'Almost the same in both, just like the whole year' } },
          { text: { vi: 'Hà Nội, và nhiều hơn hẳn', en: 'Hanoi, and by a lot' } }
        ],
        answer: 2,
        reveal: {
          vi: 'Hà Nội mưa nhiều hơn hẳn: 28 + 19 + 55 = 102 mm, còn TP.HCM chỉ 12 + 8 + 18 = 38 mm. Tổng cả năm gần bằng nhau không cho biết mưa rơi vào tháng nào. Muốn biết thì phải đọc từng tháng.',
          en: 'Hanoi, by a lot: 28 + 19 + 55 = 102 mm, while Ho Chi Minh City gets only 12 + 8 + 18 = 38 mm. Nearly equal yearly totals do not tell you which months the rain falls in. For that you must read each month.'
        }
      },

      explore: {
        intro: { vi: 'Một hình có hai trục đứng. Con tập đọc đúng trục, rồi xem cùng một bảng số vẽ theo hai thang khác nhau trông ra sao.', en: 'One picture, two vertical axes. Practise reading the right axis, then see how the same numbers look on two different scales.' },
        widget: 'm8-climate-charts/two-axes',
        tasks: [
          { id: 'read-rain', auto: true, text: { vi: 'Trò "Đọc số": chọn "Lượng mưa", rồi đọc đúng hai cột khác nhau.', en: 'Game "Read values": choose "Rainfall" and read two different bars correctly.' } },
          { id: 'read-temp', auto: true, text: { vi: 'Vẫn trò đó: chọn "Nhiệt độ", rồi đọc đúng hai điểm khác nhau.', en: 'Same game: choose "Temperature" and read two different points correctly.' } },
          { id: 'same-scale', auto: true, text: { vi: 'Trò "Cùng thang": đoán đúng nơi mưa nhiều hơn ở 3 tháng, đoán trước rồi mới xem hai hình cùng thang.', en: 'Game "Same scale": guess the wetter city correctly for 3 months, each time before the charts switch to one scale.' } }
        ]
      },

      why: {
        blocks: [
          { type: 'callout', kind: 'model', text: { vi: 'Mỗi số trong bài là trung bình của 30 năm, 1991–2020. "Nhiệt độ" ở đây là nhiệt độ cao nhất trong ngày, lấy trung bình cả tháng.', en: 'Every number here is an average over 30 years, 1991–2020. "Temperature" means the highest temperature of the day, averaged over the month.' } },
          {
            type: 'chain',
            title: { vi: 'Đọc một hình có hai trục', en: 'Reading a picture with two axes' },
            items: [
              { text: { vi: 'Cột là lượng mưa. Từ đỉnh cột, con đi ngang sang trục ghi mm.', en: 'Bars show rainfall. From the top of a bar, go across to the axis marked mm.' }, svg: picBars, alt: { vi: 'Biểu đồ cột mưa 12 tháng ở Hà Nội, nét đứt đi từ đỉnh cột tháng 7 sang trục trái', en: 'Rain bars for 12 months in Hanoi; a dashed line goes from the top of the July bar to the left axis' } },
              { text: { vi: 'Đường nối các điểm nhiệt độ. Từ một điểm, con đi ngang sang trục ghi °C.', en: 'The line joins the temperature points. From a point, go across to the axis marked °C.' }, svg: picLine, alt: { vi: 'Đường nhiệt độ 12 tháng ở Hà Nội, nét đứt đi từ điểm tháng 11 sang trục phải', en: 'Temperature line for 12 months in Hanoi; a dashed line goes from the November point to the right axis' } },
              { text: { vi: 'Vẽ chung thì tiện so các tháng, nhưng hình có hai trục, mỗi trục một đơn vị.', en: 'Drawn together, the months are easy to compare, but there are two axes with two different units.' }, svg: picBoth, alt: { vi: 'Biểu đồ kết hợp của Hà Nội: cột mưa theo trục trái, đường nhiệt độ theo trục phải', en: 'Combined chart of Hanoi: rain bars on the left axis, temperature line on the right axis' } }
            ]
          },
          {
            type: 'check',
            question: {
              id: 'm8cc-c1', type: 'mcq', kind: 'explain',
              prompt: { vi: 'Ở tháng 8, đỉnh cột mưa của Hà Nội gần chạm đường nhiệt độ. Con đọc được gì?', en: 'In August, the top of the Hanoi rain bar almost touches the temperature line. What do you read?' },
              figure: { svg: D.combo('hn', { hi: 8 }), alt: { vi: 'Biểu đồ kết hợp của Hà Nội, cột và điểm tháng 8 tô đậm', en: 'Combined chart of Hanoi with the August bar and point in dark colour' } },
              explain: { vi: 'Đỉnh cột đi sang trục mm: khoảng 335 mm. Điểm nhiệt độ đi sang trục °C: khoảng 32,5 °C. Hai nét gần nhau chỉ vì cách chọn thang của hai trục.', en: 'From the bar go to the mm axis: about 335 mm. From the point go to the °C axis: about 32.5 °C. They are close only because of the scales chosen for the two axes.' },
              options: [
                { text: { vi: 'Lượng mưa và nhiệt độ bằng nhau', en: 'Rainfall and temperature are equal' }, feedback: { vi: 'mm và °C không so bằng nhau được. Con đọc riêng từng đại lượng theo trục của nó.', en: 'You cannot call mm and °C equal. Read each quantity on its own axis.' } },
                { text: { vi: 'Mưa hơn 300 mm, nóng hơn 30 °C', en: 'Over 300 mm of rain, over 30 °C' }, correct: true, feedback: { vi: 'Đúng. Cột đọc theo trục mm, điểm đọc theo trục °C, mỗi thứ một con số.', en: 'Right. The bar goes with the mm axis and the point with the °C axis, one number each.' } },
                { text: { vi: 'Mưa hơn 30 mm, nóng hơn 30 °C', en: 'Over 30 mm of rain, over 30 °C' }, feedback: { vi: 'Con đã đọc cột theo trục bên phải. Con xem lại trục nào ghi mm.', en: 'You read the bar on the right axis. Check which axis is marked mm.' } },
                { text: { vi: 'Mưa nhiều nhất vì trời nóng nhất', en: 'It rains most because it is hottest' }, feedback: { vi: 'Con so điểm tháng 8 với điểm tháng 6 và 7 xem. Hơn nữa, hình không cho biết nguyên nhân.', en: 'Compare the August point with June and July. Also, the chart does not show causes.' } }
              ]
            }
          },
          { type: 'callout', kind: 'myth', text: { vi: 'Có bạn thấy cột cao hơn đường thì nói mưa "lớn hơn" nhiệt độ. Sai, vì mm và °C là hai đơn vị khác nhau, không so được.', en: 'Some pupils see a bar rise above the line and say rain is "greater" than temperature. That is wrong: mm and °C are different units, so neither is greater.' } },
          {
            type: 'chain',
            title: { vi: 'So hai thành phố', en: 'Comparing two cities' },
            items: [
              { text: { vi: 'Cộng mưa cả 12 tháng, hai nơi chỉ hơn kém nhau 25 mm.', en: 'Add the rain of all 12 months: the two cities are only 25 mm apart.' }, svg: picTotals, alt: { vi: 'Hai thanh tổng lượng mưa: Hà Nội 1 628 mm, TP.HCM 1 653 mm', en: 'Two bars of yearly rainfall: Hanoi 1,628 mm, HCMC 1,653 mm' } },
              { text: { vi: 'Đặt hai biểu đồ cạnh nhau, mỗi khoảng trên hai trục phải chỉ cùng một số mm.', en: 'Put the two charts side by side; a space must mean the same number of mm on both axes.' }, svg: picPair, alt: { vi: 'Biểu đồ mưa của Hà Nội và TP.HCM cạnh nhau, hai trục cùng thang', en: 'Rainfall charts of Hanoi and HCMC side by side on the same scale' } },
              { text: { vi: 'Bây giờ mới so được: cột cao nhất ở Hà Nội là tháng 8, ở TP.HCM là tháng 9.', en: 'Now you can compare: the tallest bar is August in Hanoi and September in Ho Chi Minh City.' }, svg: D.pair(400, 400, [8, 9]), alt: { vi: 'Hai biểu đồ mưa cùng thang, cột cao nhất của mỗi nơi tô đậm', en: 'Two rainfall charts on the same scale with the tallest bar of each city in dark colour' } }
            ]
          },
          { type: 'callout', kind: 'myth', text: { vi: 'Có bạn nghĩ tổng cả năm gần bằng nhau thì tháng nào cũng vậy. Sai, vì tháng 9 Hà Nội mưa 195 mm mà TP.HCM tới 273 mm.', en: 'Some pupils think nearly equal yearly totals mean nearly equal rain every month. Wrong: in September Hanoi gets 195 mm, but Ho Chi Minh City gets 273 mm.' } },
          {
            type: 'check',
            question: {
              id: 'm8cc-c2', type: 'mcq', kind: 'explain',
              prompt: { vi: 'Hai đường nhiệt độ vẽ theo cùng một trục. Tháng nào hai thành phố chênh nhau nhiều nhất?', en: 'The two temperature lines share one axis. In which month are the two cities furthest apart?' },
              figure: { svg: D.twoLines(), alt: { vi: 'Nhiệt độ cao nhất theo tháng: Hà Nội nét liền, chấm tròn; TP.HCM nét đứt, ô vuông', en: 'Highest temperature by month: Hanoi a solid line with dots, HCMC a dashed line with squares' } },
              explain: { vi: 'Khoảng cách thẳng đứng giữa hai điểm cùng tháng là độ chênh. Tháng 1: 32,0 − 20,0 = 12,0 °C, lớn nhất trong 12 tháng.', en: 'The vertical distance between two points of the same month is the difference. January: 32.0 − 20.0 = 12.0 °C, the largest of the 12 months.' },
              options: [
                { text: { vi: 'Tháng 1, chênh khoảng 12 °C', en: 'January, about 12 °C apart' }, correct: true, feedback: { vi: 'Đúng. Ở đó hai điểm cách nhau xa nhất theo chiều đứng.', en: 'Right. The two points are furthest apart vertically there.' } },
                { text: { vi: 'Tháng 5, lúc TP.HCM nóng nhất', en: 'May, when HCMC is hottest' }, feedback: { vi: 'Đường cao nhất chưa chắc cách xa đường kia nhất. Con đo khoảng cách giữa hai đường.', en: 'The highest line need not be the furthest from the other. Measure the gap between the lines.' } },
                { text: { vi: 'Tháng 7, lúc hai đường gặp nhau', en: 'July, when the two lines meet' }, feedback: { vi: 'Hai đường gặp nhau nghĩa là nhiệt độ gần bằng nhau. Con tìm chỗ hai đường tách xa.', en: 'Where the lines meet, the temperatures are almost equal. Look for where they are far apart.' } },
                { text: { vi: 'Tháng 12, chênh khoảng 9 °C', en: 'December, about 9 °C apart' }, feedback: { vi: 'Tháng 12 chênh khá nhiều, nhưng con so thêm với đầu bên trái của hình.', en: 'The gap in December is large, but compare it with the left end of the chart too.' } }
              ]
            }
          }
        ]
      },

      summary: {
        figure: { svg: D.overview(), alt: { vi: 'Hai biểu đồ kết hợp cùng thang: cột mưa theo trục trái, đường nhiệt độ theo trục phải', en: 'Two combined charts on the same scales: rain bars on the left axis, temperature lines on the right axis' } },
        keyPoints: [
          { text: { vi: 'Cột đọc theo trục mm, đường đọc theo trục °C.', en: 'Read bars on the mm axis and the line on the °C axis.' }, svg: picBoth, alt: { vi: 'Biểu đồ kết hợp của Hà Nội với hai trục đứng', en: 'Combined chart of Hanoi with two vertical axes' } },
          { text: { vi: 'So hai nơi thì hai trục phải cùng thang.', en: 'To compare two places, use the same scale on both axes.' }, svg: picPair, alt: { vi: 'Hai biểu đồ mưa cùng thang', en: 'Two rainfall charts on the same scale' } },
          { text: { vi: 'Tổng gần bằng nhau, từng tháng vẫn có thể khác xa.', en: 'Totals can be close while single months differ a lot.' }, svg: picTotals, alt: { vi: 'Tổng mưa cả năm của hai nơi gần bằng nhau', en: 'Yearly rainfall of the two cities is almost equal' } },
          { text: { vi: 'Mỗi số trong bảng là trung bình của 30 năm.', en: 'Each number in the table is an average over 30 years.' }, svg: D.thirty(), alt: { vi: 'Ba mươi ô vuông cho 30 năm 1991–2020, mũi tên chỉ xuống một số trung bình', en: 'Thirty squares for the 30 years 1991–2020 with an arrow to one average number' } }
        ],
        links: [
          { lesson: 'm8-data-charts', note: { vi: 'Bài "Dữ liệu và biểu đồ" dạy chọn loại biểu đồ và nhìn kĩ trục. Bài này ghép hai loại vào một hình, nên có thêm một trục nữa.', en: 'The lesson on data and charts teaches how to choose a chart and check its axis. Here two kinds of chart share one picture, so there is a second axis.' } },
          { lesson: 'm7-data', note: { vi: 'Ở lớp 7 con đã đọc biểu đồ đoạn thẳng và hình quạt tròn. Bài này dùng lại cả hai.', en: 'In Grade 7 you read line graphs and pie charts. This lesson uses both again.' } }
        ]
      },

      practice: {
        questions: [
          {
            id: 'm8cc-p1', type: 'numeric', kind: 'compute', answer: 13.8, tolerance: 0.05, unit: { vi: '°C', en: '°C' },
            prompt: { vi: 'Theo bảng, nhiệt độ của tháng nóng nhất và tháng mát nhất ở Hà Nội hơn kém nhau bao nhiêu độ?', en: 'According to the table, how many degrees apart are the hottest month and the coolest month in Hanoi?' },
            figure: { svg: D.yearTable('hn'), alt: { vi: 'Bảng nhiệt độ cao nhất 12 tháng ở Hà Nội', en: 'Table of the highest temperatures for 12 months in Hanoi' } },
            hint: { vi: 'Con dò cả hai hàng số, khoanh số lớn nhất và số nhỏ nhất.', en: 'Go through both rows of numbers and mark the largest and the smallest.' },
            explain: { vi: 'Nóng nhất là tháng 6: 33,8 °C. Mát nhất là tháng 1: 20,0 °C. Hiệu là 33,8 − 20,0 = 13,8 °C. Ở TP.HCM hiệu này chỉ là 34,9 − 31,6 = 3,3 °C, nhiệt độ cả năm khá đều.', en: 'The hottest is June: 33.8 °C. The coolest is January: 20.0 °C. The difference is 33.8 − 20.0 = 13.8 °C. In Ho Chi Minh City it is only 34.9 − 31.6 = 3.3 °C, so the year is quite even.' },
            commonErrors: [
              { value: 2.1, feedback: { vi: 'Con lấy tháng cuối trừ tháng đầu. Hai tháng đó chưa chắc là tháng nóng nhất và mát nhất.', en: 'You subtracted the first month from the last. They need not be the hottest and the coolest.' } },
              { value: 11.7, feedback: { vi: 'Tháng nóng nhất thì đúng rồi. Con dò lại xem còn tháng nào mát hơn tháng 12.', en: 'The hottest month is right. Check whether any month is cooler than December.' } },
              { value: 13.3, feedback: { vi: 'Tháng mát nhất thì đúng rồi. Con dò lại xem còn tháng nào nóng hơn tháng 7.', en: 'The coolest month is right. Check whether any month is hotter than July.' } }
            ],
            wrongFeedback: { vi: 'Con cần số lớn nhất và số nhỏ nhất trong cả 12 số, rồi lấy số lớn trừ số nhỏ.', en: 'You need the largest and the smallest of all 12 numbers; then subtract the smaller from the larger.' }
          },
          {
            id: 'm8cc-p2', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Nam nhìn bảng và nói: "Ở Hà Nội, tháng 1 mưa nhiều nước hơn tháng 10, vì 11 lớn hơn 10." Nam sai ở đâu?', en: 'Nam looks at the table and says: "In Hanoi, more rain falls in January than in October, because 11 is more than 10." What is wrong?' },
            figure: { svg: D.table('hn', [1, 10], ['days', 'rain']), alt: { vi: 'Bảng Hà Nội tháng 1 và tháng 10: số ngày mưa 11 và 10, lượng mưa 28 mm và 126 mm', en: 'Hanoi table for January and October: 11 and 10 rainy days, 28 mm and 126 mm of rain' } },
            explain: { vi: 'Muốn biết mưa nhiều nước hay ít thì so mm: 28 mm và 126 mm, tháng 10 nhiều hơn. Tháng 1 nhiều ngày mưa hơn, nhưng mỗi ngày chỉ khoảng 28 : 11 ≈ 2,5 mm.', en: 'To compare amounts of rain, compare mm: 28 mm and 126 mm, so October gets more. January has more rainy days, but only about 28 / 11 ≈ 2.5 mm on each of them.' },
            options: [
              { text: { vi: 'Đọc nhầm số ngày mưa của hai tháng', en: 'He misread the number of rainy days' }, feedback: { vi: 'Bảng ghi đúng 11 và 10 ngày. Con xem 11 và 10 nằm ở hàng nào, hàng đó đo cái gì.', en: 'The table does say 11 and 10 days. See which row they are in and what that row measures.' } },
              { text: { vi: 'Phải so cả năm mới biết tháng nào hơn', en: 'He must compare whole years, not months' }, feedback: { vi: 'So hai tháng với nhau vẫn được. Con xem bạn ấy đã dùng hàng nào của bảng.', en: 'Comparing two months is fine. See which row of the table he used.' } },
              { text: { vi: 'Lấy số ngày mưa thay cho số mm mưa', en: 'He used rainy days in place of mm of rain' }, correct: true, feedback: { vi: 'Đúng. Nhiều ngày mưa mà mỗi ngày mưa ít thì tổng vẫn ít.', en: 'Right. Many rainy days with little rain each still add up to little.' } },
              { text: { vi: 'Quên cộng số ngày với số mm ở mỗi tháng', en: 'He forgot to add the days and the mm for each month' }, feedback: { vi: 'Ngày và mm là hai đơn vị khác nhau, không cộng được.', en: 'Days and mm are different units and cannot be added.' } }
            ]
          },
          {
            id: 'm8cc-p3', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Hình giữ nguyên chiều cao, chỉ đổi trục mưa từ 0–400 mm thành 0–800 mm. Cột tháng 10 sẽ thế nào?', en: 'The picture keeps its height, but the rain axis changes from 0–400 mm to 0–800 mm. What happens to the October bar?' },
            figure: { svg: D.combo('hcm', { even: true }), alt: { vi: 'Biểu đồ kết hợp của TP.HCM, trục mưa từ 0 đến 400 mm', en: 'Combined chart of HCMC with the rain axis from 0 to 400 mm' } },
            explain: { vi: 'Trục dài gấp đôi số mm trên cùng chiều cao, nên cột nào cũng thấp còn một nửa. Số liệu không đổi: tháng 10 vẫn 240 mm, chỉ hình vẽ đổi.', en: 'The same height now covers twice as many mm, so every bar is half as tall. The data did not change: October still has 240 mm; only the drawing did.' },
            options: [
              { text: { vi: 'Cao như cũ, vẫn khoảng 240 mm', en: 'Same height, still about 240 mm' }, feedback: { vi: 'Số mm thì đúng. Nhưng con tìm mức đó trên trục mới xem nó nằm ở đâu.', en: 'The mm value is right. But find that level on the new axis and see where it is.' } },
              { text: { vi: 'Cao như cũ, thành khoảng 480 mm', en: 'Same height, now about 480 mm' }, feedback: { vi: 'Đổi trục đâu làm trời mưa thêm. Con giữ số mm, rồi tìm chỗ mới của đỉnh cột.', en: 'A new axis does not make more rain fall. Keep the mm value and find the new place of the bar top.' } },
              { text: { vi: 'Thấp còn một nửa, chỉ khoảng 120 mm', en: 'Half as tall, now about 120 mm' }, feedback: { vi: 'Chiều cao thì đúng. Nhưng con đọc cột mới theo trục mới, đừng đọc theo trục cũ.', en: 'The height is right. But read the new bar on the new axis, not on the old one.' } },
              { text: { vi: 'Thấp còn một nửa, vẫn khoảng 240 mm', en: 'Half as tall, still about 240 mm' }, correct: true, feedback: { vi: 'Đúng. Hình đổi, số liệu giữ nguyên.', en: 'Right. The drawing changes, the data stays.' } }
            ]
          },
          {
            id: 'm8cc-p4', type: 'mcq', kind: 'explain',
            prompt: { vi: 'Hai trục mưa đang khác thang. Sửa trục thế nào để so được từng cột mà không cột nào bị cắt?', en: 'The two rain axes have different scales. How should they be changed so that bars can be compared and no bar is cut off?' },
            figure: { svg: D.pair(400, 300), alt: { vi: 'Biểu đồ mưa Hà Nội với trục 0 đến 400 mm và TP.HCM với trục 0 đến 300 mm', en: 'Rainfall charts: Hanoi with an axis from 0 to 400 mm, HCMC with an axis from 0 to 300 mm' } },
            explain: { vi: 'Hai trục phải cùng thang và đủ chỗ cho cột cao nhất của cả hai nơi. Cột tháng 8 của Hà Nội là 335 mm nên trục phải lên quá 335.', en: 'Both axes need the same scale with room for the tallest bar of the two cities. The August bar in Hanoi is 335 mm, so the axis must go above 335.' },
            options: [
              { text: { vi: 'Cả hai trục từ 0 đến 300 mm', en: 'Both axes from 0 to 300 mm' }, feedback: { vi: 'Cùng thang rồi đấy, nhưng con xem lại cột cao nhất của Hà Nội có vừa không.', en: 'The scales match, but check whether the tallest Hanoi bar still fits.' } },
              { text: { vi: 'Cả hai trục từ 0 đến 350 mm', en: 'Both axes from 0 to 350 mm' }, correct: true, feedback: { vi: 'Đúng. Hai trục giống nhau, cột cao nhất vẫn nằm gọn trong hình.', en: 'Right. The axes match and the tallest bar still fits.' } },
              { text: { vi: 'Mỗi trục dừng ở cột cao nhất', en: 'End each axis at its tallest bar' }, feedback: { vi: 'Cột cao nhất hai nơi khác nhau, nên hai trục vẫn khác thang.', en: 'The tallest bars differ, so the two scales would still differ.' } },
              { text: { vi: 'Giữ hai trục, vẽ hai hình to bằng nhau', en: 'Keep both axes, make the pictures the same size' }, feedback: { vi: 'Hai hình đang to bằng nhau rồi mà vẫn chưa so được. Con xem số ghi trên trục.', en: 'The pictures are already the same size and still cannot be compared. Look at the numbers on the axes.' } }
            ]
          },
          {
            id: 'm8cc-p5', type: 'classify', kind: 'explain',
            prompt: { vi: 'Dựa vào biểu đồ trung bình 1991–2020 của Hà Nội, con xếp mỗi câu vào đúng nhóm.', en: 'Using the 1991–2020 average chart of Hanoi, put each sentence in the right group.' },
            figure: { svg: picBoth, alt: { vi: 'Biểu đồ kết hợp của Hà Nội: cột mưa và đường nhiệt độ', en: 'Combined chart of Hanoi: rain bars and temperature line' } },
            explain: { vi: 'Biểu đồ này chỉ có hai đại lượng: lượng mưa và nhiệt độ. Câu nào nói về đại lượng khác, như số ngày mưa hay độ ẩm, thì phải tìm thêm số liệu.', en: 'This chart has only two quantities: rainfall and temperature. For anything else, such as rainy days or humidity, you need more data.' },
            buckets: [{ id: 'yes', label: { vi: 'Đúng theo biểu đồ', en: 'True by the chart' } }, { id: 'no', label: { vi: 'Sai theo biểu đồ', en: 'False by the chart' } }, { id: 'unknown', label: { vi: 'Biểu đồ không cho biết', en: 'The chart cannot tell' } }],
            items: [
              { text: { vi: 'Tháng 4 mưa ít hơn tháng 10.', en: 'April has less rain than October.' }, bucket: 'yes', feedback: { vi: 'Con so đỉnh hai cột: tháng 4 dưới 100 mm, tháng 10 trên 100 mm.', en: 'Compare the bar tops: April is below 100 mm, October is above 100 mm.' } },
              { text: { vi: 'Tháng 7 có nhiều ngày mưa nhất.', en: 'July has the most rainy days.' }, bucket: 'unknown', feedback: { vi: 'Cột cho biết số mm mưa. Con tìm xem hình có chỗ nào ghi số ngày không.', en: 'The bars show mm of rain. Look for any place in the chart that shows a number of days.' } },
              { text: { vi: 'Tháng 9 mưa nhiều hơn tháng 8.', en: 'September has more rain than August.' }, bucket: 'no', feedback: { vi: 'Con so chiều cao hai cột cạnh nhau: cột tháng 9 thấp hơn hẳn.', en: 'Compare the two neighbouring bars: the September bar is much shorter.' } },
              { text: { vi: 'Tháng 5 nóng hơn tháng 3.', en: 'May is hotter than March.' }, bucket: 'yes', feedback: { vi: 'Con nhìn đường nhiệt độ: điểm tháng 5 trên mức 30 °C, điểm tháng 3 dưới mức đó.', en: 'Look at the temperature line: the May point is above 30 °C, the March point is below it.' } },
              { text: { vi: 'Tháng 8 có độ ẩm cao nhất.', en: 'August has the highest humidity.' }, bucket: 'unknown', feedback: { vi: 'Con đọc tên hai trục: một trục đo mưa, một trục đo nhiệt độ, không trục nào đo độ ẩm.', en: 'Read the names of the two axes: one measures rain, one temperature, and neither measures humidity.' } },
              { text: { vi: 'Tháng 12 nóng hơn 30 °C.', en: 'December is hotter than 30 °C.' }, bucket: 'no', feedback: { vi: 'Con đọc điểm cuối của đường theo trục °C: chỉ hơn 20 một chút.', en: 'Read the last point of the line on the °C axis: only a little above 20.' } }
            ]
          },
          {
            id: 'm8cc-p6', type: 'mcq', kind: 'connect',
            prompt: { vi: 'Nối với biểu đồ hình quạt tròn: Hà Nội mưa cả năm 1 628 mm, riêng tháng 6, 7, 8 là 231, 300 và 335 mm. Phần tô đậm ở hình nào là ba tháng này?', en: 'Link to pie charts: Hanoi gets 1,628 mm of rain a year; June, July and August bring 231, 300 and 335 mm. Which pie shades these three months?' },
            figure: { svg: D.pies([0.25, sum678('hcm'), sum678('hn')]), alt: { vi: 'Ba hình tròn A, B, C; phần tô đậm lớn dần từ A đến C', en: 'Three circles A, B, C; the shaded part grows from A to C' } },
            explain: { vi: '231 + 300 + 335 = 866 mm, mà một nửa của 1 628 là 814 mm. Ba tháng này chiếm khoảng 53% nên phần tô phải quá nửa hình tròn.', en: '231 + 300 + 335 = 866 mm, and half of 1,628 is 814 mm. These three months make about 53%, so more than half of the circle is shaded.' },
            options: [
              { text: { vi: 'Hình A, vì 3 tháng là một phần tư năm', en: 'Pie A: 3 months are a quarter of a year' }, feedback: { vi: 'Đó là phần thời gian. Hình quạt ở đây chia theo lượng mưa, con cộng số mm lại.', en: 'That is the share of time. This pie is divided by rainfall, so add up the mm.' } },
              { text: { vi: 'Hình B, vì chưa tới một nửa cả năm', en: 'Pie B: less than half of the year’s rain' }, feedback: { vi: 'Con cộng ba tháng rồi so với một nửa của 1 628 xem.', en: 'Add the three months and compare with half of 1,628.' } },
              { text: { vi: 'Hình C, vì hơn một nửa cả năm', en: 'Pie C: over half of the year’s rain' }, correct: true, feedback: { vi: 'Đúng. Ba tháng cộng lại đã vượt một nửa tổng mưa cả năm.', en: 'Right. The three months together pass half of the yearly total.' } }
            ]
          }
        ]
      },

      apply: {
        intro: { vi: 'Bây giờ con dùng bảng số liệu để chuẩn bị cho những chuyến đi thật.', en: 'Now use the data tables to prepare for real trips.' },
        questions: [
          {
            id: 'm8cc-a1', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Cô Lan sẽ tới TP.HCM đúng ngày 20/5. Theo số ngày mưa trong bảng, nói thế nào là đúng mức?', en: 'Ms Lan will arrive in Ho Chi Minh City on 20 May. Going by the rainy days in the table, what is fair to say?' },
            figure: { svg: D.table('hcm', [4, 5, 6], ['days']), alt: { vi: 'Bảng số ngày mưa ở TP.HCM: tháng 4 là 4, tháng 5 là 13, tháng 6 là 16', en: 'Rainy days in HCMC: April 4, May 13, June 16' } },
            explain: { vi: '13 ngày là trung bình của 30 tháng 5. Số đó cho biết ngày mưa và ngày không mưa đều hay gặp, nhưng không chỉ ra ngày nào mưa.', en: '13 days is the average of 30 Mays. It says that rainy and dry days are both common, but not which days are rainy.' },
            options: [
              { text: { vi: 'Chắc chắn mưa, vì tháng 5 có 13 ngày mưa', en: 'It will surely rain: May has 13 rainy days' }, feedback: { vi: 'Tháng 5 có 31 ngày. Con xem còn bao nhiêu ngày không mưa.', en: 'May has 31 days. See how many of them are dry.' } },
              { text: { vi: 'Chắc chắn khô, vì 13 chưa tới nửa tháng', en: 'It will surely be dry: 13 is under half a month' }, feedback: { vi: 'Ít hơn một nửa vẫn là 13 ngày có mưa. Con xem bảng có nói đó là những ngày nào không.', en: 'Under half is still 13 rainy days. Does the table say which days they are?' } },
              { text: { vi: 'Mưa từ ngày 1 đến ngày 13, nên hôm đó khô', en: 'Rain falls from the 1st to the 13th, so it is dry' }, feedback: { vi: '13 là số ngày đếm được, không phải ngày thứ 13 trong tháng.', en: '13 is a count of days, not the 13th of the month.' } },
              { text: { vi: 'Mưa hay khô đều có thể, nên xem dự báo', en: 'It may rain or stay dry; check the forecast' }, correct: true, feedback: { vi: 'Đúng. Số trung bình giúp chuẩn bị, còn từng ngày thì cần dự báo.', en: 'Right. Averages help you prepare; for a single day you need the forecast.' } }
            ]
          },
          {
            id: 'm8cc-a2', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Lớp con muốn cắm trại ở TP.HCM vào tháng có lượng mưa dưới 50 mm và nhiệt độ dưới 33 °C. Trong bốn tháng dưới đây, tháng nào hợp?', en: 'Your class wants to camp in Ho Chi Minh City in a month with under 50 mm of rain and a temperature under 33 °C. Which of these four months fits?' },
            figure: { svg: D.table('hcm', [2, 3, 4, 11], ['rain', 'max']), alt: { vi: 'Bảng TP.HCM tháng 2, 3, 4, 11: mưa 8, 18, 57, 128 mm; nhiệt độ 32,7; 33,6; 34,5; 32,4 °C', en: 'HCMC table for February, March, April, November: rain 8, 18, 57, 128 mm; temperature 32.7, 33.6, 34.5, 32.4 °C' } },
            explain: { vi: 'Phải đạt cả hai điều kiện: tháng 2 có 8 mm < 50 mm và 32,7 °C < 33 °C. Đây là số trung bình nhiều năm, nên gần ngày đi vẫn phải xem dự báo.', en: 'Both conditions must hold: February has 8 mm < 50 mm and 32.7 °C < 33 °C. These are averages over many years, so still check the forecast before you go.' },
            options: [
              { text: { vi: 'Tháng 2', en: 'February' }, correct: true, feedback: { vi: 'Đúng. Cả hai số của tháng này đều dưới mức lớp con đặt ra.', en: 'Right. Both numbers for this month are under your class’s limits.' } },
              { text: { vi: 'Tháng 3', en: 'March' }, feedback: { vi: 'Tháng này ít mưa thật, nhưng con so nhiệt độ với mức 33 °C xem.', en: 'This month is dry enough, but compare its temperature with 33 °C.' } },
              { text: { vi: 'Tháng 4', en: 'April' }, feedback: { vi: 'Con so cả hai số của tháng này với hai mức, chưa số nào đạt.', en: 'Compare both numbers with the limits: neither one passes.' } },
              { text: { vi: 'Tháng 11', en: 'November' }, feedback: { vi: 'Nhiệt độ thì được, nhưng con xem lại hàng lượng mưa.', en: 'The temperature is fine, but check the rain row again.' } }
            ]
          },
          {
            id: 'm8cc-a3', type: 'open', kind: 'real-world',
            prompt: { vi: 'Trường con định tổ chức hội trại ngoài trời ở Hà Nội vào tháng 3 hoặc tháng 10. Con chọn tháng nào? Dùng số trong bảng để thuyết phục cả lớp.', en: 'Your school plans an outdoor camp in Hanoi in March or October. Which month do you choose? Use numbers from the table to convince your class.' },
            figure: { svg: D.table('hn', [3, 10], ['max', 'rain', 'days']), alt: { vi: 'Bảng Hà Nội tháng 3 và tháng 10: 23,5 và 29,6 °C; mưa 55 và 126 mm; 18 và 10 ngày mưa', en: 'Hanoi table for March and October: 23.5 and 29.6 °C; 55 and 126 mm of rain; 18 and 10 rainy days' } },
            explain: { vi: 'Không có một đáp án duy nhất. Tháng 3 mát hơn và ít nước mưa hơn, nhưng nhiều ngày mưa hơn. Tháng 10 ít ngày mưa hơn, nhưng nóng hơn và mưa nhiều nước hơn.', en: 'There is no single answer. March is cooler with less rain in total but has more rainy days. October has fewer rainy days but is hotter with more rain in total.' },
            points: [
              { vi: 'Chọn một tháng và nêu ít nhất hai số trong bảng.', en: 'Choose one month and give at least two numbers from the table.' },
              { vi: 'Nói được một điểm chưa lợi của tháng mình chọn.', en: 'Name one drawback of the month you chose.' },
              { vi: 'Nhắc rằng đây là trung bình, gần ngày đi phải xem dự báo.', en: 'Say that these are averages, so check the forecast near the date.' }
            ],
            model: { vi: 'Em chọn tháng 10 vì chỉ có 10 ngày mưa, còn tháng 3 có tới 18 ngày. Đổi lại, tháng 10 nóng hơn (29,6 °C so với 23,5 °C) và mưa nhiều nước hơn (126 mm so với 55 mm). Đây là số trung bình 30 năm nên gần ngày đi lớp mình vẫn phải xem dự báo.', en: 'I choose October because it has only 10 rainy days, while March has 18. On the other hand, October is hotter (29.6 °C against 23.5 °C) and has more rain in total (126 mm against 55 mm). These are 30-year averages, so we must still check the forecast near the date.' }
          }
        ],
        mission: { vi: 'Con cùng bố mẹ tìm lượng mưa 12 tháng của nơi mình ở, vẽ biểu đồ cột lên giấy kẻ ô, rồi ghi rõ nguồn, đơn vị và thang của trục.', en: 'With your parents, find the rainfall for all 12 months where you live, draw a bar chart on squared paper, and write down the source, the unit and the scale.' }
      },

      review: {
        cards: [
          { id: 'm8cc-r1', front: { vi: 'Biểu đồ có cột mưa và đường nhiệt độ. Đọc mỗi thứ theo trục nào?', en: 'A chart has rain bars and a temperature line. Which axis goes with each?' }, back: { vi: 'Cột đọc theo trục ghi mm, đường đọc theo trục ghi °C. Luôn nhìn đơn vị trước khi đọc số.', en: 'Bars go with the axis marked mm, the line with the axis marked °C. Always check the unit before reading a number.' } },
          { id: 'm8cc-r2', front: { vi: 'Cột chạm vào đường thì có nghĩa là lượng mưa bằng nhiệt độ không?', en: 'If a bar touches the line, does rainfall equal temperature?' }, back: { vi: 'Không. Hai đại lượng khác đơn vị và đọc theo hai trục. Đổi thang của một trục là chúng hết chạm nhau.', en: 'No. They have different units and different axes. Change one scale and they no longer touch.' } },
          { id: 'm8cc-r3', front: { vi: 'Vì sao phải dùng cùng thang khi so hai biểu đồ?', en: 'Why use the same scale when comparing two charts?' }, back: { vi: 'Khác thang thì cột cao hơn chưa chắc là số lớn hơn. Trục chung phải đủ cao cho cột lớn nhất của cả hai hình.', en: 'With different scales, a taller bar need not be a larger number. The shared axis must have room for the tallest bar of both charts.' } },
          { id: 'm8cc-r4', front: { vi: 'Đổi thang của trục thì điều gì đổi, điều gì giữ nguyên?', en: 'When the scale of an axis changes, what changes and what stays?' }, back: { vi: 'Chiều cao cột trong hình đổi, còn số liệu giữ nguyên.', en: 'The height of the bars in the picture changes; the data stays the same.' } },
          { id: 'm8cc-r5', front: { vi: 'Nhiều ngày mưa hơn có chắc là mưa nhiều nước hơn không?', en: 'Do more rainy days always mean more rain?' }, back: { vi: 'Không. Tháng 1 ở Hà Nội có 11 ngày mưa mà chỉ 28 mm, tháng 10 có 10 ngày mà tới 126 mm.', en: 'No. In Hanoi, January has 11 rainy days but only 28 mm; October has 10 and gets 126 mm.' } },
          { id: 'm8cc-r6', front: { vi: 'Số trung bình 30 năm cho biết gì, không cho biết gì?', en: 'What does a 30-year average tell you, and what does it not?' }, back: { vi: 'Nó cho biết một tháng thường thế nào. Nó không cho biết một ngày hay một năm cụ thể sẽ ra sao.', en: 'It tells you what a month is usually like. It does not tell you what one particular day or year will be like.' } },
          { id: 'm8cc-r7', front: { vi: 'Nối với hình quạt tròn: muốn biết ba tháng chiếm bao nhiêu phần cả năm thì làm thế nào?', en: 'Link to pie charts: how do you find what share of the year’s rain falls in three months?' }, back: { vi: 'Cộng số mm của ba tháng rồi chia cho tổng cả năm. Đừng lấy 3 : 12, vì mưa không rải đều.', en: 'Add the mm of the three months and divide by the yearly total. Do not use 3 / 12, because rain is not spread evenly.' } }
        ]
      }
    }
  });
})(typeof window === 'undefined' ? globalThis : window);
