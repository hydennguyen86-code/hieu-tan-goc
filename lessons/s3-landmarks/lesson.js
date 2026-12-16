/* Lesson: s3-landmarks — Di tích lịch sử, văn hoá và cảnh quan thiên nhiên (TNXH 3 · Bài 11) */
(function () {
  var card = KL.svg.card;
  var t = KL.svg.t;

  function figHook() {
    return card(
      '<rect x="10" y="10" width="380" height="216" rx="14" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/>' +
      '<rect x="24" y="24" width="166" height="122" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>' +
      '<polygon points="46,70 107,38 168,70" fill="#b45309"/>' +
      '<rect x="60" y="70" width="16" height="54" fill="#92400e"/>' +
      '<rect x="138" y="70" width="16" height="54" fill="#92400e"/>' +
      '<rect x="86" y="84" width="42" height="40" rx="18" fill="#fde68a" stroke="#92400e" stroke-width="2"/>' +
      '<rect x="210" y="24" width="166" height="122" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>' +
      '<polygon points="228,112 264,54 300,112" fill="#16a34a"/>' +
      '<polygon points="282,112 324,46 362,112" fill="#15803d"/>' +
      '<rect x="210" y="110" width="166" height="36" rx="6" fill="#0ea5e9"/>' +
      t(107, 182, 'DI TÍCH CỔ', 'HERITAGE', { size: 22, weight: 800, fill: '#92400e', anchor: 'middle' }) +
      t(293, 182, 'THIÊN NHIÊN', 'NATURE', { size: 22, weight: 800, fill: '#0369a1', anchor: 'middle' }),
      236
    );
  }

  function figChainHeritage() {
    return card(
      '<rect x="14" y="12" width="372" height="156" rx="14" fill="#fffbeb" stroke="#d97706" stroke-width="2"/>' +
      '<polygon points="54,76 124,38 194,76" fill="#b45309"/>' +
      '<rect x="70" y="76" width="108" height="58" fill="#fde68a" stroke="#92400e" stroke-width="2"/>' +
      '<rect x="110" y="96" width="28" height="38" fill="#92400e"/>' +
      t(292, 92, 'DI TÍCH', 'HERITAGE', { size: 22, weight: 800, fill: '#92400e', anchor: 'middle' }),
      180
    );
  }

  function figChainNature() {
    return card(
      '<rect x="14" y="12" width="372" height="156" rx="14" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>' +
      '<polygon points="40,124 94,46 148,124" fill="#16a34a"/>' +
      '<polygon points="108,124 158,58 206,124" fill="#15803d"/>' +
      '<rect x="30" y="122" width="186" height="22" rx="6" fill="#0ea5e9"/>' +
      t(300, 92, 'CẢNH ĐẸP', 'NATURE', { size: 22, weight: 800, fill: '#0369a1', anchor: 'middle' }),
      180
    );
  }

  function figChainProtect() {
    return card(
      '<rect x="14" y="12" width="372" height="156" rx="14" fill="#f0fdf4" stroke="#16a34a" stroke-width="2"/>' +
      '<rect x="60" y="54" width="56" height="78" rx="8" fill="#22c55e" stroke="#15803d" stroke-width="2"/>' +
      '<rect x="54" y="42" width="68" height="14" rx="4" fill="#15803d"/>' +
      '<circle cx="172" cy="92" r="28" fill="#fee2e2" stroke="#dc2626" stroke-width="3"/>' +
      '<line x1="152" y1="72" x2="192" y2="112" stroke="#dc2626" stroke-width="4"/>' +
      t(298, 92, 'GIỮ GÌN', 'PROTECT', { size: 22, weight: 800, fill: '#166534', anchor: 'middle' }),
      180
    );
  }

  function figSummary() {
    return card(
      '<rect x="10" y="10" width="380" height="236" rx="14" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/>' +
      '<rect x="22" y="24" width="110" height="142" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>' +
      '<polygon points="47,74 77,44 107,74" fill="#b45309"/>' +
      '<rect x="55" y="74" width="44" height="26" fill="#92400e"/>' +
      t(77, 130, 'DI TÍCH', 'HERITAGE', { size: 22, weight: 800, fill: '#92400e', anchor: 'middle' }) +
      '<rect x="145" y="24" width="110" height="142" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>' +
      '<polygon points="166,94 200,48 234,94" fill="#16a34a"/>' +
      t(200, 130, 'CẢNH ĐẸP', 'NATURE', { size: 22, weight: 800, fill: '#0369a1', anchor: 'middle' }) +
      '<rect x="268" y="24" width="110" height="142" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>' +
      '<rect x="303" y="48" width="40" height="48" rx="6" fill="#22c55e" stroke="#15803d" stroke-width="2"/>' +
      t(323, 130, 'BẢO VỆ', 'PROTECT', { size: 22, weight: 800, fill: '#166534', anchor: 'middle' }) +
      t(200, 204, 'TỰ HÀO VÀ GIỮ GÌN', 'PRIDE AND CARE', { size: 22, weight: 800, fill: '#0f172a', anchor: 'middle' }),
      256
    );
  }

  function figConnectLandforms() {
    return card(
      '<rect x="12" y="12" width="376" height="196" rx="14" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>' +
      '<polygon points="36,124 100,42 164,124" fill="#15803d"/>' +
      '<polygon points="118,124 172,64 222,124" fill="#22c55e"/>' +
      '<rect x="236" y="52" width="128" height="72" rx="10" fill="#38bdf8" stroke="#0369a1" stroke-width="2"/>' +
      t(110, 160, 'NÚI CAO', 'MOUNTAIN', { size: 22, weight: 800, fill: '#166534', anchor: 'middle' }) +
      t(300, 160, 'VỊNH BIỂN', 'SEA BAY', { size: 22, weight: 800, fill: '#0369a1', anchor: 'middle' }),
      220
    );
  }

  function figConnectLocal() {
    return card(
      '<rect x="12" y="12" width="376" height="166" rx="14" fill="#fffbeb" stroke="#d97706" stroke-width="2"/>' +
      '<rect x="28" y="40" width="146" height="110" rx="10" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>' +
      t(101, 92, 'PHỐ CỔ', 'OLD TOWN', { size: 22, weight: 800, fill: '#92400e', anchor: 'middle' }) +
      '<rect x="226" y="40" width="146" height="110" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>' +
      t(299, 92, 'LÀNG NGHỀ', 'CRAFTS', { size: 22, weight: 800, fill: '#166534', anchor: 'middle' }) +
      '<line x1="174" y1="95" x2="226" y2="95" stroke="#0f172a" stroke-width="4"/>',
      190
    );
  }

KL.registerLesson({
  "id": "s3-landmarks",
  "version": 1,
  "minutes": 20,
  "summary": {
    "vi": "Vì sao có nơi do ông cha xây nên, có nơi do thiên nhiên tạo ra, và cả hai đều cần giữ gìn?",
    "en": "Why are some landmarks built by ancestors while others are shaped by nature, and how do we care for both?"
  },
  "terms": [
    {
      "vi": "Di tích lịch sử – văn hoá",
      "en": "Historical-cultural site",
      "note": {
        "vi": "Công trình, địa điểm gắn với lịch sử, văn hoá dân tộc do người xưa để lại.",
        "en": "Buildings or places of historical and cultural value left by past generations."
      }
    },
    {
      "vi": "Cảnh quan thiên nhiên",
      "en": "Natural landscape",
      "note": {
        "vi": "Vùng núi, biển, thác nước, hang động đẹp do tự nhiên hình thành.",
        "en": "Scenic mountains, bays, waterfalls, or caves formed by nature."
      }
    },
    {
      "vi": "Bảo tồn",
      "en": "Preservation",
      "note": {
        "vi": "Giữ nguyên vẹn vẻ đẹp và giá trị của di tích, cảnh quan cho mai sau.",
        "en": "Keeping the beauty and value of landmarks intact for the future."
      }
    },
    {
      "vi": "Ứng xử văn minh",
      "en": "Respectful behavior",
      "note": {
        "vi": "Không xả rác, không viết vẽ bậy và đi nhẹ nói khẽ khi tham quan.",
        "en": "No littering, no graffiti, and speaking softly when visiting."
      }
    }
  ],
  "videos": [
    {
      "kind": "video",
      "lang": "vi",
      "source": "HUONG DUONG KIDS",
      "verified": "2026-12-16",
      "title": {
        "vi": "Khám phá Văn Miếu - Quốc Tử Giám",
        "en": "Exploring the Temple of Literature"
      },
      "url": "https://www.youtube.com/watch?v=SCsuJt4xcbQ"
    },
    {
      "kind": "video",
      "lang": "vi",
      "source": "Vietravel Stories",
      "verified": "2026-12-16",
      "title": {
        "vi": "Tìm hiểu quần thể di tích Cố đô Huế",
        "en": "The Hue Imperial City monuments"
      },
      "url": "https://www.youtube.com/watch?v=WTNrvx8iQ_U"
    },
    {
      "kind": "video",
      "lang": "vi",
      "source": "Tech12h - Kênh học tập tốt nhất",
      "verified": "2026-12-16",
      "title": {
        "vi": "Di tích lịch sử và cảnh quan thiên nhiên",
        "en": "Historic sites and natural landscapes"
      },
      "url": "https://www.youtube.com/watch?v=LJydoyfwWiw"
    },
    {
      "kind": "search",
      "lang": "en",
      "source": "YouTube",
      "title": {
        "vi": "Di sản văn hoá và thiên nhiên cho trẻ nhỏ (EN)",
        "en": "Cultural and natural heritage for kids"
      },
      "url": "https://www.youtube.com/results?search_query=cultural+and+natural+heritage+for+kids"
    },
    {
      "kind": "search",
      "lang": "en",
      "source": "YouTube",
      "title": {
        "vi": "Giữ gìn công viên và di tích (EN)",
        "en": "Protecting landmarks and nature parks"
      },
      "url": "https://www.youtube.com/results?search_query=how+to+protect+nature+and+landmarks+for+kids"
    }
  ],
  "steps": {
    "hook": {
      "scenario": {
        "vi": "Cả nhà con chuẩn bị đi du lịch. Bố đưa hai tấm ảnh: cổng Văn Miếu cổ kính và biển xanh có nhiều đảo đá ở Vịnh Hạ Long.",
        "en": "Your family plans a trip. Dad shows two photos: the ancient Temple of Literature gate and rocky sea islands in Ha Long Bay."
      },
      "figure": {
        "svg": figHook(),
        "alt": {
          "vi": "Cổng di tích cổ bên trái và vịnh biển đảo đá thiên nhiên bên phải",
          "en": "An ancient heritage gate on the left and a natural sea bay with islands on the right"
        }
      },
      "prompt": {
        "vi": "Điểm khác nhau lớn nhất giữa hai địa điểm trong ảnh là gì?",
        "en": "What is the biggest difference between these two places?"
      },
      "options": [
        {
          "text": {
            "vi": "Một nơi do con người xây từ xưa, còn một nơi do thiên nhiên tạo nên.",
            "en": "One was built by people long ago; the other was shaped by nature."
          }
        },
        {
          "text": {
            "vi": "Chỉ có nơi cổ kính mới cần bảo vệ, còn cảnh biển tự sạch lại được.",
            "en": "Only the old building needs care, because the sea cleans itself."
          }
        },
        {
          "text": {
            "vi": "Cả hai nơi đều mới được các cô chú thợ xây dựng cách đây vài năm.",
            "en": "Both places were newly built by construction workers a few years ago."
          }
        }
      ],
      "answer": 0,
      "reveal": {
        "vi": "Quê hương ta có cả di tích lịch sử – văn hoá do ông cha xây dựng và cảnh quan thiên nhiên tươi đẹp do tự nhiên ban tặng.",
        "en": "Our country has both historical-cultural sites built by ancestors and natural landscapes shaped by nature."
      }
    },
    "explore": {
      "intro": {
        "vi": "Con hãy phân loại 8 địa điểm nổi tiếng thành \"Di tích\" hoặc \"Thiên nhiên\", rồi chọn 2 việc nên làm khi tham quan.",
        "en": "Sort 8 famous places into \"Heritage\" or \"Nature\", then pick the 2 respectful visitor actions."
      },
      "widget": "s3-landmarks/site-sort",
      "tasks": [
        {
          "id": "t-heritage",
          "auto": true,
          "text": {
            "vi": "Xếp đúng 4 di tích lịch sử – văn hoá",
            "en": "Sort all 4 historical and cultural sites correctly"
          }
        },
        {
          "id": "t-nature",
          "auto": true,
          "text": {
            "vi": "Xếp đúng 4 cảnh quan thiên nhiên",
            "en": "Sort all 4 natural landscapes correctly"
          }
        },
        {
          "id": "t-behave",
          "auto": true,
          "text": {
            "vi": "Chọn đúng 2 việc nên làm khi đi tham quan",
            "en": "Pick exactly the 2 respectful visitor actions"
          }
        }
      ]
    },
    "why": {
      "blocks": [
        {
          "type": "text",
          "text": {
            "vi": "Mỗi địa phương đều có những nơi quý giá kể chuyện lịch sử hoặc khoe vẻ đẹp tự nhiên.",
            "en": "Every region has special places that tell history or show natural beauty."
          }
        },
        {
          "type": "chain",
          "title": {
            "vi": "Phân biệt và giữ gìn di tích, cảnh đẹp",
            "en": "Distinguishing and protecting landmarks"
          },
          "items": [
            {
              "svg": figChainHeritage(),
              "alt": {
                "vi": "Cổng mái ngói di tích cổ",
                "en": "Historic tiled-roof gate"
              },
              "text": {
                "vi": "Di tích do ông cha xây, gắn với lịch sử văn hoá.",
                "en": "Heritage sites were built by ancestors and hold history."
              }
            },
            {
              "svg": figChainNature(),
              "alt": {
                "vi": "Núi xanh và mặt biển",
                "en": "Green mountains and sea"
              },
              "text": {
                "vi": "Cảnh quan thiên nhiên như núi, biển, thác do tự nhiên tạo.",
                "en": "Natural landscapes like mountains and bays are shaped by nature."
              }
            },
            {
              "svg": figChainProtect(),
              "alt": {
                "vi": "Thùng rác và biển cấm vẽ bậy",
                "en": "Trash bin and no-damage sign"
              },
              "text": {
                "vi": "Bỏ rác đúng chỗ, không vẽ bậy để giữ vẻ đẹp lâu dài.",
                "en": "Bin trash and never deface sites so beauty lasts."
              }
            }
          ]
        },
        {
          "type": "callout",
          "kind": "warning",
          "text": {
            "vi": "Nhớ nhé: Di tích cổ và thiên nhiên bị hỏng rất khó khôi phục. Mỗi vết khắc hay mảnh rác đều làm mất vẻ đẹp chung.",
            "en": "Remember: Damaged heritage and nature are hard to restore. Every scratch or piece of litter harms shared beauty."
          }
        },
        {
          "type": "check",
          "question": {
            "id": "s3lm-c1",
            "type": "mcq",
            "kind": "explain",
            "prompt": {
              "vi": "Địa điểm nào sau đây là cảnh quan thiên nhiên?",
              "en": "Which of the following is a natural landscape?"
            },
            "options": [
              {
                "text": {
                  "vi": "Cố đô Huế với hệ thống cung điện và tường thành cổ kính.",
                  "en": "Hue Imperial City with its ancient palaces and citadel walls."
                },
                "feedback": {
                  "vi": "Cố đô Huế là công trình do con người xây dựng nên là di tích lịch sử – văn hoá.",
                  "en": "Hue Imperial City was built by people, so it is a heritage site."
                },
                "correct": false
              },
              {
                "text": {
                  "vi": "Thác Bản Giốc với dòng nước trắng xoá đổ xuống giữa núi rừng.",
                  "en": "Ban Gioc Waterfall cascading through green mountain forests."
                },
                "feedback": {
                  "vi": "Thác nước và núi rừng hình thành hoàn toàn do tự nhiên.",
                  "en": "The waterfall and forest were formed completely by nature."
                },
                "correct": true
              },
              {
                "text": {
                  "vi": "Văn Miếu – Quốc Tử Giám với bia tiến sĩ và mái ngói rêu phong.",
                  "en": "The Temple of Literature with stone steles and mossy tiled roofs."
                },
                "feedback": {
                  "vi": "Văn Miếu là công trình kiến trúc lịch sử – văn hoá do ông cha xây dựng.",
                  "en": "The Temple of Literature is an ancestor-built cultural site."
                },
                "correct": false
              }
            ],
            "explain": {
              "vi": "Thác nước và núi rừng hình thành hoàn toàn do tự nhiên.",
              "en": "The waterfall and forest were formed completely by nature."
            }
          }
        }
      ]
    },
    "summary": {
      "figure": {
        "svg": figSummary(),
        "alt": {
          "vi": "Tóm tắt: Di tích, Cảnh đẹp thiên nhiên và Bảo vệ",
          "en": "Summary: Heritage, Natural landscapes, and Protection"
        }
      },
      "links": [
        {
          "lesson": "s3-landforms",
          "note": {
            "vi": "Nhiều cảnh quan thiên nhiên đẹp chính là núi, cao nguyên, đồng bằng hay vịnh biển mà con học ở bài Địa hình.",
            "en": "Many famous natural landscapes are the mountains, valleys, and bays from the Landforms lesson."
          }
        },
        {
          "lesson": "s3-local-production",
          "note": {
            "vi": "Giữ gìn di tích và cảnh đẹp giúp du lịch địa phương phát triển, tạo thêm việc làm cho làng nghề.",
            "en": "Protecting landmarks supports local tourism and crafts from Local Production."
          }
        }
      ],
      "keyPoints": [
        {
          "svg": figChainHeritage(),
          "alt": {
            "vi": "Di tích lịch sử",
            "en": "Heritage site"
          },
          "text": {
            "vi": "Di tích lưu giữ lịch sử, văn hoá.",
            "en": "Heritage sites preserve history and culture."
          }
        },
        {
          "svg": figChainNature(),
          "alt": {
            "vi": "Cảnh quan thiên nhiên",
            "en": "Natural landscape"
          },
          "text": {
            "vi": "Cảnh quan do thiên nhiên tạo nên.",
            "en": "Natural landscapes are shaped by nature."
          }
        },
        {
          "svg": figChainProtect(),
          "alt": {
            "vi": "Bảo vệ di tích",
            "en": "Protect landmarks"
          },
          "text": {
            "vi": "Không xả rác, không vẽ lên di tích.",
            "en": "Never litter or write on landmarks."
          }
        }
      ]
    },
    "practice": {
      "questions": [
        {
          "id": "s3lm-p1",
          "type": "mcq",
          "kind": "explain",
          "prompt": {
            "vi": "Vì sao khi thăm đền, chùa hoặc nhà tưởng niệm, ta cần ăn mặc gọn gàng và nói khẽ?",
            "en": "Why should visitors dress neatly and speak softly at temples or memorials?"
          },
          "options": [
            {
              "text": {
                "vi": "Để thể hiện lòng tôn kính và giữ không gian trang nghiêm.",
                "en": "To show respect and keep the space peaceful."
              },
              "feedback": {
                "vi": "Ăn mặc lịch sự và giữ trật tự thể hiện sự tôn trọng lịch sử và mọi người xung quanh.",
                "en": "Neat dress and quiet voices honor history and fellow visitors."
              },
              "correct": true
            },
            {
              "text": {
                "vi": "Vì nếu nói to thì tường gạch cổ sẽ lập tức bị nứt vỡ ra ngay.",
                "en": "Because speaking loudly will instantly crack the ancient brick walls."
              },
              "feedback": {
                "vi": "Tiếng nói không làm nứt tường ngay, nhưng làm mất vẻ trang nghiêm và phiền người khác.",
                "en": "Voices do not crack bricks, but noise breaks the respectful atmosphere."
              },
              "correct": false
            },
            {
              "text": {
                "vi": "Để nhân viên bảo vệ cho phép con tự do trèo lên bậc tượng chụp ảnh.",
                "en": "So security guards will let you climb on statues for photos."
              },
              "feedback": {
                "vi": "Không bao giờ leo trèo lên tượng hay hiện vật cổ dù ở bất cứ đâu.",
                "en": "Never climb on statues or artifacts anywhere."
              },
              "correct": false
            }
          ],
          "explain": {
            "vi": "Đền, chùa và nhà tưởng niệm là nơi trang nghiêm; đi nhẹ nói khẽ thể hiện lòng tôn trọng.",
            "en": "Temples and memorials are solemn places; quiet behavior shows respect."
          }
        },
        {
          "id": "s3lm-p2",
          "type": "mcq",
          "kind": "find-error",
          "prompt": {
            "vi": "Minh nói: \"Tớ chỉ khắc hai chữ tên mình thật nhỏ lên bức tường cổ ở phố cổ thôi, nhỏ xíu nên chẳng sao đâu.\" Minh sai ở đâu?",
            "en": "Minh says: \"I will carve just two tiny initials on the old wall; it is so small it does not matter.\" What is Minh mistake?"
          },
          "options": [
            {
              "text": {
                "vi": "Minh quên viết thêm ngày tháng tham quan bên cạnh tên của mình.",
                "en": "Minh forgot to carve the date of the visit next to his initials."
              },
              "feedback": {
                "vi": "Dù viết gì hay nhỏ cỡ nào cũng là hành vi phá hoại di tích cổ.",
                "en": "Carving anything of any size damages historic property."
              },
              "correct": false
            },
            {
              "text": {
                "vi": "Mỗi vết khắc đều làm hỏng di tích; nhiều người làm theo sẽ huỷ hoại bức tường.",
                "en": "Every scratch harms the site; if many people do it, the wall is ruined."
              },
              "feedback": {
                "vi": "Di tích cổ rất quý và khó phục hồi; ta chỉ ngắm và chụp ảnh, không chạm vẽ lên tường.",
                "en": "Old sites are fragile; admire and take photos without touching or scratching."
              },
              "correct": true
            },
            {
              "text": {
                "vi": "Minh nên dùng bút dạ màu đậm viết lên tường để dễ xoá hơn khắc.",
                "en": "Minh should use a dark marker on the wall instead of carving."
              },
              "feedback": {
                "vi": "Mực bút dạ thấm vào gạch đá cổ cũng làm hỏng bề mặt di tích.",
                "en": "Marker ink stains old stone and also damages the landmark."
              },
              "correct": false
            }
          ],
          "explain": {
            "vi": "Tuyệt đối không viết, vẽ hay khắc lên tường, bia đá, thân cây ở di tích và danh thắng.",
            "en": "Never write, draw, or carve on walls, steles, or trees at any landmark."
          }
        },
        {
          "id": "s3lm-p3",
          "type": "mcq",
          "kind": "what-if",
          "prompt": {
            "vi": "Điều gì sẽ xảy ra nếu nhiều du khách đi thuyền ở vịnh biển đều tiện tay vứt chai nhựa xuống nước?",
            "en": "What happens if many boat visitors toss plastic bottles into a scenic bay?"
          },
          "options": [
            {
              "text": {
                "vi": "Chai nhựa sẽ nhanh chóng tan hết trong nước biển sau một buổi sáng.",
                "en": "Plastic bottles dissolve completely in seawater within one morning."
              },
              "feedback": {
                "vi": "Nhựa tồn tại rất lâu trong môi trường nước, không thể tan nhanh.",
                "en": "Plastic lasts for decades in water and does not dissolve."
              },
              "correct": false
            },
            {
              "text": {
                "vi": "Mặt biển đầy rác, làm xấu cảnh quan và gây hại cho cá, sinh vật biển.",
                "en": "The bay fills with trash, spoiling the view and harming sea life."
              },
              "feedback": {
                "vi": "Rác nhựa làm ô nhiễm nước, gây nguy hiểm cho sinh vật biển và khiến du khách thất vọng.",
                "en": "Plastic pollutes water, harms marine animals, and ruins the scenery."
              },
              "correct": true
            },
            {
              "text": {
                "vi": "Các đảo đá vôi trên vịnh sẽ đổi màu sáng đẹp hơn nhờ ánh nắng phản chiếu.",
                "en": "The limestone islands will look brighter from reflected sunlight."
              },
              "feedback": {
                "vi": "Rác thải nổi trên mặt nước chỉ làm mất mĩ quan và ô nhiễm môi trường.",
                "en": "Floating trash only spoils the scenery and pollutes nature."
              },
              "correct": false
            }
          ],
          "explain": {
            "vi": "Rác nhựa gây ô nhiễm nước biển, hại sinh vật và làm mất vẻ đẹp của cảnh quan thiên nhiên.",
            "en": "Plastic trash pollutes the bay, harms wildlife, and spoils natural beauty."
          }
        },
        {
          "id": "s3lm-p4",
          "type": "mcq",
          "kind": "real-world",
          "prompt": {
            "vi": "Khi đi tham quan hang động đá vôi cùng gia đình, con nhìn thấy nhũ đá lấp lánh rất đẹp. Con nên làm gì?",
            "en": "Visiting a limestone cave with family, you see sparkling stalactites. What should you do?"
          },
          "options": [
            {
              "text": {
                "vi": "Đứng đúng lối đi, ngắm nhìn và giữ tay không chạm vào nhũ đá.",
                "en": "Stay on the path, admire them, and keep hands off the rocks."
              },
              "feedback": {
                "vi": "Không chạm hay bẻ nhũ đá giúp chúng tiếp tục phát triển tự nhiên và nguyên vẹn.",
                "en": "Hands off keeps fragile cave formations intact and growing naturally."
              },
              "correct": true
            },
            {
              "text": {
                "vi": "Bẻ một mẩu nhũ đá thật nhỏ ở góc tối mang về làm quà cho bạn thân.",
                "en": "Snap off a tiny rock piece in a dark corner as a gift for a friend."
              },
              "feedback": {
                "vi": "Nhũ đá mất hàng nghìn năm mới hình thành; bẻ dù nhỏ cũng phá hỏng thiên nhiên.",
                "en": "Stalactites take thousands of years to form; breaking even a bit ruins them."
              },
              "correct": false
            },
            {
              "text": {
                "vi": "Vượt qua hàng rào bảo vệ để lại thật gần nhũ đá chụp ảnh cho rõ nét.",
                "en": "Climb past the safety rail to get close to the rock for a clear photo."
              },
              "feedback": {
                "vi": "Vượt rào vừa nguy hiểm vì nền hang trơn trượt vừa dễ làm hỏng nhũ đá.",
                "en": "Crossing rails is unsafe on slippery cave floors and harms formations."
              },
              "correct": false
            }
          ],
          "explain": {
            "vi": "Đi đúng lối quy định và không chạm vào nhũ đá giúp giữ an toàn cho con và bảo vệ hang động.",
            "en": "Staying on paths and not touching formations protects both you and the cave."
          }
        },
        {
          "id": "s3lm-p5",
          "type": "mcq",
          "kind": "connect",
          "prompt": {
            "vi": "Kết nối bài Các dạng địa hình: đỉnh Phan-xi-păng và Vịnh Hạ Long gắn với hai dạng địa hình nào?",
            "en": "Connecting to Landforms: which two landforms match Mount Fansipan and Ha Long Bay?"
          },
          "options": [
            {
              "text": {
                "vi": "Đều là vùng đồng bằng phẳng rộng lớn nằm sâu trong đất liền.",
                "en": "Both are flat inland plains stretching across farmlands."
              },
              "feedback": {
                "vi": "Phan-xi-păng là núi cao, còn Vịnh Hạ Long là vùng biển có nhiều đảo đá.",
                "en": "Fansipan is a tall mountain, and Ha Long Bay is a coastal sea bay."
              },
              "correct": false
            },
            {
              "text": {
                "vi": "Núi cao và vùng biển – đảo đá ven bờ.",
                "en": "High mountains and coastal sea with rocky islands."
              },
              "feedback": {
                "vi": "Sự đa dạng địa hình tạo nên nhiều cảnh quan thiên nhiên nổi tiếng ở nước ta.",
                "en": "Diverse landforms create Vietnam many famous natural landscapes."
              },
              "correct": true
            },
            {
              "text": {
                "vi": "Đều là hồ nước ngọt nhân tạo do con người đào để tưới ruộng.",
                "en": "Both are man-made freshwater lakes dug for watering rice fields."
              },
              "feedback": {
                "vi": "Cả hai đều hình thành tự nhiên, không phải hồ nhân tạo.",
                "en": "Both are natural formations, not man-made lakes."
              },
              "correct": false
            }
          ],
          "explain": {
            "vi": "Cảnh quan thiên nhiên gắn chặt với các dạng địa hình như núi cao, hang động, thác nước và vịnh biển.",
            "en": "Natural landscapes are formed directly from landforms like mountains, caves, and bays."
          },
          "figure": {
            "svg": figConnectLandforms(),
            "alt": {
              "vi": "Núi cao và vịnh biển minh hoạ các dạng địa hình tạo nên cảnh quan thiên nhiên",
              "en": "Tall mountains and a sea bay showing landforms that create natural landscapes"
            }
          }
        }
      ]
    },
    "apply": {
      "intro": {
        "vi": "Con hãy giải quyết hai tình huống thực tế và viết vài dòng giới thiệu một địa điểm quê hương nhé.",
        "en": "Solve two real-world scenarios and write a short intro to a landmark you know."
      },
      "questions": [
        {
          "id": "s3lm-a1",
          "type": "mcq",
          "kind": "real-world",
          "prompt": {
            "vi": "Thấy một em nhỏ đang định ném vỏ kẹo xuống hồ nước trong khu di tích, con xử lí thế nào cho lịch sự?",
            "en": "You see a younger child about to drop a candy wrapper into a historic pond. What is the polite response?"
          },
          "options": [
            {
              "text": {
                "vi": "Mắng thật to giữa đám đông để em nhỏ sợ và không dám làm lại nữa.",
                "en": "Scold the child loudly in front of everyone so they feel scared."
              },
              "feedback": {
                "vi": "Quát mắng làm ồn khu di tích và khiến em nhỏ sợ; nhắc nhẹ nhàng sẽ hiệu quả hơn.",
                "en": "Shouting disturbs the site; a gentle reminder works much better."
              },
              "correct": false
            },
            {
              "text": {
                "vi": "Nhẹ nhàng nhắc em bỏ vào thùng rác gần đó và chỉ chỗ thùng rác.",
                "en": "Gently remind the child to use the bin and point to it."
              },
              "feedback": {
                "vi": "Nhắc nhở lịch sự vừa giữ sạch di tích vừa giúp em nhỏ học thói quen tốt.",
                "en": "A kind reminder keeps the site clean and teaches a good habit."
              },
              "correct": true
            },
            {
              "text": {
                "vi": "Lờ đi không nói gì vì đó là việc riêng của gia đình em nhỏ đó.",
                "en": "Ignore it completely because it is none of your business."
              },
              "feedback": {
                "vi": "Di tích là tài sản chung; một lời nhắc nhẹ nhàng rất có ích cho cả cộng đồng.",
                "en": "Landmarks belong to everyone; a polite reminder helps the whole community."
              },
              "correct": false
            }
          ],
          "explain": {
            "vi": "Nhắc nhở nhẹ nhàng và chỉ nơi đặt thùng rác là cách ứng xử văn minh để cùng bảo vệ di tích.",
            "en": "A gentle reminder and pointing out the bin is a respectful way to protect landmarks."
          }
        },
        {
          "id": "s3lm-a2",
          "type": "mcq",
          "kind": "connect",
          "prompt": {
            "vi": "Kết nối bài Hoạt động sản xuất ở địa phương: khi phố cổ luôn sạch đẹp, điều đó giúp ích gì cho các cô chú làm nghề thủ công quanh đó?",
            "en": "Connecting to Local Production: how does keeping an ancient town clean help nearby craftspeople?"
          },
          "options": [
            {
              "text": {
                "vi": "Thu hút nhiều khách ghé thăm, giúp bán thêm sản phẩm thủ công địa phương.",
                "en": "Attracts more visitors who buy local handmade crafts."
              },
              "feedback": {
                "vi": "Di tích sạch đẹp kéo khách du lịch quay lại, giúp đời sống người dân địa phương tốt hơn.",
                "en": "Clean heritage sites draw visitors and support local craft livelihoods."
              },
              "correct": true
            },
            {
              "text": {
                "vi": "Giúp các cô chú thợ thủ công không cần làm ra sản phẩm mới nữa.",
                "en": "Lets local craftspeople stop making any new handmade items."
              },
              "feedback": {
                "vi": "Khách đến đông hơn thì làng nghề càng cần giữ chất lượng và sáng tạo sản phẩm đẹp.",
                "en": "More visitors encourage craftspeople to keep making quality goods."
              },
              "correct": false
            },
            {
              "text": {
                "vi": "Biến toàn bộ khu phố cổ thành nhà máy công nghiệp lớn có nhiều ống khói.",
                "en": "Turns the entire ancient town into a giant factory with smokestacks."
              },
              "feedback": {
                "vi": "Bảo tồn di tích là giữ nguyên nét cổ kính, không xây nhà máy gây ô nhiễm trong khu di tích.",
                "en": "Preservation keeps historic charm intact rather than building polluting factories."
              },
              "correct": false
            }
          ],
          "explain": {
            "vi": "Bảo vệ di tích và cảnh quan giúp du lịch bền vững, trực tiếp ủng hộ các nghề truyền thống địa phương.",
            "en": "Protecting landmarks boosts sustainable tourism and supports local crafts."
          },
          "figure": {
            "svg": figConnectLocal(),
            "alt": {
              "vi": "Phố cổ nối liền với làng nghề địa phương",
              "en": "An ancient town connected with local craft villages"
            }
          }
        },
        {
          "id": "s3lm-a3",
          "type": "open",
          "kind": "real-world",
          "prompt": {
            "vi": "Con hãy giới thiệu ngắn về 1 di tích lịch sử – văn hoá hoặc 1 cảnh quan thiên nhiên mà con biết, và nêu 1 việc con sẽ làm để giữ gìn nơi đó.",
            "en": "Briefly introduce 1 historical-cultural site or natural landscape you know, and name 1 way you will protect it."
          },
          "points": [
            {
              "vi": "Nêu tên địa điểm và xếp loại (di tích hay cảnh quan thiên nhiên).",
              "en": "Name the place and state whether it is heritage or nature."
            },
            {
              "vi": "Nêu 1 nét đặc sắc của địa điểm đó.",
              "en": "Share 1 special feature of that place."
            },
            {
              "vi": "Nêu 1 hành động cụ thể để giữ gìn khi đến thăm.",
              "en": "Give 1 concrete action to protect it when visiting."
            }
          ],
          "model": {
            "vi": "Con biết Vịnh Hạ Long, đây là cảnh quan thiên nhiên nổi tiếng với hàng nghìn đảo đá vôi giữa biển xanh. Khi đi tham quan cùng gia đình, con sẽ bỏ rác vào đúng thùng trên tàu và không vứt chai nhựa xuống biển.",
            "en": "I know Ha Long Bay, a famous natural landscape with thousands of limestone islands in blue sea. When visiting with my family, I will put trash in the boat bin and never litter into the water."
          },
          "explain": {
            "vi": "Giới thiệu đúng loại địa điểm, nêu nét đẹp riêng và hành động bảo vệ cụ thể là con đã nắm vững bài.",
            "en": "Naming the type, a special feature, and a clear care action shows full mastery."
          }
        }
      ]
    },
    "review": {
      "cards": [
        {
          "id": "s3lm-r1",
          "front": {
            "vi": "Di tích lịch sử – văn hoá do ai tạo nên?",
            "en": "Who created historical-cultural sites?"
          },
          "back": {
            "vi": "Do ông cha, con người xây dựng và gắn với sự kiện lịch sử, văn hoá.",
            "en": "Built by ancestors and tied to historical or cultural events."
          }
        },
        {
          "id": "s3lm-r2",
          "front": {
            "vi": "Cảnh quan thiên nhiên hình thành thế nào?",
            "en": "How are natural landscapes formed?"
          },
          "back": {
            "vi": "Do tự nhiên tạo nên như núi, biển, thác nước, hang động.",
            "en": "Shaped naturally, such as mountains, bays, waterfalls, and caves."
          }
        },
        {
          "id": "s3lm-r3",
          "front": {
            "vi": "Kể 2 di tích lịch sử – văn hoá nổi tiếng của Việt Nam.",
            "en": "Name 2 famous historical-cultural sites in Vietnam."
          },
          "back": {
            "vi": "Văn Miếu – Quốc Tử Giám, Cố đô Huế, Phố cổ Hội An, Bến Nhà Rồng.",
            "en": "Temple of Literature, Hue Imperial City, Hoi An, or Nha Rong Wharf."
          }
        },
        {
          "id": "s3lm-r4",
          "front": {
            "vi": "Kể 2 cảnh quan thiên nhiên nổi tiếng của Việt Nam.",
            "en": "Name 2 famous natural landscapes in Vietnam."
          },
          "back": {
            "vi": "Vịnh Hạ Long, Động Phong Nha, Đỉnh Phan-xi-păng, Thác Bản Giốc.",
            "en": "Ha Long Bay, Phong Nha Cave, Mount Fansipan, or Ban Gioc Waterfall."
          }
        },
        {
          "id": "s3lm-r5",
          "front": {
            "vi": "2 việc KHÔNG được làm khi thăm di tích là gì?",
            "en": "What are 2 things you must NOT do at a landmark?"
          },
          "back": {
            "vi": "Không xả rác bừa bãi và không viết, vẽ, khắc tên lên tường hay cây.",
            "en": "Do not litter and do not write, draw, or carve on walls or trees."
          }
        },
        {
          "id": "s3lm-r6",
          "front": {
            "vi": "Giữ gìn di tích và cảnh đẹp mang lại ích lợi gì?",
            "en": "How does protecting landmarks benefit the community?"
          },
          "back": {
            "vi": "Giữ vẻ đẹp cho mai sau và giúp du lịch, làng nghề địa phương phát triển.",
            "en": "Preserves beauty for the future and supports local tourism and crafts."
          }
        }
      ]
    }
  }
});
})();
