/* Lesson: m3-angles-shapes — Góc vuông, góc không vuông; tam giác, tứ giác (Toán 3 · Bài 18–19) */
(function () {
  var card = KL.svg.card;
  var t = KL.svg.t;

  function figHook() {
    var cx = 290, cy = 88, h = 36;
    var rad = (30 * Math.PI) / 180;
    var c = Math.cos(rad), s = Math.sin(rad);
    var pts = [[-h, -h], [h, -h], [h, h], [-h, h]].map(function (p) {
      return (cx + p[0] * c - p[1] * s).toFixed(1) + ',' + (cy + p[0] * s + p[1] * c).toFixed(1);
    }).join(' ');
    return card(
      '<rect x="10" y="10" width="380" height="212" rx="14" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/>' +
      '<rect x="64" y="52" width="72" height="72" fill="#dbeafe" stroke="#1d4ed8" stroke-width="3"/>' +
      '<polyline points="64,112 76,112 76,124" fill="none" stroke="#dc2626" stroke-width="2.5"/>' +
      '<polygon points="' + pts + '" fill="#fef3c7" stroke="#b45309" stroke-width="3"/>' +
      t(100, 174, 'HÌNH 1', 'SHAPE 1', { size: 22, weight: 800, fill: '#1d4ed8', anchor: 'middle' }) +
      t(290, 174, 'HÌNH 2 (XOAY)', 'SHAPE 2 (TILT)', { size: 22, weight: 800, fill: '#b45309', anchor: 'middle' }),
      232
    );
  }

  function figChainAngles() {
    return card(
      '<rect x="10" y="10" width="380" height="190" rx="14" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/>' +
      '<polyline points="52,58 52,118 112,118" fill="none" stroke="#16a34a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<polyline points="52,102 68,102 68,118" fill="none" stroke="#16a34a" stroke-width="2.5"/>' +
      '<polyline points="201,67.8 172,118 230,118" fill="none" stroke="#ea580c" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<polyline points="286,73 312,118 364,118" fill="none" stroke="#2563eb" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>' +
      t(80, 154, 'VUÔNG', 'RIGHT', { size: 22, weight: 800, fill: '#15803d', anchor: 'middle' }) +
      t(200, 154, 'NHỎ HƠN', 'SMALLER', { size: 22, weight: 800, fill: '#c2410c', anchor: 'middle' }) +
      t(324, 154, 'LỚN HƠN', 'LARGER', { size: 22, weight: 800, fill: '#1d4ed8', anchor: 'middle' }),
      210
    );
  }

  function figChainTriQuad() {
    return card(
      '<rect x="10" y="10" width="380" height="190" rx="14" fill="#eff6ff" stroke="#60a5fa" stroke-width="2"/>' +
      '<polygon points="48,116 104,38 160,116" fill="#bbf7d0" stroke="#15803d" stroke-width="3" stroke-linejoin="round"/>' +
      '<circle cx="48" cy="116" r="4.5" fill="#dc2626"/><circle cx="104" cy="38" r="4.5" fill="#dc2626"/><circle cx="160" cy="116" r="4.5" fill="#dc2626"/>' +
      '<polygon points="234,116 254,42 348,52 332,116" fill="#fde68a" stroke="#b45309" stroke-width="3" stroke-linejoin="round"/>' +
      '<circle cx="234" cy="116" r="4.5" fill="#dc2626"/><circle cx="254" cy="42" r="4.5" fill="#dc2626"/><circle cx="348" cy="52" r="4.5" fill="#dc2626"/><circle cx="332" cy="116" r="4.5" fill="#dc2626"/>' +
      t(104, 154, '3 ĐỈNH, 3 CẠNH', '3 VERTICES', { size: 22, weight: 800, fill: '#166534', anchor: 'middle' }) +
      t(292, 154, '4 ĐỈNH, 4 CẠNH', '4 VERTICES', { size: 22, weight: 800, fill: '#92400e', anchor: 'middle' }),
      210
    );
  }

  function figChainRectSq() {
    return card(
      '<rect x="10" y="10" width="380" height="190" rx="14" fill="#fefce8" stroke="#facc15" stroke-width="2"/>' +
      '<rect x="34" y="42" width="136" height="72" fill="#dbeafe" stroke="#1d4ed8" stroke-width="3"/>' +
      '<polyline points="34,102 46,102 46,114" fill="none" stroke="#dc2626" stroke-width="2.5"/>' +
      '<rect x="256" y="40" width="76" height="76" fill="#dcfce7" stroke="#15803d" stroke-width="3"/>' +
      '<polyline points="256,104 268,104 268,116" fill="none" stroke="#dc2626" stroke-width="2.5"/>' +
      t(102, 154, 'CHỮ NHẬT', 'RECTANGLE', { size: 22, weight: 800, fill: '#1d4ed8', anchor: 'middle' }) +
      t(294, 154, 'HÌNH VUÔNG', 'SQUARE', { size: 22, weight: 800, fill: '#15803d', anchor: 'middle' }),
      210
    );
  }

  function figSummary() {
    return card(
      '<rect x="10" y="10" width="380" height="236" rx="14" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/>' +
      '<polyline points="42,40 42,98 100,98" fill="none" stroke="#16a34a" stroke-width="4" stroke-linecap="round"/>' +
      '<polyline points="42,84 56,84 56,98" fill="none" stroke="#16a34a" stroke-width="2.5"/>' +
      '<polygon points="154,98 198,36 242,98" fill="#dbeafe" stroke="#1d4ed8" stroke-width="3"/>' +
      '<rect x="288" y="38" width="62" height="62" fill="#fde68a" stroke="#b45309" stroke-width="3"/>' +
      t(72, 136, 'Ê KE 90°', 'RIGHT 90°', { size: 22, weight: 800, fill: '#15803d', anchor: 'middle' }) +
      t(198, 136, '3 CẠNH', '3 SIDES', { size: 22, weight: 800, fill: '#1d4ed8', anchor: 'middle' }) +
      t(319, 136, '4 CẠNH', '4 SIDES', { size: 22, weight: 800, fill: '#b45309', anchor: 'middle' }) +
      t(200, 204, 'ĐỈNH · CẠNH · GÓC VUÔNG', 'VERTEX · SIDE · RIGHT ANGLE', { size: 20, weight: 800, fill: '#0f172a', anchor: 'middle' }),
      256
    );
  }

  function figConnectMake() {
    return card(
      '<rect x="14" y="14" width="372" height="162" rx="14" fill="#f0fdf4" stroke="#16a34a" stroke-width="2"/>' +
      '<rect x="50" y="42" width="156" height="92" fill="#dbeafe" stroke="#1d4ed8" stroke-width="3"/>' +
      '<polygon points="50,134 112,134 50,82" fill="rgba(250,204,21,0.65)" stroke="#ca8a04" stroke-width="2.5"/>' +
      '<polyline points="50,120 64,120 64,134" fill="none" stroke="#b45309" stroke-width="2.5"/>' +
      t(298, 92, 'KHỚP 2 CẠNH', 'FITS BOTH', { size: 22, weight: 800, fill: '#166534', anchor: 'middle' }),
      190
    );
  }

  function figConnectPerim() {
    var cx = 108, cy = 94, h = 36;
    var rad = (30 * Math.PI) / 180;
    var c = Math.cos(rad), s = Math.sin(rad);
    var pts = [[-h, -h], [h, -h], [h, h], [-h, h]].map(function (p) {
      return (cx + p[0] * c - p[1] * s).toFixed(1) + ',' + (cy + p[0] * s + p[1] * c).toFixed(1);
    }).join(' ');
    return card(
      '<rect x="14" y="14" width="372" height="162" rx="14" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>' +
      '<polygon points="' + pts + '" fill="#dcfce7" stroke="#15803d" stroke-width="3"/>' +
      t(278, 72, 'CẠNH = 5 cm', 'SIDE = 5 cm', { size: 22, weight: 800, fill: '#166534', anchor: 'middle' }) +
      '<text x="278" y="138" text-anchor="middle" font-size="22" font-weight="800" fill="#1d4ed8">4 × 5 = 20 cm</text>',
      190
    );
  }

KL.registerLesson({
  "id": "m3-angles-shapes",
  "version": 1,
  "minutes": 25,
  "summary": {
    "vi": "Xoay nghiêng một hình vuông đi một chút, nó có còn là hình vuông nữa không?",
    "en": "If you tilt a square sideways, is it still a square, and how can a set square prove it?"
  },
  "terms": [
    {
      "vi": "Góc (đỉnh và hai cạnh)",
      "en": "Angle (vertex and two sides)",
      "note": {
        "vi": "Góc gồm một đỉnh và hai cạnh chung đỉnh đó.",
        "en": "An angle has one vertex and two sides meeting at that vertex."
      }
    },
    {
      "vi": "Góc vuông",
      "en": "Right angle",
      "note": {
        "vi": "Góc khớp khít với góc vuông của chiếc ê ke.",
        "en": "An angle that matches the square corner of a set square."
      }
    },
    {
      "vi": "Hình tam giác",
      "en": "Triangle",
      "note": {
        "vi": "Hình phẳng có đúng 3 đỉnh, 3 cạnh và 3 góc.",
        "en": "A flat shape with 3 vertices, 3 sides, and 3 angles."
      }
    },
    {
      "vi": "Hình tứ giác",
      "en": "Quadrilateral",
      "note": {
        "vi": "Hình phẳng có đúng 4 đỉnh, 4 cạnh và 4 góc.",
        "en": "A flat shape with 4 vertices, 4 sides, and 4 angles."
      }
    }
  ],
  "videos": [
    {
      "kind": "video",
      "lang": "vi",
      "source": "Trường TH Nguyễn Đình Chiểu",
      "verified": "2026-12-16",
      "title": {
        "vi": "Dùng ê ke kiểm tra góc vuông",
        "en": "Checking right angles with a set square"
      },
      "url": "https://www.youtube.com/watch?v=F4j0xFeUyMQ"
    },
    {
      "kind": "video",
      "lang": "vi",
      "source": "Học trực tuyến OLM",
      "verified": "2026-12-16",
      "title": {
        "vi": "Nhận biết góc vuông và góc không vuông",
        "en": "Spotting right angles and other angles"
      },
      "url": "https://www.youtube.com/watch?v=ryRrJm-vqLw"
    },
    {
      "kind": "video",
      "lang": "vi",
      "source": "Mái Trường Tuổi Thơ",
      "verified": "2026-12-16",
      "title": {
        "vi": "Đỉnh, cạnh của tam giác và tứ giác",
        "en": "Corners and sides of triangles and quadrilaterals"
      },
      "url": "https://www.youtube.com/watch?v=CX8Dx9cQbco"
    },
    {
      "kind": "search",
      "lang": "en",
      "source": "YouTube",
      "title": {
        "vi": "Góc vuông và các loại góc cho lớp 3 (EN)",
        "en": "Right angles for Grade 3"
      },
      "url": "https://www.youtube.com/results?search_query=right+angles+for+3rd+grade+kids"
    },
    {
      "kind": "search",
      "lang": "en",
      "source": "YouTube",
      "title": {
        "vi": "Tam giác và tứ giác cơ bản (EN)",
        "en": "Triangles and quadrilaterals for kids"
      },
      "url": "https://www.youtube.com/results?search_query=triangles+and+quadrilaterals+grade+3"
    }
  ],
  "steps": {
    "hook": {
      "scenario": {
        "vi": "An cắt hai tấm bìa vuông giống hệt nhau. An đặt Hình 1 ngay ngắn và xoay nghiêng Hình 2 đi một góc nhỏ.",
        "en": "An cuts two identical square cards. She places Shape 1 upright and tilts Shape 2 sideways."
      },
      "figure": {
        "svg": figHook(),
        "alt": {
          "vi": "Hình 1 là hình vuông đặt thẳng, Hình 2 là hình vuông giống hệt nhưng xoay nghiêng 30 độ",
          "en": "Shape 1 is an upright square and Shape 2 is the same square tilted by 30 degrees"
        }
      },
      "prompt": {
        "vi": "Theo con, Hình 2 sau khi xoay nghiêng có còn là hình vuông không?",
        "en": "After tilting Shape 2, is it still a square?"
      },
      "options": [
        {
          "text": {
            "vi": "Không còn nữa, vì các cạnh không nằm ngang và thẳng đứng theo mép giấy.",
            "en": "No longer, because its edges are not horizontal and vertical."
          }
        },
        {
          "text": {
            "vi": "Vẫn là hình vuông, vì vẫn có 4 góc vuông và 4 cạnh bằng nhau.",
            "en": "Yes, it still has 4 right angles and 4 equal sides."
          }
        },
        {
          "text": {
            "vi": "Nó đổi thành hình tam giác vì nhìn thấy một góc nhọn chỉ lên trên.",
            "en": "It becomes a triangle because one corner points upward."
          }
        }
      ],
      "answer": 1,
      "reveal": {
        "vi": "Muốn biết một góc có vuông hay không, ta dùng ê ke đo trực tiếp chứ không đoán theo chiều nghiêng của hình.",
        "en": "To tell if an angle is right, check it directly with a set square instead of guessing from its tilt."
      }
    },
    "explore": {
      "intro": {
        "vi": "Con hãy chọn từng hình và đặt ê ke lần lượt vào các đỉnh để đếm số góc vuông nhé.",
        "en": "Switch between shapes and place the set square on each vertex to count the right angles."
      },
      "widget": "m3-angles-shapes/set-square",
      "tasks": [
        {
          "id": "t-tri",
          "auto": true,
          "text": {
            "vi": "Đặt ê ke vào góc vuông A của tam giác ABC",
            "en": "Check right angle A of triangle ABC with the set square"
          }
        },
        {
          "id": "t-sqrot",
          "auto": true,
          "text": {
            "vi": "Kiểm tra đủ 4 đỉnh của hình vuông xoay MNPQ",
            "en": "Check all 4 vertices of rotated square MNPQ"
          }
        },
        {
          "id": "t-quad",
          "auto": true,
          "text": {
            "vi": "Kiểm tra ít nhất 2 đỉnh của tứ giác PQRS để thấy không có góc vuông",
            "en": "Check at least 2 vertices of quad PQRS to see non-right angles"
          }
        }
      ]
    },
    "why": {
      "blocks": [
        {
          "type": "text",
          "text": {
            "vi": "Mỗi góc gồm 1 đỉnh và 2 cạnh. Đặt ê ke trùng đỉnh để kiểm góc vuông.",
            "en": "Every angle has 1 vertex and 2 sides. Match the set square corner to check it."
          }
        },
        {
          "type": "chain",
          "title": {
            "vi": "Góc vuông và các hình phẳng quen thuộc",
            "en": "Right angles and flat shapes"
          },
          "items": [
            {
              "svg": figChainAngles(),
              "alt": {
                "vi": "So sánh góc vuông 90 độ, góc nhỏ hơn và góc lớn hơn góc vuông",
                "en": "Comparing a 90 degree right angle with smaller and larger non-right angles"
              },
              "text": {
                "vi": "Cạnh còn lại trùng ê ke là góc vuông; lệch là không vuông.",
                "en": "Matching the set square gives a right angle; otherwise it is non-right."
              }
            },
            {
              "svg": figChainTriQuad(),
              "alt": {
                "vi": "Hình tam giác có 3 đỉnh 3 cạnh và hình tứ giác có 4 đỉnh 4 cạnh",
                "en": "Triangle with 3 vertices and quadrilateral with 4 vertices"
              },
              "text": {
                "vi": "Tam giác có 3 đỉnh, 3 cạnh; tứ giác có 4 đỉnh, 4 cạnh.",
                "en": "Triangles have 3 sides and vertices; quadrilaterals have 4."
              }
            },
            {
              "svg": figChainRectSq(),
              "alt": {
                "vi": "Hình chữ nhật và hình vuông đều có 4 góc vuông",
                "en": "Rectangle and square both have 4 right angles"
              },
              "text": {
                "vi": "Hình chữ nhật và hình vuông đều có 4 góc vuông.",
                "en": "Rectangles and squares both have 4 right angles."
              }
            }
          ]
        },
        {
          "type": "callout",
          "kind": "tip",
          "text": {
            "vi": "Phân biệt nhanh: Hình chữ nhật có 4 góc vuông, 2 cạnh dài bằng nhau, 2 cạnh ngắn bằng nhau; hình vuông có 4 cạnh bằng nhau.",
            "en": "Quick check: A rectangle has 4 right angles with opposite sides equal. A square has 4 right angles and all 4 sides equal."
          }
        },
        {
          "type": "check",
          "question": {
            "id": "m3as-c1",
            "type": "mcq",
            "kind": "explain",
            "prompt": {
              "vi": "Một hình có 4 đỉnh, 4 cạnh và 4 góc vuông. Cả 4 cạnh đều dài 6 cm. Đó là hình gì?",
              "en": "A shape has 4 vertices, 4 sides, and 4 right angles. All 4 sides measure 6 cm. What shape is it?"
            },
            "options": [
              {
                "text": {
                  "vi": "Hình tam giác vuông.",
                  "en": "A right triangle."
                },
                "feedback": {
                  "vi": "Hình tam giác chỉ có 3 đỉnh và 3 cạnh, không có 4 cạnh.",
                  "en": "A triangle only has 3 vertices and 3 sides, not 4."
                },
                "correct": false
              },
              {
                "text": {
                  "vi": "Hình vuông.",
                  "en": "A square."
                },
                "feedback": {
                  "vi": "Hình có 4 góc vuông và 4 cạnh bằng nhau (đều 6 cm) chính là hình vuông.",
                  "en": "Four right angles and four equal 6 cm sides define a square."
                },
                "correct": true
              },
              {
                "text": {
                  "vi": "Hình tứ giác không có góc vuông nào.",
                  "en": "A quadrilateral with no right angles."
                },
                "feedback": {
                  "vi": "Đề bài đã cho rõ hình có đủ 4 góc vuông.",
                  "en": "The problem already states the shape has 4 right angles."
                },
                "correct": false
              }
            ],
            "explain": {
              "vi": "Hình có 4 góc vuông và 4 cạnh bằng nhau (đều 6 cm) chính là hình vuông.",
              "en": "Four right angles and four equal 6 cm sides define a square."
            }
          }
        }
      ]
    },
    "summary": {
      "figure": {
        "svg": figSummary(),
        "alt": {
          "vi": "Tóm tắt góc vuông 90 độ, hình tam giác 3 cạnh và hình tứ giác 4 cạnh",
          "en": "Summary of 90 degree right angle, 3-sided triangle, and 4-sided quadrilateral"
        }
      },
      "links": [
        {
          "lesson": "m3-shapes-make",
          "note": {
            "vi": "Biết rõ đỉnh, cạnh và góc vuông giúp con dùng thước và ê ke vẽ hình chuẩn hơn.",
            "en": "Knowing vertices, sides, and right angles helps you draw shapes accurately."
          }
        },
        {
          "lesson": "m3-perimeter-area",
          "note": {
            "vi": "Nhận đúng hình chữ nhật và hình vuông là bước đầu để tính đúng chu vi và diện tích.",
            "en": "Spotting rectangles and squares accurately prepares you for perimeter and area."
          }
        }
      ],
      "keyPoints": [
        {
          "svg": figChainAngles(),
          "alt": {
            "vi": "Góc vuông và góc không vuông",
            "en": "Right and non-right angles"
          },
          "text": {
            "vi": "Dùng ê ke kiểm tra góc vuông.",
            "en": "Use a set square for right angles."
          }
        },
        {
          "svg": figChainTriQuad(),
          "alt": {
            "vi": "Tam giác và tứ giác",
            "en": "Triangle and quadrilateral"
          },
          "text": {
            "vi": "Tam giác 3 cạnh; tứ giác 4 cạnh.",
            "en": "Triangles have 3 sides; quads have 4."
          }
        },
        {
          "svg": figChainRectSq(),
          "alt": {
            "vi": "Hình chữ nhật và hình vuông",
            "en": "Rectangle and square"
          },
          "text": {
            "vi": "Xoay hình không đổi góc vuông.",
            "en": "Tilting never changes right angles."
          }
        }
      ]
    },
    "practice": {
      "questions": [
        {
          "id": "m3as-p1",
          "type": "mcq",
          "kind": "explain",
          "prompt": {
            "vi": "Khi kiểm tra một góc bằng ê ke, vì sao phải đặt đỉnh góc vuông của ê ke trùng đúng đỉnh của góc cần đo?",
            "en": "When checking an angle with a set square, why must the set square corner sit right on the angle vertex?"
          },
          "options": [
            {
              "text": {
                "vi": "Để so sánh đúng cạnh còn lại với góc 90°.",
                "en": "To compare the second side accurately to 90°."
              },
              "feedback": {
                "vi": "Đặt lệch đỉnh sẽ làm cạnh ê ke không so sánh đúng độ mở của góc.",
                "en": "If the vertex is off, the set square edges cannot measure the true opening."
              },
              "correct": true
            },
            {
              "text": {
                "vi": "Vì nếu đặt lệch thì chiếc ê ke sẽ tự bị cong cạnh thước nhựa đi.",
                "en": "Because placing it off-center will bend the plastic set square."
              },
              "feedback": {
                "vi": "Ê ke không bị cong, nhưng kết quả kiểm tra góc sẽ sai lệch.",
                "en": "The tool will not bend, but your angle check will be wrong."
              },
              "correct": false
            },
            {
              "text": {
                "vi": "Vì thước ê ke chỉ đo được các góc có cạnh dài hơn 10 cm trên giấy.",
                "en": "Because a set square only works on angles with sides longer than 10 cm."
              },
              "feedback": {
                "vi": "Độ lớn của góc không phụ thuộc độ dài cạnh; cạnh ngắn vẫn kiểm tra được bình thường.",
                "en": "Angle size does not depend on side length; short sides work fine too."
              },
              "correct": false
            }
          ],
          "explain": {
            "vi": "Trùng đỉnh và trùng một cạnh góc vuông của ê ke giúp so sánh chính xác cạnh còn lại với góc vuông.",
            "en": "Aligning the vertex and one leg lets you compare the second side cleanly to 90°."
          }
        },
        {
          "id": "m3as-p2",
          "type": "mcq",
          "kind": "find-error",
          "prompt": {
            "vi": "Bình vẽ một góc vuông có hai cạnh ngắn 2 cm và một góc vuông khác có hai cạnh dài 8 cm. Bình bảo: \"Góc cạnh dài 8 cm lớn hơn.\" Bình sai ở đâu?",
            "en": "Binh draws a right angle with 2 cm sides and another with 8 cm sides, claiming the 8 cm one is bigger. What is his mistake?"
          },
          "options": [
            {
              "text": {
                "vi": "Bình quên đo tổng độ dài của cả hai cạnh rồi mới đem so sánh.",
                "en": "Binh forgot to add both side lengths together before comparing."
              },
              "feedback": {
                "vi": "Độ lớn góc đo bằng độ mở giữa hai cạnh, không phải cộng độ dài cạnh.",
                "en": "Angle size measures the opening between sides, not side lengths."
              },
              "correct": false
            },
            {
              "text": {
                "vi": "Hai góc vuông luôn bằng nhau, không phụ thuộc độ dài cạnh.",
                "en": "All right angles are equal regardless of side length."
              },
              "feedback": {
                "vi": "Kéo dài hai cạnh của một góc không hề làm thay đổi độ mở của góc đó.",
                "en": "Extending the sides of an angle never changes its opening."
              },
              "correct": true
            },
            {
              "text": {
                "vi": "Bình vẽ nhầm vì một góc vuông chỉ được phép có cạnh dài tối đa 5 cm.",
                "en": "Binh drew it wrong because a right angle can have sides at most 5 cm long."
              },
              "feedback": {
                "vi": "Cạnh của góc có thể dài tuỳ ý (2 cm, 8 cm hay dài hơn nữa).",
                "en": "An angle sides can be any length at all."
              },
              "correct": false
            }
          ],
          "explain": {
            "vi": "Mọi góc vuông đều bằng nhau bất kể hai cạnh vẽ dài hay ngắn.",
            "en": "All right angles are equal regardless of how long their sides are drawn."
          }
        },
        {
          "id": "m3as-p3",
          "type": "mcq",
          "kind": "what-if",
          "prompt": {
            "vi": "Nếu con cắt chéo một tờ giấy hình chữ nhật dọc theo đường nối hai đỉnh đối diện, con nhận được hai hình gì?",
            "en": "If you cut a rectangular sheet straight across from one corner to the opposite corner, what two shapes do you get?"
          },
          "options": [
            {
              "text": {
                "vi": "Hai hình vuông nhỏ hơn có bốn góc vuông bằng nhau.",
                "en": "Two smaller squares with four equal right angles."
              },
              "feedback": {
                "vi": "Đường cắt chéo nối hai đỉnh đối diện chia hình chữ nhật thành hai hình có 3 cạnh.",
                "en": "A diagonal cut splits a rectangle into two 3-sided shapes."
              },
              "correct": false
            },
            {
              "text": {
                "vi": "Hai hình tam giác, mỗi hình đều có 1 góc vuông.",
                "en": "Two triangles, each having 1 right angle."
              },
              "feedback": {
                "vi": "Mỗi mảnh có 3 đỉnh, 3 cạnh và giữ nguyên 1 góc vuông ban đầu của hình chữ nhật.",
                "en": "Each piece has 3 vertices, 3 sides, and keeps 1 original right angle."
              },
              "correct": true
            },
            {
              "text": {
                "vi": "Hai hình tứ giác mới không có cạnh nào bằng nhau cả.",
                "en": "Two new quadrilaterals with no equal sides at all."
              },
              "feedback": {
                "vi": "Đếm số cạnh sau khi cắt chéo: mỗi mảnh chỉ có 3 cạnh nên là hình tam giác.",
                "en": "Count the edges after cutting diagonally: each piece has 3 sides, so it is a triangle."
              },
              "correct": false
            }
          ],
          "explain": {
            "vi": "Cắt theo đường chéo chia hình chữ nhật thành 2 hình tam giác vuông.",
            "en": "A diagonal cut divides any rectangle into 2 right triangles."
          }
        },
        {
          "id": "m3as-p4",
          "type": "mcq",
          "kind": "compute",
          "prompt": {
            "vi": "Một chiếc bàn học mặt hình chữ nhật và một tấm bảng con hình vuông đặt cạnh nhau. Tổng số góc vuông trên cả hai mặt hình đó là bao nhiêu?",
            "en": "A rectangular desk top and a square mini-board sit side by side. How many right angles do both shapes have in total?"
          },
          "options": [
            {
              "text": {
                "vi": "6 góc vuông.",
                "en": "6 right angles."
              },
              "feedback": {
                "vi": "Mỗi hình chữ nhật có 4 góc vuông và mỗi hình vuông cũng có 4 góc vuông.",
                "en": "A rectangle has 4 right angles and a square also has 4."
              },
              "correct": false
            },
            {
              "text": {
                "vi": "8 góc vuông.",
                "en": "8 right angles."
              },
              "feedback": {
                "vi": "4 góc vuông của hình chữ nhật cộng 4 góc vuông của hình vuông bằng 8 góc vuông.",
                "en": "4 right angles plus 4 right angles equals 8 right angles."
              },
              "correct": true
            },
            {
              "text": {
                "vi": "4 góc vuông.",
                "en": "4 right angles."
              },
              "feedback": {
                "vi": "4 chỉ là số góc vuông của một hình; đề hỏi tổng cả hai hình.",
                "en": "4 is just one shape; the question asks for both combined."
              },
              "correct": false
            }
          ],
          "explain": {
            "vi": "Hình chữ nhật có 4 góc vuông, hình vuông có 4 góc vuông nên tổng là 4 + 4 = 8 góc vuông.",
            "en": "4 right angles on the rectangle plus 4 on the square gives 8 right angles."
          }
        },
        {
          "id": "m3as-p5",
          "type": "mcq",
          "kind": "connect",
          "prompt": {
            "vi": "Kết nối bài Vẽ và tạo hình: khi dùng ê ke kiểm tra một góc của khung tranh hình chữ nhật như hình vẽ, dấu hiệu nào cho biết góc đó vuông?",
            "en": "Connecting to Making Shapes: when checking a rectangle frame corner with a set square, what proves it is a right angle?"
          },
          "options": [
            {
              "text": {
                "vi": "Đỉnh và hai cạnh góc khớp sát hai cạnh góc vuông ê ke.",
                "en": "Vertex and both sides sit flush on the set square legs."
              },
              "feedback": {
                "vi": "Khi cả đỉnh và hai cạnh đều khớp sát góc vuông ê ke, ta khẳng định góc đó vuông.",
                "en": "When the vertex and both sides sit flush against the set square legs, the angle is right."
              },
              "correct": true
            },
            {
              "text": {
                "vi": "Chỉ cần một cạnh của khung tranh chạm nhẹ vào cạnh dài nhất của chiếc ê ke.",
                "en": "Only one edge of the frame needs to touch the longest edge of the set square."
              },
              "feedback": {
                "vi": "Cạnh dài nhất của ê ke không tạo góc vuông; phải dùng đúng hai cạnh góc vuông.",
                "en": "The longest edge does not form the right angle; you must use the two right-angle legs."
              },
              "correct": false
            },
            {
              "text": {
                "vi": "Khung tranh được treo thật ngay ngắn song song với mặt đất là đủ.",
                "en": "Hanging the frame level with the floor is enough proof."
              },
              "feedback": {
                "vi": "Một khung bị méo vẫn có thể đặt cạnh đáy song song mặt đất; phải kiểm tra bằng ê ke.",
                "en": "A tilted parallelogram can still have a flat bottom edge; always check with a set square."
              },
              "correct": false
            }
          ],
          "explain": {
            "vi": "Đặt đúng đỉnh góc vuông ê ke và thấy hai cạnh khung khớp sát hai cạnh góc vuông ê ke thì góc đó vuông.",
            "en": "Matching the vertex and both legs of the set square confirms a right angle."
          },
          "figure": {
            "svg": figConnectMake(),
            "alt": {
              "vi": "Đặt ê ke vào góc hình chữ nhật sao cho khớp khít cả hai cạnh",
              "en": "Placing a set square into a rectangle corner so both edges align"
            }
          }
        }
      ]
    },
    "apply": {
      "intro": {
        "vi": "Con hãy áp dụng kiến thức góc vuông và các hình vào tình huống thực tế dưới đây nhé.",
        "en": "Apply right angles and shape rules to these real-world problems."
      },
      "questions": [
        {
          "id": "m3as-a1",
          "type": "mcq",
          "kind": "real-world",
          "prompt": {
            "vi": "Bác thợ mộc đóng một khung cửa hình chữ nhật có 2 cạnh dài 2 m và 2 cạnh ngắn 1 m. Để khung không bị méo, bác cần kiểm tra thêm điều gì?",
            "en": "A carpenter builds a door frame with two 2 m sides and two 1 m sides. What else must be checked so the frame is not slanted?"
          },
          "options": [
            {
              "text": {
                "vi": "Dùng ê ke kiểm tra 4 góc có vuông không.",
                "en": "Check all 4 corners with a set square."
              },
              "feedback": {
                "vi": "Chỉ có 2 cặp cạnh bằng nhau chưa đủ; phải có 4 góc vuông mới là hình chữ nhật.",
                "en": "Equal opposite sides alone can still lean; 4 right angles make it a true rectangle."
              },
              "correct": true
            },
            {
              "text": {
                "vi": "Sơn khung cửa màu nâu đậm hơn để nhìn giống hình chữ nhật hơn.",
                "en": "Paint the door frame darker brown so it looks more rectangular."
              },
              "feedback": {
                "vi": "Màu sơn không làm thay đổi góc hay hình dạng của khung gỗ.",
                "en": "Paint color never changes the corners or shape of the frame."
              },
              "correct": false
            },
            {
              "text": {
                "vi": "Cắt bớt 2 cạnh dài xuống còn 1 m rồi mới dùng thước đo lại.",
                "en": "Cut the 2 m sides down to 1 m before measuring again."
              },
              "feedback": {
                "vi": "Cắt xuống 1 m sẽ biến khung cửa thành hình vuông nhỏ, không đúng kích thước cửa.",
                "en": "Cutting to 1 m changes the door size into a small square."
              },
              "correct": false
            }
          ],
          "explain": {
            "vi": "Một khung có 2 cặp cạnh bằng nhau vẫn có thể bị nghiêng méo; cần kiểm tra góc vuông bằng ê ke.",
            "en": "Equal opposite sides can still slant; checking right angles ensures a square frame."
          }
        },
        {
          "id": "m3as-a2",
          "type": "mcq",
          "kind": "connect",
          "prompt": {
            "vi": "Kết nối bài Chu vi, diện tích: một tấm biển hình vuông xoay nghiêng có mỗi cạnh dài 5 cm. Chu vi tấm biển là bao nhiêu?",
            "en": "Connecting to Perimeter: a tilted square sign has each side 5 cm long. What is its perimeter?"
          },
          "options": [
            {
              "text": {
                "vi": "15 cm.",
                "en": "15 cm."
              },
              "feedback": {
                "vi": "Hình vuông có 4 cạnh bằng nhau, không phải 3 cạnh.",
                "en": "A square has 4 equal sides, not 3."
              },
              "correct": false
            },
            {
              "text": {
                "vi": "20 cm.",
                "en": "20 cm."
              },
              "feedback": {
                "vi": "Hình vuông dù xoay nghiêng vẫn có 4 cạnh bằng nhau: 5 × 4 = 20 cm.",
                "en": "Even tilted, a square has 4 equal sides: 5 × 4 = 20 cm."
              },
              "correct": true
            },
            {
              "text": {
                "vi": "25 cm.",
                "en": "25 cm."
              },
              "feedback": {
                "vi": "5 × 5 = 25 là số đo diện tích (cm²), còn chu vi là tổng 4 cạnh (5 × 4 = 20 cm).",
                "en": "5 × 5 = 25 is area (cm²), while perimeter is 4 sides (5 × 4 = 20 cm)."
              },
              "correct": false
            }
          ],
          "explain": {
            "vi": "Xoay nghiêng không đổi hình vuông hay độ dài cạnh, nên chu vi vẫn là 5 × 4 = 20 cm.",
            "en": "Tilting changes neither the shape nor side lengths, so perimeter stays 5 × 4 = 20 cm."
          },
          "figure": {
            "svg": figConnectPerim(),
            "alt": {
              "vi": "Hình vuông xoay nghiêng có cạnh 5 cm và chu vi 4 nhân 5 bằng 20 cm",
              "en": "Tilted square with side 5 cm and perimeter 4 times 5 equals 20 cm"
            }
          }
        },
        {
          "id": "m3as-a3",
          "type": "open",
          "kind": "real-world",
          "prompt": {
            "vi": "Con hãy tìm 2 đồ vật trong phòng học có góc vuông, và giải thích cách con kiểm tra để chắc chắn đó là hình chữ nhật hay hình vuông.",
            "en": "Name 2 objects in your classroom with right angles, and explain how to check if one is a rectangle or a square."
          },
          "points": [
            {
              "vi": "Kể đúng 2 đồ vật có góc vuông (quyển vở, mặt bàn, bảng lớp, viên gạch).",
              "en": "Name 2 objects with right angles (notebook, desk, board, tile)."
            },
            {
              "vi": "Nêu dùng ê ke kiểm tra 4 góc có vuông không.",
              "en": "Explain checking all 4 corners with a set square."
            },
            {
              "vi": "Nêu dùng thước đo 4 cạnh để phân biệt hình vuông (4 cạnh bằng nhau) và hình chữ nhật.",
              "en": "Explain measuring sides with a ruler to tell square (4 equal) from rectangle."
            }
          ],
          "model": {
            "vi": "Hai đồ vật có góc vuông là quyển vở và viên gạch lát nền. Con đặt ê ke vào từng góc để kiểm tra đủ 4 góc vuông, rồi dùng thước đo 4 cạnh: nếu 4 cạnh bằng nhau thì là hình vuông, còn 2 cạnh dài và 2 cạnh ngắn thì là hình chữ nhật.",
            "en": "Two objects with right angles are my notebook and a floor tile. I check all 4 corners with a set square, then measure all 4 sides: 4 equal sides make a square, while 2 long and 2 short sides make a rectangle."
          },
          "explain": {
            "vi": "Kết hợp ê ke kiểm góc vuông và thước đo độ dài cạnh giúp phân biệt chính xác hình vuông và hình chữ nhật.",
            "en": "Combining a set square for corners and a ruler for sides cleanly distinguishes squares from rectangles."
          }
        }
      ]
    },
    "review": {
      "cards": [
        {
          "id": "m3as-r1",
          "front": {
            "vi": "Một góc gồm những bộ phận nào?",
            "en": "What parts make up an angle?"
          },
          "back": {
            "vi": "Gồm 1 đỉnh và 2 cạnh chung đỉnh đó.",
            "en": "1 vertex and 2 sides meeting at that vertex."
          }
        },
        {
          "id": "m3as-r2",
          "front": {
            "vi": "Dùng dụng cụ nào để kiểm tra góc vuông?",
            "en": "Which tool checks right angles?"
          },
          "back": {
            "vi": "Dùng góc vuông của chiếc ê ke đặt trùng đỉnh và 1 cạnh.",
            "en": "The right-angle corner of a set square aligned to vertex and 1 side."
          }
        },
        {
          "id": "m3as-r3",
          "front": {
            "vi": "Hình tam giác có mấy đỉnh và mấy cạnh?",
            "en": "How many vertices and sides does a triangle have?"
          },
          "back": {
            "vi": "Có 3 đỉnh, 3 cạnh và 3 góc.",
            "en": "3 vertices, 3 sides, and 3 angles."
          }
        },
        {
          "id": "m3as-r4",
          "front": {
            "vi": "Hình tứ giác có mấy đỉnh và mấy cạnh?",
            "en": "How many vertices and sides does a quadrilateral have?"
          },
          "back": {
            "vi": "Có 4 đỉnh, 4 cạnh và 4 góc.",
            "en": "4 vertices, 4 sides, and 4 angles."
          }
        },
        {
          "id": "m3as-r5",
          "front": {
            "vi": "Hình vuông khác hình chữ nhật ở điểm nào?",
            "en": "How does a square differ from a rectangle?"
          },
          "back": {
            "vi": "Cả hai đều có 4 góc vuông, nhưng hình vuông có cả 4 cạnh bằng nhau.",
            "en": "Both have 4 right angles, but a square has all 4 sides equal."
          }
        },
        {
          "id": "m3as-r6",
          "front": {
            "vi": "Xoay nghiêng hình vuông có làm mất góc vuông không?",
            "en": "Does tilting a square change its right angles?"
          },
          "back": {
            "vi": "Không; xoay hình giữ nguyên mọi góc vuông và độ dài cạnh.",
            "en": "No; rotating keeps all right angles and side lengths unchanged."
          }
        }
      ]
    }
  }
});
})();
