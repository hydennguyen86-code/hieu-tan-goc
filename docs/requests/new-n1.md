# Request from new-n1: add lesson m3-money to the manifest

Lesson files are ready: lessons/m3-money/{widgets,lesson}.js, tests/m3-money.test.js (the test adds this row itself until the manifest has it).
Place the row after m3-perimeter-area (it must come after m3-mul-div):

    { id: 'm3-money', grade: 3, subject: 'math', owner: 'new-n1',
      title: { vi: 'Tiền Việt Nam', en: 'Vietnamese money' },
      ref: { vi: 'Toán 3 · Tiền Việt Nam', en: 'Math 3 · Vietnamese money' },
      prerequisites: ['m3-mul-div'], related: ['m3-data-tables'] },

Notes: all videos are kind 'search' (YouTube not reachable from the sandbox). Prices in the widget are illustrative (stated in the UI).
