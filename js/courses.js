/* Môn học (kiểu IXL): mỗi lớp có vài môn; mỗi môn có trang riêng chỉ chứa bài, đề ôn, thẻ ôn và lỗi sai của môn đó,
 * xếp theo chương/chủ đề của SGK Kết nối tri thức. Bài nào chưa được xếp chương thì rơi vào "Chủ đề khác" (không bao giờ mất).
 * Route: #/subject/<courseId> · #/review/<courseId> · #/mistakes/<courseId>.
 */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {};

  var COURSES = [
    { id: 'toan7', grade: 7, subjects: ['math'], color: '#7c3aed', soft: '#ede9fe', icon: 'math', exam: 'math',
      title: { vi: 'Toán', en: 'Maths' }, full: { vi: 'Toán 7', en: 'Grade 7 maths' },
      chapters: [
        { title: { vi: 'Chương I · Số hữu tỉ', en: 'Chapter I · Rational numbers' }, ids: ['m7-rational', 'm7-powers', 'm7-order-transpose'] },
        { title: { vi: 'Chương II · Số thực', en: 'Chapter II · Real numbers' }, ids: ['m7-real'] },
        { title: { vi: 'Chương III · Góc và đường thẳng song song', en: 'Chapter III · Angles and parallel lines' }, ids: ['m7-angles', 'm7-parallel', 'm7-theorems'] },
        { title: { vi: 'Chương IV · Tam giác bằng nhau', en: 'Chapter IV · Congruent triangles' }, ids: ['m7-congruent-triangles', 'm7-right-triangle-congruence', 'm7-isosceles'] },
        { title: { vi: 'Chương V · Thu thập và biểu diễn dữ liệu', en: 'Chapter V · Collecting and showing data' }, ids: ['m7-data', 'm7-data-problems'] },
        { title: { vi: 'Chương VI · Tỉ lệ thức và đại lượng tỉ lệ', en: 'Chapter VI · Proportions' }, ids: ['m7-proportion', 'm7-proportional', 'm7-paper-stack'] },
        { title: { vi: 'Chương VII · Biểu thức đại số và đa thức một biến', en: 'Chapter VII · Algebraic expressions and polynomials' }, ids: ['m7-algebraic-expressions', 'm7-polynomial', 'm7-polynomial-operations', 'm7-polynomial-division'] },
        { title: { vi: 'Chương VIII · Làm quen với biến cố và xác suất của biến cố', en: 'Chapter VIII · Events and probability' }, ids: ['m7-probability'] },
        { title: { vi: 'Chương IX · Quan hệ giữa các yếu tố trong một tam giác', en: 'Chapter IX · Relations inside a triangle' }, ids: ['m7-triangle-sides', 'm7-triangle-medians-bisectors', 'm7-triangle-perpendicular-altitudes', 'm7-geo-real'] },
        { title: { vi: 'Chương X · Một số hình khối trong thực tiễn', en: 'Chapter X · Solid shapes in everyday life' }, ids: ['m7-prisms'] }
      ] },
    { id: 'vatly7', grade: 7, subjects: ['physics'], color: '#0369a1', soft: '#e0f2fe', icon: 'physics',
      title: { vi: 'Vật lý', en: 'Physics' }, full: { vi: 'Vật lý 7', en: 'Grade 7 physics' },
      chapters: [
        { title: { vi: 'Mở đầu · Phương pháp học KHTN', en: 'Introduction · How science works' }, ids: ['p7-methods'] },
        { title: { vi: 'Chương III · Tốc độ', en: 'Chapter III · Speed' }, ids: ['p7-speed', 'p7-trip-expression', 'p7-braking'] },
        { title: { vi: 'Chương IV · Âm thanh', en: 'Chapter IV · Sound' }, ids: ['p7-sound', 'p7-tempo-pitch', 'p7-sound-reflection', 'p7-noise-map'] },
        { title: { vi: 'Chương V · Ánh sáng', en: 'Chapter V · Light' }, ids: ['p7-light-shadow', 'p7-eratosthenes', 'p7-reflection', 'p7-mirror-angles', 'p7-periscope', 'p7-truck-blindspot'] },
        { title: { vi: 'Chương VI · Từ', en: 'Chapter VI · Magnetism' }, ids: ['p7-magnet', 'p7-compass-walk', 'p7-electromagnet', 'p7-electromagnet-turns'] },
        { title: { vi: 'Nền tảng từ lớp 6', en: 'Grade 6 foundations' }, ids: ['p7-friction'] }
      ] },
    { id: 'hoahoc7', grade: 7, subjects: ['chemistry'], color: '#c2410c', soft: '#ffedd5', icon: 'chemistry',
      title: { vi: 'Hoá học', en: 'Chemistry' }, full: { vi: 'Hoá học 7', en: 'Grade 7 chemistry' },
      chapters: [
        { title: { vi: 'Chương I · Nguyên tử. Bảng tuần hoàn', en: 'Chapter I · Atoms. The periodic table' }, ids: ['c7-atom', 'c7-elements', 'c7-npk-label', 'c7-periodic-table'] },
        { title: { vi: 'Chương II · Phân tử. Liên kết hoá học', en: 'Chapter II · Molecules. Chemical bonds' }, ids: ['c7-molecules', 'c7-bonds', 'c7-valence', 'c7-valence-read', 'c7-formula-write', 'c7-formula-check'] }
      ] },
    { id: 'sinhhoc7', grade: 7, subjects: ['biology'], color: '#15803d', soft: '#dcfce7', icon: 'biology',
      title: { vi: 'Sinh học', en: 'Biology' }, full: { vi: 'Sinh học 7', en: 'Grade 7 biology' },
      chapters: [
        { title: { vi: 'Chương VII · Trao đổi chất và chuyển hoá năng lượng ở sinh vật', en: 'Chapter VII · Metabolism and energy in living things' }, ids: ['b7-metabolism', 'b7-photosynthesis', 'b7-respiration', 'b7-water-nutrients', 'b7-sweat-refill', 'b7-meal-energy', 'b7-plant-transport', 'b7-leaf-water', 'b7-water-budget', 'b7-animal-exchange', 'b7-fish-tank'] },
        { title: { vi: 'Chương VIII · Cảm ứng ở sinh vật', en: 'Chapter VIII · Responses in living things' }, ids: ['b7-responses', 'b7-light-bend', 'b7-dog-bite', 'b7-sting-insects'] },
        { title: { vi: 'Chương IX · Sinh trưởng và phát triển ở sinh vật', en: 'Chapter IX · Growth and development' }, ids: ['b7-growth', 'b7-tree-rings', 'b7-height-chart', 'b7-seed-germination'] },
        { title: { vi: 'Chương X · Sinh sản ở sinh vật', en: 'Chapter X · Reproduction' }, ids: ['b7-reproduction', 'b7-egg-incubator', 'b7-dragonfruit-lights', 'b7-cutting-roots', 'b7-whole-body'] }
      ] },
    { id: 'khtn7', grade: 7, subjects: ['physics', 'chemistry', 'biology'], examOnly: true, color: '#0d9488', soft: '#ccfbf1', icon: 'science', exam: '',
      title: { vi: 'Ôn thi KHTN', en: 'Science exams' }, full: { vi: 'Ôn thi Khoa học tự nhiên 7', en: 'Grade 7 science exams' },
      chapters: [] },
    { id: 'toan3', grade: 3, subjects: ['math'], color: '#7c3aed', soft: '#ede9fe', icon: 'math', exam: 'math3',
      title: { vi: 'Toán', en: 'Maths' }, full: { vi: 'Toán 3', en: 'Grade 3 maths' },
      chapters: [
        { title: { vi: 'Số và phép tính', en: 'Numbers and operations' }, ids: ['m3-find-unknown', 'm3-mul-div', 'm3-times-more-less', 'm3-two-step', 'm3-fractions'] },
        { title: { vi: 'Các số đến 10 000', en: 'Numbers to 10 000' }, ids: ['m3-numbers-10000', 'm3-ops-10000', 'm3-roman'] },
        { title: { vi: 'Các số đến 100 000', en: 'Numbers to 100 000' }, ids: ['m3-numbers-100000', 'm3-ops-100000', 'm3-mental-math'] },
        { title: { vi: 'Đo lường, thời gian và tiền', en: 'Measuring, time and money' }, ids: ['m3-measure', 'm3-km', 'm3-clock', 'm3-money'] },
        { title: { vi: 'Nhân, chia trong phạm vi 100 000', en: 'Multiplying and dividing within 100 000' }, ids: ['m3-muldiv-100000', 'm3-expressions'] },
        { title: { vi: 'Hình học', en: 'Shapes' }, ids: ['m3-midpoint', 'm3-angles-shapes', 'm3-perimeter-area', 'm3-symmetry', 'm3-shapes-make'] },
        { title: { vi: 'Thống kê và xác suất', en: 'Data and chance' }, ids: ['m3-data-tables', 'm3-data-compare', 'm3-chance'] }
      ] },
    { id: 'toan4', grade: 4, subjects: ['math'], color: '#7c3aed', soft: '#ede9fe', icon: 'math',
      title: { vi: 'Toán', en: 'Maths' }, full: { vi: 'Toán 4', en: 'Grade 4 maths' },
      chapters: [
        { title: { vi: 'Ôn tập và bổ sung', en: 'Review and extension' }, ids: ['m4-even-odd', 'm4-expressions', 'm4-flag-gaps'] },
        { title: { vi: 'Góc và đơn vị đo góc', en: 'Angles' }, ids: ['m4-angles'] },
        { title: { vi: 'Đường thẳng vuông góc, song song', en: 'Perpendicular and parallel lines' }, ids: ['m4-parallel-lines'] },
        { title: { vi: 'Số có nhiều chữ số', en: 'Large numbers' }, ids: ['m4-big-numbers', 'm4-compare-round'] },
        { title: { vi: 'Phép cộng và phép trừ', en: 'Addition and subtraction' }, ids: ['m4-sum-difference'] },
        { title: { vi: 'Một số đại lượng', en: 'Some quantities' }, ids: ['m4-mass-units', 'm4-area-units', 'm4-seconds', 'm4-century'] },
        { title: { vi: 'Phép nhân và phép chia', en: 'Multiplication and division' }, ids: ['m4-smart-calc', 'm4-multiply-2digit', 'm4-divide-2digit'] },
        { title: { vi: 'Dãy số liệu và biểu đồ cột', en: 'Data series and bar charts' }, ids: ['m4-data-series', 'm4-bar-charts'] },
        { title: { vi: 'Số trung bình cộng', en: 'The mean' }, ids: ['m4-average'] },
        { title: { vi: 'Bài toán rút về đơn vị', en: 'Finding one first' }, ids: ['m4-unit-rate'] },
        { title: { vi: 'Phân số', en: 'Fractions' }, ids: ['m4-fractions', 'm4-compare-fractions', 'm4-add-fractions', 'm4-multiply-fractions'] }
      ] },
    { id: 'khoahoc4', grade: 4, subjects: ['natsci'], color: '#3f8f29', soft: '#dcfce7', icon: 'science',
      title: { vi: 'Khoa học', en: 'Science' }, full: { vi: 'Khoa học 4', en: 'Grade 4 science' },
      chapters: [
        { title: { vi: 'Chất: nước và không khí', en: 'Matter: water and air' }, ids: ['s4-water', 's4-water-cycle', 's4-air', 's4-wind'] },
        { title: { vi: 'Năng lượng', en: 'Energy' }, ids: ['s4-be-seen', 's4-hot-car', 's4-sound', 's4-light', 's4-keep-heat'] },
        { title: { vi: 'Sinh vật và môi trường', en: 'Living things and the environment' }, ids: ['s4-body-exchange', 's4-food-chains', 's4-fungi'] },
        { title: { vi: 'Con người và sức khoẻ', en: 'Humans and health' }, ids: ['s4-nutrition-diseases', 's4-balanced-meals', 's4-food-label', 's4-drowning-safety'] }
      ] },
    { id: 'toan8', grade: 8, subjects: ['math'], color: '#7c3aed', soft: '#ede9fe', icon: 'math', exam: 'math8',
      title: { vi: 'Toán', en: 'Maths' }, full: { vi: 'Toán 8', en: 'Grade 8 maths' },
      chapters: [
        { title: { vi: 'Chương I · Đa thức', en: 'Chapter I · Polynomials' }, ids: ['m8-polynomials', 'm8-poly-ops'] },
        { title: { vi: 'Chương II · Hằng đẳng thức đáng nhớ', en: 'Chapter II · Special products' }, ids: ['m8-identities', 'm8-cubes', 'm8-factoring'] },
        { title: { vi: 'Chương III · Tứ giác', en: 'Chapter III · Quadrilaterals' }, ids: ['m8-quadrilaterals', 'm8-parallelogram', 'm8-rect-rhombus-square', 'm8-hypotenuse-median'] },
        { title: { vi: 'Chương IV · Định lí Thalès', en: 'Chapter IV · Thales’ theorem' }, ids: ['m8-thales', 'm8-midline', 'm8-angle-bisector'] },
        { title: { vi: 'Chương V · Dữ liệu và biểu đồ', en: 'Chapter V · Data and charts' }, ids: ['m8-data-charts', 'm8-climate-charts'] },
        { title: { vi: 'Chương VI · Phân thức đại số', en: 'Chapter VI · Algebraic fractions' }, ids: ['m8-fractions-alg', 'm8-fractions-alg-ops'] },
        { title: { vi: 'Chương VII · Phương trình bậc nhất và hàm số bậc nhất', en: 'Chapter VII · Linear equations and linear functions' }, ids: ['m8-linear-eq', 'm8-word-problems', 'm8-functions-graphs', 'm8-linear-function', 'm8-slope', 'm8-compound-interest'] },
        { title: { vi: 'Chương VIII · Mở đầu về tính xác suất của biến cố', en: 'Chapter VIII · Introduction to probability' }, ids: ['m8-probability'] },
        { title: { vi: 'Chương IX · Tam giác đồng dạng', en: 'Chapter IX · Similar triangles' }, ids: ['m8-similar', 'm8-pythagoras', 'm8-similar-right'] },
        { title: { vi: 'Chương X · Một số hình khối trong thực tiễn', en: 'Chapter X · Solids in real life' }, ids: ['m8-pyramids', 'm8-triangular-pyramid'] }
      ] },
    { id: 'vatly8', grade: 8, subjects: ['physics'], color: '#0369a1', soft: '#e0f2fe', icon: 'physics', exam: 'science8',
      title: { vi: 'Vật lý', en: 'Physics' }, full: { vi: 'Vật lý 8', en: 'Grade 8 physics' },
      chapters: [
        { title: { vi: 'Chương III · Khối lượng riêng và áp suất', en: 'Chapter III · Density and pressure' }, ids: ['p8-density', 'p8-road-roller', 'p8-lava-lamp', 'p8-pressure', 'p8-cabin-window', 'p8-launch-airbag', 'p8-boot-studs', 'p8-freezer-door', 'p8-hovercraft', 'p8-mud-sled', 'p8-pressure-cooker', 'p8-truck-hiss', 'p8-fuel-nozzle', 'p8-sewing-machine', 'p8-pressure-washer', 'p8-soft-tyre', 'p8-cake-thread', 'p8-tube-bubbles', 'p8-mud-piles', 'p8-vacuum-cleaner', 'p8-cane-press', 'p8-stilts', 'p8-railway', 'p8-fluid-pressure', 'p8-weep-hole', 'p8-air-stone', 'p8-barber-chair', 'p8-water-level', 'p8-ballpoint', 'p8-sink-trap', 'p8-chicken-drinker', 'p8-water-blaster', 'p8-tide-flap', 'p8-glug-bottle', 'p8-hand-pump', 'p8-suction-hook', 'p8-water-clock', 'p8-dike', 'p8-siphon', 'p8-water-tower', 'p8-air-pressure', 'p8-buoyancy', 'p8-boat-wheel', 'p8-hydrofoil', 'p8-float-riceball', 'p8-ice-ship', 'p8-load-line', 'p8-basket-boat', 'p8-fishing-float', 'p8-ship-lock', 'p8-submarine', 'p8-iceberg', 'p8-floating-house', 'p8-hydrometer'] },
        { title: { vi: 'Chương IV · Tác dụng làm quay của lực', en: 'Chapter IV · Turning effects of forces' }, ids: ['p8-lever', 'p8-brake-lever', 'p8-bus-wheel', 'p8-nail-clipper', 'p8-tower-crane', 'p8-boat-rudder', 'p8-roller-door', 'p8-float-valve', 'p8-rice-quern', 'p8-oar', 'p8-steelyard', 'p8-lift-net', 'p8-water-pestle', 'p8-water-wheel', 'p8-bike-gears', 'p8-pulley', 'p8-tipping', 'p8-lever-types'] },
        { title: { vi: 'Chương V · Điện', en: 'Chapter V · Electricity' }, ids: ['p8-charges', 'p8-touch-screen', 'p8-static-uses', 'p8-conductors', 'p8-circuits', 'p8-fridge-light', 'p8-brake-light', 'p8-water-alarm', 'p8-fuel-gauge', 'p8-stair-switch', 'p8-circuit-protection', 'p8-current-effects', 'p8-rear-defogger', 'p8-hair-dryer', 'p8-meters', 'p8-battery-flip'] },
        { title: { vi: 'Chương VI · Nhiệt', en: 'Chapter VI · Heat' }, ids: ['p8-thermal-energy', 'p8-tin-boat', 'p8-rice-cooker', 'p8-bath-mix', 'p8-heat-transfer', 'p8-solar-cooker', 'p8-engine-fins', 'p8-well-water', 'p8-roof-spinner', 'p8-brake-disc', 'p8-window-fog', 'p8-glue-gun', 'p8-thermos', 'p8-double-glass', 'p8-open-freezer', 'p8-rice-dryer', 'p8-steamer', 'p8-chick-lamp', 'p8-tin-roof', 'p8-clay-pot', 'p8-solar-heater', 'p8-sand-roast', 'p8-chimney', 'p8-frost', 'p8-cold-box', 'p8-sea-breeze', 'p8-thermal-expansion', 'p8-pipe-loop', 'p8-cart-tyre', 'p8-sagging-wire', 'p8-hot-glass', 'p8-dented-ball', 'p8-bell-casting', 'p8-kettle-click'] }
      ] },
    { id: 'hoahoc8', grade: 8, subjects: ['chemistry'], color: '#c2410c', soft: '#ffedd5', icon: 'chemistry', exam: 'science8',
      title: { vi: 'Hoá học', en: 'Chemistry' }, full: { vi: 'Hoá học 8', en: 'Grade 8 chemistry' },
      chapters: [
        { title: { vi: 'Mở đầu · Hoá chất, thiết bị và an toàn', en: 'Introduction · Lab chemicals, equipment and safety' }, ids: ['c8-lab-safety'] },
        { title: { vi: 'Chương I · Phản ứng hoá học', en: 'Chapter I · Chemical reactions' }, ids: ['c8-reactions', 'c8-truck-urea', 'c8-relight-candle', 'c8-persimmon', 'c8-old-elastic', 'c8-sun-print', 'c8-cave-drip', 'c8-hartshorn-biscuit', 'c8-tailpipe-water', 'c8-red-brick', 'c8-self-heat-pot', 'c8-iron-pan', 'c8-receipt-paper', 'c8-silver-tarnish', 'c8-green-garlic', 'c8-can-recycle', 'c8-biogas', 'c8-compost-heat', 'c8-oxygen-sachet', 'c8-super-glue', 'c8-egg-ring', 'c8-dong-ho', 'c8-salt-crackle', 'c8-pond-oxygen', 'c8-chip-bag', 'c8-coffee-roast', 'c8-palm-sap', 'c8-charcoal', 'c8-ink-stick', 'c8-firefly', 'c8-pottery', 'c8-indigo', 'c8-rust', 'c8-fire', 'c8-mole', 'c8-gas-alarm', 'c8-balloon-lift', 'c8-solutions', 'c8-shoe-polish', 'c8-slow-prill', 'c8-instant-coffee', 'c8-battery-water', 'c8-white-wall', 'c8-auto-vest', 'c8-shaken-soda', 'c8-board-marker', 'c8-e10-fuel', 'c8-urea-cold', 'c8-salt-lump', 'c8-seed-brine', 'c8-salt-ice', 'c8-jackfruit-sap', 'c8-rock-sugar', 'c8-salt-field', 'c8-salt-water', 'c8-conservation', 'c8-straw-burning', 'c8-plaster', 'c8-stoichiometry', 'c8-air-battery', 'c8-tomato-glasshouse', 'c8-aircrete-block', 'c8-green-glass', 'c8-reaction-rate', 'c8-aged-tap-water', 'c8-forge-bellows', 'c8-incense-coil', 'c8-banana-blossom', 'c8-vinegar-jar', 'c8-lacquer', 'c8-malt-candy'] },
        { title: { vi: 'Chương II · Một số hợp chất thông dụng', en: 'Chapter II · Common compounds' }, ids: ['c8-acids-bases', 'c8-sewer-crown', 'c8-coral-filter', 'c8-cane-lime', 'c8-rust-concrete', 'c8-pool-test', 'c8-brass-urn', 'c8-battery-leak', 'c8-can-liner', 'c8-soda-vinegar', 'c8-lemon-cell', 'c8-melon-candy', 'c8-green-boil', 'c8-turmeric-stain', 'c8-rubber-latex', 'c8-ash-cake', 'c8-do-paper', 'c8-soil-ph', 'c8-oxides', 'c8-rainbow-pan', 'c8-dyed-aluminium', 'c8-dark-pot', 'c8-space-air', 'c8-rust-stain', 'c8-forge-scale', 'c8-laterite', 'c8-acid-rain', 'c8-salts', 'c8-sea-magnesium', 'c8-circuit-etch', 'c8-hydroponic-ab', 'c8-cuttlebone', 'c8-alum-water', 'c8-bordeaux-mix', 'c8-baking-powder', 'c8-lime-mortar', 'c8-iron-water', 'c8-wastewater', 'c8-limescale', 'c8-fertilizers', 'c8-phosphate-lime', 'c8-urea-loss'] }
      ] },
    { id: 'sinhhoc8', grade: 8, subjects: ['biology'], color: '#15803d', soft: '#dcfce7', icon: 'biology', exam: 'science8',
      title: { vi: 'Sinh học', en: 'Biology' }, full: { vi: 'Sinh học 8', en: 'Grade 8 biology' },
      chapters: [
        { title: { vi: 'Chương VII · Sinh học cơ thể người', en: 'Chapter VII · The human body' }, ids: ['b8-body-overview', 'b8-movement', 'b8-digestion', 'b8-circulation', 'b8-herd-immunity', 'b8-blood-donation', 'b8-breathing', 'b8-excretion', 'b8-homeostasis', 'b8-bee-nest', 'b8-nerves-senses', 'b8-hormones', 'b8-skin-temperature', 'b8-uv-index', 'b8-reproduction'] },
        { title: { vi: 'Chương VIII · Sinh vật và môi trường', en: 'Chapter VIII · Living things and the environment' }, ids: ['b8-ecological-factors', 'b8-two-stomatopods', 'b8-tam-dao-newt', 'b8-giant-clam', 'b8-mud-butterfly', 'b8-land-snail', 'b8-remora', 'b8-fighting-fish', 'b8-winged-fruit', 'b8-night-cactus', 'b8-blood-cockle', 'b8-sun-skink', 'b8-stick-insect', 'b8-scorpion', 'b8-rooster-crow', 'b8-foam-nest', 'b8-barn-swallow', 'b8-peanut-worm', 'b8-pigeon-milk', 'b8-antlion', 'b8-fire-ant-raft', 'b8-jumping-spider', 'b8-mole-cricket', 'b8-water-mimosa', 'b8-quail-egg', 'b8-creeper-snail', 'b8-bullfrog-rain', 'b8-bark-lichen', 'b8-climbing-perch', 'b8-cricket-song', 'b8-forest-vine', 'b8-sea-grape', 'b8-weaver-bird', 'b8-barnacle', 'b8-mudskipper', 'b8-crocodile', 'b8-floating-rice', 'b8-swiftlet', 'b8-night-light', 'b8-populations-communities', 'b8-giant-catfish', 'b8-passion-carpenter-bee', 'b8-dodder-vine', 'b8-corn-armyworm', 'b8-guava-fly', 'b8-nutgrass', 'b8-coucal', 'b8-armored-catfish', 'b8-hermit-crab', 'b8-hopper-lamp', 'b8-fig-wasp', 'b8-openbill', 'b8-clam-bed', 'b8-durian-bat', 'b8-cattle-egret', 'b8-stork-garden', 'b8-rice-mimic', 'b8-paddy-crab', 'b8-mistletoe', 'b8-azolla', 'b8-ragworm', 'b8-termite', 'b8-fish-count', 'b8-ecosystem', 'b8-hornbill-tree', 'b8-otter-river', 'b8-water-monitor', 'b8-gaur-meadow', 'b8-sargassum-bed', 'b8-duck-field', 'b8-sand-bubbler', 'b8-drongo', 'b8-beach-vine', 'b8-garden-mantis', 'b8-anemonefish', 'b8-douc', 'b8-pelican', 'b8-porcupine', 'b8-pond-skater', 'b8-bird-chilli', 'b8-dung-beetle', 'b8-millipede', 'b8-linh-fish', 'b8-dragonfly', 'b8-soldier-fly', 'b8-sea-urchin', 'b8-giant-water-bug', 'b8-stingless-bee', 'b8-nypa', 'b8-mud-wasp', 'b8-leaf-crab', 'b8-casuarina', 'b8-straw-mushroom', 'b8-weaver-ant', 'b8-compost-worm', 'b8-peat-forest', 'b8-crab-molt', 'b8-pearl-oyster', 'b8-dugong', 'b8-crane', 'b8-rice-shrimp', 'b8-rice-pests', 'b8-lake-bloom', 'b8-biosphere', 'b8-environment', 'b8-eel-lagoon', 'b8-vetiver-bank', 'b8-mangrove', 'b8-invasive', 'b8-climate-change', 'b8-wildlife', 'b8-air-quality'] }
      ] },
    { id: 'khtn8', grade: 8, subjects: ['physics', 'chemistry', 'biology'], examOnly: true, color: '#0d9488', soft: '#ccfbf1', icon: 'science', exam: 'science8',
      title: { vi: 'Ôn thi KHTN', en: 'Science exams' }, full: { vi: 'Ôn thi Khoa học tự nhiên 8', en: 'Grade 8 science exams' },
      chapters: [] },
    { id: 'toan5', grade: 5, subjects: ['math'], color: '#7c3aed', soft: '#ede9fe', icon: 'math',
      title: { vi: 'Toán', en: 'Maths' }, full: { vi: 'Toán 5', en: 'Grade 5 maths' },
      chapters: [
        { title: { vi: 'Hỗn số', en: 'Mixed numbers' }, ids: ['m5-mixed-numbers'] },
        { title: { vi: 'Số thập phân', en: 'Decimals' }, ids: ['m5-decimals', 'm5-round-decimals', 'm5-measure-decimals', 'm5-decimal-ops'] },
        { title: { vi: 'Phần trăm', en: 'Percentages' }, ids: ['m5-percent'] },
        { title: { vi: 'Đơn vị đo diện tích', en: 'Units of area' }, ids: ['m5-area-units'] },
        { title: { vi: 'Hình tam giác, hình thang', en: 'Triangles and trapeziums' }, ids: ['m5-triangle-area'] },
        { title: { vi: 'Hình tròn', en: 'Circles' }, ids: ['m5-circle'] },
        { title: { vi: 'Hình khai triển và diện tích mặt hộp', en: 'Nets and surface area of boxes' }, ids: ['m5-nets', 'm5-box-surface'] },
        { title: { vi: 'Thể tích', en: 'Volume' }, ids: ['m5-volume'] },
        { title: { vi: 'Tỉ số và các bài toán liên quan', en: 'Ratios and related problems' }, ids: ['m5-sum-ratio', 'm5-difference-ratio', 'm5-map-scale'] },
        { title: { vi: 'Sử dụng máy tính cầm tay', en: 'Using a calculator' }, ids: ['m5-calculator'] },
        { title: { vi: 'Số đo thời gian', en: 'Measures of time' }, ids: ['m5-time-calc'] },
        { title: { vi: 'Biểu đồ hình quạt tròn', en: 'Pie charts' }, ids: ['m5-pie-charts'] },
        { title: { vi: 'Số lần lặp lại của một kết quả', en: 'How often a result comes up' }, ids: ['m5-repeat-count'] },
        { title: { vi: 'Chuyển động đều', en: 'Steady motion' }, ids: ['m5-speed'] }
      ] },
    { id: 'khoahoc5', grade: 5, subjects: ['natsci'], color: '#3f8f29', soft: '#dcfce7', icon: 'science',
      title: { vi: 'Khoa học', en: 'Science' }, full: { vi: 'Khoa học 5', en: 'Grade 5 science' },
      chapters: [
        { title: { vi: 'Chất', en: 'Matter' }, ids: ['s5-soil', 's5-mixtures', 's5-new-substance'] },
        { title: { vi: 'Năng lượng', en: 'Energy' }, ids: ['s5-circuit', 's5-fuels', 's5-clean-energy'] },
        { title: { vi: 'Thực vật và động vật', en: 'Plants and animals' }, ids: ['s5-flowers', 's5-new-plants', 's5-animal-young', 's5-life-cycles'] },
        { title: { vi: 'Vi khuẩn', en: 'Bacteria' }, ids: ['s5-bacteria'] },
        { title: { vi: 'Con người và sức khoẻ', en: 'Humans and health' }, ids: ['s5-life-stages', 's5-body-safety'] },
        { title: { vi: 'Sinh vật và môi trường', en: 'Living things and the environment' }, ids: ['s5-environment'] }
      ] },
    { id: 'toan6', grade: 6, subjects: ['math'], color: '#7c3aed', soft: '#ede9fe', icon: 'math', exam: 'math6',
      title: { vi: 'Toán', en: 'Maths' }, full: { vi: 'Toán 6', en: 'Grade 6 maths' },
      chapters: [
        { title: { vi: 'Chương I · Tập hợp các số tự nhiên', en: 'Chapter I · Natural numbers' }, ids: ['m6-sets', 'm6-whole-ops', 'm6-powers'] },
        { title: { vi: 'Chương II · Tính chia hết trong tập hợp các số tự nhiên', en: 'Chapter II · Divisibility' }, ids: ['m6-divisibility', 'm6-primes', 'm6-gcd-lcm'] },
        { title: { vi: 'Chương III · Số nguyên', en: 'Chapter III · Integers' }, ids: ['m6-integers', 'm6-integer-ops'] },
        { title: { vi: 'Chương IV · Một số hình phẳng trong thực tiễn', en: 'Chapter IV · Plane shapes in real life' }, ids: ['m6-shapes'] },
        { title: { vi: 'Chương V · Tính đối xứng của hình phẳng trong tự nhiên', en: 'Chapter V · Symmetry in nature' }, ids: ['m6-symmetry'] },
        { title: { vi: 'Chương VI · Phân số', en: 'Chapter VI · Fractions' }, ids: ['m6-fractions', 'm6-fraction-ops'] },
        { title: { vi: 'Chương VII · Số thập phân', en: 'Chapter VII · Decimals' }, ids: ['m6-decimals', 'm6-percent'] },
        { title: { vi: 'Chương VIII · Những hình hình học cơ bản', en: 'Chapter VIII · Basic geometric figures' }, ids: ['m6-lines', 'm6-angles'] },
        { title: { vi: 'Chương IX · Dữ liệu và xác suất thực nghiệm', en: 'Chapter IX · Data and experimental probability' }, ids: ['m6-data', 'm6-chance'] }
      ] },
    { id: 'vatly6', grade: 6, subjects: ['physics'], color: '#0369a1', soft: '#e0f2fe', icon: 'physics', exam: 'science6',
      title: { vi: 'Vật lý', en: 'Physics' }, full: { vi: 'Vật lý 6', en: 'Grade 6 physics' },
      chapters: [
        { title: { vi: 'Mở đầu · Giới thiệu KHTN, an toàn, kính lúp, kính hiển vi', en: 'Introduction · Science, lab safety, magnifiers, microscopes' }, ids: ['p6-intro-safety', 'p6-magnifier-microscope'] },
        { title: { vi: 'Chương I · Các phép đo', en: 'Chapter I · Measurement' }, ids: ['p6-measuring'] },
        { title: { vi: 'Chương VIII · Lực trong đời sống', en: 'Chapter VIII · Forces in everyday life' }, ids: ['p6-spring', 'p6-weight-gravity', 'p6-friction-drag'] },
        { title: { vi: 'Chương IX · Năng lượng', en: 'Chapter IX · Energy' }, ids: ['p6-energy-forms', 'p6-energy-saving'] },
        { title: { vi: 'Chương X · Trái Đất và bầu trời', en: 'Chapter X · The Earth and the sky' }, ids: ['p6-sun-solar-system', 'p6-star-north', 'p6-moon', 'p6-earth-moon-scale'] }
      ] },
    { id: 'hoahoc6', grade: 6, subjects: ['chemistry'], color: '#c2410c', soft: '#ffedd5', icon: 'chemistry', exam: 'science6',
      title: { vi: 'Hoá học', en: 'Chemistry' }, full: { vi: 'Hoá học 6', en: 'Grade 6 chemistry' },
      chapters: [
        { title: { vi: 'Chương II · Chất quanh ta', en: 'Chapter II · Substances around us' }, ids: ['c6-states', 'c6-oxygen-air'] },
        { title: { vi: 'Chương III · Một số vật liệu, nguyên liệu, nhiên liệu, lương thực – thực phẩm thông dụng', en: 'Chapter III · Common materials, raw materials, fuels and foods' }, ids: ['c6-materials', 'c6-fuels-food'] },
        { title: { vi: 'Chương IV · Hỗn hợp. Tách chất ra khỏi hỗn hợp', en: 'Chapter IV · Mixtures and separating them' }, ids: ['c6-mixtures', 'c6-separation'] }
      ] },
    { id: 'sinhhoc6', grade: 6, subjects: ['biology'], color: '#15803d', soft: '#dcfce7', icon: 'biology', exam: 'science6',
      title: { vi: 'Sinh học', en: 'Biology' }, full: { vi: 'Sinh học 6', en: 'Grade 6 biology' },
      chapters: [
        { title: { vi: 'Chương V · Tế bào', en: 'Chapter V · Cells' }, ids: ['b6-cells', 'b6-cell-division', 'b6-lab-cells'] },
        { title: { vi: 'Chương VI · Từ tế bào đến cơ thể', en: 'Chapter VI · From cells to organisms' }, ids: ['b6-organisms'] },
        { title: { vi: 'Chương VII · Đa dạng thế giới sống', en: 'Chapter VII · Diversity of life' }, ids: ['b6-classification', 'b6-bacteria', 'b6-viruses', 'b6-protists-fungi', 'b6-lab-microbes', 'b6-plants', 'b6-animals', 'b6-biodiversity', 'b6-lab-field'] }
      ] },
    { id: 'khtn6', grade: 6, subjects: ['physics', 'chemistry', 'biology'], examOnly: true, color: '#0d9488', soft: '#ccfbf1', icon: 'science', exam: 'science6',
      title: { vi: 'Ôn thi KHTN', en: 'Science exams' }, full: { vi: 'Ôn thi Khoa học tự nhiên 6', en: 'Grade 6 science exams' },
      chapters: [] },
    { id: 'toan9', grade: 9, subjects: ['math'], color: '#7c3aed', soft: '#ede9fe', icon: 'math', exam: 'math9',
      title: { vi: 'Toán', en: 'Maths' }, full: { vi: 'Toán 9', en: 'Grade 9 maths' },
      chapters: [
        { title: { vi: 'Chương I · Phương trình và hệ hai phương trình bậc nhất hai ẩn', en: 'Chapter I · Linear equations and systems in two unknowns' }, ids: ['m9-linear-systems', 'm9-system-problems'] },
        { title: { vi: 'Chương II · Phương trình và bất phương trình bậc nhất một ẩn', en: 'Chapter II · Linear equations and inequalities in one unknown' }, ids: ['m9-reducible-eq', 'm9-inequalities'] },
        { title: { vi: 'Chương III · Căn bậc hai và căn bậc ba', en: 'Chapter III · Square roots and cube roots' }, ids: ['m9-square-roots'] },
        { title: { vi: 'Chương IV · Hệ thức lượng trong tam giác vuông', en: 'Chapter IV · Right-triangle trigonometry' }, ids: ['m9-trig-ratios', 'm9-right-triangle'] },
        { title: { vi: 'Chương V · Đường tròn', en: 'Chapter V · Circles' }, ids: ['m9-circle-intro', 'm9-arc-length', 'm9-line-circle', 'm9-two-circles'] },
        { title: { vi: 'Chương VI · Hàm số y = ax² (a ≠ 0). Phương trình bậc hai một ẩn', en: 'Chapter VI · y = ax² and quadratic equations' }, ids: ['m9-parabola', 'm9-quadratic', 'm9-vieta', 'm9-quadratic-problems'] },
        { title: { vi: 'Chương VII · Tần số và tần số tương đối', en: 'Chapter VII · Frequency and relative frequency' }, ids: ['m9-frequency'] },
        { title: { vi: 'Chương VIII · Xác suất của biến cố trong một số mô hình xác suất đơn giản', en: 'Chapter VIII · Probability in simple models' }, ids: ['m9-sample-space'] },
        { title: { vi: 'Chương IX · Đường tròn ngoại tiếp và đường tròn nội tiếp', en: 'Chapter IX · Circumscribed and inscribed circles' }, ids: ['m9-inscribed-angles', 'm9-circum-incircle', 'm9-cyclic-quad', 'm9-regular-polygons'] },
        { title: { vi: 'Chương X · Một số hình khối trong thực tiễn', en: 'Chapter X · Solids in everyday life' }, ids: ['m9-cylinder-cone', 'm9-sphere'] }
      ] },
    { id: 'vatly9', grade: 9, subjects: ['physics'], color: '#0369a1', soft: '#e0f2fe', icon: 'physics', exam: 'science9',
      title: { vi: 'Vật lý', en: 'Physics' }, full: { vi: 'Vật lý 9', en: 'Grade 9 physics' },
      chapters: [
        { title: { vi: 'Mở đầu · Dụng cụ, hoá chất, thuyết trình khoa học', en: 'Introduction · Lab equipment, chemicals, presenting science' }, ids: ['p9-lab-report'] },
        { title: { vi: 'Chương I · Năng lượng cơ học', en: 'Chapter I · Mechanical energy' }, ids: ['p9-mechanical-energy', 'p9-pendulum-clock', 'p9-work-power'] },
        { title: { vi: 'Chương II · Ánh sáng', en: 'Chapter II · Light' }, ids: ['p9-refraction', 'p9-total-reflection-prism', 'p9-lenses', 'p9-lab-focal-length'] },
        { title: { vi: 'Chương III · Điện', en: 'Chapter III · Electricity' }, ids: ['p9-ohm', 'p9-series-parallel', 'p9-electric-power', 'p9-power-bank'] },
        { title: { vi: 'Chương IV · Điện từ', en: 'Chapter IV · Electromagnetism' }, ids: ['p9-induction-ac'] },
        { title: { vi: 'Chương V · Năng lượng với cuộc sống', en: 'Chapter V · Energy and life' }, ids: ['p9-energy-sources', 'p9-rooftop-solar'] }
      ] },
    { id: 'hoahoc9', grade: 9, subjects: ['chemistry'], color: '#c2410c', soft: '#ffedd5', icon: 'chemistry', exam: 'science9',
      title: { vi: 'Hoá học', en: 'Chemistry' }, full: { vi: 'Hoá học 9', en: 'Grade 9 chemistry' },
      chapters: [
        { title: { vi: 'Chương VI · Kim loại và phi kim', en: 'Chapter VI · Metals and nonmetals' }, ids: ['c9-metals', 'c9-extraction-alloys', 'c9-nonmetals'] },
        { title: { vi: 'Chương VII · Giới thiệu về chất hữu cơ. Hydrocarbon và nguồn nhiên liệu', en: 'Chapter VII · Organic compounds. Hydrocarbons and fuels' }, ids: ['c9-organic-alkanes', 'c9-alkenes', 'c9-fuels'] },
        { title: { vi: 'Chương VIII · Ethylic alcohol và acetic acid', en: 'Chapter VIII · Ethanol and acetic acid' }, ids: ['c9-ethanol', 'c9-acetic-acid'] },
        { title: { vi: 'Chương IX · Lipid. Carbohydrate. Protein. Polymer', en: 'Chapter IX · Lipids. Carbohydrates. Proteins. Polymers' }, ids: ['c9-lipid-sugars', 'c9-starch-protein', 'c9-fish-sauce-grade', 'c9-polymers'] },
        { title: { vi: 'Chương X · Khai thác tài nguyên từ vỏ Trái Đất', en: 'Chapter X · Resources from the Earth’s crust' }, ids: ['c9-earth-resources'] }
      ] },
    { id: 'sinhhoc9', grade: 9, subjects: ['biology'], color: '#15803d', soft: '#dcfce7', icon: 'biology', exam: 'science9',
      title: { vi: 'Sinh học', en: 'Biology' }, full: { vi: 'Sinh học 9', en: 'Grade 9 biology' },
      chapters: [
        { title: { vi: 'Chương XI · Di truyền học Mendel', en: 'Chapter XI · Mendelian genetics' }, ids: ['b9-genetics-intro', 'b9-mendel', 'b9-dihybrid', 'b9-dna-gene', 'b9-translation-mutation'] },
        { title: { vi: 'Chương XII · Di truyền nhiễm sắc thể', en: 'Chapter XII · Chromosomal inheritance' }, ids: ['b9-chromosomes-division', 'b9-sex-linkage', 'b9-chromosome-mutation'] },
        { title: { vi: 'Chương XIII · Di truyền học với con người và đời sống', en: 'Chapter XIII · Genetics, people and life' }, ids: ['b9-human-genetics', 'b9-gene-tech'] },
        { title: { vi: 'Chương XIV · Tiến hoá', en: 'Chapter XIV · Evolution' }, ids: ['b9-evolution', 'b9-life-history'] }
      ] },
    { id: 'khtn9', grade: 9, subjects: ['physics', 'chemistry', 'biology'], examOnly: true, color: '#0d9488', soft: '#ccfbf1', icon: 'science', exam: 'science9',
      title: { vi: 'Ôn thi KHTN', en: 'Science exams' }, full: { vi: 'Ôn thi Khoa học tự nhiên 9', en: 'Grade 9 science exams' },
      chapters: [] },
    { id: 'tnxh3', grade: 3, subjects: ['science'], color: '#3f8f29', soft: '#dcfce7', icon: 'science', exam: 'tnxh3',
      title: { vi: 'Tự nhiên và Xã hội', en: 'Nature & Society' }, full: { vi: 'Tự nhiên và Xã hội 3', en: 'Grade 3 nature & society' },
      chapters: [
        { title: { vi: 'Gia đình', en: 'Family' }, ids: ['s3-family-relatives', 's3-fire-safety', 's3-home-hygiene', 's3-sneeze-cover', 's3-tap-water'] },
        { title: { vi: 'Trường học', en: 'School' }, ids: ['s3-community-action', 's3-bottle-drive', 's3-school-tradition', 's3-school-safety'] },
        { title: { vi: 'Cộng đồng địa phương', en: 'The local community' }, ids: ['s3-local-production', 's3-landmarks', 's3-museum-visit'] },
        { title: { vi: 'Thực vật và động vật', en: 'Plants and animals' }, ids: ['s3-plant-parts', 's3-plant-needs', 's3-animal-parts', 's3-pet-food', 's3-use-wisely', 's3-leaf-area'] },
        { title: { vi: 'Con người và sức khoẻ', en: 'People and health' }, ids: ['s3-digestion', 's3-baby-teeth', 's3-breakfast-budget', 's3-circulation', 's3-pulse-count', 's3-nervous', 's3-helmet-fit', 's3-ruler-catch', 's3-sleep-hours', 's3-eye-care', 's3-harmful'] },
        { title: { vi: 'Trái Đất và bầu trời', en: 'Earth and sky' }, ids: ['s3-directions', 's3-school-route', 's3-sun-shadow', 's3-day-night', 's3-day-length', 's3-climate-zones', 's3-weather-chance', 's3-rain-gauge', 's3-climate-temps', 's3-landforms', 's3-mountain-heights'] },
        { title: { vi: 'Chất và năng lượng quanh em (mở rộng)', en: 'Materials and energy around you (extension)' }, ids: ['s3-materials', 's3-states', 's3-heat', 's3-static'] }
      ] },
    { id: 'toan1', grade: 1, subjects: ['math'], color: '#7c3aed', soft: '#ede9fe', icon: 'math', title: { vi: 'Toán', en: 'Maths' }, full: { vi: 'Toán 1', en: 'Grade 1 maths' }, chapters: [{ title: { vi: 'Các số từ 0 đến 10', en: 'Numbers 0 to 10' }, ids: ['m1-numbers-10', 'm1-compare', 'm1-part-whole'] }, { title: { vi: 'Phép cộng, phép trừ trong phạm vi 10', en: 'Adding and subtracting within 10' }, ids: ['m1-add-sub-10', 'm1-word-problems'] }, { title: { vi: 'Vị trí', en: 'Position' }, ids: ['m1-position'] }, { title: { vi: 'Hình phẳng', en: 'Flat shapes' }, ids: ['m1-shapes', 'm1-make-shapes'] }, { title: { vi: 'Hình khối', en: 'Solid shapes' }, ids: ['m1-solids'] }, { title: { vi: 'Các số đến 100', en: 'Numbers to 100' }, ids: ['m1-numbers-100', 'm1-add-sub-100'] }, { title: { vi: 'Độ dài', en: 'Length' }, ids: ['m1-length-cm'] }, { title: { vi: 'Giờ và ngày', en: 'Clock and days' }, ids: ['m1-clock-week'] }] },
    { id: 'tnxh1', grade: 1, subjects: ['science'], color: '#3f8f29', soft: '#dcfce7', icon: 'science', title: { vi: 'Tự nhiên và Xã hội', en: 'Nature & Society' }, full: { vi: 'Tự nhiên và Xã hội 1', en: 'Grade 1 nature & society' }, chapters: [{ title: { vi: 'Con người và sức khoẻ', en: 'People and health' }, ids: ['s1-senses', 's1-senses-care', 's1-body-parts', 's1-healthy-body'] }, { title: { vi: 'Trái Đất và bầu trời', en: 'Earth and sky' }, ids: ['s1-sky', 's1-weather'] }, { title: { vi: 'Thực vật và động vật', en: 'Plants and animals' }, ids: ['s1-plants-animals'] }, { title: { vi: 'Cộng đồng địa phương', en: 'Local community' }, ids: ['s1-community', 's1-road-safety'] }, { title: { vi: 'Gia đình', en: 'Family' }, ids: ['s1-family-home'] }, { title: { vi: 'Trường học', en: 'School' }, ids: ['s1-school'] }] },
    { id: 'tnxh2', grade: 2, subjects: ['science'], color: '#3f8f29', soft: '#dcfce7', icon: 'science', title: { vi: 'Tự nhiên và Xã hội', en: 'Nature & Society' }, full: { vi: 'Tự nhiên và Xã hội 2', en: 'Grade 2 nature & society' }, chapters: [{ title: { vi: 'Thực vật và động vật', en: 'Plants and animals' }, ids: ['s2-habitats', 's2-habitat-care'] }, { title: { vi: 'Trái Đất và bầu trời', en: 'Earth and sky' }, ids: ['s2-seasons', 's2-floods-landslides'] }, { title: { vi: 'Con người và sức khoẻ', en: 'People and health' }, ids: ['s2-bones-muscles', 's2-breathing', 's2-urinary'] }, { title: { vi: 'Gia đình và cộng đồng', en: 'Family and community' }, ids: ['s2-family-work', 's2-home-safety', 's2-school-events', 's2-transport', 's2-traffic-signs', 's2-shopping'] }] },
    { id: 'toan2', grade: 2, subjects: ['math'], color: '#7c3aed', soft: '#ede9fe', icon: 'math', title: { vi: 'Toán', en: 'Maths' }, full: { vi: 'Toán 2', en: 'Grade 2 maths' }, chapters: [{ title: { vi: 'Phép cộng, phép trừ trong phạm vi 20', en: 'Adding and subtracting within 20' }, ids: ['m2-add-sub-20', 'm2-number-line', 'm2-sum-parts', 'm2-more-less'] }, { title: { vi: 'Làm quen với khối lượng, dung tích', en: 'Mass and capacity' }, ids: ['m2-kg-litre'] }, { title: { vi: 'Phép cộng, phép trừ (có nhớ) trong phạm vi 100', en: 'Adding and subtracting with regrouping within 100' }, ids: ['m2-add-sub-100', 'm2-left-to-right'] }, { title: { vi: 'Phép nhân, phép chia', en: 'Multiplication and division' }, ids: ['m2-times-2-5', 'm2-times-parts'] }, { title: { vi: 'Các số trong phạm vi 1 000', en: 'Numbers to 1,000' }, ids: ['m2-estimate-tens', 'm2-numbers-1000'] }, { title: { vi: 'Phép cộng, phép trừ trong phạm vi 1 000', en: 'Adding and subtracting within 1,000' }, ids: ['m2-add-sub-1000'] }, { title: { vi: 'Tiền Việt Nam', en: 'Vietnamese money' }, ids: ['m2-money'] }, { title: { vi: 'Ngày, giờ và tờ lịch', en: 'Days, hours and calendars' }, ids: ['m2-clock'] }, { title: { vi: 'Độ dài và đơn vị đo độ dài', en: 'Length and its units' }, ids: ['m2-lengths'] }, { title: { vi: 'Hình phẳng và hình khối', en: 'Flat shapes and solids' }, ids: ['m2-points-lines', 'm2-lines-solids'] }, { title: { vi: 'Thống kê và khả năng xảy ra', en: 'Data and chance' }, ids: ['m2-pictograph', 'm2-chance'] }] }
  ];

  var C = KL.courses = {
    list: COURSES,
    forGrade: function (grade) { return COURSES.filter(function (c) { return c.grade === grade; }); },
    get: function (id) { return COURSES.filter(function (c) { return c.id === id; })[0] || null; },
    /** The course a lesson belongs to (by grade + subject). */
    ofLesson: function (lessonId) {
      var n = KL.nodes[lessonId];
      if (!n) return null;
      return COURSES.filter(function (c) { return !c.examOnly && c.grade === n.grade && c.subjects.indexOf(n.subject) >= 0; })[0] || null;
    },
    /** Lesson ids of a course that exist in the manifest, in manifest order. */
    lessons: function (course) {
      if (course.examOnly) return [];   // "Ôn thi KHTN": the combined school exams; lessons live in Vật lý / Hoá học / Sinh học
      return KL.graph.forGrade(course.grade).filter(function (id) { return course.subjects.indexOf(KL.nodes[id].subject) >= 0; });
    },
    /** Chapters with only the lessons that exist; lessons not placed in any chapter go to a final "other" group. */
    chapters: function (course) {
      var have = C.lessons(course), placed = {};
      var out = course.chapters.map(function (ch) {
        var ids = ch.ids.filter(function (id) { placed[id] = true; return have.indexOf(id) >= 0; });
        return { title: ch.title, ids: ids, planned: ch.ids.length };
      });
      var rest = have.filter(function (id) { return !placed[id]; });
      if (rest.length) out.push({ title: { vi: 'Chủ đề khác', en: 'Other topics' }, ids: rest, planned: rest.length });
      return out;
    },
    inCourse: function (course, lessonId) {
      if (!course) return true;
      var exam = KL.examNodes && KL.examNodes[lessonId];   // mistakes from a mock exam ('exam:<id>') belong to its course
      return exam ? exam.course === course.id : C.lessons(course).indexOf(lessonId) >= 0;
    }
  };
  if (!root.document) return;

  var ui = KL.ui, h = ui.h, bi = ui.bi, V = KL.views;
  function text(vi, en, tag, cls) { return bi({ vi: vi, en: en }, tag, cls); }

  function stats(p, course) {
    var ids = C.lessons(course);
    var passed = ids.filter(function (id) { return KL.mastery.isPassed(p, id); }).length;
    var due = KL.srs.due(p).filter(function (gid) { return C.inCourse(course, p.cards[gid].lessonId); }).length;
    var open = KL.guard.groups(p).filter(function (g) { return g.open && C.inCourse(course, g.lesson); }).length;
    var next = ids.filter(function (id) { var s = KL.mastery.state(p, id); return s === 'started' || s === 'needs-work'; })[0] ||
      ids.filter(function (id) { return KL.mastery.state(p, id) === 'available'; })[0] || null;
    return { total: ids.length, passed: passed, due: due, open: open, next: next };
  }
  function examOf(course) {
    if (course.exam == null || !KL.semesterExams) return null;
    var all = KL.semesterExams;
    return Object.keys(all).map(function (k) { return all[k]; }).filter(function (e) { return (e.id || '') === course.exam && e.grade === course.grade; })[0] || null;
  }
  function examLink(course, exam) {
    return h('a.btn.btn-primary', { href: '#/semester-review' + (exam.id ? '/' + exam.id : ''), 'data-view': 'semester-entry', 'data-exam': exam.id || 'science' }, bi(exam.entry, 'span'));
  }
  function progressBar(s, course) {
    if (course.examOnly) return text('Đề ở trường gồm cả Vật lý, Hoá học và Sinh học. Bài học của từng phần nằm ở trang môn đó.', 'School tests mix physics, chemistry and biology. The lessons for each part are on that subject\'s page.', 'p', 'muted small');
    var bar = h('div.progress', { 'aria-hidden': 'true' }, h('div.progress-bar', { style: 'width:' + Math.round(100 * s.passed / Math.max(1, s.total)) + '%;background:' + course.color }));
    return h('div.course-progress', null, [bar, text(s.passed + '/' + s.total + ' bài đã vững', s.passed + '/' + s.total + ' lessons solid', 'span', 'muted small')]);
  }

  /* ---------- subject bar under the header ---------- */
  /* Called at the end of KL.app.refreshHeader (app.js loads after this file). */
  C.drawBar = function () {
    var bar = root.document.getElementById('subjects'), p = KL.store.active();
    if (!bar) return;
    ui.clear(bar);
    bar.hidden = !p;
    if (!p) return;
    var r = (root.location.hash || '').replace(/^#\/?/, '').split('/');
    var current = r[0] === 'subject' || r[0] === 'review' || r[0] === 'mistakes' ? r[1] : r[0] === 'lesson' && r[1] && C.ofLesson(r[1]) ? C.ofLesson(r[1]).id
      : r[0] === 'semester-review' ? (KL.semesterExams && KL.semesterExams[r[1]] && KL.semesterExams[r[1]].drill ? KL.semesterExams[r[1]].course
        : (C.forGrade(p.grade).filter(function (c) { return c.exam != null && c.exam === (r[1] || ''); }).sort(function (a, b) { return (b.examOnly ? 1 : 0) - (a.examOnly ? 1 : 0); })[0] || {}).id)
      : r[0] === 'mock' && KL.mockExams && KL.mockExams.get(r[1]) ? KL.mockExams.get(r[1]).course : null;
    C.forGrade(p.grade).forEach(function (c) {
      var on = c.id === current;
      var tab = h('a.subject-tab' + (on ? '.subject-on' : ''), { href: '#/subject/' + c.id, 'data-subject-tab': c.id, 'aria-current': on ? 'page' : null }, [ui.icon(c.icon, 20), bi(c.title, 'span')]);
      tab.style.setProperty('--subj', c.color); tab.style.setProperty('--subj-soft', c.soft);
      bar.appendChild(tab);
    });
  };

  // Keep the existing skill ids and evidence. A skill belongs to the chapter of its lesson.
  var skillStages = [
    { name: { vi: 'Hiểu và nhận biết', en: 'Understand and identify' }, icon: 'bulb',
      ids: 'md-meaning fr-equal pa-which ms-unit ch-kind n4-read n5-read sm-circle sy-axis sy-solid r-sign ang-pair ang-bisect par-pairs pq-kind poly-root prob-kind tri-angle tri-perp cong-case prism-faces pow-sign real-sets data-kind rt-case tm-tell iso-axis p7-sound-travel p7-sound-pitch p7-light-beam p7-magnet-poles p7-force-friction c7-atom-parts c7-atom-mass c7-element-id c7-element-table c7-table-layout c7-substance c7-bond-model c7-substance-properties c7-bond-ion c7-bond-share c7-formula-check-error b7-mt-exchange b7-mt-energy b7-ps-equation b7-ps-leaf b7-resp-process b7-wn-water b7-wn-diet b7-pt-vessels b7-pt-stomata b7-ae-gas b7-ae-matter b7-cu-plant b7-cu-behaviour b7-gr-define b7-gr-meristem b7-rp-asexual b7-rp-flower b7-wb-organs b7-wb-whole'.split(' ') },
    { name: { vi: 'Thực hành', en: 'Practise' }, icon: 'play' },
    { name: { vi: 'Vận dụng', en: 'Apply' }, icon: 'map',
      ids: 'mo-change ch-make o5-story m5-story sm-compose dc-conclude ro-clock km-unit ang-proof par-test prop-share gr-measure gr-shortest dp-check dp-decide pop-check aexpr-words p7-method-plan p7-road-safety p7-echo p7-noise p7-em-design c7-formula-build c7-mass-percent c7-formula-write-ratio b7-ps-factors b7-resp-store b7-gr-factors b7-rp-control'.split(' ') }
  ];
  var skillLabels = {
    unknown: { vi: 'Cần kiểm tra thêm', en: 'Needs a check' },
    needs: { vi: 'Cần luyện thêm', en: 'Practise again' },
    hint: { vi: 'Thử tự làm', en: 'Try on your own' },
    solid: { vi: 'Đã tự làm được', en: 'Done on your own' }
  };

  // Some evidence labels are noun phrases. Use short action labels where available.
  var practiceActions = {
    'pa-which': { vi: 'Chọn tính chu vi hay diện tích', en: 'Choose perimeter or area' },
    'pa-peri': { vi: 'Tính chu vi hình chữ nhật và hình vuông', en: 'Find the perimeter of rectangles and squares' },
    'pa-area': { vi: 'Tính diện tích hình chữ nhật', en: 'Find the area of a rectangle' },
    'pq-kind': { vi: 'Phân biệt tỉ lệ thuận và tỉ lệ nghịch', en: 'Tell direct and inverse proportion apart' },
    'pq-direct': { vi: 'Tìm số chưa biết khi hai đại lượng tỉ lệ thuận', en: 'Find a missing value in direct proportion' },
    'pq-inverse': { vi: 'Tìm số chưa biết khi hai đại lượng tỉ lệ nghịch', en: 'Find a missing value in inverse proportion' },
    'p7-sound-travel': { vi: 'Nhận ra nguồn âm và cách âm truyền đi', en: 'Identify a sound source and how sound travels' },
    'p7-sound-pitch': { vi: 'Phân biệt âm cao và âm to', en: 'Tell pitch and loudness apart' },
    'c7-valence-read': { vi: 'Xác định và phân loại theo hoá trị', en: 'Determine and classify by valency' },
    'c7-valence-from-formula': { vi: 'Tìm hoá trị của nguyên tố từ công thức', en: 'Find an element’s valency from a formula' }
  };

  function skillRow(item) {
    var skill = item.skill, status = item.status;
    return h('li', null, h('a.practice-choice', {
      href: '#/today/skill/' + skill.id, 'data-skill-status': status
    }, [
      bi(practiceActions[skill.id] || skill.name, 'span', 'practice-name'),
      bi(skillLabels[status], 'span', 'practice-status'),
      ui.icon('next', 18)
    ]));
  }

  function skillChapter(chapter, items, expanded, stages) {
    var ready = items.filter(function (item) { return item.status === 'solid'; }).length;
    return h('details.practice-topic', { open: expanded }, [
      h('summary', null, [
        bi(chapter.title, 'strong'),
        text(ready + '/' + items.length + ' đã vững', ready + '/' + items.length + ' solid', 'span', 'practice-count'),
        ui.icon('down', 20)
      ]),
      stages.map(function (stage) {
        var rows = items.filter(function (item) { return item.stage === stage; });
        if (!rows.length) return null;
        return h('div.practice-stage', null, [
          h('h3', null, [ui.icon(stage.icon, 18), bi(stage.name)]),
          h('ul', null, rows.map(skillRow))
        ]);
      })
    ]);
  }

  function practiceTopics(p, course, chapters, next) {
    var T = KL.today;
    if (!T || T.coursesOf(p).indexOf(course.id) < 0) return null;
    var items = T.SKILLS.filter(function (skill) { return skill.course === course.id; }).map(function (skill) {
      var stage = skillStages.find(function (group) { return group.ids && group.ids.indexOf(skill.id) >= 0; });
      var vi = skill.name && skill.name.vi || '', en = skill.name && skill.name.en || '';
      if (!stage && (/-apply$/.test(skill.id) || /vận dụng|ứng dụng/i.test(vi) || /\bapplying\b/i.test(en))) stage = skillStages[2];
      if (!stage && /^(nhận biết|phân biệt|xác định|đếm|đọc hiểu|đọc thông tin|khái niệm|đặc điểm|vai trò|cấu tạo|ý nghĩa|nguyên nhân|so sánh|phân loại|mô tả|nêu)|\b(identifying|distinguishing|recognising|recognizing|meaning of|properties of|parts of|comparing|classifying|describing)\b/i.test(vi + ' ' + en)) stage = skillStages[0];
      return { skill: skill, status: T.skillStatus(p, skill.id).status, stage: stage || skillStages[1] };
    });
    if (!items.length) return null;
    var tip = T.pick(p, null, course.id);
    var focus = tip.lesson || next;
    var placed = {};
    var groups = chapters.map(function (ch) {
      var rows = items.filter(function (item) { return !placed[item.skill.id] && ch.ids.indexOf(item.skill.lesson) >= 0; });
      rows.forEach(function (item) { placed[item.skill.id] = true; });
      var byLesson = T.isScience(course.id);
      var stages = {};
      if (byLesson) {
        ch.ids.forEach(function (id) {
          stages[id] = { name: KL.nodes[id].title, icon: course.icon };
        });
        rows.forEach(function (item) { item.stage = stages[item.skill.lesson]; });
      }
      return { chapter: ch, rows: rows, stages: byLesson ? ch.ids.map(function (id) { return stages[id]; }) : skillStages };
    }).filter(function (group) { return group.rows.length; });
    // Skills can be registered before their lesson is added to the chapter manifest.
    // Keep those skills visible exactly once in a final catch-all topic.
    var unplaced = items.filter(function (item) { return !placed[item.skill.id]; });
    if (unplaced.length) groups.push({ chapter: { title: { vi: 'Chủ đề khác', en: 'Other topics' }, ids: [] }, rows: unplaced, stages: skillStages });
    var active = groups.find(function (group) { return group.chapter.ids.indexOf(focus) >= 0; }) || groups[0];
    return h('section.card.practice-topics', { 'data-role': T.isScience(course.id) ? 'science-skills' : 'math-skills' }, [
      h('div.practice-heading', null, [
        text('Con muốn luyện gì?', 'What would you like to practise?', 'h2'),
        tip.kind !== 'where' && T.placementPlan(course.id).length ? h('a', { href: T.pathHref('where', course.id) },
          text('Con đang ở đâu?', 'Where am I now?', 'span')) : null
      ]),
      groups.map(function (group) { return skillChapter(group.chapter, group.rows, group === active, group.stages); })
    ]);
  }

  // Maps that connect this chapter's lessons, under the lessons (learn the theory first).
  function chapterMaps(ch, course) {
    var list = ch.ids.length && KL.synthesisForLessons ? KL.synthesisForLessons(ch.ids, course.grade) : null;
    if (!list) return null;
    return h('div.chapter-maps', { 'data-role': 'chapter-maps' }, [
      text('Sơ đồ nối kiến thức: học xong bài rồi mở', 'Maps that connect ideas: open after the lessons', 'h3', 'chapter-maps-title'), list
    ]);
  }

  /* ---------- subject page ---------- */
  V.subject = function (main, params) {
    var p = KL.store.active(), course = C.get(params && params.id);
    if (!course || course.grade !== p.grade) { root.location.hash = '#/home'; return; }
    var s = stats(p, course), exam = examOf(course);
    var page = h('div.course-page', { 'data-view': 'subject', 'data-course': course.id });
    page.style.setProperty('--subj', course.color); page.style.setProperty('--subj-soft', course.soft);
    page.appendChild(ui.pageBanner(course.full, course.icon));
    page.appendChild(h('section.card.course-head', null, [
      progressBar(s, course),
      h('div.row.course-actions', null, [
        C.lessons(course).length ? h('a.btn.btn-ghost', { href: '#/map/subject/' + (s.next || C.lessons(course)[0]) }, [ui.icon('map',18), text('Bản đồ môn này', 'Subject map', 'span')]) : null,
        s.next ? h('a.btn.btn-primary', { href: '#/lesson/' + s.next, 'data-act': 'course-next' }, [ui.icon('play', 18), text('Học tiếp: ', 'Continue: ', 'span'), bi(KL.nodes[s.next].title, 'span')]) : null,
        h('a.btn' + (s.due ? '' : '.btn-ghost'), { href: '#/review/' + course.id, 'data-act': 'course-review' }, [ui.icon('cards', 18), text('Ôn thẻ môn này', 'Review this subject', 'span'), s.due ? h('span.badge', { text: String(s.due) }) : null]),
        h('a.btn' + (s.open ? '' : '.btn-ghost'), { href: '#/mistakes/' + course.id, 'data-act': 'course-mistakes' }, [ui.icon('bulb', 18), text('Lỗi hay sai của môn này', 'Mistakes in this subject', 'span'), s.open ? h('span.badge', { text: String(s.open) }) : null])
      ])
    ]));
    if (exam) page.appendChild(h('section.card.course-exam', null, [bi(exam.title, 'h2'), examLink(course, exam)]));
    var chapters = C.chapters(course);
    var topics = practiceTopics(p, course, chapters, s.next);
    if (topics) {
      if (!KL.today.isScience(course.id)) page.appendChild(V.todayCard(p, course.id));
      page.appendChild(topics);
    }
    var drills = (KL.drillSets && KL.drillSets[course.id] || []).map(function (id) { return KL.semesterExams[id]; }).filter(Boolean);
    if (drills.length) page.appendChild(h('section.card.course-drills', { 'data-role': 'course-drills' }, [
      topics ? text('Luyện cả bộ', 'Practise a full set', 'h2') : text('Luyện kỹ năng', 'Skill practice', 'h2'),
      text('Mỗi bộ chia theo kỹ năng, có câu tìm lỗi sai. Nộp bài để xem lời giải.', 'Each set is grouped by skill and has find-the-error questions. Submit to see the explanations.', 'p', 'muted small'),
      h('div.lesson-list', null, drills.map(function (d) {
        return h('a.btn', { href: '#/semester-review/' + d.id, 'data-act': 'open-drill', 'data-exam': d.id }, [ui.icon('cards', 18), bi(d.title, 'span')]);
      }))
    ]));
    chapters.forEach(function (ch, i) {
      var missing = ch.planned - ch.ids.length;
      page.appendChild(h('section.course-chapter', { 'data-chapter': String(i) }, [
        bi(ch.title, 'h2', 'chapter-title'),
        ch.ids.length ? h('div.lesson-list', null, ch.ids.map(function (id) { return V.lessonCard(p, id); }))
          : text('Bài học chương này đang được soạn.', 'Lessons for this chapter are being written.', 'p', 'muted small'),
        ch.ids.length && missing > 0 ? text('Còn ' + missing + ' bài của chương này đang được soạn.', missing + ' more lessons in this chapter are being written.', 'p', 'muted small') : null,
        chapterMaps(ch, course)
      ]));
    });
    page.appendChild(h('div.row', null, h('a.btn.btn-ghost', { href: '#/map' }, [ui.icon('map', 18), bi(KL.t('openMap'))])));
    main.appendChild(page);
  };

  /* ---------- home: one card per subject instead of one long list ---------- */
  var showHome = V.home;
  V.home = function (main) {
    showHome(main);
    var p = KL.store.active(), home = main.querySelector('.home');
    if (!home) return;
    // The old all-subjects list (section head + subject blocks) moves to the subject pages.
    Array.prototype.slice.call(home.querySelectorAll('.subject-block')).forEach(function (el) { el.remove(); });
    var head = home.querySelector('.section-head');
    if (head && head.querySelector('a[href="#/map"]')) head.remove();
    var cards = h('div.course-cards', { 'data-view': 'courses' }, C.forGrade(p.grade).map(function (course) {
      var s = stats(p, course), exam = examOf(course);
      var card = h('section.card.course-card', { 'data-course': course.id }, [
        h('a.course-title', { href: '#/subject/' + course.id }, [h('span.course-emblem', null, ui.icon(course.icon, 29)), bi(course.full, 'h2')]),
        progressBar(s, course),
        s.next ? h('div.course-next', null, [text('Bài tiếp theo', 'Next lesson', 'span', 'muted small'), h('a', { href: '#/lesson/' + s.next }, [bi(KL.nodes[s.next].title, 'span'), ui.icon('next', 16)])]) : null,
        h('div.course-home-actions', null, [
          h('a.btn', { href: '#/subject/' + course.id, 'data-act': 'open-course' }, [course.examOnly ? text('Vào trang ôn thi', 'Open the exam page', 'span') : text('Vào môn ' + course.title.vi, 'Open ' + course.title.en, 'span'), ui.icon('next', 17)]),
          exam ? examLink(course, exam) : null
        ])
      ]);
      card.style.setProperty('--subj', course.color); card.style.setProperty('--subj-soft', course.soft);
      return card;
    }));
    var hello = home.querySelector('.home-hello');
    home.insertBefore(cards, hello ? hello.nextSibling : home.firstChild);
    if (hello) {
      hello.appendChild(h('div.home-orbit', { 'aria-hidden': 'true' }, [
        h('span.home-planet', null, ui.icon('rocket', 54)),
        h('span.home-orbit-star', null, ui.icon('star', 18))
      ]));
    }
  };

  /* ---------- review and mistakes limited to one subject ---------- */
  var showReview = V.review;
  V.review = function (main, params) {
    var course = params && C.get(params.course);
    if (!course) { showReview(main); return; }
    var srs = KL.srs, due = srs.due;
    srs.due = function (profile, now) { return due.call(srs, profile, now).filter(function (gid) { return C.inCourse(course, profile.cards[gid].lessonId); }); };
    try { showReview(main); } finally { srs.due = due; }
    var pageEl = main.querySelector('.review-page');
    if (pageEl) main.insertBefore(h('p.course-filter', null, [text('Chỉ ôn thẻ môn ', 'Only cards from ', 'span'), bi(course.full, 'strong')]), pageEl);
  };
  var showMistakes = V.mistakes;
  V.mistakes = function (main, params) {
    var course = params && C.get(params.course);
    if (!course) { showMistakes(main); return; }
    var G = KL.guard, byLesson = G.byLesson;
    G.byLesson = function (profile, now) { return byLesson.call(G, profile, now).filter(function (L) { return C.inCourse(course, L.lesson); }); };
    try { showMistakes(main); } finally { G.byLesson = byLesson; }
    var banner = main.querySelector('.mist-page .page-banner');
    if (banner) banner.after(h('p.course-filter', null, [text('Chỉ lỗi của môn ', 'Only mistakes from ', 'span'), bi(course.full, 'strong')]));
  };
})(typeof window === 'undefined' ? globalThis : window);
