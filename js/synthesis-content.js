/* Bilingual topic definitions with local SVG illustrations. */
window.KL.synthesisContent = [
{
  "id": "s09",
  "grade": 3,
  "course": "toan3",
  "title": {
    "vi": "Hai bạn tính tiền thừa khác cách, vì sao cùng đúng?",
    "en": "Two friends find change in different ways. Why are both right?"
  },
  "rows": [
    [
      {
        "lesson": "m3-money",
        "tone": "gold",
        "label": {
          "vi": "Tờ 20 000 đ mua hai món",
          "en": "20,000 đồng for two items"
        },
        "badge": "2 × 4 000 đ + 7 000 đ"
      }
    ],
    [
      {
        "lesson": "m3-mul-div",
        "tone": "blue",
        "label": {
          "vi": "Gộp hết tiền hàng trước",
          "en": "Add both items first"
        },
        "badge": "8 000 + 7 000 = 15 000 đ"
      },
      {
        "lesson": "m3-expressions",
        "tone": "mint",
        "label": {
          "vi": "Trừ từng món lần lượt",
          "en": "Subtract one item at a time"
        },
        "badge": "20 000 − 8 000 = 12 000 đ"
      }
    ],
    [
      {
        "lesson": "m3-expressions",
        "tone": "violet",
        "label": {
          "vi": "Cùng còn 5 000 đ tiền thừa",
          "en": "Both leave 5,000 đồng change"
        },
        "badge": "5 000 đ"
      }
    ]
  ],
  "captions": [
    [
      {
        "vi": "Nhân tiền sữa rồi cộng tiền bút màu",
        "en": "Multiply milk price then add crayons"
      },
      {
        "vi": "Trả tiền sữa trước rồi giữ phần còn lại",
        "en": "Pay for milk first and keep the rest"
      }
    ],
    [
      {
        "vi": "Lấy 20 000 đ trừ tổng tiền hàng",
        "en": "Subtract the combined bill from 20,000 đồng"
      },
      {
        "vi": "Lấy 12 000 đ trừ tiếp tiền bút màu",
        "en": "Subtract the crayons from 12,000 đồng"
      }
    ]
  ],
  "note": {
    "vi": "Đây là hóa đơn ví dụ gồm 2 hộp sữa giá 4 000 đ một hộp và 1 hộp bút màu 7 000 đ. Cả hai cách đều bớt đi đúng 15 000 đ từ 20 000 đ nên cho cùng tiền thừa 5 000 đ. Khi viết một biểu thức gộp, cần đặt ngoặc ở (8 000 + 7 000).",
    "en": "This example bill has 2 milk cartons at 4,000 đồng each and 1 box of crayons for 7,000 đồng. Both ways remove 15,000 đồng from 20,000 đồng and leave 5,000 đồng. In one combined expression, keep parentheses around (8,000 + 7,000)."
  },
  "check": {
    "question": {
      "vi": "An viết 20 000 − 8 000 + 7 000 mà quên dấu ngoặc. Kết quả đó có bằng tiền thừa không?",
      "en": "An writes 20,000 − 8,000 + 7,000 without parentheses. Does that give the right change?"
    },
    "choices": [
      {
        "vi": "Bằng, vì vẫn đủ tiền hai món",
        "en": "Yes, both item prices are there"
      },
      {
        "vi": "Không, vì phép tính cộng thêm 7 000 đ",
        "en": "No, it adds 7,000 đồng instead of subtracting it"
      }
    ],
    "correct": 1,
    "why": {
      "vi": "Không có ngoặc, ta tính từ trái sang phải được 20 000 − 8 000 = 12 000 rồi cộng 7 000 thành 19 000 đ. Lỗi dễ nhầm là tưởng dấu trừ đứng trước 8 000 tự áp dụng cho cả 7 000.",
      "en": "Without parentheses, left-to-right order gives 12,000 + 7,000 = 19,000 đồng. The common mistake is assuming the minus sign before 8,000 also subtracts 7,000."
    }
  },
  "art": {
    "1-0": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  <rect x=\"10\" y=\"8\" width=\"80\" height=\"12\" rx=\"3\" fill=\"#fde6b4\" stroke=\"#b66b12\" stroke-width=\"1.6\"/>\n  <rect x=\"10\" y=\"34\" width=\"32\" height=\"14\" rx=\"2\" fill=\"#8ec6fa\" stroke=\"#1d589e\" stroke-width=\"1.6\"/>\n  <rect x=\"42\" y=\"34\" width=\"28\" height=\"14\" rx=\"2\" fill=\"#7dcfc1\" stroke=\"#087968\" stroke-width=\"1.6\"/>\n  <rect x=\"70\" y=\"34\" width=\"20\" height=\"14\" rx=\"2\" fill=\"#fff4d6\" stroke=\"#b64c12\" stroke-width=\"1.8\" stroke-dasharray=\"4 2\"/>\n  <path d=\"M10 31V27H70V31\" fill=\"none\" stroke=\"#1f3155\" stroke-width=\"1.6\" stroke-linecap=\"round\"/>\n  <path d=\"M40 27V23\" fill=\"none\" stroke=\"#1f3155\" stroke-width=\"1.6\" stroke-linecap=\"round\"/>\n</svg>",
    "1-1": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  <rect x=\"10\" y=\"7\" width=\"80\" height=\"11\" rx=\"2.5\" fill=\"#fde6b4\" stroke=\"#b66b12\" stroke-width=\"1.5\"/>\n  <rect x=\"10\" y=\"24\" width=\"32\" height=\"11\" rx=\"2\" fill=\"#8ec6fa\" stroke=\"#1d589e\" stroke-width=\"1.5\"/>\n  <rect x=\"42\" y=\"24\" width=\"48\" height=\"11\" rx=\"2\" fill=\"#eef5ff\" stroke=\"#7c98c2\" stroke-width=\"1.4\" stroke-dasharray=\"3 2\"/>\n  <rect x=\"42\" y=\"42\" width=\"28\" height=\"11\" rx=\"2\" fill=\"#7dcfc1\" stroke=\"#087968\" stroke-width=\"1.5\"/>\n  <rect x=\"70\" y=\"42\" width=\"20\" height=\"11\" rx=\"2\" fill=\"#fff4d6\" stroke=\"#b64c12\" stroke-width=\"1.8\" stroke-dasharray=\"4 2\"/>\n  <path d=\"M42 18V24M70 35V42\" fill=\"none\" stroke=\"#1f3155\" stroke-width=\"1.4\"/>\n</svg>"
  }
},
{
  "id": "s10",
  "grade": 3,
  "course": "toan3",
  "title": {
    "vi": "Cùng sáu ô vuông, vì sao cần dây viền dài khác nhau?",
    "en": "Same six squares, why do they need different border lengths?"
  },
  "rows": [
    [
      {
        "lesson": "m3-shapes-make",
        "tone": "gold",
        "label": {
          "vi": "Ghép kín 6 ô vuông 1 cm²",
          "en": "Join six 1 cm² squares"
        },
        "badge": "6 cm²"
      }
    ],
    [
      {
        "lesson": "m3-perimeter-area",
        "tone": "blue",
        "label": {
          "vi": "Xếp một hàng dài 1 × 6",
          "en": "Arrange as a 1 × 6 strip"
        },
        "badge": "(6 + 1) × 2 = 14 cm"
      },
      {
        "lesson": "m3-perimeter-area",
        "tone": "mint",
        "label": {
          "vi": "Xếp hai hàng gọn 2 × 3",
          "en": "Arrange as a 2 × 3 block"
        },
        "badge": "(3 + 2) × 2 = 10 cm"
      }
    ],
    [
      {
        "lesson": "m3-perimeter-area",
        "tone": "peach",
        "label": {
          "vi": "Đường bao dài hơn, ít cạnh chung",
          "en": "Longer border, fewer shared edges"
        },
        "badge": {
          "vi": "5 cạnh ghép chung",
          "en": "5 shared edges"
        }
      },
      {
        "lesson": "m3-shapes-make",
        "tone": "violet",
        "label": {
          "vi": "Đường bao ngắn hơn, nhiều cạnh chung",
          "en": "Shorter border, more shared edges"
        },
        "badge": {
          "vi": "7 cạnh ghép chung",
          "en": "7 shared edges"
        }
      }
    ]
  ],
  "captions": [
    [
      {
        "vi": "Nối liên tiếp thành dải dài",
        "en": "Line them up in one long row"
      },
      {
        "vi": "Xếp thành hai hàng bằng nhau",
        "en": "Arrange in two equal rows"
      }
    ],
    [
      {
        "vi": "Có 5 cạnh chung nằm bên trong",
        "en": "Five shared edges are inside"
      },
      {
        "vi": "Có 7 cạnh chung nằm bên trong",
        "en": "Seven shared edges are inside"
      }
    ]
  ],
  "note": {
    "vi": "Mỗi cạnh ghép chung làm mất đi 2 cạnh đơn vị khỏi đường viền ngoài. Vì 6 ô rời có 24 cạnh, hình 1 × 6 còn 24 − 10 = 14 cm còn hình 2 × 3 chỉ còn 24 − 14 = 10 cm dù cùng diện tích 6 cm².",
    "en": "Each shared interior edge removes 2 unit sides from the outer border. From 24 separate sides, 1 × 6 keeps 24 − 10 = 14 cm while 2 × 3 keeps 24 − 14 = 10 cm, even though both have area 6 cm²."
  },
  "check": {
    "question": {
      "vi": "Từ hình 2 × 3, lấy ô trên cùng bên phải rồi đặt sát bên phải hàng dưới (không chồng nhau). Diện tích hình mới có đổi không?",
      "en": "From the 2 × 3 block, take the top-right square and place it flush on the right end of the bottom row (no overlap). Does the area change?"
    },
    "choices": [
      {
        "vi": "Không đổi, vẫn có 6 ô, diện tích vẫn là 6 cm²",
        "en": "No change, still 6 squares, area stays 6 cm²"
      },
      {
        "vi": "Tăng lên vì đường viền ngoài dài thành 12 cm",
        "en": "It grows because the outer border becomes 12 cm"
      }
    ],
    "correct": 0,
    "why": {
      "vi": "Cắt ghép không mất bìa và không chồng ô nên vẫn có 6 ô, diện tích vẫn là 6 cm². Hình mới gồm hàng trên 2 ô bên trái và hàng dưới 4 ô (từ 7 cạnh chung giảm còn 6 cạnh chung). Lần theo viền ngoài được 2 + 1 + 2 + 1 + 4 + 2 = 12 cm, nên chu vi tăng nhưng diện tích không đổi.",
      "en": "Moving a square without losing or overlapping cardboard leaves 6 squares, so the area stays 6 cm². The new stepped shape has 2 squares on top-left and 4 along the bottom (shared edges drop from 7 to 6). Tracing the outer border gives 2 + 1 + 2 + 1 + 4 + 2 = 12 cm, so perimeter increases while area stays unchanged."
    }
  },
  "art": {
    "1-0": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  <rect x=\"14\" y=\"24\" width=\"72\" height=\"12\" fill=\"#d8ecff\"/>\n  <path d=\"M26 24V36M38 24V36M50 24V36M62 24V36M74 24V36\" stroke=\"#7aa3d1\" stroke-width=\"1.2\" stroke-dasharray=\"2 1.5\"/>\n  <rect x=\"14\" y=\"24\" width=\"72\" height=\"12\" fill=\"none\" stroke=\"#1d589e\" stroke-width=\"3.2\"/>\n</svg>",
    "1-1": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  <rect x=\"29\" y=\"16\" width=\"42\" height=\"28\" fill=\"#d3f3e6\"/>\n  <path d=\"M43 16V44M57 16V44M29 30H71\" stroke=\"#5aa88d\" stroke-width=\"1.2\" stroke-dasharray=\"2 1.5\"/>\n  <rect x=\"29\" y=\"16\" width=\"42\" height=\"28\" fill=\"none\" stroke=\"#087968\" stroke-width=\"3.2\"/>\n</svg>"
  }
},
{
  "id": "s11",
  "grade": 3,
  "course": "tnxh3",
  "title": {
    "vi": "Miếng cơm có chạy nguyên vẹn tới chân không?",
    "en": "Does a bite of rice travel whole down to your legs?"
  },
  "rows": [
    [
      {
        "lesson": "s3-digestion",
        "tone": "gold",
        "label": {
          "vi": "Miếng cơm vào miệng và dạ dày",
          "en": "Rice enters the mouth and stomach"
        }
      }
    ],
    [
      {
        "lesson": "s3-digestion",
        "tone": "mint",
        "label": {
          "vi": "Thức ăn được tiêu hoá ở ruột non",
          "en": "Digestion continues in the small intestine"
        }
      }
    ],
    [
      {
        "lesson": "s3-circulation",
        "tone": "rose",
        "label": {
          "vi": "Nhiều chất dinh dưỡng thấm vào máu",
          "en": "Many nutrients pass into the blood"
        }
      },
      {
        "lesson": "s3-digestion",
        "tone": "peach",
        "label": {
          "vi": "Phần bã đi xuống ruột già",
          "en": "Waste moves to the large intestine"
        }
      }
    ],
    [
      {
        "lesson": "s3-circulation",
        "tone": "blue",
        "label": {
          "vi": "Tim bơm máu nuôi cơ ở chân",
          "en": "The heart pumps blood to leg muscles"
        }
      },
      {
        "lesson": "s3-digestion",
        "tone": "violet",
        "label": {
          "vi": "Phần bã được thải ra ngoài",
          "en": "Waste leaves the body"
        }
      }
    ]
  ],
  "captions": [
    [
      {
        "vi": "Sau khi nhai và nhào trộn",
        "en": "After chewing and mixing"
      }
    ],
    [
      {
        "vi": "Hấp thụ qua thành ruột non vào máu",
        "en": "Absorbed through the intestine wall into blood"
      },
      {
        "vi": "Phần không hấp thụ đi tiếp xuống dưới",
        "en": "Unabsorbed material keeps moving onward"
      }
    ],
    [
      {
        "vi": "Tim bơm máu chảy đi khắp cơ thể",
        "en": "The heart pumps blood through the body"
      },
      {
        "vi": "Đi qua ruột già tới hậu môn",
        "en": "Passes along the large intestine out"
      }
    ]
  ],
  "note": {
    "vi": "Ruột non hấp thụ nhiều chất dinh dưỡng vào máu. Tim bơm máu mang chất dinh dưỡng tới các cơ.",
    "en": "Many nutrients enter the blood through the small intestine. The heart pumps this blood to the muscles."
  },
  "check": {
    "question": {
      "vi": "Khi bé chạy nhanh, tim đập nhanh hơn để bơm máu đưa thêm gì tới chân?",
      "en": "When you run fast, your heart beats faster to pump blood bringing more of what to your legs?"
    },
    "choices": [
      {
        "vi": "Nhiều chất dinh dưỡng đã hấp thụ và khí oxygen",
        "en": "Many absorbed nutrients and oxygen"
      },
      {
        "vi": "Những hạt cơm nhỏ chưa kịp nhai kĩ",
        "en": "Tiny grains of unchewed rice"
      }
    ],
    "correct": 0,
    "why": {
      "vi": "Thức ăn được tiêu hoá rồi hấp thụ qua thành ruột non vào máu. Tim bơm máu mang nhiều chất dinh dưỡng cùng khí oxygen tới nuôi cơ ở chân, không đưa hạt cơm nguyên vẹn đi trong mạch máu.",
      "en": "Food is digested and absorbed through the small intestine wall into the blood. The heart pumps blood carrying many nutrients and oxygen to leg muscles, never whole rice grains."
    }
  },
  "art": {
    "1-0": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  <path d=\"M12 16H42Q54 16 54 28Q54 40 66 40H88\" fill=\"none\" stroke=\"#f0b67f\" stroke-width=\"14\" stroke-linecap=\"round\"/>\n  <path d=\"M12 16H42Q54 16 54 28Q54 40 66 40H88\" fill=\"none\" stroke=\"#fff6ec\" stroke-width=\"9\" stroke-linecap=\"round\"/>\n  <rect x=\"14\" y=\"12.5\" width=\"7\" height=\"7\" rx=\"2\" fill=\"#d9822b\"/>\n  <rect x=\"28\" y=\"13.5\" width=\"5\" height=\"5\" rx=\"1.5\" fill=\"#d9822b\"/>\n  <circle cx=\"53\" cy=\"27\" r=\"2.2\" fill=\"#087968\"/>\n  <circle cx=\"65\" cy=\"40\" r=\"1.8\" fill=\"#087968\"/>\n  <circle cx=\"76\" cy=\"40\" r=\"1.6\" fill=\"#087968\"/>\n  <path d=\"M72 47V54M69 51L72 55L75 51\" fill=\"none\" stroke=\"#087968\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n</svg>",
    "2-0": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  <path d=\"M22 34C14 27 12 20 17 16C20 14 23 16 24 19C25 16 28 14 31 16C36 20 34 27 24 34Z\" fill=\"#d94854\"/>\n  <path d=\"M32 28C46 28 52 20 68 20H82\" fill=\"none\" stroke=\"#d94854\" stroke-width=\"5.5\" stroke-linecap=\"round\"/>\n  <path d=\"M32 32C48 32 54 42 70 42H82\" fill=\"none\" stroke=\"#3b72c4\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-dasharray=\"5 3\"/>\n  <circle cx=\"48\" cy=\"24\" r=\"1.7\" fill=\"#fff4d6\"/>\n  <circle cx=\"60\" cy=\"20\" r=\"1.7\" fill=\"#fff4d6\"/>\n  <circle cx=\"72\" cy=\"20\" r=\"1.7\" fill=\"#fff4d6\"/>\n  <path d=\"M78 16L85 20L78 24Z\" fill=\"#d94854\"/>\n  <path d=\"M84 30V44H93Q95 44 95 47H82V30Z\" fill=\"#6b83a8\"/>\n</svg>"
  }
},
{
  "id": "s12",
  "grade": 3,
  "course": "cross",
  "title": {
    "vi": "Gia đình nào tiết kiệm được nhiều nước hơn?",
    "en": "Which family saved more water?"
  },
  "rows": [
    [
      {
        "lesson": "s3-use-wisely",
        "tone": "gold",
        "label": {
          "vi": "So hai tuần, mỗi tuần 7 ngày",
          "en": "Compare two seven-day weeks"
        },
        "badge": {
          "vi": "Hộ A 560→490 L · Hộ B 800→680 L",
          "en": "Home A 560→490 L · Home B 800→680 L"
        }
      }
    ],
    [
      {
        "lesson": "m3-data-tables",
        "tone": "blue",
        "label": {
          "vi": "So sánh mức dùng tuần sau",
          "en": "Compare the second week totals"
        },
        "badge": "490 L < 680 L"
      },
      {
        "lesson": "m3-data-compare",
        "tone": "mint",
        "label": {
          "vi": "Tính lượng nước tiết kiệm được",
          "en": "Find how much water each saved"
        },
        "badge": "70 L < 120 L"
      }
    ],
    [
      {
        "lesson": "m3-data-compare",
        "tone": "violet",
        "label": {
          "vi": "Hộ A dùng ít nước hơn",
          "en": "Home A used less water"
        },
        "badge": "490 L"
      },
      {
        "lesson": "s3-use-wisely",
        "tone": "peach",
        "label": {
          "vi": "Hộ B tiết kiệm được nhiều hơn",
          "en": "Home B saved more water"
        },
        "badge": "120 L"
      }
    ]
  ],
  "captions": [
    [
      {
        "vi": "Đọc số lít tuần sau của hộ A, B",
        "en": "Read week-two totals for Home A and B"
      },
      {
        "vi": "Lấy số lít tuần đầu trừ tuần sau",
        "en": "Subtract week two from week one"
      }
    ],
    [
      {
        "vi": "Chọn mức dùng nhỏ hơn ở tuần sau",
        "en": "Pick the smaller total in week two"
      },
      {
        "vi": "So phần giảm 120 L với 70 L",
        "en": "Compare the 120 L saving with 70 L"
      }
    ]
  ],
  "note": {
    "vi": "Ví dụ này có hai cách đọc. So lượng nước dùng tuần sau, A dùng ít hơn. So số lít giảm được, B giảm nhiều hơn.",
    "en": "Compare the second week and A used less. Compare the reductions and B saved more."
  },
  "check": {
    "question": {
      "vi": "Ở tuần sau, hộ B dùng 680 L còn hộ A dùng 490 L. Chỉ nhìn hai số này, có kết luận được hộ B lãng phí hơn không?",
      "en": "In week two, Home B used 680 L and Home A used 490 L. From these two numbers alone, can you conclude Home B is more wasteful?"
    },
    "choices": [
      {
        "vi": "Có, vì 680 L lớn hơn 490 L",
        "en": "Yes, because 680 L is greater than 490 L"
      },
      {
        "vi": "Chưa đủ, vì chưa biết số người mỗi hộ",
        "en": "Not enough data without household sizes"
      }
    ],
    "correct": 1,
    "why": {
      "vi": "Tổng số lít lớn hơn có thể vì hộ B đông người hơn hoặc có thêm nhu cầu tưới cây, giặt giũ. Chỉ so tổng lượng nước dùng thì chưa đủ kết luận hộ nào lãng phí hơn.",
      "en": "A higher total can simply mean more people live in Home B or they have extra watering and laundry needs. Raw totals alone cannot show which home is more wasteful."
    }
  },
  "art": {
    "1-0": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  <line x1=\"12\" y1=\"8\" x2=\"12\" y2=\"52\" stroke=\"#1f3155\" stroke-width=\"1.8\"/>\n  <rect x=\"12\" y=\"13\" width=\"49\" height=\"14\" rx=\"2.5\" fill=\"#70b5f9\" stroke=\"#1d589e\" stroke-width=\"1.6\"/>\n  <rect x=\"12\" y=\"34\" width=\"68\" height=\"14\" rx=\"2.5\" fill=\"#7dcfc1\" stroke=\"#087968\" stroke-width=\"1.6\"/>\n  <line x1=\"61\" y1=\"10\" x2=\"61\" y2=\"52\" stroke=\"#1d589e\" stroke-width=\"1.2\" stroke-dasharray=\"3 2\"/>\n</svg>",
    "1-1": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  <line x1=\"12\" y1=\"8\" x2=\"12\" y2=\"52\" stroke=\"#1f3155\" stroke-width=\"1.8\"/>\n  <rect x=\"12\" y=\"13\" width=\"49\" height=\"14\" rx=\"2\" fill=\"#d9ebff\" stroke=\"#7aa3d1\" stroke-width=\"1.2\"/>\n  <rect x=\"61\" y=\"13\" width=\"7\" height=\"14\" rx=\"1.5\" fill=\"#f5a65b\" stroke=\"#b64c12\" stroke-width=\"1.6\"/>\n  <rect x=\"12\" y=\"34\" width=\"68\" height=\"14\" rx=\"2\" fill=\"#d5f2e7\" stroke=\"#5aa88d\" stroke-width=\"1.2\"/>\n  <rect x=\"80\" y=\"34\" width=\"12\" height=\"14\" rx=\"1.5\" fill=\"#f5a65b\" stroke=\"#b64c12\" stroke-width=\"1.6\"/>\n</svg>"
  }
},
{
  "id": "s13",
  "grade": 7,
  "course": "toan7",
  "title": {
    "vi": "Một hình tam giác có thể vừa cân vừa đều không?",
    "en": "Can one triangle be both isosceles and equilateral?"
  },
  "rows": [
    [
      {
        "lesson": "m7-triangle-sides",
        "tone": "gold",
        "label": {
          "vi": "Tam giác có hai cạnh bằng nhau",
          "en": "A triangle with two equal sides"
        },
        "badge": "AB = AC = 5 cm"
      }
    ],
    [
      {
        "lesson": "m7-isosceles",
        "tone": "blue",
        "label": {
          "vi": "Cạnh thứ ba khác độ dài",
          "en": "The third side has a different length"
        },
        "badge": "BC = 6 cm"
      },
      {
        "lesson": "m7-isosceles",
        "tone": "mint",
        "label": {
          "vi": "Cạnh thứ ba bằng hai cạnh kia",
          "en": "The third side equals the other two"
        },
        "badge": "BC = 5 cm"
      }
    ],
    [
      {
        "lesson": "m7-angles",
        "tone": "peach",
        "label": {
          "vi": "Tam giác cân không đều",
          "en": "Isosceles but not equilateral"
        },
        "badge": {
          "vi": "Hai góc đáy bằng nhau",
          "en": "Two equal base angles"
        }
      },
      {
        "lesson": "m7-angles",
        "tone": "violet",
        "label": {
          "vi": "Tam giác đều cũng là tam giác cân",
          "en": "Equilateral is a special isosceles triangle"
        },
        "badge": "60° · 60° · 60°"
      }
    ]
  ],
  "captions": [
    [
      {
        "vi": "Giữ hai cạnh bên 5 cm và cạnh đáy khác 5 cm",
        "en": "Keep two 5 cm sides with a different base"
      },
      {
        "vi": "Là trường hợp riêng khi cạnh thứ ba cũng dài 5 cm",
        "en": "Special case when the third side is also 5 cm"
      }
    ],
    [
      {
        "vi": "Chỉ chắc hai góc kề cạnh đáy bằng nhau",
        "en": "Only the two base angles must match"
      },
      {
        "vi": "Ba cạnh bằng nhau kéo theo cả ba góc đều bằng 60°",
        "en": "Three equal sides force all three angles to 60°"
      }
    ]
  ],
  "note": {
    "vi": "Tam giác đều có ba cạnh bằng nhau nên cũng có hai cạnh bằng nhau. Chiều ngược lại không luôn đúng.",
    "en": "An equilateral triangle has three equal sides, so it also has two equal sides. The converse need not hold."
  },
  "check": {
    "question": {
      "vi": "Một tam giác cân có một góc bằng 60°. Có chắc chắn đó là tam giác đều không?",
      "en": "An isosceles triangle has one 60° angle. Must it be equilateral?"
    },
    "choices": [
      {
        "vi": "Không chắc, nếu góc 60° không nằm ở đỉnh",
        "en": "Not necessarily if 60° is not the vertex angle"
      },
      {
        "vi": "Chắc chắn, vì cả hai vị trí góc đều cho ba góc 60°",
        "en": "Yes, either angle position forces all three angles to 60°"
      }
    ],
    "correct": 1,
    "why": {
      "vi": "Nếu góc ở đỉnh bằng 60° thì mỗi góc đáy bằng (180° − 60°) : 2 = 60°. Nếu một góc ở đáy bằng 60° thì góc đáy kia cũng 60° và góc đỉnh là 180° − 120° = 60°. Ngộ nhận hay gặp là tưởng hai vị trí góc sẽ cho hai hình khác nhau.",
      "en": "If the vertex angle is 60°, each base angle is (180° − 60°) ÷ 2 = 60°. If a base angle is 60°, the other base angle is also 60° and the vertex angle is 180° − 120° = 60°. Learners often assume the two placements yield different triangles."
    }
  },
  "art": {
    "1-0": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  <polygon points=\"26,50 74,50 50,18\" fill=\"#dcebff\" stroke=\"#1d589e\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/>\n  <line x1=\"26\" y1=\"50\" x2=\"74\" y2=\"50\" stroke=\"#b64c12\" stroke-width=\"2.6\" stroke-linecap=\"round\"/>\n  <path d=\"M35 32L41 36M65 32L59 36\" stroke=\"#1d589e\" stroke-width=\"2\" stroke-linecap=\"round\"/>\n  <path d=\"M48 47V53M52 47V53\" stroke=\"#b64c12\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n  <path d=\"M34 50A8 8 0 0 0 31 43.5M66 50A8 8 0 0 1 69 43.5\" fill=\"none\" stroke=\"#087968\" stroke-width=\"1.8\"/>\n</svg>",
    "1-1": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  <polygon points=\"30,50 70,50 50,15.4\" fill=\"#d5f3e6\" stroke=\"#087968\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/>\n  <path d=\"M37 31L43 34M63 31L57 34M50 47V53\" stroke=\"#087968\" stroke-width=\"2\" stroke-linecap=\"round\"/>\n  <path d=\"M38 50A8 8 0 0 0 34 43M62 50A8 8 0 0 1 66 43M46 22A8 8 0 0 0 54 22\" fill=\"none\" stroke=\"#b64c12\" stroke-width=\"1.8\"/>\n</svg>"
  }
},
{
  "id": "s14",
  "grade": 7,
  "course": "toan7",
  "title": {
    "vi": "Cùng một cuộc khảo sát, nên dùng biểu đồ nào?",
    "en": "For one survey, which chart should you choose?"
  },
  "rows": [
    [
      {
        "lesson": "m7-data",
        "tone": "gold",
        "label": {
          "vi": "Khảo sát 200 lượt mượn sách tháng 10",
          "en": "Survey of 200 October library loans"
        },
        "badge": {
          "vi": "200 lượt",
          "en": "200 loans"
        }
      }
    ],
    [
      {
        "lesson": "m7-data",
        "tone": "blue",
        "label": {
          "vi": "Cơ cấu tỉ lệ theo ba thể loại",
          "en": "Share of each book genre"
        },
        "badge": "50% · 25% · 25%"
      },
      {
        "lesson": "m7-data",
        "tone": "mint",
        "label": {
          "vi": "Xu hướng thay đổi qua bốn tuần",
          "en": "Weekly trend over four weeks"
        },
        "badge": "40 → 48 → 54 → 58"
      }
    ],
    [
      {
        "lesson": "m7-data-problems",
        "tone": "violet",
        "label": {
          "vi": "Dùng biểu đồ quạt tròn tổng 100%",
          "en": "Use a pie chart summing to 100%"
        },
        "badge": "180° · 90° · 90°"
      },
      {
        "lesson": "m7-data-problems",
        "tone": "peach",
        "label": {
          "vi": "Dùng biểu đồ đoạn thẳng trục đều",
          "en": "Use a line chart with even steps"
        },
        "badge": {
          "vi": "Tuần 1 → Tuần 4",
          "en": "Week 1 → Week 4"
        }
      }
    ]
  ],
  "captions": [
    [
      {
        "vi": "Chia tổng tháng thành các phần tỉ lệ theo thể loại",
        "en": "Split the monthly total into genre shares"
      },
      {
        "vi": "Ghi số lượt mượn theo từng mốc tuần liên tiếp",
        "en": "Record loans across equal weekly intervals"
      }
    ],
    [
      {
        "vi": "Kiểm tổng bằng 100% rồi đổi sang góc ở tâm",
        "en": "Check the 100% total and map to central angles"
      },
      {
        "vi": "Đặt bốn tuần cách đều nhau rồi nối các điểm",
        "en": "Space the four weeks evenly and connect points"
      }
    ]
  ],
  "note": {
    "vi": "Đây là số liệu giả định của một thư viện trường (40 + 48 + 54 + 58 = 200 lượt). Biểu đồ quạt tròn cho thấy tỉ lệ từng phần tại một thời điểm (50% = 180°, 25% = 90°), còn biểu đồ đoạn thẳng cho thấy xu hướng tăng giảm qua các mốc thời gian cách đều nhau.",
    "en": "These are example figures for a school library (40 + 48 + 54 + 58 = 200 loans). A pie chart shows part-to-whole shares at one time (50% = 180°, 25% = 90°), while a line chart tracks change across evenly spaced time points."
  },
  "check": {
    "question": {
      "vi": "Một lớp khảo sát môn thể thao yêu thích (bóng đá, cầu lông, bơi, cờ vua) trong một ngày. Có nên vẽ biểu đồ đoạn thẳng nối bốn môn đó không?",
      "en": "A class surveys favourite sports (football, badminton, swimming, chess) on one day. Should you connect the four sports with a line chart?"
    },
    "choices": [
      {
        "vi": "Không, vì bốn môn không có thứ tự thời gian",
        "en": "No, the four sports have no time order"
      },
      {
        "vi": "Nên, để nhìn rõ môn nào có số bạn cao hơn",
        "en": "Yes, to see which sport has more votes"
      }
    ],
    "correct": 0,
    "why": {
      "vi": "Các môn thể thao là những nhóm riêng. Nối chúng bằng đoạn thẳng dễ khiến ta tưởng có sự thay đổi theo thời gian. Hãy dùng cột để so số bạn.",
      "en": "The sports are separate categories. A line could suggest a change over time. Use bars to compare counts."
    }
  },
  "art": {
    "2-0": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  <path d=\"M50 30L50 8A22 22 0 0 0 50 52Z\" fill=\"#70b5f9\" stroke=\"#1f3155\" stroke-width=\"1.5\"/>\n  <path d=\"M50 30L50 8A22 22 0 0 1 72 30Z\" fill=\"#7dcfc1\" stroke=\"#1f3155\" stroke-width=\"1.5\"/>\n  <path d=\"M50 30L72 30A22 22 0 0 1 50 52Z\" fill=\"#f7c26e\" stroke=\"#1f3155\" stroke-width=\"1.5\"/>\n  <path d=\"M50 24H56V30\" fill=\"none\" stroke=\"#1f3155\" stroke-width=\"1.2\"/>\n</svg>",
    "2-1": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  <line x1=\"16\" y1=\"8\" x2=\"16\" y2=\"50\" stroke=\"#1f3155\" stroke-width=\"1.8\"/>\n  <line x1=\"16\" y1=\"50\" x2=\"90\" y2=\"50\" stroke=\"#1f3155\" stroke-width=\"1.8\"/>\n  <path d=\"M24 50V53M44 50V53M64 50V53M84 50V53\" stroke=\"#1f3155\" stroke-width=\"1.5\"/>\n  <polyline points=\"24,23.3 44,18 64,14 84,11.3\" fill=\"none\" stroke=\"#087968\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/>\n  <circle cx=\"24\" cy=\"23.3\" r=\"3\" fill=\"#b64c12\"/>\n  <circle cx=\"44\" cy=\"18\" r=\"3\" fill=\"#b64c12\"/>\n  <circle cx=\"64\" cy=\"14\" r=\"3\" fill=\"#b64c12\"/>\n  <circle cx=\"84\" cy=\"11.3\" r=\"3\" fill=\"#b64c12\"/>\n</svg>"
  }
},
{
  "id": "s15",
  "grade": 7,
  "course": "vatly7",
  "title": {
    "vi": "Vì sao cùng một tiếng vỗ tay mà hai căn phòng nghe khác nhau?",
    "en": "Why does the same clap sound different in two rooms?"
  },
  "rows": [
    [
      {
        "lesson": "p7-sound",
        "tone": "gold",
        "label": {
          "vi": "Cùng tiếng vỗ tay và cùng vị trí đứng",
          "en": "Same clap from the same spot"
        },
        "badge": {
          "vi": "Cùng nguồn âm",
          "en": "Same source"
        }
      }
    ],
    [
      {
        "lesson": "p7-sound-reflection",
        "tone": "blue",
        "label": {
          "vi": "Phòng tường gạch phẳng và cứng",
          "en": "Room with hard, smooth walls"
        },
        "badge": {
          "vi": "Phản xạ tốt",
          "en": "Strong reflection"
        }
      },
      {
        "lesson": "p7-sound-reflection",
        "tone": "mint",
        "label": {
          "vi": "Phòng treo rèm dày và trải thảm",
          "en": "Room with thick curtains and carpet"
        },
        "badge": {
          "vi": "Hấp thụ tốt",
          "en": "Strong absorption"
        }
      }
    ],
    [
      {
        "lesson": "p7-sound-reflection",
        "tone": "peach",
        "label": {
          "vi": "Âm dội mạnh nên nghe to và vang hơn",
          "en": "Strong reflection makes the room louder"
        }
      },
      {
        "lesson": "p7-sound-reflection",
        "tone": "violet",
        "label": {
          "vi": "Âm dội yếu đi nên phòng nghe êm hơn",
          "en": "Weak reflection makes the room quieter"
        }
      }
    ]
  ],
  "captions": [
    [
      {
        "vi": "Sóng âm đập vào bề mặt cứng nhẵn rồi dội ngược nhiều",
        "en": "Sound hits hard flat walls and bounces back strongly"
      },
      {
        "vi": "Rèm dày và thảm hấp thụ một phần âm",
        "en": "Thick curtains and carpets absorb some sound"
      }
    ],
    [
      {
        "vi": "Phần âm phản xạ cộng thêm vào âm nghe được ở tai",
        "en": "Reflected sound adds to what reaches the ear"
      },
      {
        "vi": "Giảm mạnh phần âm dội lại từ tường và trần nhà",
        "en": "Cuts down sound bouncing off walls and ceiling"
      }
    ]
  ],
  "note": {
    "vi": "Âm phản xạ chưa chắc tạo thành tiếng vang riêng. Tai thường cần âm dội về chậm hơn âm trực tiếp ít nhất khoảng 1/15 giây để phân biệt hai tiếng.",
    "en": "A reflection is not always a distinct echo. Hearing two separate sounds typically requires a delay of at least about 1/15 second."
  },
  "check": {
    "question": {
      "vi": "Một người đứng cách bức tường gạch phẳng 2 m, vỗ tay và nghe tại đúng vị trí đó. Xét riêng âm phản xạ một lần từ bức tường này, người đó có nghe được tiếng vang tách riêng không?",
      "en": "A person stands 2 m from a flat brick wall, claps, and listens from the same spot. Considering only the single reflection off that wall, will they hear a separate echo?"
    },
    "choices": [
      {
        "vi": "Có, vì tường gạch cứng phản xạ âm mạnh",
        "en": "Yes, because hard brick reflects sound strongly"
      },
      {
        "vi": "Không, vì âm phản xạ trở lại sớm hơn mốc 1/15 giây",
        "en": "No, because the reflection returns sooner than 1/15 s"
      }
    ],
    "correct": 1,
    "why": {
      "vi": "Âm phản xạ một lần từ bức tường đó đi quãng đường 2 × 2 = 4 m. Với tốc độ truyền âm trong không khí khoảng 340 m/s, thời gian đi về là 4 : 340 ≈ 0,012 giây, nhỏ hơn nhiều so với ngưỡng 1/15 giây (≈ 0,067 giây) nên chưa tách thành tiếng vang riêng.",
      "en": "That single reflection travels 2 × 2 = 4 m. At about 340 m/s in air, the round trip takes 4 ÷ 340 ≈ 0.012 s, well below the 1/15 s (≈ 0.067 s) threshold for a separate echo."
    }
  },
  "art": {
    "1-0": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  <rect x=\"80\" y=\"8\" width=\"10\" height=\"44\" rx=\"1.5\" fill=\"#9fb5d1\" stroke=\"#1f3155\" stroke-width=\"1.6\"/>\n  <circle cx=\"18\" cy=\"30\" r=\"5\" fill=\"#b64c12\"/>\n  <path d=\"M28 22Q34 30 28 38M38 17Q46 30 38 43M48 13Q58 30 48 47\" fill=\"none\" stroke=\"#1d589e\" stroke-width=\"2.2\" stroke-linecap=\"round\"/>\n  <path d=\"M72 15Q63 30 72 45M62 19Q55 30 62 41M52 23Q47 30 52 37\" fill=\"none\" stroke=\"#087968\" stroke-width=\"2.2\" stroke-linecap=\"round\"/>\n</svg>",
    "1-1": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  <path d=\"M76 8Q80 12 76 16Q80 20 76 24Q80 28 76 32Q80 36 76 40Q80 44 76 48Q80 50 76 52H88V8Z\" fill=\"#a8d8c4\" stroke=\"#087968\" stroke-width=\"1.5\"/>\n  <circle cx=\"18\" cy=\"30\" r=\"5\" fill=\"#b64c12\"/>\n  <path d=\"M28 22Q34 30 28 38M38 17Q46 30 38 43M48 13Q58 30 48 47\" fill=\"none\" stroke=\"#1d589e\" stroke-width=\"2.2\" stroke-linecap=\"round\"/>\n  <path d=\"M68 23Q63 30 68 37\" fill=\"none\" stroke=\"#087968\" stroke-width=\"1.5\" stroke-dasharray=\"3 2.5\" stroke-linecap=\"round\"/>\n</svg>"
  }
},
{
  "id": "s16",
  "grade": 7,
  "course": "hoahoc7",
  "title": {
    "vi": "Nguyên tử nhường electron có đổi thành nguyên tố khác không?",
    "en": "When an atom loses an electron, does it become a different element?"
  },
  "rows": [
    [
      {
        "lesson": "c7-atom",
        "tone": "gold",
        "label": {
          "vi": "Nguyên tử Na trung hoà điện",
          "en": "Neutral sodium atom (Na)"
        },
        "badge": "11 p⁺ · 11 e⁻"
      }
    ],
    [
      {
        "lesson": "c7-elements",
        "tone": "blue",
        "label": {
          "vi": "Hạt nhân giữ nguyên 11 proton",
          "en": "Nucleus still holds 11 protons"
        },
        "badge": "11 p⁺ → Na"
      },
      {
        "lesson": "c7-bonds",
        "tone": "peach",
        "label": {
          "vi": "Lớp vỏ bớt 1 electron còn 10 e⁻",
          "en": "Shell loses 1 electron, leaving 10 e⁻"
        },
        "badge": "11 − 10 = +1"
      }
    ],
    [
      {
        "lesson": "c7-bonds",
        "tone": "violet",
        "label": {
          "vi": "Vẫn là nguyên tố Na nhưng mang điện +1",
          "en": "Still sodium, now carrying a +1 charge"
        },
        "badge": "Na⁺"
      }
    ]
  ],
  "captions": [
    [
      {
        "vi": "Tạo liên kết hoá học không làm thay đổi hạt nhân",
        "en": "Chemical bonding leaves the nucleus unchanged"
      },
      {
        "vi": "Nhường 1 electron ở lớp ngoài cùng khi liên kết",
        "en": "Transfers 1 outer-shell electron during bonding"
      }
    ],
    [
      {
        "vi": "Số proton giữ nguyên nên danh tính nguyên tố không đổi",
        "en": "Same proton count means the element identity stays"
      },
      {
        "vi": "Số proton nhiều hơn số electron 1 hạt nên mang điện dương",
        "en": "One more proton than electrons gives a +1 charge"
      }
    ]
  ],
  "note": {
    "vi": "Danh tính nguyên tố (do số proton trong hạt nhân quyết định) và điện tích (do chênh lệch giữa số proton và số electron quyết định) là hai thuộc tính khác nhau. Hình vẽ là mô hình lớp vỏ phẳng đơn giản hoá, không phản ánh kích thước thật của hạt nhân.",
    "en": "Element identity (set by proton count) and electric charge (set by protons minus electrons) are two separate properties. The sketches use a simplified flat shell model and are not to scale."
  },
  "check": {
    "question": {
      "vi": "Ion Na⁺ có 10 electron giống nguyên tử khí hiếm Neon (Ne có 10 proton và 10 electron). Vì sao Na⁺ không biến thành nguyên tố Ne?",
      "en": "An Na⁺ ion has 10 electrons, just like a neon atom (Ne has 10 protons and 10 electrons). Why does Na⁺ not become neon?"
    },
    "choices": [
      {
        "vi": "Vì hạt nhân Na⁺ vẫn có 11 proton, khác 10 proton của Ne",
        "en": "Because Na⁺ still has 11 protons, unlike neon’s 10 protons"
      },
      {
        "vi": "Vì ion Na⁺ vẫn giữ nguyên 11 electron như ban đầu",
        "en": "Because Na⁺ still keeps all 11 electrons"
      }
    ],
    "correct": 0,
    "why": {
      "vi": "Số proton trong hạt nhân mới quyết định tên nguyên tố. Ion Na⁺ có lớp vỏ 10 electron bền vững giống Ne nhưng hạt nhân vẫn mang 11 proton nên vẫn thuộc nguyên tố Na. Lỗi hay gặp là tưởng giống số electron nghĩa là cùng nguyên tố.",
      "en": "Proton count defines the element. Na⁺ shares neon’s stable 10-electron shell, yet its nucleus still has 11 protons, so it remains sodium. The common mistake is assuming equal electron counts mean the same element."
    }
  },
  "art": {
    "0-0": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  <circle cx=\"50\" cy=\"30\" r=\"10\" fill=\"none\" stroke=\"#8aa8d1\" stroke-width=\"1.2\"/>\n  <circle cx=\"50\" cy=\"30\" r=\"18\" fill=\"none\" stroke=\"#8aa8d1\" stroke-width=\"1.2\"/>\n  <circle cx=\"50\" cy=\"30\" r=\"25\" fill=\"none\" stroke=\"#d89b6a\" stroke-width=\"1.2\" stroke-dasharray=\"3 2\"/>\n  <circle cx=\"50\" cy=\"30\" r=\"5\" fill=\"#f5a65b\" stroke=\"#b64c12\" stroke-width=\"1.3\"/>\n  <g fill=\"#1d589e\">\n    <circle cx=\"40\" cy=\"30\" r=\"1.9\"/><circle cx=\"60\" cy=\"30\" r=\"1.9\"/>\n    <circle cx=\"50\" cy=\"12\" r=\"1.9\"/><circle cx=\"50\" cy=\"48\" r=\"1.9\"/>\n    <circle cx=\"32\" cy=\"30\" r=\"1.9\"/><circle cx=\"68\" cy=\"30\" r=\"1.9\"/>\n    <circle cx=\"37.3\" cy=\"17.3\" r=\"1.9\"/><circle cx=\"62.7\" cy=\"17.3\" r=\"1.9\"/>\n    <circle cx=\"37.3\" cy=\"42.7\" r=\"1.9\"/><circle cx=\"62.7\" cy=\"42.7\" r=\"1.9\"/>\n  </g>\n  <circle cx=\"75\" cy=\"30\" r=\"2.4\" fill=\"#b64c12\"/>\n</svg>",
    "2-0": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  <circle cx=\"44\" cy=\"30\" r=\"10\" fill=\"none\" stroke=\"#8aa8d1\" stroke-width=\"1.2\"/>\n  <circle cx=\"44\" cy=\"30\" r=\"18\" fill=\"none\" stroke=\"#087968\" stroke-width=\"1.5\"/>\n  <circle cx=\"44\" cy=\"30\" r=\"5\" fill=\"#f5a65b\" stroke=\"#b64c12\" stroke-width=\"1.3\"/>\n  <g fill=\"#1d589e\">\n    <circle cx=\"34\" cy=\"30\" r=\"1.9\"/><circle cx=\"54\" cy=\"30\" r=\"1.9\"/>\n    <circle cx=\"44\" cy=\"12\" r=\"1.9\"/><circle cx=\"44\" cy=\"48\" r=\"1.9\"/>\n    <circle cx=\"26\" cy=\"30\" r=\"1.9\"/><circle cx=\"62\" cy=\"30\" r=\"1.9\"/>\n    <circle cx=\"31.3\" cy=\"17.3\" r=\"1.9\"/><circle cx=\"56.7\" cy=\"17.3\" r=\"1.9\"/>\n    <circle cx=\"31.3\" cy=\"42.7\" r=\"1.9\"/><circle cx=\"56.7\" cy=\"42.7\" r=\"1.9\"/>\n  </g>\n  <path d=\"M68 30H80M76 26L81 30L76 34\" fill=\"none\" stroke=\"#b64c12\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n  <circle cx=\"87\" cy=\"30\" r=\"2.4\" fill=\"#b64c12\"/>\n</svg>"
  }
},
{
  "id": "s17",
  "grade": 7,
  "course": "sinhhoc7",
  "title": {
    "vi": "Vì sao chồi cây đặt cạnh cửa sổ thường cong về phía sáng?",
    "en": "Why does a shoot near a window bend toward the light?"
  },
  "rows": [
    [
      {
        "lesson": "b7-responses",
        "tone": "gold",
        "label": {
          "vi": "Ánh sáng chiếu lệch từ một phía cửa sổ",
          "en": "Light arrives from one side through a window"
        },
        "badge": {
          "vi": "Kích thích",
          "en": "Stimulus"
        }
      }
    ],
    [
      {
        "lesson": "b7-growth",
        "tone": "blue",
        "label": {
          "vi": "Mặt thân khuất sáng dài ra nhanh hơn",
          "en": "The shaded side of the stem elongates faster"
        },
        "badge": {
          "vi": "Mặt ngoài dài hơn",
          "en": "Longer outer curve"
        }
      },
      {
        "lesson": "b7-responses",
        "tone": "mint",
        "label": {
          "vi": "Mặt thân hướng sáng dài ra chậm hơn",
          "en": "The lit side of the stem elongates slower"
        },
        "badge": {
          "vi": "Mặt trong ngắn hơn",
          "en": "Shorter inner curve"
        }
      }
    ],
    [
      {
        "lesson": "b7-photosynthesis",
        "tone": "violet",
        "label": {
          "vi": "Chồi cong về phía sáng giúp lá đón nắng",
          "en": "The shoot bends toward light so leaves catch rays"
        },
        "badge": {
          "vi": "Hướng sáng dương",
          "en": "Positive phototropism"
        }
      }
    ]
  ],
  "captions": [
    [
      {
        "vi": "Phía khuất nắng nhận ít ánh sáng hơn phía ngoài",
        "en": "The shaded side receives less light"
      },
      {
        "vi": "Phía hướng cửa sổ nhận trực tiếp tia sáng chiếu tới",
        "en": "The window side receives direct light"
      }
    ],
    [
      {
        "vi": "Hai mặt sinh trưởng không đều làm thân uốn cong về sáng",
        "en": "Uneven growth bends the stem toward the window"
      },
      {
        "vi": "Đưa phiến lá ra vùng sáng để nhận năng lượng quang hợp",
        "en": "Positions leaves to capture light energy for photosynthesis"
      }
    ]
  ],
  "note": {
    "vi": "Đây là phản ứng cảm ứng sinh trưởng (hướng sáng dương) trước kích thích ánh sáng một phía, không phải cây có suy nghĩ hay chủ ý. Sơ đồ dừng ở quan sát chênh lệch độ dài hai mặt thân theo đúng phạm vi bài học lớp 7.",
    "en": "This is a growth response (positive phototropism) to one-sided light, not intentional behaviour by the plant. The diagram focuses on unequal stem elongation within the Grade 7 scope."
  },
  "check": {
    "question": {
      "vi": "Nếu xoay chậu cây 180° để ngọn cây quay vào góc tối trong phòng, sau vài ngày phần ngọn mới mọc sẽ thế nào?",
      "en": "If you rotate the pot 180° so the shoot faces the dark corner, what happens to the new growth after a few days?"
    },
    "choices": [
      {
        "vi": "Ngọn mới lại uốn cong dần về phía cửa sổ sáng",
        "en": "New growth bends back toward the bright window"
      },
      {
        "vi": "Ngọn cây giữ nguyên hướng quay vào phía tường tối",
        "en": "The shoot stays aimed at the dark wall"
      }
    ],
    "correct": 0,
    "why": {
      "vi": "Khi xoay chậu, mặt khuất sáng mới lại sinh trưởng dài nhanh hơn mặt hướng ra cửa sổ nên phần ngọn non tiếp tục uốn về phía có ánh sáng. Lỗi dễ nhầm là tưởng cây chỉ cong theo hướng cũ cố định.",
      "en": "After rotating the pot, the newly shaded side elongates faster than the lit side, bending new shoot growth back toward the window. A common mistake is thinking the bend direction stays fixed."
    }
  },
  "art": {
    "1-0": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  <path d=\"M32 54Q30 24 62 12L66 20Q44 29 44 54Z\" fill=\"#d5f3e6\" stroke=\"#087968\" stroke-width=\"1.6\"/>\n  <path d=\"M32 54Q30 24 62 12\" fill=\"none\" stroke=\"#1d589e\" stroke-width=\"2.6\" stroke-linecap=\"round\"/>\n  <path d=\"M44 54Q44 29 66 20\" fill=\"none\" stroke=\"#b64c12\" stroke-width=\"2.2\" stroke-linecap=\"round\"/>\n  <path d=\"M32 42H44M34 31L46 34M41 21L51 27M51 15L58 23\" stroke=\"#087968\" stroke-width=\"1.1\"/>\n  <circle cx=\"84\" cy=\"14\" r=\"6\" fill=\"#f3a41b\"/>\n  <path d=\"M74 18L64 23M76 24L67 29\" stroke=\"#d9822b\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n</svg>",
    "1-1": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  <rect x=\"78\" y=\"6\" width=\"14\" height=\"30\" rx=\"1.5\" fill=\"#fff4d6\" stroke=\"#b66b12\" stroke-width=\"1.5\"/>\n  <path d=\"M75 12L54 22M75 20L54 30M75 28L56 37\" stroke=\"#f0aa13\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n  <path d=\"M22 44H42L39 55H25Z\" fill=\"#d99b66\" stroke=\"#8f5624\" stroke-width=\"1.4\"/>\n  <path d=\"M32 44Q32 24 54 20\" fill=\"none\" stroke=\"#087968\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n  <path d=\"M54 20Q64 11 70 18Q61 26 54 20Z\" fill=\"#35b37e\" stroke=\"#087968\" stroke-width=\"1.2\"/>\n  <path d=\"M44 26Q40 16 49 15Q52 24 44 26Z\" fill=\"#35b37e\" stroke=\"#087968\" stroke-width=\"1.2\"/>\n</svg>"
  }
},
{
  "id": "s18",
  "grade": 7,
  "course": "cross",
  "title": {
    "vi": "Gõ mạnh hơn, âm to hơn hay cao hơn?",
    "en": "Does a harder strike make a note louder or higher?"
  },
  "rows": [
    [
      {
        "lesson": "p7-sound",
        "tone": "gold",
        "label": {
          "vi": "Gõ nhẹ rồi gõ mạnh cùng một phím đàn",
          "en": "Tap softly, then strike the same key hard"
        },
        "badge": {
          "vi": "0,01 s · 4 chu kì",
          "en": "0.01 s · 4 cycles"
        }
      }
    ],
    [
      {
        "lesson": "p7-sound",
        "tone": "blue",
        "label": {
          "vi": "Biên độ dao động lớn hơn",
          "en": "Larger amplitude"
        },
        "badge": {
          "vi": "Biên độ tăng",
          "en": "Larger amplitude"
        }
      },
      {
        "lesson": "m7-proportional",
        "tone": "mint",
        "label": {
          "vi": "Số dao động tỉ lệ thuận với thời gian đo",
          "en": "Vibration count stays proportional to time"
        },
        "badge": "N = 400 × t"
      }
    ],
    [
      {
        "lesson": "p7-sound",
        "tone": "peach",
        "label": {
          "vi": "Âm phát ra nghe to hơn nhưng không cao hơn",
          "en": "The sound gets louder without getting higher"
        },
        "badge": {
          "vi": "Độ to tăng",
          "en": "Louder"
        }
      },
      {
        "lesson": "m7-proportional",
        "tone": "violet",
        "label": {
          "vi": "Thương N : t không đổi nên độ cao giữ nguyên",
          "en": "Constant N ÷ t keeps the pitch unchanged"
        },
        "badge": "4 : 0,01 = 400 Hz"
      }
    ]
  ],
  "captions": [
    [
      {
        "vi": "Tăng lực gõ làm vật lệch xa vị trí cân bằng hơn",
        "en": "More force swings the bar farther from rest"
      },
      {
        "vi": "Giữ nguyên phím đàn nên số dao động mỗi giây không đổi",
        "en": "Keeping the same bar holds vibrations per second steady"
      }
    ],
    [
      {
        "vi": "Biên độ lớn hơn làm âm nghe to hơn",
        "en": "Greater amplitude produces a louder sound"
      },
      {
        "vi": "Tần số là tỉ số không đổi quyết định độ cao của âm",
        "en": "That constant frequency ratio sets the pitch"
      }
    ]
  ],
  "note": {
    "vi": "Hai đồ thị cùng khung thời gian 0,01 giây của một nguồn âm tần số cố định 400 Hz (400 × 0,01 = 4 chu kì). Vạch cam nối từ trục cân bằng tới đỉnh sóng cho thấy biên độ lớn hơn khi gõ mạnh, còn số chu kì giữ nguyên 4 nên độ cao không đổi.",
    "en": "Both graphs share the same 0.01 s window of a single sound source at a fixed frequency of 400 Hz (400 × 0.01 = 4 cycles). The orange bar from the rest axis to the crest shows larger amplitude when struck harder, while 4 cycles remain unchanged so pitch stays steady."
  },
  "check": {
    "question": {
      "vi": "Một âm thoa rung đều tạo ra 220 dao động trong 0,5 giây. Nếu gõ mạnh hơn một chút và đo trong 2 giây, âm thoa thực hiện bao nhiêu dao động?",
      "en": "A tuning fork makes 220 vibrations in 0.5 s. If you strike it slightly harder and measure for 2 s, how many vibrations does it make?"
    },
    "choices": [
      {
        "vi": "Hơn 880 dao động vì lực gõ mạnh hơn",
        "en": "More than 880 vibrations because it was struck harder"
      },
      {
        "vi": "880 dao động vì tần số vẫn là 440 Hz",
        "en": "880 vibrations because the frequency stays 440 Hz"
      }
    ],
    "correct": 1,
    "why": {
      "vi": "Tần số là 220 : 0,5 = 440 Hz và không đổi khi gõ mạnh hơn (chỉ biên độ và độ to tăng). Do số dao động tỉ lệ thuận với thời gian nên trong 2 giây có 440 × 2 = 880 dao động.",
      "en": "The frequency is 220 ÷ 0.5 = 440 Hz and stays constant when struck harder (only amplitude and loudness increase). Because vibrations are proportional to time, 2 s gives 440 × 2 = 880 vibrations."
    }
  },
  "art": {
    "1-0": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  <line x1=\"12\" y1=\"8\" x2=\"12\" y2=\"52\" stroke=\"#1f3155\" stroke-width=\"1.6\"/>\n  <line x1=\"12\" y1=\"30\" x2=\"92\" y2=\"30\" stroke=\"#9eb3ce\" stroke-width=\"1.2\" stroke-dasharray=\"3 2\"/>\n  <path d=\"M12 30Q17 20 22 30T32 30T42 30T52 30T62 30T72 30T82 30T92 30\" fill=\"none\" stroke=\"#1d589e\" stroke-width=\"2.2\" stroke-linecap=\"round\"/>\n  <line x1=\"37\" y1=\"30\" x2=\"37\" y2=\"25\" stroke=\"#b64c12\" stroke-width=\"2\"/>\n  <circle cx=\"37\" cy=\"25\" r=\"1.4\" fill=\"#b64c12\"/>\n  <path d=\"M32 28V32M52 28V32M72 28V32M92 28V32\" stroke=\"#1f3155\" stroke-width=\"1.4\"/>\n</svg>",
    "1-1": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  <line x1=\"12\" y1=\"8\" x2=\"12\" y2=\"52\" stroke=\"#1f3155\" stroke-width=\"1.6\"/>\n  <line x1=\"12\" y1=\"30\" x2=\"92\" y2=\"30\" stroke=\"#9eb3ce\" stroke-width=\"1.2\" stroke-dasharray=\"3 2\"/>\n  <path d=\"M12 30Q17 2 22 30T32 30T42 30T52 30T62 30T72 30T82 30T92 30\" fill=\"none\" stroke=\"#087968\" stroke-width=\"2.4\" stroke-linecap=\"round\"/>\n  <line x1=\"37\" y1=\"30\" x2=\"37\" y2=\"16\" stroke=\"#b64c12\" stroke-width=\"2.2\"/>\n  <circle cx=\"37\" cy=\"16\" r=\"1.5\" fill=\"#b64c12\"/>\n  <path d=\"M32 28V32M52 28V32M72 28V32M92 28V32\" stroke=\"#1f3155\" stroke-width=\"1.4\"/>\n</svg>"
  }
},
{
  "id": "s19",
  "grade": 7,
  "course": "cross",
  "title": {
    "vi": "Trong nước, vì sao số nguyên tử H nhiều hơn nhưng phần khối lượng O lớn hơn?",
    "en": "In water, why are there more H atoms yet O makes up most of the mass?"
  },
  "rows": [
    [
      {
        "lesson": "c7-molecules",
        "tone": "gold",
        "label": {
          "vi": "Một phân tử nước H₂O có ba nguyên tử",
          "en": "One water molecule (H₂O) has three atoms"
        },
        "badge": "2 H · 1 O"
      }
    ],
    [
      {
        "lesson": "m7-proportion",
        "tone": "blue",
        "label": {
          "vi": "Đếm số hạt cho tỉ lệ H nhiều hơn O",
          "en": "Counting atoms gives more H than O"
        },
        "badge": "2 : 1 · H = 2/3"
      },
      {
        "lesson": "m7-rational",
        "tone": "mint",
        "label": {
          "vi": "Cộng khối lượng cho phần O lớn hơn hẳn",
          "en": "Adding atomic masses gives O most of the total"
        },
        "badge": "2 u + 16 u = 18 u"
      }
    ],
    [
      {
        "lesson": "m7-proportion",
        "tone": "violet",
        "label": {
          "vi": "Tỉ lệ số hạt khác tỉ lệ khối lượng",
          "en": "Atom ratio differs from mass ratio"
        },
        "badge": "O = 16/18 = 8/9"
      }
    ]
  ],
  "captions": [
    [
      {
        "vi": "Chỉ đếm số lượng từng loại nguyên tử trong công thức",
        "en": "Count only how many atoms of each element appear"
      },
      {
        "vi": "Nhân số hạt với khối lượng nguyên tử gần đúng",
        "en": "Multiply atom counts by each element’s approximate atomic mass"
      }
    ],
    [
      {
        "vi": "H chiếm 2/3 số nguyên tử nhưng mỗi hạt rất nhẹ",
        "en": "H is 2/3 of the atoms, yet each atom is very light"
      },
      {
        "vi": "Một nguyên tử O nặng gấp 16 lần một nguyên tử H",
        "en": "One O atom has 16 times the mass of one H atom"
      }
    ]
  ],
  "note": {
    "vi": "Khối lượng nguyên tử gần đúng là H = 1 u và O = 16 u, nên khối lượng phân tử H₂O là 2 × 1 + 16 = 18 u. Hình bên trái vẽ các hạt cùng kích cỡ để đếm số lượng, còn thanh bên phải biểu diễn tỉ lệ khối lượng 2 u so với 16 u (không đồng nhất kích thước hình tròn với khối lượng).",
    "en": "Using approximate atomic masses H = 1 u and O = 16 u, H₂O has mass 2 × 1 + 16 = 18 u. The left sketch draws equal-sized tokens for counting atoms, while the right bar compares masses 2 u versus 16 u rather than equating circle size with mass."
  },
  "check": {
    "question": {
      "vi": "Phân tử methane (CH₄) gồm 1 nguyên tử C (12 u) và 4 nguyên tử H (mỗi hạt 1 u). Nguyên tố nào chiếm phần khối lượng lớn hơn trong CH₄?",
      "en": "A methane molecule (CH₄) has 1 C atom (12 u) and 4 H atoms (1 u each). Which element makes up the greater share of mass in CH₄?"
    },
    "choices": [
      {
        "vi": "Carbon, vì 12 u lớn hơn 4 × 1 u = 4 u",
        "en": "Carbon, because 12 u is greater than 4 × 1 u = 4 u"
      },
      {
        "vi": "Hydrogen, vì có tới 4 nguyên tử H so với 1 C",
        "en": "Hydrogen, because there are 4 H atoms to 1 C atom"
      }
    ],
    "correct": 0,
    "why": {
      "vi": "Khối lượng phần C là 12 u (chiếm 12/16 = 3/4 khối lượng phân tử), còn 4 nguyên tử H chỉ nặng 4 × 1 = 4 u (1/4). Lỗi hay gặp là thấy chỉ số 4 của H lớn hơn 1 của C nên đoán H nặng hơn.",
      "en": "Carbon contributes 12 u (12/16 = 3/4 of the molecular mass), while four H atoms total only 4 × 1 = 4 u (1/4). A common mistake is assuming more atoms automatically means more mass."
    }
  },
  "art": {
    "1-0": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  <rect x=\"14\" y=\"20\" width=\"20\" height=\"20\" rx=\"4\" fill=\"#70b5f9\" stroke=\"#1d589e\" stroke-width=\"1.8\"/>\n  <rect x=\"40\" y=\"20\" width=\"20\" height=\"20\" rx=\"4\" fill=\"#70b5f9\" stroke=\"#1d589e\" stroke-width=\"1.8\"/>\n  <circle cx=\"76\" cy=\"30\" r=\"10\" fill=\"#f5a65b\" stroke=\"#b64c12\" stroke-width=\"1.8\"/>\n  <path d=\"M14 46H60\" stroke=\"#1d589e\" stroke-width=\"2\" stroke-linecap=\"round\"/>\n  <path d=\"M66 46H86\" stroke=\"#b64c12\" stroke-width=\"2\" stroke-linecap=\"round\"/>\n</svg>",
    "1-1": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  <rect x=\"14\" y=\"20\" width=\"8\" height=\"20\" rx=\"2\" fill=\"#70b5f9\" stroke=\"#1d589e\" stroke-width=\"1.6\"/>\n  <rect x=\"22\" y=\"20\" width=\"64\" height=\"20\" rx=\"2\" fill=\"#f5a65b\" stroke=\"#b64c12\" stroke-width=\"1.6\"/>\n  <path d=\"M30 20V40M38 20V40M46 20V40M54 20V40M62 20V40M70 20V40M78 20V40\" stroke=\"#fff3e3\" stroke-width=\"1\" stroke-dasharray=\"2 2\"/>\n  <line x1=\"14\" y1=\"47\" x2=\"86\" y2=\"47\" stroke=\"#1f3155\" stroke-width=\"1.5\"/>\n</svg>"
  }
},
{
  "id": "s20",
  "grade": 7,
  "course": "cross",
  "title": {
    "vi": "Cây nào cao hơn, cây nào tăng chiều cao nhiều hơn?",
    "en": "Which plant is taller, and which grew more in height?"
  },
  "rows": [
    [
      {
        "lesson": "b7-growth",
        "tone": "gold",
        "label": {
          "vi": "Đo hai cây cùng trong hai tuần",
          "en": "Measure two plants over the same two weeks"
        },
        "badge": "A 10→18 cm · B 4→15 cm"
      }
    ],
    [
      {
        "lesson": "m7-data",
        "tone": "blue",
        "label": {
          "vi": "So sánh chiều cao ở cuối tuần hai",
          "en": "Compare final heights at week two"
        },
        "badge": "18 cm > 15 cm"
      },
      {
        "lesson": "m7-data-problems",
        "tone": "mint",
        "label": {
          "vi": "Tính mức tăng chiều cao sau hai tuần",
          "en": "Find the height gain over two weeks"
        },
        "badge": "+8 cm < +11 cm"
      }
    ],
    [
      {
        "lesson": "m7-data-problems",
        "tone": "violet",
        "label": {
          "vi": "Cây A đạt tổng chiều cao lớn hơn",
          "en": "Plant A reaches a greater final height"
        },
        "badge": "18 cm"
      },
      {
        "lesson": "b7-growth",
        "tone": "peach",
        "label": {
          "vi": "Cây B có mức tăng chiều cao lớn hơn",
          "en": "Plant B has a larger height increase"
        },
        "badge": "+11 cm"
      }
    ]
  ],
  "captions": [
    [
      {
        "vi": "Đọc giá trị cuối cùng của mỗi cây từ gốc 0 cm",
        "en": "Read each plant’s final height from the 0 cm baseline"
      },
      {
        "vi": "Lấy chiều cao cuối trừ chiều cao ban đầu của mỗi cây",
        "en": "Subtract starting height from final height for each plant"
      }
    ],
    [
      {
        "vi": "So sánh 18 cm với 15 cm",
        "en": "Compare 18 cm with 15 cm"
      },
      {
        "vi": "Cây B tăng 11 cm, nhiều hơn cây A tới 3 cm",
        "en": "Plant B gained 11 cm, 3 cm more than Plant A"
      }
    ]
  ],
  "note": {
    "vi": "Đây là số liệu ví dụ của hai cây đo trong cùng hai tuần với chiều cao ban đầu khác nhau. Chiều cao tăng thêm là một biểu hiện của sinh trưởng, khác với phát triển (như ra hoa, tạo quả) và chưa đủ suy ra nguyên nhân khi không có thí nghiệm kiểm soát yếu tố.",
    "en": "These are example figures for two plants measured over the same two weeks from different starting heights. Height gain reflects growth rather than full development (such as flowering or fruiting) and cannot establish a cause without a controlled experiment."
  },
  "check": {
    "question": {
      "vi": "Cây C tăng 12 cm trong 3 tuần, còn cây D tăng 10 cm trong 2 tuần. Tính theo mức tăng chiều cao trung bình mỗi tuần, cây nào tăng nhanh hơn?",
      "en": "Plant C grew 12 cm in 3 weeks, while Plant D grew 10 cm in 2 weeks. By average weekly height gain, which plant grew faster?"
    },
    "choices": [
      {
        "vi": "Cây C, vì tổng mức tăng 12 cm lớn hơn 10 cm",
        "en": "Plant C, because its 12 cm total gain exceeds 10 cm"
      },
      {
        "vi": "Cây D, vì trung bình 5 cm/tuần lớn hơn 4 cm/tuần",
        "en": "Plant D, because 5 cm/week exceeds 4 cm/week"
      }
    ],
    "correct": 1,
    "why": {
      "vi": "Khi thời gian theo dõi khác nhau, cần chia cho số tuần để so tốc độ tăng chiều cao. Cây C tăng 12 : 3 = 4 cm/tuần, còn cây D tăng 10 : 2 = 5 cm/tuần. Số liệu này chỉ nói về tốc độ sinh trưởng chiều cao, chưa đủ kết luận nguyên nhân hay toàn bộ sự phát triển.",
      "en": "When observation periods differ, divide by the number of weeks. Plant C averaged 12 ÷ 3 = 4 cm/week, while Plant D averaged 10 ÷ 2 = 5 cm/week. This compares height growth rate only, not its cause or full development."
    }
  },
  "art": {
    "1-0": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  <line x1=\"16\" y1=\"10\" x2=\"16\" y2=\"52\" stroke=\"#1f3155\" stroke-width=\"1.8\"/>\n  <line x1=\"16\" y1=\"52\" x2=\"88\" y2=\"52\" stroke=\"#1f3155\" stroke-width=\"1.8\"/>\n  <rect x=\"28\" y=\"16\" width=\"18\" height=\"36\" rx=\"2.5\" fill=\"#70b5f9\" stroke=\"#1d589e\" stroke-width=\"1.6\"/>\n  <rect x=\"58\" y=\"22\" width=\"18\" height=\"30\" rx=\"2.5\" fill=\"#7dcfc1\" stroke=\"#087968\" stroke-width=\"1.6\"/>\n  <line x1=\"16\" y1=\"16\" x2=\"82\" y2=\"16\" stroke=\"#1d589e\" stroke-width=\"1.2\" stroke-dasharray=\"3 2\"/>\n</svg>",
    "1-1": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  <line x1=\"16\" y1=\"10\" x2=\"16\" y2=\"52\" stroke=\"#1f3155\" stroke-width=\"1.8\"/>\n  <line x1=\"16\" y1=\"52\" x2=\"88\" y2=\"52\" stroke=\"#1f3155\" stroke-width=\"1.8\"/>\n  <rect x=\"28\" y=\"32\" width=\"18\" height=\"20\" fill=\"#d9ebff\" stroke=\"#7aa3d1\" stroke-width=\"1.2\"/>\n  <rect x=\"28\" y=\"16\" width=\"18\" height=\"16\" rx=\"2\" fill=\"#f5a65b\" stroke=\"#b64c12\" stroke-width=\"1.6\"/>\n  <rect x=\"58\" y=\"44\" width=\"18\" height=\"8\" fill=\"#d5f2e7\" stroke=\"#5aa88d\" stroke-width=\"1.2\"/>\n  <rect x=\"58\" y=\"22\" width=\"18\" height=\"22\" rx=\"2\" fill=\"#f5a65b\" stroke=\"#b64c12\" stroke-width=\"1.6\"/>\n</svg>"
  }
},
{
  "id": "s21",
  "grade": 3,
  "course": "toan3",
  "title": {
    "vi": "Một phần tư của hai giỏ có bằng nhau?",
    "en": "Is a quarter of each basket the same amount?"
  },
  "rows": [
    [
      {
        "lesson": "m3-fractions",
        "tone": "gold",
        "label": {
          "vi": "Cùng lấy 1/4 số quả mỗi giỏ",
          "en": "Take 1/4 of the fruit in each basket"
        },
        "badge": {
          "vi": "Chia 4 phần bằng nhau",
          "en": "4 equal groups"
        }
      }
    ],
    [
      {
        "lesson": "m3-mul-div",
        "tone": "blue",
        "label": {
          "vi": "Giỏ nhỏ có 8 quả chia đều 4 phần",
          "en": "Small basket of 8 split into 4 parts"
        },
        "badge": {
          "vi": "8 : 4 = 2 quả",
          "en": "8 ÷ 4 = 2 fruits"
        }
      },
      {
        "lesson": "m3-mul-div",
        "tone": "mint",
        "label": {
          "vi": "Giỏ lớn có 12 quả chia đều 4 phần",
          "en": "Large basket of 12 split into 4 parts"
        },
        "badge": {
          "vi": "12 : 4 = 3 quả",
          "en": "12 ÷ 4 = 3 fruits"
        }
      }
    ],
    [
      {
        "lesson": "m3-fractions",
        "tone": "peach",
        "label": {
          "vi": "Cùng là 1/4 nhưng số quả khác nhau",
          "en": "Both are 1/4, yet counts differ"
        },
        "badge": {
          "vi": "2 quả < 3 quả",
          "en": "2 < 3 fruits"
        }
      }
    ]
  ],
  "captions": [
    [
      {
        "vi": "Chia 8 quả thành 4 nhóm bằng nhau",
        "en": "Split 8 fruits into 4 equal groups"
      },
      {
        "vi": "Chia 12 quả thành 4 nhóm bằng nhau",
        "en": "Split 12 fruits into 4 equal groups"
      }
    ],
    [
      {
        "vi": "Khoanh 1 nhóm của giỏ nhỏ được 2 quả",
        "en": "Circle 1 group from 8 to get 2"
      },
      {
        "vi": "Khoanh 1 nhóm của giỏ lớn được 3 quả",
        "en": "Circle 1 group from 12 to get 3"
      }
    ]
  ],
  "note": {
    "vi": "Phân số 1/4 cho biết đã chia đều thành 4 phần và lấy 1 phần, còn số lượng thật sự phụ thuộc vào tổng ban đầu. Giỏ 8 quả cho 1/4 là 2 quả, còn giỏ 12 quả cho 1/4 là 3 quả.",
    "en": "The fraction 1/4 means splitting equally into 4 parts and taking 1 part, while the actual count depends on the starting whole. One quarter of 8 is 2, whereas one quarter of 12 is 3."
  },
  "check": {
    "question": {
      "vi": "An lấy 1/4 giỏ 12 quả. Bình lấy 1/2 giỏ 6 quả. Ai lấy nhiều hơn?",
      "en": "An takes a quarter of 12 fruits. Bình takes half of 6. Who takes more?"
    },
    "choices": [
      {
        "vi": "Bình lấy nhiều hơn",
        "en": "Bình takes more"
      },
      {
        "vi": "Hai bạn lấy bằng nhau",
        "en": "They take equal amounts"
      }
    ],
    "correct": 1,
    "why": {
      "vi": "12 : 4 = 3 và 6 : 2 = 3. Phần khác nhau nhưng mỗi bạn đều lấy 3 quả.",
      "en": "12 ÷ 4 = 3 and 6 ÷ 2 = 3. The fractions differ, yet both take 3 fruits."
    }
  },
  "art": {
    "1-0": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  <rect x=\"11\" y=\"12\" width=\"18\" height=\"36\" rx=\"4\" fill=\"#d9ecff\" stroke=\"#1d589e\" stroke-width=\"1.8\"/>\n  <line x1=\"31\" y1=\"14\" x2=\"31\" y2=\"46\" stroke=\"#9eb3ce\" stroke-width=\"1.2\" stroke-dasharray=\"2.5 2\"/>\n  <line x1=\"51\" y1=\"14\" x2=\"51\" y2=\"46\" stroke=\"#9eb3ce\" stroke-width=\"1.2\" stroke-dasharray=\"2.5 2\"/>\n  <line x1=\"71\" y1=\"14\" x2=\"71\" y2=\"46\" stroke=\"#9eb3ce\" stroke-width=\"1.2\" stroke-dasharray=\"2.5 2\"/>\n  <circle cx=\"20\" cy=\"23\" r=\"4.2\" fill=\"#e67e22\" stroke=\"#9c4209\" stroke-width=\"1.2\"/>\n  <circle cx=\"20\" cy=\"37\" r=\"4.2\" fill=\"#e67e22\" stroke=\"#9c4209\" stroke-width=\"1.2\"/>\n  <circle cx=\"41\" cy=\"23\" r=\"4.2\" fill=\"#f3b06b\" stroke=\"#9c4209\" stroke-width=\"1.1\"/>\n  <circle cx=\"41\" cy=\"37\" r=\"4.2\" fill=\"#f3b06b\" stroke=\"#9c4209\" stroke-width=\"1.1\"/>\n  <circle cx=\"61\" cy=\"23\" r=\"4.2\" fill=\"#f3b06b\" stroke=\"#9c4209\" stroke-width=\"1.1\"/>\n  <circle cx=\"61\" cy=\"37\" r=\"4.2\" fill=\"#f3b06b\" stroke=\"#9c4209\" stroke-width=\"1.1\"/>\n  <circle cx=\"81\" cy=\"23\" r=\"4.2\" fill=\"#f3b06b\" stroke=\"#9c4209\" stroke-width=\"1.1\"/>\n  <circle cx=\"81\" cy=\"37\" r=\"4.2\" fill=\"#f3b06b\" stroke=\"#9c4209\" stroke-width=\"1.1\"/>\n</svg>",
    "1-1": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  <rect x=\"11\" y=\"8\" width=\"18\" height=\"44\" rx=\"4\" fill=\"#d3f4ea\" stroke=\"#087968\" stroke-width=\"1.8\"/>\n  <line x1=\"31\" y1=\"10\" x2=\"31\" y2=\"50\" stroke=\"#9eb3ce\" stroke-width=\"1.2\" stroke-dasharray=\"2.5 2\"/>\n  <line x1=\"51\" y1=\"10\" x2=\"51\" y2=\"50\" stroke=\"#9eb3ce\" stroke-width=\"1.2\" stroke-dasharray=\"2.5 2\"/>\n  <line x1=\"71\" y1=\"10\" x2=\"71\" y2=\"50\" stroke=\"#9eb3ce\" stroke-width=\"1.2\" stroke-dasharray=\"2.5 2\"/>\n  <circle cx=\"20\" cy=\"17\" r=\"4\" fill=\"#e67e22\" stroke=\"#9c4209\" stroke-width=\"1.2\"/>\n  <circle cx=\"20\" cy=\"30\" r=\"4\" fill=\"#e67e22\" stroke=\"#9c4209\" stroke-width=\"1.2\"/>\n  <circle cx=\"20\" cy=\"43\" r=\"4\" fill=\"#e67e22\" stroke=\"#9c4209\" stroke-width=\"1.2\"/>\n  <circle cx=\"41\" cy=\"17\" r=\"4\" fill=\"#f3b06b\" stroke=\"#9c4209\" stroke-width=\"1.1\"/>\n  <circle cx=\"41\" cy=\"30\" r=\"4\" fill=\"#f3b06b\" stroke=\"#9c4209\" stroke-width=\"1.1\"/>\n  <circle cx=\"41\" cy=\"43\" r=\"4\" fill=\"#f3b06b\" stroke=\"#9c4209\" stroke-width=\"1.1\"/>\n  <circle cx=\"61\" cy=\"17\" r=\"4\" fill=\"#f3b06b\" stroke=\"#9c4209\" stroke-width=\"1.1\"/>\n  <circle cx=\"61\" cy=\"30\" r=\"4\" fill=\"#f3b06b\" stroke=\"#9c4209\" stroke-width=\"1.1\"/>\n  <circle cx=\"61\" cy=\"43\" r=\"4\" fill=\"#f3b06b\" stroke=\"#9c4209\" stroke-width=\"1.1\"/>\n  <circle cx=\"81\" cy=\"17\" r=\"4\" fill=\"#f3b06b\" stroke=\"#9c4209\" stroke-width=\"1.1\"/>\n  <circle cx=\"81\" cy=\"30\" r=\"4\" fill=\"#f3b06b\" stroke=\"#9c4209\" stroke-width=\"1.1\"/>\n  <circle cx=\"81\" cy=\"43\" r=\"4\" fill=\"#f3b06b\" stroke=\"#9c4209\" stroke-width=\"1.1\"/>\n</svg>"
  }
},
{
  "id": "s22",
  "grade": 3,
  "course": "toan3",
  "title": {
    "vi": "Vì sao 1 nghìn đổi được 10 trăm?",
    "en": "Why can we trade one thousand for ten hundreds?"
  },
  "rows": [
    [
      {
        "lesson": "m3-numbers-100000",
        "tone": "gold",
        "label": {
          "vi": "Có 2 thẻ nghìn, cần bớt 3 trăm",
          "en": "Start with 2 thousands, subtract 3 hundreds"
        },
        "badge": "2 000 − 300"
      }
    ],
    [
      {
        "lesson": "m3-numbers-100000",
        "tone": "blue",
        "label": {
          "vi": "Trước khi đổi có 2 nghìn, 0 trăm",
          "en": "Before trading, 2 thousands and 0 hundreds"
        },
        "badge": "2 000"
      },
      {
        "lesson": "m3-ops-100000",
        "tone": "mint",
        "label": {
          "vi": "Đổi 1 nghìn thành 10 thẻ trăm",
          "en": "Trade 1 thousand for 10 hundred-cards"
        },
        "badge": "1 000 + 10 × 100"
      }
    ],
    [
      {
        "lesson": "m3-ops-100000",
        "tone": "violet",
        "label": {
          "vi": "Bớt 3 trăm còn 1 700, thử lại đúng",
          "en": "Take 3 hundreds leaving 1,700, check by adding"
        },
        "badge": "1 700 + 300 = 2 000"
      }
    ]
  ],
  "captions": [
    [
      {
        "vi": "Hàng trăm đang là 0, chưa bớt được",
        "en": "Hundreds place is 0, cannot subtract yet"
      },
      {
        "vi": "Tách 1 thẻ nghìn ra 10 thẻ trăm",
        "en": "Regroup 1 thousand into 10 hundreds"
      }
    ],
    [
      {
        "vi": "Tổng giá trị vẫn là 2 000",
        "en": "The total value stays 2,000"
      },
      {
        "vi": "Lấy 10 trăm trừ 3 trăm còn 7 trăm",
        "en": "Subtract 3 from 10 hundreds leaving 7"
      }
    ]
  ],
  "note": {
    "vi": "Mỗi thẻ 1 nghìn có giá trị đúng bằng 10 thẻ 1 trăm. Khi đổi 2 nghìn thành 1 nghìn và 10 trăm, tổng vẫn là 2 000 nhưng ta có đủ thẻ trăm để trừ 300, còn 1 700. Thử lại bằng phép cộng ta được 1 700 + 300 = 2 000.",
    "en": "One thousand-card equals 10 hundred-cards in value. Trading 2 thousands into 1 thousand and 10 hundreds keeps the total at 2,000 while letting us subtract 300 to get 1,700. Checking by addition gives 1,700 + 300 = 2,000."
  },
  "check": {
    "question": {
      "vi": "An đổi 1 thẻ nghìn lấy 10 thẻ trăm nhưng vẫn giữ thẻ nghìn cũ. Tổng giá trị có giữ nguyên không?",
      "en": "An receives ten hundreds but also keeps the original thousand. Does the total stay the same?"
    },
    "choices": [
      {
        "vi": "Không, thừa 1 nghìn",
        "en": "No, there is an extra thousand"
      },
      {
        "vi": "Có, vì 10 trăm bằng 1 nghìn",
        "en": "Yes, ten hundreds equal one thousand"
      }
    ],
    "correct": 0,
    "why": {
      "vi": "Khi đổi, phải trả lại thẻ nghìn cũ. Giữ cả hai là tính cùng một nghìn hai lần.",
      "en": "A trade means giving back the old card. Keeping both counts the same thousand twice."
    }
  },
  "art": {
    "1-0": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  <rect x=\"10\" y=\"13\" width=\"22\" height=\"34\" rx=\"3.5\" fill=\"#f9d89c\" stroke=\"#9c5a09\" stroke-width=\"1.8\"/>\n  <rect x=\"36\" y=\"13\" width=\"22\" height=\"34\" rx=\"3.5\" fill=\"#f9d89c\" stroke=\"#9c5a09\" stroke-width=\"1.8\"/>\n  <rect x=\"66\" y=\"13\" width=\"24\" height=\"34\" rx=\"3.5\" fill=\"none\" stroke=\"#9eb3ce\" stroke-width=\"1.6\" stroke-dasharray=\"3 2.5\"/>\n</svg>",
    "1-1": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  <rect x=\"8\" y=\"13\" width=\"22\" height=\"34\" rx=\"3.5\" fill=\"#f9d89c\" stroke=\"#9c5a09\" stroke-width=\"1.8\"/>\n  <rect x=\"36\" y=\"13\" width=\"10\" height=\"15\" rx=\"2\" fill=\"#9fe3cf\" stroke=\"#087968\" stroke-width=\"1.4\"/>\n  <rect x=\"48\" y=\"13\" width=\"10\" height=\"15\" rx=\"2\" fill=\"#9fe3cf\" stroke=\"#087968\" stroke-width=\"1.4\"/>\n  <rect x=\"60\" y=\"13\" width=\"10\" height=\"15\" rx=\"2\" fill=\"#9fe3cf\" stroke=\"#087968\" stroke-width=\"1.4\"/>\n  <rect x=\"72\" y=\"13\" width=\"10\" height=\"15\" rx=\"2\" fill=\"#9fe3cf\" stroke=\"#087968\" stroke-width=\"1.4\"/>\n  <rect x=\"84\" y=\"13\" width=\"10\" height=\"15\" rx=\"2\" fill=\"#9fe3cf\" stroke=\"#087968\" stroke-width=\"1.4\"/>\n  <rect x=\"36\" y=\"32\" width=\"10\" height=\"15\" rx=\"2\" fill=\"#9fe3cf\" stroke=\"#087968\" stroke-width=\"1.4\"/>\n  <rect x=\"48\" y=\"32\" width=\"10\" height=\"15\" rx=\"2\" fill=\"#9fe3cf\" stroke=\"#087968\" stroke-width=\"1.4\"/>\n  <rect x=\"60\" y=\"32\" width=\"10\" height=\"15\" rx=\"2\" fill=\"#fde3c8\" stroke=\"#b64c12\" stroke-width=\"1.4\" stroke-dasharray=\"2.5 1.8\"/>\n  <rect x=\"72\" y=\"32\" width=\"10\" height=\"15\" rx=\"2\" fill=\"#fde3c8\" stroke=\"#b64c12\" stroke-width=\"1.4\" stroke-dasharray=\"2.5 1.8\"/>\n  <rect x=\"84\" y=\"32\" width=\"10\" height=\"15\" rx=\"2\" fill=\"#fde3c8\" stroke=\"#b64c12\" stroke-width=\"1.4\" stroke-dasharray=\"2.5 1.8\"/>\n</svg>"
  }
},
{
  "id": "s23",
  "grade": 3,
  "course": "tnxh3",
  "title": {
    "vi": "Chọn vật liệu cho chiếc túi dùng nhiều lần thế nào?",
    "en": "How do you choose material for a reusable bag?"
  },
  "rows": [
    [
      {
        "lesson": "s3-materials",
        "tone": "gold",
        "label": {
          "vi": "Cần chiếc túi bền để dùng nhiều lần",
          "en": "Need a sturdy bag for repeated use"
        },
        "badge": {
          "vi": "Đựng đồ hằng ngày",
          "en": "Everyday carrying"
        }
      }
    ],
    [
      {
        "lesson": "s3-materials",
        "tone": "blue",
        "label": {
          "vi": "Xem đồ cần đựng khô hay ướt",
          "en": "Check whether items are dry or wet"
        },
        "badge": {
          "vi": "Yêu cầu sử dụng",
          "en": "Use condition"
        }
      },
      {
        "lesson": "s3-use-wisely",
        "tone": "mint",
        "label": {
          "vi": "Xem túi có dễ giặt, lau sạch không",
          "en": "Check if the bag cleans easily"
        },
        "badge": {
          "vi": "Khả năng dùng lại",
          "en": "Reusability"
        }
      }
    ],
    [
      {
        "lesson": "s3-use-wisely",
        "tone": "violet",
        "label": {
          "vi": "Chọn đúng mẫu túi theo từng việc",
          "en": "Match each bag sample to the task"
        },
        "badge": {
          "vi": "Vải bố dày · Nhựa dày",
          "en": "Thick canvas · Thick plastic"
        }
      }
    ]
  ],
  "captions": [
    [
      {
        "vi": "Đồ khô hay đồ ướt cần vỏ khác nhau",
        "en": "Dry and wet items need different surfaces"
      },
      {
        "vi": "Dùng nhiều lần mới đỡ tốn vật liệu",
        "en": "Reusing often saves materials over time"
      }
    ],
    [
      {
        "vi": "Mẫu vải bố dày hợp đựng sách, đồ khô",
        "en": "Thick canvas suits books and dry goods"
      },
      {
        "vi": "Mẫu nhựa dày chống thấm hợp đựng đồ ướt",
        "en": "Thick waterproof plastic suits wet items"
      }
    ]
  ],
  "note": {
    "vi": "Mỗi mẫu vật liệu có ưu điểm riêng theo cách dùng. So sánh hai mẫu cụ thể cho thấy mẫu túi vải bố dày bền khi đựng sách và đồ khô, còn mẫu túi nhựa dẻo dày không thấm nước nên hợp đựng đồ ướt và lau khô để dùng lại.",
    "en": "Each material sample fits a specific task. Comparing two concrete bags shows thick canvas works well for books and dry items, while thick waterproof plastic suits wet items and wipes dry for reuse."
  },
  "check": {
    "question": {
      "vi": "Mẹ cần một chiếc túi dùng nhiều lần để đựng rau vừa rửa còn ướt. Nên chọn mẫu nào dưới đây?",
      "en": "Mom needs a reusable bag to carry freshly washed wet vegetables. Which sample should she pick?"
    },
    "choices": [
      {
        "vi": "Mẫu túi nhựa dẻo dày chống thấm, lau khô dùng lại",
        "en": "Thick waterproof plastic bag that wipes dry for reuse"
      },
      {
        "vi": "Mẫu túi giấy mỏng vì nhẹ, dễ gấp gọn hơn khi mang",
        "en": "Thin paper bag because it is light and folds easily"
      }
    ],
    "correct": 0,
    "why": {
      "vi": "Rau còn ướt sẽ làm mẫu túi giấy mỏng thấm nước và dễ rách, không dùng lại được. Mẫu túi nhựa dẻo dày không thấm nước, rửa sạch và lau khô thì dùng được nhiều lần.",
      "en": "Wet vegetables soak and tear a thin paper bag so it cannot be reused. A thick waterproof plastic bag resists water and can be washed, dried, and reused many times."
    }
  },
  "art": {
    "1-0": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  <path d=\"M22 20V14Q22 10 27 10Q32 10 32 14V20\" fill=\"none\" stroke=\"#9c5a09\" stroke-width=\"1.8\"/>\n  <rect x=\"14\" y=\"20\" width=\"26\" height=\"28\" rx=\"3\" fill=\"#f7e2bc\" stroke=\"#9c5a09\" stroke-width=\"1.8\"/>\n  <path d=\"M20 20V48M27 20V48M34 20V48M14 29H40M14 38H40\" stroke=\"#c89b54\" stroke-width=\"1\"/>\n  <path d=\"M68 20V14Q68 10 73 10Q78 10 78 14V20\" fill=\"none\" stroke=\"#1d589e\" stroke-width=\"1.8\"/>\n  <rect x=\"60\" y=\"20\" width=\"26\" height=\"28\" rx=\"3\" fill=\"#cfe8ff\" stroke=\"#1d589e\" stroke-width=\"1.8\"/>\n  <path d=\"M51 24Q54 29 51 32Q48 29 51 24Z\" fill=\"#3a86ff\"/>\n  <path d=\"M54 36Q57 41 54 44Q51 41 54 36Z\" fill=\"#3a86ff\"/>\n</svg>",
    "1-1": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  <path d=\"M44 25V20Q44 17 50 17Q56 17 56 20V25\" fill=\"none\" stroke=\"#087968\" stroke-width=\"1.8\"/>\n  <rect x=\"38\" y=\"25\" width=\"24\" height=\"22\" rx=\"3\" fill=\"#c7f2e4\" stroke=\"#087968\" stroke-width=\"1.8\"/>\n  <path d=\"M24 30A26 20 0 0 1 74 22\" fill=\"none\" stroke=\"#1d589e\" stroke-width=\"2\" stroke-linecap=\"round\"/>\n  <path d=\"M70 18L75 23L69 25\" fill=\"none\" stroke=\"#1d589e\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n  <path d=\"M76 30A26 20 0 0 1 26 38\" fill=\"none\" stroke=\"#087968\" stroke-width=\"2\" stroke-linecap=\"round\"/>\n  <path d=\"M30 42L25 37L31 35\" fill=\"none\" stroke=\"#087968\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n</svg>"
  }
},
{
  "id": "s24",
  "grade": 3,
  "course": "cross",
  "title": {
    "vi": "Biết đường dài bao nhiêu đã đủ để tìm đúng nơi chưa?",
    "en": "Is knowing the distance enough to find the right place?"
  },
  "rows": [
    [
      {
        "lesson": "m3-km",
        "tone": "gold",
        "label": {
          "vi": "Cùng đi 2 km từ cổng trường",
          "en": "Travel 2 km from the school gate"
        },
        "badge": "2 km = 2 000 m"
      }
    ],
    [
      {
        "lesson": "s3-directions",
        "tone": "blue",
        "label": {
          "vi": "Đi 2 km về phía Bắc tới thư viện",
          "en": "Go 2 km North to reach the library"
        },
        "badge": {
          "vi": "2 km · Bắc",
          "en": "2 km · North"
        }
      },
      {
        "lesson": "s3-directions",
        "tone": "mint",
        "label": {
          "vi": "Đi 2 km về phía Đông tới công viên",
          "en": "Go 2 km East to reach the park"
        },
        "badge": {
          "vi": "2 km · Đông",
          "en": "2 km · East"
        }
      }
    ],
    [
      {
        "lesson": "m3-km",
        "tone": "peach",
        "label": {
          "vi": "Cần cả khoảng cách lẫn hướng đi đúng",
          "en": "You need both distance and direction"
        },
        "badge": {
          "vi": "Độ dài + Hướng",
          "en": "Distance + Direction"
        }
      }
    ]
  ],
  "captions": [
    [
      {
        "vi": "Đi thẳng lên hướng Bắc đúng 2 km",
        "en": "Head straight North for 2 km"
      },
      {
        "vi": "Đi sang phải hướng Đông đúng 2 km",
        "en": "Head right toward East for 2 km"
      }
    ],
    [
      {
        "vi": "Cùng 2 km nhưng tới thư viện phía Bắc",
        "en": "Same 2 km leads to the North library"
      },
      {
        "vi": "Cùng 2 km nhưng tới công viên phía Đông",
        "en": "Same 2 km leads to the East park"
      }
    ]
  ],
  "note": {
    "vi": "Mũi tên nhỏ chỉ hướng Bắc. Hai đường dài bằng nhau và vạch giữa mỗi đường đánh dấu 1 km.",
    "en": "The small arrow points north. Both routes have equal length, with a tick at 1 km."
  },
  "check": {
    "question": {
      "vi": "Từ cổng trường, nhà Nam cách 1 km về phía Tây, còn hiệu sách cách 1 km về phía Nam. Chỉ biết một nơi cách cổng trường 1 km, em có chắc tìm đúng hiệu sách không?",
      "en": "From the school gate, Nam’s house is 1 km West and the bookstore is 1 km South. Knowing only that a place is 1 km from the gate, can you be sure you will find the bookstore?"
    },
    "choices": [
      {
        "vi": "Chắc chắn tìm đúng, vì chỉ cần đo đúng 1 km",
        "en": "Yes, measuring exactly 1 km is enough"
      },
      {
        "vi": "Chưa chắc, vì còn phải biết đi về phía Nam",
        "en": "No, you must also know to head South"
      }
    ],
    "correct": 1,
    "why": {
      "vi": "Cả nhà Nam và hiệu sách đều cách cổng trường 1 km nhưng nằm ở hai hướng khác nhau. Muốn tới đúng hiệu sách, em cần biết cả khoảng cách 1 km lẫn phương Nam.",
      "en": "Both Nam’s house and the bookstore are 1 km from the gate in different directions. Reaching the bookstore requires knowing both the 1 km distance and the South direction."
    }
  },
  "art": {
    "1-0": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  <line x1=\"84\" y1=\"24\" x2=\"84\" y2=\"10\" stroke=\"#1f3155\" stroke-width=\"1.6\" stroke-linecap=\"round\"/>\n  <path d=\"M80.5 14L84 9.5L87.5 14\" fill=\"none\" stroke=\"#1f3155\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n  <line x1=\"32\" y1=\"46\" x2=\"32\" y2=\"18\" stroke=\"#1d589e\" stroke-width=\"2.4\" stroke-linecap=\"round\"/>\n  <path d=\"M28 22L32 16L36 22\" fill=\"none\" stroke=\"#1d589e\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n  <line x1=\"29.5\" y1=\"31\" x2=\"34.5\" y2=\"31\" stroke=\"#1d589e\" stroke-width=\"1.4\"/>\n  <circle cx=\"32\" cy=\"46\" r=\"3.4\" fill=\"#f5b841\" stroke=\"#9c5a09\" stroke-width=\"1.5\"/>\n  <rect x=\"27.5\" y=\"9\" width=\"9\" height=\"6\" rx=\"1.5\" fill=\"#9ecbff\" stroke=\"#1d589e\" stroke-width=\"1.5\"/>\n</svg>",
    "1-1": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  <line x1=\"84\" y1=\"24\" x2=\"84\" y2=\"10\" stroke=\"#1f3155\" stroke-width=\"1.6\" stroke-linecap=\"round\"/>\n  <path d=\"M80.5 14L84 9.5L87.5 14\" fill=\"none\" stroke=\"#1f3155\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n  <line x1=\"32\" y1=\"46\" x2=\"60\" y2=\"46\" stroke=\"#087968\" stroke-width=\"2.4\" stroke-linecap=\"round\"/>\n  <path d=\"M56 42L62 46L56 50\" fill=\"none\" stroke=\"#087968\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n  <line x1=\"47\" y1=\"43.5\" x2=\"47\" y2=\"48.5\" stroke=\"#087968\" stroke-width=\"1.4\"/>\n  <circle cx=\"32\" cy=\"46\" r=\"3.4\" fill=\"#f5b841\" stroke=\"#9c5a09\" stroke-width=\"1.5\"/>\n  <circle cx=\"67\" cy=\"46\" r=\"4.2\" fill=\"#9fe3cf\" stroke=\"#087968\" stroke-width=\"1.5\"/>\n</svg>"
  }
},
{
  "id": "s25",
  "grade": 7,
  "course": "toan7",
  "title": {
    "vi": "Vì sao khi chuyển vế lại đổi dấu?",
    "en": "Why does moving a term across the equals sign flip its sign?"
  },
  "rows": [
    [
      {
        "lesson": "m7-order-transpose",
        "tone": "gold",
        "label": {
          "vi": "Hai vế đẳng thức luôn giữ cân bằng",
          "en": "Both sides of an equation stay balanced"
        },
        "badge": "x + 3 = 7"
      }
    ],
    [
      {
        "lesson": "m7-rational",
        "tone": "blue",
        "label": {
          "vi": "Trừ cùng 3 ở cả hai vế để giữ cân",
          "en": "Subtract 3 from both sides to stay balanced"
        },
        "badge": "x + 3 − 3 = 7 − 3"
      },
      {
        "lesson": "m7-order-transpose",
        "tone": "mint",
        "label": {
          "vi": "Viết gọn bằng cách chuyển +3 thành −3",
          "en": "Write the shortcut by moving +3 as −3"
        },
        "badge": "x = 7 − 3"
      }
    ],
    [
      {
        "lesson": "m7-order-transpose",
        "tone": "violet",
        "label": {
          "vi": "Cùng cho nghiệm x = 4, thay lại đúng",
          "en": "Both give x = 4, verified by substitution"
        },
        "badge": "4 + 3 = 7"
      }
    ]
  ],
  "captions": [
    [
      {
        "vi": "Bớt 3 đơn vị ở cả hai đĩa cân để giữ thăng bằng",
        "en": "Remove 3 units from both pans to keep balance"
      },
      {
        "vi": "Bỏ bước 3 − 3 = 0 bằng quy tắc chuyển vế",
        "en": "Skip writing 3 − 3 = 0 via the transpose rule"
      }
    ],
    [
      {
        "vi": "Vế trái chỉ còn x, vế phải còn 7 − 3 = 4",
        "en": "Left side leaves x, right side gives 7 − 3 = 4"
      },
      {
        "vi": "Quy tắc chuyển vế chính là phép trừ hai vế viết tắt",
        "en": "Transposing is just subtracting both sides in shorthand"
      }
    ]
  ],
  "note": {
    "vi": "Cân là hình minh hoạ. Bỏ 3 đơn vị ở mỗi bên thì cân vẫn thăng bằng. Chuyển vế đổi dấu là cách viết gọn phép trừ đó.",
    "en": "The balance illustrates equality. Remove three units from each side and the scales stay level. Moving a term and changing its sign is shorthand for this subtraction."
  },
  "check": {
    "question": {
      "vi": "Giải x − 2,5 = 4,5 bằng quy tắc chuyển vế. Giá trị x nào đúng khi thay lại kiểm tra?",
      "en": "Solve x − 2.5 = 4.5 by transposing. Which value of x checks out?"
    },
    "choices": [
      {
        "vi": "x = 2, vì chuyển 2,5 sang vế phải giữ nguyên dấu trừ",
        "en": "x = 2, by moving 2.5 to the right with a minus sign"
      },
      {
        "vi": "x = 7, vì 7 − 2,5 = 4,5",
        "en": "x = 7, because 7 − 2.5 = 4.5"
      }
    ],
    "correct": 1,
    "why": {
      "vi": "Cộng 2,5 vào cả hai vế ta được x = 4,5 + 2,5 = 7, tức chuyển −2,5 sang vế phải phải đổi thành +2,5. Thay x = 7 vào đẳng thức ban đầu thấy 7 − 2,5 = 4,5 đúng.",
      "en": "Adding 2.5 to both sides gives x = 4.5 + 2.5 = 7, meaning −2.5 becomes +2.5 across the equals sign. Substituting x = 7 confirms 7 − 2.5 = 4.5."
    }
  },
  "art": {
    "1-0": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  <polygon points=\"50,36 44,50 56,50\" fill=\"#d7e2f0\" stroke=\"#1f3155\" stroke-width=\"1.6\"/>\n  <line x1=\"12\" y1=\"36\" x2=\"88\" y2=\"36\" stroke=\"#1f3155\" stroke-width=\"2\" stroke-linecap=\"round\"/>\n  <rect x=\"14\" y=\"22\" width=\"14\" height=\"14\" rx=\"2\" fill=\"#9ecbff\" stroke=\"#1d589e\" stroke-width=\"1.6\"/>\n  <rect x=\"30\" y=\"29\" width=\"5\" height=\"7\" rx=\"1\" fill=\"#fde3c8\" stroke=\"#b64c12\" stroke-width=\"1.2\" stroke-dasharray=\"2 1.2\"/>\n  <rect x=\"36\" y=\"29\" width=\"5\" height=\"7\" rx=\"1\" fill=\"#fde3c8\" stroke=\"#b64c12\" stroke-width=\"1.2\" stroke-dasharray=\"2 1.2\"/>\n  <rect x=\"42\" y=\"29\" width=\"5\" height=\"7\" rx=\"1\" fill=\"#fde3c8\" stroke=\"#b64c12\" stroke-width=\"1.2\" stroke-dasharray=\"2 1.2\"/>\n  <rect x=\"54\" y=\"29\" width=\"5\" height=\"7\" rx=\"1\" fill=\"#9fe3cf\" stroke=\"#087968\" stroke-width=\"1.2\"/>\n  <rect x=\"60\" y=\"29\" width=\"5\" height=\"7\" rx=\"1\" fill=\"#9fe3cf\" stroke=\"#087968\" stroke-width=\"1.2\"/>\n  <rect x=\"66\" y=\"29\" width=\"5\" height=\"7\" rx=\"1\" fill=\"#9fe3cf\" stroke=\"#087968\" stroke-width=\"1.2\"/>\n  <rect x=\"72\" y=\"29\" width=\"5\" height=\"7\" rx=\"1\" fill=\"#9fe3cf\" stroke=\"#087968\" stroke-width=\"1.2\"/>\n  <rect x=\"54\" y=\"20\" width=\"5\" height=\"7\" rx=\"1\" fill=\"#fde3c8\" stroke=\"#b64c12\" stroke-width=\"1.2\" stroke-dasharray=\"2 1.2\"/>\n  <rect x=\"60\" y=\"20\" width=\"5\" height=\"7\" rx=\"1\" fill=\"#fde3c8\" stroke=\"#b64c12\" stroke-width=\"1.2\" stroke-dasharray=\"2 1.2\"/>\n  <rect x=\"66\" y=\"20\" width=\"5\" height=\"7\" rx=\"1\" fill=\"#fde3c8\" stroke=\"#b64c12\" stroke-width=\"1.2\" stroke-dasharray=\"2 1.2\"/>\n</svg>",
    "1-1": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  <line x1=\"50\" y1=\"10\" x2=\"50\" y2=\"50\" stroke=\"#9eb3ce\" stroke-width=\"1.4\" stroke-dasharray=\"3 2.5\"/>\n  <rect x=\"14\" y=\"28\" width=\"16\" height=\"14\" rx=\"2\" fill=\"#9ecbff\" stroke=\"#1d589e\" stroke-width=\"1.6\"/>\n  <rect x=\"33\" y=\"31\" width=\"12\" height=\"11\" rx=\"2\" fill=\"#fde3c8\" stroke=\"#b64c12\" stroke-width=\"1.4\" stroke-dasharray=\"2.5 1.5\"/>\n  <path d=\"M39 29Q55 12 73 24\" fill=\"none\" stroke=\"#b64c12\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n  <path d=\"M69 25L74 25L72 20\" fill=\"none\" stroke=\"#b64c12\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n  <rect x=\"56\" y=\"28\" width=\"18\" height=\"14\" rx=\"2\" fill=\"#9fe3cf\" stroke=\"#087968\" stroke-width=\"1.6\"/>\n  <rect x=\"74\" y=\"28\" width=\"13\" height=\"14\" rx=\"2\" fill=\"#fde3c8\" stroke=\"#b64c12\" stroke-width=\"1.4\" stroke-dasharray=\"2.5 1.5\"/>\n</svg>"
  }
},
{
  "id": "s26",
  "grade": 7,
  "course": "toan7",
  "title": {
    "vi": "Khi nào đường từ đỉnh tới trung điểm cũng vuông góc với đáy?",
    "en": "When is a median from a vertex also perpendicular to the base?"
  },
  "rows": [
    [
      {
        "lesson": "m7-triangle-medians-bisectors",
        "tone": "gold",
        "label": {
          "vi": "Kẻ đường trung tuyến nối đỉnh A với trung điểm M",
          "en": "Draw median AM to the midpoint M of BC"
        },
        "badge": "BM = MC"
      }
    ],
    [
      {
        "lesson": "m7-isosceles",
        "tone": "blue",
        "label": {
          "vi": "Khi tam giác cân tại A thì AM vuông góc đáy",
          "en": "When isosceles at A, AM is perpendicular to BC"
        },
        "badge": "AB = AC · 90°"
      },
      {
        "lesson": "m7-triangle-perpendicular-altitudes",
        "tone": "mint",
        "label": {
          "vi": "Khi AB khác AC thì AM nghiêng, tách khỏi trung trực",
          "en": "When AB ≠ AC, AM tilts away from the bisector"
        },
        "badge": "AB ≠ AC · ∠AMB ≈ 65°"
      }
    ],
    [
      {
        "lesson": "m7-triangle-perpendicular-altitudes",
        "tone": "violet",
        "label": {
          "vi": "AM vuông góc BC khi và chỉ khi AB = AC",
          "en": "AM is perpendicular to BC exactly when AB = AC"
        },
        "badge": {
          "vi": "Đúng tại đỉnh cân",
          "en": "Apex only"
        }
      }
    ]
  ],
  "captions": [
    [
      {
        "vi": "Hai cạnh bên AB và AC bằng nhau tạo đối xứng qua AM",
        "en": "Equal sides AB and AC make the triangle symmetric"
      },
      {
        "vi": "Hai cạnh bên không bằng nhau nên A lệch khỏi đường trung trực",
        "en": "Unequal sides place A off the perpendicular bisector"
      }
    ],
    [
      {
        "vi": "AM vừa chia đôi đáy vừa tạo góc vuông 90° với BC",
        "en": "AM both bisects the base and meets BC at 90°"
      },
      {
        "vi": "Đường trung trực vẫn vuông góc tại M nhưng không đi qua A",
        "en": "The perpendicular bisector meets M at 90° but misses A"
      }
    ]
  ],
  "note": {
    "vi": "M là trung điểm BC. Nét cam là trung tuyến AM. Đường trung trực của BC đi qua M và vuông góc với BC. Khi AB = AC, đường thẳng AM chính là đường trung trực đó.",
    "en": "M is the midpoint of BC. Orange marks the median AM. The perpendicular bisector of BC passes through M at right angles to BC. When AB = AC, line AM is that bisector."
  },
  "check": {
    "question": {
      "vi": "Tam giác ABC cân tại A có AB = AC = 5 cm và BC = 6 cm. Đường trung tuyến kẻ từ đỉnh B tới trung điểm cạnh AC có vuông góc với AC không?",
      "en": "Triangle ABC is isosceles at A with AB = AC = 5 cm and BC = 6 cm. Is the median from vertex B to the midpoint of AC perpendicular to AC?"
    },
    "choices": [
      {
        "vi": "Không, vì tam giác không cân tại đỉnh B",
        "en": "No, because the triangle is not isosceles at B"
      },
      {
        "vi": "Có, vì mọi đường trung tuyến trong tam giác cân đều vuông góc",
        "en": "Yes, because every median in an isosceles triangle is perpendicular"
      }
    ],
    "correct": 0,
    "why": {
      "vi": "Tính chất trung tuyến vuông góc cạnh đối chỉ đúng tại đỉnh có hai cạnh kề bằng nhau (đỉnh A). Tại đỉnh B, hai cạnh BA = 5 cm và BC = 6 cm khác nhau nên trung tuyến kẻ từ B không vuông góc với AC.",
      "en": "A median is perpendicular to the opposite side only from a vertex with two equal adjacent sides (vertex A). At vertex B, BA = 5 cm and BC = 6 cm differ, so the median from B is not perpendicular to AC."
    }
  },
  "art": {
    "1-0": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  <polygon points=\"50,10 20,48 80,48\" fill=\"#e6f2ff\" stroke=\"#1d589e\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n  <line x1=\"50\" y1=\"10\" x2=\"50\" y2=\"48\" stroke=\"#b64c12\" stroke-width=\"2\"/>\n  <polyline points=\"50,42 56,42 56,48\" fill=\"none\" stroke=\"#b64c12\" stroke-width=\"1.5\"/>\n  <line x1=\"33\" y1=\"27\" x2=\"37\" y2=\"30\" stroke=\"#1d589e\" stroke-width=\"1.6\"/>\n  <line x1=\"67\" y1=\"27\" x2=\"63\" y2=\"30\" stroke=\"#1d589e\" stroke-width=\"1.6\"/>\n  <line x1=\"34\" y1=\"45.5\" x2=\"34\" y2=\"50.5\" stroke=\"#1d589e\" stroke-width=\"1.4\"/>\n  <line x1=\"37\" y1=\"45.5\" x2=\"37\" y2=\"50.5\" stroke=\"#1d589e\" stroke-width=\"1.4\"/>\n  <line x1=\"63\" y1=\"45.5\" x2=\"63\" y2=\"50.5\" stroke=\"#1d589e\" stroke-width=\"1.4\"/>\n  <line x1=\"66\" y1=\"45.5\" x2=\"66\" y2=\"50.5\" stroke=\"#1d589e\" stroke-width=\"1.4\"/>\n  <circle cx=\"50\" cy=\"48\" r=\"2.2\" fill=\"#b64c12\"/>\n</svg>",
    "1-1": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  <polygon points=\"32,10 16,48 84,48\" fill=\"#e2f7f0\" stroke=\"#087968\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n  <line x1=\"50\" y1=\"10\" x2=\"50\" y2=\"48\" stroke=\"#64748b\" stroke-width=\"1.4\" stroke-dasharray=\"3 2\"/>\n  <polyline points=\"50,43 55,43 55,48\" fill=\"none\" stroke=\"#64748b\" stroke-width=\"1.2\"/>\n  <line x1=\"32\" y1=\"10\" x2=\"50\" y2=\"48\" stroke=\"#b64c12\" stroke-width=\"2\"/>\n  <line x1=\"31\" y1=\"45.5\" x2=\"31\" y2=\"50.5\" stroke=\"#087968\" stroke-width=\"1.4\"/>\n  <line x1=\"34\" y1=\"45.5\" x2=\"34\" y2=\"50.5\" stroke=\"#087968\" stroke-width=\"1.4\"/>\n  <line x1=\"66\" y1=\"45.5\" x2=\"66\" y2=\"50.5\" stroke=\"#087968\" stroke-width=\"1.4\"/>\n  <line x1=\"69\" y1=\"45.5\" x2=\"69\" y2=\"50.5\" stroke=\"#087968\" stroke-width=\"1.4\"/>\n  <circle cx=\"50\" cy=\"48\" r=\"2.2\" fill=\"#b64c12\"/>\n</svg>"
  }
},
{
  "id": "s27",
  "grade": 7,
  "course": "vatly7",
  "title": {
    "vi": "Vì sao cần cẩu có thể hút rồi thả sắt?",
    "en": "Why can an industrial crane pick up and then drop scrap iron?"
  },
  "rows": [
    [
      {
        "lesson": "p7-magnet",
        "tone": "gold",
        "label": {
          "vi": "Cùng đưa lại gần các thanh sắt phế liệu",
          "en": "Bring each magnet near the same iron bars"
        },
        "badge": {
          "vi": "Vật liệu từ · Sắt",
          "en": "Magnetic · Iron"
        }
      }
    ],
    [
      {
        "lesson": "p7-magnet",
        "tone": "blue",
        "label": {
          "vi": "Nam châm vĩnh cửu giữ từ tính lâu dài",
          "en": "A permanent magnet keeps its magnetism"
        },
        "badge": {
          "vi": "Không tắt được",
          "en": "Always on"
        }
      },
      {
        "lesson": "p7-electromagnet",
        "tone": "mint",
        "label": {
          "vi": "Nam châm điện lõi sắt non bật tắt bằng điện",
          "en": "Soft-iron electromagnet switches with current"
        },
        "badge": {
          "vi": "Đóng / ngắt mạch",
          "en": "Switch on / off"
        }
      }
    ],
    [
      {
        "lesson": "p7-magnet",
        "tone": "peach",
        "label": {
          "vi": "Hút được sắt nhưng khó thả nhanh khi di chuyển",
          "en": "Lifts iron easily but is hard to release"
        },
        "badge": {
          "vi": "Khó nhả vật",
          "en": "Hard to drop"
        }
      },
      {
        "lesson": "p7-electromagnet",
        "tone": "violet",
        "label": {
          "vi": "Ngắt dòng điện thì lực hút giảm mạnh",
          "en": "Switching off greatly reduces the attraction"
        },
        "badge": {
          "vi": "Hút rồi thả gọn",
          "en": "Lift & release"
        }
      }
    ]
  ],
  "captions": [
    [
      {
        "vi": "Từ trường tồn tại sẵn dù không có dòng điện",
        "en": "Magnetic field stays present without electric current"
      },
      {
        "vi": "Cuộn dây có dòng điện làm lõi sắt non nhiễm từ",
        "en": "Current in the coil magnetises the soft-iron core"
      }
    ],
    [
      {
        "vi": "Muốn tách khối sắt nặng phải kéo gỡ rất tốn sức",
        "en": "Detaching heavy iron requires strong mechanical pull"
      },
      {
        "vi": "Ngắt dòng điện làm lõi sắt non mất gần hết từ tính",
        "en": "Cutting current makes the soft iron lose magnetism"
      }
    ]
  ],
  "note": {
    "vi": "Dòng điện tạo từ trường. Khi ngắt dòng, lõi sắt non chỉ còn từ tính rất yếu. Nhờ đó cần cẩu có thể thả sắt.",
    "en": "Current generates a magnetic field. When it stops, soft iron retains very little magnetism, so a crane can release the iron."
  },
  "check": {
    "question": {
      "vi": "Cần cẩu nam châm điện đang đưa qua một đống gồm thanh sắt và tấm nhôm. Khi đóng mạch rồi ngắt mạch, điều gì xảy ra?",
      "en": "An electromagnet crane passes over a pile of iron bars and aluminium sheets. What happens when current is switched on and then off?"
    },
    "choices": [
      {
        "vi": "Cả thanh sắt lẫn tấm nhôm đều bị hút lên rồi rơi xuống",
        "en": "Both iron bars and aluminium sheets are lifted and dropped"
      },
      {
        "vi": "Chỉ thanh sắt bị hút lên rồi rơi khi ngắt điện",
        "en": "Only the iron bars are lifted and dropped when switched off"
      }
    ],
    "correct": 1,
    "why": {
      "vi": "Trong ví dụ này, nam châm hút thanh sắt đủ mạnh để nhấc lên. Lực hút lên nhôm quá yếu để nhấc tấm nhôm.",
      "en": "The attraction is strong enough to lift iron in this example, but far too weak to lift the aluminium sheet."
    }
  },
  "art": {
    "1-0": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  <rect x=\"26\" y=\"10\" width=\"24\" height=\"14\" rx=\"2\" fill=\"#e05a5a\" stroke=\"#8f1d1d\" stroke-width=\"1.6\"/>\n  <rect x=\"50\" y=\"10\" width=\"24\" height=\"14\" rx=\"2\" fill=\"#4f93e6\" stroke=\"#1d589e\" stroke-width=\"1.6\"/>\n  <path d=\"M36 24Q50 32 64 24\" fill=\"none\" stroke=\"#64748b\" stroke-width=\"1.2\" stroke-dasharray=\"2.5 1.8\"/>\n  <rect x=\"30\" y=\"29\" width=\"40\" height=\"11\" rx=\"2\" fill=\"#cbd5e1\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n  <line x1=\"50\" y1=\"48\" x2=\"50\" y2=\"42\" stroke=\"#1d589e\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n  <path d=\"M46.5 45L50 41L53.5 45\" fill=\"none\" stroke=\"#1d589e\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n</svg>",
    "1-1": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  <line x1=\"50\" y1=\"8\" x2=\"50\" y2=\"52\" stroke=\"#cbd5e1\" stroke-width=\"1.2\" stroke-dasharray=\"2.5 2\"/>\n  <rect x=\"12\" y=\"14\" width=\"28\" height=\"10\" rx=\"2\" fill=\"#9fe3cf\" stroke=\"#087968\" stroke-width=\"1.5\"/>\n  <path d=\"M16 12V26M21 12V26M26 12V26M31 12V26M36 12V26\" stroke=\"#b64c12\" stroke-width=\"1.5\"/>\n  <rect x=\"14\" y=\"29\" width=\"24\" height=\"9\" rx=\"1.8\" fill=\"#cbd5e1\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  <circle cx=\"26\" cy=\"8\" r=\"2.2\" fill=\"#087968\"/>\n  <rect x=\"60\" y=\"14\" width=\"28\" height=\"10\" rx=\"2\" fill=\"#e2e8f0\" stroke=\"#64748b\" stroke-width=\"1.5\"/>\n  <path d=\"M64 12V26M69 12V26M74 12V26M79 12V26M84 12V26\" stroke=\"#94a3b8\" stroke-width=\"1.5\"/>\n  <circle cx=\"74\" cy=\"8\" r=\"2.2\" fill=\"none\" stroke=\"#64748b\" stroke-width=\"1.4\"/>\n  <rect x=\"62\" y=\"42\" width=\"24\" height=\"9\" rx=\"1.8\" fill=\"#cbd5e1\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  <line x1=\"74\" y1=\"30\" x2=\"74\" y2=\"39\" stroke=\"#b64c12\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n  <path d=\"M70.5 36L74 40L77.5 36\" fill=\"none\" stroke=\"#b64c12\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n</svg>"
  }
},
{
  "id": "s28",
  "grade": 7,
  "course": "hoahoc7",
  "title": {
    "vi": "Vì sao hai nguyên tố ở cùng một hàng nhưng khác nhóm?",
    "en": "Why are two elements in the same row yet in different groups?"
  },
  "rows": [
    [
      {
        "lesson": "c7-periodic-table",
        "tone": "gold",
        "label": {
          "vi": "Cùng nằm ở hàng ngang chu kì 2 của bảng",
          "en": "Both sit in period 2 of the periodic table"
        },
        "badge": "Li (Z = 3) · F (Z = 9)"
      }
    ],
    [
      {
        "lesson": "c7-atom",
        "tone": "blue",
        "label": {
          "vi": "Nguyên tử Li trung hoà có 2 lớp, ngoài cùng 1 e⁻",
          "en": "Neutral Li atom has 2 shells, 1 outer electron"
        },
        "badge": {
          "vi": "2, 1 · Nhóm IA",
          "en": "2, 1 · Group IA"
        }
      },
      {
        "lesson": "c7-atom",
        "tone": "mint",
        "label": {
          "vi": "Nguyên tử F trung hoà có 2 lớp, ngoài cùng 7 e⁻",
          "en": "Neutral F atom has 2 shells, 7 outer electrons"
        },
        "badge": {
          "vi": "2, 7 · Nhóm VIIA",
          "en": "2, 7 · Group VIIA"
        }
      }
    ],
    [
      {
        "lesson": "c7-elements",
        "tone": "violet",
        "label": {
          "vi": "Cùng chu kì, khác nhóm",
          "en": "Same period, different groups"
        },
        "badge": {
          "vi": "Cùng chu kì · Khác nhóm A",
          "en": "Same period · Different group A"
        }
      }
    ]
  ],
  "captions": [
    [
      {
        "vi": "Số hiệu Z = 3 nên có 3 electron xếp vào 2 lớp",
        "en": "Atomic number Z = 3 puts 3 electrons in 2 shells"
      },
      {
        "vi": "Số hiệu Z = 9 nên có 9 electron xếp vào 2 lớp",
        "en": "Atomic number Z = 9 puts 9 electrons in 2 shells"
      }
    ],
    [
      {
        "vi": "Có 1 electron lớp ngoài cùng nên Li ở nhóm IA",
        "en": "1 outer electron places lithium in Group IA"
      },
      {
        "vi": "Có 7 electron lớp ngoài cùng nên F ở nhóm VIIA",
        "en": "7 outer electrons place fluorine in Group VIIA"
      }
    ]
  ],
  "note": {
    "vi": "Với các nguyên tố nhóm A (trong 20 nguyên tố đầu, trừ ngoại lệ helium), số thứ tự chu kì bằng số lớp electron và số thứ tự nhóm A bằng số electron ở lớp ngoài cùng. Vì thế lithium (2, 1) và fluorine (2, 7) cùng hàng chu kì 2 nhưng nằm ở hai nhóm khác nhau.",
    "en": "For main-group (A) elements in the first 20 (excluding helium), the period equals the number of electron shells and the group A number equals the outer-shell electron count. Thus lithium (2, 1) and fluorine (2, 7) share period 2 yet belong to different groups."
  },
  "check": {
    "question": {
      "vi": "Nguyên tử magnesium (Mg, Z = 12) trung hoà có phân bố electron theo lớp là 2, 8, 2. Magnesium nằm ở chu kì nào và nhóm nào?",
      "en": "A neutral magnesium atom (Mg, Z = 12) has electron shells 2, 8, 2. Which period and group is magnesium in?"
    },
    "choices": [
      {
        "vi": "Chu kì 3 và nhóm IIA",
        "en": "Period 3 and Group IIA"
      },
      {
        "vi": "Chu kì 2 và nhóm IIIA vì lớp ngoài có 2 electron",
        "en": "Period 2 and Group IIIA because of 2 outer electrons"
      }
    ],
    "correct": 0,
    "why": {
      "vi": "Phân bố 2, 8, 2 có đúng 3 lớp electron nên Mg thuộc chu kì 3, và có 2 electron ở lớp ngoài cùng nên thuộc nhóm IIA.",
      "en": "The arrangement 2, 8, 2 has 3 electron shells so Mg is in period 3, and 2 outer-shell electrons place it in Group IIA."
    }
  },
  "art": {
    "1-0": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  <circle cx=\"50\" cy=\"30\" r=\"21\" fill=\"none\" stroke=\"#9eb3ce\" stroke-width=\"1.3\"/>\n  <circle cx=\"50\" cy=\"30\" r=\"12\" fill=\"none\" stroke=\"#9eb3ce\" stroke-width=\"1.3\"/>\n  <circle cx=\"50\" cy=\"30\" r=\"5.5\" fill=\"#f5b841\" stroke=\"#9c5a09\" stroke-width=\"1.5\"/>\n  <circle cx=\"38\" cy=\"30\" r=\"2.2\" fill=\"#1d589e\"/>\n  <circle cx=\"62\" cy=\"30\" r=\"2.2\" fill=\"#1d589e\"/>\n  <circle cx=\"71\" cy=\"30\" r=\"2.6\" fill=\"#d9480f\"/>\n</svg>",
    "1-1": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  <circle cx=\"50\" cy=\"30\" r=\"21\" fill=\"none\" stroke=\"#9eb3ce\" stroke-width=\"1.3\"/>\n  <circle cx=\"50\" cy=\"30\" r=\"12\" fill=\"none\" stroke=\"#9eb3ce\" stroke-width=\"1.3\"/>\n  <circle cx=\"50\" cy=\"30\" r=\"5.5\" fill=\"#f5b841\" stroke=\"#9c5a09\" stroke-width=\"1.5\"/>\n  <circle cx=\"38\" cy=\"30\" r=\"2.2\" fill=\"#1d589e\"/>\n  <circle cx=\"62\" cy=\"30\" r=\"2.2\" fill=\"#1d589e\"/>\n  <circle cx=\"71\" cy=\"30\" r=\"2.4\" fill=\"#087968\"/>\n  <circle cx=\"63.1\" cy=\"46.4\" r=\"2.4\" fill=\"#087968\"/>\n  <circle cx=\"45.3\" cy=\"50.5\" r=\"2.4\" fill=\"#087968\"/>\n  <circle cx=\"31.1\" cy=\"39.1\" r=\"2.4\" fill=\"#087968\"/>\n  <circle cx=\"31.1\" cy=\"20.9\" r=\"2.4\" fill=\"#087968\"/>\n  <circle cx=\"45.3\" cy=\"9.5\" r=\"2.4\" fill=\"#087968\"/>\n  <circle cx=\"63.1\" cy=\"13.6\" r=\"2.4\" fill=\"#087968\"/>\n</svg>"
  }
},
{
  "id": "s29",
  "grade": 7,
  "course": "sinhhoc7",
  "title": {
    "vi": "Hít thở và hô hấp tế bào có giống nhau không?",
    "en": "Are breathing and cellular respiration the same thing?"
  },
  "rows": [
    [
      {
        "lesson": "b7-animal-exchange",
        "tone": "gold",
        "label": {
          "vi": "Ở phổi, O₂ vào máu, CO₂ ra khỏi máu",
          "en": "At the lungs, O₂ enters the blood and CO₂ leaves it"
        },
        "badge": {
          "vi": "Trao đổi khí ở phổi",
          "en": "Gas exchange in lungs"
        }
      }
    ],
    [
      {
        "lesson": "b7-whole-body",
        "tone": "blue",
        "label": {
          "vi": "Máu đưa O₂ từ phổi đến các mô",
          "en": "Blood carries O₂ from lungs to tissues"
        },
        "badge": {
          "vi": "O₂ · Chiều vào",
          "en": "O₂ · Inbound"
        }
      },
      {
        "lesson": "b7-whole-body",
        "tone": "peach",
        "label": {
          "vi": "Máu gom CO₂ từ tế bào về phổi thải ra",
          "en": "Blood brings CO₂ from cells back to lungs"
        },
        "badge": {
          "vi": "CO₂ · Chiều ra",
          "en": "CO₂ · Outbound"
        }
      }
    ],
    [
      {
        "lesson": "b7-respiration",
        "tone": "mint",
        "label": {
          "vi": "Tế bào dùng O₂ để phân giải chất hữu cơ",
          "en": "Cells use O₂ to break down nutrients"
        },
        "badge": {
          "vi": "Hô hấp tế bào",
          "en": "Cellular respiration"
        }
      }
    ]
  ],
  "captions": [
    [
      {
        "vi": "O₂ đi từ phế nang vào máu",
        "en": "O₂ passes from air sacs into blood"
      },
      {
        "vi": "CO₂ đi từ máu vào phế nang",
        "en": "CO₂ passes from blood into air sacs"
      }
    ],
    [
      {
        "vi": "O₂ từ máu đi vào tế bào",
        "en": "O₂ moves from blood into cells"
      },
      {
        "vi": "CO₂ từ tế bào đi vào máu",
        "en": "CO₂ moves from cells into blood"
      }
    ]
  ],
  "note": {
    "vi": "Hít thở đưa không khí vào và ra khỏi phổi. Ở phế nang, các khí trao đổi với máu. Lần theo chấm xanh từ phổi xuống tế bào, rồi theo hình thoi cam trở về phổi.",
    "en": "Breathing moves air into and out of the lungs. Gases pass between the air sacs and blood. Follow the blue dots down to the cells and the orange diamonds back up to the lungs."
  },
  "check": {
    "question": {
      "vi": "Ở người, quá trình phân giải chất hữu cơ nhờ O₂ để giải phóng năng lượng diễn ra ở đâu?",
      "en": "Where in the body are nutrients broken down using O₂ to release energy?"
    },
    "choices": [
      {
        "vi": "Bên trong các tế bào của cơ thể",
        "en": "Inside the body’s cells"
      },
      {
        "vi": "Ngay trong hai lá phổi lúc ta đang hít vào",
        "en": "Right inside the lungs as we inhale"
      }
    ],
    "correct": 0,
    "why": {
      "vi": "Hô hấp tế bào giải phóng năng lượng từ chất hữu cơ. Hít vào giúp đưa không khí giàu O₂ tới phổi.",
      "en": "Cellular respiration releases energy from nutrients. Inhaling brings oxygen-rich air into the lungs."
    }
  },
  "art": {
    "1-0": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  <rect x=\"8\" y=\"16\" width=\"18\" height=\"28\" rx=\"8\" fill=\"#fde2e4\" stroke=\"#b9384f\" stroke-width=\"1.6\"/>\n  <rect x=\"70\" y=\"14\" width=\"22\" height=\"32\" rx=\"9\" fill=\"#d3f4ea\" stroke=\"#087968\" stroke-width=\"1.6\"/>\n  <ellipse cx=\"81\" cy=\"30\" rx=\"5.5\" ry=\"7.5\" fill=\"#9fe3cf\" stroke=\"#087968\" stroke-width=\"1.2\"/>\n  <line x1=\"29\" y1=\"30\" x2=\"65\" y2=\"30\" stroke=\"#1d589e\" stroke-width=\"2.2\" stroke-linecap=\"round\"/>\n  <path d=\"M61 26L67 30L61 34\" fill=\"none\" stroke=\"#1d589e\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n  <circle cx=\"36\" cy=\"22\" r=\"2.6\" fill=\"#3a86ff\" stroke=\"#1d589e\" stroke-width=\"1\"/>\n  <circle cx=\"46\" cy=\"22\" r=\"2.6\" fill=\"#3a86ff\" stroke=\"#1d589e\" stroke-width=\"1\"/>\n  <circle cx=\"56\" cy=\"22\" r=\"2.6\" fill=\"#3a86ff\" stroke=\"#1d589e\" stroke-width=\"1\"/>\n</svg>",
    "1-1": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  <rect x=\"12\" y=\"16\" width=\"18\" height=\"28\" rx=\"8\" fill=\"#fde2e4\" stroke=\"#b9384f\" stroke-width=\"1.6\"/>\n  <rect x=\"70\" y=\"14\" width=\"22\" height=\"32\" rx=\"9\" fill=\"#d3f4ea\" stroke=\"#087968\" stroke-width=\"1.6\"/>\n  <ellipse cx=\"81\" cy=\"30\" rx=\"5.5\" ry=\"7.5\" fill=\"#9fe3cf\" stroke=\"#087968\" stroke-width=\"1.2\"/>\n  <line x1=\"67\" y1=\"30\" x2=\"34\" y2=\"30\" stroke=\"#b64c12\" stroke-width=\"2.2\" stroke-dasharray=\"4 2.5\" stroke-linecap=\"round\"/>\n  <path d=\"M38 26L32 30L38 34\" fill=\"none\" stroke=\"#b64c12\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n  <polygon points=\"41,35 44,38 41,41 38,38\" fill=\"#f39c4f\" stroke=\"#9c4209\" stroke-width=\"1\"/>\n  <polygon points=\"51,35 54,38 51,41 48,38\" fill=\"#f39c4f\" stroke=\"#9c4209\" stroke-width=\"1\"/>\n  <polygon points=\"61,35 64,38 61,41 58,38\" fill=\"#f39c4f\" stroke=\"#9c4209\" stroke-width=\"1\"/>\n  <line x1=\"10\" y1=\"30\" x2=\"3\" y2=\"30\" stroke=\"#b64c12\" stroke-width=\"1.6\" stroke-dasharray=\"2.5 1.8\"/>\n</svg>"
  },
  "upward": [
    1,
    3
  ]
},
{
  "id": "s30",
  "grade": 7,
  "course": "cross",
  "title": {
    "vi": "Vì sao cùng một vật có thể tạo bóng dài hoặc ngắn?",
    "en": "Why can the same object cast a long shadow or a short shadow?"
  },
  "rows": [
    [
      {
        "lesson": "p7-light-shadow",
        "tone": "gold",
        "label": {
          "vi": "Tia sáng song song chiếu qua đỉnh cột thẳng đứng",
          "en": "Parallel light rays pass the top of a vertical pole"
        },
        "badge": {
          "vi": "Cùng chiều cao cột",
          "en": "Same pole height"
        }
      }
    ],
    [
      {
        "lesson": "m7-angles",
        "tone": "blue",
        "label": {
          "vi": "Tia sáng nghiêng thấp tạo góc 30° với mặt đất",
          "en": "Low slanted rays meet the ground at 30°"
        },
        "badge": {
          "vi": "Góc đỉnh 60° · Bóng dài",
          "en": "Top angle 60° · Long shadow"
        }
      },
      {
        "lesson": "m7-angles",
        "tone": "mint",
        "label": {
          "vi": "Tia sáng chiếu dốc tạo góc 60° với mặt đất",
          "en": "Steep rays meet the ground at 60°"
        },
        "badge": {
          "vi": "Góc đỉnh 30° · Bóng ngắn",
          "en": "Top angle 30° · Short shadow"
        }
      }
    ],
    [
      {
        "lesson": "m7-triangle-sides",
        "tone": "violet",
        "label": {
          "vi": "Góc tia sáng càng nhỏ thì bóng trên nền càng dài",
          "en": "Smaller ground angle means a longer shadow"
        },
        "badge": {
          "vi": "30° → dài · 60° → ngắn",
          "en": "30° → long · 60° → short"
        }
      }
    ]
  ],
  "captions": [
    [
      {
        "vi": "Cột vuông góc nền nên góc đỉnh tam giác là 60°",
        "en": "Pole meets ground at 90°, leaving 60° at the top"
      },
      {
        "vi": "Cột vuông góc nền nên góc đỉnh tam giác là 30°",
        "en": "Pole meets ground at 90°, leaving 30° at the top"
      }
    ],
    [
      {
        "vi": "Góc đối diện bóng lớn hơn làm đoạn bóng kéo dài ra",
        "en": "Larger top angle opposite the shadow makes it longer"
      },
      {
        "vi": "Góc đối diện bóng nhỏ hơn làm đoạn bóng thu ngắn lại",
        "en": "Smaller top angle opposite the shadow makes it shorter"
      }
    ]
  ],
  "note": {
    "vi": "Cột đứng thẳng, nền nằm ngang và tia sáng song song đi qua đỉnh cột tạo thành một tam giác vuông. Cả hai hình vẽ cùng chiều cao cột (28 đơn vị); khi góc tia sáng với nền đổi từ 30° lên 60° thì góc ở đỉnh cột giảm từ 60° xuống 30° nên cạnh bóng rút ngắn còn một phần ba.",
    "en": "A vertical pole, flat ground, and the parallel ray past the pole’s top form a right triangle. Both sketches keep the exact same pole height (28 units); raising the ray’s ground angle from 30° to 60° shrinks the top angle from 60° to 30° and cuts the shadow to one-third."
  },
  "check": {
    "question": {
      "vi": "Một cây cột đứng thẳng trên sân phẳng dưới nắng. Khi Mặt Trời lên cao dần từ sáng tới gần trưa, bóng cây cột trên sân thay đổi thế nào?",
      "en": "A vertical pole stands on a flat yard in sunlight. As the Sun climbs higher from morning toward midday, how does the pole’s shadow change?"
    },
    "choices": [
      {
        "vi": "Bóng dài dần ra vì ánh sáng mạnh và chiếu thẳng hơn",
        "en": "The shadow grows longer because sunlight is stronger"
      },
      {
        "vi": "Bóng ngắn dần lại vì góc tia sáng với sân tăng",
        "en": "The shadow gets shorter as the ray angle increases"
      }
    ],
    "correct": 1,
    "why": {
      "vi": "Khi Mặt Trời lên cao dần, tia sáng song song hợp với mặt sân góc lớn dần nên góc ở đỉnh cột đối diện đoạn bóng nhỏ dần đi, làm bóng cây cột trên sân ngắn dần lại.",
      "en": "As the Sun climbs, the parallel rays meet the ground at a steeper angle, shrinking the angle at the top of the pole opposite the shadow and making the shadow shorter."
    }
  },
  "art": {
    "1-0": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  <line x1=\"8\" y1=\"50\" x2=\"92\" y2=\"50\" stroke=\"#1f3155\" stroke-width=\"1.6\"/>\n  <polygon points=\"24,22 24,50 72.5,50\" fill=\"#e6f2ff\"/>\n  <line x1=\"24\" y1=\"50\" x2=\"72.5\" y2=\"50\" stroke=\"#1d589e\" stroke-width=\"3.2\" stroke-linecap=\"round\"/>\n  <line x1=\"24\" y1=\"22\" x2=\"24\" y2=\"50\" stroke=\"#1f3155\" stroke-width=\"2.6\" stroke-linecap=\"round\"/>\n  <polyline points=\"24,45 29,45 29,50\" fill=\"none\" stroke=\"#1f3155\" stroke-width=\"1.2\"/>\n  <line x1=\"10\" y1=\"13.9\" x2=\"72.5\" y2=\"50\" stroke=\"#e69500\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n  <line x1=\"10\" y1=\"5.9\" x2=\"72.5\" y2=\"42\" stroke=\"#f5b841\" stroke-width=\"1.4\" stroke-dasharray=\"3 2\"/>\n  <path d=\"M62.5 50A10 10 0 0 1 63.8 45\" fill=\"none\" stroke=\"#b64c12\" stroke-width=\"1.4\"/>\n</svg>",
    "1-1": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  <line x1=\"8\" y1=\"50\" x2=\"92\" y2=\"50\" stroke=\"#1f3155\" stroke-width=\"1.6\"/>\n  <polygon points=\"24,22 24,50 40.2,50\" fill=\"#e2f7f0\"/>\n  <line x1=\"24\" y1=\"50\" x2=\"40.2\" y2=\"50\" stroke=\"#087968\" stroke-width=\"3.2\" stroke-linecap=\"round\"/>\n  <line x1=\"24\" y1=\"22\" x2=\"24\" y2=\"50\" stroke=\"#1f3155\" stroke-width=\"2.6\" stroke-linecap=\"round\"/>\n  <polyline points=\"24,45 29,45 29,50\" fill=\"none\" stroke=\"#1f3155\" stroke-width=\"1.2\"/>\n  <line x1=\"17.1\" y1=\"10\" x2=\"40.2\" y2=\"50\" stroke=\"#e69500\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n  <line x1=\"29.1\" y1=\"10\" x2=\"52.2\" y2=\"50\" stroke=\"#f5b841\" stroke-width=\"1.4\" stroke-dasharray=\"3 2\"/>\n  <path d=\"M32.2 50A8 8 0 0 1 36.2 43.1\" fill=\"none\" stroke=\"#b64c12\" stroke-width=\"1.4\"/>\n</svg>"
  }
},
{
  "id": "s31",
  "grade": 7,
  "course": "cross",
  "title": {
    "vi": "Đường nằm ngang trên đồ thị có phải lúc nào cũng là đứng yên?",
    "en": "Does a flat horizontal line on a graph always mean standing still?"
  },
  "rows": [
    [
      {
        "lesson": "m7-data",
        "tone": "gold",
        "label": {
          "vi": "Cùng thấy đoạn nằm ngang từ giờ 1 đến giờ 2",
          "en": "Both charts show a flat line from hour 1 to hour 2"
        },
        "badge": {
          "vi": "Trục ngang · Thời gian (giờ)",
          "en": "Horizontal axis · Time (h)"
        }
      }
    ],
    [
      {
        "lesson": "p7-speed",
        "tone": "blue",
        "label": {
          "vi": "Trục đứng là quãng đường (km) giữ nguyên ở 12 km",
          "en": "Vertical axis is distance (km) staying at 12 km"
        },
        "badge": {
          "vi": "s = 12 km · Δs = 0",
          "en": "s = 12 km · Δs = 0"
        }
      },
      {
        "lesson": "m7-data-problems",
        "tone": "mint",
        "label": {
          "vi": "Trục đứng là tốc độ (km/h) giữ đều ở 12 km/h",
          "en": "Vertical axis is speed (km/h) staying at 12 km/h"
        },
        "badge": {
          "vi": "v = 12 km/h · Đi 12 km",
          "en": "v = 12 km/h · Moves 12 km"
        }
      }
    ],
    [
      {
        "lesson": "m7-data-problems",
        "tone": "violet",
        "label": {
          "vi": "Phải đọc đại lượng và đơn vị trên trục đứng trước",
          "en": "Always read the vertical axis quantity and unit first"
        },
        "badge": {
          "vi": "s ngang → dừng · v ngang → đều",
          "en": "Flat s → stop · Flat v → steady"
        }
      }
    ]
  ],
  "captions": [
    [
      {
        "vi": "Trên đồ thị quãng đường – thời gian, s không tăng thêm",
        "en": "On a distance–time graph, distance does not grow"
      },
      {
        "vi": "Trên biểu đồ tốc độ theo thời gian, v giữ đều 12 km/h",
        "en": "On a speed-over-time chart, speed stays 12 km/h"
      }
    ],
    [
      {
        "vi": "Quãng đường giữ nguyên suốt 1 giờ nghĩa là xe đứng yên",
        "en": "Unchanged distance for 1 hour means the bike stopped"
      },
      {
        "vi": "Tốc độ đều 12 km/h nên xe đi thêm 12 km",
        "en": "Steady 12 km/h means the bike still travels 12 km"
      }
    ]
  ],
  "note": {
    "vi": "Đoạn nằm ngang chỉ cho biết đại lượng ở trục đứng không đổi theo thời gian. Khi trục đứng là quãng đường (km), đường nằm ngang nghĩa là vật đứng yên; còn trên biểu đồ ghi tốc độ đo được (km/h) theo thời gian, đường nằm ngang ở mức 12 km/h nghĩa là xe đang đi đều chứ không dừng lại.",
    "en": "A flat line only means the vertical-axis quantity stays constant over time. When the vertical axis is distance (km), a flat segment means standing still; on a chart of measured speed (km/h) over time, a flat line at 12 km/h means steady motion, not stopping."
  },
  "check": {
    "question": {
      "vi": "Một đồ thị có trục ngang là thời gian (phút), trục đứng là quãng đường (m). Từ phút thứ 3 đến phút thứ 8, đường đồ thị nằm ngang ở mức 400 m. Vật đã đứng yên trong bao lâu?",
      "en": "A graph has time (minutes) on the horizontal axis and distance (m) on the vertical axis. From minute 3 to minute 8, the line is flat at 400 m. How long was the object stopped?"
    },
    "choices": [
      {
        "vi": "8 phút, vì điểm cuối đoạn nằm ngang ở phút thứ 8",
        "en": "8 minutes, because the flat segment ends at minute 8"
      },
      {
        "vi": "5 phút, lấy 8 − 3 = 5 phút",
        "en": "5 minutes, since 8 − 3 = 5 minutes"
      }
    ],
    "correct": 1,
    "why": {
      "vi": "Vì trục đứng là quãng đường nên đoạn nằm ngang từ phút 3 đến phút 8 là khoảng thời gian đứng yên. Độ dài khoảng dừng là hiệu 8 − 3 = 5 phút, không phải mốc cuối 8 phút.",
      "en": "Because the vertical axis is distance, the flat segment from minute 3 to minute 8 is a stop. The stop duration is the difference 8 − 3 = 5 minutes, not the ending timestamp 8."
    }
  },
  "art": {
    "1-0": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  <line x1=\"14\" y1=\"10\" x2=\"14\" y2=\"50\" stroke=\"#1f3155\" stroke-width=\"1.6\"/>\n  <line x1=\"14\" y1=\"50\" x2=\"90\" y2=\"50\" stroke=\"#1f3155\" stroke-width=\"1.6\"/>\n  <path d=\"M40 48V52M70 48V52\" stroke=\"#1f3155\" stroke-width=\"1.4\"/>\n  <line x1=\"14\" y1=\"24\" x2=\"70\" y2=\"24\" stroke=\"#cbd5e1\" stroke-width=\"1.1\" stroke-dasharray=\"2.5 2\"/>\n  <polyline points=\"14,50 40,24 70,24 86,12\" fill=\"none\" stroke=\"#1d589e\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n  <line x1=\"40\" y1=\"24\" x2=\"70\" y2=\"24\" stroke=\"#b64c12\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n  <circle cx=\"40\" cy=\"24\" r=\"2.4\" fill=\"#b64c12\"/>\n  <circle cx=\"70\" cy=\"24\" r=\"2.4\" fill=\"#b64c12\"/>\n</svg>",
    "1-1": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  <line x1=\"14\" y1=\"10\" x2=\"14\" y2=\"50\" stroke=\"#1f3155\" stroke-width=\"1.6\"/>\n  <line x1=\"14\" y1=\"50\" x2=\"90\" y2=\"50\" stroke=\"#1f3155\" stroke-width=\"1.6\"/>\n  <path d=\"M40 48V52M70 48V52\" stroke=\"#1f3155\" stroke-width=\"1.4\"/>\n  <rect x=\"40\" y=\"24\" width=\"30\" height=\"26\" fill=\"#d3f4ea\"/>\n  <line x1=\"14\" y1=\"24\" x2=\"86\" y2=\"24\" stroke=\"#087968\" stroke-width=\"2.6\" stroke-linecap=\"round\"/>\n  <circle cx=\"40\" cy=\"24\" r=\"2.4\" fill=\"#087968\"/>\n  <circle cx=\"70\" cy=\"24\" r=\"2.4\" fill=\"#087968\"/>\n  <line x1=\"47\" y1=\"37\" x2=\"62\" y2=\"37\" stroke=\"#087968\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n  <path d=\"M58 33.5L63 37L58 40.5\" fill=\"none\" stroke=\"#087968\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n</svg>"
  }
},
{
  "id": "s32",
  "grade": 7,
  "course": "cross",
  "title": {
    "vi": "Nhiều hạt nảy mầm hơn có chắc tỉ lệ nảy mầm cao hơn?",
    "en": "Does having more sprouted seeds mean a higher germination rate?"
  },
  "rows": [
    [
      {
        "lesson": "b7-growth",
        "tone": "gold",
        "label": {
          "vi": "Gieo hai khay hạt và theo dõi cùng 5 ngày",
          "en": "Sow two trays of seeds and observe for 5 days"
        },
        "badge": {
          "vi": "Khay A 20 hạt · Khay B 40 hạt",
          "en": "Tray A 20 · Tray B 40"
        }
      }
    ],
    [
      {
        "lesson": "m7-data",
        "tone": "blue",
        "label": {
          "vi": "Khay A nảy mầm 16 hạt trên tổng 20 hạt",
          "en": "Tray A has 16 sprouted out of 20 seeds"
        },
        "badge": "16/20 = 4/5 = 80%"
      },
      {
        "lesson": "m7-rational",
        "tone": "mint",
        "label": {
          "vi": "Khay B nảy mầm 24 hạt trên tổng 40 hạt",
          "en": "Tray B has 24 sprouted out of 40 seeds"
        },
        "badge": "24/40 = 3/5 = 60%"
      }
    ],
    [
      {
        "lesson": "b7-reproduction",
        "tone": "violet",
        "label": {
          "vi": "Khay B nhiều hạt nảy mầm hơn nhưng tỉ lệ thấp hơn",
          "en": "Tray B has more sprouts yet a lower germination rate"
        },
        "badge": "24 > 16 · 60% < 80%"
      }
    ]
  ],
  "captions": [
    [
      {
        "vi": "Chia 16 hạt nảy mầm cho 20 hạt gieo ban đầu",
        "en": "Divide 16 sprouted seeds by the 20 seeds sown"
      },
      {
        "vi": "Chia 24 hạt nảy mầm cho 40 hạt gieo ban đầu",
        "en": "Divide 24 sprouted seeds by the 40 seeds sown"
      }
    ],
    [
      {
        "vi": "Tỉ lệ nảy mầm khay A đạt 80%, chỉ 4 hạt không lên",
        "en": "Tray A reaches 80%, with only 4 unsprouted"
      },
      {
        "vi": "Khay B chỉ đạt 60% dù có nhiều hạt nảy mầm hơn",
        "en": "Tray B reaches 60% despite having more sprouts"
      }
    ]
  ],
  "note": {
    "vi": "Hạt hình thành sau thụ phấn và thụ tinh ở sinh sản hữu tính, còn nảy mầm là giai đoạn sinh trưởng cây non sau khi đã có hạt. Khi tổng số hạt gieo khác nhau, cần tính phân số hoặc phần trăm để so tỉ lệ nảy mầm; kết quả một lần gieo cũng chưa đủ kết luận giống nào tốt hơn.",
    "en": "Seeds form after pollination and fertilisation in sexual reproduction, while germination is the seedling growth stage afterward. When total seeds sown differ, compare fractions or percentages; one trial alone is not enough to declare one seed variety better."
  },
  "check": {
    "question": {
      "vi": "Trong cùng 5 ngày, khay X gieo 25 hạt có 20 hạt nảy mầm, khay Y gieo 50 hạt có 35 hạt nảy mầm. Khay nào có tỉ lệ nảy mầm cao hơn?",
      "en": "Over the same 5 days, Tray X has 20 of 25 seeds sprout and Tray Y has 35 of 50 seeds sprout. Which tray has the higher germination rate?"
    },
    "choices": [
      {
        "vi": "Khay X, vì 20/25 = 80% lớn hơn 35/50 = 70%",
        "en": "Tray X, because 20/25 = 80% exceeds 35/50 = 70%"
      },
      {
        "vi": "Khay Y, vì 35 hạt nảy mầm nhiều hơn 20 hạt ở khay X",
        "en": "Tray Y, because 35 sprouted seeds is more than 20"
      }
    ],
    "correct": 0,
    "why": {
      "vi": "Muốn so tỉ lệ nảy mầm phải chia số hạt nảy mầm cho tổng số hạt gieo. Khay X đạt 20/25 = 80%, còn khay Y đạt 35/50 = 70%. Một lần quan sát cũng chưa đủ kết luận giống nào tốt hơn.",
      "en": "To compare germination rates, divide sprouted seeds by total sown. Tray X is 20/25 = 80% while Tray Y is 35/50 = 70%. A single trial still cannot prove one variety is superior."
    }
  },
  "art": {
    "1-0": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  <circle cx=\"22\" cy=\"11\" r=\"2.6\" fill=\"#087968\"/><circle cx=\"36\" cy=\"11\" r=\"2.6\" fill=\"#087968\"/><circle cx=\"50\" cy=\"11\" r=\"2.6\" fill=\"#087968\"/><circle cx=\"64\" cy=\"11\" r=\"2.6\" fill=\"#087968\"/><circle cx=\"78\" cy=\"11\" r=\"2.6\" fill=\"#087968\"/>\n  <circle cx=\"22\" cy=\"20\" r=\"2.6\" fill=\"#087968\"/><circle cx=\"36\" cy=\"20\" r=\"2.6\" fill=\"#087968\"/><circle cx=\"50\" cy=\"20\" r=\"2.6\" fill=\"#087968\"/><circle cx=\"64\" cy=\"20\" r=\"2.6\" fill=\"#087968\"/><circle cx=\"78\" cy=\"20\" r=\"2.6\" fill=\"#087968\"/>\n  <circle cx=\"22\" cy=\"29\" r=\"2.6\" fill=\"#087968\"/><circle cx=\"36\" cy=\"29\" r=\"2.6\" fill=\"#087968\"/><circle cx=\"50\" cy=\"29\" r=\"2.6\" fill=\"#087968\"/><circle cx=\"64\" cy=\"29\" r=\"2.6\" fill=\"#087968\"/><circle cx=\"78\" cy=\"29\" r=\"2.6\" fill=\"#087968\"/>\n  <circle cx=\"22\" cy=\"38\" r=\"2.6\" fill=\"#087968\"/><circle cx=\"36\" cy=\"38\" r=\"2.6\" fill=\"#cbd5e1\" stroke=\"#64748b\" stroke-width=\"0.8\"/><circle cx=\"50\" cy=\"38\" r=\"2.6\" fill=\"#cbd5e1\" stroke=\"#64748b\" stroke-width=\"0.8\"/><circle cx=\"64\" cy=\"38\" r=\"2.6\" fill=\"#cbd5e1\" stroke=\"#64748b\" stroke-width=\"0.8\"/><circle cx=\"78\" cy=\"38\" r=\"2.6\" fill=\"#cbd5e1\" stroke=\"#64748b\" stroke-width=\"0.8\"/>\n  <rect x=\"10\" y=\"46\" width=\"80\" height=\"7\" rx=\"2.5\" fill=\"#e2e8f0\" stroke=\"#64748b\" stroke-width=\"1\"/>\n  <rect x=\"10\" y=\"46\" width=\"64\" height=\"7\" rx=\"2.5\" fill=\"#087968\"/>\n</svg>",
    "1-1": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  <circle cx=\"15\" cy=\"9\" r=\"2\" fill=\"#087968\"/><circle cx=\"25\" cy=\"9\" r=\"2\" fill=\"#087968\"/><circle cx=\"35\" cy=\"9\" r=\"2\" fill=\"#087968\"/><circle cx=\"45\" cy=\"9\" r=\"2\" fill=\"#087968\"/><circle cx=\"55\" cy=\"9\" r=\"2\" fill=\"#087968\"/><circle cx=\"65\" cy=\"9\" r=\"2\" fill=\"#087968\"/><circle cx=\"75\" cy=\"9\" r=\"2\" fill=\"#087968\"/><circle cx=\"85\" cy=\"9\" r=\"2\" fill=\"#087968\"/>\n  <circle cx=\"15\" cy=\"17\" r=\"2\" fill=\"#087968\"/><circle cx=\"25\" cy=\"17\" r=\"2\" fill=\"#087968\"/><circle cx=\"35\" cy=\"17\" r=\"2\" fill=\"#087968\"/><circle cx=\"45\" cy=\"17\" r=\"2\" fill=\"#087968\"/><circle cx=\"55\" cy=\"17\" r=\"2\" fill=\"#087968\"/><circle cx=\"65\" cy=\"17\" r=\"2\" fill=\"#087968\"/><circle cx=\"75\" cy=\"17\" r=\"2\" fill=\"#087968\"/><circle cx=\"85\" cy=\"17\" r=\"2\" fill=\"#087968\"/>\n  <circle cx=\"15\" cy=\"25\" r=\"2\" fill=\"#087968\"/><circle cx=\"25\" cy=\"25\" r=\"2\" fill=\"#087968\"/><circle cx=\"35\" cy=\"25\" r=\"2\" fill=\"#087968\"/><circle cx=\"45\" cy=\"25\" r=\"2\" fill=\"#087968\"/><circle cx=\"55\" cy=\"25\" r=\"2\" fill=\"#087968\"/><circle cx=\"65\" cy=\"25\" r=\"2\" fill=\"#087968\"/><circle cx=\"75\" cy=\"25\" r=\"2\" fill=\"#087968\"/><circle cx=\"85\" cy=\"25\" r=\"2\" fill=\"#087968\"/>\n  <circle cx=\"15\" cy=\"33\" r=\"2\" fill=\"#cbd5e1\" stroke=\"#64748b\" stroke-width=\"0.7\"/><circle cx=\"25\" cy=\"33\" r=\"2\" fill=\"#cbd5e1\" stroke=\"#64748b\" stroke-width=\"0.7\"/><circle cx=\"35\" cy=\"33\" r=\"2\" fill=\"#cbd5e1\" stroke=\"#64748b\" stroke-width=\"0.7\"/><circle cx=\"45\" cy=\"33\" r=\"2\" fill=\"#cbd5e1\" stroke=\"#64748b\" stroke-width=\"0.7\"/><circle cx=\"55\" cy=\"33\" r=\"2\" fill=\"#cbd5e1\" stroke=\"#64748b\" stroke-width=\"0.7\"/><circle cx=\"65\" cy=\"33\" r=\"2\" fill=\"#cbd5e1\" stroke=\"#64748b\" stroke-width=\"0.7\"/><circle cx=\"75\" cy=\"33\" r=\"2\" fill=\"#cbd5e1\" stroke=\"#64748b\" stroke-width=\"0.7\"/><circle cx=\"85\" cy=\"33\" r=\"2\" fill=\"#cbd5e1\" stroke=\"#64748b\" stroke-width=\"0.7\"/>\n  <circle cx=\"15\" cy=\"40\" r=\"2\" fill=\"#cbd5e1\" stroke=\"#64748b\" stroke-width=\"0.7\"/><circle cx=\"25\" cy=\"40\" r=\"2\" fill=\"#cbd5e1\" stroke=\"#64748b\" stroke-width=\"0.7\"/><circle cx=\"35\" cy=\"40\" r=\"2\" fill=\"#cbd5e1\" stroke=\"#64748b\" stroke-width=\"0.7\"/><circle cx=\"45\" cy=\"40\" r=\"2\" fill=\"#cbd5e1\" stroke=\"#64748b\" stroke-width=\"0.7\"/><circle cx=\"55\" cy=\"40\" r=\"2\" fill=\"#cbd5e1\" stroke=\"#64748b\" stroke-width=\"0.7\"/><circle cx=\"65\" cy=\"40\" r=\"2\" fill=\"#cbd5e1\" stroke=\"#64748b\" stroke-width=\"0.7\"/><circle cx=\"75\" cy=\"40\" r=\"2\" fill=\"#cbd5e1\" stroke=\"#64748b\" stroke-width=\"0.7\"/><circle cx=\"85\" cy=\"40\" r=\"2\" fill=\"#cbd5e1\" stroke=\"#64748b\" stroke-width=\"0.7\"/>\n  <rect x=\"10\" y=\"46\" width=\"80\" height=\"7\" rx=\"2.5\" fill=\"#e2e8f0\" stroke=\"#64748b\" stroke-width=\"1\"/>\n  <rect x=\"10\" y=\"46\" width=\"48\" height=\"7\" rx=\"2.5\" fill=\"#087968\"/>\n</svg>"
  }
},
{
  "id": "s33",
  "grade": 3,
  "course": "toan3",
  "title": {
    "vi": "Chia đều hay chia thành từng nhóm?",
    "en": "Sharing equally or grouping into equal bags?"
  },
  "rows": [
    [
      {
        "lesson": "m3-mul-div",
        "tone": "gold",
        "label": {
          "vi": "Cùng có 24 quả cam đem chia",
          "en": "Start with the same 24 oranges"
        },
        "badge": {
          "vi": "24 quả cam",
          "en": "24 oranges"
        }
      }
    ],
    [
      {
        "lesson": "m3-mul-div",
        "tone": "blue",
        "label": {
          "vi": "Chia đều cho 6 bạn, mỗi bạn mấy quả?",
          "en": "Share equally among 6 friends. How many each?"
        },
        "badge": {
          "vi": "24 : 6 = 4 quả",
          "en": "24 ÷ 6 = 4 oranges"
        }
      },
      {
        "lesson": "m3-expressions",
        "tone": "mint",
        "label": {
          "vi": "Xếp mỗi túi 6 quả tìm số túi",
          "en": "Pack 6 per bag to find how many bags"
        },
        "badge": {
          "vi": "24 : 6 = 4 túi",
          "en": "24 ÷ 6 = 4 bags"
        }
      }
    ],
    [
      {
        "lesson": "m3-expressions",
        "tone": "violet",
        "label": {
          "vi": "Cùng phép chia nhưng đơn vị thương khác nhau",
          "en": "Same division, yet different quotient units"
        },
        "badge": {
          "vi": "4 quả ≠ 4 túi",
          "en": "4 oranges ≠ 4 bags"
        }
      }
    ]
  ],
  "captions": [
    [
      {
        "vi": "Biết trước 6 phần, tìm số quả mỗi phần",
        "en": "Know 6 groups, find how many in each"
      },
      {
        "vi": "Mỗi túi 6 quả, tìm số túi",
        "en": "Six oranges per bag. How many bags?"
      }
    ],
    [
      {
        "vi": "Thương 4 mang đơn vị là quả cam",
        "en": "Quotient 4 has the unit oranges"
      },
      {
        "vi": "Thương 4 mang đơn vị là túi cam",
        "en": "Quotient 4 has the unit bags"
      }
    ]
  ],
  "note": {
    "vi": "Cả hai bài toán đều viết chung phép chia 24 : 6 = 4, nhưng cách chia khác nhau nên đơn vị của thương khác nhau. Khi biết số nhóm (6 bạn), thương cho biết số vật mỗi nhóm (4 quả); khi biết số vật mỗi nhóm (6 quả), thương cho biết số nhóm (4 túi).",
    "en": "Both problems use 24 ÷ 6 = 4, yet the grouping differs so the quotient’s unit changes. Knowing the number of groups (6 friends) gives items per group (4 oranges); knowing items per group (6 oranges) gives the number of groups (4 bags)."
  },
  "check": {
    "question": {
      "vi": "Có 18 cái bánh xếp vào các hộp, mỗi hộp 3 cái. Phép chia 18 : 3 = 6 cho biết điều gì?",
      "en": "18 cakes are packed into boxes with 3 cakes in each box. What does 18 ÷ 3 = 6 tell you?"
    },
    "choices": [
      {
        "vi": "Số hộp xếp được là 6 hộp",
        "en": "The number of boxes is 6 boxes"
      },
      {
        "vi": "Mỗi hộp có 6 cái bánh khi chia đều",
        "en": "Each box holds 6 cakes when shared"
      }
    ],
    "correct": 0,
    "why": {
      "vi": "Đề bài đã cho biết số bánh trong mỗi hộp là 3 cái, nên chia 18 : 3 = 6 cho biết số hộp xếp được là 6 hộp (thử lại 6 × 3 = 18 cái bánh).",
      "en": "We already know each box holds 3 cakes, so 18 ÷ 3 = 6 gives 6 boxes (checking 6 × 3 = 18 cakes)."
    }
  },
  "art": {
    "1-0": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  <rect x=\"6\" y=\"7\" width=\"26\" height=\"20\" rx=\"4\" fill=\"#e6f2ff\" stroke=\"#1d589e\" stroke-width=\"1.4\"/>\n  <rect x=\"37\" y=\"7\" width=\"26\" height=\"20\" rx=\"4\" fill=\"#e6f2ff\" stroke=\"#1d589e\" stroke-width=\"1.4\"/>\n  <rect x=\"68\" y=\"7\" width=\"26\" height=\"20\" rx=\"4\" fill=\"#e6f2ff\" stroke=\"#1d589e\" stroke-width=\"1.4\"/>\n  <rect x=\"6\" y=\"33\" width=\"26\" height=\"20\" rx=\"4\" fill=\"#e6f2ff\" stroke=\"#1d589e\" stroke-width=\"1.4\"/>\n  <rect x=\"37\" y=\"33\" width=\"26\" height=\"20\" rx=\"4\" fill=\"#e6f2ff\" stroke=\"#1d589e\" stroke-width=\"1.4\"/>\n  <rect x=\"68\" y=\"33\" width=\"26\" height=\"20\" rx=\"4\" fill=\"#e6f2ff\" stroke=\"#1d589e\" stroke-width=\"1.4\"/>\n  <circle cx=\"14\" cy=\"13\" r=\"2.7\" fill=\"#e67e22\"/><circle cx=\"24\" cy=\"13\" r=\"2.7\" fill=\"#e67e22\"/><circle cx=\"14\" cy=\"21\" r=\"2.7\" fill=\"#e67e22\"/><circle cx=\"24\" cy=\"21\" r=\"2.7\" fill=\"#e67e22\"/>\n  <circle cx=\"45\" cy=\"13\" r=\"2.7\" fill=\"#e67e22\"/><circle cx=\"55\" cy=\"13\" r=\"2.7\" fill=\"#e67e22\"/><circle cx=\"45\" cy=\"21\" r=\"2.7\" fill=\"#e67e22\"/><circle cx=\"55\" cy=\"21\" r=\"2.7\" fill=\"#e67e22\"/>\n  <circle cx=\"76\" cy=\"13\" r=\"2.7\" fill=\"#e67e22\"/><circle cx=\"86\" cy=\"13\" r=\"2.7\" fill=\"#e67e22\"/><circle cx=\"76\" cy=\"21\" r=\"2.7\" fill=\"#e67e22\"/><circle cx=\"86\" cy=\"21\" r=\"2.7\" fill=\"#e67e22\"/>\n  <circle cx=\"14\" cy=\"39\" r=\"2.7\" fill=\"#e67e22\"/><circle cx=\"24\" cy=\"39\" r=\"2.7\" fill=\"#e67e22\"/><circle cx=\"14\" cy=\"47\" r=\"2.7\" fill=\"#e67e22\"/><circle cx=\"24\" cy=\"47\" r=\"2.7\" fill=\"#e67e22\"/>\n  <circle cx=\"45\" cy=\"39\" r=\"2.7\" fill=\"#e67e22\"/><circle cx=\"55\" cy=\"39\" r=\"2.7\" fill=\"#e67e22\"/><circle cx=\"45\" cy=\"47\" r=\"2.7\" fill=\"#e67e22\"/><circle cx=\"55\" cy=\"47\" r=\"2.7\" fill=\"#e67e22\"/>\n  <circle cx=\"76\" cy=\"39\" r=\"2.7\" fill=\"#e67e22\"/><circle cx=\"86\" cy=\"39\" r=\"2.7\" fill=\"#e67e22\"/><circle cx=\"76\" cy=\"47\" r=\"2.7\" fill=\"#e67e22\"/><circle cx=\"86\" cy=\"47\" r=\"2.7\" fill=\"#e67e22\"/>\n</svg>",
    "1-1": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  <rect x=\"8\" y=\"6\" width=\"38\" height=\"21\" rx=\"5\" fill=\"#d3f4ea\" stroke=\"#087968\" stroke-width=\"1.5\"/>\n  <rect x=\"54\" y=\"6\" width=\"38\" height=\"21\" rx=\"5\" fill=\"#d3f4ea\" stroke=\"#087968\" stroke-width=\"1.5\"/>\n  <rect x=\"8\" y=\"33\" width=\"38\" height=\"21\" rx=\"5\" fill=\"#d3f4ea\" stroke=\"#087968\" stroke-width=\"1.5\"/>\n  <rect x=\"54\" y=\"33\" width=\"38\" height=\"21\" rx=\"5\" fill=\"#d3f4ea\" stroke=\"#087968\" stroke-width=\"1.5\"/>\n  <circle cx=\"17\" cy=\"12.5\" r=\"2.7\" fill=\"#e67e22\"/><circle cx=\"27\" cy=\"12.5\" r=\"2.7\" fill=\"#e67e22\"/><circle cx=\"37\" cy=\"12.5\" r=\"2.7\" fill=\"#e67e22\"/>\n  <circle cx=\"17\" cy=\"20.5\" r=\"2.7\" fill=\"#e67e22\"/><circle cx=\"27\" cy=\"20.5\" r=\"2.7\" fill=\"#e67e22\"/><circle cx=\"37\" cy=\"20.5\" r=\"2.7\" fill=\"#e67e22\"/>\n  <circle cx=\"63\" cy=\"12.5\" r=\"2.7\" fill=\"#e67e22\"/><circle cx=\"73\" cy=\"12.5\" r=\"2.7\" fill=\"#e67e22\"/><circle cx=\"83\" cy=\"12.5\" r=\"2.7\" fill=\"#e67e22\"/>\n  <circle cx=\"63\" cy=\"20.5\" r=\"2.7\" fill=\"#e67e22\"/><circle cx=\"73\" cy=\"20.5\" r=\"2.7\" fill=\"#e67e22\"/><circle cx=\"83\" cy=\"20.5\" r=\"2.7\" fill=\"#e67e22\"/>\n  <circle cx=\"17\" cy=\"39.5\" r=\"2.7\" fill=\"#e67e22\"/><circle cx=\"27\" cy=\"39.5\" r=\"2.7\" fill=\"#e67e22\"/><circle cx=\"37\" cy=\"39.5\" r=\"2.7\" fill=\"#e67e22\"/>\n  <circle cx=\"17\" cy=\"47.5\" r=\"2.7\" fill=\"#e67e22\"/><circle cx=\"27\" cy=\"47.5\" r=\"2.7\" fill=\"#e67e22\"/><circle cx=\"37\" cy=\"47.5\" r=\"2.7\" fill=\"#e67e22\"/>\n  <circle cx=\"63\" cy=\"39.5\" r=\"2.7\" fill=\"#e67e22\"/><circle cx=\"73\" cy=\"39.5\" r=\"2.7\" fill=\"#e67e22\"/><circle cx=\"83\" cy=\"39.5\" r=\"2.7\" fill=\"#e67e22\"/>\n  <circle cx=\"63\" cy=\"47.5\" r=\"2.7\" fill=\"#e67e22\"/><circle cx=\"73\" cy=\"47.5\" r=\"2.7\" fill=\"#e67e22\"/><circle cx=\"83\" cy=\"47.5\" r=\"2.7\" fill=\"#e67e22\"/>\n</svg>"
  }
},
{
  "id": "s34",
  "grade": 3,
  "course": "toan3",
  "title": {
    "vi": "Vì sao bớt 99 có thể bớt 100 rồi bù 1?",
    "en": "Why can subtracting 99 be done by subtracting 100 and adding 1?"
  },
  "rows": [
    [
      {
        "lesson": "m3-numbers-10000",
        "tone": "gold",
        "label": {
          "vi": "Cùng xuất phát từ số 350 cần bớt 99",
          "en": "Start at 350 and subtract 99"
        },
        "badge": "350 − 99"
      }
    ],
    [
      {
        "lesson": "m3-ops-10000",
        "tone": "blue",
        "label": {
          "vi": "Lùi thẳng 99 đơn vị tới 251",
          "en": "Step back 99 directly to 251"
        },
        "badge": "350 − 99 = 251"
      },
      {
        "lesson": "m3-mental-math",
        "tone": "mint",
        "label": {
          "vi": "Lùi tròn 100 tới 250 rồi tiến 1",
          "en": "Jump back 100 to 250, then add 1"
        },
        "badge": "350 − 100 + 1"
      }
    ],
    [
      {
        "lesson": "m3-mental-math",
        "tone": "violet",
        "label": {
          "vi": "Cùng dừng tại 251 nhờ bù đúng chiều",
          "en": "Both land at 251 by compensating back"
        },
        "badge": "250 + 1 = 251"
      }
    ]
  ],
  "captions": [
    [
      {
        "vi": "Trừ trực tiếp 99 bằng đặt tính",
        "en": "Subtract 99 directly step by step"
      },
      {
        "vi": "Bớt 100 cho dễ nhẩm, bị lùi quá 1",
        "en": "Subtracting 100 overshoots by 1"
      }
    ],
    [
      {
        "vi": "Đi đúng 99 bước nên dừng ngay tại 251",
        "en": "Moving 99 steps stops right at 251"
      },
      {
        "vi": "Bù thêm 1 sang phải để về đúng 251",
        "en": "Step 1 right to return to 251"
      }
    ]
  ],
  "note": {
    "vi": "350 − 100 = 250. Con đã bớt thừa 1 nên cộng lại 1 để được 251. Dấu ngắt trên tia số cho biết một đoạn dài đã được thu gọn.",
    "en": "350 − 100 = 250. You took away one too many, so add one back to get 251. The break marks a shortened part of the number line."
  },
  "check": {
    "question": {
      "vi": "Để tính nhẩm 420 + 99, ta cộng 420 + 100 = 520. Tiếp theo cần làm gì để ra kết quả đúng?",
      "en": "To compute 420 + 99 mentally, you add 420 + 100 = 520. What should you do next?"
    },
    "choices": [
      {
        "vi": "Cộng thêm 1 nữa vì 100 lớn hơn 99",
        "en": "Add 1 more because 100 is bigger than 99"
      },
      {
        "vi": "Bớt đi 1 vì đã cộng dư 1",
        "en": "Subtract 1 because you added 1 too much"
      }
    ],
    "correct": 1,
    "why": {
      "vi": "Cộng 100 là đã cộng thừa 1 so với cộng 99, nên phải bớt đi 1 để được 520 − 1 = 519 (thử lại 420 + 99 = 519).",
      "en": "Adding 100 adds 1 too much compared with 99, so you subtract 1 to get 520 − 1 = 519 (checking 420 + 99 = 519)."
    }
  },
  "art": {
    "1-0": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  <line x1=\"8\" y1=\"42\" x2=\"56\" y2=\"42\" stroke=\"#1f3155\" stroke-width=\"1.6\"/>\n  <path d=\"M58 46L62 38M62 46L66 38\" stroke=\"#64748b\" stroke-width=\"1.4\"/>\n  <line x1=\"68\" y1=\"42\" x2=\"92\" y2=\"42\" stroke=\"#1f3155\" stroke-width=\"1.6\"/>\n  <path d=\"M22 39V45M34 39V45M46 39V45M86 39V45\" stroke=\"#1f3155\" stroke-width=\"1.5\"/>\n  <path d=\"M86 38Q60 12 35 37\" fill=\"none\" stroke=\"#1d589e\" stroke-width=\"2.2\" stroke-linecap=\"round\"/>\n  <path d=\"M35 31L34 38L41 36\" fill=\"none\" stroke=\"#1d589e\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n  <circle cx=\"86\" cy=\"42\" r=\"2.6\" fill=\"#f5b841\" stroke=\"#9c5a09\" stroke-width=\"1.2\"/>\n  <circle cx=\"34\" cy=\"42\" r=\"2.8\" fill=\"#1d589e\"/>\n</svg>",
    "1-1": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  <line x1=\"8\" y1=\"42\" x2=\"56\" y2=\"42\" stroke=\"#1f3155\" stroke-width=\"1.6\"/>\n  <path d=\"M58 46L62 38M62 46L66 38\" stroke=\"#64748b\" stroke-width=\"1.4\"/>\n  <line x1=\"68\" y1=\"42\" x2=\"92\" y2=\"42\" stroke=\"#1f3155\" stroke-width=\"1.6\"/>\n  <path d=\"M22 39V45M34 39V45M46 39V45M86 39V45\" stroke=\"#1f3155\" stroke-width=\"1.5\"/>\n  <path d=\"M86 38Q54 8 23 37\" fill=\"none\" stroke=\"#087968\" stroke-width=\"2.2\" stroke-linecap=\"round\"/>\n  <path d=\"M23 31L22 38L29 36\" fill=\"none\" stroke=\"#087968\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n  <path d=\"M22 46Q28 54 33 46\" fill=\"none\" stroke=\"#b64c12\" stroke-width=\"2.2\" stroke-linecap=\"round\"/>\n  <path d=\"M29 48L34 45L33 51\" fill=\"none\" stroke=\"#b64c12\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n  <circle cx=\"86\" cy=\"42\" r=\"2.6\" fill=\"#f5b841\" stroke=\"#9c5a09\" stroke-width=\"1.2\"/>\n  <circle cx=\"22\" cy=\"42\" r=\"2.4\" fill=\"#087968\"/>\n  <circle cx=\"34\" cy=\"42\" r=\"2.8\" fill=\"#b64c12\"/>\n</svg>"
  }
},
{
  "id": "s35",
  "grade": 3,
  "course": "tnxh3",
  "title": {
    "vi": "Bám vào chỗ sống có nhất thiết dùng cùng một bộ phận?",
    "en": "Do living things always use the same body part to hold on?"
  },
  "rows": [
    [
      {
        "lesson": "s3-plant-parts",
        "tone": "gold",
        "label": {
          "vi": "Cùng cần giữ vững ở chỗ sống",
          "en": "Both need to stay anchored in place"
        },
        "badge": {
          "vi": "Giữ vững cơ thể",
          "en": "Staying steady"
        }
      }
    ],
    [
      {
        "lesson": "s3-plant-parts",
        "tone": "mint",
        "label": {
          "vi": "Rễ cây phân nhánh đâm sâu bám đất",
          "en": "Branching plant roots anchor into soil"
        },
        "badge": {
          "vi": "Bám đất · Hút nước",
          "en": "Anchor · Absorb water"
        }
      },
      {
        "lesson": "s3-animal-parts",
        "tone": "blue",
        "label": {
          "vi": "Chân chim có ngón quặp chặt quanh cành",
          "en": "Bird toes wrap tightly around a branch"
        },
        "badge": {
          "vi": "Bám cành · Di chuyển",
          "en": "Grip · Move around"
        }
      }
    ],
    [
      {
        "lesson": "s3-animal-parts",
        "tone": "violet",
        "label": {
          "vi": "Cùng giữ vững nhưng cấu tạo khác nhau",
          "en": "Same anchoring job, different body parts"
        },
        "badge": {
          "vi": "Khác bộ phận · Khác việc",
          "en": "Different parts & roles"
        }
      }
    ]
  ],
  "captions": [
    [
      {
        "vi": "Cây đứng cố định một chỗ trên mặt đất",
        "en": "Plants stay rooted in one spot in soil"
      },
      {
        "vi": "Chim đậu trên cành cao cần bám chắc",
        "en": "Perching birds need a firm grip on twigs"
      }
    ],
    [
      {
        "vi": "Rễ vừa bám đất vừa hút nước, chất khoáng",
        "en": "Roots anchor and also absorb water, minerals"
      },
      {
        "vi": "Chân chim vừa bám cành vừa giúp đi, nhảy",
        "en": "Bird feet grip branches and help walk, hop"
      }
    ]
  ],
  "note": {
    "vi": "Rễ cây bám đất và chân chim bám cành cùng giúp giữ vững trong hai tình huống này, nhưng cấu tạo và các chức năng khác vẫn khác nhau. Không phải mọi con vật đều có chân, và rễ cây không chỉ để bám đất.",
    "en": "Plant roots in soil and bird feet on a branch both provide stability here, yet their structures and other roles differ. Not all animals have feet, and roots do much more than anchor."
  },
  "check": {
    "question": {
      "vi": "Rễ cây giúp cây đứng vững trong đất. Ngoài giữ vững, rễ cây còn làm nhiệm vụ quan trọng nào khác?",
      "en": "Roots help hold a plant steady in the soil. Besides anchoring, what other important job do roots do?"
    },
    "choices": [
      {
        "vi": "Chỉ giữ cho cây khỏi đổ, không làm việc khác",
        "en": "Only keep the plant upright and nothing else"
      },
      {
        "vi": "Hút nước và chất khoáng từ đất nuôi cây",
        "en": "Absorb water and minerals from soil for growth"
      }
    ],
    "correct": 1,
    "why": {
      "vi": "Ngoài bám chặt vào đất để giữ cây đứng vững, rễ cây còn hút nước và chất khoáng hoà tan từ đất để nuôi cây lớn lên.",
      "en": "Besides anchoring the plant in soil, roots absorb water and dissolved minerals from the soil to nourish the plant."
    }
  },
  "art": {
    "1-0": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  <rect x=\"8\" y=\"26\" width=\"84\" height=\"28\" rx=\"3\" fill=\"#e8d5bd\"/>\n  <line x1=\"8\" y1=\"26\" x2=\"92\" y2=\"26\" stroke=\"#8b5a2b\" stroke-width=\"1.8\"/>\n  <line x1=\"50\" y1=\"8\" x2=\"50\" y2=\"26\" stroke=\"#087968\" stroke-width=\"3.2\" stroke-linecap=\"round\"/>\n  <path d=\"M50 14Q40 10 38 16Q44 18 50 16\" fill=\"#52b788\" stroke=\"#087968\" stroke-width=\"1.2\"/>\n  <path d=\"M50 18Q60 13 62 19Q56 21 50 19\" fill=\"#52b788\" stroke=\"#087968\" stroke-width=\"1.2\"/>\n  <path d=\"M50 26L50 47M50 30L35 44M50 32L65 45M42 37L31 38M58 38L69 39\" fill=\"none\" stroke=\"#8b5a2b\" stroke-width=\"2\" stroke-linecap=\"round\"/>\n  <ellipse cx=\"50\" cy=\"39\" rx=\"24\" ry=\"12\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"1.6\" stroke-dasharray=\"3 2\"/>\n</svg>",
    "1-1": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  <line x1=\"10\" y1=\"38\" x2=\"90\" y2=\"38\" stroke=\"#8b5a2b\" stroke-width=\"6\" stroke-linecap=\"round\"/>\n  <line x1=\"50\" y1=\"10\" x2=\"50\" y2=\"32\" stroke=\"#1d589e\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n  <path d=\"M50 32Q42 33 41 42M50 32Q50 34 50 43M50 32Q58 33 59 42\" fill=\"none\" stroke=\"#1d589e\" stroke-width=\"2.2\" stroke-linecap=\"round\"/>\n  <path d=\"M50 32Q45 45 55 44\" fill=\"none\" stroke=\"#1d589e\" stroke-width=\"2\" stroke-linecap=\"round\"/>\n  <ellipse cx=\"50\" cy=\"38\" rx=\"16\" ry=\"11\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"1.6\" stroke-dasharray=\"3 2\"/>\n</svg>"
  }
},
{
  "id": "s36",
  "grade": 3,
  "course": "cross",
  "title": {
    "vi": "Lúc 6 giờ sáng, Mặt Trời đã mọc chưa?",
    "en": "Has the Sun risen by 6 am?"
  },
  "rows": [
    [
      {
        "lesson": "m3-clock",
        "tone": "gold",
        "label": {
          "vi": "Cùng xem sân trường lúc 6 giờ sáng",
          "en": "Check the same schoolyard at 6:00 AM"
        },
        "badge": {
          "vi": "Cùng nơi · 6:00 sáng",
          "en": "Same yard · 6:00 AM"
        }
      }
    ],
    [
      {
        "lesson": "m3-data-tables",
        "tone": "blue",
        "label": {
          "vi": "Ngày 15/6 Mặt Trời mọc lúc 5:15",
          "en": "On June 15 sunrise is at 5:15"
        },
        "badge": {
          "vi": "6:00 sau mọc 45 phút",
          "en": "45 min after sunrise"
        }
      },
      {
        "lesson": "m3-data-tables",
        "tone": "mint",
        "label": {
          "vi": "Ngày 15/12 Mặt Trời mọc lúc 6:30",
          "en": "On Dec 15 sunrise is at 6:30"
        },
        "badge": {
          "vi": "6:00 trước mọc 30 phút",
          "en": "30 min before sunrise"
        }
      }
    ],
    [
      {
        "lesson": "s3-day-night",
        "tone": "peach",
        "label": {
          "vi": "Đã mọc được 45 phút",
          "en": "45 minutes after sunrise"
        },
        "badge": {
          "vi": "Sau giờ mọc",
          "en": "After sunrise"
        }
      },
      {
        "lesson": "s3-day-night",
        "tone": "violet",
        "label": {
          "vi": "Còn 30 phút nữa mới mọc",
          "en": "30 minutes before sunrise"
        },
        "badge": {
          "vi": "Trước giờ mọc",
          "en": "Before sunrise"
        }
      }
    ]
  ],
  "captions": [
    [
      {
        "vi": "Đọc bảng quan sát mẫu ngày mùa hè",
        "en": "Read sample table for a summer day"
      },
      {
        "vi": "Đọc bảng quan sát mẫu ngày mùa đông",
        "en": "Read sample table for a winter day"
      }
    ],
    [
      {
        "vi": "Từ 5:15 đến 6:00",
        "en": "From 5:15 to 6:00"
      },
      {
        "vi": "Từ 6:00 đến 6:30",
        "en": "From 6:00 to 6:30"
      }
    ]
  ],
  "note": {
    "vi": "Đây là giờ mọc ví dụ ở cùng một nơi. Trước khi Mặt Trời mọc, trời vẫn có thể đã sáng. Chỉ nhìn đồng hồ chưa đủ biết sân sáng thế nào.",
    "en": "These are sample sunrise times at one place. It can be light before sunrise. A clock alone cannot tell how bright the yard is."
  },
  "check": {
    "question": {
      "vi": "Lúc 6 giờ, An thấy còn 20 phút nữa Mặt Trời mới mọc. Vậy Mặt Trời mọc lúc nào?",
      "en": "At 6 am, sunrise is still 20 minutes away. When is sunrise?"
    },
    "choices": [
      {
        "vi": "6 giờ 20 phút",
        "en": "6:20 am"
      },
      {
        "vi": "5 giờ 40 phút",
        "en": "5:40 am"
      }
    ],
    "correct": 0,
    "why": {
      "vi": "“Còn 20 phút” nghĩa là đi tới trên đồng hồ. Cộng 20 phút vào 6 giờ được 6 giờ 20 phút.",
      "en": "Sunrise is still ahead. Add 20 minutes to 6 am to get 6:20 am."
    }
  },
  "art": {
    "1-0": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  <rect x=\"6\" y=\"6\" width=\"88\" height=\"36\" rx=\"4\" fill=\"#e0f2fe\"/>\n  <rect x=\"6\" y=\"42\" width=\"88\" height=\"12\" rx=\"2\" fill=\"#d1fae5\"/>\n  <line x1=\"6\" y1=\"42\" x2=\"94\" y2=\"42\" stroke=\"#1f3155\" stroke-width=\"1.4\"/>\n  <circle cx=\"20\" cy=\"20\" r=\"9\" fill=\"#ffffff\" stroke=\"#1f3155\" stroke-width=\"1.5\"/>\n  <line x1=\"20\" y1=\"20\" x2=\"20\" y2=\"13.5\" stroke=\"#1f3155\" stroke-width=\"1.4\" stroke-linecap=\"round\"/>\n  <line x1=\"20\" y1=\"20\" x2=\"20\" y2=\"25\" stroke=\"#b64c12\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n  <circle cx=\"72\" cy=\"22\" r=\"7\" fill=\"#f5b841\" stroke=\"#d97706\" stroke-width=\"1.5\"/>\n  <path d=\"M72 10V12M72 32V34M60 22H62M82 22H84M64 14L65.5 15.5M78.5 28.5L80 30M80 14L78.5 15.5M65.5 28.5L64 30\" stroke=\"#d97706\" stroke-width=\"1.3\" stroke-linecap=\"round\"/>\n</svg>",
    "1-1": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  <rect x=\"6\" y=\"6\" width=\"88\" height=\"36\" rx=\"4\" fill=\"#cbd5e1\"/>\n  <rect x=\"6\" y=\"42\" width=\"88\" height=\"12\" rx=\"2\" fill=\"#94a3b8\"/>\n  <line x1=\"6\" y1=\"42\" x2=\"94\" y2=\"42\" stroke=\"#1f3155\" stroke-width=\"1.4\"/>\n  <circle cx=\"20\" cy=\"20\" r=\"9\" fill=\"#ffffff\" stroke=\"#1f3155\" stroke-width=\"1.5\"/>\n  <line x1=\"20\" y1=\"20\" x2=\"20\" y2=\"13.5\" stroke=\"#1f3155\" stroke-width=\"1.4\" stroke-linecap=\"round\"/>\n  <line x1=\"20\" y1=\"20\" x2=\"20\" y2=\"25\" stroke=\"#b64c12\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n  <path d=\"M62 42A10 10 0 0 1 82 42\" fill=\"#fde68a\" opacity=\"0.65\"/>\n  <circle cx=\"72\" cy=\"48\" r=\"5\" fill=\"#f5b841\" stroke=\"#d97706\" stroke-width=\"1.3\" stroke-dasharray=\"2 1.5\"/>\n</svg>"
  }
},
{
  "id": "s37",
  "grade": 3,
  "course": "cross",
  "title": {
    "vi": "Từ túi thẻ hình con vật, điều gì chắc chắn xảy ra?",
    "en": "From a bag of animal cards, what is certain to happen?"
  },
  "rows": [
    [
      {
        "lesson": "s3-animal-parts",
        "tone": "gold",
        "label": {
          "vi": "Rút ngẫu nhiên 1 trong 4 thẻ",
          "en": "Draw 1 card blindly from 4 cards"
        },
        "badge": {
          "vi": "4 thẻ cụ thể",
          "en": "4 fixed cards"
        }
      }
    ],
    [
      {
        "lesson": "m3-chance",
        "tone": "blue",
        "label": {
          "vi": "Cả 4 thẻ đều vẽ con có cánh",
          "en": "All 4 cards show winged animals"
        },
        "badge": {
          "vi": "4 có cánh · 0 cá",
          "en": "4 winged · 0 fish"
        }
      },
      {
        "lesson": "m3-chance",
        "tone": "mint",
        "label": {
          "vi": "Đổi 1 thẻ thành thẻ con cá",
          "en": "Swap 1 card for a fish card"
        },
        "badge": {
          "vi": "3 có cánh · 1 cá",
          "en": "3 winged · 1 fish"
        }
      }
    ],
    [
      {
        "lesson": "m3-chance",
        "tone": "peach",
        "label": {
          "vi": "Chắc chắn rút ra con có cánh",
          "en": "Certain to draw a winged animal"
        },
        "badge": {
          "vi": "Chắc chắn",
          "en": "Certain"
        }
      },
      {
        "lesson": "s3-animal-parts",
        "tone": "violet",
        "label": {
          "vi": "Có thể có cánh, không còn chắc chắn",
          "en": "Possible to get wings, no longer certain"
        },
        "badge": {
          "vi": "Có thể",
          "en": "Possible"
        }
      }
    ]
  ],
  "captions": [
    [
      {
        "vi": "Hai thẻ chim và hai thẻ bướm",
        "en": "Two bird cards and two butterfly cards"
      },
      {
        "vi": "Thay đúng một thẻ bằng cá có vây",
        "en": "Replace one card with a finned fish"
      }
    ],
    [
      {
        "vi": "Không có thẻ nào thiếu cánh trong túi",
        "en": "No card in the bag lacks wings"
      },
      {
        "vi": "Chỉ cần một thẻ khác là mất chắc chắn",
        "en": "One different card removes certainty"
      }
    ]
  ],
  "note": {
    "vi": "Sự kiện chắc chắn xảy ra khi mọi thẻ trong túi đều thỏa điều kiện đang xét. Chỉ cần đổi đúng một thẻ sang con cá có vây (không có cánh), việc rút ra con vật có cánh lập tức đổi từ chắc chắn thành có thể.",
    "en": "An event is certain only when every card in the bag meets the condition. Swapping just one card to a finned fish changes drawing a winged animal from certain to possible."
  },
  "check": {
    "question": {
      "vi": "Trong túi có 5 thẻ hình con vật đều có bốn chân (3 thẻ mèo và 2 thẻ chó). Rút ngẫu nhiên 1 thẻ, điều nào chắc chắn xảy ra?",
      "en": "A bag holds 5 cards of four-legged animals (3 cat cards and 2 dog cards). Drawing 1 card blindly, which event is certain?"
    },
    "choices": [
      {
        "vi": "Rút được thẻ con vật có bốn chân",
        "en": "Drawing a four-legged animal card"
      },
      {
        "vi": "Rút được thẻ con mèo vì có tới 3 thẻ mèo",
        "en": "Drawing a cat card because there are 3 cats"
      }
    ],
    "correct": 0,
    "why": {
      "vi": "Cả 5 thẻ trong túi đều là con vật có bốn chân nên chắc chắn rút được con bốn chân. Rút được thẻ mèo chỉ là có thể vì vẫn còn 2 thẻ chó trong túi.",
      "en": "All 5 cards show four-legged animals, so getting a four-legged animal is certain. Drawing a cat is only possible since 2 dog cards are also in the bag."
    }
  },
  "art": {
    "1-0": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  <rect x=\"6\" y=\"12\" width=\"19\" height=\"36\" rx=\"3\" fill=\"#e6f2ff\" stroke=\"#1d589e\" stroke-width=\"1.5\"/>\n  <rect x=\"29\" y=\"12\" width=\"19\" height=\"36\" rx=\"3\" fill=\"#e6f2ff\" stroke=\"#1d589e\" stroke-width=\"1.5\"/>\n  <rect x=\"52\" y=\"12\" width=\"19\" height=\"36\" rx=\"3\" fill=\"#e6f2ff\" stroke=\"#1d589e\" stroke-width=\"1.5\"/>\n  <rect x=\"75\" y=\"12\" width=\"19\" height=\"36\" rx=\"3\" fill=\"#e6f2ff\" stroke=\"#1d589e\" stroke-width=\"1.5\"/>\n  <path d=\"M10 31Q15.5 23 15.5 30Q15.5 23 21 31\" fill=\"none\" stroke=\"#1d589e\" stroke-width=\"2\" stroke-linecap=\"round\"/>\n  <path d=\"M33 31Q38.5 23 38.5 30Q38.5 23 44 31\" fill=\"none\" stroke=\"#1d589e\" stroke-width=\"2\" stroke-linecap=\"round\"/>\n  <ellipse cx=\"58.5\" cy=\"28\" rx=\"3.2\" ry=\"5\" fill=\"#f5b841\" stroke=\"#9c5a09\" stroke-width=\"1\"/>\n  <ellipse cx=\"64.5\" cy=\"28\" rx=\"3.2\" ry=\"5\" fill=\"#f5b841\" stroke=\"#9c5a09\" stroke-width=\"1\"/>\n  <line x1=\"61.5\" y1=\"23\" x2=\"61.5\" y2=\"35\" stroke=\"#1f3155\" stroke-width=\"1.4\"/>\n  <ellipse cx=\"81.5\" cy=\"28\" rx=\"3.2\" ry=\"5\" fill=\"#f5b841\" stroke=\"#9c5a09\" stroke-width=\"1\"/>\n  <ellipse cx=\"87.5\" cy=\"28\" rx=\"3.2\" ry=\"5\" fill=\"#f5b841\" stroke=\"#9c5a09\" stroke-width=\"1\"/>\n  <line x1=\"84.5\" y1=\"23\" x2=\"84.5\" y2=\"35\" stroke=\"#1f3155\" stroke-width=\"1.4\"/>\n</svg>",
    "1-1": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  <rect x=\"6\" y=\"12\" width=\"19\" height=\"36\" rx=\"3\" fill=\"#e6f2ff\" stroke=\"#1d589e\" stroke-width=\"1.5\"/>\n  <rect x=\"29\" y=\"12\" width=\"19\" height=\"36\" rx=\"3\" fill=\"#e6f2ff\" stroke=\"#1d589e\" stroke-width=\"1.5\"/>\n  <rect x=\"52\" y=\"12\" width=\"19\" height=\"36\" rx=\"3\" fill=\"#e6f2ff\" stroke=\"#1d589e\" stroke-width=\"1.5\"/>\n  <rect x=\"75\" y=\"12\" width=\"19\" height=\"36\" rx=\"3\" fill=\"#fde3c8\" stroke=\"#b64c12\" stroke-width=\"1.8\"/>\n  <path d=\"M10 31Q15.5 23 15.5 30Q15.5 23 21 31\" fill=\"none\" stroke=\"#1d589e\" stroke-width=\"2\" stroke-linecap=\"round\"/>\n  <path d=\"M33 31Q38.5 23 38.5 30Q38.5 23 44 31\" fill=\"none\" stroke=\"#1d589e\" stroke-width=\"2\" stroke-linecap=\"round\"/>\n  <ellipse cx=\"58.5\" cy=\"28\" rx=\"3.2\" ry=\"5\" fill=\"#f5b841\" stroke=\"#9c5a09\" stroke-width=\"1\"/>\n  <ellipse cx=\"64.5\" cy=\"28\" rx=\"3.2\" ry=\"5\" fill=\"#f5b841\" stroke=\"#9c5a09\" stroke-width=\"1\"/>\n  <line x1=\"61.5\" y1=\"23\" x2=\"61.5\" y2=\"35\" stroke=\"#1f3155\" stroke-width=\"1.4\"/>\n  <ellipse cx=\"83\" cy=\"30\" rx=\"5.5\" ry=\"3.5\" fill=\"#087968\"/>\n  <polygon points=\"88,30 92,26.5 92,33.5\" fill=\"#087968\"/>\n</svg>"
  }
},
{
  "id": "s38",
  "grade": 7,
  "course": "toan7",
  "title": {
    "vi": "Dây viền và giấy bọc một chiếc hộp khác nhau ra sao?",
    "en": "How do the edge wire and wrapping paper of a box differ?"
  },
  "rows": [
    [
      {
        "lesson": "m7-prisms",
        "tone": "gold",
        "label": {
          "vi": "Hình hộp chữ nhật có ba kích thước a, b, h",
          "en": "Rectangular prism with dimensions a, b, and h"
        },
        "badge": "a = 5, b = 3, h = 2 cm"
      }
    ],
    [
      {
        "lesson": "m7-algebraic-expressions",
        "tone": "blue",
        "label": {
          "vi": "Dây viền là tổng độ dài 12 cạnh chia 3 nhóm bốn",
          "en": "Wire length sums 12 edges in three groups of four"
        },
        "badge": "4(a + b + h) = 40 cm"
      },
      {
        "lesson": "m7-prisms",
        "tone": "mint",
        "label": {
          "vi": "Giấy bọc kín là tổng diện tích 6 mặt chia 3 cặp",
          "en": "Wrapping paper sums 6 faces in three matching pairs"
        },
        "badge": "2(ab + bh + ha) = 62 cm²"
      }
    ],
    [
      {
        "lesson": "m7-algebraic-expressions",
        "tone": "peach",
        "label": {
          "vi": "Đo theo chiều dài cạnh với đơn vị cm",
          "en": "Measured as total edge length in cm"
        },
        "badge": "40 cm"
      },
      {
        "lesson": "m7-prisms",
        "tone": "violet",
        "label": {
          "vi": "Đo theo diện tích mặt với đơn vị cm²",
          "en": "Measured as surface area in cm²"
        },
        "badge": "Sxq 32 · Stp 62 cm²"
      }
    ]
  ],
  "captions": [
    [
      {
        "vi": "Gom 4 cạnh dài, 4 cạnh rộng và 4 cạnh cao",
        "en": "Group 4 lengths, 4 widths, and 4 heights"
      },
      {
        "vi": "Trải phẳng 4 mặt bên và 2 mặt đáy không mép dán",
        "en": "Unfold 4 side faces and 2 bases with no tabs"
      }
    ],
    [
      {
        "vi": "Biểu thức 4a + 4b + 4h tính tổng chiều dài khung",
        "en": "4a + 4b + 4h gives the total frame length"
      },
      {
        "vi": "Cộng diện tích xung quanh 2(a + b)h với hai đáy 2ab",
        "en": "Add lateral area 2(a + b)h and two bases 2ab"
      }
    ]
  ],
  "note": {
    "vi": "Mô hình giấy bọc kín tính diện tích toàn phần không kể mép dán. Cần phân biệt diện tích xung quanh Sxq = 2(a + b)h = 32 cm² (4 mặt bên) với diện tích toàn phần Stp = 2(ab + bh + ha) = 62 cm² (đủ 6 mặt). Hình bên trái dùng nét đứt cho 3 cạnh khuất; hình bên phải trải phẳng đúng tỉ lệ 4 đơn vị ảnh cho 1 cm và gấp lại vừa khít thành hộp.",
    "en": "The wrapping model uses total surface area without overlap tabs. Distinguish lateral area 2(a + b)h = 32 cm² (4 sides) from total surface area 2(ab + bh + ha) = 62 cm² (all 6 faces). Left shows 3 hidden edges dashed; right is a true foldable net drawn at 4 px per cm."
  },
  "check": {
    "question": {
      "vi": "Một chiếc hộp chữ nhật không có nắp trên có đáy dài 5 cm, rộng 3 cm và cao 2 cm. Cần ít nhất bao nhiêu cm² giấy bọc kín mặt ngoài (không tính mép dán)?",
      "en": "An open-top rectangular box has base 5 cm by 3 cm and height 2 cm. What is the minimum outer wrapping paper area in cm² (no overlap tabs)?"
    },
    "choices": [
      {
        "vi": "62 cm², tính đủ cả sáu mặt của hình hộp",
        "en": "62 cm², counting all six faces of the box"
      },
      {
        "vi": "47 cm², vì bỏ bớt 1 mặt đáy 15 cm²",
        "en": "47 cm², removing one 15 cm² top base"
      }
    ],
    "correct": 1,
    "why": {
      "vi": "Hộp không có nắp chỉ gồm 4 mặt xung quanh 2(5 + 3)×2 = 32 cm² cộng 1 mặt đáy 5 × 3 = 15 cm², tổng là 47 cm² (bằng 62 − 15 = 47 cm²).",
      "en": "An open-top box has lateral area 2(5 + 3)×2 = 32 cm² plus one base 5 × 3 = 15 cm², totaling 47 cm² (62 − 15 = 47 cm²)."
    }
  },
  "art": {
    "1-0": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  <line x1=\"38\" y1=\"34\" x2=\"80\" y2=\"34\" stroke=\"#1d589e\" stroke-width=\"1.5\" stroke-dasharray=\"3 2\"/>\n  <line x1=\"20\" y1=\"48\" x2=\"38\" y2=\"34\" stroke=\"#087968\" stroke-width=\"1.5\" stroke-dasharray=\"3 2\"/>\n  <line x1=\"38\" y1=\"12\" x2=\"38\" y2=\"34\" stroke=\"#b64c12\" stroke-width=\"1.5\" stroke-dasharray=\"3 2\"/>\n  <line x1=\"20\" y1=\"26\" x2=\"62\" y2=\"26\" stroke=\"#1d589e\" stroke-width=\"2.2\" stroke-linecap=\"round\"/>\n  <line x1=\"20\" y1=\"48\" x2=\"62\" y2=\"48\" stroke=\"#1d589e\" stroke-width=\"2.2\" stroke-linecap=\"round\"/>\n  <line x1=\"38\" y1=\"12\" x2=\"80\" y2=\"12\" stroke=\"#1d589e\" stroke-width=\"2.2\" stroke-linecap=\"round\"/>\n  <line x1=\"20\" y1=\"26\" x2=\"38\" y2=\"12\" stroke=\"#087968\" stroke-width=\"2.2\" stroke-linecap=\"round\"/>\n  <line x1=\"62\" y1=\"26\" x2=\"80\" y2=\"12\" stroke=\"#087968\" stroke-width=\"2.2\" stroke-linecap=\"round\"/>\n  <line x1=\"62\" y1=\"48\" x2=\"80\" y2=\"34\" stroke=\"#087968\" stroke-width=\"2.2\" stroke-linecap=\"round\"/>\n  <line x1=\"20\" y1=\"26\" x2=\"20\" y2=\"48\" stroke=\"#b64c12\" stroke-width=\"2.2\" stroke-linecap=\"round\"/>\n  <line x1=\"62\" y1=\"26\" x2=\"62\" y2=\"48\" stroke=\"#b64c12\" stroke-width=\"2.2\" stroke-linecap=\"round\"/>\n  <line x1=\"80\" y1=\"12\" x2=\"80\" y2=\"34\" stroke=\"#b64c12\" stroke-width=\"2.2\" stroke-linecap=\"round\"/>\n</svg>",
    "1-1": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  <rect x=\"30\" y=\"12\" width=\"20\" height=\"12\" fill=\"#f9d89c\" stroke=\"#9c5a09\" stroke-width=\"1.4\"/>\n  <rect x=\"30\" y=\"32\" width=\"20\" height=\"12\" fill=\"#f9d89c\" stroke=\"#9c5a09\" stroke-width=\"1.4\"/>\n  <rect x=\"18\" y=\"24\" width=\"12\" height=\"8\" fill=\"#9fe3cf\" stroke=\"#087968\" stroke-width=\"1.4\"/>\n  <rect x=\"30\" y=\"24\" width=\"20\" height=\"8\" fill=\"#9ecbff\" stroke=\"#1d589e\" stroke-width=\"1.4\"/>\n  <rect x=\"50\" y=\"24\" width=\"12\" height=\"8\" fill=\"#9fe3cf\" stroke=\"#087968\" stroke-width=\"1.4\"/>\n  <rect x=\"62\" y=\"24\" width=\"20\" height=\"8\" fill=\"#9ecbff\" stroke=\"#1d589e\" stroke-width=\"1.4\"/>\n</svg>"
  }
},
{
  "id": "s39",
  "grade": 7,
  "course": "toan7",
  "title": {
    "vi": "Làm sao biết phép chia đa thức đã kết thúc?",
    "en": "How do you know a polynomial division is truly finished?"
  },
  "rows": [
    [
      {
        "lesson": "m7-polynomial-division",
        "tone": "gold",
        "label": {
          "vi": "Kiểm tra phép chia x² + 3x + 5 cho x + 1",
          "en": "Check dividing x² + 3x + 5 by x + 1"
        },
        "badge": "A = B · Q + R"
      }
    ],
    [
      {
        "lesson": "m7-polynomial-operations",
        "tone": "blue",
        "label": {
          "vi": "Nhân ngược B · Q rồi cộng dư R xem khớp A không",
          "en": "Multiply B · Q and add R to verify equality"
        },
        "badge": "x(x+1) + (2x+5) = A"
      },
      {
        "lesson": "m7-polynomial-division",
        "tone": "mint",
        "label": {
          "vi": "So bậc của số dư R khác 0 với bậc của B",
          "en": "Compare degree of nonzero remainder R with B"
        },
        "badge": "bậc(2x+5) = 1 = bậc(B)"
      }
    ],
    [
      {
        "lesson": "m7-polynomial-division",
        "tone": "violet",
        "label": {
          "vi": "Cần khớp A và có dư bằng 0 hoặc bậc thấp hơn B",
          "en": "Match A and have zero remainder or a lower degree than B"
        },
        "badge": "(x+2)(x+1) + 3"
      }
    ]
  ],
  "captions": [
    [
      {
        "vi": "Thử nhân đa thức để kiểm tra vế phải có bằng A không",
        "en": "Expand the product and remainder to check equality"
      },
      {
        "vi": "Xem số dư khác 0 có còn chia tiếp cho B không",
        "en": "Check whether a nonzero remainder can still be divided"
      }
    ],
    [
      {
        "vi": "Đẳng thức đúng mới là điều kiện cần, chưa đủ để dừng",
        "en": "Equality alone is necessary but not enough to stop"
      },
      {
        "vi": "Chia tiếp 2x+5 cho x+1 được thêm 2 và dư 3",
        "en": "Dividing 2x + 5 by x + 1 adds +2 and leaves 3"
      }
    ]
  ],
  "note": {
    "vi": "Một phép chia đa thức A cho B (B khác 0) chỉ kết thúc khi thỏa cả hai điều kiện là A = B · Q + R và hoặc R = 0 (đa thức 0 không quy ước bậc) hoặc R khác 0 có bậc nhỏ hơn bậc của B. Ở ví dụ trên, x(x + 1) + (2x + 5) đúng đẳng thức nhưng dư 2x + 5 vẫn bậc 1 nên phải chia tiếp tới (x + 2)(x + 1) + 3.",
    "en": "Dividing polynomial A by nonzero B is complete only when A = B · Q + R and either R = 0 (the zero polynomial has no assigned degree here) or nonzero R has degree less than B. Above, x(x + 1) + (2x + 5) is algebraically equal yet unfinished until reaching (x + 2)(x + 1) + 3."
  },
  "check": {
    "question": {
      "vi": "Khi chia x² + 5x + 7 cho x + 2, một bạn viết x² + 5x + 7 = (x + 2)(x + 2) + (x + 3). Phép chia này đã kết thúc chưa?",
      "en": "Dividing x² + 5x + 7 by x + 2, a student writes x² + 5x + 7 = (x + 2)(x + 2) + (x + 3). Is this division finished?"
    },
    "choices": [
      {
        "vi": "Đã xong, vì nhân ngược rồi cộng dư cho đúng đa thức ban đầu",
        "en": "Yes, because expanding and adding the remainder matches"
      },
      {
        "vi": "Chưa xong, vì dư x + 3 cùng bậc với x + 2",
        "en": "No, because remainder x + 3 has the same degree as x + 2"
      }
    ],
    "correct": 1,
    "why": {
      "vi": "Tuy (x + 2)(x + 2) + (x + 3) = x² + 5x + 7 đúng đẳng thức, nhưng số dư x + 3 có bậc 1 bằng bậc của đa thức chia x + 2 nên vẫn chia tiếp được. Kết quả hoàn chỉnh là thương x + 3 và dư 1 (bậc 0 < 1).",
      "en": "Although (x + 2)(x + 2) + (x + 3) equals x² + 5x + 7, the remainder x + 3 has degree 1 equal to x + 2, so division must continue to quotient x + 3 and remainder 1 (degree 0 < 1)."
    }
  },
  "art": {
    "1-0": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  <rect x=\"14\" y=\"12\" width=\"72\" height=\"14\" rx=\"3\" fill=\"#f9d89c\" stroke=\"#9c5a09\" stroke-width=\"1.6\"/>\n  <line x1=\"44\" y1=\"30\" x2=\"56\" y2=\"30\" stroke=\"#1f3155\" stroke-width=\"1.6\"/>\n  <line x1=\"44\" y1=\"34\" x2=\"56\" y2=\"34\" stroke=\"#1f3155\" stroke-width=\"1.6\"/>\n  <rect x=\"14\" y=\"38\" width=\"50\" height=\"14\" rx=\"3\" fill=\"#9ecbff\" stroke=\"#1d589e\" stroke-width=\"1.6\"/>\n  <rect x=\"64\" y=\"38\" width=\"22\" height=\"14\" rx=\"3\" fill=\"#fde3c8\" stroke=\"#b64c12\" stroke-width=\"1.6\"/>\n</svg>",
    "1-1": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  <line x1=\"8\" y1=\"46\" x2=\"45\" y2=\"46\" stroke=\"#1f3155\" stroke-width=\"1.4\"/>\n  <rect x=\"12\" y=\"22\" width=\"12\" height=\"24\" rx=\"2\" fill=\"#9ecbff\" stroke=\"#1d589e\" stroke-width=\"1.5\"/>\n  <rect x=\"28\" y=\"22\" width=\"12\" height=\"24\" rx=\"2\" fill=\"#fde3c8\" stroke=\"#b64c12\" stroke-width=\"1.5\"/>\n  <path d=\"M23 11L31 19M31 11L23 19\" stroke=\"#b91c1c\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n  <line x1=\"50\" y1=\"10\" x2=\"50\" y2=\"50\" stroke=\"#cbd5e1\" stroke-width=\"1.2\" stroke-dasharray=\"2.5 2\"/>\n  <line x1=\"55\" y1=\"46\" x2=\"92\" y2=\"46\" stroke=\"#1f3155\" stroke-width=\"1.4\"/>\n  <rect x=\"60\" y=\"22\" width=\"12\" height=\"24\" rx=\"2\" fill=\"#9ecbff\" stroke=\"#1d589e\" stroke-width=\"1.5\"/>\n  <rect x=\"76\" y=\"39\" width=\"12\" height=\"7\" rx=\"2\" fill=\"#9fe3cf\" stroke=\"#087968\" stroke-width=\"1.5\"/>\n  <path d=\"M70 15L74 19L81 11\" fill=\"none\" stroke=\"#087968\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n</svg>"
  }
},
{
  "id": "s40",
  "grade": 7,
  "course": "toan7",
  "title": {
    "vi": "Vòng quay có ba màu thì mỗi màu có chắc có cơ hội như nhau?",
    "en": "If a spinner has three colors, do all three colors have equal chances?"
  },
  "rows": [
    [
      {
        "lesson": "m7-probability",
        "tone": "gold",
        "label": {
          "vi": "Cùng quay kim công bằng trên đĩa có ba màu",
          "en": "Spin a fair pointer on two three-color wheels"
        },
        "badge": {
          "vi": "Cùng 3 màu · 360°",
          "en": "Same 3 colors · 360°"
        }
      }
    ],
    [
      {
        "lesson": "m7-probability",
        "tone": "blue",
        "label": {
          "vi": "Chia 3 phần bằng nhau mỗi màu 120°",
          "en": "Split into 3 equal 120° sectors"
        },
        "badge": "1/3 · 1/3 · 1/3"
      },
      {
        "lesson": "m7-rational",
        "tone": "mint",
        "label": {
          "vi": "Chia 4 phần bằng nhau, màu xanh chiếm 2 phần",
          "en": "Split into 4 equal 90° parts, blue takes 2"
        },
        "badge": "2/4 = 1/2 · 1/4 · 1/4"
      }
    ],
    [
      {
        "lesson": "m7-probability",
        "tone": "peach",
        "label": {
          "vi": "Ba màu đồng khả năng, mỗi màu xác suất 1/3",
          "en": "All three colors are equally likely at 1/3"
        },
        "badge": "120° / 360° = 1/3"
      },
      {
        "lesson": "m7-rational",
        "tone": "violet",
        "label": {
          "vi": "Màu xanh có xác suất gấp đôi mỗi màu còn lại",
          "en": "Blue has twice the chance of each other color"
        },
        "badge": "180° / 360° = 1/2"
      }
    ]
  ],
  "captions": [
    [
      {
        "vi": "Ba cung tròn bằng nhau tuyệt đối trên đĩa quay",
        "en": "Three congruent sectors around the full circle"
      },
      {
        "vi": "Gộp hai phần tư thành một cung xanh 180°",
        "en": "Combine two equal quarters into a 180° blue half"
      }
    ],
    [
      {
        "vi": "Các phần bằng nhau mới tạo cơ hội ngang nhau",
        "en": "Equal sectors produce equal theoretical chances"
      },
      {
        "vi": "Tính xác suất theo tỉ số phần bằng nhau, không đếm màu",
        "en": "Use equal-part ratios rather than just counting colors"
      }
    ]
  ],
  "note": {
    "vi": "Với kim quay công bằng, xác suất mỗi màu phụ thuộc tỉ lệ góc (hoặc số phần bằng nhau) màu đó chiếm chứ không phụ thuộc chỉ vào số lượng màu. Lưu ý xác suất lí thuyết 1/2 hay 1/3 không có nghĩa quay 3 hay 4 lượt sẽ luôn ra đúng tỉ lệ đó.",
    "en": "On a fair spinner, each color’s probability depends on its angle share (or count of equal parts), not just how many colors appear. Theoretical probability like 1/2 or 1/3 also does not guarantee exact counts in a few spins."
  },
  "check": {
    "question": {
      "vi": "Một vòng quay công bằng chia thành 6 phần bằng nhau gồm 3 phần xanh, 2 phần vàng và 1 phần đỏ. Xác suất kim dừng ở màu xanh là bao nhiêu?",
      "en": "A fair spinner is divided into 6 equal parts, with 3 blue, 2 yellow, and 1 red. What is the probability of landing on blue?"
    },
    "choices": [
      {
        "vi": "3/6 = 1/2, tính theo tỉ số phần bằng nhau",
        "en": "3/6 = 1/2, using the ratio of equal parts"
      },
      {
        "vi": "1/3, vì trên vòng quay có tất cả ba màu khác nhau",
        "en": "1/3, because there are three different colors in total"
      }
    ],
    "correct": 0,
    "why": {
      "vi": "Vòng quay có 6 phần bằng nhau đồng khả năng và màu xanh chiếm 3 phần trong đó, nên xác suất dừng ở màu xanh là 3/6 = 1/2 (không phải 1/3 chỉ vì có 3 màu).",
      "en": "The spinner has 6 equally likely parts and blue occupies 3 of them, so its probability is 3/6 = 1/2 rather than 1/3."
    }
  },
  "art": {
    "1-0": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  <path d=\"M50 30L72 30A22 22 0 0 1 39 49.1Z\" fill=\"#74b9ff\" stroke=\"#1f3155\" stroke-width=\"1.4\"/>\n  <path d=\"M50 30L39 49.1A22 22 0 0 1 39 10.9Z\" fill=\"#7ae0c3\" stroke=\"#1f3155\" stroke-width=\"1.4\"/>\n  <path d=\"M50 30L39 10.9A22 22 0 0 1 72 30Z\" fill=\"#f9d89c\" stroke=\"#1f3155\" stroke-width=\"1.4\"/>\n  <line x1=\"50\" y1=\"30\" x2=\"64\" y2=\"21\" stroke=\"#b64c12\" stroke-width=\"2\" stroke-linecap=\"round\"/>\n  <circle cx=\"50\" cy=\"30\" r=\"2.6\" fill=\"#1f3155\"/>\n</svg>",
    "1-1": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  <path d=\"M50 30L50 52A22 22 0 0 1 50 8Z\" fill=\"#74b9ff\" stroke=\"#1f3155\" stroke-width=\"1.4\"/>\n  <path d=\"M50 30L50 8A22 22 0 0 1 72 30Z\" fill=\"#7ae0c3\" stroke=\"#1f3155\" stroke-width=\"1.4\"/>\n  <path d=\"M50 30L72 30A22 22 0 0 1 50 52Z\" fill=\"#f9d89c\" stroke=\"#1f3155\" stroke-width=\"1.4\"/>\n  <line x1=\"28\" y1=\"30\" x2=\"50\" y2=\"30\" stroke=\"#1d589e\" stroke-width=\"1.2\" stroke-dasharray=\"2.5 2\"/>\n  <line x1=\"50\" y1=\"30\" x2=\"64\" y2=\"21\" stroke=\"#b64c12\" stroke-width=\"2\" stroke-linecap=\"round\"/>\n  <circle cx=\"50\" cy=\"30\" r=\"2.6\" fill=\"#1f3155\"/>\n</svg>"
  }
},
{
  "id": "s41",
  "grade": 7,
  "course": "vatly7",
  "title": {
    "vi": "Cùng mặt đường, vì sao lốp cần bám nhưng bánh xe cần quay trơn?",
    "en": "On the same road, why must tires grip while wheel axles spin smoothly?"
  },
  "rows": [
    [
      {
        "lesson": "p7-friction",
        "tone": "gold",
        "label": {
          "vi": "Một bánh xe đang lăn có hai vị trí tiếp xúc chính",
          "en": "A rolling wheel has two distinct contact zones"
        },
        "badge": {
          "vi": "Lốp – đường · Trục – ổ bi",
          "en": "Tire – road · Axle – bearing"
        }
      }
    ],
    [
      {
        "lesson": "p7-braking",
        "tone": "blue",
        "label": {
          "vi": "Mặt lốp có vân sâu tiếp xúc với mặt đường",
          "en": "Grooved tire tread grips the road surface"
        },
        "badge": {
          "vi": "Ma sát có ích",
          "en": "Useful friction"
        }
      },
      {
        "lesson": "p7-friction",
        "tone": "mint",
        "label": {
          "vi": "Trục bánh xe quay bên trong ổ bi trơn nhẵn",
          "en": "Wheel axle spins inside smooth ball bearings"
        },
        "badge": {
          "vi": "Giảm ma sát hao phí",
          "en": "Reduced wasted friction"
        }
      }
    ],
    [
      {
        "lesson": "p7-braking",
        "tone": "peach",
        "label": {
          "vi": "Giúp bánh không trượt và phanh dừng an toàn",
          "en": "Prevents slipping and supports safe braking"
        },
        "badge": {
          "vi": "Cần tăng bám",
          "en": "Increase grip"
        }
      },
      {
        "lesson": "p7-friction",
        "tone": "violet",
        "label": {
          "vi": "Giúp bánh quay nhẹ, đỡ tốn lực và ít mòn trục",
          "en": "Keeps spinning light with less wear and heat"
        },
        "badge": {
          "vi": "Cần giảm cản",
          "en": "Lower drag"
        }
      }
    ]
  ],
  "captions": [
    [
      {
        "vi": "Xét phần rìa ngoài lốp đè lên mặt đường khi lăn",
        "en": "Look at the outer tread pressing on the road"
      },
      {
        "vi": "Xét phần tâm bánh nơi trục xoay trong ổ đỡ",
        "en": "Look at the wheel hub where the axle rotates"
      }
    ],
    [
      {
        "vi": "Ma sát ở lốp truyền lực đẩy tới và giúp hãm xe",
        "en": "Tread friction pushes forward and slows the wheel"
      },
      {
        "vi": "Ổ bi đổi trượt thành lăn để giảm lực cản quay",
        "en": "Bearings replace sliding with rolling to cut drag"
      }
    ]
  ],
  "note": {
    "vi": "Ma sát không hoàn toàn tốt hay hoàn toàn xấu mà tùy đúng vị trí. Trên cùng một bánh xe, cần tăng ma sát ở bề mặt lốp tiếp xúc mặt đường để bám chắc khi lăn và phanh, nhưng cần giảm ma sát ở trục quay trong ổ đỡ để bánh quay nhẹ nhàng.",
    "en": "Friction is neither all good nor all bad—it depends on where it acts. On the same wheel, we want high friction where the tread meets the road for grip and braking, yet low friction at the hub axle so the wheel turns freely."
  },
  "check": {
    "question": {
      "vi": "Khi kéo một chiếc vali du lịch, vị trí nào cần tăng ma sát và vị trí nào cần giảm ma sát?",
      "en": "When pulling a rolling suitcase, where do you want more friction and where do you want less friction?"
    },
    "choices": [
      {
        "vi": "Cần tăng ma sát ở trục bánh xe và giảm ma sát ở tay cầm",
        "en": "More friction at the wheel axle and less at the handle"
      },
      {
        "vi": "Cần tăng ma sát ở tay cầm và giảm ở trục bánh xe",
        "en": "More friction at the handle and less at the wheel axle"
      }
    ],
    "correct": 1,
    "why": {
      "vi": "Tay cầm cần tăng ma sát (có gân hoặc lớp nhám) để bàn tay nắm chắc không tuột, còn trục bánh xe vali cần giảm ma sát để bánh lăn nhẹ trên sàn.",
      "en": "The handle needs grip so your hand does not slip, while the suitcase wheel axle needs low friction so the wheels roll smoothly."
    }
  },
  "art": {
    "1-0": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  <line x1=\"8\" y1=\"48\" x2=\"92\" y2=\"48\" stroke=\"#1f3155\" stroke-width=\"2\"/>\n  <circle cx=\"50\" cy=\"28\" r=\"19\" fill=\"#e2e8f0\" stroke=\"#1f3155\" stroke-width=\"4\"/>\n  <circle cx=\"50\" cy=\"28\" r=\"11\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"1.5\"/>\n  <circle cx=\"50\" cy=\"28\" r=\"3.5\" fill=\"#64748b\"/>\n  <path d=\"M40 47L43 44L46 47L50 44L54 47L57 44L60 47\" fill=\"none\" stroke=\"#b64c12\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n  <line x1=\"22\" y1=\"53\" x2=\"36\" y2=\"53\" stroke=\"#1d589e\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n  <path d=\"M32 50L37 53L32 56\" fill=\"none\" stroke=\"#1d589e\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n</svg>",
    "1-1": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  <circle cx=\"50\" cy=\"30\" r=\"20\" fill=\"#e2f7f0\" stroke=\"#087968\" stroke-width=\"2.4\"/>\n  <circle cx=\"50\" cy=\"30\" r=\"7\" fill=\"#cbd5e1\" stroke=\"#1f3155\" stroke-width=\"1.8\"/>\n  <circle cx=\"63.5\" cy=\"30\" r=\"2.6\" fill=\"#087968\"/>\n  <circle cx=\"59.5\" cy=\"39.5\" r=\"2.6\" fill=\"#087968\"/>\n  <circle cx=\"50\" cy=\"43.5\" r=\"2.6\" fill=\"#087968\"/>\n  <circle cx=\"40.5\" cy=\"39.5\" r=\"2.6\" fill=\"#087968\"/>\n  <circle cx=\"36.5\" cy=\"30\" r=\"2.6\" fill=\"#087968\"/>\n  <circle cx=\"40.5\" cy=\"20.5\" r=\"2.6\" fill=\"#087968\"/>\n  <circle cx=\"50\" cy=\"16.5\" r=\"2.6\" fill=\"#087968\"/>\n  <circle cx=\"59.5\" cy=\"20.5\" r=\"2.6\" fill=\"#087968\"/>\n  <path d=\"M74 22A25 25 0 0 1 74 38\" fill=\"none\" stroke=\"#1d589e\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n  <path d=\"M71 35L74 39L77 35\" fill=\"none\" stroke=\"#1d589e\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n</svg>"
  }
},
{
  "id": "s42",
  "grade": 7,
  "course": "hoahoc7",
  "title": {
    "vi": "Hai cách ghi 2H₂O và H₂O₂ cho biết điều gì khác nhau?",
    "en": "What is the difference between writing 2H₂O and H₂O₂?"
  },
  "rows": [
    [
      {
        "lesson": "c7-molecules",
        "tone": "gold",
        "label": {
          "vi": "Cùng từ H và O nhưng vị trí số 2 khác nhau",
          "en": "Both use H and O, yet the position of the 2 differs"
        },
        "badge": "2H₂O · H₂O₂"
      }
    ],
    [
      {
        "lesson": "c7-formula-check",
        "tone": "blue",
        "label": {
          "vi": "2H₂O có hệ số 2 trước công thức chỉ hai phân tử nước",
          "en": "2H₂O puts coefficient 2 in front for two water molecules"
        },
        "badge": "2 × (2 H + 1 O) = 4 H, 2 O"
      },
      {
        "lesson": "c7-valence-read",
        "tone": "mint",
        "label": {
          "vi": "H₂O₂ có chỉ số 2 dưới chân O trong một phân tử riêng",
          "en": "H₂O₂ puts subscript 2 on O inside one single molecule"
        },
        "badge": "1 × (2 H + 2 O) = 2 H, 2 O"
      }
    ],
    [
      {
        "lesson": "c7-molecules",
        "tone": "peach",
        "label": {
          "vi": "Đổi hệ số chỉ đổi số lượng phân tử, chất vẫn là nước",
          "en": "Changing the coefficient only changes molecule count"
        },
        "badge": {
          "vi": "Vẫn là nước",
          "en": "Still water"
        }
      },
      {
        "lesson": "c7-formula-check",
        "tone": "violet",
        "label": {
          "vi": "Đổi chỉ số làm đổi cấu tạo phân tử thành chất khác hẳn",
          "en": "Changing a subscript changes the molecule into a new substance"
        },
        "badge": {
          "vi": "Chất khác (H₂O₂)",
          "en": "Different substance"
        }
      }
    ]
  ],
  "captions": [
    [
      {
        "vi": "Số 2 viết ngang hàng phía trước nhân toàn bộ phân tử",
        "en": "A front coefficient multiplies the entire molecule"
      },
      {
        "vi": "Số 2 viết nhỏ dưới chân chỉ thuộc nguyên tử đứng ngay trước",
        "en": "A subscript belongs only to the element right before it"
      }
    ],
    [
      {
        "vi": "Hai phân tử nước tách rời nhau, mỗi phân tử vẫn là H₂O",
        "en": "Two separate molecules, each still H₂O"
      },
      {
        "vi": "Hai O liên kết cùng 2 H, không rút gọn thành HO",
        "en": "Two O atoms bond with 2 H, never simplified to HO"
      }
    ]
  ],
  "note": {
    "vi": "Hệ số đứng trước (2 trong 2H₂O) cho biết số phân tử tách rời nhau; chỉ số dưới chân (2 trong H₂O₂) cho biết số nguyên tử của nguyên tố đó trong một phân tử. Không được rút gọn chỉ số của H₂O₂ thành HO vì sẽ làm sai bản chất phân tử của chất.",
    "en": "A coefficient in front (2 in 2H₂O) counts separate molecules; a subscript (2 in H₂O₂) counts atoms inside one molecule. Never simplify H₂O₂ to HO because subscripts define the actual molecule."
  },
  "check": {
    "question": {
      "vi": "Cả 2O₂ và O₃ (ozone) đều tạo từ nguyên tố oxygen. Hai cách ghi này khác nhau ở điểm nào?",
      "en": "Both 2O₂ and O₃ (ozone) are made only of oxygen. How do these two formulas differ?"
    },
    "choices": [
      {
        "vi": "2O₂ là 2 phân tử tách rời, còn O₃ là 1 phân tử 3 O",
        "en": "2O₂ is 2 separate O₂ molecules; O₃ is 1 molecule of 3 O"
      },
      {
        "vi": "2O₂ và O₃ cùng là một phân tử lớn gồm 4 và 3 nguyên tử O",
        "en": "2O₂ and O₃ are each one large molecule of 4 and 3 O atoms"
      }
    ],
    "correct": 0,
    "why": {
      "vi": "Trong 2O₂, hệ số 2 đứng trước chỉ 2 phân tử khí oxygen tách rời (mỗi phân tử gồm 2 nguyên tử O, tổng 4 nguyên tử O). Còn trong O₃, chỉ số 3 cho biết 3 nguyên tử O liên kết trong cùng 1 phân tử ozone.",
      "en": "In 2O₂, coefficient 2 means two separate O₂ molecules (4 O atoms total). In O₃, subscript 3 means 3 O atoms bonded together in one ozone molecule."
    }
  },
  "art": {
    "1-0": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  <rect x=\"6\" y=\"12\" width=\"40\" height=\"36\" rx=\"8\" fill=\"#f8fafc\" stroke=\"#9eb3ce\" stroke-width=\"1.3\" stroke-dasharray=\"3 2\"/>\n  <rect x=\"54\" y=\"12\" width=\"40\" height=\"36\" rx=\"8\" fill=\"#f8fafc\" stroke=\"#9eb3ce\" stroke-width=\"1.3\" stroke-dasharray=\"3 2\"/>\n  <line x1=\"26\" y1=\"26\" x2=\"17\" y2=\"37\" stroke=\"#1f3155\" stroke-width=\"1.8\"/>\n  <line x1=\"26\" y1=\"26\" x2=\"35\" y2=\"37\" stroke=\"#1f3155\" stroke-width=\"1.8\"/>\n  <circle cx=\"26\" cy=\"26\" r=\"6\" fill=\"#f39c4f\" stroke=\"#9c4209\" stroke-width=\"1.4\"/>\n  <circle cx=\"17\" cy=\"37\" r=\"3.8\" fill=\"#74b9ff\" stroke=\"#1d589e\" stroke-width=\"1.3\"/>\n  <circle cx=\"35\" cy=\"37\" r=\"3.8\" fill=\"#74b9ff\" stroke=\"#1d589e\" stroke-width=\"1.3\"/>\n  <line x1=\"74\" y1=\"26\" x2=\"65\" y2=\"37\" stroke=\"#1f3155\" stroke-width=\"1.8\"/>\n  <line x1=\"74\" y1=\"26\" x2=\"83\" y2=\"37\" stroke=\"#1f3155\" stroke-width=\"1.8\"/>\n  <circle cx=\"74\" cy=\"26\" r=\"6\" fill=\"#f39c4f\" stroke=\"#9c4209\" stroke-width=\"1.4\"/>\n  <circle cx=\"65\" cy=\"37\" r=\"3.8\" fill=\"#74b9ff\" stroke=\"#1d589e\" stroke-width=\"1.3\"/>\n  <circle cx=\"83\" cy=\"37\" r=\"3.8\" fill=\"#74b9ff\" stroke=\"#1d589e\" stroke-width=\"1.3\"/>\n</svg>",
    "1-1": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  <rect x=\"16\" y=\"10\" width=\"68\" height=\"40\" rx=\"10\" fill=\"#f0fdf4\" stroke=\"#087968\" stroke-width=\"1.4\" stroke-dasharray=\"3 2\"/>\n  <line x1=\"42\" y1=\"30\" x2=\"58\" y2=\"30\" stroke=\"#1f3155\" stroke-width=\"2\"/>\n  <line x1=\"42\" y1=\"30\" x2=\"31\" y2=\"21\" stroke=\"#1f3155\" stroke-width=\"1.8\"/>\n  <line x1=\"58\" y1=\"30\" x2=\"69\" y2=\"39\" stroke=\"#1f3155\" stroke-width=\"1.8\"/>\n  <circle cx=\"42\" cy=\"30\" r=\"6\" fill=\"#f39c4f\" stroke=\"#9c4209\" stroke-width=\"1.4\"/>\n  <circle cx=\"58\" cy=\"30\" r=\"6\" fill=\"#f39c4f\" stroke=\"#9c4209\" stroke-width=\"1.4\"/>\n  <circle cx=\"31\" cy=\"21\" r=\"3.8\" fill=\"#74b9ff\" stroke=\"#1d589e\" stroke-width=\"1.3\"/>\n  <circle cx=\"69\" cy=\"39\" r=\"3.8\" fill=\"#74b9ff\" stroke=\"#1d589e\" stroke-width=\"1.3\"/>\n</svg>"
  }
},
{
  "id": "s43",
  "grade": 7,
  "course": "sinhhoc7",
  "title": {
    "vi": "Cây mới từ hạt và cây mới từ một đoạn thân có chung những giai đoạn nào?",
    "en": "What stages do a plant from seed and one from a stem cutting share?"
  },
  "rows": [
    [
      {
        "lesson": "b7-reproduction",
        "tone": "gold",
        "label": {
          "vi": "Hai cách tạo cây mới khởi đầu khác nhau",
          "en": "Two different ways to start a new plant"
        },
        "badge": {
          "vi": "Hạt · Đoạn thân",
          "en": "Seed · Stem cutting"
        }
      }
    ],
    [
      {
        "lesson": "b7-reproduction",
        "tone": "blue",
        "label": {
          "vi": "Từ hạt đậu nảy mầm qua sinh sản hữu tính",
          "en": "Bean seed germinating via sexual reproduction"
        },
        "badge": {
          "vi": "Hữu tính · Có thể khác mẹ",
          "en": "Sexual · May vary"
        }
      },
      {
        "lesson": "b7-reproduction",
        "tone": "mint",
        "label": {
          "vi": "Từ đoạn thân khoai lang qua sinh sản sinh dưỡng",
          "en": "Sweet potato stem via vegetative propagation"
        },
        "badge": {
          "vi": "Sinh dưỡng · Giữ đặc điểm mẹ",
          "en": "Vegetative · Keeps traits"
        }
      }
    ],
    [
      {
        "lesson": "b7-growth",
        "tone": "peach",
        "label": {
          "vi": "Cùng hội tụ thành cây non có rễ, thân, lá thật",
          "en": "Both converge into a young plant with roots, stem, leaves"
        },
        "badge": {
          "vi": "Cây non độc lập",
          "en": "Independent seedling"
        }
      }
    ],
    [
      {
        "lesson": "b7-growth",
        "tone": "violet",
        "label": {
          "vi": "Cùng tiếp tục sinh trưởng tăng kích thước và phát triển",
          "en": "Both continue growing in size and developing organs"
        },
        "badge": {
          "vi": "Sinh trưởng → Phát triển",
          "en": "Growth → Development"
        }
      }
    ]
  ],
  "captions": [
    [
      {
        "vi": "Hạt nảy mầm đâm rễ mầm xuống đất, đẩy chồi lên",
        "en": "Seed germinates with a root downward and shoot upward"
      },
      {
        "vi": "Mắt trên đoạn thân mọc rễ phụ và bật chồi non",
        "en": "Stem node grows adventitious roots and a new shoot"
      }
    ],
    [
      {
        "vi": "Cây con từ hạt vươn lá xanh tự quang hợp",
        "en": "Seedling opens green leaves for photosynthesis"
      },
      {
        "vi": "Đoạn thân đã ra rễ lá thành cây non độc lập",
        "en": "Rooted stem cutting becomes an independent young plant"
      }
    ],
    [
      {
        "vi": "Tế bào phân chia, lớn lên rồi phân hoá ra hoa quả",
        "en": "Cells divide, enlarge, and differentiate to bloom and fruit"
      }
    ]
  ],
  "note": {
    "vi": "Sinh sản hữu tính (từ hạt) và sinh sản sinh dưỡng (từ một đoạn thân, củ hay lá) khác nhau ở bước khởi tạo. Cây từ hạt có thể mang đặc điểm khác cây mẹ, còn cây từ đoạn thân thường giữ đặc điểm cây mẹ; nhưng từ giai đoạn cây non trở đi, cả hai đều sinh trưởng (tăng kích thước) và phát triển (tạo hoa, quả).",
    "en": "Sexual reproduction (from seeds) and vegetative propagation (from stem cuttings, tubers, or leaves) differ at the start. Seed-grown plants may vary from the parent while stem cuttings usually keep parent traits, yet from the young-plant stage onward both grow in size and develop flowers and fruits."
  },
  "check": {
    "question": {
      "vi": "Một cây bưởi trồng từ cành chiết và một cây bưởi gieo từ hạt đều đã mọc rễ và xanh lá. Nhận xét nào đúng về hai cây này?",
      "en": "A pomelo tree from an air-layered branch and one from a seed have both rooted with green leaves. Which statement is right?"
    },
    "choices": [
      {
        "vi": "Cả hai đều tiếp tục sinh trưởng, nhưng cây từ hạt chưa chắc giống hệt mẹ",
        "en": "Both keep growing, though the seed-grown tree may not match the parent"
      },
      {
        "vi": "Cây từ cành chiết sẽ ngừng lớn vì đã tách ra từ thân cây trưởng thành",
        "en": "The layered branch stops growing because it came from a mature stem"
      }
    ],
    "correct": 0,
    "why": {
      "vi": "Dù bắt đầu từ cành chiết (sinh dưỡng) hay từ hạt (hữu tính), cả hai cây non đều tiếp tục sinh trưởng và phát triển. Khác biệt là cây từ hạt không nhất thiết giữ nguyên toàn bộ đặc điểm của cây mẹ.",
      "en": "Whether started by layering (vegetative) or seed (sexual), both young trees continue growing and developing; only the seed-grown tree is not guaranteed to match all parent traits."
    }
  },
  "art": {
    "1-0": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  <rect x=\"4\" y=\"38\" width=\"92\" height=\"18\" rx=\"3\" fill=\"#e6ccb2\"/>\n  <line x1=\"4\" y1=\"38\" x2=\"96\" y2=\"38\" stroke=\"#8c6239\" stroke-width=\"1.5\"/>\n  \n  <path d=\"M50 41 C50 47 50 51 50 55\" fill=\"none\" stroke=\"#8c6239\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n  <path d=\"M50 45 C45 48 41 50 38 53\" fill=\"none\" stroke=\"#8c6239\" stroke-width=\"1.3\" stroke-linecap=\"round\"/>\n  <path d=\"M50 47 C55 49 59 51 62 54\" fill=\"none\" stroke=\"#8c6239\" stroke-width=\"1.3\" stroke-linecap=\"round\"/>\n  <path d=\"M50 51 C47 53 45 54 43 55\" fill=\"none\" stroke=\"#8c6239\" stroke-width=\"1.1\" stroke-linecap=\"round\"/>\n  \n  <ellipse cx=\"50\" cy=\"39\" rx=\"7\" ry=\"4.5\" fill=\"#c27d38\" stroke=\"#7f4f24\" stroke-width=\"1.2\"/>\n  <path d=\"M46 39 C48 37.5 52 37.5 54 39\" fill=\"none\" stroke=\"#7f4f24\" stroke-width=\"1\"/>\n  \n  <path d=\"M50 35 C50 28 50 22 50 14\" fill=\"none\" stroke=\"#2e8b57\" stroke-width=\"2.2\" stroke-linecap=\"round\"/>\n  <path d=\"M50 21 C43 19 37 15 35 11 C41 11 47 14 50 21 Z\" fill=\"#52b788\" stroke=\"#2e8b57\" stroke-width=\"1.1\"/>\n  <path d=\"M50 21 C57 19 63 15 65 11 C59 11 53 14 50 21 Z\" fill=\"#52b788\" stroke=\"#2e8b57\" stroke-width=\"1.1\"/>\n  <circle cx=\"50\" cy=\"13\" r=\"1.8\" fill=\"#2e8b57\"/>\n</svg>",
    "1-1": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  <rect x=\"4\" y=\"38\" width=\"92\" height=\"18\" rx=\"3\" fill=\"#e6ccb2\"/>\n  <line x1=\"4\" y1=\"38\" x2=\"96\" y2=\"38\" stroke=\"#8c6239\" stroke-width=\"1.5\"/>\n  \n  <path d=\"M36 44 C33 48 30 51 27 54\" fill=\"none\" stroke=\"#8c6239\" stroke-width=\"1.5\" stroke-linecap=\"round\"/>\n  <path d=\"M36 44 C36 49 36 52 36 55\" fill=\"none\" stroke=\"#8c6239\" stroke-width=\"1.6\" stroke-linecap=\"round\"/>\n  <path d=\"M36 44 C40 48 44 51 47 54\" fill=\"none\" stroke=\"#8c6239\" stroke-width=\"1.4\" stroke-linecap=\"round\"/>\n  <path d=\"M43 41 C45 45 48 49 52 52\" fill=\"none\" stroke=\"#8c6239\" stroke-width=\"1.2\" stroke-linecap=\"round\"/>\n  \n  <line x1=\"27\" y1=\"48\" x2=\"68\" y2=\"27\" stroke=\"#7f4f24\" stroke-width=\"4.4\" stroke-linecap=\"round\"/>\n  <line x1=\"35\" y1=\"42\" x2=\"37\" y2=\"46\" stroke=\"#e6ccb2\" stroke-width=\"1.2\"/>\n  <line x1=\"48\" y1=\"35\" x2=\"50\" y2=\"39\" stroke=\"#e6ccb2\" stroke-width=\"1.2\"/>\n  <line x1=\"59\" y1=\"29\" x2=\"61\" y2=\"33\" stroke=\"#e6ccb2\" stroke-width=\"1.2\"/>\n  \n  <path d=\"M56 32 C56 26 56 20 56 13\" fill=\"none\" stroke=\"#2e8b57\" stroke-width=\"2.2\" stroke-linecap=\"round\"/>\n  <path d=\"M56 20 C49 18 43 14 41 10 C47 10 53 13 56 20 Z\" fill=\"#52b788\" stroke=\"#2e8b57\" stroke-width=\"1.1\"/>\n  <path d=\"M56 20 C63 18 69 14 71 10 C65 10 59 13 56 20 Z\" fill=\"#52b788\" stroke=\"#2e8b57\" stroke-width=\"1.1\"/>\n  <circle cx=\"56\" cy=\"12\" r=\"1.8\" fill=\"#2e8b57\"/>\n</svg>"
  }
},
{
  "id": "s44",
  "grade": 7,
  "course": "cross",
  "title": {
    "vi": "Hai gương phẳng song song làm tia sáng đi theo hướng nào sau hai lần phản xạ?",
    "en": "Which direction does a light ray travel after reflecting off two parallel mirrors?"
  },
  "rows": [
    [
      {
        "lesson": "p7-reflection",
        "tone": "gold",
        "label": {
          "vi": "Góc tới ở gương thứ nhất là 30°",
          "en": "The angle of incidence at the first mirror is 30°"
        },
        "badge": "i₁ = 30°"
      }
    ],
    [
      {
        "lesson": "p7-reflection",
        "tone": "blue",
        "label": {
          "vi": "Định luật phản xạ cho góc phản xạ bằng góc tới",
          "en": "Law of reflection gives equal reflection and incidence angles"
        },
        "badge": "i₁' = 30° · i₂' = i₂"
      },
      {
        "lesson": "m7-parallel",
        "tone": "mint",
        "label": {
          "vi": "Hai gương song song nên hai pháp tuyến song song",
          "en": "Parallel mirrors make both normals parallel lines"
        },
        "badge": "n₁ ∥ n₂ → i₂ = i₁'"
      }
    ],
    [
      {
        "lesson": "m7-angles",
        "tone": "violet",
        "label": {
          "vi": "Tia ló song song và cùng chiều tia tới ban đầu",
          "en": "Outgoing ray is parallel and same direction as incoming"
        },
        "badge": "2i₁ = 2i₂ = 60°"
      }
    ]
  ],
  "captions": [
    [
      {
        "vi": "Góc tới và góc phản xạ đều đo từ pháp tuyến",
        "en": "Measure both incidence and reflection angles from the normal"
      },
      {
        "vi": "Cả hai pháp tuyến cùng vuông góc với hai gương",
        "en": "Both normals are perpendicular to the parallel mirrors"
      }
    ],
    [
      {
        "vi": "Hai lần phản xạ tạo cặp góc 60° bằng nhau",
        "en": "Two reflections create two equal 60° turn angles"
      },
      {
        "vi": "Hai góc 60° so le trong suy ra tia song song",
        "en": "Equal 60° alternate interior angles prove parallel rays"
      }
    ]
  ],
  "note": {
    "vi": "Vì hai gương phẳng đặt song song đối diện nhau nên hai pháp tuyến tại hai điểm phản xạ cũng song song. Khi tia sáng truyền từ gương một sang gương hai, góc so le trong cho i₂ = i₁' = i₁, nên tổng góc kẹp giữa hai đoạn tia ở mỗi gương đều là 2i₁. Nhờ đó tia ló luôn song song và cùng chiều tia tới, chỉ dịch sang một bên.",
    "en": "Because the two plane mirrors face each other in parallel, their normals at both reflection points are parallel. Alternate interior angles give i₂ = i₁' = i₁, so the ray makes equal 2i₁ alternate interior angles at both mirrors. Thus the outgoing ray is always parallel and in the same direction as the incoming ray, just shifted sideways."
  },
  "check": {
    "question": {
      "vi": "Chiếu một tia sáng tới gương thứ nhất với góc tới 40° (so với pháp tuyến), rồi tia phản xạ đập vào gương thứ hai đặt song song đối diện. Tia ló ra sau lần phản xạ thứ hai đi theo hướng nào?",
      "en": "A light ray hits the first of two facing parallel mirrors at a 40° angle of incidence, then reflects off the second mirror. Which way does the outgoing ray travel?"
    },
    "choices": [
      {
        "vi": "Quay ngược chiều lại đối diện với tia tới ban đầu",
        "en": "Reverses opposite to the incoming ray's direction"
      },
      {
        "vi": "Song song và cùng chiều với tia tới ban đầu",
        "en": "Parallel and in the same direction as the incoming ray"
      }
    ],
    "correct": 1,
    "why": {
      "vi": "Hai pháp tuyến song song nên góc tới ở gương hai cũng bằng 40° (so le trong) và góc phản xạ bằng 40°. Hai góc 80° ở hai điểm phản xạ bằng nhau ở vị trí so le trong nên tia ló song song và cùng chiều với tia tới, chỉ lệch vị trí sang bên.",
      "en": "Parallel normals make the second incidence angle 40° (alternate interior) and its reflection angle 40°. The equal 80° alternate interior angles make the outgoing ray parallel and in the same direction as the incoming ray, shifted sideways."
    }
  },
  "art": {
    "1-0": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  \n  <line x1=\"12\" y1=\"12\" x2=\"88\" y2=\"12\" stroke=\"#334155\" stroke-width=\"2.2\"/>\n  <path d=\"M16 12 L20 8 M24 12 L28 8 M32 12 L36 8 M40 12 L44 8 M48 12 L52 8 M56 12 L60 8 M64 12 L68 8 M72 12 L76 8 M80 12 L84 8\" stroke=\"#94a3b8\" stroke-width=\"1.1\"/>\n  \n  <line x1=\"12\" y1=\"48\" x2=\"88\" y2=\"48\" stroke=\"#334155\" stroke-width=\"2.2\"/>\n  <path d=\"M16 52 L20 48 M24 52 L28 48 M32 52 L36 48 M40 52 L44 48 M48 52 L52 48 M56 52 L60 48 M64 52 L68 48 M72 52 L76 48 M80 52 L84 48\" stroke=\"#94a3b8\" stroke-width=\"1.1\"/>\n  \n  <line x1=\"32\" y1=\"18\" x2=\"32\" y2=\"48\" stroke=\"#64748b\" stroke-width=\"1.1\" stroke-dasharray=\"2.5 2\"/>\n  <line x1=\"52.8\" y1=\"12\" x2=\"52.8\" y2=\"42\" stroke=\"#64748b\" stroke-width=\"1.1\" stroke-dasharray=\"2.5 2\"/>\n  \n  <path d=\"M32 44 L36 44 L36 48\" fill=\"none\" stroke=\"#64748b\" stroke-width=\"1\"/>\n  <path d=\"M52.8 16 L56.8 16 L56.8 12\" fill=\"none\" stroke=\"#64748b\" stroke-width=\"1\"/>\n  \n  <line x1=\"16\" y1=\"20.3\" x2=\"32\" y2=\"48\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\"/>\n  <polygon points=\"24,34.1 20.3,31.3 23.6,29.4\" fill=\"#d97706\"/>\n  \n  <line x1=\"32\" y1=\"48\" x2=\"52.8\" y2=\"12\" stroke=\"#2563eb\" stroke-width=\"2\" stroke-linecap=\"round\"/>\n  <polygon points=\"42.4,30 39.1,32.1 42.4,34\" fill=\"#2563eb\"/>\n  \n  <line x1=\"52.8\" y1=\"12\" x2=\"68.8\" y2=\"39.7\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\"/>\n  <polygon points=\"60.8,25.8 57.1,23 60.4,21.1\" fill=\"#d97706\"/>\n  \n  <path d=\"M27 39.3 A10 10 0 0 1 32 38\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"1.3\"/>\n  <path d=\"M32 38 A10 10 0 0 1 37 39.3\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.3\"/>\n  <path d=\"M47.8 20.7 A10 10 0 0 0 52.8 22\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.3\"/>\n  <path d=\"M52.8 22 A10 10 0 0 0 57.8 20.7\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"1.3\"/>\n  <circle cx=\"32\" cy=\"48\" r=\"2\" fill=\"#0f172a\"/>\n  <circle cx=\"52.8\" cy=\"12\" r=\"2\" fill=\"#0f172a\"/>\n</svg>",
    "1-1": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  \n  <line x1=\"12\" y1=\"12\" x2=\"88\" y2=\"12\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/>\n  <line x1=\"12\" y1=\"48\" x2=\"88\" y2=\"48\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/>\n  \n  <polyline points=\"32,20 32,48 52.8,12 52.8,40\" fill=\"none\" stroke=\"#0d9488\" stroke-width=\"1.8\" stroke-dasharray=\"3 2\"/>\n  \n  <line x1=\"16\" y1=\"20.3\" x2=\"32\" y2=\"48\" stroke=\"#d97706\" stroke-width=\"2.2\" stroke-linecap=\"round\"/>\n  <line x1=\"32\" y1=\"48\" x2=\"52.8\" y2=\"12\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n  <line x1=\"52.8\" y1=\"12\" x2=\"68.8\" y2=\"39.7\" stroke=\"#d97706\" stroke-width=\"2.2\" stroke-linecap=\"round\"/>\n  \n  <polyline points=\"20.2,30.2 23.6,33.4 23.8,28.2\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n  <polyline points=\"22.8,34.7 26.2,37.9 26.4,32.7\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n  <polyline points=\"57,21.9 60.4,25.1 60.6,19.9\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n  <polyline points=\"59.6,26.4 63,29.6 63.2,24.4\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n  \n  <path d=\"M26 37.6 A12 12 0 0 1 38 37.6\" fill=\"none\" stroke=\"#7c3aed\" stroke-width=\"1.6\"/>\n  <path d=\"M46.8 22.4 A12 12 0 0 0 58.8 22.4\" fill=\"none\" stroke=\"#7c3aed\" stroke-width=\"1.6\"/>\n  <circle cx=\"32\" cy=\"48\" r=\"2\" fill=\"#0f172a\"/>\n  <circle cx=\"52.8\" cy=\"12\" r=\"2\" fill=\"#0f172a\"/>\n</svg>"
  }
},
{
  "id": "s45",
  "grade": 4,
  "course": "toan4",
  "title": {
    "vi": "Hai nơi có số dân làm tròn bằng nhau có nhất thiết đông bằng nhau?",
    "en": "Do two places with the same rounded population necessarily have the same population?"
  },
  "rows": [
    [
      {
        "lesson": "m4-big-numbers",
        "tone": "gold",
        "label": {
          "vi": "Hai thị trấn có số dân gốc khác nhau",
          "en": "Two towns have different exact population counts"
        },
        "badge": "182 000 · 235 000"
      }
    ],
    [
      {
        "lesson": "m4-compare-round",
        "tone": "blue",
        "label": {
          "vi": "182 000 làm tròn lên mốc 200 000",
          "en": "182,000 rounds up to the 200,000 mark"
        },
        "badge": "182 000 → 200 000"
      },
      {
        "lesson": "m4-compare-round",
        "tone": "mint",
        "label": {
          "vi": "235 000 làm tròn xuống mốc 200 000",
          "en": "235,000 rounds down to the 200,000 mark"
        },
        "badge": "235 000 → 200 000"
      }
    ],
    [
      {
        "lesson": "m4-big-numbers",
        "tone": "violet",
        "label": {
          "vi": "Cùng mốc làm tròn nhưng vẫn lệch 53 000",
          "en": "Same rounded mark yet 53,000 people apart"
        },
        "badge": "235 000 − 182 000 = 53 000"
      }
    ]
  ],
  "captions": [
    [
      {
        "vi": "Hàng chục nghìn là 8 nên làm tròn lên",
        "en": "Ten-thousands digit is 8, so round up"
      },
      {
        "vi": "Hàng chục nghìn là 3 nên làm tròn xuống",
        "en": "Ten-thousands digit is 3, so round down"
      }
    ],
    [
      {
        "vi": "Mọi số trong khoảng làm tròn đều về mốc chung",
        "en": "Every number from 150,000 to 249,999 rounds to 200,000"
      },
      {
        "vi": "Làm tròn giúp ước lượng, ẩn đi phần chênh",
        "en": "Rounding helps estimate but hides exact differences"
      }
    ]
  ],
  "note": {
    "vi": "Khi làm tròn đến hàng trăm nghìn, mọi số tự nhiên từ 150 000 đến 249 999 đều cho cùng kết quả 200 000. Số làm tròn giúp hình dung nhanh độ lớn, nhưng khi cần so sánh chính xác hoặc xét mốc điều kiện, luôn phải dùng số liệu gốc.",
    "en": "When rounding to the nearest hundred thousand, every whole number from 150,000 to 249,999 becomes 200,000. Rounded numbers are handy for quick estimates, but exact figures are needed for fair comparisons or strict thresholds."
  },
  "check": {
    "question": {
      "vi": "Một chương trình cấp sách cần nơi có ít nhất 200 000 dân. Cả hai thị trấn A và B đều có số dân làm tròn đến hàng trăm nghìn là 200 000. Đã đủ thông tin để cấp sách cho cả hai chưa?",
      "en": "A book grant requires at least 200,000 residents. Towns A and B both round to 200,000 at the hundred-thousands place. Is this enough to approve both?"
    },
    "choices": [
      {
        "vi": "Đã đủ, vì số làm tròn của hai nơi đều đạt 200 000",
        "en": "Yes, because both rounded figures reach 200,000"
      },
      {
        "vi": "Chưa đủ, vì số dân gốc có thể nhỏ hơn 200 000",
        "en": "No, because an exact population could be under 200,000"
      }
    ],
    "correct": 1,
    "why": {
      "vi": "Một thị trấn có số dân gốc từ 150 000 đến 199 999 vẫn làm tròn lên thành 200 000 nhưng thực tế chưa đủ 200 000 dân, nên cần kiểm tra số liệu gốc.",
      "en": "A town with 150,000 to 199,999 residents still rounds up to 200,000 while falling below the 200,000 requirement, so the exact counts must be checked."
    }
  },
  "art": {
    "1-0": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  \n  <rect x=\"30\" y=\"24\" width=\"40\" height=\"18\" rx=\"3\" fill=\"#fef3c7\"/>\n  \n  <line x1=\"8\" y1=\"36\" x2=\"92\" y2=\"36\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n  \n  <line x1=\"10\" y1=\"30\" x2=\"10\" y2=\"42\" stroke=\"#475569\" stroke-width=\"1.5\"/>\n  <line x1=\"30\" y1=\"31\" x2=\"30\" y2=\"41\" stroke=\"#d97706\" stroke-width=\"1.4\" stroke-dasharray=\"2 1.5\"/>\n  <line x1=\"50\" y1=\"27\" x2=\"50\" y2=\"45\" stroke=\"#d97706\" stroke-width=\"2.2\"/>\n  <line x1=\"70\" y1=\"31\" x2=\"70\" y2=\"41\" stroke=\"#d97706\" stroke-width=\"1.4\" stroke-dasharray=\"2 1.5\"/>\n  <line x1=\"90\" y1=\"30\" x2=\"90\" y2=\"42\" stroke=\"#475569\" stroke-width=\"1.5\"/>\n  \n  <path d=\"M14 34 V38 M18 34 V38 M22 34 V38 M26 34 V38 M34 34 V38 M38 34 V38 M42 34 V38 M46 34 V38 M54 34 V38 M58 34 V38 M62 34 V38 M66 34 V38 M74 34 V38 M78 34 V38 M82 34 V38 M86 34 V38\" stroke=\"#94a3b8\" stroke-width=\"0.9\"/>\n  \n  <circle cx=\"42.8\" cy=\"36\" r=\"3\" fill=\"#2563eb\"/>\n  <path d=\"M42.8 31 Q46.4 18 49.5 25\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n  <polygon points=\"50,27 46.5,24 50.5,23\" fill=\"#2563eb\"/>\n  <circle cx=\"50\" cy=\"36\" r=\"2.2\" fill=\"#d97706\"/>\n</svg>",
    "1-1": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  \n  <rect x=\"30\" y=\"24\" width=\"40\" height=\"18\" rx=\"3\" fill=\"#fef3c7\"/>\n  \n  <line x1=\"8\" y1=\"36\" x2=\"92\" y2=\"36\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n  <line x1=\"10\" y1=\"30\" x2=\"10\" y2=\"42\" stroke=\"#475569\" stroke-width=\"1.5\"/>\n  <line x1=\"30\" y1=\"31\" x2=\"30\" y2=\"41\" stroke=\"#d97706\" stroke-width=\"1.4\" stroke-dasharray=\"2 1.5\"/>\n  <line x1=\"50\" y1=\"27\" x2=\"50\" y2=\"45\" stroke=\"#d97706\" stroke-width=\"2.2\"/>\n  <line x1=\"70\" y1=\"31\" x2=\"70\" y2=\"41\" stroke=\"#d97706\" stroke-width=\"1.4\" stroke-dasharray=\"2 1.5\"/>\n  <line x1=\"90\" y1=\"30\" x2=\"90\" y2=\"42\" stroke=\"#475569\" stroke-width=\"1.5\"/>\n  <path d=\"M14 34 V38 M18 34 V38 M22 34 V38 M26 34 V38 M34 34 V38 M38 34 V38 M42 34 V38 M46 34 V38 M54 34 V38 M58 34 V38 M62 34 V38 M66 34 V38 M74 34 V38 M78 34 V38 M82 34 V38 M86 34 V38\" stroke=\"#94a3b8\" stroke-width=\"0.9\"/>\n  \n  <circle cx=\"42.8\" cy=\"36\" r=\"2.2\" fill=\"#93c5fd\" stroke=\"#2563eb\" stroke-width=\"1\"/>\n  <path d=\"M42.8 46 V50 H64 V46\" fill=\"none\" stroke=\"#7c3aed\" stroke-width=\"1.4\"/>\n  \n  <circle cx=\"64\" cy=\"36\" r=\"3\" fill=\"#0d9488\"/>\n  <path d=\"M64 31 Q57 16 50.8 25\" fill=\"none\" stroke=\"#0d9488\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n  <polygon points=\"50,27 49.8,22.8 53.5,24.5\" fill=\"#0d9488\"/>\n  <circle cx=\"50\" cy=\"36\" r=\"2.2\" fill=\"#d97706\"/>\n</svg>"
  }
},
{
  "id": "s46",
  "grade": 4,
  "course": "khoahoc4",
  "title": {
    "vi": "Vì sao nước bay hơi ở một nơi lại có thể rơi xuống ở nơi khác?",
    "en": "Why can water that evaporates in one place fall as rain somewhere else?"
  },
  "rows": [
    [
      {
        "lesson": "s4-water",
        "tone": "gold",
        "label": {
          "vi": "Nước hồ bay hơi thành hơi nước vô hình",
          "en": "Lake water evaporates into invisible water vapor"
        },
        "badge": {
          "vi": "Lỏng → Khí (vô hình)",
          "en": "Liquid → Invisible gas"
        }
      }
    ],
    [
      {
        "lesson": "s4-water",
        "tone": "blue",
        "label": {
          "vi": "Hơi nước gặp lạnh, ngưng tụ thành giọt nhỏ",
          "en": "Cooling water vapour condenses into droplets"
        },
        "badge": {
          "vi": "Khí → Giọt nước nhỏ",
          "en": "Gas → Tiny droplets"
        }
      },
      {
        "lesson": "s4-wind",
        "tone": "mint",
        "label": {
          "vi": "Gió thổi đẩy mây và không khí ẩm đi",
          "en": "Wind carries clouds and moist air far away"
        },
        "badge": {
          "vi": "Gió vận chuyển",
          "en": "Wind transport"
        }
      }
    ],
    [
      {
        "lesson": "s4-water-cycle",
        "tone": "violet",
        "label": {
          "vi": "Giọt lớn dần, có thể rơi xuống thành mưa",
          "en": "Droplets grow and may fall as rain"
        },
        "badge": {
          "vi": "Vòng tuần hoàn nước",
          "en": "Water cycle"
        }
      }
    ]
  ],
  "captions": [
    [
      {
        "vi": "Đổi thể từ hơi sang giọt nước trong mây",
        "en": "State change from vapor to tiny cloud droplets"
      },
      {
        "vi": "Không khí chuyển động tạo gió đưa mây đi",
        "en": "Moving air creates wind that moves clouds"
      }
    ],
    [
      {
        "vi": "Không phải đám mây nào cũng rơi ngay mưa",
        "en": "Not every cloud immediately produces rainfall"
      },
      {
        "vi": "Gió đưa mây từ mặt nước vào đất liền",
        "en": "Wind pushes clouds from water bodies inland"
      }
    ]
  ],
  "note": {
    "vi": "Hơi nước ở thể khí không nhìn thấy bằng mắt thường, khác với những giọt nước nhỏ li ti tạo nên đám mây. Nhờ gió thổi, không khí ẩm và mây có thể đi rất xa trước khi giọt nước kết hợp đủ nặng để rơi thành mưa, nên nước bay hơi ở một nơi không nhất thiết rơi lại đúng chỗ cũ.",
    "en": "Water vapor is an invisible gas, distinct from the tiny liquid droplets that make up clouds. Wind carries moist air and clouds across long distances before droplets grow heavy enough to fall, so evaporated water does not necessarily rain back on the same spot."
  },
  "check": {
    "question": {
      "vi": "Buổi sáng trời nắng, nước biển bay hơi mạnh và gió thổi vào đất liền. Câu nào giải thích đúng vì sao buổi chiều có thể mưa trên đồi?",
      "en": "On a sunny morning, seawater evaporates while wind blows inland. Which statement explains why rain can fall on the hills later?"
    },
    "choices": [
      {
        "vi": "Gió đưa hơi ẩm và mây vào đồi, giọt đủ nặng mới rơi",
        "en": "Wind carries moisture and clouds inland until heavy droplets fall"
      },
      {
        "vi": "Nước bay hơi ở biển thì chắc chắn phải rơi mưa lại trên biển",
        "en": "Water that evaporates at sea must always fall back on the sea"
      }
    ],
    "correct": 0,
    "why": {
      "vi": "Bay hơi và ngưng tụ chỉ làm nước đổi thể, còn gió đưa không khí ẩm và mây di chuyển vào đất liền. Khi các giọt nước trong mây đủ nặng, chúng rơi xuống thành mưa trên đồi.",
      "en": "Evaporation and condensation change water's state, while wind moves moist air and clouds inland. Once cloud droplets become heavy enough, they fall as rain on the hills."
    }
  },
  "art": {
    "1-0": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  \n  <circle cx=\"16\" cy=\"14\" r=\"6\" fill=\"#f59e0b\"/>\n  <path d=\"M16 5 V7 M16 21 V23 M7 14 H9 M23 14 H25 M10 8 L11.5 9.5 M20.5 18.5 L22 20 M22 8 L20.5 9.5 M11.5 18.5 L10 20\" stroke=\"#f59e0b\" stroke-width=\"1.3\" stroke-linecap=\"round\"/>\n  \n  <rect x=\"6\" y=\"45\" width=\"88\" height=\"11\" rx=\"3\" fill=\"#0284c7\"/>\n  <path d=\"M12 49 Q22 47 32 49 T52 49 T72 49 T88 49\" fill=\"none\" stroke=\"#7dd3fc\" stroke-width=\"1.2\"/>\n  \n  <path d=\"M38 44 Q35 39 38 34 T38 26\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"1.4\" stroke-dasharray=\"2.5 2\"/>\n  <polygon points=\"38,24 35.8,27.5 40.2,27.5\" fill=\"#38bdf8\"/>\n  <path d=\"M52 44 Q49 39 52 34 T52 26\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"1.4\" stroke-dasharray=\"2.5 2\"/>\n  <polygon points=\"52,24 49.8,27.5 54.2,27.5\" fill=\"#38bdf8\"/>\n  <path d=\"M66 44 Q63 39 66 34 T66 26\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"1.4\" stroke-dasharray=\"2.5 2\"/>\n  <polygon points=\"66,24 63.8,27.5 68.2,27.5\" fill=\"#38bdf8\"/>\n  \n  <path d=\"M35 22 A7 7 0 0 1 44 13 A9 9 0 0 1 61 13 A7 7 0 0 1 70 22 Z\" fill=\"#e2e8f0\" stroke=\"#64748b\" stroke-width=\"1.3\"/>\n  <circle cx=\"43\" cy=\"17\" r=\"1.4\" fill=\"#2563eb\"/>\n  <circle cx=\"49\" cy=\"15\" r=\"1.4\" fill=\"#2563eb\"/>\n  <circle cx=\"55\" cy=\"18\" r=\"1.4\" fill=\"#2563eb\"/>\n  <circle cx=\"61\" cy=\"16\" r=\"1.4\" fill=\"#2563eb\"/>\n  <circle cx=\"47\" cy=\"20\" r=\"1.2\" fill=\"#2563eb\"/>\n  <circle cx=\"58\" cy=\"20\" r=\"1.2\" fill=\"#2563eb\"/>\n</svg>",
    "1-1": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  \n  <rect x=\"4\" y=\"46\" width=\"44\" height=\"10\" rx=\"2\" fill=\"#0284c7\"/>\n  <path d=\"M44 56 L44 46 Q56 38 72 41 Q84 36 96 44 L96 56 Z\" fill=\"#65a30d\"/>\n  \n  <path d=\"M12 22 A5.5 5.5 0 0 1 20 15 A7 7 0 0 1 32 15 A5.5 5.5 0 0 1 39 22 Z\" fill=\"#e2e8f0\" stroke=\"#94a3b8\" stroke-width=\"1.2\" stroke-dasharray=\"2.5 1.5\"/>\n  \n  <line x1=\"41\" y1=\"15\" x2=\"55\" y2=\"15\" stroke=\"#0d9488\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n  <polygon points=\"58,15 53.5,12.5 53.5,17.5\" fill=\"#0d9488\"/>\n  <line x1=\"39\" y1=\"21\" x2=\"53\" y2=\"21\" stroke=\"#0d9488\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n  <polygon points=\"56,21 51.5,18.5 51.5,23.5\" fill=\"#0d9488\"/>\n  \n  <path d=\"M60 23 A6.5 6.5 0 0 1 69 14 A8.5 8.5 0 0 1 84 14 A6.5 6.5 0 0 1 92 23 Z\" fill=\"#cbd5e1\" stroke=\"#475569\" stroke-width=\"1.3\"/>\n  <circle cx=\"69\" cy=\"18\" r=\"1.4\" fill=\"#2563eb\"/>\n  <circle cx=\"76\" cy=\"17\" r=\"1.4\" fill=\"#2563eb\"/>\n  <circle cx=\"83\" cy=\"19\" r=\"1.4\" fill=\"#2563eb\"/>\n  \n  <line x1=\"68\" y1=\"26\" x2=\"66\" y2=\"33\" stroke=\"#2563eb\" stroke-width=\"1.5\" stroke-linecap=\"round\"/>\n  <line x1=\"75\" y1=\"26\" x2=\"73\" y2=\"35\" stroke=\"#2563eb\" stroke-width=\"1.5\" stroke-linecap=\"round\"/>\n  <line x1=\"82\" y1=\"26\" x2=\"80\" y2=\"34\" stroke=\"#2563eb\" stroke-width=\"1.5\" stroke-linecap=\"round\"/>\n  <line x1=\"71\" y1=\"32\" x2=\"69\" y2=\"38\" stroke=\"#2563eb\" stroke-width=\"1.4\" stroke-linecap=\"round\"/>\n  <line x1=\"79\" y1=\"31\" x2=\"77\" y2=\"38\" stroke=\"#2563eb\" stroke-width=\"1.4\" stroke-linecap=\"round\"/>\n</svg>"
  }
},
{
  "id": "s47",
  "grade": 5,
  "course": "toan5",
  "title": {
    "vi": "Hai bạn đi cùng một quãng đường, dừng nghỉ ảnh hưởng thời gian thế nào?",
    "en": "When two friends travel the same distance, how does a rest stop affect total time?"
  },
  "rows": [
    [
      {
        "lesson": "m5-speed",
        "tone": "gold",
        "label": {
          "vi": "Cùng đi 18 km lúc 7:00 với 12 km/giờ",
          "en": "Both travel 18 km from 7:00 at 12 km/h"
        },
        "badge": {
          "vi": "18 : 12 = 1,5 giờ đi",
          "en": "18 / 12 = 1.5 h moving"
        }
      }
    ],
    [
      {
        "lesson": "m5-decimals",
        "tone": "blue",
        "label": {
          "vi": "An đi thẳng 1,5 giờ không dừng nghỉ",
          "en": "An rides straight for 1.5 h without stopping"
        },
        "badge": {
          "vi": "1,5 + 0 = 1,5 giờ",
          "en": "1.5 + 0 = 1.5 h"
        }
      },
      {
        "lesson": "m5-decimals",
        "tone": "mint",
        "label": {
          "vi": "Bình đi 1,5 giờ, nghỉ giữa đường 0,5 giờ",
          "en": "Bình rides for 1.5 h and takes a 0.5 h break along the way"
        },
        "badge": {
          "vi": "1,5 + 0,5 = 2 giờ",
          "en": "1.5 + 0.5 = 2 h"
        }
      }
    ],
    [
      {
        "lesson": "m5-speed",
        "tone": "peach",
        "label": {
          "vi": "Tổng thời gian là 1,5 giờ, đến lúc 8:30",
          "en": "Total trip is 1.5 h, arriving at 8:30"
        },
        "badge": "7:00 → 8:30"
      },
      {
        "lesson": "m5-speed",
        "tone": "violet",
        "label": {
          "vi": "Tổng thời gian thành 2 giờ, đến lúc 9:00",
          "en": "Total trip becomes 2 h, arriving at 9:00"
        },
        "badge": "7:00 → 9:00"
      }
    ]
  ],
  "captions": [
    [
      {
        "vi": "Chỉ có thời gian di chuyển liên tục",
        "en": "Only continuous moving time counts"
      },
      {
        "vi": "Cộng thêm thời gian nghỉ vào cả chuyến",
        "en": "Add the rest stop to total trip time"
      }
    ],
    [
      {
        "vi": "Thời gian cả chuyến bằng đúng giờ chạy",
        "en": "Total trip time equals moving time"
      },
      {
        "vi": "Nghỉ thêm 0,5 giờ làm đến muộn 30 phút",
        "en": "A 0.5 h rest delays arrival by 30 minutes"
      }
    ]
  ],
  "note": {
    "vi": "Khi tính giờ đến nơi, cần phân biệt thời gian di chuyển thực tế (tính từ quãng đường chia vận tốc khi đang chạy) với tổng thời gian cả chuyến (bằng thời gian di chuyển cộng thời gian dừng nghỉ). Thời gian nghỉ không làm tăng quãng đường nhưng làm lùi giờ đến đúng bằng khoảng nghỉ.",
    "en": "To find arrival time, separate actual moving time (distance divided by moving speed) from total trip time (moving time plus rest time). Resting adds no distance, yet pushes the arrival time later by the exact rest duration."
  },
  "check": {
    "question": {
      "vi": "Minh đi quãng đường 24 km với vận tốc 16 km/giờ lúc đang chạy, xuất phát lúc 8:00 và dừng nghỉ 0,25 giờ (15 phút) giữa đường. Minh đến nơi lúc mấy giờ?",
      "en": "Minh travels 24 km at 16 km/h while moving, starting at 8:00 and resting 0.25 h (15 minutes) along the way. What time does Minh arrive?"
    },
    "choices": [
      {
        "vi": "9:45, gồm 1,5 giờ di chuyển cộng 0,25 giờ nghỉ",
        "en": "9:45, from 1.5 h moving plus 0.25 h resting"
      },
      {
        "vi": "9:30, vì thời gian đi chỉ tính 24 chia 16",
        "en": "9:30, because travel time is only 24 divided by 16"
      }
    ],
    "correct": 0,
    "why": {
      "vi": "Thời gian di chuyển là 24 : 16 = 1,5 giờ (1 giờ 30 phút). Cộng thêm 0,25 giờ (15 phút) dừng nghỉ, tổng thời gian cả chuyến là 1,75 giờ (1 giờ 45 phút), nên Minh đến lúc 9:45.",
      "en": "Moving time is 24 / 16 = 1.5 h (1 h 30 min). Adding the 0.25 h (15 min) rest gives 1.75 h (1 h 45 min) total, so Minh arrives at 9:45."
    }
  },
  "art": {
    "1-0": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  \n  <line x1=\"10\" y1=\"42\" x2=\"92\" y2=\"42\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  <path d=\"M10 38 V46 M30 39 V45 M50 38 V46 M70 39 V45 M90 38 V46\" stroke=\"#475569\" stroke-width=\"1.3\"/>\n  \n  <rect x=\"10\" y=\"21\" width=\"60\" height=\"14\" rx=\"2\" fill=\"#2563eb\"/>\n  \n  <line x1=\"30\" y1=\"21\" x2=\"30\" y2=\"35\" stroke=\"#93c5fd\" stroke-width=\"1\" stroke-dasharray=\"2 1.5\"/>\n  <line x1=\"50\" y1=\"21\" x2=\"50\" y2=\"35\" stroke=\"#93c5fd\" stroke-width=\"1\" stroke-dasharray=\"2 1.5\"/>\n  \n  <line x1=\"70\" y1=\"10\" x2=\"70\" y2=\"42\" stroke=\"#dc2626\" stroke-width=\"1.5\"/>\n  <polygon points=\"70,10 80,14 70,18\" fill=\"#dc2626\"/>\n</svg>",
    "1-1": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  \n  <line x1=\"10\" y1=\"42\" x2=\"92\" y2=\"42\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  <path d=\"M10 38 V46 M30 39 V45 M50 38 V46 M70 39 V45 M90 38 V46\" stroke=\"#475569\" stroke-width=\"1.3\"/>\n  \n  <rect x=\"10\" y=\"21\" width=\"30\" height=\"14\" rx=\"2\" fill=\"#2563eb\"/>\n  \n  <rect x=\"40\" y=\"21\" width=\"20\" height=\"14\" rx=\"1.5\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"1.5\" stroke-dasharray=\"2.5 1.5\"/>\n  <line x1=\"47\" y1=\"25\" x2=\"47\" y2=\"31\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\"/>\n  <line x1=\"53\" y1=\"25\" x2=\"53\" y2=\"31\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\"/>\n  \n  <rect x=\"60\" y=\"21\" width=\"30\" height=\"14\" rx=\"2\" fill=\"#2563eb\"/>\n  \n  <line x1=\"90\" y1=\"10\" x2=\"90\" y2=\"42\" stroke=\"#dc2626\" stroke-width=\"1.5\"/>\n  <polygon points=\"90,10 80,14 90,18\" fill=\"#dc2626\"/>\n  \n  <line x1=\"70\" y1=\"49\" x2=\"88\" y2=\"49\" stroke=\"#d97706\" stroke-width=\"1.5\"/>\n  <polygon points=\"90,49 86,46.8 86,51.2\" fill=\"#d97706\"/>\n</svg>"
  }
},
{
  "id": "s48",
  "grade": 5,
  "course": "cross",
  "title": {
    "vi": "Có thể nhìn thấy ít hạt hơn mà khối lượng cả cốc vẫn như cũ không?",
    "en": "Can fewer grains be visible while the whole cup weighs the exact same?"
  },
  "rows": [
    [
      {
        "lesson": "s5-mixtures",
        "tone": "gold",
        "label": {
          "vi": "Cùng cân cốc 120,5 g, nước và muối",
          "en": "Weigh the 120.5 g cup, water, and salt together"
        },
        "badge": "120,5 + 150,0 + 12,5 = 283,0 g"
      }
    ],
    [
      {
        "lesson": "s5-mixtures",
        "tone": "blue",
        "label": {
          "vi": "Trước khi tan, hạt muối rắn còn thấy rõ",
          "en": "Before dissolving, solid salt grains are clearly visible"
        },
        "badge": {
          "vi": "Hạt muối lắng · 283,0 g",
          "en": "Visible grains · 283.0 g"
        }
      },
      {
        "lesson": "s5-mixtures",
        "tone": "mint",
        "label": {
          "vi": "Sau khi tan hết, muối phân tán trong nước",
          "en": "After dissolving, salt spreads evenly through water"
        },
        "badge": {
          "vi": "Dung dịch trong · 283,0 g",
          "en": "Clear solution · 283.0 g"
        }
      }
    ],
    [
      {
        "lesson": "m5-decimals",
        "tone": "violet",
        "label": {
          "vi": "Cân vẫn 283,0 g vì muối không mất đi",
          "en": "Scale still reads 283.0 g since salt stays inside"
        },
        "badge": "120,5 + 162,5 = 283,0 g"
      }
    ]
  ],
  "captions": [
    [
      {
        "vi": "Cộng khối lượng cốc, nước và phần muối rắn",
        "en": "Add the masses of cup, water, and solid salt"
      },
      {
        "vi": "Không rơi vãi và bay hơi không đáng kể",
        "en": "No spilling and negligible evaporation occur"
      }
    ],
    [
      {
        "vi": "Hạt muối chưa tan vẫn nằm trọn trên cân",
        "en": "Undissolved salt grains stay inside the weighed cup"
      },
      {
        "vi": "Dung dịch 162,5 g cộng cốc vẫn bằng 283,0 g",
        "en": "162.5 g solution plus 120.5 g cup still equals 283.0 g"
      }
    ]
  ],
  "note": {
    "vi": "Khi muối tan hết trong nước mà không rơi vãi và bay hơi không đáng kể, muối không biến mất mà phân tán đều thành những phần rất nhỏ không thấy bằng mắt thường. Khối lượng dung dịch bằng khối lượng nước cộng khối lượng muối (150,0 + 12,5 = 162,5 g), còn khối lượng cả hệ trên cân có tính thêm cái cốc (120,5 g).",
    "en": "When salt dissolves completely with no spilling and negligible evaporation, it does not vanish; it spreads evenly into tiny invisible particles. The solution's mass equals water plus salt (150.0 + 12.5 = 162.5 g), while the scale reading also includes the 120.5 g cup."
  },
  "check": {
    "question": {
      "vi": "Một cốc nặng 95,5 g chứa 200,0 g nước và 8,5 g đường. Sau khi đường tan hết và không rơi vãi, khối lượng dung dịch nước đường (không tính cốc) là bao nhiêu?",
      "en": "A 95.5 g cup holds 200.0 g of water and 8.5 g of sugar. After the sugar dissolves completely with no spilling, what is the mass of the sugar solution alone (excluding the cup)?"
    },
    "choices": [
      {
        "vi": "200,0 g, vì đường tan hết không còn thấy hạt",
        "en": "200.0 g, because the dissolved sugar is no longer visible"
      },
      {
        "vi": "208,5 g, bằng khối lượng nước cộng khối lượng đường",
        "en": "208.5 g, equal to the water mass plus sugar mass"
      }
    ],
    "correct": 1,
    "why": {
      "vi": "Đường tan vào nước vẫn còn nguyên trong dung dịch nên khối lượng dung dịch là 200,0 + 8,5 = 208,5 g. Nếu tính cả cốc trên cân thì tổng là 95,5 + 208,5 = 304,0 g.",
      "en": "Dissolved sugar stays in the solution, so the solution weighs 200.0 + 8.5 = 208.5 g. Including the cup on the scale would give 95.5 + 208.5 = 304.0 g."
    }
  },
  "art": {
    "1-0": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  \n  <rect x=\"20\" y=\"42\" width=\"60\" height=\"14\" rx=\"3\" fill=\"#475569\"/>\n  <rect x=\"26\" y=\"39\" width=\"48\" height=\"3.5\" rx=\"1.5\" fill=\"#94a3b8\"/>\n  \n  <circle cx=\"50\" cy=\"49\" r=\"5.5\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.1\"/>\n  <line x1=\"50\" y1=\"49\" x2=\"50\" y2=\"44.5\" stroke=\"#dc2626\" stroke-width=\"1.5\" stroke-linecap=\"round\"/>\n  <circle cx=\"50\" cy=\"49\" r=\"1.2\" fill=\"#0f172a\"/>\n  \n  <path d=\"M34 10 V38 Q34 39 36 39 H64 Q66 39 66 38 V10\" fill=\"none\" stroke=\"#64748b\" stroke-width=\"2\" stroke-linecap=\"round\"/>\n  \n  <rect x=\"35.5\" y=\"19\" width=\"29\" height=\"19\" fill=\"#bae6fd\"/>\n  <line x1=\"35.5\" y1=\"19\" x2=\"64.5\" y2=\"19\" stroke=\"#0284c7\" stroke-width=\"1.2\"/>\n  \n  <rect x=\"39\" y=\"34.5\" width=\"3.5\" height=\"3.2\" rx=\"0.6\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"0.9\"/>\n  <rect x=\"44\" y=\"34\" width=\"3.5\" height=\"3.5\" rx=\"0.6\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"0.9\"/>\n  <rect x=\"49\" y=\"34.5\" width=\"3.5\" height=\"3.2\" rx=\"0.6\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"0.9\"/>\n  <rect x=\"54\" y=\"34\" width=\"3.5\" height=\"3.5\" rx=\"0.6\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"0.9\"/>\n  <rect x=\"58.5\" y=\"34.8\" width=\"3.2\" height=\"2.9\" rx=\"0.6\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"0.9\"/>\n  <rect x=\"42\" y=\"31.2\" width=\"3.2\" height=\"3\" rx=\"0.6\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"0.9\"/>\n  <rect x=\"47.5\" y=\"31\" width=\"3.2\" height=\"3\" rx=\"0.6\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"0.9\"/>\n  <rect x=\"53\" y=\"31.3\" width=\"3.2\" height=\"2.9\" rx=\"0.6\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"0.9\"/>\n</svg>",
    "1-1": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  \n  <rect x=\"20\" y=\"42\" width=\"60\" height=\"14\" rx=\"3\" fill=\"#475569\"/>\n  <rect x=\"26\" y=\"39\" width=\"48\" height=\"3.5\" rx=\"1.5\" fill=\"#94a3b8\"/>\n  \n  <circle cx=\"50\" cy=\"49\" r=\"5.5\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.1\"/>\n  <line x1=\"50\" y1=\"49\" x2=\"50\" y2=\"44.5\" stroke=\"#dc2626\" stroke-width=\"1.5\" stroke-linecap=\"round\"/>\n  <circle cx=\"50\" cy=\"49\" r=\"1.2\" fill=\"#0f172a\"/>\n  \n  <path d=\"M34 10 V38 Q34 39 36 39 H64 Q66 39 66 38 V10\" fill=\"none\" stroke=\"#64748b\" stroke-width=\"2\" stroke-linecap=\"round\"/>\n  \n  <rect x=\"35.5\" y=\"19\" width=\"29\" height=\"19\" fill=\"#a5f3fc\"/>\n  <line x1=\"35.5\" y1=\"19\" x2=\"64.5\" y2=\"19\" stroke=\"#0284c7\" stroke-width=\"1.2\"/>\n  <circle cx=\"41\" cy=\"23\" r=\"0.9\" fill=\"#d97706\" opacity=\"0.55\"/>\n  <circle cx=\"50\" cy=\"24\" r=\"0.9\" fill=\"#d97706\" opacity=\"0.55\"/>\n  <circle cx=\"59\" cy=\"23\" r=\"0.9\" fill=\"#d97706\" opacity=\"0.55\"/>\n  <circle cx=\"44\" cy=\"29\" r=\"0.9\" fill=\"#d97706\" opacity=\"0.55\"/>\n  <circle cx=\"55\" cy=\"29\" r=\"0.9\" fill=\"#d97706\" opacity=\"0.55\"/>\n  <circle cx=\"40\" cy=\"34\" r=\"0.9\" fill=\"#d97706\" opacity=\"0.55\"/>\n  <circle cx=\"50\" cy=\"34\" r=\"0.9\" fill=\"#d97706\" opacity=\"0.55\"/>\n  <circle cx=\"60\" cy=\"34\" r=\"0.9\" fill=\"#d97706\" opacity=\"0.55\"/>\n</svg>"
  }
},
{
  "id": "s49",
  "grade": 6,
  "course": "toan6",
  "title": {
    "vi": "Khi nào tìm nhóm lớn nhất, khi nào tìm lần trùng sớm nhất?",
    "en": "When do you find the largest equal grouping, and when the earliest overlap?"
  },
  "rows": [
    [
      {
        "lesson": "m6-divisibility",
        "tone": "gold",
        "label": {
          "vi": "Cùng cặp số 12 và 18 nhưng hai câu hỏi ngược chiều",
          "en": "Same pair 12 and 18, yet two opposite questions"
        },
        "badge": "12 · 18"
      }
    ],
    [
      {
        "lesson": "m6-divisibility",
        "tone": "blue",
        "label": {
          "vi": "Chia đều 12 bút xanh và 18 bút đỏ không thừa",
          "en": "Split 12 blue and 18 red pens evenly with none left"
        },
        "badge": {
          "vi": "Ước chung · ƯCLN",
          "en": "Common divisor · GCD"
        }
      },
      {
        "lesson": "m6-gcd-lcm",
        "tone": "mint",
        "label": {
          "vi": "Hai chuông lặp mỗi 12 phút và 18 phút từ mốc 0",
          "en": "Two bells repeat every 12 min and 18 min from 0"
        },
        "badge": {
          "vi": "Bội chung · BCNN",
          "en": "Common multiple · LCM"
        }
      }
    ],
    [
      {
        "lesson": "m6-gcd-lcm",
        "tone": "peach",
        "label": {
          "vi": "Nhiều nhất 6 túi, mỗi túi 2 xanh và 3 đỏ",
          "en": "At most 6 bags, each with 2 blue and 3 red"
        },
        "badge": "ƯCLN(12, 18) = 6"
      },
      {
        "lesson": "m6-gcd-lcm",
        "tone": "violet",
        "label": {
          "vi": "Lần trùng sớm nhất lớn hơn 0 là sau 36 phút",
          "en": "Earliest overlap after 0 is at 36 minutes"
        },
        "badge": "BCNN(12, 18) = 36"
      }
    ]
  ],
  "captions": [
    [
      {
        "vi": "Số túi phải là ước chung chia hết cả 12 và 18",
        "en": "Bag count must divide both 12 and 18 evenly"
      },
      {
        "vi": "Mốc trùng phải là bội chung chia hết cho 12 và 18",
        "en": "Overlap time must be a multiple of both 12 and 18"
      }
    ],
    [
      {
        "vi": "Cần số túi tối đa nên chọn ƯCLN = 6 ≤ 12",
        "en": "Maximum bag count uses GCD = 6 ≤ 12"
      },
      {
        "vi": "Cần mốc sớm nhất khác 0 nên chọn BCNN = 36 ≥ 18",
        "en": "Earliest nonzero overlap uses LCM = 36 ≥ 18"
      }
    ]
  ],
  "note": {
    "vi": "Khi cần chia đều hai lượng vật vào tối đa số nhóm (hoặc phần) không thừa, đáp số không vượt quá số nhỏ hơn và chính là ƯCLN. Khi cần tìm lần lặp lại trùng nhau đầu tiên lớn hơn 0, đáp số không nhỏ hơn số lớn hơn và chính là BCNN.",
    "en": "When splitting two quantities evenly into the maximum number of equal groups with no leftovers, the answer is at most the smaller number and equals the GCD. When finding the earliest positive repeat overlap, the answer is at least the larger number and equals the LCM."
  },
  "check": {
    "question": {
      "vi": "Xe buýt tuyến 1 rời bến mỗi 8 phút, tuyến 2 rời bến mỗi 12 phút. Hai xe vừa cùng rời bến lúc 6:00. Sau ít nhất bao nhiêu phút nữa hai xe lại cùng rời bến?",
      "en": "Bus route 1 departs every 8 minutes and route 2 departs every 12 minutes. Both just departed together at 6:00. After at least how many minutes will they depart together again?"
    },
    "choices": [
      {
        "vi": "4 phút, vì ước chung lớn nhất của 8 và 12 là 4",
        "en": "4 minutes, because the greatest common divisor of 8 and 12 is 4"
      },
      {
        "vi": "24 phút, vì bội chung nhỏ nhất của 8 và 12 là 24",
        "en": "24 minutes, because the least common multiple of 8 and 12 is 24"
      }
    ],
    "correct": 1,
    "why": {
      "vi": "Thời điểm hai xe cùng rời bến tiếp theo phải là bội chung lớn hơn 0 của 8 và 12 (không phải ước chung). Vì BCNN(8, 12) = 24 nên hai xe gặp lại sau ít nhất 24 phút.",
      "en": "The next simultaneous departure must be a positive common multiple of 8 and 12 (not a divisor). Since LCM(8, 12) = 24, they depart together again after 24 minutes."
    }
  },
  "art": {
    "1-0": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  \n  <rect x=\"6\" y=\"7\" width=\"26\" height=\"20\" rx=\"4\" fill=\"#eff6ff\" stroke=\"#3b82f6\" stroke-width=\"1.3\"/>\n  <rect x=\"37\" y=\"7\" width=\"26\" height=\"20\" rx=\"4\" fill=\"#eff6ff\" stroke=\"#3b82f6\" stroke-width=\"1.3\"/>\n  <rect x=\"68\" y=\"7\" width=\"26\" height=\"20\" rx=\"4\" fill=\"#eff6ff\" stroke=\"#3b82f6\" stroke-width=\"1.3\"/>\n  <rect x=\"6\" y=\"33\" width=\"26\" height=\"20\" rx=\"4\" fill=\"#eff6ff\" stroke=\"#3b82f6\" stroke-width=\"1.3\"/>\n  <rect x=\"37\" y=\"33\" width=\"26\" height=\"20\" rx=\"4\" fill=\"#eff6ff\" stroke=\"#3b82f6\" stroke-width=\"1.3\"/>\n  <rect x=\"68\" y=\"33\" width=\"26\" height=\"20\" rx=\"4\" fill=\"#eff6ff\" stroke=\"#3b82f6\" stroke-width=\"1.3\"/>\n  \n  <circle cx=\"14\" cy=\"13.5\" r=\"2.2\" fill=\"#2563eb\"/><circle cx=\"24\" cy=\"13.5\" r=\"2.2\" fill=\"#2563eb\"/>\n  <circle cx=\"12\" cy=\"21\" r=\"2.1\" fill=\"#e11d48\"/><circle cx=\"19\" cy=\"21\" r=\"2.1\" fill=\"#e11d48\"/><circle cx=\"26\" cy=\"21\" r=\"2.1\" fill=\"#e11d48\"/>\n  \n  <circle cx=\"45\" cy=\"13.5\" r=\"2.2\" fill=\"#2563eb\"/><circle cx=\"55\" cy=\"13.5\" r=\"2.2\" fill=\"#2563eb\"/>\n  <circle cx=\"43\" cy=\"21\" r=\"2.1\" fill=\"#e11d48\"/><circle cx=\"50\" cy=\"21\" r=\"2.1\" fill=\"#e11d48\"/><circle cx=\"57\" cy=\"21\" r=\"2.1\" fill=\"#e11d48\"/>\n  \n  <circle cx=\"76\" cy=\"13.5\" r=\"2.2\" fill=\"#2563eb\"/><circle cx=\"86\" cy=\"13.5\" r=\"2.2\" fill=\"#2563eb\"/>\n  <circle cx=\"74\" cy=\"21\" r=\"2.1\" fill=\"#e11d48\"/><circle cx=\"81\" cy=\"21\" r=\"2.1\" fill=\"#e11d48\"/><circle cx=\"88\" cy=\"21\" r=\"2.1\" fill=\"#e11d48\"/>\n  \n  <circle cx=\"14\" cy=\"39.5\" r=\"2.2\" fill=\"#2563eb\"/><circle cx=\"24\" cy=\"39.5\" r=\"2.2\" fill=\"#2563eb\"/>\n  <circle cx=\"12\" cy=\"47\" r=\"2.1\" fill=\"#e11d48\"/><circle cx=\"19\" cy=\"47\" r=\"2.1\" fill=\"#e11d48\"/><circle cx=\"26\" cy=\"47\" r=\"2.1\" fill=\"#e11d48\"/>\n  \n  <circle cx=\"45\" cy=\"39.5\" r=\"2.2\" fill=\"#2563eb\"/><circle cx=\"55\" cy=\"39.5\" r=\"2.2\" fill=\"#2563eb\"/>\n  <circle cx=\"43\" cy=\"47\" r=\"2.1\" fill=\"#e11d48\"/><circle cx=\"50\" cy=\"47\" r=\"2.1\" fill=\"#e11d48\"/><circle cx=\"57\" cy=\"47\" r=\"2.1\" fill=\"#e11d48\"/>\n  \n  <circle cx=\"76\" cy=\"39.5\" r=\"2.2\" fill=\"#2563eb\"/><circle cx=\"86\" cy=\"39.5\" r=\"2.2\" fill=\"#2563eb\"/>\n  <circle cx=\"74\" cy=\"47\" r=\"2.1\" fill=\"#e11d48\"/><circle cx=\"81\" cy=\"47\" r=\"2.1\" fill=\"#e11d48\"/><circle cx=\"88\" cy=\"47\" r=\"2.1\" fill=\"#e11d48\"/>\n</svg>",
    "1-1": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  \n  <line x1=\"8\" y1=\"30\" x2=\"92\" y2=\"30\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n  \n  <line x1=\"10\" y1=\"26\" x2=\"10\" y2=\"34\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n  <line x1=\"34\" y1=\"27\" x2=\"34\" y2=\"33\" stroke=\"#2563eb\" stroke-width=\"1.3\"/>\n  <line x1=\"46\" y1=\"27\" x2=\"46\" y2=\"33\" stroke=\"#0d9488\" stroke-width=\"1.3\"/>\n  <line x1=\"58\" y1=\"27\" x2=\"58\" y2=\"33\" stroke=\"#2563eb\" stroke-width=\"1.3\"/>\n  <line x1=\"82\" y1=\"24\" x2=\"82\" y2=\"36\" stroke=\"#d97706\" stroke-width=\"2\"/>\n  \n  <path d=\"M10 28 Q22 10 34 28\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.7\"/>\n  <path d=\"M34 28 Q46 10 58 28\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.7\"/>\n  <path d=\"M58 28 Q70 10 82 28\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.7\"/>\n  \n  <path d=\"M10 32 Q28 52 46 32\" fill=\"none\" stroke=\"#0d9488\" stroke-width=\"1.7\"/>\n  <path d=\"M46 32 Q64 52 82 32\" fill=\"none\" stroke=\"#0d9488\" stroke-width=\"1.7\"/>\n  \n  <circle cx=\"10\" cy=\"30\" r=\"2.5\" fill=\"#334155\"/>\n  <circle cx=\"82\" cy=\"30\" r=\"4.2\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"2\"/>\n  <circle cx=\"82\" cy=\"30\" r=\"1.8\" fill=\"#d97706\"/>\n</svg>"
  }
},
{
  "id": "s50",
  "grade": 6,
  "course": "sinhhoc6",
  "title": {
    "vi": "Chỉ nhìn màu xanh có đủ để xếp một sinh vật vào nhóm thực vật không?",
    "en": "Is seeing green color alone enough to classify an organism as a plant?"
  },
  "rows": [
    [
      {
        "lesson": "b6-classification",
        "tone": "gold",
        "label": {
          "vi": "Cùng có màu xanh bên ngoài nhưng khác hẳn giới sinh vật",
          "en": "Same green appearance outside, yet completely different kingdoms"
        },
        "badge": {
          "vi": "Màu ngoài chưa đủ",
          "en": "Color alone is not enough"
        }
      }
    ],
    [
      {
        "lesson": "b6-cells",
        "tone": "blue",
        "label": {
          "vi": "Soi cấu tạo tế bào tìm thành tế bào và lục lạp",
          "en": "Inspect cell structure for a cell wall and chloroplasts"
        },
        "badge": {
          "vi": "Tế bào thực vật · động vật",
          "en": "Plant · Animal cell"
        }
      },
      {
        "lesson": "b6-classification",
        "tone": "mint",
        "label": {
          "vi": "Xét thêm đơn bào hay đa bào qua khoá lưỡng phân",
          "en": "Check unicellular vs multicellular via a dichotomous key"
        },
        "badge": {
          "vi": "Đơn bào · Đa bào",
          "en": "Unicellular · Multicellular"
        }
      }
    ],
    [
      {
        "lesson": "b6-classification",
        "tone": "violet",
        "label": {
          "vi": "Phải kết hợp nhiều đặc điểm cấu tạo mới xếp đúng giới",
          "en": "Combine multiple structural traits to classify accurately"
        },
        "badge": {
          "vi": "Thực vật · Đa bào · Lục lạp",
          "en": "Plant · Multicellular · Chloroplasts"
        }
      }
    ]
  ],
  "captions": [
    [
      {
        "vi": "Sâu xanh hay ếch xanh có màu xanh nhưng thiếu lục lạp",
        "en": "Green insects or frogs look green yet lack chloroplasts"
      },
      {
        "vi": "Sinh vật đơn bào màu xanh khác giới Thực vật đa bào",
        "en": "Green unicellular organisms differ from multicellular plants"
      }
    ],
    [
      {
        "vi": "Tế bào thịt lá thường có lục lạp",
        "en": "Most mesophyll cells have chloroplasts"
      },
      {
        "vi": "Khoá lưỡng phân tách từng bước theo nhiều đặc điểm ổn định",
        "en": "Dichotomous keys split step by step using stable traits"
      }
    ]
  ],
  "note": {
    "vi": "Lá cây và ếch có thể cùng màu xanh. Tế bào thịt lá thường có lục lạp và thành tế bào, còn tế bào ếch thì không. Hãy kết hợp nhiều đặc điểm khi phân loại.",
    "en": "Leaves and frogs can both be green. Most leaf mesophyll cells have chloroplasts and cell walls. Frog cells have neither. Use several features to classify organisms."
  },
  "check": {
    "question": {
      "vi": "Quan sát dưới kính hiển vi, một sinh vật sống ở ao chỉ gồm đúng 1 tế bào có nhân hoàn chỉnh và có lục lạp màu xanh. Nên xếp sinh vật này vào giới nào?",
      "en": "Under a microscope, a pond organism consists of just 1 cell with a true nucleus and green chloroplasts. Which kingdom does it belong to?"
    },
    "choices": [
      {
        "vi": "Giới Nguyên sinh, vì cơ thể đơn bào nhân thực chứ không phải thực vật đa bào",
        "en": "Protists, because it is a unicellular eukaryote rather than a multicellular plant"
      },
      {
        "vi": "Giới Thực vật, vì hễ có màu xanh quang hợp là chắc chắn thuộc thực vật",
        "en": "Plants, because anything green that photosynthesizes must be a plant"
      }
    ],
    "correct": 0,
    "why": {
      "vi": "Giới Thực vật gồm các cơ thể đa bào. Sinh vật chỉ có 1 tế bào nhân thực dù mang lục lạp màu xanh vẫn được xếp vào giới Nguyên sinh, nên phân loại luôn cần kết hợp nhiều đặc điểm.",
      "en": "Plants are multicellular organisms. A single-celled eukaryote belongs to Protists even when it has green chloroplasts, showing why multiple traits are required."
    }
  },
  "art": {
    "1-0": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  \n  <rect x=\"8\" y=\"10\" width=\"36\" height=\"40\" rx=\"5\" fill=\"#dcfce7\" stroke=\"#15803d\" stroke-width=\"2.6\"/>\n  <rect x=\"11.5\" y=\"13.5\" width=\"29\" height=\"33\" rx=\"3\" fill=\"none\" stroke=\"#22c55e\" stroke-width=\"1\"/>\n  \n  <rect x=\"15\" y=\"23\" width=\"16\" height=\"19\" rx=\"5\" fill=\"#bae6fd\" stroke=\"#0284c7\" stroke-width=\"1.1\"/>\n  \n  <circle cx=\"33\" cy=\"20\" r=\"4.2\" fill=\"#ddd6fe\" stroke=\"#7c3aed\" stroke-width=\"1.2\"/>\n  \n  <ellipse cx=\"18\" cy=\"18\" rx=\"3\" ry=\"1.7\" fill=\"#16a34a\"/>\n  <ellipse cx=\"34\" cy=\"32\" rx=\"3\" ry=\"1.7\" fill=\"#16a34a\"/>\n  <ellipse cx=\"34\" cy=\"40\" rx=\"3\" ry=\"1.7\" fill=\"#16a34a\"/>\n  <ellipse cx=\"23\" cy=\"44\" rx=\"3\" ry=\"1.7\" fill=\"#16a34a\"/>\n  \n  <ellipse cx=\"75\" cy=\"30\" rx=\"17\" ry=\"15\" fill=\"#f8fafc\" stroke=\"#64748b\" stroke-width=\"1.5\"/>\n  <circle cx=\"75\" cy=\"30\" r=\"5\" fill=\"#ddd6fe\" stroke=\"#7c3aed\" stroke-width=\"1.2\"/>\n  <circle cx=\"65\" cy=\"25\" r=\"1.4\" fill=\"#94a3b8\"/>\n  <circle cx=\"84\" cy=\"35\" r=\"1.4\" fill=\"#94a3b8\"/>\n  <circle cx=\"71\" cy=\"39\" r=\"1.2\" fill=\"#94a3b8\"/>\n</svg>",
    "1-1": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  \n  <circle cx=\"50\" cy=\"10\" r=\"4.2\" fill=\"#22c55e\" stroke=\"#15803d\" stroke-width=\"1.3\"/>\n  <path d=\"M46 13 L25 23 M54 13 L75 23\" fill=\"none\" stroke=\"#64748b\" stroke-width=\"1.4\"/>\n  \n  <circle cx=\"25\" cy=\"40\" r=\"15\" fill=\"#f0fdf4\" stroke=\"#94a3b8\" stroke-width=\"1.1\" stroke-dasharray=\"2.5 2\"/>\n  <ellipse cx=\"26\" cy=\"41\" rx=\"8\" ry=\"4.8\" fill=\"#86efac\" stroke=\"#15803d\" stroke-width=\"1.3\"/>\n  <path d=\"M18 41 Q13 36 11 41 Q9 45 7 41\" fill=\"none\" stroke=\"#15803d\" stroke-width=\"1.2\" stroke-linecap=\"round\"/>\n  <circle cx=\"27\" cy=\"41\" r=\"2.2\" fill=\"#7c3aed\"/>\n  <circle cx=\"22\" cy=\"40\" r=\"1.1\" fill=\"#15803d\"/>\n  <circle cx=\"31\" cy=\"42\" r=\"1.1\" fill=\"#15803d\"/>\n  \n  <rect x=\"57\" y=\"27\" width=\"12\" height=\"12\" rx=\"1.5\" fill=\"#dcfce7\" stroke=\"#15803d\" stroke-width=\"1.5\"/>\n  <rect x=\"69\" y=\"27\" width=\"12\" height=\"12\" rx=\"1.5\" fill=\"#dcfce7\" stroke=\"#15803d\" stroke-width=\"1.5\"/>\n  <rect x=\"81\" y=\"27\" width=\"12\" height=\"12\" rx=\"1.5\" fill=\"#dcfce7\" stroke=\"#15803d\" stroke-width=\"1.5\"/>\n  <rect x=\"57\" y=\"39\" width=\"12\" height=\"12\" rx=\"1.5\" fill=\"#dcfce7\" stroke=\"#15803d\" stroke-width=\"1.5\"/>\n  <rect x=\"69\" y=\"39\" width=\"12\" height=\"12\" rx=\"1.5\" fill=\"#dcfce7\" stroke=\"#15803d\" stroke-width=\"1.5\"/>\n  <rect x=\"81\" y=\"39\" width=\"12\" height=\"12\" rx=\"1.5\" fill=\"#dcfce7\" stroke=\"#15803d\" stroke-width=\"1.5\"/>\n  \n  <circle cx=\"63\" cy=\"33\" r=\"1.8\" fill=\"#7c3aed\"/><circle cx=\"75\" cy=\"33\" r=\"1.8\" fill=\"#7c3aed\"/><circle cx=\"87\" cy=\"33\" r=\"1.8\" fill=\"#7c3aed\"/>\n  <circle cx=\"63\" cy=\"45\" r=\"1.8\" fill=\"#7c3aed\"/><circle cx=\"75\" cy=\"45\" r=\"1.8\" fill=\"#7c3aed\"/><circle cx=\"87\" cy=\"45\" r=\"1.8\" fill=\"#7c3aed\"/>\n  <circle cx=\"60\" cy=\"30\" r=\"1\" fill=\"#16a34a\"/><circle cx=\"72\" cy=\"30\" r=\"1\" fill=\"#16a34a\"/><circle cx=\"84\" cy=\"30\" r=\"1\" fill=\"#16a34a\"/>\n  <circle cx=\"66\" cy=\"48\" r=\"1\" fill=\"#16a34a\"/><circle cx=\"78\" cy=\"48\" r=\"1\" fill=\"#16a34a\"/><circle cx=\"90\" cy=\"48\" r=\"1\" fill=\"#16a34a\"/>\n</svg>"
  }
},
{
  "id": "s51",
  "grade": 6,
  "course": "cross",
  "title": {
    "vi": "Hai thước cùng một khoảng nhưng chia số vạch khác nhau, mỗi khoảng nhỏ dài bao nhiêu?",
    "en": "If two rulers span the same 1 cm with different tick counts, how long is each small division?"
  },
  "rows": [
    [
      {
        "lesson": "p6-measuring",
        "tone": "gold",
        "label": {
          "vi": "Cùng đoạn 0 đến 1 cm nhưng chia số khoảng khác nhau",
          "en": "Same 0 to 1 cm segment split into different interval counts"
        },
        "badge": "0 → 1 cm"
      }
    ],
    [
      {
        "lesson": "p6-measuring",
        "tone": "blue",
        "label": {
          "vi": "Thước chia 5 khoảng (6 vạch) nên mỗi khoảng là 1/5 cm",
          "en": "5 intervals (6 ticks) make each division 1/5 cm"
        },
        "badge": "ĐCNN = 1/5 cm = 0,2 cm"
      },
      {
        "lesson": "p6-measuring",
        "tone": "mint",
        "label": {
          "vi": "Thước chia 10 khoảng (11 vạch) nên mỗi khoảng là 1/10 cm",
          "en": "10 intervals (11 ticks) make each division 1/10 cm"
        },
        "badge": "ĐCNN = 1/10 cm = 0,1 cm"
      }
    ],
    [
      {
        "lesson": "m6-fractions",
        "tone": "violet",
        "label": {
          "vi": "Cùng một vị trí trên thước khớp hai phân số bằng nhau",
          "en": "The exact same ruler position matches two equivalent fractions"
        },
        "badge": "3/5 cm = 6/10 cm"
      }
    ]
  ],
  "captions": [
    [
      {
        "vi": "Đếm số khoảng giữa hai vạch liên tiếp, không đếm số vạch",
        "en": "Count equal intervals between ticks, not the ticks themselves"
      },
      {
        "vi": "Chia đôi mỗi khoảng làm số khoảng gấp đôi, ĐCNN giảm nửa",
        "en": "Halving each interval doubles the count and halves the step"
      }
    ],
    [
      {
        "vi": "Đi qua 3 khoảng 1/5 cm tới đúng điểm 3/5 cm",
        "en": "Three 1/5 cm steps reach the 3/5 cm mark"
      },
      {
        "vi": "Đi qua 6 khoảng 1/10 cm tới đúng vị trí 6/10 cm",
        "en": "Six 1/10 cm steps land at the exact same spot"
      }
    ]
  ],
  "note": {
    "vi": "Độ chia nhỏ nhất (ĐCNN) của thước là độ dài giữa hai vạch chia liên tiếp, nên phải lấy độ dài đoạn chia cho số khoảng chứ không chia cho số vạch. Khi chia đôi mỗi khoảng của thước 5 khoảng thành thước 10 khoảng, số phần tăng gấp đôi nhưng vị trí độ dài không đổi nên 3/5 cm và 6/10 cm chỉ đúng một điểm.",
    "en": "A ruler's smallest division is the length between two consecutive ticks, found by dividing the span by the number of intervals rather than tick marks. Splitting 5 intervals into 10 halves each step while keeping every physical length unchanged, so 3/5 cm and 6/10 cm mark the exact same point."
  },
  "check": {
    "question": {
      "vi": "Trên đoạn từ 0 đến 1 cm của một thước có tất cả 5 vạch chia đều nhau (tính cả vạch 0 và vạch 1). Độ dài mỗi khoảng nhỏ là bao nhiêu?",
      "en": "Between 0 and 1 cm on a ruler there are 5 equally spaced ticks in total (including 0 and 1). How long is each small interval?"
    },
    "choices": [
      {
        "vi": "1/4 cm (0,25 cm), vì 5 vạch tạo thành 4 khoảng bằng nhau",
        "en": "1/4 cm (0.25 cm), because 5 ticks form 4 equal intervals"
      },
      {
        "vi": "1/5 cm (0,2 cm), vì trên đoạn đó đếm được tất cả 5 vạch",
        "en": "1/5 cm (0.2 cm), because there are 5 ticks in total"
      }
    ],
    "correct": 0,
    "why": {
      "vi": "Độ dài mỗi khoảng nhỏ tính theo số khoảng giữa các vạch liên tiếp, không tính theo số vạch. Năm vạch (kể cả vạch 0 và vạch 1) tạo ra 5 − 1 = 4 khoảng bằng nhau, nên mỗi khoảng dài 1/4 cm = 0,25 cm.",
      "en": "Each division depends on the intervals between ticks, not the tick count. Five ticks (including 0 and 1) create 5 − 1 = 4 equal intervals, so each interval is 1/4 cm = 0.25 cm."
    }
  },
  "art": {
    "1-0": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  \n  <rect x=\"6\" y=\"22\" width=\"88\" height=\"22\" rx=\"2.5\" fill=\"#eff6ff\" stroke=\"#3b82f6\" stroke-width=\"1.5\"/>\n  \n  <rect x=\"10\" y=\"22\" width=\"48\" height=\"7\" fill=\"#bfdbfe\"/>\n  \n  <line x1=\"10\" y1=\"22\" x2=\"10\" y2=\"39\" stroke=\"#1e3a8a\" stroke-width=\"1.8\"/>\n  <line x1=\"26\" y1=\"22\" x2=\"26\" y2=\"34\" stroke=\"#2563eb\" stroke-width=\"1.4\"/>\n  <line x1=\"42\" y1=\"22\" x2=\"42\" y2=\"34\" stroke=\"#2563eb\" stroke-width=\"1.4\"/>\n  <line x1=\"58\" y1=\"22\" x2=\"58\" y2=\"36\" stroke=\"#dc2626\" stroke-width=\"1.8\"/>\n  <line x1=\"74\" y1=\"22\" x2=\"74\" y2=\"34\" stroke=\"#2563eb\" stroke-width=\"1.4\"/>\n  <line x1=\"90\" y1=\"22\" x2=\"90\" y2=\"39\" stroke=\"#1e3a8a\" stroke-width=\"1.8\"/>\n  \n  <circle cx=\"58\" cy=\"14\" r=\"3\" fill=\"#dc2626\"/>\n  <line x1=\"58\" y1=\"17\" x2=\"58\" y2=\"21.5\" stroke=\"#dc2626\" stroke-width=\"1.4\"/>\n  \n  <path d=\"M10 47 V50 H26 V47\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.3\"/>\n</svg>",
    "1-1": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  \n  <rect x=\"6\" y=\"22\" width=\"88\" height=\"22\" rx=\"2.5\" fill=\"#f0fdfa\" stroke=\"#0d9488\" stroke-width=\"1.5\"/>\n  \n  <rect x=\"10\" y=\"22\" width=\"48\" height=\"7\" fill=\"#99f6e4\"/>\n  \n  <line x1=\"10\" y1=\"22\" x2=\"10\" y2=\"39\" stroke=\"#134e4a\" stroke-width=\"1.8\"/>\n  <line x1=\"18\" y1=\"22\" x2=\"18\" y2=\"31\" stroke=\"#0d9488\" stroke-width=\"1.1\"/>\n  <line x1=\"26\" y1=\"22\" x2=\"26\" y2=\"34\" stroke=\"#0d9488\" stroke-width=\"1.3\"/>\n  <line x1=\"34\" y1=\"22\" x2=\"34\" y2=\"31\" stroke=\"#0d9488\" stroke-width=\"1.1\"/>\n  <line x1=\"42\" y1=\"22\" x2=\"42\" y2=\"34\" stroke=\"#0d9488\" stroke-width=\"1.3\"/>\n  <line x1=\"50\" y1=\"22\" x2=\"50\" y2=\"36\" stroke=\"#0d9488\" stroke-width=\"1.4\"/>\n  <line x1=\"58\" y1=\"22\" x2=\"58\" y2=\"36\" stroke=\"#dc2626\" stroke-width=\"1.8\"/>\n  <line x1=\"66\" y1=\"22\" x2=\"66\" y2=\"31\" stroke=\"#0d9488\" stroke-width=\"1.1\"/>\n  <line x1=\"74\" y1=\"22\" x2=\"74\" y2=\"34\" stroke=\"#0d9488\" stroke-width=\"1.3\"/>\n  <line x1=\"82\" y1=\"22\" x2=\"82\" y2=\"31\" stroke=\"#0d9488\" stroke-width=\"1.1\"/>\n  <line x1=\"90\" y1=\"22\" x2=\"90\" y2=\"39\" stroke=\"#134e4a\" stroke-width=\"1.8\"/>\n  \n  <circle cx=\"58\" cy=\"14\" r=\"3\" fill=\"#dc2626\"/>\n  <line x1=\"58\" y1=\"17\" x2=\"58\" y2=\"21.5\" stroke=\"#dc2626\" stroke-width=\"1.4\"/>\n  \n  <path d=\"M10 47 V50 H18 V47\" fill=\"none\" stroke=\"#0d9488\" stroke-width=\"1.3\"/>\n</svg>"
  }
},
{
  "id": "s52",
  "grade": 8,
  "course": "toan8",
  "title": {
    "vi": "Vì sao hiệu hai bình phương ghép thành một hình chữ nhật?",
    "en": "Why does the difference of two squares rearrange into one rectangle?"
  },
  "rows": [
    [
      {
        "lesson": "m8-identities",
        "tone": "gold",
        "label": {
          "vi": "Cắt hình vuông cạnh b khỏi hình vuông lớn cạnh a",
          "en": "Cut a b-by-b corner out of an a-by-a square"
        },
        "badge": "a² − b² (a > b > 0)"
      }
    ],
    [
      {
        "lesson": "m8-identities",
        "tone": "blue",
        "label": {
          "vi": "Phần chữ L tách thành hai mảnh chung cạnh a−b",
          "en": "The L-shape splits into two pieces sharing side a − b"
        },
        "badge": "a(a − b) + b(a − b)"
      },
      {
        "lesson": "m8-factoring",
        "tone": "mint",
        "label": {
          "vi": "Xoay mảnh nhỏ ghép khít cạnh a−b thành hình chữ nhật",
          "en": "Rotate the smaller piece to match side a − b flush"
        },
        "badge": "(a + b) × (a − b)"
      }
    ],
    [
      {
        "lesson": "m8-factoring",
        "tone": "violet",
        "label": {
          "vi": "Đặt nhân tử chung a−b cho đẳng thức hiệu hai bình phương",
          "en": "Factoring out a − b gives the difference of squares"
        },
        "badge": "a² − b² = (a − b)(a + b)"
      }
    ]
  ],
  "captions": [
    [
      {
        "vi": "Cắt ngang phần còn lại được mảnh a×(a−b) và mảnh b×(a−b)",
        "en": "A horizontal cut yields pieces a(a − b) and b(a − b)"
      },
      {
        "vi": "Giữ nguyên diện tích hai mảnh, không chồng lên hay kéo giãn",
        "en": "Both pieces keep exact area with no overlap or stretching"
      }
    ],
    [
      {
        "vi": "Mảnh xanh và mảnh lam cùng có một cạnh dài a−b",
        "en": "Both pieces share one side of exact length a − b"
      },
      {
        "vi": "Cạnh dài ghép thành a+b, cạnh ngắn là a−b",
        "en": "Combined length is a + b and width is a − b"
      }
    ]
  ],
  "note": {
    "vi": "Hình cắt ghép minh họa trực quan cho trường hợp độ dài dương a > b > 0, nơi hai mảnh có diện tích a(a − b) và b(a − b) ghép khít không chồng thành hình chữ nhật (a + b)(a − b). Về mặt đại số, bằng cách nhân phân phối, đẳng thức a² − b² = (a − b)(a + b) vẫn đúng với mọi số thực a, b (kể cả số âm hoặc bằng 0).",
    "en": "The dissection illustrates positive lengths a > b > 0, where pieces of area a(a − b) and b(a − b) join flush without overlap into a rectangle of area (a + b)(a − b). Algebraically, expanding the product proves a² − b² = (a − b)(a + b) for all real numbers a and b, including zero or negatives."
  },
  "check": {
    "question": {
      "vi": "Với a = 10 và b = 3, một bạn tính hiệu hai bình phương 10² − 3² bằng cách viết (10 − 3)² = 49. Kết quả này đúng hay sai?",
      "en": "For a = 10 and b = 3, a student computes 10² − 3² as (10 − 3)² = 49. Is this right or wrong?"
    },
    "choices": [
      {
        "vi": "Đúng, vì trừ b rồi bình phương cũng cho hiệu hai bình phương",
        "en": "Right, because subtracting b then squaring gives the difference of squares"
      },
      {
        "vi": "Sai, vì 10² − 3² = (10 − 3)(10 + 3) = 91, không phải 49",
        "en": "Wrong, because 10² − 3² = (10 − 3)(10 + 3) = 91, not 49"
      }
    ],
    "correct": 1,
    "why": {
      "vi": "Theo hằng đẳng thức, 10² − 3² = (10 − 3)(10 + 3) = 7 × 13 = 91 (khớp 100 − 9 = 91). Còn (10 − 3)² = 7² = 49 là bình phương của một hiệu, khác với hiệu hai bình phương.",
      "en": "By the identity, 10² − 3² = (10 − 3)(10 + 3) = 7 × 13 = 91 (matching 100 − 9 = 91). Meanwhile (10 − 3)² = 49 is the square of a difference, not the difference of squares."
    }
  },
  "art": {
    "1-0": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  \n  \n  <rect x=\"30\" y=\"10\" width=\"26\" height=\"14\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"1.5\"/>\n  \n  <rect x=\"30\" y=\"24\" width=\"40\" height=\"26\" fill=\"#ccfbf1\" stroke=\"#0d9488\" stroke-width=\"1.5\"/>\n  \n  <rect x=\"56\" y=\"10\" width=\"14\" height=\"14\" fill=\"#f8fafc\" stroke=\"#94a3b8\" stroke-width=\"1.3\" stroke-dasharray=\"2.5 2\"/>\n  <line x1=\"58\" y1=\"12\" x2=\"68\" y2=\"22\" stroke=\"#cbd5e1\" stroke-width=\"1.1\"/>\n  <line x1=\"68\" y1=\"12\" x2=\"58\" y2=\"22\" stroke=\"#cbd5e1\" stroke-width=\"1.1\"/>\n  \n  <line x1=\"30\" y1=\"10\" x2=\"56\" y2=\"10\" stroke=\"#7c3aed\" stroke-width=\"2.2\"/>\n  <line x1=\"70\" y1=\"24\" x2=\"70\" y2=\"50\" stroke=\"#7c3aed\" stroke-width=\"2.2\"/>\n</svg>",
    "1-1": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  \n  \n  <rect x=\"23\" y=\"17\" width=\"40\" height=\"26\" fill=\"#ccfbf1\" stroke=\"#0d9488\" stroke-width=\"1.5\"/>\n  \n  <rect x=\"63\" y=\"17\" width=\"14\" height=\"26\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"1.5\"/>\n  \n  <line x1=\"63\" y1=\"17\" x2=\"63\" y2=\"43\" stroke=\"#7c3aed\" stroke-width=\"2.2\"/>\n  \n  <path d=\"M23 47 V50 H77 V47\" fill=\"none\" stroke=\"#334155\" stroke-width=\"1.3\"/>\n  \n  <path d=\"M18 17 H15 V43 H18\" fill=\"none\" stroke=\"#7c3aed\" stroke-width=\"1.3\"/>\n</svg>"
  }
},
{
  "id": "s53",
  "grade": 8,
  "course": "cross",
  "title": {
    "vi": "Vì sao cơ bắp co một đoạn mà bàn tay đi xa hơn?",
    "en": "Why does a short muscle contraction move the hand a much longer distance?"
  },
  "rows": [
    [
      {
        "lesson": "b8-movement",
        "tone": "gold",
        "label": {
          "vi": "Cẳng tay quay quanh khớp khuỷu như một đòn bẩy",
          "en": "The forearm pivots around the elbow joint like a lever"
        },
        "badge": {
          "vi": "Trục O · Cơ M · Tay H",
          "en": "Pivot O · Muscle M · Hand H"
        }
      }
    ],
    [
      {
        "lesson": "b8-movement",
        "tone": "blue",
        "label": {
          "vi": "Trong hình, điểm bám cơ cách trục bằng ¼ khoảng cách từ tay tới trục",
          "en": "Here the muscle attaches at ¼ of the hand’s distance from the pivot"
        },
        "badge": "OM : OH = 1 : 4"
      },
      {
        "lesson": "p8-lever",
        "tone": "mint",
        "label": {
          "vi": "Cùng góc quay, điểm càng xa trục đi cung càng dài",
          "en": "For the same rotation angle, farther points sweep longer arcs"
        },
        "badge": "s_H = 4 × s_M"
      }
    ],
    [
      {
        "lesson": "p8-lever",
        "tone": "violet",
        "label": {
          "vi": "Cùng góc quay, bàn tay đi cung dài gấp 4 lần",
          "en": "For this turn the hand travels four times as far along its arc"
        },
        "badge": {
          "vi": "Lợi về đường đi",
          "en": "Gain in distance"
        }
      }
    ]
  ],
  "captions": [
    [
      {
        "vi": "Ở tư thế cẳng tay ngang, lực cơ gần vuông góc xương",
        "en": "With the forearm level, muscle pull is nearly perpendicular"
      },
      {
        "vi": "Cả xương cẳng tay quay cùng một góc quanh khớp khuỷu",
        "en": "The rigid forearm rotates through one shared angle"
      }
    ],
    [
      {
        "vi": "Cánh tay đòn lực cơ ngắn hơn ở bàn tay",
        "en": "The muscle's lever arm is shorter than the hand's"
      },
      {
        "vi": "Độ dài cung tròn tỉ lệ thuận với khoảng cách tới trục",
        "en": "Arc length is proportional to distance from the pivot"
      }
    ]
  ],
  "note": {
    "vi": "Ở tư thế chuẩn hóa cẳng tay nằm ngang, giá của lực cơ gần vuông góc với xương nên cánh tay đòn xấp xỉ khoảng cách OM (ở góc gập khác, cánh tay đòn là khoảng cách vuông góc từ trục O tới giá của lực, không đồng nhất với OM). Vì điểm bám cơ ở gần trục quay nên lực cơ phải lớn hơn lực cản ở tay, đổi lại chỉ cần co ngắn là bàn tay quét nhanh và xa.",
    "en": "In the standardized horizontal forearm position, the muscle pulls nearly perpendicular to the bone so its lever arm is close to OM (at other angles, lever arm is the perpendicular distance from pivot O to the force line, not OM itself). Because the muscle attaches close to the pivot, it exerts more force in exchange for moving the hand farther and faster."
  },
  "check": {
    "question": {
      "vi": "Điểm bám cơ cách khuỷu 4 cm, bàn tay cách khuỷu 28 cm. Khi điểm bám cơ đi theo cung dài 2 cm, bàn tay đi theo cung dài bao nhiêu?",
      "en": "The attachment and hand are 4 cm and 28 cm from the elbow. If the attachment moves along a 2 cm arc, how long is the hand’s arc?"
    },
    "choices": [
      {
        "vi": "2 cm, vì điểm bám cơ và bàn tay nằm trên cùng một xương",
        "en": "2 cm, because both points lie on the exact same bone"
      },
      {
        "vi": "14 cm, vì bàn tay xa khớp khuỷu gấp 7 lần điểm bám cơ",
        "en": "14 cm, because the hand is 7 times farther from the elbow"
      }
    ],
    "correct": 1,
    "why": {
      "vi": "Cả cẳng tay quay cùng một góc quanh khớp khuỷu nên độ dài cung tròn tỉ lệ thuận với khoảng cách tới trục quay. Vì 28 : 4 = 7 lần, bàn tay dịch chuyển xấp xỉ 2 × 7 = 14 cm.",
      "en": "The forearm rotates through one angle around the elbow, so arc length scales with distance from the pivot. Since 28 / 4 = 7, the hand moves about 2 × 7 = 14 cm."
    }
  },
  "art": {
    "1-0": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  \n  <line x1=\"18\" y1=\"8\" x2=\"18\" y2=\"44\" stroke=\"#64748b\" stroke-width=\"5\" stroke-linecap=\"round\"/>\n  \n  <line x1=\"18\" y1=\"44\" x2=\"78\" y2=\"44\" stroke=\"#94a3b8\" stroke-width=\"4.5\" stroke-linecap=\"round\"/>\n  \n  <line x1=\"33\" y1=\"44\" x2=\"33\" y2=\"17\" stroke=\"#e11d48\" stroke-width=\"2.2\" stroke-linecap=\"round\"/>\n  <polygon points=\"33,13 29.8,19 36.2,19\" fill=\"#e11d48\"/>\n  \n  <path d=\"M33 39 H38 V44\" fill=\"none\" stroke=\"#e11d48\" stroke-width=\"1.1\"/>\n  \n  <circle cx=\"78\" cy=\"44\" r=\"4.5\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"1.8\"/>\n  <line x1=\"78\" y1=\"48.5\" x2=\"78\" y2=\"55.5\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n  <polygon points=\"78,58 75.5,54 80.5,54\" fill=\"#2563eb\"/>\n  \n  <circle cx=\"18\" cy=\"44\" r=\"4\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"2\"/>\n  <circle cx=\"33\" cy=\"44\" r=\"2.2\" fill=\"#e11d48\"/>\n  \n  <path d=\"M18 50 V53 H33 V50\" fill=\"none\" stroke=\"#e11d48\" stroke-width=\"1.2\"/>\n  <path d=\"M18 55 V58 H78 V55\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.2\"/>\n</svg>",
    "1-1": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  \n  <line x1=\"18\" y1=\"8\" x2=\"18\" y2=\"44\" stroke=\"#64748b\" stroke-width=\"4.5\" stroke-linecap=\"round\"/>\n  \n  <path d=\"M18 44 L33 44 A15 15 0 0 0 31 36.5 Z\" fill=\"#fef3c7\"/>\n  \n  <line x1=\"18\" y1=\"44\" x2=\"78\" y2=\"44\" stroke=\"#cbd5e1\" stroke-width=\"3\" stroke-dasharray=\"3 2\"/>\n  \n  <line x1=\"18\" y1=\"44\" x2=\"70\" y2=\"14\" stroke=\"#64748b\" stroke-width=\"4\" stroke-linecap=\"round\"/>\n  \n  <path d=\"M33 44 A15 15 0 0 0 31 36.5\" fill=\"none\" stroke=\"#e11d48\" stroke-width=\"2.4\" stroke-linecap=\"round\"/>\n  \n  <path d=\"M78 44 A60 60 0 0 0 70 14\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.4\" stroke-linecap=\"round\"/>\n  <polygon points=\"69,12 68.5,17.2 73,15.5\" fill=\"#2563eb\"/>\n  \n  <circle cx=\"18\" cy=\"44\" r=\"3.8\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"1.8\"/>\n  <circle cx=\"33\" cy=\"44\" r=\"2\" fill=\"#fda4af\"/>\n  <circle cx=\"31\" cy=\"36.5\" r=\"2.2\" fill=\"#e11d48\"/>\n  <circle cx=\"78\" cy=\"44\" r=\"2.8\" fill=\"#bfdbfe\" stroke=\"#2563eb\" stroke-width=\"1.2\"/>\n  <circle cx=\"70\" cy=\"14\" r=\"3.5\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"1.8\"/>\n</svg>"
  }
},
{
  "id": "s54",
  "grade": 8,
  "course": "sinhhoc8",
  "title": {
    "vi": "Từ đàn cá tới cả ao, mỗi lần mở rộng góc nhìn có thêm gì?",
    "en": "From a school of fish to the whole pond, what is added each time you zoom out?"
  },
  "rows": [
    [
      {
        "lesson": "b8-populations-communities",
        "tone": "gold",
        "label": {
          "vi": "Bắt đầu từ quần thể cá chép cùng loài trong ao",
          "en": "Start with one carp population of the same species"
        },
        "badge": {
          "vi": "1 loài · Cùng không gian, thời gian",
          "en": "1 species · Same place & time"
        }
      }
    ],
    [
      {
        "lesson": "b8-populations-communities",
        "tone": "blue",
        "label": {
          "vi": "Mở rộng sang quần xã gồm nhiều quần thể khác loài",
          "en": "Zoom out to a community of several interacting species"
        },
        "badge": {
          "vi": "+ Rong, bèo, ếch, cá khác",
          "en": "+ Plants, frogs, other fish"
        }
      },
      {
        "lesson": "b8-ecosystem",
        "tone": "mint",
        "label": {
          "vi": "Gộp thêm nhân tố vô sinh tạo thành hệ sinh thái ao",
          "en": "Include abiotic factors to form the full pond ecosystem"
        },
        "badge": {
          "vi": "+ Ánh sáng, nước, bùn, khí",
          "en": "+ Light, water, mud, air"
        }
      }
    ],
    [
      {
        "lesson": "b8-environment",
        "tone": "violet",
        "label": {
          "vi": "Sinh vật và môi trường trong ao tác động qua lại",
          "en": "Living things and their pond environment interact"
        },
        "badge": {
          "vi": "Hệ sinh thái · Cân bằng tự nhiên",
          "en": "Ecosystem · Natural balance"
        }
      }
    ]
  ],
  "captions": [
    [
      {
        "vi": "Thêm các loài sinh vật khác cùng sống và gắn bó",
        "en": "Add other living species sharing the same habitat"
      },
      {
        "vi": "Thêm ánh sáng, nước, nhiệt độ và chất nền đáy ao",
        "en": "Add sunlight, water, temperature, and pond-bottom mud"
      }
    ],
    [
      {
        "vi": "Các loài phụ thuộc nhau qua chuỗi thức ăn và nơi ở",
        "en": "Species depend on one another via food chains and shelter"
      },
      {
        "vi": "Thay đổi nước hay ánh sáng kéo theo biến động sinh vật",
        "en": "Changes in water or light ripple through living populations"
      }
    ]
  ],
  "note": {
    "vi": "Không phải mọi tập hợp cá đều là một quần thể; quần thể chỉ gồm các cá thể cùng một loài sống trong không gian và thời gian xác định. Gộp nhiều quần thể khác loài cùng sống trong ao ta được quần xã, và khi tính thêm môi trường vô sinh (nước, ánh sáng, nhiệt độ, bùn đáy) cùng mối tương tác qua lại thì tạo thành hệ sinh thái ao.",
    "en": "Not every group of fish is a population; a population includes only individuals of one species in a defined place and time. Combining multiple species living together forms a community, and adding abiotic factors (water, light, temperature, mud) plus their interactions completes the pond ecosystem."
  },
  "check": {
    "question": {
      "vi": "Trong một ao có 40 con cá chép, 25 con cá rô và nhiều bụi rong xanh sống cùng nhau. Tập hợp nào dưới đây là một quần thể sinh vật?",
      "en": "A pond contains 40 carp, 25 perch, and clusters of green pondweed living together. Which group below is a single biological population?"
    },
    "choices": [
      {
        "vi": "Tập hợp 40 con cá chép cùng sống trong ao tại thời điểm đó",
        "en": "The 40 carp of the same species living in the pond together"
      },
      {
        "vi": "Tất cả 65 con cá gồm cả cá chép và cá rô trong ao",
        "en": "All 65 fish including both the carp and the perch together"
      }
    ],
    "correct": 0,
    "why": {
      "vi": "Quần thể sinh vật chỉ gồm các cá thể cùng loài sống trong cùng không gian và thời gian xác định (40 con cá chép). Gộp cá chép và cá rô là hai loài khác nhau nên không tạo thành một quần thể.",
      "en": "A biological population contains individuals of the same species in one place and time (the 40 carp). Combining carp and perch mixes two different species, so it is not a single population."
    }
  },
  "art": {
    "1-0": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  \n  <circle cx=\"84\" cy=\"10\" r=\"4.5\" fill=\"#e2e8f0\"/>\n  <rect x=\"6\" y=\"22\" width=\"88\" height=\"32\" rx=\"4\" fill=\"#f1f5f9\"/>\n  <rect x=\"6\" y=\"48\" width=\"88\" height=\"6\" rx=\"2\" fill=\"#e2e8f0\"/>\n  \n  <rect x=\"11\" y=\"18\" width=\"78\" height=\"31\" rx=\"9\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.6\"/>\n  \n  <ellipse cx=\"30\" cy=\"38.5\" rx=\"13\" ry=\"9\" fill=\"#fff7ed\" stroke=\"#ea580c\" stroke-width=\"1.5\" stroke-dasharray=\"2.5 1.8\"/>\n  \n  <ellipse cx=\"24\" cy=\"34.5\" rx=\"3.4\" ry=\"1.8\" fill=\"#ea580c\"/><polygon points=\"20.6,34.5 18.2,32.7 18.2,36.3\" fill=\"#ea580c\"/>\n  <ellipse cx=\"35\" cy=\"38\" rx=\"3.4\" ry=\"1.8\" fill=\"#ea580c\"/><polygon points=\"31.6,38 29.2,36.2 29.2,39.8\" fill=\"#ea580c\"/>\n  <ellipse cx=\"29\" cy=\"43\" rx=\"3.4\" ry=\"1.8\" fill=\"#ea580c\"/><polygon points=\"25.6,43 23.2,41.2 23.2,44.8\" fill=\"#ea580c\"/>\n  \n  <ellipse cx=\"64\" cy=\"35\" rx=\"3.2\" ry=\"1.7\" fill=\"#0d9488\"/><polygon points=\"67.2,35 69.6,33.2 69.6,36.8\" fill=\"#0d9488\"/>\n  <ellipse cx=\"73\" cy=\"41.5\" rx=\"3.2\" ry=\"1.7\" fill=\"#0d9488\"/><polygon points=\"76.2,41.5 78.6,39.7 78.6,43.3\" fill=\"#0d9488\"/>\n  \n  <path d=\"M16 48 Q14 40 17 34 M16 48 Q19 41 18 36\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"1.5\" stroke-linecap=\"round\"/>\n  <path d=\"M83 48 Q81 40 84 33 M83 48 Q86 41 85 36\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"1.5\" stroke-linecap=\"round\"/>\n  <ellipse cx=\"52\" cy=\"23\" rx=\"6\" ry=\"1.8\" fill=\"#22c55e\"/>\n  <circle cx=\"52\" cy=\"20.5\" r=\"2.2\" fill=\"#65a30d\"/>\n</svg>",
    "1-1": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  \n  <rect x=\"4\" y=\"3\" width=\"92\" height=\"54\" rx=\"5\" fill=\"#f0f9ff\" stroke=\"#0d9488\" stroke-width=\"1.8\"/>\n  \n  <circle cx=\"84\" cy=\"10\" r=\"4.5\" fill=\"#f59e0b\"/>\n  <path d=\"M78 14 L70 21 M83 16 L80 22 M75 10 L69 12\" stroke=\"#f59e0b\" stroke-width=\"1.3\" stroke-linecap=\"round\"/>\n  <rect x=\"6\" y=\"22\" width=\"88\" height=\"32\" rx=\"4\" fill=\"#bae6fd\"/>\n  <rect x=\"6\" y=\"48\" width=\"88\" height=\"6\" rx=\"2\" fill=\"#a16207\"/>\n  \n  <circle cx=\"46\" cy=\"30\" r=\"1.2\" fill=\"#ffffff\" stroke=\"#0284c7\" stroke-width=\"0.8\"/>\n  <circle cx=\"49\" cy=\"26\" r=\"1\" fill=\"#ffffff\" stroke=\"#0284c7\" stroke-width=\"0.8\"/>\n  \n  <ellipse cx=\"24\" cy=\"34.5\" rx=\"3.4\" ry=\"1.8\" fill=\"#ea580c\"/><polygon points=\"20.6,34.5 18.2,32.7 18.2,36.3\" fill=\"#ea580c\"/>\n  <ellipse cx=\"35\" cy=\"38\" rx=\"3.4\" ry=\"1.8\" fill=\"#ea580c\"/><polygon points=\"31.6,38 29.2,36.2 29.2,39.8\" fill=\"#ea580c\"/>\n  <ellipse cx=\"29\" cy=\"43\" rx=\"3.4\" ry=\"1.8\" fill=\"#ea580c\"/><polygon points=\"25.6,43 23.2,41.2 23.2,44.8\" fill=\"#ea580c\"/>\n  <ellipse cx=\"64\" cy=\"35\" rx=\"3.2\" ry=\"1.7\" fill=\"#0d9488\"/><polygon points=\"67.2,35 69.6,33.2 69.6,36.8\" fill=\"#0d9488\"/>\n  <ellipse cx=\"73\" cy=\"41.5\" rx=\"3.2\" ry=\"1.7\" fill=\"#0d9488\"/><polygon points=\"76.2,41.5 78.6,39.7 78.6,43.3\" fill=\"#0d9488\"/>\n  <path d=\"M16 48 Q14 40 17 34 M16 48 Q19 41 18 36\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"1.5\" stroke-linecap=\"round\"/>\n  <path d=\"M83 48 Q81 40 84 33 M83 48 Q86 41 85 36\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"1.5\" stroke-linecap=\"round\"/>\n  <ellipse cx=\"52\" cy=\"23\" rx=\"6\" ry=\"1.8\" fill=\"#22c55e\"/>\n  <circle cx=\"52\" cy=\"20.5\" r=\"2.2\" fill=\"#65a30d\"/>\n</svg>"
  }
},
{
  "id": "s55",
  "grade": 9,
  "course": "toan9",
  "title": {
    "vi": "Vì sao phương trình có hai nghiệm mà bài tìm cạnh chỉ nhận một giá trị?",
    "en": "Why does an equation have two roots while finding a side length accepts only one?"
  },
  "rows": [
    [
      {
        "lesson": "m9-quadratic",
        "tone": "gold",
        "label": {
          "vi": "Giải x² = 25 khi tìm cạnh hình vuông 25 cm²",
          "en": "Solve x² = 25 to find the side of a 25 cm² square"
        },
        "badge": "x² = 25"
      }
    ],
    [
      {
        "lesson": "m9-square-roots",
        "tone": "blue",
        "label": {
          "vi": "Về đại số, x² = 25 có hai nghiệm là 5 và −5",
          "en": "Algebraically, x² = 25 has two opposite roots 5 and −5"
        },
        "badge": "x = √25 = 5 · x = −√25 = −5"
      },
      {
        "lesson": "m9-quadratic",
        "tone": "mint",
        "label": {
          "vi": "Cạnh hình vuông luôn dương nên loại nghiệm âm −5",
          "en": "Side length must be positive, so x > 0 rejects −5"
        },
        "badge": {
          "vi": "x > 0 → nhận x = 5 cm",
          "en": "x > 0 → keep x = 5 cm"
        }
      }
    ],
    [
      {
        "lesson": "m9-square-roots",
        "tone": "violet",
        "label": {
          "vi": "Đại số tìm đủ nghiệm, điều kiện thực tế chọn nghiệm nhận",
          "en": "Algebra finds all roots; problem conditions choose which ones fit"
        },
        "badge": {
          "vi": "Đủ nghiệm → Lọc điều kiện",
          "en": "All roots → Apply condition"
        }
      }
    ]
  ],
  "captions": [
    [
      {
        "vi": "Cả 5² và (−5)² đều bằng 25, còn √25 chỉ bằng 5",
        "en": "Both 5² and (−5)² equal 25, while √25 is strictly 5"
      },
      {
        "vi": "Đối chiếu ẩn với điều kiện độ dài trong hình học",
        "en": "Check the variable against geometric length constraints"
      }
    ],
    [
      {
        "vi": "Không bỏ sót nghiệm âm trước khi xét điều kiện đề bài",
        "en": "Find both algebraic roots before applying context rules"
      },
      {
        "vi": "Chỉ giữ x = 5 cm vì độ dài cạnh không âm",
        "en": "Keep only x = 5 cm since side lengths cannot be negative"
      }
    ]
  ],
  "note": {
    "vi": "Căn bậc hai số học √25 chỉ có một giá trị không âm là 5; còn phương trình x² = 25 có hai nghiệm đối nhau là √25 = 5 và −√25 = −5. Trong bài toán tìm cạnh hình vuông, ta loại −5 là do điều kiện độ dài x > 0 chứ không phải vì phương trình chỉ có một nghiệm.",
    "en": "The principal square root √25 has a single nonnegative value of 5, while the equation x² = 25 has two opposite roots √25 = 5 and −√25 = −5. In a square-side problem, −5 is rejected because length requires x > 0, not because the equation has only one root."
  },
  "check": {
    "question": {
      "vi": "Một điểm nằm trên trục số có tọa độ x thỏa mãn x² = 36 (tức cách gốc 0 đúng 6 đơn vị). Giá trị nào của x được nhận?",
      "en": "A point on a number line has coordinate x satisfying x² = 36 (6 units from 0). Which values of x are valid?"
    },
    "choices": [
      {
        "vi": "Nhận cả x = 6 và x = −6, vì trục số có cả chiều âm và dương",
        "en": "Both x = 6 and x = −6, because a number line has negative and positive sides"
      },
      {
        "vi": "Chỉ nhận x = 6, vì phương trình dạng x² = a luôn chỉ nhận số dương",
        "en": "Only x = 6, because equations of the form x² = a only accept positive values"
      }
    ],
    "correct": 0,
    "why": {
      "vi": "Phương trình x² = 36 có hai nghiệm là x = √36 = 6 và x = −√36 = −6. Trên trục số, tọa độ có thể âm hoặc dương và cả hai điểm 6 và −6 đều cách gốc 0 đúng 6 đơn vị nên nhận cả hai.",
      "en": "The equation x² = 36 has two roots, x = √36 = 6 and x = −√36 = −6. On a number line, coordinates may be negative or positive and both lie 6 units from 0, so both are valid."
    }
  },
  "art": {
    "1-0": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  \n  <line x1=\"10\" y1=\"48\" x2=\"90\" y2=\"48\" stroke=\"#334155\" stroke-width=\"1.4\"/>\n  <line x1=\"50\" y1=\"8\" x2=\"50\" y2=\"54\" stroke=\"#334155\" stroke-width=\"1.4\"/>\n  \n  <line x1=\"12\" y1=\"18\" x2=\"88\" y2=\"18\" stroke=\"#d97706\" stroke-width=\"1.5\" stroke-dasharray=\"3 2\"/>\n  \n  \n  <path d=\"M17 11.7 Q50 84.3 83 11.7\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2\" stroke-linecap=\"round\"/>\n  \n  <line x1=\"20\" y1=\"18\" x2=\"20\" y2=\"48\" stroke=\"#64748b\" stroke-width=\"1.1\" stroke-dasharray=\"2.5 2\"/>\n  <line x1=\"80\" y1=\"18\" x2=\"80\" y2=\"48\" stroke=\"#64748b\" stroke-width=\"1.1\" stroke-dasharray=\"2.5 2\"/>\n  \n  <circle cx=\"20\" cy=\"18\" r=\"2.5\" fill=\"#d97706\"/>\n  <circle cx=\"80\" cy=\"18\" r=\"2.5\" fill=\"#d97706\"/>\n  <circle cx=\"20\" cy=\"48\" r=\"3\" fill=\"#e11d48\"/>\n  <circle cx=\"80\" cy=\"48\" r=\"3\" fill=\"#0d9488\"/>\n  <circle cx=\"50\" cy=\"48\" r=\"1.8\" fill=\"#334155\"/>\n</svg>",
    "1-1": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  \n  <line x1=\"8\" y1=\"32\" x2=\"44\" y2=\"32\" stroke=\"#94a3b8\" stroke-width=\"1.4\"/>\n  <line x1=\"38\" y1=\"28\" x2=\"38\" y2=\"36\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  <circle cx=\"20\" cy=\"32\" r=\"4.5\" fill=\"#ffe4e6\" stroke=\"#e11d48\" stroke-width=\"1.4\" stroke-dasharray=\"2 1.5\"/>\n  <line x1=\"15.5\" y1=\"27.5\" x2=\"24.5\" y2=\"36.5\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n  <line x1=\"24.5\" y1=\"27.5\" x2=\"15.5\" y2=\"36.5\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n  \n  <rect x=\"54\" y=\"15\" width=\"30\" height=\"30\" fill=\"#ccfbf1\" stroke=\"#0d9488\" stroke-width=\"1.8\"/>\n  \n  <path d=\"M60 15 V45 M66 15 V45 M72 15 V45 M78 15 V45 M54 21 H84 M54 27 H84 M54 33 H84 M54 39 H84\" stroke=\"#5eead4\" stroke-width=\"0.9\"/>\n  \n  <line x1=\"54\" y1=\"49\" x2=\"84\" y2=\"49\" stroke=\"#0d9488\" stroke-width=\"2\"/>\n  <polyline points=\"87,18 90,21 95,14\" fill=\"none\" stroke=\"#0d9488\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n</svg>"
  }
},
{
  "id": "s56",
  "grade": 9,
  "course": "toan9",
  "title": {
    "vi": "Một cặp số có phải lúc nào cũng là hai nghiệm?",
    "en": "Is a pair of numbers always two separate solutions?"
  },
  "rows": [
    [
      {
        "lesson": "m9-linear-systems",
        "tone": "gold",
        "label": {
          "vi": "Cùng gặp hai số 2 và 3 nhưng vai trò khác hẳn",
          "en": "The same two numbers 2 and 3 play completely different roles"
        },
        "badge": "2 · 3"
      }
    ],
    [
      {
        "lesson": "m9-linear-systems",
        "tone": "blue",
        "label": {
          "vi": "Hệ x+y=5 và y−x=1 chỉ có một nghiệm là cặp (2; 3)",
          "en": "System x + y = 5, y − x = 1 has one ordered solution (2, 3)"
        },
        "badge": {
          "vi": "1 điểm trên mặt phẳng",
          "en": "1 point on the plane"
        }
      },
      {
        "lesson": "m9-quadratic",
        "tone": "mint",
        "label": {
          "vi": "Phương trình t²−5t+6=0 có hai nghiệm riêng là 2 và 3",
          "en": "Equation t² − 5t + 6 = 0 has two separate roots 2 and 3"
        },
        "badge": {
          "vi": "2 điểm trên một trục số",
          "en": "2 points on one number line"
        }
      }
    ],
    [
      {
        "lesson": "m9-linear-systems",
        "tone": "peach",
        "label": {
          "vi": "Cặp (2; 3) có thứ tự, đổi thành (3; 2) sẽ sai",
          "en": "Pair (2, 3) is ordered; swapping to (3, 2) fails"
        },
        "badge": "3 + 2 = 5 · 2 − 3 ≠ 1"
      },
      {
        "lesson": "m9-quadratic",
        "tone": "violet",
        "label": {
          "vi": "Hai nghiệm t=2 và t=3 đổi thứ tự liệt kê vẫn đúng",
          "en": "Roots t = 2 and t = 3 stay valid in either order"
        },
        "badge": "t₁ = 2 · t₂ = 3"
      }
    ]
  ],
  "captions": [
    [
      {
        "vi": "Hai ẩn x và y ghép đôi thành đúng một nghiệm chung",
        "en": "Two variables x and y pair up into one shared solution"
      },
      {
        "vi": "Chỉ một ẩn t nhưng có hai giá trị riêng thỏa mãn",
        "en": "One variable t has two separate values that satisfy it"
      }
    ],
    [
      {
        "vi": "Gắn chặt x=2 và y=3 tại một giao điểm",
        "en": "Locks x = 2 and y = 3 at one intersection point"
      },
      {
        "vi": "Mỗi giá trị đứng riêng đều làm t²−5t+6 bằng 0",
        "en": "Each value independently makes t² − 5t + 6 equal 0"
      }
    ]
  ],
  "note": {
    "vi": "Nghiệm của hệ hai phương trình hai ẩn là một cặp số có thứ tự (x; y), biểu diễn bằng một điểm duy nhất trên mặt phẳng tọa độ nên đổi chỗ hai số thường làm hỏng nghiệm. Ngược lại, phương trình bậc hai một ẩn có thể có hai nghiệm độc lập biểu diễn bằng hai điểm trên cùng một trục số, viết số nào trước cũng không đổi kết quả.",
    "en": "A solution to a two-variable linear system is one ordered pair (x, y) shown as a single point on the coordinate plane, so swapping the numbers usually breaks it. By contrast, a one-variable quadratic can have two independent roots shown as two points on a single number line, regardless of listing order."
  },
  "check": {
    "question": {
      "vi": "Hệ phương trình x + y = 7 và x − y = 3 có nghiệm là cặp (5; 2), còn phương trình t² − 7t + 10 = 0 có hai nghiệm 5 và 2. Nếu đổi thứ tự thành (2; 5) thì điều gì xảy ra?",
      "en": "The system x + y = 7 and x − y = 3 has solution (5, 2), while t² − 7t + 10 = 0 has roots 5 and 2. What happens if you swap the order to (2, 5)?"
    },
    "choices": [
      {
        "vi": "(2; 5) vẫn là nghiệm của hệ vì tổng 2 + 5 vẫn bằng 7",
        "en": "(2, 5) still solves the system because 2 + 5 still equals 7"
      },
      {
        "vi": "(2; 5) không còn là nghiệm của hệ, còn 2 và 5 vẫn là hai nghiệm bậc hai",
        "en": "(2, 5) no longer solves the system, while 2 and 5 still solve the quadratic"
      }
    ],
    "correct": 1,
    "why": {
      "vi": "Khi thay x = 2 và y = 5 vào phương trình thứ hai của hệ, ta được 2 − 5 = −3 ≠ 3 nên (2; 5) không phải nghiệm của hệ. Còn với t² − 7t + 10 = 0, cả t = 2 và t = 5 đều làm vế trái bằng 0 nên thứ tự liệt kê không làm đổi hai nghiệm.",
      "en": "Substituting x = 2 and y = 5 into the second equation gives 2 − 5 = −3 ≠ 3, so (2, 5) fails the system. For t² − 7t + 10 = 0, both t = 2 and t = 5 independently make the left side 0 regardless of order."
    }
  },
  "art": {
    "1-0": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  \n  <path d=\"M30 8 V48 M40 8 V48 M50 8 V48 M60 8 V48 M70 8 V48 M20 38 H76 M20 28 H76 M20 18 H76 M20 8 H76\" stroke=\"#e2e8f0\" stroke-width=\"0.9\"/>\n  <line x1=\"14\" y1=\"48\" x2=\"80\" y2=\"48\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  <line x1=\"20\" y1=\"6\" x2=\"20\" y2=\"54\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  \n  <line x1=\"30\" y1=\"8\" x2=\"70\" y2=\"48\" stroke=\"#2563eb\" stroke-width=\"1.9\" stroke-linecap=\"round\"/>\n  \n  <line x1=\"20\" y1=\"38\" x2=\"52\" y2=\"6\" stroke=\"#0d9488\" stroke-width=\"1.9\" stroke-linecap=\"round\"/>\n  \n  <line x1=\"40\" y1=\"18\" x2=\"40\" y2=\"48\" stroke=\"#dc2626\" stroke-width=\"1.1\" stroke-dasharray=\"2.5 2\"/>\n  <line x1=\"20\" y1=\"18\" x2=\"40\" y2=\"18\" stroke=\"#dc2626\" stroke-width=\"1.1\" stroke-dasharray=\"2.5 2\"/>\n  \n  <circle cx=\"40\" cy=\"18\" r=\"3.4\" fill=\"#dc2626\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n  \n  <circle cx=\"50\" cy=\"28\" r=\"2.6\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"1.2\"/>\n  <line x1=\"47.5\" y1=\"25.5\" x2=\"52.5\" y2=\"30.5\" stroke=\"#94a3b8\" stroke-width=\"1.2\"/>\n  <line x1=\"52.5\" y1=\"25.5\" x2=\"47.5\" y2=\"30.5\" stroke=\"#94a3b8\" stroke-width=\"1.2\"/>\n</svg>",
    "1-1": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  \n  <line x1=\"10\" y1=\"36\" x2=\"90\" y2=\"36\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n  <polygon points=\"92,36 87.5,33.5 87.5,38.5\" fill=\"#334155\"/>\n  \n  <path d=\"M14 32 V40 M28 33 V39 M42 32 V40 M56 32 V40 M70 33 V39 M84 32 V40\" stroke=\"#475569\" stroke-width=\"1.3\"/>\n  \n  \n  <path d=\"M28 14 Q49 63.5 70 14\" fill=\"none\" stroke=\"#94a3b8\" stroke-width=\"1.5\" stroke-dasharray=\"3 2\"/>\n  \n  <circle cx=\"42\" cy=\"36\" r=\"3.6\" fill=\"#0d9488\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n  <circle cx=\"56\" cy=\"36\" r=\"3.6\" fill=\"#0d9488\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n  \n  <line x1=\"42\" y1=\"49\" x2=\"42\" y2=\"41.5\" stroke=\"#0d9488\" stroke-width=\"1.4\"/>\n  <line x1=\"56\" y1=\"49\" x2=\"56\" y2=\"41.5\" stroke=\"#0d9488\" stroke-width=\"1.4\"/>\n</svg>"
  }
}
];
