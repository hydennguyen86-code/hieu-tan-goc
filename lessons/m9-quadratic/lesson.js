/* [GPT] Đợt 7. Hình và câu hỏi tự soạn. */
(function (root) {
  'use strict';
  root.KL.registerLesson({
    "id": "m9-quadratic",
    "version": 5,
    "minutes": 25,
    "summary": {
      "vi": "Con nhìn biệt thức để biết phương trình có hai, một hay không có nghiệm thực.",
      "en": "Use the discriminant to tell whether a quadratic has two, one or no real roots."
    },
    "terms": [
      {
        "vi": "phương trình bậc hai",
        "en": "quadratic equation"
      },
      {
        "vi": "biệt thức",
        "en": "discriminant"
      },
      {
        "vi": "nghiệm kép",
        "en": "repeated root"
      }
    ],
    "videos": [
      {
        "kind": "search",
        "lang": "vi",
        "source": "YouTube",
        "title": {
          "vi": "Phương trình bậc hai một ẩn",
          "en": "Quadratic equations in one variable"
        },
        "url": "https://www.youtube.com/results?search_query=Ph%C6%B0%C6%A1ng%20tr%C3%ACnh%20b%E1%BA%ADc%20hai%20m%E1%BB%99t%20%E1%BA%A9n"
      },
      {
        "kind": "search",
        "lang": "en",
        "source": "YouTube",
        "title": {
          "vi": "Phương trình bậc hai một ẩn",
          "en": "Quadratic equations in one variable"
        },
        "url": "https://www.youtube.com/results?search_query=Quadratic%20equations%20in%20one%20variable"
      }
    ],
    "steps": {
      "hook": {
        "scenario": {
          "vi": "Con nhìn đồ thị y = x² + 1 và trục hoành.",
          "en": "Look at the graph of y = x² + 1 and the x-axis."
        },
        "prompt": {
          "vi": "Đồ thị cắt trục hoành mấy lần?",
          "en": "How many times does the graph meet the x-axis?"
        },
        "figure": {
          "alt": {
            "vi": "Δ âm thì phương trình vô nghiệm thực.",
            "en": "A negative discriminant gives no real roots."
          },
          "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"18\" fill=\"#f8fafc\"/><path d=\"M48 132 H352 M200 196 V20\" fill=\"none\" stroke=\"#94a3b8\" stroke-width=\"2\"/><path d=\"M120 16 L124 25.75 L128 35 L132 43.75 L136 52 L140 59.75 L144 67 L148 73.75 L152 80 L156 85.75 L160 91 L164 95.75 L168 100 L172 103.75 L176 107 L180 109.75 L184 112 L188 113.75 L192 115 L196 115.75 L200 116 L204 115.75 L208 115 L212 113.75 L216 112 L220 109.75 L224 107 L228 103.75 L232 100 L236 95.75 L240 91 L244 85.75 L248 80 L252 73.75 L256 67 L260 59.75 L264 52 L268 43.75 L272 35 L276 25.75 L280 16\" fill=\"none\" stroke=\"#6d28d9\" stroke-width=\"4\"/><text x=\"310\" y=\"208\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"18\" font-weight=\"700\">y = x² + 1</text></svg>"
        },
        "options": [
          {
            "text": {
              "vi": "Không lần nào",
              "en": "Zero times"
            }
          },
          {
            "text": {
              "vi": "Một lần tại gốc",
              "en": "Once at the origin"
            }
          },
          {
            "text": {
              "vi": "Hai lần đối xứng",
              "en": "Twice, symmetrically"
            }
          }
        ],
        "answer": 0,
        "reveal": {
          "vi": "Với mọi x, x² + 1 luôn lớn hơn 0.",
          "en": "For every x, x² + 1 is greater than zero."
        }
      },
      "explore": {
        "intro": {
          "vi": "Con thay hệ số và nhìn giao điểm của parabol với trục hoành.",
          "en": "Change the coefficients and watch where the parabola meets the x-axis."
        },
        "widget": "m9-quadratic/roots-lab",
        "tasks": [
          {
            "id": "tangent",
            "text": {
              "vi": "Cho parabol chạm trục hoành tại một điểm.",
              "en": "Make the parabola touch the x-axis at one point."
            },
            "auto": true
          },
          {
            "id": "cross",
            "text": {
              "vi": "Cho parabol cắt trục hoành tại hai điểm.",
              "en": "Make the parabola cross the x-axis twice."
            },
            "auto": true
          }
        ]
      },
      "why": {
        "blocks": [
          {
            "type": "chain",
            "items": [
              {
                "text": {
                  "vi": "Đưa về dạng chuẩn rồi giữ cả dấu của từng hệ số.",
                  "en": "Write the standard form and keep the sign of each coefficient."
                },
                "alt": {
                  "vi": "Đưa về dạng chuẩn rồi giữ cả dấu của từng hệ số.",
                  "en": "Write the standard form and keep the sign of each coefficient."
                },
                "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"18\" fill=\"#f8fafc\"/><text x=\"200\" y=\"87\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"24\" font-weight=\"700\">2x² − 3x + 1 = 0</text><text x=\"200\" y=\"155\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"20\" font-weight=\"700\">a = 2,  b = −3,  c = 1</text></svg>"
              },
              {
                "text": {
                  "vi": "Với Δ không âm, dùng công thức nghiệm.",
                  "en": "Use the quadratic formula when the discriminant is zero or positive."
                },
                "alt": {
                  "vi": "Với Δ không âm, dùng công thức nghiệm.",
                  "en": "Use the quadratic formula when the discriminant is zero or positive."
                },
                "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"18\" fill=\"#f8fafc\"/><text x=\"200\" y=\"55\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"24\" font-weight=\"700\">Δ = b² − 4ac</text><text x=\"200\" y=\"114\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"24\" font-weight=\"700\">−b ± √Δ</text><path d=\"M138 128 H262\" stroke=\"#1e293b\" stroke-width=\"2\"/><text x=\"200\" y=\"164\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"24\" font-weight=\"700\">2a</text></svg>"
              }
            ]
          },
          {
            "type": "chain",
            "items": [
              {
                "text": {
                  "vi": "Δ dương thì phương trình có hai nghiệm phân biệt.",
                  "en": "A positive discriminant gives two distinct roots."
                },
                "alt": {
                  "vi": "Δ dương thì phương trình có hai nghiệm phân biệt.",
                  "en": "A positive discriminant gives two distinct roots."
                },
                "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"18\" fill=\"#f8fafc\"/><path d=\"M48 132 H352 M200 196 V20\" fill=\"none\" stroke=\"#94a3b8\" stroke-width=\"2\"/><path d=\"M120 48 L124 57.75 L128 67 L132 75.75 L136 84 L140 91.75 L144 99 L148 105.75 L152 112 L156 117.75 L160 123 L164 127.75 L168 132 L172 135.75 L176 139 L180 141.75 L184 144 L188 145.75 L192 147 L196 147.75 L200 148 L204 147.75 L208 147 L212 145.75 L216 144 L220 141.75 L224 139 L228 135.75 L232 132 L236 127.75 L240 123 L244 117.75 L248 112 L252 105.75 L256 99 L260 91.75 L264 84 L268 75.75 L272 67 L276 57.75 L280 48\" fill=\"none\" stroke=\"#6d28d9\" stroke-width=\"4\"/><text x=\"310\" y=\"208\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"18\" font-weight=\"700\">y = x² − 1</text></svg>"
              },
              {
                "text": {
                  "vi": "Δ bằng 0 thì phương trình có một nghiệm kép.",
                  "en": "A zero discriminant gives one repeated root."
                },
                "alt": {
                  "vi": "Δ bằng 0 thì phương trình có một nghiệm kép.",
                  "en": "A zero discriminant gives one repeated root."
                },
                "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"18\" fill=\"#f8fafc\"/><path d=\"M48 132 H352 M200 196 V20\" fill=\"none\" stroke=\"#94a3b8\" stroke-width=\"2\"/><path d=\"M120 32 L124 41.75 L128 51 L132 59.75 L136 68 L140 75.75 L144 83 L148 89.75 L152 96 L156 101.75 L160 107 L164 111.75 L168 116 L172 119.75 L176 123 L180 125.75 L184 128 L188 129.75 L192 131 L196 131.75 L200 132 L204 131.75 L208 131 L212 129.75 L216 128 L220 125.75 L224 123 L228 119.75 L232 116 L236 111.75 L240 107 L244 101.75 L248 96 L252 89.75 L256 83 L260 75.75 L264 68 L268 59.75 L272 51 L276 41.75 L280 32\" fill=\"none\" stroke=\"#6d28d9\" stroke-width=\"4\"/><text x=\"310\" y=\"208\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"18\" font-weight=\"700\">y = x²</text></svg>"
              },
              {
                "text": {
                  "vi": "Δ âm thì phương trình vô nghiệm thực.",
                  "en": "A negative discriminant gives no real roots."
                },
                "alt": {
                  "vi": "Δ âm thì phương trình vô nghiệm thực.",
                  "en": "A negative discriminant gives no real roots."
                },
                "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"18\" fill=\"#f8fafc\"/><path d=\"M48 132 H352 M200 196 V20\" fill=\"none\" stroke=\"#94a3b8\" stroke-width=\"2\"/><path d=\"M120 16 L124 25.75 L128 35 L132 43.75 L136 52 L140 59.75 L144 67 L148 73.75 L152 80 L156 85.75 L160 91 L164 95.75 L168 100 L172 103.75 L176 107 L180 109.75 L184 112 L188 113.75 L192 115 L196 115.75 L200 116 L204 115.75 L208 115 L212 113.75 L216 112 L220 109.75 L224 107 L228 103.75 L232 100 L236 95.75 L240 91 L244 85.75 L248 80 L252 73.75 L256 67 L260 59.75 L264 52 L268 43.75 L272 35 L276 25.75 L280 16\" fill=\"none\" stroke=\"#6d28d9\" stroke-width=\"4\"/><text x=\"310\" y=\"208\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"18\" font-weight=\"700\">y = x² + 1</text></svg>"
              }
            ]
          },
          {
            "type": "callout",
            "kind": "myth",
            "text": {
              "vi": "Nếu a bằng 0 thì không còn số hạng x². Con kiểm tra a trước khi dùng công thức nghiệm.",
              "en": "If a is zero, the x² term disappears. Check a before using the quadratic formula."
            }
          },
          {
            "type": "callout",
            "kind": "myth",
            "text": {
              "vi": "Khi Δ âm, căn bậc hai của Δ không có trong tập số thực.",
              "en": "When the discriminant is negative, it has no real square root."
            }
          },
          {
            "type": "check",
            "question": {
              "id": "check-sign",
              "type": "mcq",
              "kind": "explain",
              "prompt": {
                "vi": "Trong 2x² − 3x + 1 = 0, hệ số b bằng bao nhiêu?",
                "en": "In 2x² − 3x + 1 = 0, what is b?"
              },
              "explain": {
                "vi": "Hệ số của x gồm cả dấu trừ đứng trước.",
                "en": "The coefficient of x includes the minus sign."
              },
              "options": [
                {
                  "text": {
                    "vi": "b = −3",
                    "en": "−3"
                  },
                  "feedback": {
                    "vi": "Hệ số của x gồm cả dấu trừ đứng trước.",
                    "en": "The coefficient of x includes the minus sign."
                  },
                  "correct": true
                },
                {
                  "text": {
                    "vi": "b = 3",
                    "en": "3"
                  },
                  "feedback": {
                    "vi": "Cần giữ dấu trừ trước 3.",
                    "en": "Keep the minus sign before 3."
                  }
                },
                {
                  "text": {
                    "vi": "b = 1",
                    "en": "1"
                  },
                  "feedback": {
                    "vi": "Số 1 là hạng tử tự do c.",
                    "en": "The number 1 is the constant c."
                  }
                }
              ]
            }
          }
        ]
      },
      "summary": {
        "figure": {
          "alt": {
            "vi": "Con nhìn biệt thức để biết phương trình có hai, một hay không có nghiệm thực.",
            "en": "Use the discriminant to tell whether a quadratic has two, one or no real roots."
          },
          "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"18\" fill=\"#f8fafc\"/><rect x=\"124\" y=\"13\" width=\"152\" height=\"42\" rx=\"12\" fill=\"#ddd6fe\"/><text x=\"200\" y=\"40\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"21\" font-weight=\"700\">Δ</text><path d=\"M200 54 V75 H68 V93\" fill=\"none\" stroke=\"#64748b\" stroke-width=\"2\"/><rect x=\"6\" y=\"93\" width=\"124\" height=\"117\" rx=\"10\" fill=\"#fff\" stroke=\"#cbd5e1\"/><g transform=\"translate(10 96) scale(.29)\"><path d=\"M48 132 H352 M200 196 V20\" fill=\"none\" stroke=\"#94a3b8\" stroke-width=\"2\"/><path d=\"M120 48 L124 57.75 L128 67 L132 75.75 L136 84 L140 91.75 L144 99 L148 105.75 L152 112 L156 117.75 L160 123 L164 127.75 L168 132 L172 135.75 L176 139 L180 141.75 L184 144 L188 145.75 L192 147 L196 147.75 L200 148 L204 147.75 L208 147 L212 145.75 L216 144 L220 141.75 L224 139 L228 135.75 L232 132 L236 127.75 L240 123 L244 117.75 L248 112 L252 105.75 L256 99 L260 91.75 L264 84 L268 75.75 L272 67 L276 57.75 L280 48\" fill=\"none\" stroke=\"#6d28d9\" stroke-width=\"4\"/></g><text x=\"68\" y=\"174\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"18\" font-weight=\"700\">Δ > 0</text><path d=\"M200 54 V75 H200 V93\" fill=\"none\" stroke=\"#64748b\" stroke-width=\"2\"/><rect x=\"138\" y=\"93\" width=\"124\" height=\"117\" rx=\"10\" fill=\"#fff\" stroke=\"#cbd5e1\"/><g transform=\"translate(142 96) scale(.29)\"><path d=\"M48 132 H352 M200 196 V20\" fill=\"none\" stroke=\"#94a3b8\" stroke-width=\"2\"/><path d=\"M120 32 L124 41.75 L128 51 L132 59.75 L136 68 L140 75.75 L144 83 L148 89.75 L152 96 L156 101.75 L160 107 L164 111.75 L168 116 L172 119.75 L176 123 L180 125.75 L184 128 L188 129.75 L192 131 L196 131.75 L200 132 L204 131.75 L208 131 L212 129.75 L216 128 L220 125.75 L224 123 L228 119.75 L232 116 L236 111.75 L240 107 L244 101.75 L248 96 L252 89.75 L256 83 L260 75.75 L264 68 L268 59.75 L272 51 L276 41.75 L280 32\" fill=\"none\" stroke=\"#6d28d9\" stroke-width=\"4\"/></g><text x=\"200\" y=\"174\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"18\" font-weight=\"700\">Δ = 0</text><path d=\"M200 54 V75 H332 V93\" fill=\"none\" stroke=\"#64748b\" stroke-width=\"2\"/><rect x=\"270\" y=\"93\" width=\"124\" height=\"117\" rx=\"10\" fill=\"#fff\" stroke=\"#cbd5e1\"/><g transform=\"translate(274 96) scale(.29)\"><path d=\"M48 132 H352 M200 196 V20\" fill=\"none\" stroke=\"#94a3b8\" stroke-width=\"2\"/><path d=\"M120 16 L124 25.75 L128 35 L132 43.75 L136 52 L140 59.75 L144 67 L148 73.75 L152 80 L156 85.75 L160 91 L164 95.75 L168 100 L172 103.75 L176 107 L180 109.75 L184 112 L188 113.75 L192 115 L196 115.75 L200 116 L204 115.75 L208 115 L212 113.75 L216 112 L220 109.75 L224 107 L228 103.75 L232 100 L236 95.75 L240 91 L244 85.75 L248 80 L252 73.75 L256 67 L260 59.75 L264 52 L268 43.75 L272 35 L276 25.75 L280 16\" fill=\"none\" stroke=\"#6d28d9\" stroke-width=\"4\"/></g><text x=\"332\" y=\"174\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"18\" font-weight=\"700\">Δ < 0</text></svg>"
        },
        "keyPoints": [
          {
            "text": {
              "vi": "Δ dương thì phương trình có hai nghiệm phân biệt.",
              "en": "A positive discriminant gives two distinct roots."
            },
            "alt": {
              "vi": "Δ dương thì phương trình có hai nghiệm phân biệt.",
              "en": "A positive discriminant gives two distinct roots."
            },
            "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"18\" fill=\"#f8fafc\"/><path d=\"M48 132 H352 M200 196 V20\" fill=\"none\" stroke=\"#94a3b8\" stroke-width=\"2\"/><path d=\"M120 48 L124 57.75 L128 67 L132 75.75 L136 84 L140 91.75 L144 99 L148 105.75 L152 112 L156 117.75 L160 123 L164 127.75 L168 132 L172 135.75 L176 139 L180 141.75 L184 144 L188 145.75 L192 147 L196 147.75 L200 148 L204 147.75 L208 147 L212 145.75 L216 144 L220 141.75 L224 139 L228 135.75 L232 132 L236 127.75 L240 123 L244 117.75 L248 112 L252 105.75 L256 99 L260 91.75 L264 84 L268 75.75 L272 67 L276 57.75 L280 48\" fill=\"none\" stroke=\"#6d28d9\" stroke-width=\"4\"/><text x=\"310\" y=\"208\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"18\" font-weight=\"700\">y = x² − 1</text></svg>"
          },
          {
            "text": {
              "vi": "Δ bằng 0 thì phương trình có một nghiệm kép.",
              "en": "A zero discriminant gives one repeated root."
            },
            "alt": {
              "vi": "Δ bằng 0 thì phương trình có một nghiệm kép.",
              "en": "A zero discriminant gives one repeated root."
            },
            "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"18\" fill=\"#f8fafc\"/><path d=\"M48 132 H352 M200 196 V20\" fill=\"none\" stroke=\"#94a3b8\" stroke-width=\"2\"/><path d=\"M120 32 L124 41.75 L128 51 L132 59.75 L136 68 L140 75.75 L144 83 L148 89.75 L152 96 L156 101.75 L160 107 L164 111.75 L168 116 L172 119.75 L176 123 L180 125.75 L184 128 L188 129.75 L192 131 L196 131.75 L200 132 L204 131.75 L208 131 L212 129.75 L216 128 L220 125.75 L224 123 L228 119.75 L232 116 L236 111.75 L240 107 L244 101.75 L248 96 L252 89.75 L256 83 L260 75.75 L264 68 L268 59.75 L272 51 L276 41.75 L280 32\" fill=\"none\" stroke=\"#6d28d9\" stroke-width=\"4\"/><text x=\"310\" y=\"208\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"18\" font-weight=\"700\">y = x²</text></svg>"
          },
          {
            "text": {
              "vi": "Δ âm thì phương trình vô nghiệm thực.",
              "en": "A negative discriminant gives no real roots."
            },
            "alt": {
              "vi": "Δ âm thì phương trình vô nghiệm thực.",
              "en": "A negative discriminant gives no real roots."
            },
            "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"18\" fill=\"#f8fafc\"/><path d=\"M48 132 H352 M200 196 V20\" fill=\"none\" stroke=\"#94a3b8\" stroke-width=\"2\"/><path d=\"M120 16 L124 25.75 L128 35 L132 43.75 L136 52 L140 59.75 L144 67 L148 73.75 L152 80 L156 85.75 L160 91 L164 95.75 L168 100 L172 103.75 L176 107 L180 109.75 L184 112 L188 113.75 L192 115 L196 115.75 L200 116 L204 115.75 L208 115 L212 113.75 L216 112 L220 109.75 L224 107 L228 103.75 L232 100 L236 95.75 L240 91 L244 85.75 L248 80 L252 73.75 L256 67 L260 59.75 L264 52 L268 43.75 L272 35 L276 25.75 L280 16\" fill=\"none\" stroke=\"#6d28d9\" stroke-width=\"4\"/><text x=\"310\" y=\"208\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"18\" font-weight=\"700\">y = x² + 1</text></svg>"
          }
        ]
      ,
        "links": [{"lesson":"m8-factoring","note":{"vi":"Phân tích đa thức thành nhân tử ở lớp 8 giúp đưa nhiều phương trình bậc hai về dạng tích nhanh gọn.","en":"Factoring polynomials from grade 8 solves many quadratics directly."}},{"lesson":"m9-square-roots","note":{"vi":"Công thức nghiệm dùng ngay căn bậc hai của biệt thức Δ đã học ở bài trước.","en":"The quadratic formula uses the square root of the discriminant from the earlier lesson."}}]
      },
      "practice": {
        "questions": [
          {
            "id": "linear",
            "type": "mcq",
            "kind": "find-error",
            "prompt": {
              "vi": "Vì sao 0x² + 3x − 2 = 0 không phải phương trình bậc hai?",
              "en": "Why is 0x² + 3x − 2 = 0 not a quadratic?"
            },
            "explain": {
              "vi": "Khi a = 0, số hạng x² mất đi.",
              "en": "If a = 0, the x² term disappears."
            },
            "options": [
              {
                "text": {
                  "vi": "Vì a = 0",
                  "en": "The coefficient of x² is zero"
                },
                "feedback": {
                  "vi": "Khi a = 0, số hạng x² mất đi.",
                  "en": "If a = 0, the x² term disappears."
                },
                "correct": true
              },
              {
                "text": {
                  "vi": "Vì hệ số b = 3",
                  "en": "The coefficient of x is three"
                },
                "feedback": {
                  "vi": "Hệ số b có thể bằng 3 trong phương trình bậc hai.",
                  "en": "A quadratic can have b = 3."
                }
              },
              {
                "text": {
                  "vi": "Vì vế phải bằng 0",
                  "en": "The right side is zero"
                },
                "feedback": {
                  "vi": "Dạng chuẩn của phương trình bậc hai có vế phải bằng 0.",
                  "en": "A quadratic in standard form has zero on the right."
                }
              }
            ]
          },
          {
            "id": "sign",
            "type": "mcq",
            "kind": "explain",
            "prompt": {
              "vi": "Trong x² + 5x − 6 = 0, hệ số c bằng bao nhiêu?",
              "en": "In x² + 5x − 6 = 0, what is c?"
            },
            "explain": {
              "vi": "Hạng tử tự do gồm cả dấu trừ đứng trước.",
              "en": "The constant term includes the minus sign."
            },
            "options": [
              {
                "text": {
                  "vi": "c = −6",
                  "en": "−6"
                },
                "feedback": {
                  "vi": "Hạng tử tự do gồm cả dấu trừ đứng trước.",
                  "en": "The constant term includes the minus sign."
                },
                "correct": true
              },
              {
                "text": {
                  "vi": "c = 6",
                  "en": "6"
                },
                "feedback": {
                  "vi": "Cần giữ dấu trừ trước 6.",
                  "en": "Keep the minus sign before 6."
                }
              },
              {
                "text": {
                  "vi": "c = 5",
                  "en": "5"
                },
                "feedback": {
                  "vi": "Số 5 là hệ số b của x.",
                  "en": "The number 5 is b, the coefficient of x."
                }
              }
            ]
          },
          {
            "id": "negative",
            "type": "mcq",
            "kind": "what-if",
            "prompt": {
              "vi": "Nếu Δ đổi từ dương sang âm thì số nghiệm thực thay đổi thế nào?",
              "en": "If the discriminant goes from positive to negative, how does the number of real roots change?"
            },
            "explain": {
              "vi": "Δ âm không có căn bậc hai thực.",
              "en": "A negative discriminant has no real square root."
            },
            "options": [
              {
                "text": {
                  "vi": "Từ hai xuống không",
                  "en": "From two to zero"
                },
                "feedback": {
                  "vi": "Δ âm không có căn bậc hai thực.",
                  "en": "A negative discriminant has no real square root."
                },
                "correct": true
              },
              {
                "text": {
                  "vi": "Từ hai xuống còn một",
                  "en": "From two to one"
                },
                "feedback": {
                  "vi": "Chỉ Δ bằng 0 mới cho một nghiệm kép.",
                  "en": "One repeated root occurs only when the discriminant is zero."
                }
              },
              {
                "text": {
                  "vi": "Vẫn có hai nghiệm",
                  "en": "It stays at two"
                },
                "feedback": {
                  "vi": "Hai nghiệm phân biệt cần Δ dương.",
                  "en": "Two distinct real roots require a positive discriminant."
                }
              }
            ]
          },
          {
            "id": "repeat",
            "type": "mcq",
            "kind": "explain",
            "prompt": {
              "vi": "Vì sao khi Δ = 0, hai dấu ± cho cùng kết quả?",
              "en": "Why do the two signs give the same value when the discriminant is zero?"
            },
            "explain": {
              "vi": "Căn bậc hai của 0 bằng 0 nên hai giá trị trùng nhau.",
              "en": "The square root of zero is zero, so both values coincide."
            },
            "options": [
              {
                "text": {
                  "vi": "Cộng hay trừ 0 như nhau",
                  "en": "Adding or subtracting zero is the same"
                },
                "feedback": {
                  "vi": "Căn bậc hai của 0 bằng 0 nên hai giá trị trùng nhau.",
                  "en": "The square root of zero is zero, so both values coincide."
                },
                "correct": true
              },
              {
                "text": {
                  "vi": "Vì b bằng 0 với mọi phương trình",
                  "en": "Because b is always zero"
                },
                "feedback": {
                  "vi": "Ví dụ x² − 2x + 1 = 0 có b khác 0 dù Δ = 0.",
                  "en": "For example, x² − 2x + 1 = 0 has nonzero b and a zero discriminant."
                }
              },
              {
                "text": {
                  "vi": "Vì a bằng 1 với mọi phương trình",
                  "en": "Because a is always one"
                },
                "feedback": {
                  "vi": "Hệ số a có thể là bất kì số nào khác 0.",
                  "en": "The coefficient a may be any nonzero number."
                }
              }
            ]
          }
        ]
      },
      "apply": {
        "intro": {
          "vi": "Con thử dùng điều vừa học trong các tình huống sau.",
          "en": "Use what you learned in these situations."
        },
        "questions": [
          {
            "id": "garden",
            "type": "mcq",
            "kind": "connect",
            "figure": { "svg": "<svg viewBox=\"0 0 400 421\" role=\"img\" aria-label=\"Sơ đồ nối diện tích hình chữ nhật với phương trình bậc hai\"><rect x=\"14\" y=\"14\" width=\"372\" height=\"189\" rx=\"12\" fill=\"#EFF6FF\" stroke=\"#2563EB\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"48\" font-size=\"22\">Hình chữ nhật (Lớp 8)</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"71\" font-size=\"18\">Rectangle area (Gr 8)</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#1E3A8A\" font-weight=\"700\" y=\"105\" font-size=\"24\">rộng x, dài x + 3</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#1E3A8A\" font-weight=\"700\" y=\"130\" font-size=\"19\">width x, length x + 3</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"162\" font-size=\"22\">Diện tích = dài × rộng</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"185\" font-size=\"18\">Area = length × width</text></g><path d=\"M200,209 L200,237 M193,228 L200,237 L207,228\" fill=\"none\" stroke=\"#64748B\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"14\" y=\"243\" width=\"372\" height=\"164\" rx=\"12\" fill=\"#ECFDF5\" stroke=\"#059669\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"277\" font-size=\"22\">Phương trình bậc hai</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"300\" font-size=\"18\">Quadratic equation</text></g><text x=\"200\" text-anchor=\"middle\" fill=\"#065F46\" font-weight=\"700\" y=\"334\" font-size=\"24\">x(x + 3) = 28</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"366\" font-size=\"22\">x² + 3x − 28 = 0 (chọn x &gt; 0)</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"389\" font-size=\"18\">x² + 3x − 28 = 0 (pick x &gt; 0)</text></g></svg>", "alt": {"vi":"Diện tích mảnh vườn tạo ra phương trình bậc hai x² + 3x − 28 = 0; giải và chọn nghiệm dương.","en":"The garden area gives the quadratic x² + 3x − 28 = 0; solve and keep the positive root."} },
            "prompt": {
              "vi": "Vườn dài hơn rộng 3 m, diện tích 28 m². Nếu x là chiều rộng thì x bằng bao nhiêu?",
              "en": "A garden is 3 m longer than it is wide and has area 28 m². What is its width x?"
            },
            "explain": {
              "vi": "x(x + 3) = 28 cho nghiệm 4 và −7. Chiều rộng phải dương.",
              "en": "The equation x(x + 3) = 28 gives 4 and −7. The width must be positive."
            },
            "options": [
              {
                "text": {
                  "vi": "4 m",
                  "en": "4 m"
                },
                "feedback": {
                  "vi": "x(x + 3) = 28 cho nghiệm 4 và −7. Chiều rộng phải dương.",
                  "en": "The equation x(x + 3) = 28 gives 4 and −7. The width must be positive."
                },
                "correct": true
              },
              {
                "text": {
                  "vi": "7 m",
                  "en": "7 m"
                },
                "feedback": {
                  "vi": "7 m là chiều dài, vì 4 + 3 = 7.",
                  "en": "The length is 7 m, because 4 + 3 = 7."
                }
              },
              {
                "text": {
                  "vi": "−7 m",
                  "en": "−7 m"
                },
                "feedback": {
                  "vi": "−7 là nghiệm phương trình nhưng không thể là độ dài.",
                  "en": "−7 solves the equation but cannot be a length."
                }
              }
            ]
          },
          {
            "id": "roots",
            "type": "mcq",
            "kind": "compute",
            "prompt": {
              "vi": "Phương trình x² − 5x + 6 = 0 có hai nghiệm nào?",
              "en": "What are the roots of x² − 5x + 6 = 0?"
            },
            "explain": {
              "vi": "Δ = 25 − 24 = 1, nên x = (5 ± 1)/2.",
              "en": "The discriminant is 25 − 24 = 1, so x = (5 ± 1)/2."
            },
            "options": [
              {
                "text": {
                  "vi": "2 và 3",
                  "en": "2 and 3"
                },
                "feedback": {
                  "vi": "Δ = 25 − 24 = 1, nên x = (5 ± 1)/2.",
                  "en": "The discriminant is 25 − 24 = 1, so x = (5 ± 1)/2."
                },
                "correct": true
              },
              {
                "text": {
                  "vi": "−2 và −3",
                  "en": "−2 and −3"
                },
                "feedback": {
                  "vi": "Công thức cần −b = 5.",
                  "en": "The formula uses −b = 5."
                }
              },
              {
                "text": {
                  "vi": "4 và 6",
                  "en": "4 and 6"
                },
                "feedback": {
                  "vi": "Chia cả tử số cho 2a = 2.",
                  "en": "Divide the whole numerator by 2a = 2."
                }
              }
            ]
          }
        ]
      },
      "review": {
        "cards": [
          {
            "id": "form",
            "front": {
              "vi": "Dạng chuẩn của phương trình bậc hai là gì?",
              "en": "What is the standard form of a quadratic equation?"
            },
            "back": {
              "vi": "ax² + bx + c = 0 với a khác 0.",
              "en": "ax² + bx + c = 0 with nonzero a."
            }
          },
          {
            "id": "delta",
            "front": {
              "vi": "Tính biệt thức thế nào?",
              "en": "How do you calculate the discriminant?"
            },
            "back": {
              "vi": "Tính Δ = b² − 4ac.",
              "en": "Calculate Δ = b² − 4ac."
            }
          },
          {
            "id": "pos",
            "front": {
              "vi": "Δ dương cho mấy nghiệm thực?",
              "en": "How many real roots when Δ is positive?"
            },
            "back": {
              "vi": "Hai nghiệm phân biệt.",
              "en": "Two distinct real roots."
            }
          },
          {
            "id": "zero",
            "front": {
              "vi": "Khi Δ bằng 0, nghiệm là gì?",
              "en": "What is the root when Δ is zero?"
            },
            "back": {
              "vi": "Nghiệm kép x = −b/(2a).",
              "en": "The repeated root is x = −b/(2a)."
            }
          },
          {
            "id": "neg",
            "front": {
              "vi": "Vì sao Δ âm thì vô nghiệm thực?",
              "en": "Why are there no real roots when Δ is negative?"
            },
            "back": {
              "vi": "Số âm không có căn bậc hai thực.",
              "en": "A negative number has no real square root."
            }
          }
        ]
      }
    }
  });
})(typeof window === 'undefined' ? globalThis : window);
