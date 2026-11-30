# new-n3: lesson m3-measure (not yet in manifest)

Add to lessons/manifest.js (grade 3 math, before m3-data-tables or after m3-perimeter-area):

    { id: 'm3-measure', grade: 3, subject: 'math', owner: 'new-n3',
      title: { vi: 'Đo lường: mi-li-mét, gam, mi-li-lít, độ C', en: 'Measuring: millimetres, grams, millilitres, °C' },
      ref: { vi: 'Toán 3 · Đo lường: mm, g, ml, °C', en: 'Math 3 · Measuring: mm, g, ml, °C' },
      prerequisites: [], related: ['m3-mul-div', 'm3-perimeter-area'] },

Notes: no prerequisites (so no hard lock); summary.links point to m3-mul-div and m3-perimeter-area.
Videos are all kind 'search' (YouTube not checkable from the sandbox).
tests/m3-measure.test.js adds the manifest row itself, so it passes before and after the manifest change.
