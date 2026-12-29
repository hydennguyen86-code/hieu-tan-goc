/* Lesson: s3-landmarks — Di tích lịch sử, văn hoá và cảnh quan thiên nhiên (TNXH 3 · Bài 11) */
(function () {
  var card = KL.svg.card;
  var INK = '#0f172a';

  /* Nhãn song ngữ: VI >= 22, EN 18, dòng EN cách dòng VI 26. */
  function bi(x, y, vi, en, opt) {
    opt = opt || {};
    var fs = Math.max(22, opt.size || 22), gap = Math.max(26, Math.ceil(fs * 1.15));
    var fill = opt.fill || INK, anc = opt.anchor || 'middle';
    return '<g class="bi-svg"><text class="vi" x="' + x + '" y="' + y + '" text-anchor="' + anc + '" font-size="' + fs + '" font-weight="800" fill="' + fill + '">' + vi + '</text>' +
      '<text class="en" x="' + x + '" y="' + (y + gap) + '" text-anchor="' + anc + '" font-size="18" font-weight="700" fill="' + fill + '">' + en + '</text></g>';
  }

  /* Cổng cổ hai tầng mái cong, rộng 120, cao 100, chân cổng ở (x, y). */
  function gate(x, y, s) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')">' +
      '<rect x="-46" y="-50" width="92" height="50" fill="#fcd9a0" stroke="#92400e" stroke-width="2"/>' +
      '<path d="M-14,0 v-20 a14,14 0 0 1 28,0 v20 Z" fill="#7c2d12"/><path d="M-37,0 v-14 a7,7 0 0 1 14,0 v14 Z M23,0 v-14 a7,7 0 0 1 14,0 v14 Z" fill="#7c2d12"/>' +
      '<path d="M-62,-54 Q-48,-52 -40,-66 H40 Q48,-52 62,-54 Q56,-46 46,-46 H-46 Q-56,-46 -62,-54 Z" fill="#b45309"/>' +
      '<rect x="-24" y="-82" width="48" height="16" fill="#fcd9a0" stroke="#92400e" stroke-width="2"/>' +
      '<path d="M-40,-86 Q-28,-84 -18,-99 H18 Q28,-84 40,-86 Q34,-78 26,-78 H-26 Q-34,-78 -40,-86 Z" fill="#b45309"/></g>';
  }
  /* Biển và ba đảo đá, rộng 150, mặt nước ở y. */
  function bay(x, y, w) {
    return '<path d="M' + (x - 62) + ',' + y + ' q-2,-34 14,-46 q14,-6 20,14 q8,14 4,32 Z" fill="#4d7c0f"/>' +
      '<path d="M' + (x - 22) + ',' + y + ' q2,-52 22,-68 q18,-2 22,26 q8,18 4,42 Z" fill="#15803d"/>' +
      '<path d="M' + (x + 32) + ',' + y + ' q-2,-26 10,-38 q14,-4 18,14 q4,12 2,24 Z" fill="#4d7c0f"/>' +
      '<rect x="' + (x - w / 2) + '" y="' + (y - 2) + '" width="' + w + '" height="26" rx="6" fill="#0ea5e9"/>' +
      '<path d="M' + (x - 50) + ',' + (y + 10) + ' q8,-6 16,0 q8,6 16,0 M' + (x + 14) + ',' + (y + 12) + ' q8,-6 16,0 q8,6 16,0" fill="none" stroke="#e0f2fe" stroke-width="2.5"/>';
  }
  /* Thùng rác có nắp, chân thùng ở (x, y). */
  function bin(x, y, s) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')"><path d="M-26,-60 H26 L21,0 H-21 Z" fill="#22c55e" stroke="#15803d" stroke-width="2"/><rect x="-31" y="-72" width="62" height="12" rx="4" fill="#15803d"/><rect x="-9" y="-79" width="18" height="8" rx="3" fill="#15803d"/>' +
      '<path d="M-11,-48 V-12 M0,-48 V-12 M11,-48 V-12" stroke="#dcfce7" stroke-width="3"/></g>';
  }
  /* Biển cấm vẽ: bút chì trong vòng tròn gạch chéo. */
  function noDraw(x, y) {
    return '<circle cx="' + x + '" cy="' + y + '" r="32" fill="#ffffff" stroke="#dc2626" stroke-width="5"/>' +
      '<g transform="translate(' + x + ' ' + y + ') rotate(45)"><rect x="-5" y="-20" width="10" height="30" fill="#f59e0b" stroke="#78350f" stroke-width="1.5"/><path d="M-5,10 L5,10 L0,20 Z" fill="#fde68a" stroke="#78350f" stroke-width="1.5"/></g>' +
      '<line x1="' + (x - 22) + '" y1="' + (y - 22) + '" x2="' + (x + 22) + '" y2="' + (y + 22) + '" stroke="#dc2626" stroke-width="5"/>';
  }

  function figHook() {
    return card(
      '<rect x="10" y="10" width="380" height="230" rx="14" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/>' +
      '<rect x="24" y="24" width="166" height="130" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>' +
      gate(107, 144, 1.1) +
      '<rect x="210" y="24" width="166" height="130" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>' +
      bay(293, 124, 162) +
      bi(107, 186, 'Cổng Văn Miếu', 'Temple gate', { fill: '#92400e' }) +
      bi(293, 186, 'Vịnh Hạ Long', 'Ha Long Bay', { fill: '#0369a1' }),
      250
    );
  }

  function figChainHeritage() {
    return card(
      '<rect x="14" y="12" width="372" height="156" rx="14" fill="#fffbeb" stroke="#d97706" stroke-width="2"/>' +
      gate(124, 150, 1.2) +
      bi(292, 86, 'DI TÍCH', 'HERITAGE', { size: 24, fill: '#92400e' }),
      180
    );
  }

  function figChainNature() {
    return card(
      '<rect x="14" y="12" width="372" height="156" rx="14" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>' +
      bay(124, 118, 180) +
      bi(300, 86, 'CẢNH ĐẸP', 'NATURE', { size: 24, fill: '#0369a1' }),
      180
    );
  }

  function figChainProtect() {
    return card(
      '<rect x="14" y="12" width="372" height="156" rx="14" fill="#f0fdf4" stroke="#16a34a" stroke-width="2"/>' +
      bin(74, 134, 1.1) + noDraw(172, 92) +
      bi(298, 86, 'GIỮ GÌN', 'PROTECT', { size: 24, fill: '#166534' }),
      180
    );
  }

  function figSummary() {
    return card(
      '<rect x="6" y="10" width="388" height="244" rx="14" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/>' +
      '<rect x="14" y="24" width="120" height="146" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>' +
      gate(74, 102, 0.7) +
      bi(74, 130, 'Di tích', 'Heritage', { fill: '#92400e' }) +
      '<rect x="140" y="24" width="120" height="146" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>' +
      '<g transform="translate(200 84) scale(0.75)">' + bay(0, 0, 150) + '</g>' +
      bi(200, 130, 'Cảnh đẹp', 'Nature', { fill: '#0369a1' }) +
      '<rect x="266" y="24" width="120" height="146" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>' +
      bin(326, 100, 0.8) +
      bi(326, 130, 'Bảo vệ', 'Protect', { fill: '#166534' }) +
      bi(200, 206, 'TỰ HÀO VÀ GIỮ GÌN', 'PRIDE AND CARE', { fill: INK }),
      264
    );
  }

  /* Cột cờ trên đỉnh núi, hai dấu hỏi chỉ vào hai phần. Không ghi chữ để khỏi lộ đáp án. */
  function figConnectLandforms() {
    return card(
      '<rect x="12" y="12" width="376" height="216" rx="14" fill="#e0f2fe"/>' +
      '<path d="M12,200 L80,140 L130,176 L186,112 H222 L282,170 L330,146 L388,196 V214 Q388,228 374,228 H26 Q12,228 12,214 Z" fill="#15803d"/>' +
      '<path d="M186,112 H222 L236,126 L218,138 L204,126 L190,140 L172,128 Z" fill="#4d7c0f"/>' +
      '<path d="M188,112 L192,62 H216 L220,112 Z" fill="#fcd9a0" stroke="#92400e" stroke-width="2"/><rect x="187" y="54" width="34" height="9" fill="#b45309"/><path d="M199,112 v-12 a5,5 0 0 1 10,0 v12 Z" fill="#7c2d12"/>' +
      '<line x1="204" y1="54" x2="204" y2="20" stroke="#475569" stroke-width="3"/><rect x="205" y="20" width="36" height="24" fill="#dc2626"/>' +
      '<polygon points="' + star(223, 32, 8) + '" fill="#fde047"/>' +
      '<text x="318" y="76" text-anchor="middle" font-size="38" font-weight="800" fill="#c2410c">?</text>' + pointer(298, 70, 228, 84) +
      '<text x="74" y="90" text-anchor="middle" font-size="38" font-weight="800" fill="#c2410c">?</text>' + pointer(92, 90, 152, 142),
      240
    );
  }
  function star(cx, cy, r) {
    var p = [];
    for (var k = 0; k < 10; k++) { var a = -Math.PI / 2 + k * Math.PI / 5, d = k % 2 ? r * 0.4 : r; p.push((cx + d * Math.cos(a)).toFixed(1) + ',' + (cy + d * Math.sin(a)).toFixed(1)); }
    return p.join(' ');
  }
  function pointer(x1, y1, x2, y2) {
    var a = Math.atan2(y2 - y1, x2 - x1), h = function (d) { return (x2 - 13 * Math.cos(a + d)).toFixed(1) + ',' + (y2 - 13 * Math.sin(a + d)).toFixed(1); };
    return '<path d="M' + x1 + ',' + y1 + ' L' + x2 + ',' + y2 + ' M' + h(0.5) + ' L' + x2 + ',' + y2 + ' L' + h(-0.5) + '" fill="none" stroke="#c2410c" stroke-width="4" stroke-linecap="round"/>';
  }

  /* Dãy nhà cổ treo đèn lồng và sạp gốm, nón, giỏ. Không vẽ khách để khỏi lộ đáp án. */
  function figConnectLocal() {
    var lantern = function (x, c) { return '<line x1="' + x + '" y1="76" x2="' + x + '" y2="84" stroke="#78350f" stroke-width="2"/><ellipse cx="' + x + '" cy="93" rx="8" ry="9" fill="' + c + '"/>'; };
    return card(
      '<rect x="12" y="12" width="376" height="206" rx="14" fill="#fffbeb" stroke="#d97706" stroke-width="2"/>' +
      '<rect x="36" y="74" width="136" height="70" fill="#fcd34d" stroke="#92400e" stroke-width="2"/><path d="M24,76 L46,38 H162 L184,76 Z" fill="#b45309"/>' +
      '<rect x="58" y="104" width="26" height="40" fill="#7c2d12"/><rect x="122" y="104" width="26" height="40" fill="#7c2d12"/>' +
      lantern(50, '#dc2626') + lantern(103, '#7c3aed') + lantern(158, '#dc2626') +
      bi(104, 176, 'PHỐ CỔ', 'OLD TOWN', { fill: '#92400e' }) +
      '<path d="M226,58 H366 L374,78 H218 Z" fill="#16a34a"/><line x1="230" y1="78" x2="230" y2="144" stroke="#78350f" stroke-width="5"/><line x1="362" y1="78" x2="362" y2="144" stroke="#78350f" stroke-width="5"/>' +
      '<rect x="222" y="120" width="148" height="24" fill="#a16207"/>' +
      '<path d="M246,120 q-10,-16 2,-24 v-6 h12 v6 q12,8 2,24 Z" fill="#c2410c"/><path d="M276,120 L298,96 L320,120 Z" fill="#fde68a" stroke="#a16207" stroke-width="2"/>' +
      '<path d="M328,102 h28 l-4,18 h-20 Z" fill="#d6a55c" stroke="#78350f" stroke-width="2"/><path d="M332,102 q10,-18 20,0" fill="none" stroke="#78350f" stroke-width="3"/>' +
      bi(296, 176, 'LÀNG NGHỀ', 'CRAFTS', { fill: '#166534' }),
      228
    );
  }

KL.registerLesson({
  "id": "s3-landmarks",
  "version": 2,
  "minutes": 20,
  "summary": {
    "vi": "Cổng Văn Miếu và Vịnh Hạ Long khác nhau ở điểm nào? Ta giữ gìn hai nơi ấy thế nào?",
    "en": "How do the Temple of Literature gate and Ha Long Bay differ, and how do we care for both?"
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
      "en": "Respectful behaviour",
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
          "vi": "Cổng Văn Miếu mái cong bên trái và Vịnh Hạ Long có các đảo đá bên phải.",
          "en": "The curved-roof Temple of Literature gate on the left and rocky Ha Long Bay islands on the right."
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
                "vi": "Các đảo đá xanh trên mặt biển",
                "en": "Green rocky islands in the sea"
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
                "en": "Rubbish bin and no-drawing sign"
              },
              "text": {
                "vi": "Bỏ rác đúng chỗ, không vẽ bậy để giữ vẻ đẹp lâu dài.",
                "en": "Bin rubbish and never deface sites so beauty lasts."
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
                  "vi": "Hoàng thành Thăng Long, có cổng thành và nền điện.",
                  "en": "Thang Long Citadel, with its gate and palace floors."
                },
                "feedback": {
                  "vi": "Cổng và nền điện do người xưa xây.",
                  "en": "People long ago built the gate and the palaces."
                },
                "correct": false
              },
              {
                "text": {
                  "vi": "Hồ Ba Bể, có núi đá và rừng cây bao quanh.",
                  "en": "Ba Be Lake, with rocky hills and forest around it."
                },
                "feedback": {
                  "vi": "Hồ, núi và rừng ở đây có sẵn, không do người xây.",
                  "en": "Nobody built this lake, its hills or its forest."
                },
                "correct": true
              },
              {
                "text": {
                  "vi": "Chùa Một Cột, đứng giữa một hồ nước vuông.",
                  "en": "One Pillar Pagoda, standing in a square pond."
                },
                "feedback": {
                  "vi": "Có hồ nước, nhưng chùa do con người xây.",
                  "en": "There is a pond, but people built the pagoda."
                },
                "correct": false
              }
            ],
            "explain": {
              "vi": "Hồ Ba Bể và núi rừng quanh hồ do thiên nhiên tạo ra, nên là cảnh quan thiên nhiên.",
              "en": "Nature made Ba Be Lake and the hills around it, so it is a natural landscape."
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
            "vi": "Bài Bề mặt Trái Đất giúp con gọi đúng tên các dạng đất và nước khi đi tham quan.",
            "en": "The Earth’s surface lesson helps you name the land and water shapes you see on a trip."
          }
        },
        {
          "lesson": "s3-local-production",
          "note": {
            "vi": "Quanh nhiều di tích có nghề thủ công mà con học ở bài Hoạt động sản xuất ở địa phương.",
            "en": "Many landmarks have crafts nearby, like those in the Local Production lesson."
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
                "vi": "Để tỏ lòng tôn kính, giữ nơi đó trang nghiêm.",
                "en": "To show respect and keep the place solemn."
              },
              "feedback": {
                "vi": "Ăn mặc lịch sự và giữ trật tự thể hiện sự tôn trọng lịch sử và mọi người xung quanh.",
                "en": "Neat dress and quiet voices honour history and fellow visitors."
              },
              "correct": true
            },
            {
              "text": {
                "vi": "Vì nói to thì chú bảo vệ sẽ phạt tiền cả nhà.",
                "en": "Because guards will fine your family for noise."
              },
              "feedback": {
                "vi": "Ta nói khẽ vì tôn trọng nơi đó, không phải vì sợ bị phạt.",
                "en": "We speak softly out of respect, not from fear of a fine."
              },
              "correct": false
            },
            {
              "text": {
                "vi": "Để chụp ảnh đẹp hơn và quay phim rõ tiếng hơn.",
                "en": "To take nicer photos and record clearer videos."
              },
              "feedback": {
                "vi": "Ảnh đẹp không phải lí do chính. Đây là nơi mọi người đến tưởng nhớ.",
                "en": "Nice photos are not the main reason. People come here to remember and honour."
              },
              "correct": false
            }
          ],
          "explain": {
            "vi": "Đền, chùa và nhà tưởng niệm là nơi trang nghiêm; đi nhẹ nói khẽ thể hiện lòng tôn trọng.",
            "en": "Temples and memorials are solemn places; quiet behaviour shows respect."
          }
        },
        {
          "id": "s3lm-p2",
          "type": "mcq",
          "kind": "find-error",
          "prompt": {
            "vi": "Minh nói: \"Tớ chỉ dán một hình dán nhỏ lên tấm bia đá cổ làm dấu đã tới thăm, không khắc vào đá nên chẳng sao.\" Minh sai ở đâu?",
            "en": "Minh says: \"I will stick just one small sticker on this ancient stone stele—no carving, so it is fine.\" What is Minh’s mistake?"
          },
          "options": [
            {
              "text": {
                "vi": "Minh nên dán ở mặt sau bia để ít ai nhìn thấy hơn.",
                "en": "Minh should stick it on the back, out of sight."
              },
              "feedback": {
                "vi": "Dán mặt sau thì keo vẫn làm hỏng đá.",
                "en": "Glue on the back still harms the stone."
              },
              "correct": false
            },
            {
              "text": {
                "vi": "Keo làm hỏng mặt đá cổ, gỡ ra cũng khó sạch.",
                "en": "Glue harms the old stone and is hard to clean off."
              },
              "feedback": {
                "vi": "Một hình dán nhỏ cũng để lại vết keo trên đá.",
                "en": "Even a small sticker leaves glue on the stone."
              },
              "correct": true
            },
            {
              "text": {
                "vi": "Minh nên chọn loại hình dán dễ bóc ra hơn.",
                "en": "Minh should choose a sticker that peels off easily."
              },
              "feedback": {
                "vi": "Loại dễ bóc vẫn có thể để lại keo.",
                "en": "Easy-peel stickers can still leave glue."
              },
              "correct": false
            }
          ],
          "explain": {
            "vi": "Tuyệt đối không dán, viết, vẽ hay khắc lên bia đá, tường cổ, thân cây ở di tích và danh thắng.",
            "en": "Never stick, write, draw, or carve on steles, walls, or trees at any landmark."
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
                "vi": "Sóng biển sẽ đẩy hết chai nhựa ra xa nên vùng vịnh vẫn luôn sạch.",
                "en": "Ocean waves will push all bottles away so the bay stays clean."
              },
              "feedback": {
                "vi": "Sóng chỉ đưa rác trôi từ chỗ này sang chỗ khác, rác nhựa vẫn tồn tại rất lâu trong biển.",
                "en": "Waves only carry rubbish elsewhere; plastic stays in the ocean for many years."
              },
              "correct": false
            },
            {
              "text": {
                "vi": "Nước vịnh bị ô nhiễm, mất vẻ đẹp và gây hại cho cá, sinh vật biển.",
                "en": "The bay becomes polluted, spoiling views and harming marine life."
              },
              "feedback": {
                "vi": "Rác nhựa làm ô nhiễm nước, gây nguy hiểm cho sinh vật biển và khiến du khách thất vọng.",
                "en": "Plastic pollutes water, harms marine animals, and ruins the scenery."
              },
              "correct": true
            },
            {
              "text": {
                "vi": "Vịnh biển rất rộng nên nhiều chai nhựa cũng không làm hại gì đàn cá.",
                "en": "The bay is so wide that even many bottles will not harm the fish."
              },
              "feedback": {
                "vi": "Khi nhiều người cùng vứt, rác tích tụ rất nhanh và gây nguy hiểm cho cá, chim biển.",
                "en": "When many visitors litter, rubbish piles up quickly and endangers fish and seabirds."
              },
              "correct": false
            }
          ],
          "explain": {
            "vi": "Rác nhựa gây ô nhiễm nước biển, hại sinh vật và làm mất vẻ đẹp của cảnh quan thiên nhiên.",
            "en": "Plastic rubbish pollutes the bay, harms wildlife, and spoils natural beauty."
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
                "vi": "Đứng đúng lối đi, ngắm nhìn và không chạm tay vào nhũ đá.",
                "en": "Stay on the walkway, admire them, and keep hands off the rock."
              },
              "feedback": {
                "vi": "Không chạm hay bẻ nhũ đá giúp chúng tiếp tục phát triển tự nhiên và nguyên vẹn.",
                "en": "Hands off keeps fragile cave formations intact and growing naturally."
              },
              "correct": true
            },
            {
              "text": {
                "vi": "Chạm thử một cái thật nhẹ để biết nhũ đá cứng hay mềm.",
                "en": "Touch one very gently to find out if it is hard or soft."
              },
              "feedback": {
                "vi": "Mồ hôi và bụi trên tay làm nhũ đá xỉn màu.",
                "en": "Sweat and dust from hands make stalactites dull."
              },
              "correct": false
            },
            {
              "text": {
                "vi": "Vượt qua rào chắn để lại thật gần nhũ đá chụp ảnh cho rõ nét.",
                "en": "Step past the safety rail to get close to the rock for a photo."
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
            "vi": "Kết nối bài Bề mặt Trái Đất: cột cờ Lũng Cú đứng trên đỉnh một ngọn núi. Phần nào là cảnh quan thiên nhiên?",
            "en": "Connecting to Earth’s surface: Lung Cu Flag Tower stands on a mountain top. Which part is a natural landscape?"
          },
          "options": [
            {
              "text": {
                "vi": "Cột cờ, vì cột cờ đứng ở trên cao.",
                "en": "The flag tower, because it stands high up."
              },
              "feedback": {
                "vi": "Đứng cao, nhưng cột cờ do con người xây.",
                "en": "It stands high, but people built it."
              },
              "correct": false
            },
            {
              "text": {
                "vi": "Ngọn núi, vì không ai xây ra ngọn núi.",
                "en": "The mountain, because nobody built it."
              },
              "feedback": {
                "vi": "Núi có sẵn trong thiên nhiên.",
                "en": "The mountain was made by nature."
              },
              "correct": true
            },
            {
              "text": {
                "vi": "Cả hai, vì cảnh ở đó đều rất đẹp.",
                "en": "Both, because the view there is beautiful."
              },
              "feedback": {
                "vi": "Đẹp chưa đủ. Phải xem ai tạo ra nó.",
                "en": "Beauty is not enough. Ask who made it."
              },
              "correct": false
            }
          ],
          "explain": {
            "vi": "Núi do thiên nhiên tạo ra, cột cờ do con người dựng nên.",
            "en": "Nature made the mountain; people built the tower."
          },
          "figure": {
            "svg": figConnectLandforms(),
            "alt": {
              "vi": "Một cột cờ đứng trên đỉnh núi, hai dấu hỏi chỉ vào cột cờ và ngọn núi.",
              "en": "A flag tower on a mountain top, with question marks at the tower and the mountain."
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
                "vi": "Mắng thật to giữa sân để em nhỏ sợ và không dám làm lại nữa.",
                "en": "Scold the child loudly in public so they feel scared to repeat it."
              },
              "feedback": {
                "vi": "Quát mắng làm ồn khu di tích và khiến em nhỏ sợ; nhắc nhẹ nhàng sẽ hiệu quả hơn.",
                "en": "Shouting disturbs the site; a gentle reminder works much better."
              },
              "correct": false
            },
            {
              "text": {
                "vi": "Nhẹ nhàng nhắc em bỏ vỏ kẹo vào thùng rác và chỉ chỗ thùng rác.",
                "en": "Gently remind the child to use the bin and point out where it is."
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
            "vi": "Kết nối bài Hoạt động sản xuất ở địa phương: phố cổ luôn sạch đẹp. Việc bán hàng của các cô chú làm nghề thủ công quanh đó sẽ thế nào?",
            "en": "Connecting to Local Production: an ancient town is always clean and beautiful. What happens to sales for the craftspeople nearby?"
          },
          "options": [
            {
              "text": {
                "vi": "Khách đến nhiều hơn và mua đồ thủ công.",
                "en": "More visitors come and buy their crafts."
              },
              "feedback": {
                "vi": "Khách thích nơi sạch đẹp, người làm nghề bán được hàng.",
                "en": "Visitors like clean places, so craftspeople sell more."
              },
              "correct": true
            },
            {
              "text": {
                "vi": "Khách ngại làm bẩn phố nên đến ít hơn.",
                "en": "Fewer visitors come, afraid to dirty it."
              },
              "feedback": {
                "vi": "Nơi sạch đẹp thường làm khách muốn đến.",
                "en": "A clean place usually draws visitors."
              },
              "correct": false
            },
            {
              "text": {
                "vi": "Không đổi, vì khách chỉ đến để chụp ảnh.",
                "en": "No change: visitors only come to take photos."
              },
              "feedback": {
                "vi": "Nhiều khách còn mua quà và đồ thủ công.",
                "en": "Many visitors also buy gifts and crafts."
              },
              "correct": false
            }
          ],
          "explain": {
            "vi": "Giữ phố cổ sạch đẹp thì khách muốn đến, nhờ đó nghề thủ công quanh đó bán được hàng.",
            "en": "A clean old town draws visitors, and that helps the crafts nearby sell."
          },
          "figure": {
            "svg": figConnectLocal(),
            "alt": {
              "vi": "Phố cổ treo đèn lồng và sạp bán bình gốm, nón lá, giỏ tre của làng nghề.",
              "en": "An old town street with lanterns and a craft stall with a clay pot, a leaf hat and a bamboo basket."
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
            "vi": "Con biết Thành Nhà Hồ ở Thanh Hoá, một di tích có tường thành xây bằng những khối đá rất lớn. Khi đi thăm cùng người lớn, con sẽ đi đúng lối và không trèo lên tường đá.",
            "en": "I know the Ho Dynasty Citadel in Thanh Hoa, a heritage site with walls built from very large stone blocks. When I visit with adults, I will stay on the path and not climb the stone walls."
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
