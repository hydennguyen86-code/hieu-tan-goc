/* Lesson: m7-theorems — Định lí và chứng minh định lí (Toán 7 tập một · Chương III Bài 11) */
(function () {
  var card = KL.svg.card;
  var t = KL.svg.t;

  function figHook() {
    return card(
      '<rect x="10" y="10" width="380" height="184" rx="14" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/>' +
      '<line x1="34" y1="62" x2="188" y2="62" stroke="#1d4ed8" stroke-width="3"/>' +
      '<line x1="34" y1="138" x2="188" y2="138" stroke="#1d4ed8" stroke-width="3"/>' +
      '<line x1="112" y1="28" x2="112" y2="170" stroke="#dc2626" stroke-width="3"/>' +
      '<polyline points="112,76 126,76 126,62" fill="none" stroke="#16a34a" stroke-width="2.5"/>' +
      '<polyline points="112,152 126,152 126,138" fill="none" stroke="#16a34a" stroke-width="2.5"/>' +
      '<text x="40" y="54" font-size="22" font-weight="800" fill="#1d4ed8">a</text>' +
      '<text x="40" y="130" font-size="22" font-weight="800" fill="#1d4ed8">b</text>' +
      '<text x="122" y="42" font-size="22" font-weight="800" fill="#dc2626">c</text>' +
      '<rect x="210" y="34" width="164" height="132" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>' +
      '<line x1="210" y1="100" x2="374" y2="100" stroke="#2563eb" stroke-width="2"/>' +
      '<line x1="262" y1="34" x2="262" y2="166" stroke="#2563eb" stroke-width="2"/>' +
      t(236, 74, 'GT', 'GT', { size: 22, weight: 800, fill: '#1e3a8a', anchor: 'middle' }) +
      t(236, 140, 'KL', 'KL', { size: 22, weight: 800, fill: '#15803d', anchor: 'middle' }) +
      '<text x="272" y="64" font-size="19" font-weight="700" fill="#0f172a">a // b</text>' +
      '<text x="272" y="88" font-size="19" font-weight="700" fill="#0f172a">c ⊥ a</text>' +
      '<text x="272" y="140" font-size="20" font-weight="800" fill="#15803d">c ⊥ b</text>',
      204
    );
  }

  function figChainIfThen() {
    return card(
      '<rect x="12" y="12" width="376" height="156" rx="14" fill="#eff6ff" stroke="#60a5fa" stroke-width="2"/>' +
      '<rect x="24" y="42" width="148" height="96" rx="10" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>' +
      t(98, 86, 'NẾU (GT)', 'IF (GIVEN)', { size: 22, weight: 800, fill: '#1d4ed8', anchor: 'middle' }) +
      '<polygon points="184,90 216,74 216,106" fill="#16a34a" transform="rotate(180 200 90)"/>' +
      '<rect x="228" y="42" width="148" height="96" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>' +
      t(302, 86, 'THÌ (KL)', 'THEN (PROVE)', { size: 20, weight: 800, fill: '#15803d', anchor: 'middle' }),
      180
    );
  }

  function figChainProof() {
    return card(
      '<rect x="12" y="12" width="376" height="156" rx="14" fill="#f0fdf4" stroke="#16a34a" stroke-width="2"/>' +
      '<rect x="22" y="46" width="96" height="88" rx="10" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>' +
      t(70, 88, 'GT', 'GIVEN', { size: 22, weight: 800, fill: '#1d4ed8', anchor: 'middle' }) +
      '<line x1="118" y1="90" x2="146" y2="90" stroke="#0f172a" stroke-width="3"/>' +
      '<rect x="146" y="46" width="108" height="88" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>' +
      t(200, 88, 'SUY LUẬN', 'LOGIC', { size: 20, weight: 800, fill: '#92400e', anchor: 'middle' }) +
      '<line x1="254" y1="90" x2="282" y2="90" stroke="#0f172a" stroke-width="3"/>' +
      '<rect x="282" y="46" width="96" height="88" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>' +
      t(330, 88, 'KL', 'QED', { size: 22, weight: 800, fill: '#166534', anchor: 'middle' }),
      180
    );
  }

  function figChainConverse() {
    return card(
      '<rect x="12" y="12" width="376" height="156" rx="14" fill="#fef2f2" stroke="#ef4444" stroke-width="2"/>' +
      '<polyline points="72,62 42,114 102,114" fill="none" stroke="#1d4ed8" stroke-width="3.5"/>' +
      '<polyline points="196,62 166,114 226,114" fill="none" stroke="#1d4ed8" stroke-width="3.5"/>' +
      '<text x="72" y="106" font-size="18" font-weight="800" fill="#1d4ed8">60°</text>' +
      '<text x="196" y="106" font-size="18" font-weight="800" fill="#1d4ed8">60°</text>' +
      t(308, 86, 'KHÔNG ĐỐI', 'NOT VERT.', { size: 20, weight: 800, fill: '#dc2626', anchor: 'middle' }),
      180
    );
  }

  function figSummary() {
    return card(
      '<rect x="10" y="10" width="380" height="236" rx="14" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/>' +
      '<rect x="22" y="28" width="110" height="122" rx="10" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>' +
      t(77, 84, 'GT (NẾU)', 'GIVEN (IF)', { size: 20, weight: 800, fill: '#1d4ed8', anchor: 'middle' }) +
      '<rect x="145" y="28" width="110" height="122" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>' +
      t(200, 84, 'LẬP LUẬN', 'PROOF', { size: 20, weight: 800, fill: '#92400e', anchor: 'middle' }) +
      '<rect x="268" y="28" width="110" height="122" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>' +
      t(323, 84, 'KL (THÌ)', 'PROVE', { size: 20, weight: 800, fill: '#15803d', anchor: 'middle' }) +
      t(200, 198, 'ĐÚNG CHO MỌI HÌNH', 'PROVEN FOR ALL CASES', { size: 22, weight: 800, fill: '#0f172a', anchor: 'middle' }),
      256
    );
  }

  function figConnectParallel() {
    return card(
      '<rect x="14" y="14" width="372" height="162" rx="14" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>' +
      '<line x1="42" y1="62" x2="210" y2="62" stroke="#1d4ed8" stroke-width="3"/>' +
      '<line x1="42" y1="132" x2="210" y2="132" stroke="#1d4ed8" stroke-width="3"/>' +
      '<line x1="126" y1="30" x2="126" y2="162" stroke="#dc2626" stroke-width="3"/>' +
      '<polyline points="126,76 140,76 140,62" fill="none" stroke="#16a34a" stroke-width="2.5"/>' +
      '<polyline points="126,146 140,146 140,132" fill="none" stroke="#16a34a" stroke-width="2.5"/>' +
      '<text x="50" y="54" font-size="22" font-weight="800" fill="#1d4ed8">a</text>' +
      '<text x="50" y="124" font-size="22" font-weight="800" fill="#1d4ed8">b</text>' +
      '<text x="136" y="44" font-size="22" font-weight="800" fill="#dc2626">c</text>' +
      '<text x="300" y="82" text-anchor="middle" font-size="22" font-weight="800" fill="#0f172a">a ⊥ c, b ⊥ c</text>' +
      '<text x="300" y="124" text-anchor="middle" font-size="22" font-weight="800" fill="#15803d">⇒ a // b</text>',
      190
    );
  }

  function figConnectAngles() {
    return card(
      '<rect x="14" y="14" width="372" height="176" rx="14" fill="#fefce8" stroke="#ca8a04" stroke-width="2"/>' +
      '<line x1="36" y1="134" x2="214" y2="134" stroke="#1d4ed8" stroke-width="3"/>' +
      '<line x1="125" y1="134" x2="125" y2="48" stroke="#dc2626" stroke-width="3"/>' +
      '<polyline points="125,120 139,120 139,134" fill="none" stroke="#16a34a" stroke-width="2.5"/>' +
      '<text x="40" y="158" font-size="20" font-weight="800" fill="#0f172a">x</text>' +
      '<text x="119" y="160" font-size="20" font-weight="800" fill="#0f172a">O</text>' +
      '<text x="200" y="158" font-size="20" font-weight="800" fill="#0f172a">z</text>' +
      '<text x="134" y="60" font-size="20" font-weight="800" fill="#dc2626">y</text>' +
      t(300, 68, 'KỀ BÙ', 'LINEAR PAIR', { size: 20, weight: 800, fill: '#92400e', anchor: 'middle' }) +
      t(300, 134, 'MỖI GÓC 90°', 'EACH 90°', { size: 20, weight: 800, fill: '#15803d', anchor: 'middle' }),
      204
    );
  }

KL.registerLesson({
  "id": "m7-theorems",
  "version": 2,
  "minutes": 30,
  "summary": {
    "vi": "Đo 100 hình vẽ đều thấy đúng, vì sao toán học vẫn đòi một bản chứng minh?",
    "en": "If measuring 100 drawings checks out, why does maths still require a logical proof?"
  },
  "terms": [
    {
      "vi": "Định lí",
      "en": "Theorem",
      "note": {
        "vi": "Một khẳng định đúng được suy ra từ những khẳng định đúng đã biết.",
        "en": "A true statement deduced from previously established true statements."
      }
    },
    {
      "vi": "Giả thiết (GT)",
      "en": "Hypothesis (Given)",
      "note": {
        "vi": "Điều đề bài cho trước, thường nằm sau từ \"nếu\".",
        "en": "What is given as true, typically following \"if\"."
      }
    },
    {
      "vi": "Kết luận (KL)",
      "en": "Conclusion (Prove)",
      "note": {
        "vi": "Điều cần suy ra, thường nằm sau từ \"thì\".",
        "en": "What must be deduced, typically following \"then\"."
      }
    },
    {
      "vi": "Chứng minh định lí",
      "en": "Proving a theorem",
      "note": {
        "vi": "Dùng lập luận chặt chẽ từ GT và kiến thức đã biết để suy ra KL.",
        "en": "Using logical steps from the given facts and known rules to reach the conclusion."
      }
    },
    {
      "vi": "Phản ví dụ",
      "en": "Counterexample",
      "note": {
        "vi": "Một trường hợp cụ thể thoả mãn giả thiết nhưng sai kết luận, đủ để bác bỏ khẳng định.",
        "en": "A single case satisfying the hypothesis where the conclusion fails, disproving the claim."
      }
    }
  ],
  "videos": [
    {
      "kind": "video",
      "lang": "vi",
      "source": "VietJack THPT Official",
      "verified": "2026-12-16",
      "title": {
        "vi": "Giả thiết, kết luận và chứng minh định lí",
        "en": "Hypothesis, conclusion and proving a theorem"
      },
      "url": "https://www.youtube.com/watch?v=pkZ2RNlLCKI"
    },
    {
      "kind": "video",
      "lang": "vi",
      "source": "THẦY LIÊM",
      "verified": "2026-12-16",
      "title": {
        "vi": "Luyện viết GT, KL và chứng minh",
        "en": "Practice writing GT, KL and proofs"
      },
      "url": "https://www.youtube.com/watch?v=kgsHIL5BbQU"
    },
    {
      "kind": "video",
      "lang": "vi",
      "source": "Thầy An",
      "verified": "2026-12-16",
      "title": {
        "vi": "Định lí là gì và cách suy luận",
        "en": "What a theorem is and how to reason"
      },
      "url": "https://www.youtube.com/watch?v=6RnN_yJF8Ys"
    },
    {
      "kind": "search",
      "lang": "en",
      "source": "YouTube",
      "title": {
        "vi": "Định lí và lập luận hình học (EN)",
        "en": "Intro to geometric proofs and theorems"
      },
      "url": "https://www.youtube.com/results?search_query=introduction+to+geometric+proofs+middle+school"
    },
    {
      "kind": "search",
      "lang": "en",
      "source": "YouTube",
      "title": {
        "vi": "Mệnh đề Nếu - Thì và phản ví dụ (EN)",
        "en": "If-then statements and counterexamples"
      },
      "url": "https://www.youtube.com/results?search_query=if+then+statements+and+counterexamples+geometry"
    }
  ],
  "steps": {
    "hook": {
      "scenario": {
        "vi": "Con vẽ hai đường thẳng song song a // b và kẻ đường thẳng c vuông góc với a. Con dùng thước đo góc và thấy c cũng vuông góc với b. Dù đo 50 hình nữa đều ra 90°, cô giáo vẫn hỏi: \"Làm sao chắc chắn đúng cho mọi hình?\"",
        "en": "You draw parallel lines a // b and line c perpendicular to a. Measuring shows c is also perpendicular to b. Even after 50 drawings, your teacher asks: \"How do we know it holds for every case?\""
      },
      "figure": {
        "svg": figHook(),
        "alt": {
          "vi": "Hai đường thẳng song song a và b bị đường thẳng c cắt vuông góc, kèm bảng giả thiết GT và kết luận KL",
          "en": "Parallel lines a and b cut perpendicularly by c alongside a Given-Prove table"
        }
      },
      "prompt": {
        "vi": "Vì sao đo bằng thước trên nhiều hình vẽ vẫn không thay thế được chứng minh định lí?",
        "en": "Why can measuring many drawings never replace proving a theorem?"
      },
      "options": [
        {
          "text": {
            "vi": "Đo chỉ thử được ít hình và có sai số; chứng minh đảm bảo đúng cho mọi hình.",
            "en": "Measuring tests finite cases with error; a proof holds for every drawing."
          }
        },
        {
          "text": {
            "vi": "Đo 50 hình là chưa đủ; cần đo tối thiểu 100 hình khác nhau để khẳng định.",
            "en": "Measuring 50 drawings is too few; you need at least 100 cases to be sure."
          }
        },
        {
          "text": {
            "vi": "Đo bằng thước đã đủ chặt chẽ, nhưng viết thêm lời giải để bài trông dài hơn.",
            "en": "Ruler measurements already prove it; written steps just make work look longer."
          }
        }
      ],
      "answer": 0,
      "reveal": {
        "vi": "Định lí là khẳng định được suy ra bằng lập luận chặt chẽ từ giả thiết (GT) và các điều đúng đã biết, nên đúng cho mọi trường hợp.",
        "en": "A theorem is deduced logically from its hypothesis and known truths, so it holds universally."
      }
    },
    "explore": {
      "intro": {
        "vi": "Con hãy sắp xếp lại các bước chứng minh theo đúng trình tự logic và chọn lí do phù hợp cho từng bước của hai định lí sau.",
        "en": "Reorder the proof steps into a valid chain and choose the matching reason for each step in both theorems."
      },
      "widget": "m7-theorems/proof-order",
      "tasks": [
        {
          "id": "t-order1",
          "auto": true,
          "text": {
            "vi": "Xếp đúng thứ tự 4 bước chứng minh Định lí 1",
            "en": "Order all 4 proof steps of Theorem 1 correctly"
          }
        },
        {
          "id": "t-reason1",
          "auto": true,
          "text": {
            "vi": "Chọn đúng lí do (vì ... nên ...) cho cả 4 bước của Định lí 1",
            "en": "Pick valid justifications for all 4 steps of Theorem 1"
          }
        },
        {
          "id": "t-thm2",
          "auto": true,
          "text": {
            "vi": "Hoàn thành đúng cả thứ tự và lí do cho Định lí 2",
            "en": "Complete both step order and reasons for Theorem 2"
          }
        }
      ]
    },
    "why": {
      "blocks": [
        {
          "type": "text",
          "text": {
            "vi": "Mỗi định lí thường viết dạng \"Nếu [GT] thì [KL]\". Ta vẽ hình, tóm tắt GT–KL bằng kí hiệu rồi lập luận từng bước.",
            "en": "A theorem often takes the form \"If [Given], then [Conclusion]\". We sketch it, write Given–Prove, and deduce step by step."
          }
        },
        {
          "type": "chain",
          "title": {
            "vi": "Cấu trúc định lí và lập luận chứng minh",
            "en": "Theorem structure and proof logic"
          },
          "items": [
            {
              "svg": figChainIfThen(),
              "alt": {
                "vi": "Sơ đồ Nếu giả thiết thì kết luận",
                "en": "If hypothesis then conclusion diagram"
              },
              "text": {
                "vi": "Phần sau \"nếu\" là giả thiết (GT); sau \"thì\" là kết luận (KL).",
                "en": "After \"if\" is the hypothesis (Given); after \"then\" is the conclusion."
              }
            },
            {
              "svg": figChainProof(),
              "alt": {
                "vi": "Chuỗi từ giả thiết qua suy luận logic tới kết luận",
                "en": "Chain from given through logical reasoning to conclusion"
              },
              "text": {
                "vi": "Chứng minh đi từ GT và điều đúng đã biết, không giả sử ngược từ KL.",
                "en": "A proof moves from Given and known truths, never assuming the conclusion."
              }
            },
            {
              "svg": figChainConverse(),
              "alt": {
                "vi": "Hai góc 60 độ bằng nhau nhưng không đối đỉnh làm phản ví dụ",
                "en": "Two equal 60 degree angles that are not vertical as a counterexample"
              },
              "text": {
                "vi": "Đổi chỗ GT và KL chưa chắc đúng; chỉ cần 1 phản ví dụ để bác bỏ.",
                "en": "Swapping Given and Conclusion may fail; 1 counterexample disproves it."
              }
            }
          ]
        },
        {
          "type": "callout",
          "kind": "tip",
          "text": {
            "vi": "Mẹo tránh mất điểm: Mỗi bước chứng minh đều cần kèm căn cứ rõ ràng (theo GT, hai góc đồng vị, hai góc kề bù, định nghĩa vuông góc...).",
            "en": "Key habit: Every proof step needs a clear justification (Given, corresponding angles, linear pair, definition of perpendicular)."
          }
        },
        {
          "type": "check",
          "question": {
            "id": "m7th-c1",
            "type": "mcq",
            "kind": "explain",
            "prompt": {
              "vi": "Cho định lí: \"Nếu hai góc kề bù bằng nhau thì mỗi góc là một góc vuông.\" Giả thiết (GT) của định lí là gì?",
              "en": "Given the theorem: \"If two angles in a linear pair are equal, then each is a right angle.\" What is the hypothesis?"
            },
            "options": [
              {
                "text": {
                  "vi": "Mỗi góc là một góc vuông bằng 90°.",
                  "en": "Each angle is a right angle equal to 90°."
                },
                "feedback": {
                  "vi": "Đó là phần sau từ \"thì\", tức là kết luận (KL), không phải giả thiết.",
                  "en": "That follows \"then\", so it is the conclusion, not the hypothesis."
                },
                "correct": false
              },
              {
                "text": {
                  "vi": "Hai góc nằm ở vị trí kề bù và bằng nhau.",
                  "en": "Two angles form a linear pair and are equal."
                },
                "feedback": {
                  "vi": "Phần nằm giữa \"nếu\" và \"thì\" chính là giả thiết (GT) đề bài cho trước.",
                  "en": "The condition between \"if\" and \"then\" is the hypothesis."
                },
                "correct": true
              },
              {
                "text": {
                  "vi": "Tổng số đo hai góc bất kì luôn bằng 180°.",
                  "en": "The sum of any two angles always equals 180°."
                },
                "feedback": {
                  "vi": "Chỉ hai góc kề bù (hoặc bù nhau) mới có tổng 180°, không phải hai góc bất kì.",
                  "en": "Only supplementary or linear-pair angles sum to 180°, not any two angles."
                },
                "correct": false
              }
            ],
            "explain": {
              "vi": "Phần nằm giữa \"nếu\" và \"thì\" chính là giả thiết (GT) đề bài cho trước.",
              "en": "The condition between \"if\" and \"then\" is the hypothesis."
            }
          }
        }
      ]
    },
    "summary": {
      "figure": {
        "svg": figSummary(),
        "alt": {
          "vi": "Tóm tắt cấu trúc định lí: Giả thiết GT, Lập luận vì... nên..., và Kết luận KL",
          "en": "Summary of theorem structure: Given, Logical proof steps, and Conclusion"
        }
      },
      "links": [
        {
          "lesson": "m7-parallel",
          "note": {
            "vi": "Các tính chất và dấu hiệu nhận biết hai đường thẳng song song là căn cứ quan trọng nhất trong chứng minh hình học Chương III.",
            "en": "Parallel line properties and tests supply key justifications for Chapter III proofs."
          }
        },
        {
          "lesson": "m7-angles",
          "note": {
            "vi": "Tính chất hai góc kề bù, hai góc đối đỉnh và tia phân giác được dùng trực tiếp để lập luận chứng minh định lí.",
            "en": "Linear pairs, vertical angles, and angle bisectors are direct building blocks in proofs."
          }
        }
      ],
      "keyPoints": [
        {
          "svg": figChainIfThen(),
          "alt": {
            "vi": "Giả thiết và kết luận",
            "en": "Hypothesis and conclusion"
          },
          "text": {
            "vi": "GT sau \"nếu\", KL sau \"thì\".",
            "en": "Given after \"if\", Prove after \"then\"."
          }
        },
        {
          "svg": figChainProof(),
          "alt": {
            "vi": "Suy luận từng bước",
            "en": "Step-by-step proof"
          },
          "text": {
            "vi": "Mỗi bước chứng minh cần căn cứ rõ.",
            "en": "Every proof step needs a reason."
          }
        },
        {
          "svg": figChainConverse(),
          "alt": {
            "vi": "Phản ví dụ",
            "en": "Counterexample"
          },
          "text": {
            "vi": "Đảo GT–KL có thể sai; thử phản ví dụ.",
            "en": "Converses can fail; test a counterexample."
          }
        }
      ]
    },
    "practice": {
      "questions": [
        {
          "id": "m7th-p1",
          "type": "mcq",
          "kind": "explain",
          "prompt": {
            "vi": "Phát biểu lại khẳng định \"Hai góc đối đỉnh thì bằng nhau\" dưới dạng \"Nếu ... thì ...\" và chỉ đúng GT, KL.",
            "en": "Rewrite \"Vertical angles are equal\" in \"If ... then ...\" form and identify Given and Prove."
          },
          "options": [
            {
              "text": {
                "vi": "Nếu hai góc đối đỉnh thì chúng bằng nhau (GT: đối đỉnh; KL: bằng nhau).",
                "en": "If two angles are vertical, then they are equal (Given: vertical; Prove: equal)."
              },
              "feedback": {
                "vi": "Tách đúng phần điều kiện cho trước (GT) và phần cần suy ra (KL).",
                "en": "This cleanly separates the given condition from the conclusion."
              },
              "correct": true
            },
            {
              "text": {
                "vi": "Nếu hai góc bằng nhau thì hai góc đó đối đỉnh (GT: hai góc bằng nhau; KL: đối đỉnh).",
                "en": "If two angles are equal, then they are vertical (Given: two equal; Prove: vertical)."
              },
              "feedback": {
                "vi": "Đây là mệnh đề đảo và nó sai (hai góc 60° rời nhau bằng nhau nhưng không đối đỉnh).",
                "en": "That is the converse, which is false (two separate 60° angles are not vertical)."
              },
              "correct": false
            },
            {
              "text": {
                "vi": "Nếu hai góc có chung đỉnh thì tổng của chúng luôn bằng 180°.",
                "en": "If two angles share a vertex, then their sum is always 180°."
              },
              "feedback": {
                "vi": "Câu này đã đổi hoàn toàn nội dung định lí và cũng không đúng.",
                "en": "This changes the theorem completely and is also false."
              },
              "correct": false
            }
          ],
          "explain": {
            "vi": "Định lí nói về tính chất của hai góc đối đỉnh, nên GT là \"hai góc đối đỉnh\" và KL là \"hai góc đó bằng nhau\".",
            "en": "The given condition is vertical angles and the conclusion is that they are equal."
          }
        },
        {
          "id": "m7th-p2",
          "type": "mcq",
          "kind": "find-error",
          "prompt": {
            "vi": "Để chứng minh định lí \"a // b và c ⊥ a ⇒ c ⊥ b\", Hải viết: \"Vì c ⊥ b nên góc B1 là góc vuông, vậy c ⊥ b.\" Lập luận của Hải mắc lỗi gì?",
            "en": "To prove \"a // b and c ⊥ a ⇒ c ⊥ b\", Hai writes: \"Since c ⊥ b, angle B1 is a right angle, so c ⊥ b.\" What error did Hai make?"
          },
          "options": [
            {
              "text": {
                "vi": "Hải nhầm tên gọi góc vuông, phải viết là góc bẹt.",
                "en": "Hai confused a right angle with a straight angle."
              },
              "feedback": {
                "vi": "Gọi là góc vuông không sai; con hãy xem Hải đã bắt đầu chứng minh từ giả thiết hay từ đâu.",
                "en": "Calling it a right angle is fine; check whether Hai started the proof from the hypothesis or from elsewhere."
              },
              "correct": false
            },
            {
              "text": {
                "vi": "Hải lấy chính kết luận c ⊥ b làm căn cứ (lập luận vòng tròn).",
                "en": "Hai used the conclusion c ⊥ b as a given (circular reasoning)."
              },
              "feedback": {
                "vi": "Trong chứng minh chỉ được xuất phát từ GT (a // b và c ⊥ a), không bao giờ dùng KL chưa chứng minh.",
                "en": "A valid proof must start only from the Given facts, never from what is to be proved."
              },
              "correct": true
            },
            {
              "text": {
                "vi": "Hải quên vẽ thêm một đường thẳng thứ tư d cắt cả ba đường thẳng trên.",
                "en": "Hai forgot to draw a fourth line d intersecting all three lines."
              },
              "feedback": {
                "vi": "Không cần vẽ thêm đường phụ; chỉ cần dùng GT (c ⊥ a ⇒ góc A1 là góc vuông) và góc đồng vị do a // b.",
                "en": "No extra line is needed; use c ⊥ a and corresponding angles from a // b."
              },
              "correct": false
            }
          ],
          "explain": {
            "vi": "Dùng chính kết luận cần chứng minh làm lí do là lỗi lập luận vòng tròn (không hợp lệ).",
            "en": "Using the conclusion to prove itself is circular reasoning and invalid."
          }
        },
        {
          "id": "m7th-p3",
          "type": "mcq",
          "kind": "what-if",
          "prompt": {
            "vi": "Nếu bỏ điều kiện \"a // b\" khỏi giả thiết của Định lí 1 (chỉ còn c ⊥ a và c cắt b), kết luận \"c ⊥ b\" có còn luôn đúng không?",
            "en": "If we drop \"a // b\" from Theorem 1 (keeping only c ⊥ a and c meets b), must \"c ⊥ b\" still hold?"
          },
          "options": [
            {
              "text": {
                "vi": "Vẫn luôn đúng vì đường thẳng c đã vuông góc với a thì sẽ vuông góc với mọi đường nó cắt.",
                "en": "Still always true because line c perpendicular to a is perpendicular to any line it meets."
              },
              "feedback": {
                "vi": "Nếu b nghiêng một góc 45° so với a, đường thẳng c cắt b tạo góc 45°, không vuông góc.",
                "en": "If b tilts 45° from a, then c meets b at 45°, not 90°."
              },
              "correct": false
            },
            {
              "text": {
                "vi": "Không còn luôn đúng; chỉ cần vẽ b nghiêng so với a là c không vuông góc với b.",
                "en": "No longer always true; tilting b relative to a gives a counterexample."
              },
              "feedback": {
                "vi": "Không có a // b thì hai góc đồng vị A1 và B1 không bắt buộc bằng nhau.",
                "en": "Without a // b, corresponding angles A1 and B1 need not be equal."
              },
              "correct": true
            },
            {
              "text": {
                "vi": "Vẫn đúng miễn là đường thẳng c được vẽ thật thẳng đứng theo mép vở.",
                "en": "Still true as long as line c is drawn straight vertically on the page."
              },
              "feedback": {
                "vi": "Hướng vẽ trên giấy không làm b song song với a hay vuông góc với c.",
                "en": "Page orientation never forces b to be perpendicular to c."
              },
              "correct": false
            }
          ],
          "explain": {
            "vi": "Mỗi điều kiện trong GT đều đóng vai trò then chốt; bỏ a // b thì bước suy ra góc B1 = A1 bị phá vỡ.",
            "en": "Each hypothesis condition matters; removing a // b breaks the corresponding-angles step."
          }
        },
        {
          "id": "m7th-p4",
          "type": "mcq",
          "kind": "compute",
          "prompt": {
            "vi": "Cho hai góc kề bù xOy và yOz có góc xOy = 50°. Gọi Om, On lần lượt là tia phân giác của xOy và yOz. Số đo góc mOn bằng bao nhiêu?",
            "en": "Given a linear pair xOy and yOz with xOy = 50°, let Om and On bisect xOy and yOz respectively. What is the measure of angle mOn?"
          },
          "options": [
            {
              "text": {
                "vi": "65°.",
                "en": "65°."
              },
              "feedback": {
                "vi": "65° mới chỉ là nửa góc yOz (130° : 2), con quên cộng thêm nửa góc xOy (25°).",
                "en": "65° is only half of yOz (130° / 2); remember to add half of xOy (25°)."
              },
              "correct": false
            },
            {
              "text": {
                "vi": "90°.",
                "en": "90°."
              },
              "feedback": {
                "vi": "mOy = 50°/2 = 25° và yOn = 130°/2 = 65°, nên mOn = 25° + 65° = 90°.",
                "en": "mOy = 25° and yOn = 65°, so mOn = 25° + 65° = 90°."
              },
              "correct": true
            },
            {
              "text": {
                "vi": "130°.",
                "en": "130°."
              },
              "feedback": {
                "vi": "130° là số đo cả góc yOz, chưa lấy tia phân giác.",
                "en": "130° is the full angle yOz before bisecting."
              },
              "correct": false
            }
          ],
          "explain": {
            "vi": "mOn = (xOy + yOz) / 2 = 180° / 2 = 90° (đúng với mọi số đo góc xOy, không chỉ riêng 50°).",
            "en": "mOn = (xOy + yOz) / 2 = 180° / 2 = 90° for any linear pair."
          }
        },
        {
          "id": "m7th-p5",
          "type": "mcq",
          "kind": "connect",
          "prompt": {
            "vi": "Kết nối bài Hai đường thẳng song song: để chứng minh định lí \"Hai đường thẳng phân biệt a, b cùng vuông góc với c thì a // b\", bước then chốt là dùng căn cứ nào?",
            "en": "Connecting to Parallel Lines: to prove \"distinct lines a, b both perpendicular to c imply a // b\", which rule is the key step?"
          },
          "options": [
            {
              "text": {
                "vi": "Chỉ ra hai góc đồng vị cùng bằng 90° nên a // b theo dấu hiệu song song.",
                "en": "Show two corresponding angles both equal 90°, so a // b by the parallel test."
              },
              "feedback": {
                "vi": "Từ a ⊥ c và b ⊥ c suy ra cặp góc đồng vị đều bằng 90°, khớp đúng dấu hiệu nhận biết hai đường thẳng song song.",
                "en": "Both perpendiculars give equal 90° corresponding angles, which triggers the parallel test."
              },
              "correct": true
            },
            {
              "text": {
                "vi": "Dùng thước kẻ đo khoảng cách giữa a và b ở hai đầu trang giấy thấy đều bằng 4 cm.",
                "en": "Measure the distance between lines a and b at both ends of the page using a ruler."
              },
              "feedback": {
                "vi": "Đo bằng thước không phải là lập luận chứng minh định lí.",
                "en": "Ruler measurement is not a deductive proof step."
              },
              "correct": false
            },
            {
              "text": {
                "vi": "Dùng tính chất hai góc đối đỉnh luôn có tổng số đo bằng 180°.",
                "en": "Use the property that vertical angles always sum to 180°."
              },
              "feedback": {
                "vi": "Hai góc đối đỉnh bằng nhau chứ không nhất thiết có tổng 180°, và không trực tiếp suy ra a // b.",
                "en": "Vertical angles are equal (not always summing to 180°) and do not directly prove a // b."
              },
              "correct": false
            }
          ],
          "explain": {
            "vi": "Định lí này suy trực tiếp từ dấu hiệu nhận biết hai đường thẳng song song: hai góc đồng vị cùng bằng 90° nên a // b.",
            "en": "Equal 90° corresponding angles directly prove a // b via the parallel lines test."
          },
          "figure": {
            "svg": figConnectParallel(),
            "alt": {
              "vi": "Hai đường thẳng phân biệt a và b cùng vuông góc với đường thẳng c nên a song song với b",
              "en": "Two distinct lines a and b both perpendicular to line c so a is parallel to b"
            }
          }
        }
      ]
    },
    "apply": {
      "intro": {
        "vi": "Con hãy vận dụng kĩ năng phân tích GT–KL, phản ví dụ và trình bày chứng minh vào các tình huống sau.",
        "en": "Apply hypothesis analysis, counterexamples, and proof writing to the scenarios below."
      },
      "questions": [
        {
          "id": "m7th-a1",
          "type": "mcq",
          "kind": "real-world",
          "prompt": {
            "vi": "Bác thợ nề căng hai sợi dây a và b sao cho cả hai cùng vuông góc với cạnh tường thẳng đứng c. Định lí nào bảo đảm hai sợi dây a và b song song với nhau mà không cần đo khoảng cách suốt chiều dài tường?",
            "en": "A mason stretches strings a and b both perpendicular to a vertical wall edge c. Which theorem guarantees a // b without measuring all along the wall?"
          },
          "options": [
            {
              "text": {
                "vi": "Hai đường thẳng phân biệt cùng vuông góc đường thứ ba thì song song.",
                "en": "Two distinct lines perpendicular to a third line are parallel."
              },
              "feedback": {
                "vi": "Nhờ định lí này, chỉ cần đảm bảo vuông góc với cạnh tường c là hai đường dây song song suốt chiều dài.",
                "en": "This theorem guarantees parallelism across the whole wall from two right angles."
              },
              "correct": true
            },
            {
              "text": {
                "vi": "Hai góc kề bù bất kì luôn có số đo bằng nhau và cùng bằng 90°.",
                "en": "Any two angles in a linear pair are always equal to 90°."
              },
              "feedback": {
                "vi": "Khẳng định này sai; hai góc kề bù có thể là 60° và 120°.",
                "en": "That claim is false; a linear pair can be 60° and 120°."
              },
              "correct": false
            },
            {
              "text": {
                "vi": "Qua một điểm nằm ngoài đường thẳng vẽ được vô số đường thẳng song song với nó.",
                "en": "Through an external point there are infinitely many parallels to a line."
              },
              "feedback": {
                "vi": "Trái với tiên đề Euclid: chỉ có duy nhất một đường thẳng song song.",
                "en": "Euclid postulate says there is only one unique parallel."
              },
              "correct": false
            }
          ],
          "explain": {
            "vi": "Định lí \"a ⊥ c, b ⊥ c (a ≠ b) ⇒ a // b\" được ứng dụng trực tiếp trong xây dựng và vẽ kĩ thuật.",
            "en": "The theorem \"a ⊥ c, b ⊥ c (a ≠ b) ⇒ a // b\" is widely used in construction and drafting."
          }
        },
        {
          "id": "m7th-a2",
          "type": "mcq",
          "kind": "connect",
          "prompt": {
            "vi": "Kết nối bài Các góc ở vị trí đặc biệt: bạn Minh phát biểu đảo lại \"Nếu hai góc bằng nhau thì hai góc đó là hai góc kề bù bằng 90°.\" Phản ví dụ nào bác bỏ câu của Minh?",
            "en": "Connecting to Special Angles: Minh claims \"If two angles are equal, they must be a 90° linear pair.\" Which counterexample disproves Minh?"
          },
          "options": [
            {
              "text": {
                "vi": "Hai góc kề bù xOy = 90° và yOz = 90° nằm trên một đường thẳng.",
                "en": "A linear pair with xOy = 90° and yOz = 90° lying on a straight line."
              },
              "feedback": {
                "vi": "Đây là trường hợp thoả mãn cả kết luận, nên không bác bỏ được câu của Minh.",
                "en": "This case satisfies the conclusion, so it is not a counterexample."
              },
              "correct": false
            },
            {
              "text": {
                "vi": "Hai góc 40° và 40° bằng nhau nhưng không phải hai góc kề bù.",
                "en": "Two angles of 40° and 40° are equal, but not a 90° linear pair."
              },
              "feedback": {
                "vi": "Chỉ cần một ví dụ thoả mãn giả thiết (bằng nhau) mà sai kết luận là đủ bác bỏ khẳng định.",
                "en": "One case meeting the hypothesis while failing the conclusion disproves the statement."
              },
              "correct": true
            },
            {
              "text": {
                "vi": "Hai góc 50° và 130° kề bù nhưng không bằng nhau.",
                "en": "Two linear-pair angles of 50° and 130° that are not equal."
              },
              "feedback": {
                "vi": "Ví dụ này không thoả mãn giả thiết \"hai góc bằng nhau\" của Minh nên không phải phản ví dụ.",
                "en": "This fails Minh hypothesis (equal angles), so it is not a valid counterexample."
              },
              "correct": false
            }
          ],
          "explain": {
            "vi": "Phản ví dụ hợp lệ phải thoả mãn đúng giả thiết (hai góc bằng nhau) nhưng làm sai kết luận (không phải 90° kề bù).",
            "en": "A valid counterexample must satisfy the hypothesis while contradicting the conclusion."
          },
          "figure": {
            "svg": figConnectAngles(),
            "alt": {
              "vi": "Hai góc kề bù xOy và yOz bằng nhau nên mỗi góc đều là góc vuông 90 độ",
              "en": "Two equal linear-pair angles xOy and yOz so each equals 90 degrees"
            }
          }
        },
        {
          "id": "m7th-a3",
          "type": "open",
          "kind": "explain",
          "prompt": {
            "vi": "Hãy viết giả thiết (GT), kết luận (KL) bằng kí hiệu và trình bày ngắn gọn chứng minh định lí: \"Nếu hai đường thẳng phân biệt a, b cùng vuông góc với đường thẳng c thì a // b.\"",
            "en": "Write Given (GT), Prove (KL) in symbols and briefly prove: \"If distinct lines a, b are both perpendicular to c, then a // b.\""
          },
          "points": [
            {
              "vi": "Viết đúng GT: a, b phân biệt, a ⊥ c tại A, b ⊥ c tại B; KL: a // b.",
              "en": "State Given: distinct a, b with a ⊥ c at A, b ⊥ c at B; Prove: a // b."
            },
            {
              "vi": "Suy ra góc A1 = 90° (vì a ⊥ c) và góc B1 = 90° (vì b ⊥ c).",
              "en": "Deduce angle A1 = 90° (a ⊥ c) and angle B1 = 90° (b ⊥ c)."
            },
            {
              "vi": "Chỉ ra A1 = B1 = 90° ở vị trí đồng vị nên suy ra a // b (dấu hiệu nhận biết).",
              "en": "Note A1 = B1 = 90° are corresponding angles, hence a // b."
            }
          ],
          "model": {
            "vi": "GT: a, b phân biệt; a ⊥ c tại A, b ⊥ c tại B. KL: a // b. Chứng minh: Vì a ⊥ c nên góc A1 = 90°. Vì b ⊥ c nên góc B1 = 90°. Suy ra góc A1 = góc B1 (= 90°). Mà A1 và B1 ở vị trí đồng vị nên a // b (dấu hiệu nhận biết hai đường thẳng song song).",
            "en": "Given: distinct a, b; a ⊥ c at A, b ⊥ c at B. Prove: a // b. Proof: Since a ⊥ c, angle A1 = 90°. Since b ⊥ c, angle B1 = 90°. Thus A1 = B1 = 90°. Because A1 and B1 are corresponding angles, a // b by the parallel lines test."
          },
          "explain": {
            "vi": "Bản chứng minh đạt chuẩn gồm đủ GT–KL rõ ràng và chuỗi suy luận có căn cứ ở mỗi bước.",
            "en": "A complete proof includes clear Given–Prove statements and justified steps."
          }
        }
      ]
    },
    "review": {
      "cards": [
        {
          "id": "m7th-r1",
          "front": {
            "vi": "Định lí là gì?",
            "en": "What is a theorem?"
          },
          "back": {
            "vi": "Một khẳng định đúng được suy ra từ những khẳng định đúng đã biết.",
            "en": "A true statement deduced from previously known true statements."
          }
        },
        {
          "id": "m7th-r2",
          "front": {
            "vi": "Cách phân biệt GT và KL trong câu \"Nếu ... thì ...\"?",
            "en": "How do you spot Given and Prove in \"If ... then ...\"?"
          },
          "back": {
            "vi": "Phần sau \"nếu\" là giả thiết (GT); phần sau \"thì\" là kết luận (KL).",
            "en": "After \"if\" is Given (hypothesis); after \"then\" is Prove (conclusion)."
          }
        },
        {
          "id": "m7th-r3",
          "front": {
            "vi": "Chứng minh định lí là làm gì?",
            "en": "What does proving a theorem mean?"
          },
          "back": {
            "vi": "Dùng lập luận logic từ GT và các điều đúng đã biết để suy ra KL.",
            "en": "Using logical steps from Given and known truths to deduce the conclusion."
          }
        },
        {
          "id": "m7th-r4",
          "front": {
            "vi": "Vì sao đo đạc không thay thế được chứng minh?",
            "en": "Why can measurement not replace proof?"
          },
          "back": {
            "vi": "Đo chỉ thử được vài hình và có sai số; chứng minh đúng cho mọi trường hợp.",
            "en": "Measurement tests finitely many cases with error; proof holds universally."
          }
        },
        {
          "id": "m7th-r5",
          "front": {
            "vi": "Phản ví dụ dùng để làm gì?",
            "en": "What is a counterexample used for?"
          },
          "back": {
            "vi": "Bác bỏ một khẳng định sai bằng 1 trường hợp thoả GT nhưng sai KL.",
            "en": "Disproving a false claim with 1 case meeting Given where Prove fails."
          }
        },
        {
          "id": "m7th-r6",
          "front": {
            "vi": "Lỗi lập luận vòng tròn trong chứng minh là gì?",
            "en": "What is circular reasoning in a proof?"
          },
          "back": {
            "vi": "Lấy chính kết luận (KL) chưa chứng minh để làm căn cứ suy ra KL.",
            "en": "Assuming the unproved conclusion itself as a reason in the proof."
          }
        }
      ]
    }
  }
});
})();
