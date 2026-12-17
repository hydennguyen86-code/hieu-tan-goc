(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t;
  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }

  function figHook() {
    var inner = [
      '<rect x="14" y="14" width="156" height="184" rx="12" fill="#f1f5f9" stroke="#334155" stroke-width="2"/>',
      T(92, 42, 'Than chì & Than hoạt tính', 'Graphite & Charcoal', { size: 15, weight: 700, fill: '#0f172a' }),
      '<rect x="52" y="76" width="80" height="46" rx="8" fill="#334155"/>',
      T(92, 168, 'Đều là phi kim C', 'Both are carbon', { size: 15, fill: '#475569' }),

      '<rect x="190" y="14" width="156" height="184" rx="12" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>',
      T(268, 42, 'Lưu huỳnh & Chlorine', 'Sulfur & Chlorine', { size: 15, weight: 700, fill: '#92400e' }),
      '<circle cx="246" cy="100" r="22" fill="#fde047" stroke="#ca8a04" stroke-width="2.5"/>',
      '<circle cx="294" cy="100" r="22" fill="#bbf7d0" stroke="#16a34a" stroke-width="2.5"/>',
      T(268, 168, 'Rắn (S) và khí (Cl₂)', 'Solid (S) & gas (Cl₂)', { size: 15, fill: '#78350f' })
    ];
    return '<svg viewBox="0 0 360 212" xmlns="http://www.w3.org/2000/svg">' + inner.join('') + '</svg>';
  }

  function figUses() {
    var inner = [
      '<rect x="14" y="14" width="332" height="184" rx="12" fill="#f8fafc" stroke="#0f766e" stroke-width="2"/>',
      T(180, 40, 'Ứng dụng 3 phi kim quan trọng', 'Uses of 3 key non-metals', { size: 15, weight: 700, fill: '#0f172a' }),
      '<rect x="26" y="64" width="96" height="118" rx="8" fill="#f1f5f9" stroke="#475569" stroke-width="2"/>',
      T(74, 96, 'Carbon (C)', 'Carbon (C)', { size: 15, weight: 700, fill: '#1e293b' }),
      T(74, 144, 'Hấp phụ, bút chì', 'Adsorb, pencils', { size: 15, fill: '#475569' }),
      '<rect x="132" y="64" width="96" height="118" rx="8" fill="#fef9c3" stroke="#ca8a04" stroke-width="2"/>',
      T(180, 96, 'Lưu huỳnh (S)', 'Sulfur (S)', { size: 15, weight: 700, fill: '#854d0e' }),
      T(180, 144, 'H₂SO₄, cao su', 'H₂SO₄, rubber', { size: 15, fill: '#a16207' }),
      '<rect x="238" y="64" width="96" height="118" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>',
      T(286, 96, 'Chlorine (Cl₂)', 'Chlorine (Cl₂)', { size: 15, weight: 700, fill: '#166534' }),
      T(286, 144, 'Khử trùng, Javel', 'Disinfect, bleach', { size: 15, fill: '#15803d' })
    ];
    return '<svg viewBox="0 0 360 212" xmlns="http://www.w3.org/2000/svg">' + inner.join('') + '</svg>';
  }

  function figPhysicalDiff() {
    var inner = [
      '<rect x="14" y="14" width="156" height="184" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>',
      T(92, 42, 'Kim loại', 'Metals', { size: 15, weight: 700, fill: '#1e40af' }),
      T(92, 92, 'Dẫn điện tốt', 'Good conductors', { size: 15, fill: '#1d4ed8' }),
      T(92, 136, 'Hầu hết rắn (trừ Hg)', 'Mostly solid (not Hg)', { size: 15, fill: '#1d4ed8' }),
      T(92, 176, 't°nc, D thường cao', 'Higher m.p. & density', { size: 15, fill: '#1d4ed8' }),

      '<rect x="190" y="14" width="156" height="184" rx="12" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>',
      T(268, 42, 'Phi kim', 'Non-metals', { size: 15, weight: 700, fill: '#92400e' }),
      T(268, 92, 'Thường không dẫn điện', 'Usually insulators', { size: 15, fill: '#78350f' }),
      T(268, 136, 'Rắn, lỏng (Br₂), khí', 'Solid, liquid, gas', { size: 15, fill: '#78350f' }),
      T(268, 176, 't°nc, D thường thấp', 'Lower m.p. & density', { size: 15, fill: '#78350f' })
    ];
    return '<svg viewBox="0 0 360 212" xmlns="http://www.w3.org/2000/svg">' + inner.join('') + '</svg>';
  }

  function figChemDiff() {
    var inner = [
      '<rect x="14" y="14" width="332" height="184" rx="12" fill="#f8fafc" stroke="#4f46e5" stroke-width="2"/>',
      T(180, 42, 'Khác nhau về tính chất hoá học', 'Chemical differences', { size: 15, weight: 700, fill: '#312e81' }),
      '<rect x="28" y="66" width="144" height="114" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>',
      T(100, 96, 'Kim loại: nhường e', 'Metal: loses e⁻', { size: 15, weight: 700, fill: '#1e40af' }),
      T(100, 142, 'Na⁺ · Oxide base MgO', 'Na⁺ · Basic MgO', { size: 15, fill: '#1d4ed8' }),
      '<rect x="188" y="66" width="144" height="114" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>',
      T(260, 96, 'Phi kim: nhận e', 'Non-metal: gains e⁻', { size: 15, weight: 700, fill: '#92400e' }),
      T(260, 142, 'Cl⁻ · Oxide acid SO₂', 'Cl⁻ · Acidic SO₂', { size: 15, fill: '#78350f' })
    ];
    return '<svg viewBox="0 0 360 212" xmlns="http://www.w3.org/2000/svg">' + inner.join('') + '</svg>';
  }

  function figSummaryMap() {
    var inner = [
      '<rect x="86" y="12" width="188" height="50" rx="12" fill="#fef3c7" stroke="#d97706" stroke-width="2.5"/>',
      T(180, 34, 'Phi kim vs Kim loại', 'Non-metals vs Metals', { size: 16, weight: 700, fill: '#92400e' }),
      '<line x1="130" y1="62" x2="88" y2="110" stroke="#475569" stroke-width="2.5"/>',
      '<line x1="230" y1="62" x2="272" y2="110" stroke="#475569" stroke-width="2.5"/>',
      '<rect x="14" y="112" width="148" height="86" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>',
      T(88, 142, 'Vật lí', 'Physical', { size: 15, weight: 700, fill: '#1e40af' }),
      T(88, 174, 'Dẫn điện, thể, t°nc', 'Conduct, state, m.p.', { size: 15, fill: '#1d4ed8' }),
      '<rect x="198" y="112" width="148" height="86" rx="10" fill="#ecfdf5" stroke="#10b981" stroke-width="2"/>',
      T(272, 142, 'Hoá học', 'Chemical', { size: 15, weight: 700, fill: '#065f46' }),
      T(272, 174, 'Ion âm/dương, oxide', 'Ions & oxides', { size: 15, fill: '#047857' })
    ];
    return '<svg viewBox="0 0 360 212" xmlns="http://www.w3.org/2000/svg">' + inner.join('') + '</svg>';
  }

  function figKpCard(bg, st, vi, en) {
    return '<svg viewBox="0 0 320 140" xmlns="http://www.w3.org/2000/svg">' +
      '<rect x="12" y="12" width="296" height="116" rx="14" fill="' + bg + '" stroke="' + st + '" stroke-width="2.5"/>' +
      T(160, 62, vi, en, { size: 17, weight: 700, fill: '#0f172a' }) +
      '</svg>';
  }

  function figConnectMetals() {
    var inner = [
      '<rect x="14" y="16" width="148" height="162" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>',
      T(88, 48, 'Kim loại (Bài 18)', 'Metals (Lesson 18)', { size: 15, weight: 700, fill: '#1e40af' }),
      T(88, 112, 'Nhường e → Na⁺, MgO', 'Lose e⁻ → Na⁺, MgO', { size: 15, fill: '#1d4ed8' }),
      '<line x1="166" y1="97" x2="192" y2="97" stroke="#334155" stroke-width="3"/>',
      '<polygon points="195,97 185,91 185,103" fill="#334155"/>',
      '<rect x="198" y="16" width="148" height="162" rx="12" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>',
      T(272, 48, 'Phi kim (Bài 21)', 'Non-metals (L21)', { size: 15, weight: 700, fill: '#92400e' }),
      T(272, 112, 'Nhận e → Cl⁻, SO₂', 'Gain e⁻ → Cl⁻, SO₂', { size: 15, fill: '#78350f' })
    ];
    return '<svg viewBox="0 0 360 194" xmlns="http://www.w3.org/2000/svg">' + inner.join('') + '</svg>';
  }

  KL.registerLesson({
    id: 'c9-nonmetals',
    version: 1,
    minutes: 25,
    summary: q(
      'Vì sao than hoạt tính lọc được nước, lưu huỳnh làm bền lốp xe, và phi kim khác kim loại ở điểm nào?',
      'Why does activated carbon filter water, sulfur strengthen tires, and how do non-metals differ from metals?'
    ),
    terms: [
      { vi: 'phi kim', en: 'non-metal' },
      { vi: 'tính hấp phụ', en: 'adsorption' },
      { vi: 'than hoạt tính', en: 'activated carbon' },
      { vi: 'ion dương / ion âm', en: 'cation / anion' },
      { vi: 'oxide acid / oxide base', en: 'acidic / basic oxide' }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'vninfographic', verified: '2026-12-17', title: { vi: 'Phi kim và kim loại', en: 'Non-metals and metals' }, url: 'https://www.youtube.com/watch?v=tGmWACy1zw0' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'So sánh tính chất', en: 'Comparing properties' }, url: 'https://www.youtube.com/watch?v=gE4NM5EODII' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-17', title: { vi: 'Ứng dụng phi kim', en: 'Uses of non-metals' }, url: 'https://www.youtube.com/watch?v=72zMq5ogOXU' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('So sánh kim loại và phi kim (tiếng Anh)', 'Metals vs non-metals properties (English)'), url: search('metals vs nonmetals physical chemical properties oxides') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Cơ chế hấp phụ của than hoạt tính (tiếng Anh)', 'How activated carbon adsorption works (English)'), url: search('how activated carbon filters water adsorption chemistry') }
    ],
    steps: {
      hook: {
        scenario: q(
          'Ruột bút chì đen nhánh (than chì) dẫn điện được, lưu huỳnh lại là bột vàng cách điện, còn chlorine lại là khí vàng lục khử trùng nước. Chúng đều thuộc nhóm nào?',
          'Dark pencil lead (graphite) conducts weakly, sulfur is a yellow insulating powder, and chlorine is a greenish gas disinfecting water. What group do they share?'
        ),
        figure: {
          svg: figHook(),
          alt: q('Carbon (than chì, than hoạt tính), lưu huỳnh (rắn) và chlorine (khí) đều là phi kim nhưng khác hẳn nhau về trạng thái.', 'Carbon (graphite, charcoal), solid sulfur, and gaseous chlorine are all non-metals in different states.')
        },
        prompt: q('Nhận xét nào đúng về trạng thái tồn tại của các phi kim ở nhiệt độ thường?', 'Which statement is true about the physical states of non-metals at room temperature?'),
        options: [
          { text: q('Có thể tồn tại ở cả ba thể: rắn, lỏng (bromine) và khí', 'Can exist in all three states: solid, liquid (bromine), and gas') },
          { text: q('Mọi phi kim ở nhiệt độ thường đều là chất khí không màu', 'Every non-metal at room temperature is a colorless gas') },
          { text: q('Mọi phi kim đều cứng và sáng bóng ánh kim như sắt', 'All non-metals are hard and shiny like iron') }
        ],
        answer: 0,
        reveal: q(
          'Đúng rồi! Ở nhiệt độ thường, phi kim rất đa dạng: khí (O₂, N₂, Cl₂, H₂), lỏng (Br₂) và rắn (C, S, P, Si).',
          'Right! At room temperature, non-metals span gases (O₂, N₂, Cl₂, H₂), liquid (Br₂), and solids (C, S, P, Si).'
        )
      },
      explore: {
        intro: q(
          'Phân loại từng nguyên tố vào cột Kim loại hoặc Phi kim, rồi bấm Nguyên tố tiếp để khám phá đặc điểm riêng của chúng.',
          'Classify each element as Metal or Non-metal, then tap Next element to see its properties.'
        ),
        widget: 'c9-nonmetals/element-sorter',
        tasks: [
          { id: 'c9nm-t1', auto: true, text: q('Phân loại đúng nguyên tố đầu tiên để xem giải thích tính chất.', 'Classify the first element correctly to view its property explanation.') },
          { id: 'c9nm-t2', auto: true, text: q('Phân loại đúng ít nhất 3 nguyên tố khác nhau (cả kim loại và phi kim).', 'Classify at least 3 elements correctly across metals and non-metals.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Ứng dụng phi kim và so sánh vật lí – hoá học với kim loại', 'Non-metal uses and physical/chemical comparison with metals'),
            items: [
              {
                svg: figUses(),
                alt: q('Ba phi kim thiết thực: carbon (than hoạt tính hấp phụ, bút chì), lưu huỳnh (H₂SO₄, lưu hoá cao su), chlorine (khử trùng, Javel).', 'Three practical non-metals: carbon, sulfur, and chlorine.'),
                text: q('Carbon dùng lọc màu/mùi, làm ruột bút chì; lưu huỳnh sản xuất H₂SO₄, lưu hoá cao su; chlorine khử trùng nước.', 'Carbon filters odors/colors; sulfur makes H₂SO₄ and vulcanizes rubber; chlorine disinfects water.')
              },
              {
                svg: figPhysicalDiff(),
                alt: q('Kim loại dẫn điện tốt, hầu hết rắn; phi kim thường không dẫn điện, có thể rắn/lỏng/khí, t°nc và D thấp hơn.', 'Metals conduct well and are mostly solid; non-metals usually insulate, exist in all 3 states, with lower m.p. and density.'),
                text: q('Phần lớn phi kim không dẫn điện, có nhiệt độ nóng chảy, sôi và khối lượng riêng nhỏ hơn kim loại.', 'Most non-metals do not conduct electricity and have lower melting/boiling points and densities than metals.')
              },
              {
                svg: figChemDiff(),
                alt: q('Kim loại nhường e tạo ion dương và oxide base (MgO); phi kim nhận e tạo ion âm và oxide acid (SO₂).', 'Metals lose e⁻ for cations and basic oxides (MgO); non-metals gain e⁻ for anions and acidic oxides (SO₂).'),
                text: q('Khi phản ứng, kim loại nhường e tạo ion dương và oxide base; phi kim nhận e tạo ion âm và oxide acid.', 'Metals lose electrons to form cations and basic oxides; non-metals gain electrons to form anions and acidic oxides.')
              }
            ]
          },
          {
            type: 'text',
            text: q(
              'Ngoại lệ cần nhớ: silicon tinh khiết là chất bán dẫn; than chì (carbon) dẫn điện nhưng yếu hơn kim loại; kim loại thuỷ ngân (Hg) ở thể lỏng.',
              'Key exceptions: pure silicon is a semiconductor; graphite (carbon) conducts electricity weakly; mercury (Hg) is a liquid metal.'
            )
          },
          {
            type: 'callout',
            kind: 'warning',
            text: q(
              'Khí chlorine (Cl₂) và khí SO₂ sinh ra khi đốt lưu huỳnh đều độc hại với đường hô hấp; tuyệt đối không tự trộn chất tẩy rửa hay đốt lưu huỳnh ở nhà.',
              'Chlorine gas (Cl₂) and SO₂ from burning sulfur are toxic to inhale; never mix household bleaches or burn sulfur at home.'
            )
          },
          {
            type: 'check',
            question: {
              id: 'c9nm-c1',
              type: 'mcq',
              prompt: q('Tính chất nào giúp than hoạt tính (dạng carbon vô định hình) được dùng trong mặt nạ phòng độc và máy lọc nước?', 'Which property allows activated carbon to be used in gas masks and water filters?'),
              options: [
                { text: q('Tính hấp phụ chất khí, chất màu, mùi', 'Adsorption of gases, colors, and odors'), correct: true, feedback: q('Chính xác! Bột than gỗ, than hoạt tính có bề mặt xốp hấp phụ mạnh chất khí và chất tan.', 'Correct! Activated carbon has a porous surface that strongly adsorbs gases and dissolved colors.') },
                { text: q('Tính dẫn điện vượt trội hơn hẳn kim loại đồng và bạc', 'Electrical conductivity far higher than copper and silver'), feedback: q('Than hoạt tính lọc sạch nhờ tính hấp phụ, không phải tính dẫn điện.', 'Activated carbon purifies by adsorption, not conductivity.') },
                { text: q('Tính dẻo dễ kéo thành sợi kim loại sáng bóng', 'Ductility to be drawn into shiny metallic wires'), feedback: q('Tính dẻo và ánh kim là đặc trưng của kim loại, không phải than hoạt tính.', 'Ductility and lustre are metal properties, not activated carbon\'s.') },
                { text: q('Phản ứng mãnh liệt với nước tạo thành khí oxygen', 'Violent reaction with water producing oxygen gas'), feedback: q('Than hoạt tính không phản ứng với nước tạo oxygen; nó giữ tạp chất bằng cơ chế hấp phụ.', 'Activated carbon does not react with water; it traps impurities by adsorption.') }
              ],
              explain: q('Than hoạt tính có tính hấp phụ, giữ lại các phân tử khí độc, chất màu và chất mùi trên bề mặt.', 'Activated carbon adsorbs toxic gases, dyes, and odor molecules onto its surface.')
            }
          }
        ]
      },
      summary: {
        figure: {
          svg: figSummaryMap(),
          alt: q('Sơ đồ so sánh phi kim và kim loại trên hai mặt vật lí và hoá học.', 'Concept map comparing non-metals and metals physically and chemically.'),
          caption: q('Hai mặt khác nhau cơ bản giữa phi kim và kim loại.', 'Physical and chemical contrasts between non-metals and metals.')
        },
        keyPoints: [
          {
            svg: figKpCard('#f1f5f9', '#475569', 'C: hấp phụ · S: cao su', 'C: adsorb · S: rubber'),
            alt: q('Ứng dụng thực tiễn của carbon, lưu huỳnh và chlorine.', 'Practical uses of carbon, sulfur, and chlorine.'),
            text: q('Than hoạt tính lọc mùi; S lưu hoá cao su; Cl₂ khử trùng.', 'Charcoal filters; S vulcanizes rubber; Cl₂ disinfects.')
          },
          {
            svg: figKpCard('#eff6ff', '#2563eb', 'Vật lí: không dẫn điện', 'Physical: insulators'),
            alt: q('Phi kim thường không dẫn điện, t°nc và D thấp hơn.', 'Non-metals usually insulate with lower m.p. and density.'),
            text: q('Phi kim thường không dẫn điện (trừ than chì dẫn yếu).', 'Non-metals mostly insulate (graphite conducts weakly).')
          },
          {
            svg: figKpCard('#fef3c7', '#d97706', 'KL nhường e · PK nhận e', 'Metal loses · Non-metal gains'),
            alt: q('Phản ứng 2Na + Cl₂ → 2NaCl.', 'Reaction 2Na + Cl₂ → 2NaCl.'),
            text: q('Kim loại tạo ion dương (Na⁺); phi kim tạo ion âm (Cl⁻).', 'Metals form cations (Na⁺); non-metals form anions (Cl⁻).')
          },
          {
            svg: figKpCard('#ecfdf5', '#10b981', 'Oxide base vs Oxide acid', 'Basic vs Acidic oxides'),
            alt: q('MgO là oxide base còn SO₂ là oxide acid.', 'MgO is a basic oxide while SO₂ is an acidic oxide.'),
            text: q('KL + O₂ → oxide base (MgO); PK + O₂ → oxide acid (SO₂).', 'Metal + O₂ → basic oxide; Non-metal + O₂ → acidic oxide.')
          }
        ],
        links: [
          {
            lesson: 'c9-metals',
            note: q(
              'Đối chiếu trực tiếp tính dẫn điện, tính dẻo và phản ứng tạo oxide của kim loại (Bài 18) với phi kim ở bài này.',
              'Directly contrasts the conductivity, ductility, and oxide formation of metals (Lesson 18) with non-metals here.'
            )
          }
        ]
      },
      practice: {
        questions: [
          {
            id: 'c9nm-p1',
            type: 'mcq',
            kind: 'find-error',
            prompt: q(
              'Lan nói: "Mọi phi kim đều không dẫn điện và ở nhiệt độ thường tất cả phi kim đều là chất khí." Lan mắc hai lỗi sai nào?',
              'Lan says: "No non-metal conducts electricity, and at room temperature all non-metals are gases." Which two errors did Lan make?'
            ),
            options: [
              { text: q('Than chì dẫn điện yếu; có phi kim rắn, lỏng (Br₂)', 'Graphite conducts weakly; solids and liquid Br₂ exist'), correct: true, feedback: q('Chính xác! Than chì dẫn điện (yếu hơn kim loại), Si bán dẫn; phi kim có đủ rắn, lỏng (Br₂) và khí.', 'Correct! Graphite conducts weakly, Si is a semiconductor, and non-metals span solids, liquid Br₂, and gases.') },
              { text: q('Mọi phi kim đều dẫn điện tốt hơn đồng và đều ở thể lỏng', 'All non-metals conduct better than copper and are liquids'), feedback: q('Phần lớn phi kim không dẫn điện và chỉ có bromine là phi kim lỏng ở nhiệt độ thường.', 'Most non-metals insulate, and only bromine is liquid at room temperature.') },
              { text: q('Thuỷ ngân là phi kim rắn còn kim cương là kim loại dẫn điện', 'Mercury is a solid non-metal while diamond is a conducting metal'), feedback: q('Thuỷ ngân là kim loại lỏng, còn kim cương là một dạng đơn chất của phi kim carbon.', 'Mercury is a liquid metal; diamond is a form of the non-metal carbon.') },
              { text: q('Chỉ có chlorine mới là phi kim rắn ở nhiệt độ thường', 'Only chlorine is a solid non-metal at room temperature'), feedback: q('Chlorine ở thể khí, còn carbon, lưu huỳnh, phosphorus là phi kim rắn.', 'Chlorine is a gas; carbon, sulfur, and phosphorus are solids.') }
            ],
            explain: q('Than chì dẫn điện (yếu hơn kim loại), Si là bán dẫn; ở nhiệt độ thường phi kim có cả rắn (C, S, P), lỏng (Br₂) và khí (O₂, N₂, Cl₂).', 'Graphite conducts weakly and Si is a semiconductor; non-metals exist as solids, liquid Br₂, and gases.')
          },
          {
            id: 'c9nm-p2',
            type: 'mcq',
            kind: 'what-if',
            prompt: q('Đốt riêng mẫu magnesium (Mg) và mẫu lưu huỳnh (S) trong bình chứa khí oxygen, ta thu được hai oxide. Nếu phân loại hai oxide này thì kết quả ra sao?', 'Burning magnesium (Mg) and sulfur (S) separately in oxygen yields two oxides. How do these two oxides classify?'),
            options: [
              { text: q('MgO là oxide base; SO₂ là oxide acid', 'MgO is a basic oxide; SO₂ is an acidic oxide'), correct: true, feedback: q('Đúng chuẩn! Kim loại Mg tạo oxide base MgO, còn phi kim S tạo oxide acid SO₂.', 'Spot on! Metal Mg forms basic oxide MgO, while non-metal S forms acidic oxide SO₂.') },
              { text: q('Cả MgO và SO₂ đều là oxide base giống nhau', 'Both MgO and SO₂ are basic oxides'), feedback: q('SO₂ là oxide của phi kim lưu huỳnh nên là oxide acid, không phải oxide base.', 'SO₂ is an oxide of non-metal sulfur, so it is an acidic oxide.') },
              { text: q('MgO là oxide acid; SO₂ là oxide base', 'MgO is an acidic oxide; SO₂ is a basic oxide'), feedback: q('Em bị đảo ngược loại oxide của kim loại và phi kim rồi.', 'You swapped the oxide types of metals and non-metals.') },
              { text: q('Cả hai đều không tạo oxide vì oxygen không phản ứng phi kim', 'Neither forms an oxide because oxygen ignores non-metals'), feedback: q('Cả Mg và S đều cháy trong oxygen tạo ra MgO và SO₂.', 'Both Mg and S burn in oxygen to produce MgO and SO₂.') }
            ],
            explain: q('Kim loại tác dụng oxygen thường tạo oxide base (2Mg + O₂ → 2MgO); phi kim thường tạo oxide acid (S + O₂ → SO₂).', 'Metals with oxygen typically yield basic oxides (MgO); non-metals yield acidic oxides (SO₂).')
          },
          {
            id: 'c9nm-p3',
            type: 'mcq',
            kind: 'connect',
            figure: {
              svg: figConnectMetals(),
              alt: q('Sơ đồ nối Kim loại Bài 18 (nhường e tạo Na⁺) với Phi kim Bài 21 (nhận e tạo Cl⁻).', 'Diagram linking Lesson 18 Metals (lose e⁻ → Na⁺) with Lesson 21 Non-metals (gain e⁻ → Cl⁻).')
            },
            prompt: q('Kết nối với Bài 18 (Kim loại), trong phản ứng 2Na + Cl₂ → 2NaCl, quá trình nhường – nhận electron diễn ra thế nào?', 'Connecting to Lesson 18 (Metals), in 2Na + Cl₂ → 2NaCl, how does electron transfer occur?'),
            options: [
              { text: q('Nguyên tử Na nhường 1e tạo Na⁺; nguyên tử Cl nhận 1e tạo Cl⁻', 'Each Na atom loses 1e⁻ to form Na⁺; each Cl atom gains 1e⁻ to form Cl⁻'), correct: true, feedback: q('Chính xác! Kim loại dễ nhường electron tạo ion dương, phi kim dễ nhận electron tạo ion âm.', 'Correct! Metals lose electrons to form cations, while non-metals gain electrons to form anions.') },
              { text: q('Nguyên tử Na nhận 1e tạo Na⁻; nguyên tử Cl nhường 1e tạo Cl⁺', 'Na gains 1e⁻ to form Na⁻; Cl loses 1e⁻ to form Cl⁺'), feedback: q('Ngược chiều rồi: kim loại Na nhường electron còn phi kim Cl nhận electron.', 'That is reversed: metal Na loses electrons and non-metal Cl gains them.') },
              { text: q('Cả Na và Cl đều nhường electron ra ngoài không khí', 'Both Na and Cl lose electrons into the air'), feedback: q('Phải có bên nhường (kim loại Na) và bên nhận (phi kim Cl) để tạo hợp chất ion NaCl.', 'One must donate (metal Na) and the other accept (non-metal Cl) to form NaCl.') },
              { text: q('Không có sự nhường hay nhận electron nào xảy ra', 'No electron transfer happens at all'), feedback: q('Phản ứng giữa kim loại Na và phi kim Cl₂ là sự chuyển electron rõ rệt tạo ion Na⁺ và Cl⁻.', 'The Na + Cl₂ reaction transfers electrons to produce Na⁺ and Cl⁻ ions.') }
            ],
            explain: q('Trong phản ứng giữa kim loại và phi kim: Na → Na⁺ + 1e và Cl + 1e → Cl⁻.', 'Between metals and non-metals: Na → Na⁺ + 1e⁻ and Cl + 1e⁻ → Cl⁻.')
          },
          {
            id: 'c9nm-p4',
            type: 'mcq',
            kind: 'explain',
            prompt: q('Tại sao trong sản xuất lốp xe, người ta cần thực hiện quá trình lưu hoá cao su bằng lưu huỳnh?', 'Why is sulfur vulcanization used when manufacturing rubber tires?'),
            options: [
              { text: q('Tạo cầu nối lưu huỳnh giúp cao su bền, đàn hồi', 'Creates sulfur bridges for tougher rubber'), correct: true, feedback: q('Chuẩn xác! Các cầu nối lưu huỳnh liên kết các mạch cao su giúp lốp xe chịu mài mòn và bền hơn nhiều.', 'Spot on! Sulfur cross-links connect rubber chains, making tires much stronger and more elastic.') },
              { text: q('Làm cho cao su dẫn điện tốt như dây đồng', 'Makes rubber conduct electricity as well as copper wire'), feedback: q('Cao su lưu hoá vẫn cách điện tốt, mục đích chính là tăng độ bền và đàn hồi.', 'Vulcanized rubber stays an insulator; the goal is strength and elasticity.') },
              { text: q('Biến cao su thành khí để bơm căng ruột xe', 'Turns rubber into gas to inflate the tire tube'), feedback: q('Lưu hoá tạo cấu trúc rắn chắc đàn hồi, không biến cao su thành khí.', 'Vulcanization strengthens solid rubber rather than turning it into gas.') },
              { text: q('Làm cao su tan hoàn toàn trong nước mưa cho dễ rửa', 'Makes rubber dissolve completely in rainwater'), feedback: q('Lốp xe cần không thấm và bền trong nước, không thể tan trong nước.', 'Tires must stay durable and insoluble in water.') }
            ],
            explain: q('Lưu hoá cao su tạo các cầu nối lưu huỳnh giữa các mạch cao su, hình thành mạng lưới bền chắc và đàn hồi hơn.', 'Vulcanization forms sulfur bridges between rubber chains, creating a tougher, more elastic network.')
          },
          {
            id: 'c9nm-p5',
            type: 'mcq',
            kind: 'explain',
            prompt: q('Dạng đơn chất carbon nào có độ cứng rất cao, dùng làm mũi khoan và dao cắt kính?', 'Which elemental form of carbon is extremely hard and used for drill bits and glass cutters?'),
            options: [
              { text: q('Kim cương', 'Diamond'), correct: true, feedback: q('Đúng rồi! Kim cương là dạng đơn chất carbon siêu cứng dùng làm trang sức, mũi khoan, dao cắt kính.', 'Right! Diamond is an ultra-hard carbon allotrope used in jewelry, drill bits, and glass cutters.') },
              { text: q('Than chì (graphite)', 'Graphite'), feedback: q('Than chì mềm, dễ tách lớp nên dùng làm ruột bút chì và chất bôi trơn, không cắt được kính.', 'Graphite is soft and flaky, used for pencil leads and lubricants, not glass cutting.') },
              { text: q('Bột than gỗ (than hoạt tính)', 'Wood charcoal (activated carbon)'), feedback: q('Than gỗ xốp, mềm, chuyên dùng nhờ tính hấp phụ khử màu và khử mùi.', 'Wood charcoal is porous and soft, valued for adsorption.') },
              { text: q('Khí carbon dioxide (CO₂)', 'Carbon dioxide gas (CO₂)'), feedback: q('CO₂ là hợp chất khí, không phải đơn chất carbon.', 'CO₂ is a gaseous compound, not elemental carbon.') }
            ],
            explain: q('Kim cương là dạng đơn chất của carbon rất cứng, ứng dụng làm đồ trang sức, mũi khoan, dao cắt kính.', 'Diamond is a super-hard form of carbon used for jewelry, drills, and glass cutters.')
          },
          {
            id: 'c9nm-p6',
            type: 'mcq',
            kind: 'explain',
            prompt: q('Ứng dụng nào sau đây là của đơn chất phi kim chlorine (Cl₂)?', 'Which of the following is an application of elemental chlorine (Cl₂)?'),
            options: [
              { text: q('Khử trùng nước, sản xuất Javel, tẩy trắng', 'Disinfecting water, making Javel bleach'), correct: true, feedback: q('Chính xác! Chlorine còn dùng sản xuất nhựa và hydrochloric acid.', 'Correct! Chlorine is also used to make plastics and hydrochloric acid.') },
              { text: q('Làm lõi dây điện cao thế thay cho nhôm và đồng', 'Making high-voltage power cable cores instead of Al and Cu'), feedback: q('Chlorine là chất khí không dẫn điện, không thể làm lõi dây điện.', 'Chlorine is a non-conducting gas and cannot form wire cores.') },
              { text: q('Làm ruột bút chì và chất bôi trơn ổ trục máy', 'Making pencil leads and machine lubricants'), feedback: q('Đó là ứng dụng của than chì (carbon), không phải chlorine.', 'That is graphite (carbon), not chlorine.') },
              { text: q('Chế tạo vỏ máy bay siêu nhẹ chịu lực lớn', 'Building lightweight high-strength aircraft bodies'), feedback: q('Vỏ máy bay làm từ hợp kim đuy-ra (nền nhôm), không phải chlorine.', 'Aircraft bodies use duralumin (aluminium alloy), not chlorine.') }
            ],
            explain: q('Chlorine dùng để khử trùng nước sinh hoạt, sản xuất nước Javel, tẩy trắng vải sợi, bột giấy, sản xuất nhựa và HCl.', 'Chlorine disinfects drinking water, makes Javel bleach, bleaches pulp/textiles, and produces plastics and HCl.')
          }
        ]
      },
      apply: {
        intro: q('Vận dụng kiến thức về phi kim và sự khác nhau với kim loại vào đời sống hằng ngày.', 'Apply non-metal properties and contrasts with metals to everyday life.'),
        questions: [
          {
            id: 'c9nm-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Vì sao khẩu trang than hoạt tính giúp hạn chế mùi khói bụi và khí độc tốt hơn khẩu trang vải thông thường?', 'Why do activated-carbon masks filter smoke odors and toxic fumes better than plain cloth masks?'),
            options: [
              { text: q('Than hoạt tính hấp phụ khí độc, mùi trên bề mặt', 'Activated carbon adsorbs odor and toxic gases'), correct: true, feedback: q('Chính xác! Ngoài cản bụi cơ học, than hoạt tính còn hấp phụ các phân tử mùi và khí độc.', 'Correct! Beyond blocking dust, activated carbon adsorbs odor and toxic gas molecules.') },
              { text: q('Lớp than hoạt tính phát ra dòng điện làm tan biến khói bụi', 'The carbon layer emits electricity that vaporizes dust'), feedback: q('Khẩu trang không có nguồn điện; hiệu quả đến từ tính hấp phụ của than hoạt tính.', 'Masks have no power source; their effect comes from adsorption.') },
              { text: q('Than hoạt tính phản ứng tạo khí chlorine để khử trùng không khí', 'Activated carbon releases chlorine gas to disinfect air'), feedback: q('Khí chlorine rất độc nếu hít phải; than hoạt tính chỉ giữ tạp chất trên bề mặt.', 'Inhaling chlorine gas is dangerous; activated carbon simply traps molecules on its surface.') },
              { text: q('Than hoạt tính có ánh kim phản xạ toàn bộ khí độc ra ngoài', 'Activated carbon has metallic lustre reflecting gases away'), feedback: q('Than hoạt tính là phi kim đen xốp, không có ánh kim.', 'Activated carbon is dull black and porous, not metallic.') }
            ],
            explain: q('Nhờ tính hấp phụ, lớp than hoạt tính trong khẩu trang giữ lại các phân tử khí độc và mùi khó chịu.', 'Through adsorption, activated carbon in masks traps odor and harmful gas molecules.')
          },
          {
            id: 'c9nm-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Trong pin khô 1,5 V (dùng cho đồng hồ treo tường), thanh đen ở chính giữa làm điện cực dẫn điện làm từ chất gì?', 'In a 1.5 V dry-cell battery (for a wall clock), what material makes up the black conducting center rod?'),
            options: [
              { text: q('Than chì (graphite) — phi kim dẫn điện', 'Graphite — conducting carbon'), correct: true, feedback: q('Đúng chuẩn! Dù là phi kim, than chì vẫn dẫn điện (yếu hơn kim loại) và bền hoá học nên làm điện cực rất tốt.', 'Spot on! Though a non-metal, graphite conducts electricity and resists corrosion, making a great electrode.') },
              { text: q('Lưu huỳnh nguyên chất vì lưu huỳnh dẫn điện rất mạnh', 'Pure sulfur because sulfur conducts electricity strongly'), feedback: q('Lưu huỳnh là phi kim cách điện, không thể làm điện cực pin.', 'Sulfur is an insulator and cannot serve as a battery electrode.') },
              { text: q('Kim cương vì kim cương dẫn điện tốt nhất trong các phi kim', 'Diamond because diamond is the best non-metal conductor'), feedback: q('Kim cương không dẫn điện và rất đắt, không dùng làm lõi pin khô.', 'Diamond does not conduct electricity and is far too expensive.') },
              { text: q('Bromine rắn vì bromine có màu tối và dẫn điện', 'Solid bromine because it is dark and conductive'), feedback: q('Bromine ở nhiệt độ thường là chất lỏng độc, không dẫn điện.', 'Bromine is a toxic non-conducting liquid at room temperature.') }
            ],
            explain: q('Than chì là ngoại lệ phi kim dẫn điện được, ứng dụng làm điện cực trong pin và bể điện phân.', 'Graphite is a conducting non-metal used as electrodes in batteries and electrolysis cells.')
          },
          {
            id: 'c9nm-a3',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Tại sao trong thí nghiệm SGK, khi rót nước màu pha loãng chảy qua phễu chứa lớp bột than gỗ, nước chảy xuống cốc lại mất màu?', 'In the textbook experiment, why does diluted colored water turn clear after passing through a funnel of powdered wood charcoal?'),
            options: [
              { text: q('Bột than gỗ hấp phụ các phân tử chất màu', 'Wood charcoal adsorbed the dye molecules'), correct: true, feedback: q('Rất chuẩn! Đây chính là thí nghiệm trực quan minh hoạ tính hấp phụ của carbon vô định hình.', 'Spot on! This experiment directly demonstrates adsorption by amorphous carbon.') },
              { text: q('Bột than gỗ đã đun sôi nước làm chất màu bay hơi hết', 'Charcoal boiled the water so all dye evaporated'), feedback: q('Thí nghiệm làm ở nhiệt độ thường, không có sự đun sôi.', 'The experiment runs at room temperature without boiling.') },
              { text: q('Than gỗ tan hết vào nước biến nước màu thành dung dịch trong suốt', 'Charcoal dissolved completely into a clear solution'), feedback: q('Than gỗ không tan trong nước và được giữ lại bởi lớp bông trong phễu.', 'Wood charcoal is insoluble in water and stays on the cotton filter.') },
              { text: q('Chất màu tự biến mất vì gặp bông gòn chứ không liên quan bột than', 'The dye vanished due to the cotton, unrelated to charcoal'), feedback: q('Bông chỉ giữ bột than không rơi xuống cốc; chính bột than gỗ hấp phụ chất màu.', 'Cotton only holds the charcoal powder; charcoal adsorbs the dye.') }
            ],
            explain: q('Bột than gỗ hấp phụ các phân tử chất màu lên bề mặt, làm dung dịch chảy qua bị mất màu.', 'Wood charcoal adsorbs dye molecules onto its surface, decolorizing the filtrate.')
          },
          {
            id: 'c9nm-a4',
            type: 'open',
            kind: 'explain',
            prompt: q('Nêu hai điểm khác nhau cơ bản về tính chất vật lí và hai điểm khác nhau cơ bản về tính chất hoá học giữa phi kim và kim loại.', 'State two main physical differences and two main chemical differences between non-metals and metals.'),
            points: [
              q('Vật lí: phi kim thường không dẫn điện; t° nóng chảy, sôi và khối lượng riêng nhỏ hơn', 'Physical: non-metals mostly insulate; lower melting/boiling points and density'),
              q('Hoá học: phi kim nhận e tạo ion âm; tác dụng O₂ tạo oxide acid (kim loại tạo oxide base)', 'Chemical: non-metals gain e⁻ (anions) and form acidic oxides (metals form basic oxides)')
            ],
            model: q(
              'Vật lí: phần lớn phi kim không dẫn điện và có nhiệt độ nóng chảy, sôi, khối lượng riêng nhỏ hơn kim loại. Hoá học: phi kim nhận e tạo ion âm (kim loại tạo ion dương); tác dụng O₂ tạo oxide acid (kim loại tạo oxide base).',
              'Physically, most non-metals do not conduct electricity and have lower melting/boiling points and densities than metals. Chemically, non-metals gain electrons to form anions and react with oxygen to form acidic oxides, whereas metals lose electrons and form basic oxides.'
            ),
            explain: q('So sánh đầy đủ hai mặt vật lí (dẫn điện, t°nc/D) và hoá học (nhường/nhận e, loại oxide).', 'Covers both physical (conductivity, m.p./density) and chemical (electron transfer, oxide type) contrasts.')
          }
        ],
        mission: q(
          'Kiểm tra lõi lọc của máy lọc nước hoặc hộp khẩu trang than hoạt tính ở nhà và giải thích cho người thân biết vai trò hấp phụ của lớp carbon.',
          'Check a home water filter cartridge or activated-carbon mask box and explain carbon\'s adsorption role to your family.'
        )
      },
      review: {
        cards: [
          { id: 'c9nm-r1', front: q('Tính hấp phụ của than hoạt tính là gì và ứng dụng ở đâu?', 'What is activated carbon adsorption and where is it used?'), back: q('Khả năng giữ phân tử khí và chất tan trên bề mặt; dùng trong mặt nạ phòng độc, khử màu, khử mùi, lọc nước.', 'Trapping gas and solute molecules on its surface; used in gas masks, deodorizers, and water filters.') },
          { id: 'c9nm-r2', front: q('Nêu ứng dụng chính của lưu huỳnh (S) và chlorine (Cl₂)?', 'Main applications of sulfur (S) and chlorine (Cl₂)?'), back: q('S: sản xuất H₂SO₄, lưu hoá cao su, thuốc diệt nấm. Cl₂: khử trùng nước, nước Javel, tẩy trắng, sản xuất nhựa, HCl.', 'S: H₂SO₄, rubber vulcanization, fungicides. Cl₂: water disinfection, Javel bleach, plastics, HCl.') },
          { id: 'c9nm-r3', front: q('Phi kim có dẫn điện không? Ngoại lệ nào cần nhớ?', 'Do non-metals conduct electricity? Which exceptions matter?'), back: q('Phần lớn không dẫn điện. Ngoại lệ: Si tinh khiết là bán dẫn; than chì dẫn điện nhưng yếu hơn kim loại.', 'Most do not. Exceptions: pure Si is a semiconductor; graphite conducts weakly.') },
          { id: 'c9nm-r4', front: q('Ở nhiệt độ thường, phi kim tồn tại ở những thể nào?', 'What states do non-metals have at room temperature?'), back: q('Cả ba thể: khí (H₂, N₂, O₂, F₂, Cl₂), lỏng (Br₂) và rắn (C, Si, P, S).', 'All three: gases (H₂, N₂, O₂, F₂, Cl₂), liquid (Br₂), and solids (C, Si, P, S).') },
          { id: 'c9nm-r5', front: q('Trong phản ứng kim loại – phi kim, bên nào nhường e, bên nào nhận e?', 'In metal–non-metal reactions, which loses and which gains electrons?'), back: q('Kim loại nhường e tạo ion dương (Na⁺); phi kim nhận e tạo ion âm (Cl⁻). VD: 2Na + Cl₂ → 2NaCl.', 'Metals lose e⁻ for cations (Na⁺); non-metals gain e⁻ for anions (Cl⁻). Ex: 2Na + Cl₂ → 2NaCl.') },
          { id: 'c9nm-r6', front: q('Sản phẩm khi kim loại và phi kim tác dụng với oxygen khác nhau thế nào?', 'How do metal oxides and non-metal oxides differ?'), back: q('Kim loại thường tạo oxide base (MgO); phi kim thường tạo oxide acid (SO₂).', 'Metals usually form basic oxides (MgO); non-metals usually form acidic oxides (SO₂).') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
