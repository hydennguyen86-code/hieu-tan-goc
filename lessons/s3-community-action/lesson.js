/* Lesson: s3-community-action — Hoạt động kết nối với cộng đồng (TNXH 3 · Bài 5) */
(function () {
  var card = KL.svg.card;
  var t = KL.svg.t;

  function figHook() {
    return card(
      '<rect x="10" y="10" width="380" height="216" rx="14" fill="#f0fdf4" stroke="#86efac" stroke-width="2"/>' +
      '<rect x="26" y="56" width="124" height="86" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>' +
      '<polygon points="20,58 88,24 156,58" fill="#dc2626"/>' +
      '<rect x="72" y="100" width="32" height="42" rx="4" fill="#92400e"/>' +
      '<rect x="38" y="70" width="22" height="20" rx="3" fill="#bae6fd" stroke="#0284c7" stroke-width="1.5"/>' +
      '<rect x="116" y="70" width="22" height="20" rx="3" fill="#bae6fd" stroke="#0284c7" stroke-width="1.5"/>' +
      '<circle cx="208" cy="76" r="26" fill="#22c55e" stroke="#15803d" stroke-width="2"/>' +
      '<rect x="202" y="100" width="12" height="42" fill="#92400e"/>' +
      '<rect x="262" y="64" width="110" height="78" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>' +
      '<line x1="262" y1="84" x2="372" y2="84" stroke="#2563eb" stroke-width="2"/>' +
      t(317, 110, 'SÁCH CŨ', 'BOOKS', { size: 20, weight: 800, fill: '#1e3a8a', anchor: 'middle' }) +
      t(200, 182, 'TRƯỜNG & CỘNG ĐỒNG', 'SCHOOL & COMMUNITY', { size: 22, weight: 800, fill: '#166534', anchor: 'middle' }),
      236
    );
  }

  function figChainTree() {
    return card(
      '<rect x="14" y="12" width="372" height="156" rx="14" fill="#ecfdf5" stroke="#10b981" stroke-width="2"/>' +
      '<circle cx="96" cy="76" r="32" fill="#22c55e" stroke="#15803d" stroke-width="2"/>' +
      '<rect x="90" y="106" width="12" height="36" fill="#92400e"/>' +
      '<rect x="192" y="66" width="52" height="72" rx="6" fill="#38bdf8" stroke="#0369a1" stroke-width="2"/>' +
      '<rect x="186" y="54" width="64" height="14" rx="4" fill="#0284c7"/>' +
      t(318, 92, 'XANH SẠCH', 'GREEN', { size: 22, weight: 800, fill: '#15803d', anchor: 'middle' }),
      180
    );
  }

  function figChainShare() {
    return card(
      '<rect x="14" y="12" width="372" height="156" rx="14" fill="#eff6ff" stroke="#60a5fa" stroke-width="2"/>' +
      '<rect x="46" y="62" width="106" height="76" rx="10" fill="#fde68a" stroke="#d97706" stroke-width="2"/>' +
      '<line x1="99" y1="62" x2="99" y2="138" stroke="#d97706" stroke-width="2"/>' +
      '<circle cx="208" cy="76" r="18" fill="#fb923c"/>' +
      '<rect x="186" y="98" width="44" height="40" rx="10" fill="#3b82f6"/>' +
      t(314, 92, 'SẺ CHIA', 'SHARING', { size: 22, weight: 800, fill: '#1d4ed8', anchor: 'middle' }),
      180
    );
  }

  function figChainSafe() {
    return card(
      '<rect x="14" y="12" width="372" height="156" rx="14" fill="#fefce8" stroke="#facc15" stroke-width="2"/>' +
      '<circle cx="88" cy="56" r="16" fill="#0f766e"/>' +
      '<rect x="70" y="76" width="36" height="58" rx="10" fill="#14b8a6"/>' +
      '<circle cx="146" cy="72" r="13" fill="#ea580c"/>' +
      '<rect x="132" y="88" width="28" height="46" rx="8" fill="#fb923c"/>' +
      '<line x1="106" y1="94" x2="132" y2="98" stroke="#0f172a" stroke-width="4" stroke-linecap="round"/>' +
      t(284, 92, 'CÓ NGƯỜI LỚN', 'WITH ADULTS', { size: 22, weight: 800, fill: '#854d0e', anchor: 'middle' }),
      180
    );
  }

  function figSummary() {
    return card(
      '<rect x="10" y="10" width="380" height="236" rx="14" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/>' +
      '<rect x="22" y="24" width="110" height="142" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>' +
      '<circle cx="77" cy="64" r="20" fill="#22c55e"/>' +
      '<rect x="73" y="84" width="8" height="22" fill="#92400e"/>' +
      t(77, 130, 'SẠCH', 'CLEAN', { size: 22, weight: 800, fill: '#166534', anchor: 'middle' }) +
      '<rect x="145" y="24" width="110" height="142" rx="10" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>' +
      '<rect x="174" y="50" width="52" height="44" rx="6" fill="#fde68a" stroke="#d97706" stroke-width="2"/>' +
      t(200, 130, 'SẺ CHIA', 'SHARE', { size: 22, weight: 800, fill: '#1d4ed8', anchor: 'middle' }) +
      '<rect x="268" y="24" width="110" height="142" rx="10" fill="#fef9c3" stroke="#ca8a04" stroke-width="2"/>' +
      '<circle cx="323" cy="70" r="20" fill="#facc15" stroke="#ca8a04" stroke-width="2"/>' +
      t(323, 130, 'AN TOÀN', 'SAFE', { size: 22, weight: 800, fill: '#854d0e', anchor: 'middle' }) +
      t(200, 204, 'CHUNG TAY VÌ CỘNG ĐỒNG', 'ACT TOGETHER SAFELY', { size: 22, weight: 800, fill: '#0f172a', anchor: 'middle' }),
      256
    );
  }

  function figConnectSchool() {
    return card(
      '<rect x="12" y="12" width="376" height="176" rx="14" fill="#fff7ed" stroke="#fb923c" stroke-width="2"/>' +
      '<rect x="28" y="30" width="160" height="140" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>' +
      '<circle cx="108" cy="64" r="18" fill="#16a34a"/>' +
      '<path d="M99,64 l6,7 l12,-13" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>' +
      t(108, 120, 'XẾP HÀNG', 'LINE UP', { size: 22, weight: 800, fill: '#166534', anchor: 'middle' }) +
      '<rect x="212" y="30" width="160" height="140" rx="10" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>' +
      '<circle cx="292" cy="64" r="18" fill="#dc2626"/>' +
      '<path d="M284,56 l16,16 M300,56 l-16,16" stroke="#fff" stroke-width="4" stroke-linecap="round"/>' +
      t(292, 120, 'CHẠY XÔ', 'PUSHING', { size: 22, weight: 800, fill: '#991b1b', anchor: 'middle' }),
      200
    );
  }

  function figConnectWisely() {
    return card(
      '<rect x="12" y="12" width="376" height="166" rx="14" fill="#eff6ff" stroke="#3b82f6" stroke-width="2"/>' +
      '<rect x="30" y="40" width="142" height="110" rx="10" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>' +
      t(101, 92, 'GIẤY VỤN', 'SCRAP PAPER', { size: 22, weight: 800, fill: '#1e3a8a', anchor: 'middle' }) +
      '<polygon points="184,95 214,79 214,111" fill="#16a34a" transform="rotate(180 199 95)"/>' +
      '<rect x="228" y="40" width="142" height="110" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>' +
      t(299, 92, 'TÁI CHẾ', 'RECYCLE', { size: 22, weight: 800, fill: '#166534', anchor: 'middle' }),
      190
    );
  }

KL.registerLesson({
  "id": "s3-community-action",
  "version": 1,
  "minutes": 20,
  "summary": {
    "vi": "Một việc nhỏ của con ở trường có thể giúp khu phố sạch hơn và vui hơn thế nào?",
    "en": "How can one small action at school make your whole neighborhood cleaner and kinder?"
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
        "en": "Keeping shared places clean, sorting trash, and caring for plants."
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
        "en": "Keeping our school and neighborhood clean"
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
          "vi": "Trường học cùng cây xanh và thùng sách cũ gửi tặng bạn nhỏ",
          "en": "A school with a green tree and a box of donated books"
        }
      },
      "prompt": {
        "vi": "Theo con, hoạt động này giúp ích cho ai?",
        "en": "Who does this activity help?"
      },
      "options": [
        {
          "text": {
            "vi": "Chỉ giúp mình cô giáo chủ nhiệm có thêm sách để đọc.",
            "en": "Only the homeroom teacher gets more books to read."
          }
        },
        {
          "text": {
            "vi": "Giúp cả trường học và nhiều người xung quanh.",
            "en": "It helps both the school and the wider community."
          }
        },
        {
          "text": {
            "vi": "Chỉ giúp các bạn lớp 3 có một buổi đi chơi vui vẻ ngoài sân.",
            "en": "Only Grade 3 students get a fun outdoor play session."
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
            "en": "Community activities link your school with the neighborhood around it."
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
                "vi": "Trồng cây và bỏ rác đúng thùng",
                "en": "Planting a tree and using a trash bin"
              },
              "text": {
                "vi": "Trồng cây, bỏ rác đúng chỗ giúp nơi ở xanh sạch.",
                "en": "Planting trees and binning trash keep places clean."
              }
            },
            {
              "svg": figChainShare(),
              "alt": {
                "vi": "Hộp sách tặng bạn nhỏ",
                "en": "Box of books shared with a child"
              },
              "text": {
                "vi": "Góp sách cũ, thăm hỏi giúp mọi người thêm gắn kết.",
                "en": "Sharing books and visiting elders build warm bonds."
              }
            },
            {
              "svg": figChainSafe(),
              "alt": {
                "vi": "Người lớn nắm tay trẻ em đi cùng",
                "en": "An adult holding a child hand safely"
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
            "vi": "Nhớ nhé: Con chỉ tham gia việc vừa sức, có thầy cô hoặc cha mẹ đồng ý và không bao giờ đi theo người lạ.",
            "en": "Remember: Only join age-safe tasks approved by teachers or parents, and never follow strangers."
          }
        },
        {
          "type": "check",
          "question": {
            "id": "s3ca-c1",
            "type": "mcq",
            "kind": "explain",
            "prompt": {
              "vi": "Việc nào dưới đây là hoạt động kết nối cộng đồng vừa sức với học sinh lớp 3?",
              "en": "Which activity is a safe, age-appropriate community action for a Grade 3 student?"
            },
            "options": [
              {
                "text": {
                  "vi": "Góp truyện tranh còn sạch vào thùng sách tặng bạn vùng xa.",
                  "en": "Donate clean storybooks to the box for kids in remote areas."
                },
                "feedback": {
                  "vi": "Việc này vừa sức, ý nghĩa và được nhà trường tổ chức an toàn.",
                  "en": "This is safe, meaningful, and organized through school."
                },
                "correct": true
              },
              {
                "text": {
                  "vi": "Tự ý ra đường lớn nhặt rác một mình khi xe cộ đang chạy đông.",
                  "en": "Walk onto a busy main road alone to pick up litter near traffic."
                },
                "feedback": {
                  "vi": "Ra đường lớn một mình rất nguy hiểm; con chỉ dọn rác ở nơi an toàn có người lớn trông coi.",
                  "en": "Going onto a busy road alone is unsafe; always stay with adults in safe zones."
                },
                "correct": false
              },
              {
                "text": {
                  "vi": "Leo lên cành cây cao ở công viên để tỉa lá cho công viên đẹp hơn.",
                  "en": "Climb high park tree branches to trim leaves for the park."
                },
                "feedback": {
                  "vi": "Leo cây cao dễ ngã; việc tỉa cành cao cần cô chú công nhân làm.",
                  "en": "Climbing high risks falls; park workers handle tall branches."
                },
                "correct": false
              }
            ],
            "explain": {
              "vi": "Việc này vừa sức, ý nghĩa và được nhà trường tổ chức an toàn.",
              "en": "This is safe, meaningful, and organized through school."
            }
          }
        }
      ]
    },
    "summary": {
      "figure": {
        "svg": figSummary(),
        "alt": {
          "vi": "Ba trụ cột cộng đồng: Sạch sẽ, Sẻ chia và An toàn",
          "en": "Three community pillars: Clean, Share, and Safe"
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
            "vi": "Cây xanh và thùng rác",
            "en": "Green tree and trash bin"
          },
          "text": {
            "vi": "Giữ sạch nơi ở, chăm cây xanh.",
            "en": "Keep school clean and care for trees."
          }
        },
        {
          "svg": figChainShare(),
          "alt": {
            "vi": "Sách cũ sẻ chia",
            "en": "Shared books"
          },
          "text": {
            "vi": "Sẻ chia sách với bạn khó khăn.",
            "en": "Share books and supplies with people in need."
          }
        },
        {
          "svg": figChainSafe(),
          "alt": {
            "vi": "Đi cùng người lớn tin cậy",
            "en": "Go with trusted adults"
          },
          "text": {
            "vi": "Luôn đi cùng người lớn tin cậy.",
            "en": "Always go with teachers or parents."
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
                "vi": "Để các bạn nhận được có thể mặc ngay và cảm thấy được tôn trọng.",
                "en": "So children can wear them right away and feel respected."
              },
              "feedback": {
                "vi": "Tặng đồ sạch, lành lặn thể hiện sự quan tâm thật lòng tới người nhận.",
                "en": "Giving clean, intact items shows genuine care and respect."
              },
              "correct": true
            },
            {
              "text": {
                "vi": "Để thùng hàng nặng hơn và nhìn đầy hơn khi chụp ảnh kỷ niệm của lớp.",
                "en": "So the donation box looks heavier and fuller for the class photo."
              },
              "feedback": {
                "vi": "Mục đích chính là giúp bạn có đồ dùng được, không phải để thùng trông đầy.",
                "en": "The goal is helping others wear the clothes, not making a heavy box."
              },
              "correct": false
            },
            {
              "text": {
                "vi": "Vì nhà trường chỉ nhận quần áo mới mua còn nguyên nhãn mác ở cửa hàng.",
                "en": "Because schools only accept brand-new store clothes with price tags."
              },
              "feedback": {
                "vi": "Đồ cũ nhưng sạch sẽ, không rách vẫn rất quý và hữu ích.",
                "en": "Clean, gently used clothes are still very helpful."
              },
              "correct": false
            }
          ],
          "explain": {
            "vi": "Đồ quyên góp cần sạch và còn dùng tốt để người nhận mặc được ngay và thấy ấm lòng.",
            "en": "Donated items should be clean and usable so recipients can use them right away."
          }
        },
        {
          "id": "s3ca-p2",
          "type": "mcq",
          "kind": "find-error",
          "prompt": {
            "vi": "Nam nói: \"Mình đã bỏ rác vào thùng ở lớp rồi, nên ra công viên cứ để vỏ chai trên ghế cho cô lao công dọn.\" Nam sai ở đâu?",
            "en": "Nam says: \"I binned my trash at school, so leaving a bottle on a park bench for cleaners is fine.\" What is Nam mistake?"
          },
          "options": [
            {
              "text": {
                "vi": "Nam quên rửa sạch vỏ chai nhựa trước khi để lại trên ghế đá công viên.",
                "en": "Nam forgot to rinse the plastic bottle before leaving it on the bench."
              },
              "feedback": {
                "vi": "Dù chai sạch hay bẩn cũng không được bỏ lại trên ghế đá; cần bỏ vào thùng rác.",
                "en": "Even a clean bottle belongs in a bin, not left on a bench."
              },
              "correct": false
            },
            {
              "text": {
                "vi": "Giữ vệ sinh chung cần làm ở mọi nơi, không chỉ ở lớp học.",
                "en": "Keeping spaces clean applies everywhere, not just in class."
              },
              "feedback": {
                "vi": "Bỏ rác đúng nơi quy định ở công viên giúp cảnh quan sạch và giảm vất vả cho cô chú lao công.",
                "en": "Using park bins keeps shared spaces clean and respects sanitation workers."
              },
              "correct": true
            },
            {
              "text": {
                "vi": "Nam nên mang vỏ chai đó giấu xuống dưới bụi hoa để khách đi dạo không nhìn thấy.",
                "en": "Nam should hide the bottle under a flower bush so visitors cannot see it."
              },
              "feedback": {
                "vi": "Giấu rác dưới bụi cây vẫn là xả rác bừa bãi và làm hại cây xanh.",
                "en": "Hiding trash in bushes is still littering and harms plants."
              },
              "correct": false
            }
          ],
          "explain": {
            "vi": "Công viên là nơi chung của cộng đồng; ai cũng cần bỏ rác vào đúng thùng.",
            "en": "Parks are shared spaces; everyone should put trash in a bin."
          }
        },
        {
          "id": "s3ca-p3",
          "type": "mcq",
          "kind": "what-if",
          "prompt": {
            "vi": "Điều gì có thể xảy ra nếu trong buổi trồng cây của lớp, vài bạn tự ý tách đoàn đi chơi ở góc vắng?",
            "en": "What could happen if a few students leave the class tree-planting group to play in a quiet corner?"
          },
          "options": [
            {
              "text": {
                "vi": "Các bạn sẽ tìm thêm được nhiều hạt giống đẹp hơn để mang về cho cả lớp.",
                "en": "They will find more pretty seeds to bring back for the whole class."
              },
              "feedback": {
                "vi": "Tự ý tách đoàn không giúp ích gì mà còn khiến thầy cô lo lắng và dễ gặp nguy hiểm.",
                "en": "Leaving the group creates safety risks and worries teachers."
              },
              "correct": false
            },
            {
              "text": {
                "vi": "Các bạn dễ bị lạc hoặc gặp rủi ro mà thầy cô không kịp hỗ trợ.",
                "en": "They could get lost or face danger without teachers nearby."
              },
              "feedback": {
                "vi": "Đi theo đoàn và báo thầy cô khi cần đi đâu giúp mọi người luôn an toàn.",
                "en": "Staying with the group and telling teachers keeps everyone safe."
              },
              "correct": true
            },
            {
              "text": {
                "vi": "Cây xanh mới trồng ở sân sẽ tự lớn nhanh hơn vì ít người đứng gần.",
                "en": "The newly planted trees will grow faster with fewer kids standing nearby."
              },
              "feedback": {
                "vi": "Tốc độ lớn của cây phụ thuộc vào đất, nước và ánh sáng, không phải do tách đoàn.",
                "en": "Tree growth depends on soil, water, and sunlight, not leaving the group."
              },
              "correct": false
            }
          ],
          "explain": {
            "vi": "Khi tham gia hoạt động ngoài trời, luôn ở trong tầm mắt thầy cô để tránh bị lạc hay gặp nguy hiểm.",
            "en": "During outdoor activities, always stay within sight of teachers to avoid getting lost."
          }
        },
        {
          "id": "s3ca-p4",
          "type": "mcq",
          "kind": "real-world",
          "prompt": {
            "vi": "Sáng Chủ nhật, tổ dân phố kêu gọi dọn sạch con ngõ nhỏ. Con lớp 3 nên làm việc nào cùng bố mẹ?",
            "en": "On Sunday morning, neighbors clean a small lane. What should a Grade 3 child do with parents?"
          },
          "options": [
            {
              "text": {
                "vi": "Quét lá khô gần nhà và bỏ vào bao rác dưới sự trông coi của bố mẹ.",
                "en": "Sweep dry leaves near home into trash bags under parents watch."
              },
              "feedback": {
                "vi": "Quét lá khô gần nhà cùng bố mẹ vừa an toàn vừa góp phần làm sạch ngõ.",
                "en": "Sweeping dry leaves with parents is safe and genuinely helpful."
              },
              "correct": true
            },
            {
              "text": {
                "vi": "Tự dùng dao lớn chặt các cành cây khô cao vướng dây điện ngoài ngõ.",
                "en": "Use a large knife to chop tall dry branches near electric wires."
              },
              "feedback": {
                "vi": "Dao sắc và dây điện rất nguy hiểm, tuyệt đối không để trẻ em làm.",
                "en": "Sharp knives and power lines are dangerous and never for kids."
              },
              "correct": false
            },
            {
              "text": {
                "vi": "Đứng giữa lòng đường chặn xe máy lại để nhắc mọi người đi chậm.",
                "en": "Stand in the middle of the road to stop motorbikes and tell them to slow down."
              },
              "feedback": {
                "vi": "Đứng giữa đường rất dễ xảy ra tai nạn giao thông.",
                "en": "Standing in traffic risks serious accidents."
              },
              "correct": false
            }
          ],
          "explain": {
            "vi": "Hãy chọn việc nhẹ, an toàn như quét lá, nhặt giấy vụn gần nhà và luôn có bố mẹ đi cùng.",
            "en": "Pick light, safe tasks like sweeping leaves with parents right beside you."
          }
        },
        {
          "id": "s3ca-p5",
          "type": "mcq",
          "kind": "connect",
          "prompt": {
            "vi": "Nhớ bài An toàn ở trường: khi lớp đi thăm viện dưỡng lão, quy tắc nào giúp cả đoàn an toàn?",
            "en": "Recall School Safety: when your class visits a nursing home, which rule keeps everyone safe?"
          },
          "options": [
            {
              "text": {
                "vi": "Xếp hàng ngay ngắn, đi cùng cô và không chen lấn.",
                "en": "Line up neatly, stay with the teacher, and do not push."
              },
              "feedback": {
                "vi": "Quy tắc an toàn ở trường cũng bảo vệ con khi đi hoạt động cộng đồng bên ngoài.",
                "en": "School safety rules protect you during community outings too."
              },
              "correct": true
            },
            {
              "text": {
                "vi": "Chạy thật nhanh vào trước để chọn chỗ ngồi đẹp gần cửa sổ nhất.",
                "en": "Run inside first to grab the best seat right next to the window."
              },
              "feedback": {
                "vi": "Chạy xô dễ gây vấp ngã và làm phiền các cụ lớn tuổi.",
                "en": "Running and pushing risks falls and disturbs the elders."
              },
              "correct": false
            },
            {
              "text": {
                "vi": "Tự đi sang khu vườn bên cạnh chơi rồi lát nữa tự tìm đường quay lại.",
                "en": "Wander into the side garden alone and find your way back later."
              },
              "feedback": {
                "vi": "Rời khỏi đoàn dễ bị lạc; con luôn cần đi cùng thầy cô và các bạn.",
                "en": "Leaving the group risks getting lost; always stay with your class."
              },
              "correct": false
            }
          ],
          "explain": {
            "vi": "Xếp hàng, không xô đẩy và luôn theo sát thầy cô là cách giữ an toàn cả ở trường lẫn ngoài cộng đồng.",
            "en": "Lining up, not pushing, and staying with teachers keep you safe everywhere."
          },
          "figure": {
            "svg": figConnectSchool(),
            "alt": {
              "vi": "So sánh xếp hàng đi cùng cô với việc chạy xô và rời đoàn",
              "en": "Comparing lining up with a teacher versus pushing and leaving the group"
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
            "vi": "Đang đi bộ về nhà, một người lạ rủ con lên xe máy đi \"phát quà từ thiện\" gần đó. Con làm gì?",
            "en": "Walking home, a stranger invites you onto a motorbike to \"hand out charity gifts\" nearby. What do you do?"
          },
          "options": [
            {
              "text": {
                "vi": "Lên xe đi ngay vì làm việc từ thiện luôn là việc tốt cần ủng hộ.",
                "en": "Get on the bike right away because charity work is always good."
              },
              "feedback": {
                "vi": "Không bao giờ đi theo người lạ dù họ nói lí do nghe rất tốt đẹp.",
                "en": "Never go with a stranger even if their reason sounds nice."
              },
              "correct": false
            },
            {
              "text": {
                "vi": "Từ chối ngay, lùi lại nơi đông người và báo bố mẹ hoặc thầy cô.",
                "en": "Refuse firmly, step toward people, and tell parents or teachers."
              },
              "feedback": {
                "vi": "An toàn luôn đặt lên đầu; con chỉ tham gia hoạt động khi có người lớn tin cậy đi cùng.",
                "en": "Safety comes first; only join activities with trusted adults."
              },
              "correct": true
            },
            {
              "text": {
                "vi": "Hỏi người lạ xem quà là gì rồi mới quyết định có đi cùng hay không.",
                "en": "Ask the stranger what the gifts are before deciding to go with them."
              },
              "feedback": {
                "vi": "Không đứng lại trò chuyện lâu với người lạ; hãy từ chối và đi ngay về phía người quen.",
                "en": "Do not linger talking to strangers; refuse and move to a safe adult."
              },
              "correct": false
            }
          ],
          "explain": {
            "vi": "Hoạt động cộng đồng thật sự luôn thông qua nhà trường hoặc gia đình, không bao giờ đi theo người lạ.",
            "en": "Real community activities go through school or family, never with strangers."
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
                "vi": "Giúp lớp có lí do xé thêm nhiều vở mới để nộp được nhiều giấy hơn.",
                "en": "Gives the class a reason to tear up new notebooks to collect more paper."
              },
              "feedback": {
                "vi": "Chỉ gom giấy đã dùng hết hoặc báo cũ, không bao giờ xé vở mới.",
                "en": "Only collect used paper or old newspapers, never tear new notebooks."
              },
              "correct": false
            },
            {
              "text": {
                "vi": "Giảm rác thải, tiết kiệm cây xanh và gây quỹ giúp bạn khó khăn.",
                "en": "Cuts waste, saves trees, and raises funds to help kids in need."
              },
              "feedback": {
                "vi": "Tái chế giấy vụn vừa bảo vệ môi trường vừa tạo nguồn quỹ sẻ chia cho cộng đồng.",
                "en": "Recycling scrap paper protects nature and funds community support."
              },
              "correct": true
            },
            {
              "text": {
                "vi": "Giúp các bạn không cần quét lớp nữa vì mọi loại rác đều bỏ chung một túi.",
                "en": "Lets students skip sweeping since all trash goes into one single bag."
              },
              "feedback": {
                "vi": "Giấy vụn tái chế cần để riêng, sạch khô, không trộn lẫn với rác ướt.",
                "en": "Recyclable paper must stay clean and separate from wet trash."
              },
              "correct": false
            }
          ],
          "explain": {
            "vi": "Gom giấy vụn tái chế vừa tiết kiệm tài nguyên vừa góp quỹ giúp đỡ các bạn có hoàn cảnh khó khăn.",
            "en": "Collecting scrap paper saves resources and raises funds to help others."
          },
          "figure": {
            "svg": figConnectWisely(),
            "alt": {
              "vi": "Giấy vụn được gom lại để tái chế thành giấy mới",
              "en": "Scrap paper collected and recycled into new paper"
            }
          }
        },
        {
          "id": "s3ca-a3",
          "type": "open",
          "kind": "real-world",
          "prompt": {
            "vi": "Con hãy đề xuất 1 hoạt động cộng đồng lớp con có thể làm trong tháng này và nêu 1 việc con sẽ làm để giữ an toàn.",
            "en": "Suggest 1 community activity your class can do this month and 1 step you will take to stay safe."
          },
          "points": [
            {
              "vi": "Nêu tên 1 hoạt động vừa sức (trồng cây, góp sách, dọn sân trường).",
              "en": "Name 1 age-safe activity (planting, book drive, yard cleanup)."
            },
            {
              "vi": "Nêu lợi ích của hoạt động đó đối với mọi người.",
              "en": "State how it helps the school or neighborhood."
            },
            {
              "vi": "Nêu cách giữ an toàn (đi cùng thầy cô, xếp hàng, dùng dụng cụ an toàn).",
              "en": "State a safety step (stay with teachers, line up, use safe tools)."
            }
          ],
          "model": {
            "vi": "Lớp con có thể tổ chức ngày \"Góp sách cũ tặng bạn\" để các bạn vùng xa có thêm truyện đọc. Khi tham gia, con sẽ xếp hàng ngay ngắn, chọn sách sạch và luôn làm theo hướng dẫn của cô giáo.",
            "en": "My class can run a \"Book Sharing Day\" so kids in remote areas get more stories. I will line up neatly, pick clean books, and follow my teacher instructions."
          },
          "explain": {
            "vi": "Một kế hoạch tốt luôn có việc làm rõ ràng, ích lợi thiết thực và quy tắc an toàn đi kèm.",
            "en": "A good plan has a clear task, real benefit, and a safety rule."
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
            "en": "Planting or watering trees and putting trash in the right bin."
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
