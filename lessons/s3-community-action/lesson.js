/* Lesson: s3-community-action — Hoạt động kết nối với cộng đồng (TNXH 3 · Bài 5) */
(function () {
  var card = KL.svg.card;
  function biLab(x, y, vi, en, color) {
    return '<g class="bi-svg">' +
      '<text class="vi" x="' + x + '" y="' + y + '" text-anchor="middle" font-size="22" font-weight="800" fill="' + color + '">' + vi + '</text>' +
      '<text class="en" x="' + x + '" y="' + (y + 26) + '" text-anchor="middle" font-size="18" font-weight="700" fill="' + color + '">' + en + '</text>' +
      '</g>';
  }

  /** Một người đứng: chân ở (x,y), k = tỉ lệ (1 = cao 100). o: shirt, pants, hair, l / r = bàn tay trái / phải (toạ độ so với chân), girl = buộc hai bên. */
  function kid(x, y, k, o) {
    o = o || {};
    var skin = '#fed7aa', edge = '#7c2d12', L = o.l || [-22, -36], R = o.r || [22, -36], s = '';
    s += '<path d="M-7,-34 L-8,-4 M7,-34 L8,-4" fill="none" stroke="' + (o.pants || '#1e3a8a') + '" stroke-width="10" stroke-linecap="round"/>';
    s += '<path d="M-11,-60 L' + L[0] + ',' + L[1] + ' M11,-60 L' + R[0] + ',' + R[1] + '" fill="none" stroke="' + skin + '" stroke-width="7" stroke-linecap="round"/>';
    s += '<path d="M-14,-58 Q-14,-67 -6,-67 L6,-67 Q14,-67 14,-58 L15,-31 L-15,-31 Z" fill="' + (o.shirt || '#3b82f6') + '" stroke="' + edge + '" stroke-width="1.5"/>';
    if (o.girl) s += '<circle cx="-17" cy="-76" r="6" fill="' + (o.hair || '#1e293b') + '"/><circle cx="17" cy="-76" r="6" fill="' + (o.hair || '#1e293b') + '"/>';
    s += '<circle cx="0" cy="-82" r="16" fill="' + skin + '" stroke="' + edge + '" stroke-width="1.5"/>';
    s += '<path d="M-16,-82 A16,16 0 0 1 16,-82 Q8,-92 0,-91 Q-8,-92 -16,-82 Z" fill="' + (o.hair || '#1e293b') + '"/>';
    s += '<circle cx="-5.5" cy="-80" r="1.9" fill="#1e293b"/><circle cx="5.5" cy="-80" r="1.9" fill="#1e293b"/><path d="M-4.5,-73.5 Q0,-69.5 4.5,-73.5" fill="none" stroke="' + edge + '" stroke-width="1.8" stroke-linecap="round"/>';
    return '<g class="kid" transform="translate(' + x + ',' + y + ') scale(' + k + ')">' + s + '</g>';
  }
  function tree(x, y, k) {
    return '<g transform="translate(' + x + ',' + y + ') scale(' + k + ')"><rect x="-6" y="-46" width="12" height="46" fill="#92400e"/><circle cx="0" cy="-70" r="30" fill="#4ade80" stroke="#15803d" stroke-width="2.5"/><circle cx="0" cy="-98" r="20" fill="#4ade80" stroke="#15803d" stroke-width="2.5"/></g>';
  }
  function sapling(x, y) {
    return '<path d="M' + (x - 18) + ',' + y + ' q18,-12 36,0 Z" fill="#92400e"/><path d="M' + x + ',' + (y - 6) + ' v-34" stroke="#92400e" stroke-width="4"/><path d="M' + x + ',' + (y - 22) + ' q-18,-2 -20,-16 q18,0 20,16 M' + x + ',' + (y - 32) + ' q16,-2 18,-16 q-17,0 -18,16" fill="#4ade80" stroke="#15803d" stroke-width="2"/>';
  }
  /** Chồng sách: n quyển, đáy ở (x,y), rộng w. */
  function books(x, y, w, n) {
    var s = '', c = ['#60a5fa', '#fca5a5', '#fde047', '#86efac'];
    for (var i = 0; i < n; i++) s += '<rect x="' + (x + (i % 2) * 4) + '" y="' + (y - 11 * (i + 1)) + '" width="' + (w - 4) + '" height="11" rx="2" fill="' + c[i % 4] + '" stroke="#1e293b" stroke-width="1.8"/>';
    return s;
  }
  function box(x, y, w, h) {
    return '<path d="M' + x + ',' + y + ' h' + w + ' v' + h + ' h-' + w + ' Z" fill="#fbbf24" stroke="#92400e" stroke-width="2.5"/><path d="M' + x + ',' + y + ' l-10,-12 M' + (x + w) + ',' + y + ' l10,-12" stroke="#92400e" stroke-width="4" stroke-linecap="round"/>';
  }
  function bin(x, y) {
    return '<path d="M' + x + ',' + (y - 58) + ' h44 l-5,58 h-34 Z" fill="#38bdf8" stroke="#0369a1" stroke-width="2.5"/><path d="M' + (x - 5) + ',' + (y - 60) + ' h54" stroke="#0369a1" stroke-width="6" stroke-linecap="round"/><path d="M' + (x + 15) + ',' + (y - 46) + ' v34 M' + (x + 28) + ',' + (y - 46) + ' v34" stroke="#0369a1" stroke-width="2.5"/>';
  }
  function can(x, y) {
    return '<path d="M' + x + ',' + y + ' h24 v22 h-24 Z M' + (x + 24) + ',' + (y + 14) + ' l18,-12" fill="#93c5fd" stroke="#1d4ed8" stroke-width="2.5" stroke-linejoin="round"/><path d="M' + (x + 44) + ',' + (y + 6) + ' l3,8 M' + (x + 50) + ',' + (y + 4) + ' l4,9 M' + (x + 48) + ',' + (y + 18) + ' l3,8" stroke="#0ea5e9" stroke-width="2.5" stroke-linecap="round"/>';
  }
  function grass(y, h, color) { return '<rect x="0" y="' + y + '" width="400" height="' + h + '" fill="' + (color || '#dcfce7') + '"/>'; }
  function ask(x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="22" fill="#ea580c"/><text x="' + x + '" y="' + (y + 10) + '" text-anchor="middle" font-size="28" font-weight="800" fill="#ffffff">?</text>'; }

  /* Mở đầu: sân trường, một bạn trồng cây, một bạn mang sách tới thùng; chỉ hỏi, không ghi câu trả lời. */
  function figHook() {
    return card(
      grass(160, 60) +
      '<rect x="20" y="82" width="128" height="86" fill="#fef3c7" stroke="#b45309" stroke-width="2.5"/><path d="M10,84 L84,42 L158,84 Z" fill="#f87171" stroke="#991b1b" stroke-width="2.5"/><path d="M84,42 V16" stroke="#475569" stroke-width="3"/><path d="M84,16 h24 v15 h-24 Z" fill="#dc2626"/>' +
      '<rect x="70" y="122" width="28" height="46" fill="#92400e"/><rect x="32" y="102" width="26" height="24" fill="#bae6fd" stroke="#0369a1" stroke-width="2"/><rect x="110" y="102" width="26" height="24" fill="#bae6fd" stroke="#0369a1" stroke-width="2"/>' +
      sapling(178, 200) + kid(222, 206, 0.95, { shirt: '#22c55e', l: [-32, -40], girl: true }) +
      kid(288, 206, 0.95, { shirt: '#3b82f6', l: [16, -46], r: [30, -46] }) + books(292, 166, 34, 2) + box(338, 162, 48, 40) + ask(200, 40),
      220
    );
  }

  /* Ba thẻ chuỗi: chỉ tranh, câu chữ nằm dưới thẻ. */
  function figChainTree() {
    return card(
      grass(140, 40) + tree(46, 158, 1) + kid(120, 168, 1, { shirt: '#22c55e', r: [26, -44], girl: true }) + can(136, 108) + sapling(204, 168) +
      kid(276, 168, 1, { shirt: '#f97316', r: [30, -58] }) + '<path d="M304,104 l10,-9 l9,8 l-8,11 Z" fill="#fff" stroke="#64748b" stroke-width="2"/>' + bin(322, 168),
      180
    );
  }

  function figChainShare() {
    return card(
      grass(150, 30, '#e2e8f0') + kid(104, 168, 1.05, { shirt: '#3b82f6', r: [36, -46] }) + kid(296, 168, 1.05, { shirt: '#f472b6', l: [-36, -46], girl: true }) +
      books(152, 116, 44, 3) + '<path d="M204,116 v-26 l10,-8 h14 l10,8 v26 Z" fill="#c4b5fd" stroke="#5b21b6" stroke-width="2.5" stroke-linejoin="round"/>' + box(144, 118, 112, 46),
      180
    );
  }

  function figChainSafe() {
    return card(
      grass(150, 30) + tree(48, 160, 0.9) + kid(200, 170, 1.5, { shirt: '#0d9488', l: [-34, -32], r: [34, -32], pants: '#334155' }) +
      kid(126, 170, 1, { shirt: '#facc15', r: [23, -48], girl: true }) + kid(274, 170, 1, { shirt: '#f97316', l: [-23, -48] }) + tree(352, 160, 0.9),
      180
    );
  }

  function figSummary() {
    function panel(x, fill, edge, inner, vi, en) {
      return '<rect x="' + (x - 60) + '" y="12" width="120" height="196" rx="12" fill="' + fill + '" stroke="' + edge + '" stroke-width="2.5"/>' + inner + biLab(x, 166, vi, en, edge);
    }
    return card(
      panel(70, '#dcfce7', '#166534', kid(42, 132, 0.85, { shirt: '#f97316', r: [22, -56] }) + '<path d="M61,79 l7,-7 l7,7 l-7,8 Z" fill="#fff" stroke="#64748b" stroke-width="2"/>' + bin(73, 132), 'Sạch đẹp', 'Clean') +
      panel(200, '#dbeafe', '#1e40af', kid(162, 132, 0.8, { shirt: '#3b82f6', r: [24, -44] }) + kid(238, 132, 0.8, { shirt: '#f472b6', l: [-24, -44], girl: true }) + books(183, 102, 34, 3), 'Sẻ chia', 'Share') +
      panel(330, '#fef9c3', '#854d0e', kid(312, 132, 1.12, { shirt: '#0d9488', r: [28, -34], pants: '#334155' }) + kid(362, 132, 0.8, { shirt: '#facc15', l: [-23, -48], girl: true }), 'An toàn', 'Safe'),
      220
    );
  }

  /* Câu p5: hành lang có tay vịn, cụ chống gậy đi về phía hai bạn nhỏ. */
  function figConnectSchool() {
    return card(
      '<path d="M0,16 Q0,0 16,0 H384 Q400,0 400,16 V150 H0 Z" fill="#fef9ee"/><path d="M0,150 H400 V204 Q400,220 384,220 H16 Q0,220 0,204 Z" fill="#e7d3b1"/><path d="M0,150 H400" stroke="#a16207" stroke-width="3"/>' +
      '<path d="M28,150 V42 H84 V150 M316,150 V42 H372 V150" fill="#a5b4fc" stroke="#3730a3" stroke-width="2.5"/><circle cx="74" cy="100" r="3.5" fill="#3730a3"/><circle cx="326" cy="100" r="3.5" fill="#3730a3"/>' +
      '<path d="M96,112 H304" stroke="#64748b" stroke-width="6" stroke-linecap="round"/><path d="M120,112 v12 M200,112 v12 M280,112 v12" stroke="#64748b" stroke-width="4"/>' +
      kid(66, 206, 1.02, { shirt: '#3b82f6' }) + kid(122, 212, 1.02, { shirt: '#22c55e', girl: true }) +
      '<path d="M262,136 V206" stroke="#78350f" stroke-width="5" stroke-linecap="round"/><path d="M262,136 q0,-9 11,-8" fill="none" stroke="#78350f" stroke-width="5" stroke-linecap="round"/>' +
      kid(302, 208, 1.35, { shirt: '#a78bfa', pants: '#475569', hair: '#cbd5e1', l: [-29, -54] }) +
      '<path d="M236,186 h-36 m10,-8 l-10,8 l10,8" fill="none" stroke="#64748b" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>' + ask(200, 46),
      220
    );
  }

  /* Câu a2: các bạn mang giấy báo cũ tới chỗ gom; không vẽ giấy đi về đâu. */
  function figConnectWisely() {
    function pile(x, y, n) {
      var s = '';
      for (var i = 0; i < n; i++) s += '<rect x="' + (x + (i % 2) * 3) + '" y="' + (y - 8 * (i + 1)) + '" width="62" height="8" rx="1.5" fill="' + (i % 2 ? '#f1f5f9' : '#ffffff') + '" stroke="#64748b" stroke-width="1.8"/>';
      return s + '<path d="M' + (x + 33) + ',' + (y - 8 * n) + ' V' + y + '" stroke="#dc2626" stroke-width="3"/>';
    }
    return card(
      '<rect x="0" y="166" width="400" height="38" fill="#e2e8f0"/>' + kid(74, 190, 1.05, { shirt: '#f97316', r: [30, -44] }) + pile(98, 150, 3) +
      '<rect x="180" y="184" width="152" height="10" rx="3" fill="#d6b48a" stroke="#92400e" stroke-width="2"/>' + pile(188, 184, 7) + pile(260, 184, 5) +
      kid(366, 192, 1.05, { shirt: '#3b82f6', l: [-28, -44], girl: true }) + ask(200, 40),
      204
    );
  }

KL.registerLesson({
  "id": "s3-community-action",
  "version": 2,
  "minutes": 20,
  "summary": {
    "vi": "Một việc nhỏ của con ở trường có thể giúp khu phố sạch hơn và vui hơn thế nào?",
    "en": "How can one small action at school make your whole neighbourhood cleaner and kinder?"
  },
  "terms": [
    {
      "vi": "Cộng đồng",
      "en": "Community",
      "note": {
        "vi": "Những người cùng sống, học tập và gắn bó quanh nơi con ở.",
        "en": "People who live, learn, and care for the area around you."
      }
    },
    {
      "vi": "Hoạt động thiện nguyện",
      "en": "Charity activity",
      "note": {
        "vi": "Việc tự nguyện góp sách, quần áo hoặc công sức giúp người khó khăn.",
        "en": "Voluntarily sharing books, clothes, or help with people in need."
      }
    },
    {
      "vi": "Bảo vệ môi trường",
      "en": "Environmental care",
      "note": {
        "vi": "Giữ nơi chung sạch sẽ, bỏ rác đúng chỗ và chăm sóc cây xanh.",
        "en": "Keeping shared places clean, sorting rubbish, and caring for plants."
      }
    },
    {
      "vi": "Người lớn tin cậy",
      "en": "Trusted adult",
      "note": {
        "vi": "Cha mẹ, ông bà hoặc thầy cô luôn đi cùng để giữ an toàn cho con.",
        "en": "Parents, grandparents, or teachers who keep you safe during outings."
      }
    }
  ],
  "videos": [
    {
      "kind": "video",
      "lang": "vi",
      "source": "Vui Sống Mỗi Ngày",
      "verified": "2026-12-16",
      "title": {
        "vi": "Cùng bé học trồng cây xanh",
        "en": "Children learn to plant trees"
      },
      "url": "https://www.youtube.com/watch?v=ON7uxAmhYYg"
    },
    {
      "kind": "video",
      "lang": "vi",
      "source": "THẦY LIÊM",
      "verified": "2026-12-16",
      "title": {
        "vi": "Việc làm gắn kết trường với cộng đồng",
        "en": "Ways a school joins in with its community"
      },
      "url": "https://www.youtube.com/watch?v=BXk6dUK11qw"
    },
    {
      "kind": "video",
      "lang": "vi",
      "source": "Tech12h - Kênh học tập tốt nhất",
      "verified": "2026-12-16",
      "title": {
        "vi": "Các hoạt động kết nối với cộng đồng",
        "en": "Activities that connect with the community"
      },
      "url": "https://www.youtube.com/watch?v=G5BY3VmuHDA"
    },
    {
      "kind": "search",
      "lang": "en",
      "source": "YouTube",
      "title": {
        "vi": "Hoạt động giúp cộng đồng cho trẻ nhỏ (EN)",
        "en": "How kids can help their community"
      },
      "url": "https://www.youtube.com/results?search_query=how+kids+can+help+their+community+elementary"
    },
    {
      "kind": "search",
      "lang": "en",
      "source": "YouTube",
      "title": {
        "vi": "Cùng nhau giữ trường và phố sạch (EN)",
        "en": "Keeping our school and neighbourhood clean"
      },
      "url": "https://www.youtube.com/results?search_query=keeping+neighborhood+clean+for+kids"
    }
  ],
  "steps": {
    "hook": {
      "scenario": {
        "vi": "Cuối tuần này, trường con tổ chức ngày hội \"Sân trường xanh – Góc sách sẻ chia\". Các bạn rủ nhau góp sách cũ và trồng thêm cây.",
        "en": "This weekend, your school holds a \"Green Yard – Book Sharing\" day. Classmates invite you to donate old books and plant trees."
      },
      "figure": {
        "svg": figHook(),
        "alt": {
          "vi": "Trước trường học, một bạn trồng cây, một bạn mang sách tới thùng, có dấu hỏi.",
          "en": "In front of a school, one child plants a tree and one carries books to a box, with a question mark."
        }
      },
      "prompt": {
        "vi": "Theo con, hoạt động này giúp ích cho ai?",
        "en": "Who does this activity help?"
      },
      "options": [
        {
          "text": {
            "vi": "Giúp cô giáo chủ nhiệm có thêm sách để đọc.",
            "en": "It gives the homeroom teacher more books to read."
          }
        },
        {
          "text": {
            "vi": "Giúp cả trường học và nhiều người xung quanh.",
            "en": "It helps both the school and the people around it."
          }
        },
        {
          "text": {
            "vi": "Giúp riêng các bạn lớp 3 có một buổi đi chơi.",
            "en": "It gives Grade 3 students a fun day out to play."
          }
        }
      ],
      "answer": 1,
      "reveal": {
        "vi": "Khi nhà trường cùng học sinh chung tay trồng cây, giữ vệ sinh hay quyên góp sách, đó là hoạt động kết nối với cộng đồng.",
        "en": "When a school and students plant trees, clean up, or donate books together, they connect with the community."
      }
    },
    "explore": {
      "intro": {
        "vi": "Con hãy phân loại 8 thẻ hoạt động dưới đây vào hai nhóm: \"Nên làm\" và \"Chưa nên\".",
        "en": "Sort the 8 activity cards below into two groups: \"Helpful\" and \"Avoid\"."
      },
      "widget": "s3-community-action/good-deeds",
      "tasks": [
        {
          "id": "t-good",
          "auto": true,
          "text": {
            "vi": "Chọn đúng cả 4 việc nên làm cho cộng đồng",
            "en": "Sort all 4 helpful community actions correctly"
          }
        },
        {
          "id": "t-bad",
          "auto": true,
          "text": {
            "vi": "Chọn đúng cả 4 việc chưa nên làm",
            "en": "Sort all 4 unhelpful or unsafe actions correctly"
          }
        },
        {
          "id": "t-all",
          "auto": true,
          "text": {
            "vi": "Phân loại đúng trọn vẹn cả 8 thẻ",
            "en": "Classify all 8 cards correctly"
          }
        }
      ]
    },
    "why": {
      "blocks": [
        {
          "type": "text",
          "text": {
            "vi": "Hoạt động kết nối với cộng đồng giúp trường học gắn bó với xóm làng, khu phố.",
            "en": "Community activities link your school with the neighbourhood around it."
          }
        },
        {
          "type": "chain",
          "title": {
            "vi": "Ba điều cần nhớ khi chung tay vì cộng đồng",
            "en": "Three pillars of community action"
          },
          "items": [
            {
              "svg": figChainTree(),
              "alt": {
                "vi": "Một bạn tưới cây non, một bạn bỏ giấy vào thùng rác.",
                "en": "One child waters a young tree; another puts paper in a rubbish bin."
              },
              "text": {
                "vi": "Trồng cây, bỏ rác đúng chỗ giúp nơi ở xanh sạch.",
                "en": "Planting trees and binning rubbish keep places clean."
              }
            },
            {
              "svg": figChainShare(),
              "alt": {
                "vi": "Hai bạn nhỏ hai bên thùng sách và quần áo cũ.",
                "en": "Two children on either side of a box of old books and clothes."
              },
              "text": {
                "vi": "Góp sách cũ, thăm hỏi giúp mọi người thêm gắn kết.",
                "en": "Sharing books and visiting elders build warm bonds."
              }
            },
            {
              "svg": figChainSafe(),
              "alt": {
                "vi": "Một người lớn nắm tay hai bạn nhỏ đi trong công viên.",
                "en": "An adult holds hands with two children in a park."
              },
              "text": {
                "vi": "Luôn đi cùng thầy cô, cha mẹ để giữ an toàn.",
                "en": "Always go with teachers or parents to stay safe."
              }
            }
          ]
        },
        {
          "type": "callout",
          "kind": "warning",
          "text": {
            "vi": "Nhớ nhé: Con chỉ tham gia khi thầy cô hoặc cha mẹ đồng ý, và luôn ở nơi người lớn đi cùng nhìn thấy con.",
            "en": "Remember: Only join in when a teacher or parent agrees, and always stay where the adult with you can see you."
          }
        },
        {
          "type": "check",
          "question": {
            "id": "s3ca-c1",
            "type": "mcq",
            "kind": "explain",
            "prompt": {
              "vi": "Nhóm con đến giúp thư viện phường một buổi. Việc nào vừa sức và có ích cho người đọc?",
              "en": "Your group helps at the local library for a morning. Which task suits you and helps readers?"
            },
            "options": [
              {
                "text": {
                  "vi": "Dán lại bìa những cuốn sách bị bong",
                  "en": "Tape loose covers back onto the books"
                },
                "feedback": {
                  "vi": "Đúng. Việc nhẹ, làm xong sách lại đọc được.",
                  "en": "Yes. It is light work and the books can be read again."
                },
                "correct": true
              },
              {
                "text": {
                  "vi": "Khiêng kệ sách lớn sang phòng khác",
                  "en": "Move a tall bookshelf to the next room"
                },
                "feedback": {
                  "vi": "Kệ sách rất nặng và dễ đổ, để người lớn làm.",
                  "en": "A bookshelf is heavy and can fall; leave it to adults."
                },
                "correct": false
              },
              {
                "text": {
                  "vi": "Viết tên lớp mình lên bìa từng cuốn",
                  "en": "Write your class name on every cover"
                },
                "feedback": {
                  "vi": "Sách là của chung, viết lên bìa làm bẩn sách.",
                  "en": "The books belong to everyone; writing on them spoils them."
                },
                "correct": false
              }
            ],
            "explain": {
              "vi": "Việc tốt cho cộng đồng cần vừa sức và có ích cho người dùng.",
              "en": "Good community work suits your strength and helps others."
            }
          }
        }
      ]
    },
    "summary": {
      "figure": {
        "svg": figSummary(),
        "alt": {
          "vi": "Ba tranh: bỏ rác đúng thùng (sạch đẹp), tặng sách (sẻ chia), nắm tay người lớn (an toàn).",
          "en": "Three pictures: using a bin (clean), giving books (share), holding an adult's hand (safe)."
        }
      },
      "links": [
        {
          "lesson": "s3-school-safety",
          "note": {
            "vi": "Giữ an toàn ở trường giúp con biết xếp hàng và tránh nguy hiểm khi ra ngoài cùng lớp.",
            "en": "School safety habits help you line up and stay safe on class outings."
          }
        },
        {
          "lesson": "s3-use-wisely",
          "note": {
            "vi": "Dùng tiết kiệm giấy, nước và tái chế là cách thiết thực bảo vệ môi trường chung.",
            "en": "Saving paper and water and recycling are practical ways to protect shared spaces."
          }
        }
      ],
      "keyPoints": [
        {
          "svg": figChainTree(),
          "alt": {
            "vi": "Bạn nhỏ tưới cây non, bạn khác bỏ giấy vào thùng rác.",
            "en": "A child waters a young tree; another puts paper in a bin."
          },
          "text": {
            "vi": "Giữ sạch nơi ở, chăm cây xanh.",
            "en": "Keep your area clean and care for trees."
          }
        },
        {
          "svg": figChainShare(),
          "alt": {
            "vi": "Hai bạn nhỏ và thùng sách, quần áo cũ.",
            "en": "Two children and a box of old books and clothes."
          },
          "text": {
            "vi": "Sẻ chia sách với bạn khó khăn.",
            "en": "Share books with children in need."
          }
        },
        {
          "svg": figChainSafe(),
          "alt": {
            "vi": "Người lớn nắm tay hai bạn nhỏ.",
            "en": "An adult holds hands with two children."
          },
          "text": {
            "vi": "Luôn đi cùng người lớn tin cậy.",
            "en": "Always go with an adult you trust."
          }
        }
      ]
    },
    "practice": {
      "questions": [
        {
          "id": "s3ca-p1",
          "type": "mcq",
          "kind": "explain",
          "prompt": {
            "vi": "Vì sao khi quyên góp quần áo cho bạn vùng lũ, ta nên chọn đồ sạch và lành lặn?",
            "en": "Why should we pick clean, intact clothes when donating to flood-affected kids?"
          },
          "options": [
            {
              "text": {
                "vi": "Để các bạn mặc được ngay và thấy được tôn trọng",
                "en": "So kids can wear them now and feel respected"
              },
              "feedback": {
                "vi": "Đúng. Đồ sạch, lành cho thấy mình thật lòng quan tâm.",
                "en": "Yes. Clean, intact clothes show that you really care."
              },
              "correct": true
            },
            {
              "text": {
                "vi": "Để lớp con được khen là góp đồ đẹp nhất trường",
                "en": "So your class is praised for the nicest items"
              },
              "feedback": {
                "vi": "Góp đồ là để giúp bạn, không phải để được khen.",
                "en": "We give to help, not to win praise."
              },
              "correct": false
            },
            {
              "text": {
                "vi": "Vì chỉ đồ mới còn nguyên nhãn mới được tặng",
                "en": "Because only new clothes with tags can be given"
              },
              "feedback": {
                "vi": "Đồ cũ sạch, lành vẫn tặng được.",
                "en": "Clean, intact used clothes are welcome."
              },
              "correct": false
            }
          ],
          "explain": {
            "vi": "Đồ quyên góp cần sạch và còn dùng tốt để người nhận mặc được ngay và thấy ấm lòng.",
            "en": "Donated items should be clean and usable, so that people can wear them at once and feel cared for."
          }
        },
        {
          "id": "s3ca-p2",
          "type": "mcq",
          "kind": "find-error",
          "prompt": {
            "vi": "Lớp trồng cây ở công viên. Nam nói: \"Trồng xong là hết việc rồi!\" Nam quên điều gì?",
            "en": "The class plants trees in a park. Nam says, \"Planted, so the job is done!\" What did Nam forget?"
          },
          "options": [
            {
              "text": {
                "vi": "Phải trồng thêm nhiều cây mới đủ",
                "en": "Many more trees must be planted first"
              },
              "feedback": {
                "vi": "Ít cây mà được chăm vẫn hơn nhiều cây bị bỏ khô.",
                "en": "A few cared-for trees beat many that dry out."
              },
              "correct": false
            },
            {
              "text": {
                "vi": "Cây non còn cần tưới và trông nom",
                "en": "Young trees still need water and care"
              },
              "feedback": {
                "vi": "Đúng. Giúp cộng đồng là giúp tới nơi tới chốn.",
                "en": "Yes. Helping means seeing it through."
              },
              "correct": true
            },
            {
              "text": {
                "vi": "Chụp ảnh từng cây để khoe cả trường",
                "en": "Every tree needs a photo for the school"
              },
              "feedback": {
                "vi": "Ảnh đẹp nhưng không giúp cây sống.",
                "en": "A photo is nice, but it does not keep a tree alive."
              },
              "correct": false
            }
          ],
          "explain": {
            "vi": "Cây mới trồng cần được tưới và chăm nhiều ngày mới sống khoẻ.",
            "en": "New trees need water and care for many days to grow well."
          }
        },
        {
          "id": "s3ca-p3",
          "type": "mcq",
          "kind": "what-if",
          "prompt": {
            "vi": "Đang nhặt lá với lớp ở công viên, con ngẩng lên thì không thấy cô và các bạn đâu. Con nên làm gì?",
            "en": "You are picking up leaves with your class in a park. You look up and cannot see your teacher or friends. What should you do?"
          },
          "options": [
            {
              "text": {
                "vi": "Chạy thật nhanh khắp nơi để tìm lớp",
                "en": "Run fast all over the park to find them"
              },
              "feedback": {
                "vi": "Chạy lung tung thì cô càng khó tìm con.",
                "en": "Running around makes you harder to find."
              },
              "correct": false
            },
            {
              "text": {
                "vi": "Đứng yên tại chỗ và gọi to tên cô",
                "en": "Stay where you are and call your teacher"
              },
              "feedback": {
                "vi": "Đúng. Cô sẽ quay lại chỗ vừa thấy con.",
                "en": "Yes. Your teacher will come back to where you were."
              },
              "correct": true
            },
            {
              "text": {
                "vi": "Tự đi bộ về nhà rồi gọi cho cô sau",
                "en": "Walk home alone and call the teacher later"
              },
              "feedback": {
                "vi": "Đi một mình nguy hiểm và cả lớp sẽ lo tìm con.",
                "en": "Walking alone is unsafe and the class will be searching."
              },
              "correct": false
            }
          ],
          "explain": {
            "vi": "Bị lạc thì đứng yên, gọi to. Cần giúp thì nhờ bác bảo vệ hoặc cô chú mặc đồng phục của công viên.",
            "en": "If lost, stay put and call out. If you need help, ask a guard or park staff in uniform."
          }
        },
        {
          "id": "s3ca-p4",
          "type": "mcq",
          "kind": "real-world",
          "prompt": {
            "vi": "Sáng Chủ nhật, tổ dân phố cùng nhau dọn con ngõ nhỏ. Đi cùng bố mẹ, con lớp 3 nên chọn việc nào?",
            "en": "On Sunday morning, neighbours clean a small lane. With your parents nearby, which task suits Grade 3?"
          },
          "options": [
            {
              "text": {
                "vi": "Quét lá khô rồi gom vào bao rác",
                "en": "Sweep up dry leaves and put them in a bag"
              },
              "feedback": {
                "vi": "Đúng. Lá khô nhẹ, con quét được và ngõ sạch hơn.",
                "en": "Yes. Dry leaves are light, and the lane gets cleaner."
              },
              "correct": true
            },
            {
              "text": {
                "vi": "Đẩy xe rác đầy ra tận đầu ngõ",
                "en": "Push the full rubbish cart down the lane"
              },
              "feedback": {
                "vi": "Xe rác đầy rất nặng, dễ đổ vào người.",
                "en": "A full cart is heavy and may tip onto you."
              },
              "correct": false
            },
            {
              "text": {
                "vi": "Nhặt mảnh chai vỡ cho ngõ mau sạch",
                "en": "Pick up broken glass to clean up fast"
              },
              "feedback": {
                "vi": "Mảnh chai cứa đứt tay, con báo người lớn.",
                "en": "Glass cuts; tell an adult."
              },
              "correct": false
            }
          ],
          "explain": {
            "vi": "Con chọn việc nhẹ như quét lá, nhặt giấy vụn. Việc nặng và vật sắc để người lớn làm.",
            "en": "Pick light tasks such as sweeping leaves or picking up paper. Leave heavy work and sharp things to adults."
          }
        },
        {
          "id": "s3ca-p5",
          "type": "mcq",
          "kind": "connect",
          "prompt": {
            "vi": "Nhớ bài An toàn ở trường: ở hành lang viện dưỡng lão, một cụ chống gậy đi ngược lại. Con đi thế nào?",
            "en": "Recall School Safety: in a nursing-home corridor, an elder with a walking stick comes towards you. What do you do?"
          },
          "options": [
            {
              "text": {
                "vi": "Đi chậm lại, nép một bên nhường cụ đi",
                "en": "Slow down and move aside to let them pass"
              },
              "feedback": {
                "vi": "Đúng. Cụ đi chậm, cần lối rộng và không bị va.",
                "en": "Yes. The elder needs room and no bumps."
              },
              "correct": true
            },
            {
              "text": {
                "vi": "Chạy vượt qua thật nhanh cho khỏi vướng",
                "en": "Run past quickly so that nobody has to wait"
              },
              "feedback": {
                "vi": "Chạy dễ va làm cụ ngã.",
                "en": "Running may knock the elder over."
              },
              "correct": false
            },
            {
              "text": {
                "vi": "Đứng yên giữa lối đi, chờ cụ đi vòng qua",
                "en": "Stand in the middle and let them walk around"
              },
              "feedback": {
                "vi": "Đi vòng khó với người chống gậy.",
                "en": "Walking around is hard with a stick."
              },
              "correct": false
            }
          ],
          "explain": {
            "vi": "Ở hành lang, đi chậm và nhường lối giống như ở trường.",
            "en": "In corridors, walk slowly and give way, just as at school."
          },
          "figure": {
            "svg": figConnectSchool(),
            "alt": {
              "vi": "Trong hành lang, một cụ chống gậy đi về phía hai bạn nhỏ.",
              "en": "In a corridor, an elder with a stick walks towards two children."
            }
          }
        }
      ]
    },
    "apply": {
      "intro": {
        "vi": "Bây giờ con vận dụng bài học vào hai tình huống thực tế và lập kế hoạch nhỏ cho lớp nhé.",
        "en": "Now apply what you learned to real situations and plan a small class action."
      },
      "questions": [
        {
          "id": "s3ca-a1",
          "type": "mcq",
          "kind": "real-world",
          "prompt": {
            "vi": "Sau buổi dọn công viên, một người lạ ở cổng nói đúng tên thầy của con và bảo thầy nhờ họ chở con về. Con làm gì?",
            "en": "After a park cleanup, a stranger at the gate gives your teacher's name and says the teacher asked them to drive you home. What do you do?"
          },
          "options": [
            {
              "text": {
                "vi": "Đi theo, vì họ biết tên thầy của con",
                "en": "Go along, since they know your teacher"
              },
              "feedback": {
                "vi": "Biết tên thầy không có nghĩa là thầy nhờ.",
                "en": "Knowing a name does not prove the teacher asked."
              },
              "correct": false
            },
            {
              "text": {
                "vi": "Không đi, quay lại báo ngay cho thầy",
                "en": "Do not go; turn back and tell your teacher"
              },
              "feedback": {
                "vi": "Đúng. Con hỏi thẳng thầy là biết ngay.",
                "en": "Yes. Asking your teacher directly settles it."
              },
              "correct": true
            },
            {
              "text": {
                "vi": "Đứng lại hỏi thêm vài câu cho chắc",
                "en": "Stay there and ask some more questions"
              },
              "feedback": {
                "vi": "Đứng lại nói chuyện vẫn nguy hiểm, con về chỗ lớp ngay.",
                "en": "Staying to talk is still risky; go back to your class."
              },
              "correct": false
            }
          ],
          "explain": {
            "vi": "Không bao giờ đi theo người lạ, dù họ nói lí do gì. Con về chỗ lớp và báo thầy cô.",
            "en": "Never go with a stranger, whatever reason they give. Go back to your class and tell your teacher."
          }
        },
        {
          "id": "s3ca-a2",
          "type": "mcq",
          "kind": "connect",
          "prompt": {
            "vi": "Kết nối bài Tiết kiệm và tái sử dụng: phong trào \"Kế hoạch nhỏ\" gom giấy vụn ở trường mang lại lợi ích nào?",
            "en": "Connecting to Using Wisely: what does a school scrap-paper drive achieve?"
          },
          "options": [
            {
              "text": {
                "vi": "Lớp được khen, còn giấy thì đem bỏ đi",
                "en": "The class wins praise; the paper is dumped"
              },
              "feedback": {
                "vi": "Giấy vụn sạch được đưa đi làm giấy mới, không bị bỏ đi.",
                "en": "Clean scrap paper is made into new paper, not dumped."
              },
              "correct": false
            },
            {
              "text": {
                "vi": "Giấy được tái chế, có tiền giúp các bạn",
                "en": "Paper is recycled and raises money to help"
              },
              "feedback": {
                "vi": "Đúng. Vừa bớt rác vừa có quỹ giúp bạn khó khăn.",
                "en": "Yes. There is less waste and a fund for children in need."
              },
              "correct": true
            },
            {
              "text": {
                "vi": "Lớp có một chỗ bỏ chung mọi loại rác",
                "en": "The class gets one bin for all its rubbish"
              },
              "feedback": {
                "vi": "Chỉ gom giấy sạch, khô; rác khác bỏ đúng thùng.",
                "en": "Only clean, dry paper; other rubbish goes in its own bin."
              },
              "correct": false
            }
          ],
          "explain": {
            "vi": "Gom giấy vụn vừa đỡ tốn cây làm giấy, vừa góp quỹ giúp các bạn khó khăn.",
            "en": "Collecting scrap paper saves trees and raises money for children in need."
          },
          "figure": {
            "svg": figConnectWisely(),
            "alt": {
              "vi": "Một bạn nhỏ mang giấy báo cũ tới chỗ gom, một bạn đứng chờ, có dấu hỏi.",
              "en": "One child brings old newspapers to a collection point, another waits there, with a question mark."
            }
          }
        },
        {
          "id": "s3ca-a3",
          "type": "open",
          "kind": "real-world",
          "prompt": {
            "vi": "Cuối tuần này khu phố con tổ chức quyên góp đồ cũ và chăm sóc bồn hoa. Con chọn 1 việc vừa sức, nói việc đó giúp ai và nêu 1 cách giữ an toàn nhé.",
            "en": "This weekend your neighbourhood hosts a donation drive and flower-bed care. Pick 1 task that suits you, say who it helps, and give 1 way to stay safe."
          },
          "points": [
            {
              "vi": "Chọn 1 việc vừa sức: gấp quần áo sạch, xếp truyện cũ hoặc tưới hoa.",
              "en": "Pick 1 task that suits you: fold clean clothes, sort old books or water flowers."
            },
            {
              "vi": "Nói việc đó giúp ai: các bạn nhận đồ hoặc cô bác trong xóm.",
              "en": "Say who it helps: the children who get the items, or your neighbours."
            },
            {
              "vi": "Nêu 1 cách giữ an toàn: đi cùng bố mẹ, tránh vật sắc nhọn.",
              "en": "Give 1 way to stay safe: go with your parents, keep away from sharp things."
            }
          ],
          "model": {
            "vi": "Con gấp quần áo sạch cùng bố mẹ để gửi các bạn vùng khó khăn có đồ ấm mặc. Con luôn ở gần bố mẹ, thấy vật sắc thì gọi người lớn.",
            "en": "I will fold clean clothes with my parents so that children in need have warm things to wear. I will stay near my parents and call an adult if I see something sharp."
          },
          "explain": {
            "vi": "Một kế hoạch tốt có việc vừa sức, có người được giúp và có cách giữ an toàn.",
            "en": "A good plan has a task that suits you, someone it helps and a way to stay safe."
          }
        }
      ]
    },
    "review": {
      "cards": [
        {
          "id": "s3ca-r1",
          "front": {
            "vi": "Hoạt động kết nối cộng đồng là gì?",
            "en": "What is a community activity?"
          },
          "back": {
            "vi": "Việc chung tay giữa nhà trường và học sinh để giúp nơi ở xanh, sạch và gắn kết hơn.",
            "en": "Actions by school and students to keep the community clean, kind, and connected."
          }
        },
        {
          "id": "s3ca-r2",
          "front": {
            "vi": "Kể 2 hoạt động bảo vệ môi trường vừa sức với lớp 3.",
            "en": "Name 2 age-safe environmental actions for Grade 3."
          },
          "back": {
            "vi": "Trồng, tưới cây xanh và bỏ rác đúng thùng phân loại.",
            "en": "Planting or watering trees and putting rubbish in the right bin."
          }
        },
        {
          "id": "s3ca-r3",
          "front": {
            "vi": "Kể 2 hoạt động sẻ chia với cộng đồng.",
            "en": "Name 2 sharing activities for the community."
          },
          "back": {
            "vi": "Quyên góp sách vở sạch cho bạn vùng xa và thăm hỏi cụ già cùng thầy cô.",
            "en": "Donating clean books and visiting elders with teachers."
          }
        },
        {
          "id": "s3ca-r4",
          "front": {
            "vi": "Khi tham gia hoạt động ngoài trường, ai cần đi cùng con?",
            "en": "Who must accompany you on community outings?"
          },
          "back": {
            "vi": "Thầy cô giáo, cha mẹ hoặc người lớn tin cậy.",
            "en": "Teachers, parents, or another trusted adult."
          }
        },
        {
          "id": "s3ca-r5",
          "front": {
            "vi": "Gặp người lạ rủ đi làm từ thiện, con làm gì?",
            "en": "What if a stranger invites you to do charity work?"
          },
          "back": {
            "vi": "Từ chối ngay, đi về nơi đông người và báo cho cha mẹ hoặc thầy cô.",
            "en": "Refuse right away, move toward people, and tell parents or teachers."
          }
        },
        {
          "id": "s3ca-r6",
          "front": {
            "vi": "Đồ quyên góp cho bạn cần đáp ứng điều gì?",
            "en": "What should donated items be like?"
          },
          "back": {
            "vi": "Sạch sẽ, gọn gàng và còn dùng tốt.",
            "en": "Clean, neat, and still in good condition."
          }
        }
      ]
    }
  }
});
})();
