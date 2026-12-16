/* [Gemini] Lô LO-2 — KHTN 8 KNTT, Chương V Bài 24–25 (Cường độ dòng điện và hiệu điện thế). Tự soạn 100%. */
(function (root) {
  'use strict';
  var T = root.KL.svg.t, card = root.KL.svg.card;

  /* 1. Hook figure: 1.5 V dim lamp vs 6 V bright lamp with matching meter readings */
  var picHook = card(
    '<rect x="16" y="20" width="176" height="132" rx="12" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/>' +
    '<circle cx="104" cy="78" r="24" fill="#fef9c3" stroke="#ca8a04" stroke-width="2.5"/>' +
    T(104, 124, '1,5 V — mờ', '1.5 V — dim', { size: 18, weight: 700, fill: '#475569' }) +
    '<rect x="208" y="20" width="176" height="132" rx="12" fill="#fffbeb" stroke="#d97706" stroke-width="2.5"/>' +
    '<circle cx="296" cy="78" r="24" fill="#fde047" stroke="#d97706" stroke-width="3"/>' +
    '<path d="M296,34 V46 M256,56 L266,64 M336,56 L326,64 M252,78 H264 M328,78 H340" stroke="#f59e0b" stroke-width="3.5" stroke-linecap="round"/>' +
    T(296, 124, '6 V — sáng', '6 V — bright', { size: 18, weight: 700, fill: '#b45309' }) +
    T(200, 184, 'Đo dòng điện (I) và hiệu điện thế (U)', 'Measuring current (I) and voltage (U)', { size: 18, weight: 700, fill: '#1e293b' }),
    218
  );

  /* 2. Why chain 1: Ammeter in series (A) vs Voltmeter in parallel (V) */
  var picMeters = card(
    /* Left: series circuit with Ammeter */
    '<rect x="14" y="18" width="180" height="142" rx="12" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2"/>' +
    '<rect x="38" y="42" width="132" height="92" fill="none" stroke="#1e293b" stroke-width="2.5"/>' +
    /* nguồn điện (pin) trên cạnh trái */
    '<rect x="28" y="80" width="20" height="16" fill="#eff6ff"/>' +
    '<line x1="24" y1="82" x2="52" y2="82" stroke="#1e293b" stroke-width="3"/>' +
    '<line x1="31" y1="94" x2="45" y2="94" stroke="#1e293b" stroke-width="5"/>' +
    '<circle cx="104" cy="42" r="18" fill="#ffffff" stroke="#1d4ed8" stroke-width="2.5"/>' +
    T(104, 48, 'A', 'A', { size: 18, weight: 800, fill: '#1d4ed8' }) +
    '<circle cx="104" cy="134" r="16" fill="#fde047" stroke="#b45309" stroke-width="2"/>' +
    '<line x1="94" y1="124" x2="114" y2="144" stroke="#b45309" stroke-width="2"/>' +
    '<line x1="114" y1="124" x2="94" y2="144" stroke="#b45309" stroke-width="2"/>' +
    T(104, 186, 'Ampe kế: nối tiếp', 'Ammeter: series', { size: 18, weight: 700, fill: '#1e3a8a' }) +
    /* Right: parallel Voltmeter across lamp */
    '<rect x="206" y="18" width="180" height="142" rx="12" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>' +
    '<rect x="230" y="76" width="132" height="60" fill="none" stroke="#1e293b" stroke-width="2.5"/>' +
    /* nguồn điện (pin) trên cạnh trái */
    '<rect x="220" y="98" width="20" height="16" fill="#ecfdf5"/>' +
    '<line x1="216" y1="100" x2="244" y2="100" stroke="#1e293b" stroke-width="3"/>' +
    '<line x1="223" y1="112" x2="237" y2="112" stroke="#1e293b" stroke-width="5"/>' +
    '<circle cx="296" cy="76" r="16" fill="#fde047" stroke="#b45309" stroke-width="2"/>' +
    '<line x1="286" y1="66" x2="306" y2="86" stroke="#b45309" stroke-width="2"/>' +
    '<line x1="306" y1="66" x2="286" y2="86" stroke="#b45309" stroke-width="2"/>' +
    '<path d="M256,76 V38 H336 V76" fill="none" stroke="#059669" stroke-width="2.5"/>' +
    '<circle cx="296" cy="38" r="18" fill="#ffffff" stroke="#059669" stroke-width="2.5"/>' +
    T(296, 44, 'V', 'V', { size: 18, weight: 800, fill: '#047857' }) +
    T(296, 186, 'Vôn kế: song song', 'Voltmeter: parallel', { size: 18, weight: 700, fill: '#047857' }),
    218
  );

  /* 3. Why chain 2: Same current before (1) and after (2) the lamp in a series loop */
  var picSameCurrent = card(
    '<rect x="44" y="34" width="312" height="104" fill="none" stroke="#1e293b" stroke-width="3"/>' +
    /* nguồn điện (pin) trên cạnh trái */
    '<rect x="34" y="78" width="20" height="16" fill="#f8fafc"/>' +
    '<line x1="30" y1="80" x2="58" y2="80" stroke="#1e293b" stroke-width="3"/>' +
    '<line x1="37" y1="92" x2="51" y2="92" stroke="#1e293b" stroke-width="5"/>' +
    '<circle cx="116" cy="34" r="20" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2.5"/>' +
    T(116, 40, 'A1', 'A1', { size: 18, weight: 800, fill: '#1d4ed8' }) +
    '<circle cx="200" cy="34" r="18" fill="#fde047" stroke="#b45309" stroke-width="2.5"/>' +
    '<line x1="189" y1="23" x2="211" y2="45" stroke="#b45309" stroke-width="2"/>' +
    '<line x1="211" y1="23" x2="189" y2="45" stroke="#b45309" stroke-width="2"/>' +
    '<circle cx="284" cy="34" r="20" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2.5"/>' +
    T(284, 40, 'A2', 'A2', { size: 18, weight: 800, fill: '#1d4ed8' }) +
    T(116, 86, '0,5 A', '0.5 A', { size: 18, weight: 700, fill: '#1e3a8a' }) +
    T(284, 86, '0,5 A', '0.5 A', { size: 18, weight: 700, fill: '#1e3a8a' }) +
    T(200, 174, 'Mạch nối tiếp: I ở A1 bằng I ở A2', 'Series loop: current at A1 equals A2', { size: 18, weight: 700, fill: '#0f172a' }),
    208
  );

  /* 4. Summary map */
  var picSummary = card(
    '<rect x="14" y="16" width="180" height="176" rx="12" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2"/>' +
    T(104, 48, 'Cường độ I', 'Current I', { size: 19, weight: 800, fill: '#1e3a8a' }) +
    T(104, 88, 'Đơn vị: A, mA', 'Units: A, mA', { size: 18, weight: 700, fill: '#1d4ed8' }) +
    T(104, 128, '1 A = 1 000 mA', '1 A = 1 000 mA', { size: 18, weight: 700, fill: '#334155' }) +
    T(104, 168, 'Ampe kế: nối tiếp', 'Ammeter: series', { size: 18, weight: 700, fill: '#0f172a' }) +
    '<rect x="206" y="16" width="180" height="176" rx="12" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>' +
    T(296, 48, 'Hiệu điện thế U', 'Voltage U', { size: 19, weight: 800, fill: '#047857' }) +
    T(296, 88, 'Đơn vị: V, mV, kV', 'Units: V, mV, kV', { size: 18, weight: 700, fill: '#059669' }) +
    T(296, 128, '1 kV = 1 000 V', '1 kV = 1 000 V', { size: 18, weight: 700, fill: '#334155' }) +
    T(296, 168, 'Vôn kế: song song', 'Voltmeter: parallel', { size: 18, weight: 700, fill: '#0f172a' }),
    212
  );

  /* 5. Connect figure linking p8-circuits & p8-current-effects to p8-meters */
  var picConnect = card(
    '<rect x="16" y="16" width="368" height="112" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>' +
    T(200, 48, 'Bài Mạch điện: sơ đồ kín + cực pin', 'Circuits: closed loop + cell polarity', { size: 18, weight: 700, fill: '#1d4ed8' }) +
    T(200, 100, 'Dòng đi từ cực (+) qua đèn về cực (−)', 'Current flows from (+) through lamp to (−)', { size: 18, weight: 700, fill: '#334155' }) +
    '<path d="M200 130 V158 M193 149 L200 158 L207 149" fill="none" stroke="#64748b" stroke-width="3" stroke-linecap="round"/>' +
    '<rect x="16" y="162" width="368" height="116" rx="12" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>' +
    T(200, 196, 'Lắp đồng hồ đo đúng chốt (+), (−)', 'Connect meters matching (+) and (−)', { size: 18, weight: 700, fill: '#047857' }) +
    T(200, 248, 'Ampe kế nối tiếp, Vôn kế song song', 'Ammeter in series, Voltmeter in parallel', { size: 18, weight: 700, fill: '#065f46' }),
    294
  );

  root.KL.registerLesson({
    id: 'p8-meters',
    version: 1,
    minutes: 25,
    summary: {
      vi: 'Vì sao dùng ampe kế phải mắc nối tiếp, còn vôn kế lại mắc song song, và số ghi trên pin nói lên điều gì?',
      en: 'Why must an ammeter go in series while a voltmeter goes in parallel, and what does the voltage on a battery tell us?'
    },
    terms: [
      { vi: 'cường độ dòng điện', en: 'electric current' },
      { vi: 'ampe kế', en: 'ammeter' },
      { vi: 'hiệu điện thế', en: 'voltage' },
      { vi: 'vôn kế', en: 'voltmeter' }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Thực hành đo cường độ dòng điện và hiệu điện thế', en: 'Measuring current and voltage in the lab' }, url: 'https://www.youtube.com/watch?v=3mBVqlW8OSo' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Cường độ dòng điện và hiệu điện thế', en: 'Current and voltage' }, url: 'https://www.youtube.com/watch?v=FPQfb1D2cSY' },
      { kind: 'video', lang: 'vi', source: 'BÀI GIẢNG KHOA HỌC TỰ NHIÊN', verified: '2026-12-17', title: { vi: 'Cách mắc ampe kế và vôn kế', en: 'How to connect ammeters and voltmeters' }, url: 'https://www.youtube.com/watch?v=fj6WAOMfp7U' },
      {
        kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Cách mắc ampe kế nối tiếp và vôn kế song song', en: 'How to connect an ammeter in series and voltmeter in parallel' },
        url: 'https://www.youtube.com/results?search_query=how+to+connect+ammeter+in+series+and+voltmeter+in+parallel'
      },
      {
        kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Giải thích cường độ dòng điện A và hiệu điện thế V', en: 'Electric current amps and voltage volts explained' },
        url: 'https://www.youtube.com/results?search_query=electric+current+amps+voltage+volts+explained+middle+school'
      }
    ],
    steps: {
      hook: {
        scenario: {
          vi: 'Cũng một bóng đèn nhỏ 6 V, nhưng khi nối với pin 1,5 V đèn chỉ sáng mờ, còn nối với nguồn 6 V đèn sáng rực rỡ.',
          en: 'The same 6 V bulb glows dimly on a 1.5 V battery, yet shines brightly on a 6 V power supply.'
        },
        prompt: {
          vi: 'Đại lượng nào tăng lên khi thay pin 1,5 V bằng nguồn 6 V khiến đèn sáng rõ hơn?',
          en: 'Which quantities increase when switching from 1.5 V to 6 V, making the bulb shine brighter?'
        },
        figure: {
          svg: picHook,
          alt: {
            vi: 'So sánh bóng đèn sáng mờ với pin 1,5 V và sáng rõ với nguồn 6 V.',
            en: 'Comparison of a dim bulb on 1.5 V and a bright bulb on 6 V.'
          }
        },
        options: [
          { text: { vi: 'Hiệu điện thế nguồn lớn hơn làm cường độ dòng điện qua đèn tăng lên', en: 'Higher source voltage produces a larger electric current through the bulb' } },
          { text: { vi: 'Nguồn 6 V làm dây tóc bóng đèn dài ra gấp bốn lần', en: 'The 6 V source stretches the bulb filament four times longer' } },
          { text: { vi: 'Cường độ dòng điện giữ nguyên, chỉ có vỏ thuỷ tinh sáng hơn', en: 'Current stays the same; only the glass shell becomes brighter' } }
        ],
        answer: 0,
        reveal: {
          vi: 'Số vôn (V) cho biết hiệu điện thế — khả năng sinh ra dòng điện của nguồn; hiệu điện thế lớn hơn tạo ra dòng điện mạnh hơn (cường độ dòng điện lớn hơn) nên đèn sáng hơn.',
          en: 'Volts (V) measure voltage — the source’s ability to drive current; higher voltage drives a larger current (in amps), making the bulb brighter.'
        }
      },
      explore: {
        intro: {
          vi: 'Chọn ampe kế hoặc vôn kế, thử mắc nối tiếp và song song, rồi tăng nguồn lên 6 V để quan sát kim đồng hồ và số đo.',
          en: 'Pick the ammeter or voltmeter, test series and parallel connections, and raise the source to 6 V to observe the dial.'
        },
        widget: 'p8-meters/meter-lab',
        tasks: [
          { id: 't-ammeter-series', text: { vi: 'Mắc ampe kế (A) nối tiếp để đọc cường độ dòng điện.', en: 'Connect the ammeter (A) in series to read current.' }, auto: true },
          { id: 't-voltmeter-parallel', text: { vi: 'Đổi sang vôn kế (V) và mắc song song hai đầu đèn.', en: 'Switch to voltmeter (V) and connect it in parallel.' }, auto: true },
          { id: 't-voltage-6', text: { vi: 'Tăng nguồn lên 6 V khi đang mắc đúng đồng hồ đo.', en: 'Raise the source to 6 V with a properly connected meter.' }, auto: true },
          { id: 't-wrong-place', text: { vi: 'Thử mắc sai cách một lần để xem cảnh báo mạch đo.', en: 'Try an incorrect connection once to see the circuit warning.' }, auto: true }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            items: [
              {
                text: { vi: 'Ampe kế mắc nối tiếp đo cường độ I (A, mA). Vôn kế mắc song song đo hiệu điện thế U (V).', en: 'Ammeter in series measures current I (A, mA). Voltmeter in parallel measures voltage U (V).' },
                alt: { vi: 'Sơ đồ mắc ampe kế nối tiếp với đèn và vôn kế mắc song song hai đầu đèn.', en: 'Diagrams of an ammeter in series and a voltmeter in parallel across a bulb.' },
                svg: picMeters
              },
              {
                text: { vi: 'Mạch nối tiếp có số chỉ A1 trước đèn bằng A2 sau đèn: bóng đèn không "ăn bớt" dòng điện.', en: 'In a series loop, A1 before the bulb equals A2 after it: bulbs do not consume current.' },
                alt: { vi: 'Hai ampe kế A1 và A2 ở trước và sau bóng đèn cùng chỉ 0,5 A.', en: 'Ammeters A1 and A2 before and after a bulb both reading 0.5 A.' },
                svg: picSameCurrent
              }
            ]
          },
          {
            type: 'callout',
            kind: 'warning',
            text: {
              vi: '**An toàn điện:** Chỉ thực hành nguồn dưới 40 V (pin 1,5 V – 6 V); trên 40 V gây dòng quá 70 mA, lưới 220 V cực nguy hiểm. Cấm mắc trực tiếp ampe kế vào hai cực pin.',
              en: '**Electrical safety:** Use lab sources below 40 V (1.5 V – 6 V); over 40 V can drive > 70 mA, and 220 V mains are lethal. Never wire an ammeter straight across a battery.'
            }
          },
          {
            type: 'callout',
            kind: 'myth',
            text: {
              vi: '**Dòng điện chảy qua bóng đèn bị đèn "dùng hết" nên ra khỏi đèn yếu đi.** Sai. Dòng điện trong mạch nối tiếp có cường độ như nhau ở mọi điểm; bóng đèn chỉ chuyển năng lượng điện thành ánh sáng và nhiệt.',
              en: '**Current gets used up inside the bulb and exits weaker.** Wrong. Current is identical at every point in a series loop; the bulb converts electrical energy into light and heat.'
            }
          },
          {
            type: 'check',
            question: {
              id: 'p8me-chk1',
              type: 'mcq',
              kind: 'explain',
              prompt: {
                vi: 'Để đo hiệu điện thế giữa hai đầu một bóng đèn đang sáng bằng vôn kế, ta phải mắc vôn kế như thế nào?',
                en: 'To measure the voltage across a glowing light bulb with a voltmeter, how must you connect it?'
              },
              explain: {
                vi: 'Vôn kế luôn mắc song song với thiết bị cần đo, chốt dương (+) nối về phía cực dương (+) của nguồn điện.',
                en: 'A voltmeter is always connected in parallel across the component, with its (+) terminal toward the positive pole of the source.'
              },
              options: [
                {
                  text: { vi: 'Mắc song song hai đầu đèn, đúng chốt (+)', en: 'In parallel across the bulb, matching (+)' },
                  feedback: { vi: 'Chính xác: mắc song song giúp vôn kế đo đúng độ chênh điện thế giữa hai đầu bóng đèn.', en: 'Exact: parallel connection measures the potential difference across the bulb’s two ends.' },
                  correct: true
                },
                {
                  text: { vi: 'Mắc nối tiếp ngay trên đường dây dẫn sát cạnh bóng đèn như một công tắc', en: 'In series directly along the wire right beside the bulb like a light switch' },
                  feedback: { vi: 'Mắc nối tiếp là cách mắc của ampe kế; vôn kế mắc nối tiếp sẽ cản dòng làm đèn tắt.', en: 'Series is for ammeters; a voltmeter in series blocks current so the bulb goes dark.' }
                },
                {
                  text: { vi: 'Mắc tuỳ ý nối tiếp hay song song đều cho cùng số đo', en: 'Either series or parallel gives the same reading' },
                  feedback: { vi: 'Hai cách mắc khác hẳn nhau: vôn kế bắt buộc mắc song song.', en: 'The two setups behave completely differently; a voltmeter must go in parallel.' }
                }
              ]
            }
          }
        ]
      },
      summary: {
        figure: {
          svg: picSummary,
          alt: {
            vi: 'Bảng tóm tắt cường độ dòng điện I (đơn vị A, mA, ampe kế mắc nối tiếp) và hiệu điện thế U (đơn vị V, mV, kV, vôn kế mắc song song).',
            en: 'Summary card comparing current I (A, mA, ammeter in series) and voltage U (V, mV, kV, voltmeter in parallel).'
          }
        },
        keyPoints: [
          { text: { vi: 'Ampe kế mắc nối tiếp đo cường độ I (đơn vị A, mA).', en: 'Ammeter in series measures current I (in A or mA).' }, svg: picMeters, alt: { vi: 'Sơ đồ mắc ampe kế nối tiếp và vôn kế song song.', en: 'Ammeter in series and voltmeter in parallel.' } },
          { text: { vi: 'Vôn kế mắc song song đo hiệu điện thế U (V, mV, kV).', en: 'Voltmeter in parallel measures voltage U (V, mV, kV).' }, svg: picHook, alt: { vi: 'Đèn sáng mờ ở 1,5 V và sáng rõ ở 6 V.', en: 'Dim bulb at 1.5 V and bright bulb at 6 V.' } },
          { text: { vi: 'Mạch nối tiếp có dòng điện trước và sau đèn bằng nhau.', en: 'In a series loop, current before and after the bulb is equal.' }, svg: picSameCurrent, alt: { vi: 'Ampe kế A1 và A2 cùng chỉ 0,5 A.', en: 'Ammeters A1 and A2 both reading 0.5 A.' } }
        ],
        links: [
          {
            lesson: 'p8-circuits',
            note: {
              vi: 'Dùng đúng kí hiệu sơ đồ mạch điện và quy ước chiều dòng điện từ bài Mạch điện để xác định chốt (+) và (−) của ampe kế, vôn kế.',
              en: 'Use circuit symbols and current direction from Electric Circuits to match (+) and (−) terminals on every meter.'
            }
          },
          {
            lesson: 'p8-current-effects',
            note: {
              vi: 'Hiệu điện thế nguồn càng lớn thì dòng điện càng mạnh, khiến tác dụng phát sáng và tác dụng nhiệt trên bóng đèn càng rõ rệt.',
              en: 'Higher voltage drives stronger current, making light and thermal effects noticeably stronger.'
            }
          }
        ]
      },
      practice: {
        questions: [
          {
            id: 'p8me-p1',
            type: 'mcq',
            kind: 'connect',
            prompt: {
              vi: 'Nối với bài Mạch điện: trong một mạch kín có 1 nguồn pin, 1 công tắc và 1 bóng đèn, nếu muốn thêm ampe kế để đo dòng qua đèn thì mắc nó vào đâu và theo chiều chốt nào?',
              en: 'Connecting to Electric Circuits: in a closed loop with a cell, switch, and bulb, where should you insert an ammeter and how should its terminals face?'
            },
            figure: {
              svg: picConnect,
              alt: {
                vi: 'Sơ đồ nối quy ước chiều dòng điện bài Mạch điện với cách chọn chốt dương âm cho ampe kế và vôn kế.',
                en: 'Diagram linking circuit current direction to proper (+) and (−) terminal placement for ammeter and voltmeter.'
              }
            },
            explain: {
              vi: 'Ampe kế mắc nối tiếp trong vòng mạch sao cho dòng điện đi từ cực dương nguồn vào chốt (+) rồi ra chốt (−) của ampe kế.',
              en: 'Insert the ammeter in series in the loop so current from the positive cell pole enters the (+) terminal and leaves the (−) terminal.'
            },
            options: [
              {
                text: { vi: 'Mắc nối tiếp, chốt (+) về cực dương nguồn', en: 'In series, (+) toward the positive pole' },
                feedback: { vi: 'Chuẩn xác: lắp đúng chốt giúp kim ampe kế quay thuận chiều thang đo và không bị cong kim.', en: 'Spot on: matching polarity makes the needle deflect cleanly up the scale.' },
                correct: true
              },
              {
                text: { vi: 'Mắc song song trực tiếp với hai cực pin, chốt (+) nối với cực âm pin', en: 'In parallel straight across the battery, wiring (+) to the negative pole' },
                feedback: { vi: 'Mắc ampe kế trực tiếp vào hai cực pin gây đoản mạch rất nguy hiểm và dễ cháy đồng hồ.', en: 'Connecting an ammeter across a battery creates a dangerous short circuit.' }
              },
              {
                text: { vi: 'Mắc song song với bóng đèn, không cần để ý chốt (+) hay (−)', en: 'In parallel with the bulb, ignoring (+) and (−) markings' },
                feedback: { vi: 'Mắc song song là cách mắc của vôn kế, và cả hai đồng hồ kim đều cần đúng chốt (+) và (−).', en: 'Parallel is for voltmeters, and analog meters always require correct (+) and (−) polarity.' }
              }
            ]
          },
          {
            id: 'p8me-p2',
            type: 'mcq',
            kind: 'compute',
            prompt: {
              vi: 'Một bóng đèn LED tiêu thụ dòng điện có cường độ I = 0,25 A. Đổi sang miliampe (mA), giá trị này bằng bao nhiêu?',
              en: 'An LED bulb draws a current of I = 0.25 A. Converted to milliamperes (mA), what is this value?'
            },
            explain: {
              vi: 'Vì 1 A = 1 000 mA nên 0,25 A = 0,25 × 1 000 mA = 250 mA.',
              en: 'Since 1 A = 1 000 mA, 0.25 A = 0.25 × 1 000 mA = 250 mA.'
            },
            options: [
              {
                text: { vi: '250 mA', en: '250 mA' },
                feedback: { vi: 'Chính xác: nhân 0,25 với 1 000 ta được 250 mA.', en: 'Correct: multiplying 0.25 by 1 000 gives 250 mA.' },
                correct: true
              },
              {
                text: { vi: '25 mA', en: '25 mA' },
                feedback: { vi: '1 A bằng 1 000 mA chứ không phải 100 mA.', en: '1 A equals 1 000 mA, not 100 mA.' }
              },
              {
                text: { vi: '2 500 mA', en: '2 500 mA' },
                feedback: { vi: '2 500 mA bằng 2,5 A, lớn gấp 10 lần 0,25 A.', en: '2 500 mA equals 2.5 A, ten times larger than 0.25 A.' }
              }
            ]
          },
          {
            id: 'p8me-p3',
            type: 'mcq',
            kind: 'find-error',
            prompt: {
              vi: 'Trong giờ thực hành, Bình mắc hai chốt của ampe kế trực tiếp vào hai cực của bộ pin 6 V để "đo dòng điện của pin". Thầy giáo lập tức ngăn lại vì sao?',
              en: 'In lab, Binh wired an ammeter’s two terminals directly across a 6 V battery to "measure the battery’s current." Why did the teacher stop him immediately?'
            },
            explain: {
              vi: 'Ampe kế có điện trở rất nhỏ nên không bao giờ được mắc trực tiếp vào hai cực nguồn điện; làm vậy sẽ gây đoản mạch, làm nóng dây và hỏng ampe kế.',
              en: 'An ammeter has very low resistance, so wiring it directly across a battery causes a short circuit that overheats wires and damages the meter.'
            },
            options: [
              {
                text: { vi: 'Gây đoản mạch dòng quá lớn, làm hỏng ampe kế và nóng pin', en: 'It causes a short circuit with huge current, damaging the meter' },
                feedback: { vi: 'Rất đúng: muốn đo nguồn pin 6 V trực tiếp thì phải dùng vôn kế (V), không dùng ampe kế (A).', en: 'Spot on: to measure a battery directly, use a voltmeter (V), never an ammeter (A).' },
                correct: true
              },
              {
                text: { vi: 'Pin 6 V có hiệu điện thế quá nhỏ nên kim ampe kế không nhúc nhích', en: 'A 6 V battery is too weak to move the ammeter needle' },
                feedback: { vi: 'Ngược lại, dòng đoản mạch từ pin 6 V rất lớn làm kim vọt kịch thang ngay lập tức.', en: 'Quite the opposite: short-circuit current from 6 V slams the needle past full scale.' }
              },
              {
                text: { vi: 'Ampe kế chỉ đo được hiệu điện thế chứ không đo được dòng điện', en: 'An ammeter only measures voltage, not electric current' },
                feedback: { vi: 'Ampe kế đo cường độ dòng điện, nhưng bắt buộc mắc nối tiếp với thiết bị tiêu thụ điện.', en: 'An ammeter measures current, but must always be wired in series with a load.' }
              }
            ]
          },
          {
            id: 'p8me-p4',
            type: 'mcq',
            kind: 'what-if',
            prompt: {
              vi: 'Trong mạch nối tiếp gồm pin 6 V và một bóng đèn, ampe kế A1 đặt trước đèn chỉ 0,5 A. Nếu chuyển ampe kế sang vị trí A2 ngay sau đèn thì số chỉ là bao nhiêu?',
              en: 'In a series loop with a 6 V battery and one bulb, ammeter A1 before the bulb reads 0.5 A. What will it read if moved to A2 right after the bulb?'
            },
            explain: {
              vi: 'Trong mạch mắc nối tiếp không rẽ nhánh, cường độ dòng điện tại mọi điểm đều bằng nhau nên ampe kế ở A2 vẫn chỉ 0,5 A.',
              en: 'In a single series loop, current is the same at every point, so moving the ammeter to A2 still gives 0.5 A.'
            },
            options: [
              {
                text: { vi: 'Vẫn bằng 0,5 A', en: 'Still 0.5 A' },
                feedback: { vi: 'Chuẩn xác: dòng điện đi qua bóng đèn không hề bị hao hụt về cường độ.', en: 'Exact: current does not get reduced as it passes through the bulb.' },
                correct: true
              },
              {
                text: { vi: 'Giảm xuống 0,25 A vì đèn dùng mất một nửa', en: 'Drops to 0.25 A since the bulb uses half' },
                feedback: { vi: 'Bóng đèn chuyển hoá năng lượng điện chứ không tiêu thụ bớt số lượng hạt mang điện.', en: 'The bulb transforms electrical energy, not the amount of charge flowing per second.' }
              },
              {
                text: { vi: 'Bằng 0 A vì dòng điện dừng lại trong bóng đèn', en: 'Drops to 0 A since current stops inside the bulb' },
                feedback: { vi: 'Nếu dòng điện dừng lại thì mạch không còn kín và đèn sẽ tắt ngay.', en: 'If current stopped inside the bulb, the circuit would stop flowing and go dark.' }
              }
            ]
          }
        ]
      },
      apply: {
        intro: {
          vi: 'Đọc số ghi điện áp và dòng điện trên pin, bộ sạc và thiết bị quen thuộc quanh con.',
          en: 'Interpret voltage and current ratings on batteries, chargers, and everyday devices.'
        },
        questions: [
          {
            id: 'p8me-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Trên củ sạc điện thoại ghi "Output: 5 V – 2 A". Hai con số này cho biết điều gì?',
              en: 'A phone charger label reads "Output: 5 V – 2 A." What do these two numbers indicate?'
            },
            explain: {
              vi: '5 V là hiệu điện thế đầu ra (an toàn dưới 40 V), còn 2 A (tức 2 000 mA) là cường độ dòng điện tối đa củ sạc cung cấp cho điện thoại.',
              en: '5 V is the output voltage (well below 40 V), and 2 A (2 000 mA) is the maximum current it can supply.'
            },
            options: [
              {
                text: { vi: 'Hiệu điện thế 5 V và dòng tối đa 2 A', en: '5 V voltage and 2 A max current' },
                feedback: { vi: 'Đúng rồi: củ sạc hạ điện áp mạng 220 V xuống 5 V an toàn để nạp pin điện thoại.', en: 'Right: the charger steps 220 V mains down to a safe 5 V for charging your phone.' },
                correct: true
              },
              {
                text: { vi: 'Sạc đầy pin điện thoại trong 5 giờ và dùng liên tục được 2 ngày', en: 'Charges the phone battery fully in 5 hours and runs for 2 days' },
                feedback: { vi: 'Kí hiệu V là vôn (hiệu điện thế) và A là ampe (cường độ dòng điện), không phải giờ hay ngày.', en: 'V stands for volts (voltage) and A stands for amps (current), not hours or days.' }
              },
              {
                text: { vi: 'Cường độ dòng điện 5 V và hiệu điện thế 2 A', en: 'Current of 5 V and voltage of 2 A' },
                feedback: { vi: 'Đảo ngược đơn vị rồi: V đo hiệu điện thế, còn A đo cường độ dòng điện.', en: 'Units are swapped: V measures voltage and A measures current.' }
              }
            ]
          },
          {
            id: 'p8me-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Một bóng đèn xe đạp ghi "6 V – 0,5 A". Nếu nối bóng đèn này với nguồn pin 1,5 V thì đèn hoạt động thế nào?',
              en: 'A bicycle lamp is rated "6 V – 0.5 A." How will it behave if connected to a 1.5 V battery?'
            },
            explain: {
              vi: 'Nguồn 1,5 V nhỏ hơn nhiều so với hiệu điện thế định mức 6 V nên dòng điện qua đèn nhỏ hơn 0,5 A, đèn sáng rất yếu (mờ) nhưng không bị cháy.',
              en: '1.5 V is far below the 6 V rating, so the current stays well below 0.5 A and the lamp glows very dimly without burning out.'
            },
            options: [
              {
                text: { vi: 'Đèn sáng rất mờ vì hiệu điện thế 1,5 V nhỏ hơn mức 6 V', en: 'It glows very dimly since 1.5 V is much lower than 6 V' },
                feedback: { vi: 'Chính xác: chỉ khi dùng nguồn lớn hơn 6 V quá nhiều thì đèn mới có nguy cơ cháy.', en: 'Exact: only a voltage well above 6 V risks burning out the bulb.' },
                correct: true
              },
              {
                text: { vi: 'Đèn cháy ngay lập tức vì điện áp không khớp', en: 'It burns out immediately because the voltages differ' },
                feedback: { vi: 'Điện áp thấp hơn mức định mức chỉ làm đèn yếu, không làm cháy bóng.', en: 'Under-voltage only dims the lamp; over-voltage burns it out.' }
              },
              {
                text: { vi: 'Đèn vẫn sáng đúng công suất vì mọi bóng đèn tự giữ 0,5 A', en: 'It shines at full brightness since bulbs lock at 0.5 A' },
                feedback: { vi: 'Cường độ dòng điện qua đèn phụ thuộc vào hiệu điện thế nguồn đặt vào hai đầu đèn.', en: 'Current through a lamp depends on the voltage applied across it.' }
              }
            ]
          },
          {
            id: 'p8me-a3',
            type: 'open',
            kind: 'real-world',
            prompt: {
              vi: 'Vì sao thực hành trên lớp chỉ dùng pin 1,5 V – 6 V mà tuyệt đối không dùng ổ cắm điện gia đình 220 V? Hãy nhắc lại ngưỡng điện áp an toàn trong SGK.',
              en: 'Why do school labs use only 1.5 V – 6 V batteries and never 220 V wall outlets? Include the safety voltage threshold from the textbook.'
            },
            explain: {
              vi: 'SGK nêu ngưỡng an toàn thực hành là dưới 40 V; tiếp xúc điện áp trên 40 V có thể gây dòng quá 70 mA qua cơ thể, còn lưới điện 220 V dễ gây điện giật chết người.',
              en: 'The textbook sets the lab safety limit below 40 V; contact above 40 V can send over 70 mA through the body, making 220 V mains extremely lethal.'
            },
            model: {
              vi: 'Nguồn thực hành phải dưới 40 V (như pin 1,5 V – 6 V) để đảm bảo an toàn. Nếu chạm vào nguồn trên 40 V có thể xuất hiện dòng điện quá 70 mA chạy qua cơ thể gây nguy hiểm; mạng điện gia đình 220 V lớn gấp hơn 5 lần ngưỡng này nên tuyệt đối không dùng làm thí nghiệm.',
              en: 'Lab sources must stay below 40 V (like 1.5 V – 6 V batteries) for safety. Touching voltages above 40 V can drive more than 70 mA through the body; 220 V household mains exceed that limit more than fivefold and must never be used for experiments.'
            },
            points: [
              { vi: 'Nêu đúng ngưỡng an toàn dưới 40 V (và dòng nguy hiểm trên 70 mA)', en: 'States the below-40 V safety limit (and > 70 mA hazard)' },
              { vi: 'Giải thích điện gia đình 220 V cao hơn nhiều nên gây nguy cơ điện giật chết người', en: 'Explains 220 V mains far exceed safe limits and pose a fatal shock hazard' }
            ]
          }
        ]
      },
      review: {
        cards: [
          {
            id: 'p8me-r1',
            front: { vi: 'Đơn vị của cường độ dòng điện là gì? Đổi 1 A sang mA.', en: 'What is the unit of electric current? Convert 1 A to mA.' },
            back: { vi: 'Đơn vị là ampe (A) hoặc miliampe (mA); 1 A = 1 000 mA.', en: 'Ampere (A) or milliampere (mA); 1 A = 1 000 mA.' }
          },
          {
            id: 'p8me-r2',
            front: { vi: 'Đơn vị của hiệu điện thế là gì? Đổi 1 kV sang V và 1 mV sang V.', en: 'What is the unit of voltage? Convert 1 kV and 1 mV to V.' },
            back: { vi: 'Đơn vị là vôn (V); 1 kV = 1 000 V; 1 mV = 0,001 V.', en: 'Volt (V); 1 kV = 1 000 V; 1 mV = 0.001 V.' }
          },
          {
            id: 'p8me-r3',
            front: { vi: 'Phân biệt cách mắc ampe kế và vôn kế trong mạch điện.', en: 'Compare how to connect an ammeter versus a voltmeter.' },
            back: { vi: 'Ampe kế mắc nối tiếp; vôn kế mắc song song. Cả hai đều nối chốt (+) về phía cực (+) nguồn.', en: 'Ammeter in series; voltmeter in parallel. Both connect (+) toward the source’s (+) pole.' }
          },
          {
            id: 'p8me-r4',
            front: { vi: 'Vì sao không được mắc trực tiếp ampe kế vào hai cực pin?', en: 'Why must an ammeter never be wired directly across a battery?' },
            back: { vi: 'Sẽ gây đoản mạch, dòng điện tăng vọt làm hỏng ampe kế và nóng pin.', en: 'It causes a short circuit with huge current that damages the meter and overheats the battery.' }
          },
          {
            id: 'p8me-r5',
            front: { vi: 'Trong mạch nối tiếp gồm pin và đèn, cường độ dòng điện trước và sau đèn thế nào?', en: 'In a series loop with a battery and bulb, how do currents before and after the bulb compare?' },
            back: { vi: 'Bằng nhau: bóng đèn không làm giảm cường độ dòng điện.', en: 'They are equal: the bulb does not use up electric current.' }
          }
        ]
      }
    }
  });
})(typeof window === 'undefined' ? globalThis : window);
