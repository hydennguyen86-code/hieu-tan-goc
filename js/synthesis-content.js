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
},
{
  "id": "s57",
  "grade": 3,
  "course": "cross",
  "title": {
    "vi": "Cốc có nhiều nước hơn có nhất thiết nóng hơn không?",
    "en": "Is a cup with more water necessarily hotter?"
  },
  "rows": [
    [
      {
        "lesson": "m3-measure",
        "tone": "gold",
        "label": {
          "vi": "Cùng rót nước ấm vào hai cốc giống nhau",
          "en": "Pour warm water into two identical cups"
        },
        "badge": "100 mL · 300 mL"
      }
    ],
    [
      {
        "lesson": "m3-measure",
        "tone": "blue",
        "label": {
          "vi": "Cốc A có 100 mL, đo được 40°C",
          "en": "Cup A holds 100 mL and reads 40°C"
        },
        "badge": "100 mL · 40 °C"
      },
      {
        "lesson": "s3-heat",
        "tone": "violet",
        "label": {
          "vi": "Cốc B có 300 mL, vẫn là 40°C",
          "en": "Cup B holds 300 mL and still reads 40°C"
        },
        "badge": "300 mL · 40 °C"
      }
    ],
    [
      {
        "lesson": "s3-heat",
        "tone": "mint",
        "label": {
          "vi": "Lượng nước khác nhau nhưng độ nóng bằng nhau",
          "en": "Different water amounts can have the same temperature"
        },
        "badge": "300 mL > 100 mL · 40 °C = 40 °C"
      }
    ]
  ],
  "captions": [
    [
      {
        "vi": "Đong bằng ca chia vạch mi-li-lít",
        "en": "Measured with a milliliter scale"
      },
      {
        "vi": "Đong lượng nước gấp ba lần cốc A",
        "en": "Poured three times as much water as cup A"
      }
    ],
    [
      {
        "vi": "Mi-li-lít cho biết cốc đựng nhiều hay ít",
        "en": "Milliliters tell how much water is in the cup"
      },
      {
        "vi": "Nhiệt kế cho biết nước nóng đến mức nào",
        "en": "A thermometer tells how hot the water is"
      }
    ]
  ],
  "note": {
    "vi": "Mi-li-lít (mL) dùng để đo lượng chất lỏng, còn độ C (°C) trên nhiệt kế dùng để đo mức độ nóng hay lạnh. Hai cốc đựng lượng nước khác nhau vẫn có thể có cùng nhiệt độ nếu cùng lấy từ một nguồn nước ấm.",
    "en": "Milliliters (mL) measure how much liquid there is, while degrees Celsius (°C) on a thermometer measure how hot or cold it is. Two cups with different amounts of water can still have the exact same temperature."
  },
  "check": {
    "question": {
      "vi": "Hai ca nước đặt cạnh nhau, ca thứ nhất đầy hơn ca thứ hai. Muốn biết ca nào nóng hơn, con cần làm gì?",
      "en": "Two pitchers of water sit side by side, and the first one is fuller than the second. What must you do to know which one is hotter?"
    },
    "choices": [
      {
        "vi": "Dùng nhiệt kế đo nhiệt độ nước trong cả hai ca",
        "en": "Use a thermometer to measure the temperature in both pitchers"
      },
      {
        "vi": "Nhìn mực nước cao hơn rồi chọn ca đầy hơn",
        "en": "Look at the higher water level and pick the fuller pitcher"
      }
    ],
    "correct": 0,
    "why": {
      "vi": "Mực nước cao hơn chỉ cho biết lượng nước nhiều hơn (mL), không cho biết nước nóng hơn hay nguội hơn. Chỉ khi đo bằng nhiệt kế (°C) mới so sánh được độ nóng của hai ca nước.",
      "en": "A higher water level only shows a larger volume (mL), not a higher temperature. Only measuring with a thermometer (°C) tells which pitcher is hotter."
    }
  },
  "art": {
    "1-0": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  <rect x=\"2\" y=\"2\" width=\"96\" height=\"56\" rx=\"6\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1.2\"/>\n  \n  <rect x=\"16\" y=\"38\" width=\"36\" height=\"12\" rx=\"1.5\" fill=\"#60A5FA\" fill-opacity=\"0.75\"/>\n  <path d=\"M15 12 L15 50 Q15 52 17 52 L51 52 Q53 52 53 50 L53 12\" fill=\"none\" stroke=\"#1E293B\" stroke-width=\"2\" stroke-linecap=\"round\"/>\n  \n  <line x1=\"15\" y1=\"38\" x2=\"23\" y2=\"38\" stroke=\"#1E293B\" stroke-width=\"1.6\"/>\n  <line x1=\"15\" y1=\"26\" x2=\"21\" y2=\"26\" stroke=\"#64748B\" stroke-width=\"1.2\"/>\n  <line x1=\"15\" y1=\"14\" x2=\"23\" y2=\"14\" stroke=\"#64748B\" stroke-width=\"1.2\"/>\n  \n  <circle cx=\"11\" cy=\"38\" r=\"2.2\" fill=\"#2563EB\"/>\n  \n  <rect x=\"70\" y=\"9\" width=\"8\" height=\"34\" rx=\"4\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.6\"/>\n  <circle cx=\"74\" cy=\"46\" r=\"5.5\" fill=\"#EF4444\" stroke=\"#1E293B\" stroke-width=\"1.6\"/>\n  <rect x=\"72\" y=\"24\" width=\"4\" height=\"20\" rx=\"1.5\" fill=\"#EF4444\"/>\n  \n  <line x1=\"78\" y1=\"14\" x2=\"83\" y2=\"14\" stroke=\"#64748B\" stroke-width=\"1.2\"/>\n  <line x1=\"78\" y1=\"24\" x2=\"86\" y2=\"24\" stroke=\"#DC2626\" stroke-width=\"1.8\"/>\n  <line x1=\"78\" y1=\"34\" x2=\"83\" y2=\"34\" stroke=\"#64748B\" stroke-width=\"1.2\"/>\n  \n  <line x1=\"62\" y1=\"24\" x2=\"70\" y2=\"24\" stroke=\"#DC2626\" stroke-width=\"1.4\" stroke-dasharray=\"2 1.5\"/>\n  <polygon points=\"88,24 93,21.5 93,26.5\" fill=\"#DC2626\"/>\n</svg>",
    "1-1": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  <rect x=\"2\" y=\"2\" width=\"96\" height=\"56\" rx=\"6\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1.2\"/>\n  \n  <rect x=\"16\" y=\"14\" width=\"36\" height=\"36\" rx=\"1.5\" fill=\"#60A5FA\" fill-opacity=\"0.75\"/>\n  <path d=\"M15 12 L15 50 Q15 52 17 52 L51 52 Q53 52 53 50 L53 12\" fill=\"none\" stroke=\"#1E293B\" stroke-width=\"2\" stroke-linecap=\"round\"/>\n  \n  <line x1=\"15\" y1=\"38\" x2=\"21\" y2=\"38\" stroke=\"#1E293B\" stroke-width=\"1.2\"/>\n  <line x1=\"15\" y1=\"26\" x2=\"21\" y2=\"26\" stroke=\"#1E293B\" stroke-width=\"1.2\"/>\n  <line x1=\"15\" y1=\"14\" x2=\"23\" y2=\"14\" stroke=\"#1E293B\" stroke-width=\"1.6\"/>\n  \n  <circle cx=\"11\" cy=\"38\" r=\"2.2\" fill=\"#2563EB\"/>\n  <circle cx=\"11\" cy=\"26\" r=\"2.2\" fill=\"#2563EB\"/>\n  <circle cx=\"11\" cy=\"14\" r=\"2.2\" fill=\"#2563EB\"/>\n  \n  <rect x=\"70\" y=\"9\" width=\"8\" height=\"34\" rx=\"4\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.6\"/>\n  <circle cx=\"74\" cy=\"46\" r=\"5.5\" fill=\"#EF4444\" stroke=\"#1E293B\" stroke-width=\"1.6\"/>\n  <rect x=\"72\" y=\"24\" width=\"4\" height=\"20\" rx=\"1.5\" fill=\"#EF4444\"/>\n  \n  <line x1=\"78\" y1=\"14\" x2=\"83\" y2=\"14\" stroke=\"#64748B\" stroke-width=\"1.2\"/>\n  <line x1=\"78\" y1=\"24\" x2=\"86\" y2=\"24\" stroke=\"#DC2626\" stroke-width=\"1.8\"/>\n  <line x1=\"78\" y1=\"34\" x2=\"83\" y2=\"34\" stroke=\"#64748B\" stroke-width=\"1.2\"/>\n  \n  <line x1=\"62\" y1=\"24\" x2=\"70\" y2=\"24\" stroke=\"#DC2626\" stroke-width=\"1.4\" stroke-dasharray=\"2 1.5\"/>\n  <polygon points=\"88,24 93,21.5 93,26.5\" fill=\"#DC2626\"/>\n</svg>"
  }
},
{
  "id": "s58",
  "grade": 3,
  "course": "toan3",
  "title": {
    "vi": "Vì sao đôi khi phải viết chữ số 0 ở giữa thương?",
    "en": "Why must we sometimes write a 0 in the middle of a quotient?"
  },
  "rows": [
    [
      {
        "lesson": "m3-numbers-100000",
        "tone": "gold",
        "label": {
          "vi": "Chia đều 24 128 cho 4 theo từng hàng",
          "en": "Divide 24,128 by 4 one place at a time"
        },
        "badge": "24 128 : 4"
      }
    ],
    [
      {
        "lesson": "m3-muldiv-100000",
        "tone": "blue",
        "label": {
          "vi": "Hạ 1 trăm chia 4 được 0 trăm",
          "en": "Bring down 1 hundred, 1 divided by 4 gives 0"
        },
        "badge": "1 < 4 → viết 0"
      },
      {
        "lesson": "m3-numbers-100000",
        "tone": "violet",
        "label": {
          "vi": "Đổi 1 trăm thành 10 chục rồi chia",
          "en": "Regroup 1 hundred into 10 tens and divide"
        },
        "badge": "12 chục : 4 = 3 chục"
      }
    ],
    [
      {
        "lesson": "m3-muldiv-100000",
        "tone": "mint",
        "label": {
          "vi": "Viết 0 giữ đúng hàng, thương là 6 032",
          "en": "Zero holds the place, so the quotient is 6,032"
        },
        "badge": "6 032 × 4 = 24 128"
      }
    ]
  ],
  "captions": [
    [
      {
        "vi": "Chia xong 24 nghìn, còn 1 thẻ trăm",
        "en": "After 24 thousands, 1 hundred remains"
      },
      {
        "vi": "Không đủ 4 thẻ trăm chia đều bốn nhóm",
        "en": "Not enough hundreds for 4 equal groups"
      }
    ],
    [
      {
        "vi": "Ghi 0 ở cột trăm để giữ hàng",
        "en": "Record 0 in hundreds to keep place value"
      },
      {
        "vi": "Thử nhân ngược để kiểm tra lại thương",
        "en": "Multiply back to check the quotient"
      }
    ]
  ],
  "note": {
    "vi": "Sau khi chia 24 nghìn cho 4, còn 128. Một trăm không đủ chia cho 4 nhóm mỗi nhóm một trăm. Ghi 0 ở hàng trăm, đổi 1 trăm và 2 chục thành 12 chục rồi chia tiếp.",
    "en": "After sharing 24 thousand among 4 groups, 128 remains. One hundred cannot give each group a whole hundred. Write 0 in the hundreds place, regroup 1 hundred and 2 tens as 12 tens, and continue."
  },
  "check": {
    "question": {
      "vi": "Một bạn tính 16 124 : 4 và viết kết quả là 431. Làm sao nhận ra ngay thương này sai mà chưa cần đặt tính lại?",
      "en": "A student computes 16,124 ÷ 4 and writes 431. How can you spot immediately that this quotient is wrong without redoing the long division?"
    },
    "choices": [
      {
        "vi": "Nhìn chữ số cuối là 1 nên đoán phép chia có dư",
        "en": "Look at the last digit 1 and guess there is a remainder"
      },
      {
        "vi": "Ước lượng 431 × 4 chỉ hơn 1 600, nhỏ hơn nhiều 16 124",
        "en": "Estimate 431 × 4 is just over 1,600, far below 16,124"
      }
    ],
    "correct": 1,
    "why": {
      "vi": "Nhân ngược 431 × 4 = 1 724, nhỏ hơn 16 124 gần 10 lần vì bạn đã quên viết chữ số 0 ở hàng trăm. Thương đúng phải là 4 031 vì 4 031 × 4 = 16 124.",
      "en": "Multiplying back gives 431 × 4 = 1,724, almost ten times smaller than 16,124 because the 0 in the hundreds place was skipped. The true quotient is 4,031 since 4,031 × 4 = 16,124."
    }
  },
  "art": {
    "1-0": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  <rect x=\"2\" y=\"2\" width=\"96\" height=\"56\" rx=\"6\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1.2\"/>\n  \n  <rect x=\"8\" y=\"18\" width=\"16\" height=\"16\" rx=\"2\" fill=\"#60A5FA\" stroke=\"#1D4ED8\" stroke-width=\"1.6\"/>\n  <line x1=\"13.3\" y1=\"18\" x2=\"13.3\" y2=\"34\" stroke=\"#1D4ED8\" stroke-width=\"0.7\" stroke-opacity=\"0.5\"/>\n  <line x1=\"18.6\" y1=\"18\" x2=\"18.6\" y2=\"34\" stroke=\"#1D4ED8\" stroke-width=\"0.7\" stroke-opacity=\"0.5\"/>\n  <line x1=\"8\" y1=\"23.3\" x2=\"24\" y2=\"23.3\" stroke=\"#1D4ED8\" stroke-width=\"0.7\" stroke-opacity=\"0.5\"/>\n  <line x1=\"8\" y1=\"28.6\" x2=\"24\" y2=\"28.6\" stroke=\"#1D4ED8\" stroke-width=\"0.7\" stroke-opacity=\"0.5\"/>\n  \n  <line x1=\"27\" y1=\"26\" x2=\"43\" y2=\"26\" stroke=\"#EF4444\" stroke-width=\"1.6\" stroke-dasharray=\"2.5 2\"/>\n  <line x1=\"33\" y1=\"22\" x2=\"39\" y2=\"30\" stroke=\"#EF4444\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n  <line x1=\"39\" y1=\"22\" x2=\"33\" y2=\"30\" stroke=\"#EF4444\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n  \n  <rect x=\"47\" y=\"8\" width=\"21\" height=\"15\" rx=\"2.5\" fill=\"#FFFFFF\" stroke=\"#64748B\" stroke-width=\"1.3\"/>\n  <rect x=\"72\" y=\"8\" width=\"21\" height=\"15\" rx=\"2.5\" fill=\"#FFFFFF\" stroke=\"#64748B\" stroke-width=\"1.3\"/>\n  <rect x=\"47\" y=\"27\" width=\"21\" height=\"15\" rx=\"2.5\" fill=\"#FFFFFF\" stroke=\"#64748B\" stroke-width=\"1.3\"/>\n  <rect x=\"72\" y=\"27\" width=\"21\" height=\"15\" rx=\"2.5\" fill=\"#FFFFFF\" stroke=\"#64748B\" stroke-width=\"1.3\"/>\n  \n  <circle cx=\"57.5\" cy=\"15.5\" r=\"4\" fill=\"none\" stroke=\"#EF4444\" stroke-width=\"1.6\" stroke-dasharray=\"2 1.5\"/>\n  <circle cx=\"82.5\" cy=\"15.5\" r=\"4\" fill=\"none\" stroke=\"#EF4444\" stroke-width=\"1.6\" stroke-dasharray=\"2 1.5\"/>\n  <circle cx=\"57.5\" cy=\"34.5\" r=\"4\" fill=\"none\" stroke=\"#EF4444\" stroke-width=\"1.6\" stroke-dasharray=\"2 1.5\"/>\n  <circle cx=\"82.5\" cy=\"34.5\" r=\"4\" fill=\"none\" stroke=\"#EF4444\" stroke-width=\"1.6\" stroke-dasharray=\"2 1.5\"/>\n  \n  <rect x=\"10\" y=\"46\" width=\"18\" height=\"8\" rx=\"1.5\" fill=\"#F59E0B\" stroke=\"#B45309\" stroke-width=\"1.2\"/>\n  <rect x=\"31\" y=\"46\" width=\"18\" height=\"8\" rx=\"1.5\" fill=\"#FEE2E2\" stroke=\"#DC2626\" stroke-width=\"1.5\"/>\n  <circle cx=\"40\" cy=\"50\" r=\"2.4\" fill=\"none\" stroke=\"#DC2626\" stroke-width=\"1.5\"/>\n  <rect x=\"52\" y=\"46\" width=\"18\" height=\"8\" rx=\"1.5\" fill=\"#E2E8F0\" stroke=\"#94A3B8\" stroke-width=\"1.1\"/>\n  <rect x=\"73\" y=\"46\" width=\"18\" height=\"8\" rx=\"1.5\" fill=\"#E2E8F0\" stroke=\"#94A3B8\" stroke-width=\"1.1\"/>\n</svg>",
    "1-1": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  <rect x=\"2\" y=\"2\" width=\"96\" height=\"56\" rx=\"6\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1.2\"/>\n  \n  <g fill=\"#60A5FA\" stroke=\"#1D4ED8\" stroke-width=\"0.6\">\n    <rect x=\"7\" y=\"10\" width=\"2.2\" height=\"14\" rx=\"0.5\"/>\n    <rect x=\"10.2\" y=\"10\" width=\"2.2\" height=\"14\" rx=\"0.5\"/>\n    <rect x=\"13.4\" y=\"10\" width=\"2.2\" height=\"14\" rx=\"0.5\"/>\n    <rect x=\"16.6\" y=\"10\" width=\"2.2\" height=\"14\" rx=\"0.5\"/>\n    <rect x=\"19.8\" y=\"10\" width=\"2.2\" height=\"14\" rx=\"0.5\"/>\n    <rect x=\"7\" y=\"26\" width=\"2.2\" height=\"14\" rx=\"0.5\"/>\n    <rect x=\"10.2\" y=\"26\" width=\"2.2\" height=\"14\" rx=\"0.5\"/>\n    <rect x=\"13.4\" y=\"26\" width=\"2.2\" height=\"14\" rx=\"0.5\"/>\n    <rect x=\"16.6\" y=\"26\" width=\"2.2\" height=\"14\" rx=\"0.5\"/>\n    <rect x=\"19.8\" y=\"26\" width=\"2.2\" height=\"14\" rx=\"0.5\"/>\n  </g>\n  <g fill=\"#A78BFA\" stroke=\"#6D28D9\" stroke-width=\"0.6\">\n    <rect x=\"24\" y=\"26\" width=\"2.2\" height=\"14\" rx=\"0.5\"/>\n    <rect x=\"27.2\" y=\"26\" width=\"2.2\" height=\"14\" rx=\"0.5\"/>\n  </g>\n  \n  <line x1=\"32\" y1=\"25\" x2=\"43\" y2=\"25\" stroke=\"#059669\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n  <polygon points=\"45,25 40.5,22.2 40.5,27.8\" fill=\"#059669\"/>\n  \n  <rect x=\"47\" y=\"8\" width=\"21\" height=\"15\" rx=\"2.5\" fill=\"#FFFFFF\" stroke=\"#059669\" stroke-width=\"1.3\"/>\n  <rect x=\"72\" y=\"8\" width=\"21\" height=\"15\" rx=\"2.5\" fill=\"#FFFFFF\" stroke=\"#059669\" stroke-width=\"1.3\"/>\n  <rect x=\"47\" y=\"27\" width=\"21\" height=\"15\" rx=\"2.5\" fill=\"#FFFFFF\" stroke=\"#059669\" stroke-width=\"1.3\"/>\n  <rect x=\"72\" y=\"27\" width=\"21\" height=\"15\" rx=\"2.5\" fill=\"#FFFFFF\" stroke=\"#059669\" stroke-width=\"1.3\"/>\n  <g fill=\"#7C3AED\">\n    <rect x=\"52\" y=\"10.5\" width=\"2.6\" height=\"10\" rx=\"0.6\"/>\n    <rect x=\"56.2\" y=\"10.5\" width=\"2.6\" height=\"10\" rx=\"0.6\"/>\n    <rect x=\"60.4\" y=\"10.5\" width=\"2.6\" height=\"10\" rx=\"0.6\"/>\n    <rect x=\"77\" y=\"10.5\" width=\"2.6\" height=\"10\" rx=\"0.6\"/>\n    <rect x=\"81.2\" y=\"10.5\" width=\"2.6\" height=\"10\" rx=\"0.6\"/>\n    <rect x=\"85.4\" y=\"10.5\" width=\"2.6\" height=\"10\" rx=\"0.6\"/>\n    <rect x=\"52\" y=\"29.5\" width=\"2.6\" height=\"10\" rx=\"0.6\"/>\n    <rect x=\"56.2\" y=\"29.5\" width=\"2.6\" height=\"10\" rx=\"0.6\"/>\n    <rect x=\"60.4\" y=\"29.5\" width=\"2.6\" height=\"10\" rx=\"0.6\"/>\n    <rect x=\"77\" y=\"29.5\" width=\"2.6\" height=\"10\" rx=\"0.6\"/>\n    <rect x=\"81.2\" y=\"29.5\" width=\"2.6\" height=\"10\" rx=\"0.6\"/>\n    <rect x=\"85.4\" y=\"29.5\" width=\"2.6\" height=\"10\" rx=\"0.6\"/>\n  </g>\n  \n  <rect x=\"10\" y=\"46\" width=\"18\" height=\"8\" rx=\"1.5\" fill=\"#F59E0B\" stroke=\"#B45309\" stroke-width=\"1.2\"/>\n  <rect x=\"31\" y=\"46\" width=\"18\" height=\"8\" rx=\"1.5\" fill=\"#FEE2E2\" stroke=\"#DC2626\" stroke-width=\"1.4\"/>\n  <circle cx=\"40\" cy=\"50\" r=\"2.4\" fill=\"none\" stroke=\"#DC2626\" stroke-width=\"1.4\"/>\n  <rect x=\"52\" y=\"46\" width=\"18\" height=\"8\" rx=\"1.5\" fill=\"#DDD6FE\" stroke=\"#6D28D9\" stroke-width=\"1.2\"/>\n  <rect x=\"73\" y=\"46\" width=\"18\" height=\"8\" rx=\"1.5\" fill=\"#A7F3D0\" stroke=\"#059669\" stroke-width=\"1.2\"/>\n</svg>"
  }
},
{
  "id": "s59",
  "grade": 3,
  "course": "toan3",
  "title": {
    "vi": "Hai nửa có cùng số ô vuông có nhất thiết gấp khớp nhau không?",
    "en": "Do two halves with the same number of grid squares always fold to match?"
  },
  "rows": [
    [
      {
        "lesson": "m3-shapes-make",
        "tone": "gold",
        "label": {
          "vi": "Hai hình ghép đều có 4 ô mỗi nửa",
          "en": "Both grid shapes have 4 squares on each half"
        },
        "badge": "4 ô | 4 ô"
      }
    ],
    [
      {
        "lesson": "m3-symmetry",
        "tone": "blue",
        "label": {
          "vi": "Hình A gấp dọc trục, mọi ô chồng khít",
          "en": "Shape A folds along the axis with every square matching"
        },
        "badge": "Khớp 4/4 ô"
      },
      {
        "lesson": "m3-shapes-make",
        "tone": "violet",
        "label": {
          "vi": "Hình B gấp dọc trục, hai ô bị lệch",
          "en": "Shape B folds along the axis with two squares misaligned"
        },
        "badge": "Lệch vị trí ô"
      }
    ],
    [
      {
        "lesson": "m3-symmetry",
        "tone": "mint",
        "label": {
          "vi": "Bằng số ô chưa đủ, phải đúng vị trí",
          "en": "Equal square counts are not enough without matching positions"
        },
        "badge": "Đối xứng = khớp vị trí"
      }
    ]
  ],
  "captions": [
    [
      {
        "vi": "Mỗi ô bên trái có ô soi gương",
        "en": "Every left square has a mirror square across the fold"
      },
      {
        "vi": "Đếm vẫn đủ 4 ô nhưng đặt lệch hàng",
        "en": "Still 4 squares on each side, but placed in different rows"
      }
    ],
    [
      {
        "vi": "Hai nửa chồng khít nên hình có đối xứng",
        "en": "Matching halves mean the shape is symmetric"
      },
      {
        "vi": "Hai nửa không chồng khít nên chưa đối xứng",
        "en": "Mismatched halves mean the fold is not a symmetry axis"
      }
    ]
  ],
  "note": {
    "vi": "Hai nửa có cùng số ô vuông chỉ chứng tỏ diện tích hai bên bằng nhau. Để một đường gấp là trục đối xứng, khi gấp đôi theo đường đó, từng ô vuông bên này phải chồng khít đúng vị trí từng ô vuông bên kia.",
    "en": "Having the same number of grid squares on both sides only means the two halves have equal area. For a fold line to be an axis of symmetry, every square on one side must land exactly on top of a matching square on the other side."
  },
  "check": {
    "question": {
      "vi": "Một hình trên giấy ô vuông có đường gấp chia thành hai nửa đều gồm 6 ô vuông. Ta có kết luận ngay đường gấp đó là trục đối xứng không?",
      "en": "A fold line divides a grid shape into two halves of 6 squares each. Can we conclude right away that this fold line is an axis of symmetry?"
    },
    "choices": [
      {
        "vi": "Có, vì hai nửa có số ô vuông bằng nhau",
        "en": "Yes, because both halves have the same number of squares"
      },
      {
        "vi": "Chưa, vì còn phải kiểm tra các ô có gấp khớp nhau không",
        "en": "Not yet, because we must check whether the squares fold to match"
      }
    ],
    "correct": 1,
    "why": {
      "vi": "Hai nửa có cùng 6 ô vuông vẫn có thể đặt lệch hàng hoặc lệch cột nên khi gấp lại không chồng khít. Muốn kết luận đối xứng, phải kiểm tra vị trí đối chiếu của từng ô qua đường gấp.",
      "en": "Two halves of 6 squares can still sit in mismatched rows or columns and fail to overlap when folded. Symmetry requires checking each square's mirror position across the fold."
    }
  },
  "art": {
    "1-0": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  <rect x=\"2\" y=\"2\" width=\"96\" height=\"56\" rx=\"6\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1.2\"/>\n  \n  <g stroke=\"#CBD5E1\" stroke-width=\"0.8\" fill=\"none\">\n    <rect x=\"17\" y=\"8\" width=\"66\" height=\"44\"/>\n    <line x1=\"28\" y1=\"8\" x2=\"28\" y2=\"52\"/>\n    <line x1=\"39\" y1=\"8\" x2=\"39\" y2=\"52\"/>\n    <line x1=\"61\" y1=\"8\" x2=\"61\" y2=\"52\"/>\n    <line x1=\"72\" y1=\"8\" x2=\"72\" y2=\"52\"/>\n    <line x1=\"17\" y1=\"19\" x2=\"83\" y2=\"19\"/>\n    <line x1=\"17\" y1=\"30\" x2=\"83\" y2=\"30\"/>\n    <line x1=\"17\" y1=\"41\" x2=\"83\" y2=\"41\"/>\n  </g>\n  \n  <g fill=\"#60A5FA\" stroke=\"#1D4ED8\" stroke-width=\"1.2\">\n    <rect x=\"28\" y=\"8\" width=\"11\" height=\"11\"/>\n    <rect x=\"39\" y=\"8\" width=\"11\" height=\"11\"/>\n    <rect x=\"39\" y=\"19\" width=\"11\" height=\"11\"/>\n    <rect x=\"39\" y=\"30\" width=\"11\" height=\"11\"/>\n  </g>\n  \n  <g fill=\"#34D399\" stroke=\"#047857\" stroke-width=\"1.2\">\n    <rect x=\"50\" y=\"8\" width=\"11\" height=\"11\"/>\n    <rect x=\"61\" y=\"8\" width=\"11\" height=\"11\"/>\n    <rect x=\"50\" y=\"19\" width=\"11\" height=\"11\"/>\n    <rect x=\"50\" y=\"30\" width=\"11\" height=\"11\"/>\n  </g>\n  \n  <line x1=\"50\" y1=\"4\" x2=\"50\" y2=\"56\" stroke=\"#DC2626\" stroke-width=\"1.8\" stroke-dasharray=\"3 2\"/>\n  \n  <path d=\"M33.5 13.5 Q50 3 66.5 13.5\" fill=\"none\" stroke=\"#059669\" stroke-width=\"1.4\"/>\n  <circle cx=\"33.5\" cy=\"13.5\" r=\"2\" fill=\"#1D4ED8\"/>\n  <circle cx=\"66.5\" cy=\"13.5\" r=\"2\" fill=\"#047857\"/>\n</svg>",
    "1-1": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  <rect x=\"2\" y=\"2\" width=\"96\" height=\"56\" rx=\"6\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1.2\"/>\n  \n  <g stroke=\"#CBD5E1\" stroke-width=\"0.8\" fill=\"none\">\n    <rect x=\"17\" y=\"8\" width=\"66\" height=\"44\"/>\n    <line x1=\"28\" y1=\"8\" x2=\"28\" y2=\"52\"/>\n    <line x1=\"39\" y1=\"8\" x2=\"39\" y2=\"52\"/>\n    <line x1=\"61\" y1=\"8\" x2=\"61\" y2=\"52\"/>\n    <line x1=\"72\" y1=\"8\" x2=\"72\" y2=\"52\"/>\n    <line x1=\"17\" y1=\"19\" x2=\"83\" y2=\"19\"/>\n    <line x1=\"17\" y1=\"30\" x2=\"83\" y2=\"30\"/>\n    <line x1=\"17\" y1=\"41\" x2=\"83\" y2=\"41\"/>\n  </g>\n  \n  <g fill=\"#60A5FA\" stroke=\"#1D4ED8\" stroke-width=\"1.2\">\n    <rect x=\"28\" y=\"8\" width=\"11\" height=\"11\"/>\n    <rect x=\"39\" y=\"8\" width=\"11\" height=\"11\"/>\n    <rect x=\"39\" y=\"19\" width=\"11\" height=\"11\"/>\n    <rect x=\"39\" y=\"30\" width=\"11\" height=\"11\"/>\n  </g>\n  \n  <g fill=\"#A78BFA\" stroke=\"#6D28D9\" stroke-width=\"1.2\">\n    <rect x=\"50\" y=\"19\" width=\"11\" height=\"11\"/>\n    <rect x=\"50\" y=\"30\" width=\"11\" height=\"11\"/>\n    <rect x=\"50\" y=\"41\" width=\"11\" height=\"11\"/>\n    <rect x=\"61\" y=\"41\" width=\"11\" height=\"11\"/>\n  </g>\n  \n  <rect x=\"50.8\" y=\"8.8\" width=\"9.4\" height=\"9.4\" fill=\"none\" stroke=\"#EF4444\" stroke-width=\"1.4\" stroke-dasharray=\"2 1.5\"/>\n  <rect x=\"61.8\" y=\"8.8\" width=\"9.4\" height=\"9.4\" fill=\"none\" stroke=\"#EF4444\" stroke-width=\"1.4\" stroke-dasharray=\"2 1.5\"/>\n  \n  <line x1=\"53\" y1=\"44\" x2=\"58\" y2=\"49\" stroke=\"#DC2626\" stroke-width=\"1.6\" stroke-linecap=\"round\"/>\n  <line x1=\"58\" y1=\"44\" x2=\"53\" y2=\"49\" stroke=\"#DC2626\" stroke-width=\"1.6\" stroke-linecap=\"round\"/>\n  <line x1=\"64\" y1=\"44\" x2=\"69\" y2=\"49\" stroke=\"#DC2626\" stroke-width=\"1.6\" stroke-linecap=\"round\"/>\n  <line x1=\"69\" y1=\"44\" x2=\"64\" y2=\"49\" stroke=\"#DC2626\" stroke-width=\"1.6\" stroke-linecap=\"round\"/>\n  \n  <line x1=\"50\" y1=\"4\" x2=\"50\" y2=\"56\" stroke=\"#DC2626\" stroke-width=\"1.8\" stroke-dasharray=\"3 2\"/>\n</svg>"
  }
},
{
  "id": "s60",
  "grade": 3,
  "course": "toan3",
  "title": {
    "vi": "Một thời điểm có thể viết theo mấy cách và khác gì khoảng thời gian?",
    "en": "How can one time be written in different ways, and how does it differ from elapsed time?"
  },
  "rows": [
    [
      {
        "lesson": "m3-roman",
        "tone": "gold",
        "label": {
          "vi": "Cùng mốc 11 giờ có thể ghi là XI",
          "en": "The 11 o'clock mark can also be written as XI"
        },
        "badge": "XI = 11 giờ"
      }
    ],
    [
      {
        "lesson": "m3-roman",
        "tone": "blue",
        "label": {
          "vi": "Kim chỉ XI và II là hai mốc giờ",
          "en": "Hands at XI and II mark two moments in time"
        },
        "badge": "XI = 11:00 · II = 2:00"
      },
      {
        "lesson": "m3-clock",
        "tone": "violet",
        "label": {
          "vi": "Từ XI qua XII đến II là 3 giờ",
          "en": "From XI past XII to II is 3 hours"
        },
        "badge": "11 → 12 → 1 → 2"
      }
    ],
    [
      {
        "lesson": "m3-clock",
        "tone": "mint",
        "label": {
          "vi": "Mốc kết thúc II khác khoảng 3 giờ",
          "en": "The ending mark II differs from the 3-hour span"
        },
        "badge": "Mốc II ≠ 3 giờ"
      }
    ]
  ],
  "captions": [
    [
      {
        "vi": "Mỗi kí hiệu La Mã ứng một mốc giờ",
        "en": "Each Roman numeral matches one hour mark"
      },
      {
        "vi": "Đếm từng bước giờ khi kim qua mốc XII",
        "en": "Count each hour step as the hand passes XII"
      }
    ],
    [
      {
        "vi": "Mốc giờ trả lời câu hỏi mấy giờ",
        "en": "A clock mark answers what time it is"
      },
      {
        "vi": "Khoảng thời gian trả lời câu hỏi bao lâu",
        "en": "Elapsed time answers how long it lasted"
      }
    ]
  ],
  "note": {
    "vi": "Trên mặt đồng hồ số La Mã (I đến XII), XI là 11 giờ và II là 2 giờ. Khi khoảng thời gian đi qua mốc XII, ta đếm từng giờ nối tiếp (11 → 12 → 1 → 2 được 3 giờ), chứ không đọc mốc kết thúc II hay lấy 11 trừ 2.",
    "en": "On a Roman numeral clock (I to XII), XI is 11 o'clock and II is 2 o'clock. When an interval crosses XII, count each hour forward (11 → 12 → 1 → 2 gives 3 hours) rather than reading the ending mark II or subtracting 11 − 2."
  },
  "check": {
    "question": {
      "vi": "Một buổi ngoại khóa bắt đầu lúc kim giờ chỉ số X buổi sáng và kết thúc lúc kim giờ chỉ số I buổi chiều. Buổi ngoại khóa kéo dài mấy giờ?",
      "en": "A field trip starts when the hour hand points to X in the morning and ends when it points to I in the afternoon. How many hours did it last?"
    },
    "choices": [
      {
        "vi": "3 giờ, vì đếm qua mốc XII từ 10 giờ đến 1 giờ chiều",
        "en": "3 hours, counting past XII from 10 o'clock to 1 p.m."
      },
      {
        "vi": "9 giờ, vì lấy mốc 10 giờ trừ đi mốc 1 giờ",
        "en": "9 hours, by subtracting 1 o'clock from 10 o'clock"
      }
    ],
    "correct": 0,
    "why": {
      "vi": "Số X là 10 giờ sáng và số I buổi chiều là 1 giờ chiều. Đếm qua mốc XII gồm từ 10 đến 11 (1 giờ), 11 đến 12 (2 giờ), 12 đến 1 (3 giờ). Lấy 10 trừ 1 là sai vì thời gian đi xuôi qua 12 giờ.",
      "en": "X is 10 a.m. and afternoon I is 1 p.m. Counting forward past XII gives 10→11, 11→12, and 12→1, totaling 3 hours. Subtracting 10 − 1 ignores crossing 12 o'clock."
    }
  },
  "art": {
    "1-0": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  <rect x=\"2\" y=\"2\" width=\"96\" height=\"56\" rx=\"6\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1.2\"/>\n  \n  <circle cx=\"50\" cy=\"30\" r=\"23\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"2\"/>\n  \n  <line x1=\"50\" y1=\"8\" x2=\"50\" y2=\"12.5\" stroke=\"#1E293B\" stroke-width=\"2\" stroke-linecap=\"round\"/>\n  <line x1=\"72\" y1=\"30\" x2=\"67.5\" y2=\"30\" stroke=\"#1E293B\" stroke-width=\"2\" stroke-linecap=\"round\"/>\n  <line x1=\"50\" y1=\"52\" x2=\"50\" y2=\"47.5\" stroke=\"#1E293B\" stroke-width=\"2\" stroke-linecap=\"round\"/>\n  <line x1=\"28\" y1=\"30\" x2=\"32.5\" y2=\"30\" stroke=\"#1E293B\" stroke-width=\"2\" stroke-linecap=\"round\"/>\n  \n  <circle cx=\"60\" cy=\"12.7\" r=\"1.2\" fill=\"#64748B\"/>\n  <circle cx=\"67.3\" cy=\"20\" r=\"1.2\" fill=\"#64748B\"/>\n  <circle cx=\"67.3\" cy=\"40\" r=\"1.2\" fill=\"#64748B\"/>\n  <circle cx=\"60\" cy=\"47.3\" r=\"1.2\" fill=\"#64748B\"/>\n  <circle cx=\"40\" cy=\"47.3\" r=\"1.2\" fill=\"#64748B\"/>\n  <circle cx=\"32.7\" cy=\"40\" r=\"1.2\" fill=\"#64748B\"/>\n  <circle cx=\"32.7\" cy=\"20\" r=\"1.2\" fill=\"#64748B\"/>\n  \n  <circle cx=\"40\" cy=\"12.7\" r=\"3.2\" fill=\"#2563EB\" stroke=\"#FFFFFF\" stroke-width=\"1\"/>\n  \n  <line x1=\"50\" y1=\"30\" x2=\"50\" y2=\"13\" stroke=\"#64748B\" stroke-width=\"1.6\" stroke-linecap=\"round\"/>\n  \n  <line x1=\"50\" y1=\"30\" x2=\"43.5\" y2=\"18.7\" stroke=\"#2563EB\" stroke-width=\"2.6\" stroke-linecap=\"round\"/>\n  <circle cx=\"50\" cy=\"30\" r=\"2.2\" fill=\"#1E293B\"/>\n</svg>",
    "1-1": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  <rect x=\"2\" y=\"2\" width=\"96\" height=\"56\" rx=\"6\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1.2\"/>\n  \n  <circle cx=\"50\" cy=\"30\" r=\"23\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"2\"/>\n  \n  <path d=\"M50 30 L40 12.7 A20 20 0 0 1 67.3 20 Z\" fill=\"#34D399\" fill-opacity=\"0.35\"/>\n  \n  <path d=\"M40 12.7 A20 20 0 0 1 67.3 20\" fill=\"none\" stroke=\"#059669\" stroke-width=\"2.4\" stroke-linecap=\"round\"/>\n  \n  <line x1=\"50\" y1=\"8\" x2=\"50\" y2=\"12.5\" stroke=\"#1E293B\" stroke-width=\"2\" stroke-linecap=\"round\"/>\n  <line x1=\"72\" y1=\"30\" x2=\"67.5\" y2=\"30\" stroke=\"#1E293B\" stroke-width=\"2\" stroke-linecap=\"round\"/>\n  <line x1=\"50\" y1=\"52\" x2=\"50\" y2=\"47.5\" stroke=\"#1E293B\" stroke-width=\"2\" stroke-linecap=\"round\"/>\n  <line x1=\"28\" y1=\"30\" x2=\"32.5\" y2=\"30\" stroke=\"#1E293B\" stroke-width=\"2\" stroke-linecap=\"round\"/>\n  \n  <circle cx=\"67.3\" cy=\"40\" r=\"1.2\" fill=\"#64748B\"/>\n  <circle cx=\"60\" cy=\"47.3\" r=\"1.2\" fill=\"#64748B\"/>\n  <circle cx=\"40\" cy=\"47.3\" r=\"1.2\" fill=\"#64748B\"/>\n  <circle cx=\"32.7\" cy=\"40\" r=\"1.2\" fill=\"#64748B\"/>\n  <circle cx=\"32.7\" cy=\"20\" r=\"1.2\" fill=\"#64748B\"/>\n  \n  <circle cx=\"40\" cy=\"12.7\" r=\"2.6\" fill=\"#2563EB\"/>\n  <circle cx=\"50\" cy=\"10\" r=\"2.4\" fill=\"#059669\"/>\n  <circle cx=\"60\" cy=\"12.7\" r=\"2.4\" fill=\"#059669\"/>\n  <circle cx=\"67.3\" cy=\"20\" r=\"3\" fill=\"#7C3AED\" stroke=\"#FFFFFF\" stroke-width=\"1\"/>\n  \n  <line x1=\"50\" y1=\"30\" x2=\"43.5\" y2=\"18.7\" stroke=\"#2563EB\" stroke-width=\"1.6\" stroke-dasharray=\"2.2 1.8\" stroke-linecap=\"round\"/>\n  \n  <line x1=\"50\" y1=\"30\" x2=\"61.3\" y2=\"23.5\" stroke=\"#7C3AED\" stroke-width=\"2.6\" stroke-linecap=\"round\"/>\n  <circle cx=\"50\" cy=\"30\" r=\"2.2\" fill=\"#1E293B\"/>\n</svg>"
  }
},
{
  "id": "s61",
  "grade": 3,
  "course": "tnxh3",
  "title": {
    "vi": "Cùng là thước nhựa, vì sao lúc không hút giấy, lúc lại có thể hút?",
    "en": "With the same plastic ruler, why does it not attract paper at first yet can after rubbing?"
  },
  "rows": [
    [
      {
        "lesson": "s3-materials",
        "tone": "gold",
        "label": {
          "vi": "Cùng thước nhựa đặt gần các mảnh giấy nhỏ",
          "en": "The same plastic ruler held near small paper bits"
        },
        "badge": "Cùng vật liệu · cùng khoảng cách"
      }
    ],
    [
      {
        "lesson": "s3-materials",
        "tone": "blue",
        "label": {
          "vi": "Chưa cọ xát, mảnh giấy vẫn nằm yên",
          "en": "Without rubbing, the paper bits stay still"
        },
        "badge": "Chưa cọ xát"
      },
      {
        "lesson": "s3-static",
        "tone": "violet",
        "label": {
          "vi": "Sau khi cọ xát, thước có thể hút giấy",
          "en": "After rubbing, the ruler can attract paper bits"
        },
        "badge": "Đã cọ xát"
      }
    ],
    [
      {
        "lesson": "s3-static",
        "tone": "mint",
        "label": {
          "vi": "Chỉ biết vật liệu nhựa chưa đủ để đoán",
          "en": "Knowing the material is plastic is not enough to predict"
        },
        "badge": "Vật liệu + trạng thái"
      }
    ]
  ],
  "captions": [
    [
      {
        "vi": "Đưa thẳng thước nhựa lại gần mảnh giấy",
        "en": "Bring the unrubbed plastic ruler close to paper"
      },
      {
        "vi": "Cọ xát thước vào khăn khô rồi đưa gần",
        "en": "Rub the ruler with a dry cloth, then hold it near"
      }
    ],
    [
      {
        "vi": "Thước nhựa bình thường không tự hút giấy",
        "en": "An ordinary plastic ruler does not attract paper on its own"
      },
      {
        "vi": "Cọ xát tạo tĩnh điện, khác với nam châm",
        "en": "Rubbing creates static charge, unlike a magnet"
      }
    ]
  ],
  "note": {
    "vi": "Cùng một chiếc thước nhựa, cùng các mảnh giấy và cùng khoảng cách, nhưng trước khi cọ xát giấy nằm yên còn sau khi cọ xát vào khăn khô thước có thể hút giấy nhẹ nhờ tĩnh điện. Hiện tượng này khác với nam châm hút sắt và phụ thuộc vào trạng thái đã cọ xát hay chưa.",
    "en": "With the same plastic ruler, paper bits, and distance, the paper stays still before rubbing, while rubbing on a dry cloth can let the ruler attract light paper through static electricity. Unlike a magnet, plastic does not always attract on its own."
  },
  "check": {
    "question": {
      "vi": "Một bạn thấy thước nhựa của mình hút được giấy vụn nên nói mọi đồ bằng nhựa lúc nào cũng hút giấy như nam châm. Nhận xét nào đúng hơn?",
      "en": "A student sees a plastic ruler pick up paper scraps and claims all plastic objects always attract paper like magnets. Which statement is more accurate?"
    },
    "choices": [
      {
        "vi": "Chưa đúng, vì thước nhựa chỉ có thể hút giấy sau khi cọ xát",
        "en": "Not accurate, because plastic can attract paper only after rubbing"
      },
      {
        "vi": "Đúng, vì bản thân chất liệu nhựa luôn có sẵn lực hút như nam châm",
        "en": "Accurate, because plastic always has built-in magnetic pull"
      }
    ],
    "correct": 0,
    "why": {
      "vi": "Cọ xát có thể làm thước nhựa nhiễm điện. Khi đó thước có thể hút giấy nhỏ ở gần. Chỉ biết thước làm bằng nhựa chưa đủ để kết luận.",
      "en": "Rubbing can charge a plastic ruler, which may then attract small pieces of paper nearby. The material alone cannot tell us whether this will happen."
    }
  },
  "art": {
    "1-0": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  <rect x=\"2\" y=\"2\" width=\"96\" height=\"56\" rx=\"6\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1.2\"/>\n  \n  <rect x=\"12\" y=\"13\" width=\"68\" height=\"9\" rx=\"1.8\" fill=\"#60A5FA\" stroke=\"#1D4ED8\" stroke-width=\"1.5\"/>\n  <g stroke=\"#1E3A8A\" stroke-width=\"1\">\n    <line x1=\"20\" y1=\"13\" x2=\"20\" y2=\"17\"/>\n    <line x1=\"28\" y1=\"13\" x2=\"28\" y2=\"16\"/>\n    <line x1=\"36\" y1=\"13\" x2=\"36\" y2=\"17\"/>\n    <line x1=\"44\" y1=\"13\" x2=\"44\" y2=\"16\"/>\n    <line x1=\"52\" y1=\"13\" x2=\"52\" y2=\"17\"/>\n    <line x1=\"60\" y1=\"13\" x2=\"60\" y2=\"16\"/>\n    <line x1=\"68\" y1=\"13\" x2=\"68\" y2=\"17\"/>\n  </g>\n  \n  <line x1=\"87\" y1=\"22\" x2=\"87\" y2=\"48\" stroke=\"#64748B\" stroke-width=\"1.3\" stroke-dasharray=\"2 1.5\"/>\n  <line x1=\"84\" y1=\"22\" x2=\"90\" y2=\"22\" stroke=\"#64748B\" stroke-width=\"1.3\"/>\n  <line x1=\"84\" y1=\"48\" x2=\"90\" y2=\"48\" stroke=\"#64748B\" stroke-width=\"1.3\"/>\n  \n  <line x1=\"10\" y1=\"50\" x2=\"82\" y2=\"50\" stroke=\"#94A3B8\" stroke-width=\"1.6\" stroke-linecap=\"round\"/>\n  \n  <g fill=\"#FEF08A\" stroke=\"#CA8A04\" stroke-width=\"1.1\">\n    <rect x=\"17\" y=\"46\" width=\"8\" height=\"3.5\" rx=\"0.8\"/>\n    <rect x=\"29\" y=\"46\" width=\"8\" height=\"3.5\" rx=\"0.8\"/>\n    <rect x=\"41\" y=\"46\" width=\"8\" height=\"3.5\" rx=\"0.8\"/>\n    <rect x=\"53\" y=\"46\" width=\"8\" height=\"3.5\" rx=\"0.8\"/>\n    <rect x=\"65\" y=\"46\" width=\"8\" height=\"3.5\" rx=\"0.8\"/>\n  </g>\n</svg>",
    "1-1": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  <rect x=\"2\" y=\"2\" width=\"96\" height=\"56\" rx=\"6\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1.2\"/>\n  \n  <rect x=\"12\" y=\"13\" width=\"68\" height=\"9\" rx=\"1.8\" fill=\"#60A5FA\" stroke=\"#1D4ED8\" stroke-width=\"1.5\"/>\n  <g stroke=\"#1E3A8A\" stroke-width=\"1\">\n    <line x1=\"20\" y1=\"13\" x2=\"20\" y2=\"17\"/>\n    <line x1=\"28\" y1=\"13\" x2=\"28\" y2=\"16\"/>\n    <line x1=\"36\" y1=\"13\" x2=\"36\" y2=\"17\"/>\n    <line x1=\"44\" y1=\"13\" x2=\"44\" y2=\"16\"/>\n    <line x1=\"52\" y1=\"13\" x2=\"52\" y2=\"17\"/>\n    <line x1=\"60\" y1=\"13\" x2=\"60\" y2=\"16\"/>\n    <line x1=\"68\" y1=\"13\" x2=\"68\" y2=\"17\"/>\n  </g>\n  \n  <path d=\"M24 8 L26 10.5 L28 8\" fill=\"none\" stroke=\"#7C3AED\" stroke-width=\"1.4\" stroke-linecap=\"round\"/>\n  <path d=\"M44 7.5 L46 10.5 L48 7.5\" fill=\"none\" stroke=\"#7C3AED\" stroke-width=\"1.4\" stroke-linecap=\"round\"/>\n  <path d=\"M64 8 L66 10.5 L68 8\" fill=\"none\" stroke=\"#7C3AED\" stroke-width=\"1.4\" stroke-linecap=\"round\"/>\n  \n  <line x1=\"87\" y1=\"22\" x2=\"87\" y2=\"48\" stroke=\"#64748B\" stroke-width=\"1.3\" stroke-dasharray=\"2 1.5\"/>\n  <line x1=\"84\" y1=\"22\" x2=\"90\" y2=\"22\" stroke=\"#64748B\" stroke-width=\"1.3\"/>\n  <line x1=\"84\" y1=\"48\" x2=\"90\" y2=\"48\" stroke=\"#64748B\" stroke-width=\"1.3\"/>\n  \n  <line x1=\"10\" y1=\"50\" x2=\"82\" y2=\"50\" stroke=\"#94A3B8\" stroke-width=\"1.6\" stroke-linecap=\"round\"/>\n  \n  <line x1=\"33\" y1=\"45\" x2=\"33\" y2=\"30\" stroke=\"#7C3AED\" stroke-width=\"1.2\" stroke-dasharray=\"2 1.5\"/>\n  <line x1=\"45\" y1=\"45\" x2=\"45\" y2=\"27\" stroke=\"#7C3AED\" stroke-width=\"1.2\" stroke-dasharray=\"2 1.5\"/>\n  <line x1=\"57\" y1=\"45\" x2=\"57\" y2=\"31\" stroke=\"#7C3AED\" stroke-width=\"1.2\" stroke-dasharray=\"2 1.5\"/>\n  \n  <g fill=\"#FEF08A\" stroke=\"#CA8A04\" stroke-width=\"1.1\">\n    <rect x=\"17\" y=\"46\" width=\"8\" height=\"3.5\" rx=\"0.8\"/>\n    <rect x=\"65\" y=\"46\" width=\"8\" height=\"3.5\" rx=\"0.8\"/>\n    <rect x=\"29\" y=\"25\" width=\"8\" height=\"3.5\" rx=\"0.8\" transform=\"rotate(-12 33 26.7)\"/>\n    <rect x=\"41\" y=\"23\" width=\"8\" height=\"3.5\" rx=\"0.8\" transform=\"rotate(8 45 24.7)\"/>\n    <rect x=\"53\" y=\"26\" width=\"8\" height=\"3.5\" rx=\"0.8\" transform=\"rotate(-8 57 27.7)\"/>\n  </g>\n</svg>"
  }
},
{
  "id": "s62",
  "grade": 3,
  "course": "tnxh3",
  "title": {
    "vi": "Nghe cùng một hiệu lệnh, vì sao lúc mệt ta có thể phản ứng chậm hơn?",
    "en": "Hearing the same signal, why might someone react more slowly when tired?"
  },
  "rows": [
    [
      {
        "lesson": "s3-nervous",
        "tone": "gold",
        "label": {
          "vi": "Cùng nghe một tiếng còi trong trò chơi",
          "en": "Hearing the exact same whistle cue in a game"
        },
        "badge": "Cùng hiệu lệnh"
      }
    ],
    [
      {
        "lesson": "s3-nervous",
        "tone": "blue",
        "label": {
          "vi": "Khi tỉnh táo, thần kinh xử lí nhanh",
          "en": "When well-rested, the nervous system processes quickly"
        },
        "badge": "Tỉnh táo → nhanh"
      },
      {
        "lesson": "s3-harmful",
        "tone": "violet",
        "label": {
          "vi": "Khi mệt, con có thể phản ứng chậm hơn",
          "en": "When tired, you may react more slowly"
        },
        "badge": "Mệt mỏi → chậm hơn"
      }
    ],
    [
      {
        "lesson": "s3-harmful",
        "tone": "mint",
        "label": {
          "vi": "Nghỉ ngơi đủ giúp cơ quan thần kinh khỏe",
          "en": "Enough rest helps keep the nervous system healthy"
        },
        "badge": "Ngủ đủ · tránh chất hại"
      }
    ]
  ],
  "captions": [
    [
      {
        "vi": "Tai nhận tín hiệu rồi gửi về não",
        "en": "The ear picks up the cue and signals the brain"
      },
      {
        "vi": "Thiếu nghỉ ngơi làm cơ thể dễ mệt",
        "en": "Too little rest leaves the body feeling tired"
      }
    ],
    [
      {
        "vi": "Não phát lệnh nhanh giúp tay bắt kịp",
        "en": "The brain sends a prompt command so the hand reacts"
      },
      {
        "vi": "Phản ứng chậm hơn dễ lỡ nhịp trò chơi",
        "en": "A slower response makes it easier to miss the cue"
      }
    ]
  ],
  "note": {
    "vi": "Khi nghe hiệu lệnh, tai tiếp nhận âm thanh, cơ quan thần kinh xử lí và điều khiển tay chân cử động. Lúc cơ thể mệt mỏi hoặc chịu tác động của thói quen có hại, quá trình xử lí này có thể chậm hơn so với lúc tỉnh táo.",
    "en": "When you hear a cue, the ear receives the sound, the nervous system processes it, and it guides your movement. When you are tired or affected by harmful habits, this response can be slower than when you are well-rested."
  },
  "check": {
    "question": {
      "vi": "Trong một lượt chơi bắt bóng, Nam chậm hơn Lan một chút. Ta có nên kết luận ngay Nam đang thiếu ngủ không?",
      "en": "In one round of a catch game, Nam reacts slightly slower than Lan. Should we conclude right away that Nam is sleep-deprived?"
    },
    "choices": [
      {
        "vi": "Nên, vì cứ phản ứng chậm một lần là chắc chắn do thiếu ngủ",
        "en": "Yes, because reacting slowly once proves lack of sleep"
      },
      {
        "vi": "Chưa nên, vì một lần quan sát chưa đủ, còn có thể do mất tập trung",
        "en": "Not yet, because one observation is not enough and distraction could explain it"
      }
    ],
    "correct": 1,
    "why": {
      "vi": "Một lần phản ứng chậm có thể do nhiều nguyên nhân như đang nhìn hướng khác, chưa quen luật chơi hoặc vừa chạy mệt. Không thể chỉ dựa vào một lần quan sát để kết luận ngay nguyên nhân.",
      "en": "A single slow reaction can have many causes, such as looking away, learning the rules, or just running. One observation alone is not enough to prove the cause."
    }
  },
  "art": {
    "1-0": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  <rect x=\"2\" y=\"2\" width=\"96\" height=\"56\" rx=\"6\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1.2\"/>\n  \n  \n  <path d=\"M6 19 A7 7 0 0 1 6 29\" fill=\"none\" stroke=\"#F59E0B\" stroke-width=\"1.5\" stroke-linecap=\"round\"/>\n  <circle cx=\"16\" cy=\"24\" r=\"7.5\" fill=\"#FEF3C7\" stroke=\"#D97706\" stroke-width=\"1.5\"/>\n  <path d=\"M14.5 20.5 C18 20.5 18.5 24 16 25.5 C14.5 26.5 15 28 16.5 28\" fill=\"none\" stroke=\"#B45309\" stroke-width=\"1.5\" stroke-linecap=\"round\"/>\n  \n  <line x1=\"25.5\" y1=\"24\" x2=\"37.5\" y2=\"24\" stroke=\"#059669\" stroke-width=\"2.2\" stroke-linecap=\"round\"/>\n  <polygon points=\"40,24 35.5,21 35.5,27\" fill=\"#059669\"/>\n  \n  <circle cx=\"50\" cy=\"24\" r=\"8.5\" fill=\"#DBEAFE\" stroke=\"#2563EB\" stroke-width=\"1.6\"/>\n  <path d=\"M46 24 C46 20 50 19.5 50 22 C50 19.5 54 20 54 24 C54 27 51 28 50 26.5 C49 28 46 27 46 24 Z\" fill=\"#60A5FA\" stroke=\"#1D4ED8\" stroke-width=\"1.1\"/>\n  \n  <line x1=\"60.5\" y1=\"24\" x2=\"72.5\" y2=\"24\" stroke=\"#059669\" stroke-width=\"2.2\" stroke-linecap=\"round\"/>\n  <polygon points=\"75,24 70.5,21 70.5,27\" fill=\"#059669\"/>\n  \n  <circle cx=\"84\" cy=\"24\" r=\"7.5\" fill=\"#D1FAE5\" stroke=\"#059669\" stroke-width=\"1.5\"/>\n  <path d=\"M81 26 L81 21 M83.5 26 L83.5 19.5 M86 26 L86 20.5 M81 25.5 Q84 28.5 87 25.5\" fill=\"none\" stroke=\"#047857\" stroke-width=\"1.4\" stroke-linecap=\"round\"/>\n  \n  <rect x=\"14\" y=\"43\" width=\"72\" height=\"7\" rx=\"3.5\" fill=\"#E2E8F0\"/>\n  <rect x=\"14\" y=\"43\" width=\"24\" height=\"7\" rx=\"3.5\" fill=\"#10B981\"/>\n  <line x1=\"26\" y1=\"43\" x2=\"26\" y2=\"50\" stroke=\"#FFFFFF\" stroke-width=\"1.2\"/>\n</svg>",
    "1-1": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  <rect x=\"2\" y=\"2\" width=\"96\" height=\"56\" rx=\"6\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1.2\"/>\n  \n  \n  <path d=\"M6 19 A7 7 0 0 1 6 29\" fill=\"none\" stroke=\"#F59E0B\" stroke-width=\"1.5\" stroke-linecap=\"round\"/>\n  <circle cx=\"16\" cy=\"24\" r=\"7.5\" fill=\"#FEF3C7\" stroke=\"#D97706\" stroke-width=\"1.5\"/>\n  <path d=\"M14.5 20.5 C18 20.5 18.5 24 16 25.5 C14.5 26.5 15 28 16.5 28\" fill=\"none\" stroke=\"#B45309\" stroke-width=\"1.5\" stroke-linecap=\"round\"/>\n  \n  <line x1=\"25.5\" y1=\"24\" x2=\"37.5\" y2=\"24\" stroke=\"#7C3AED\" stroke-width=\"1.8\" stroke-dasharray=\"2.5 2.5\" stroke-linecap=\"round\"/>\n  <polygon points=\"40,24 36,21.5 36,26.5\" fill=\"#7C3AED\"/>\n  \n  <circle cx=\"50\" cy=\"24\" r=\"8.5\" fill=\"#EDE9FE\" stroke=\"#7C3AED\" stroke-width=\"1.6\"/>\n  <path d=\"M46 24 C46 20 50 19.5 50 22 C50 19.5 54 20 54 24 C54 27 51 28 50 26.5 C49 28 46 27 46 24 Z\" fill=\"#C4B5FD\" stroke=\"#6D28D9\" stroke-width=\"1.1\"/>\n  \n  <line x1=\"60.5\" y1=\"24\" x2=\"72.5\" y2=\"24\" stroke=\"#7C3AED\" stroke-width=\"1.8\" stroke-dasharray=\"2.5 2.5\" stroke-linecap=\"round\"/>\n  <polygon points=\"75,24 71,21.5 71,26.5\" fill=\"#7C3AED\"/>\n  \n  <circle cx=\"84\" cy=\"24\" r=\"7.5\" fill=\"#F3E8FF\" stroke=\"#7C3AED\" stroke-width=\"1.5\"/>\n  <path d=\"M81 26 L81 21 M83.5 26 L83.5 19.5 M86 26 L86 20.5 M81 25.5 Q84 28.5 87 25.5\" fill=\"none\" stroke=\"#6D28D9\" stroke-width=\"1.4\" stroke-linecap=\"round\"/>\n  \n  <rect x=\"14\" y=\"43\" width=\"72\" height=\"7\" rx=\"3.5\" fill=\"#E2E8F0\"/>\n  <rect x=\"14\" y=\"43\" width=\"60\" height=\"7\" rx=\"3.5\" fill=\"#8B5CF6\"/>\n  <line x1=\"26\" y1=\"43\" x2=\"26\" y2=\"50\" stroke=\"#FFFFFF\" stroke-width=\"1.2\"/>\n  <line x1=\"38\" y1=\"43\" x2=\"38\" y2=\"50\" stroke=\"#FFFFFF\" stroke-width=\"1.2\"/>\n  <line x1=\"50\" y1=\"43\" x2=\"50\" y2=\"50\" stroke=\"#FFFFFF\" stroke-width=\"1.2\"/>\n  <line x1=\"62\" y1=\"43\" x2=\"62\" y2=\"50\" stroke=\"#FFFFFF\" stroke-width=\"1.2\"/>\n</svg>"
  }
},
{
  "id": "s63",
  "grade": 3,
  "course": "tnxh3",
  "title": {
    "vi": "Trong cùng một đới khí hậu, hai nơi có thể có địa hình khác nhau không?",
    "en": "Within the same climate zone, can two places have different landforms?"
  },
  "rows": [
    [
      {
        "lesson": "s3-climate-zones",
        "tone": "gold",
        "label": {
          "vi": "Nơi A và nơi B cùng thuộc đới nóng",
          "en": "Place A and Place B are both in the warm zone"
        },
        "badge": "Cùng đới khí hậu"
      }
    ],
    [
      {
        "lesson": "s3-climate-zones",
        "tone": "blue",
        "label": {
          "vi": "Cả hai đều nằm gần đường xích đạo",
          "en": "Both places lie near the equator on Earth"
        },
        "badge": "Vị trí trên Trái Đất"
      },
      {
        "lesson": "s3-landforms",
        "tone": "violet",
        "label": {
          "vi": "Nơi A là đồng bằng, nơi B là núi",
          "en": "Place A is a flat plain while Place B is mountainous"
        },
        "badge": "Bề mặt khác nhau"
      }
    ],
    [
      {
        "lesson": "s3-landforms",
        "tone": "mint",
        "label": {
          "vi": "Đới khí hậu khác với dạng địa hình",
          "en": "Climate zone and landform are two different features"
        },
        "badge": "Khí hậu ≠ địa hình"
      }
    ]
  ],
  "captions": [
    [
      {
        "vi": "Xác định vị trí theo dải quanh Trái Đất",
        "en": "Locate places by their climate band around Earth"
      },
      {
        "vi": "Quan sát bề mặt đất cao thấp khác nhau",
        "en": "Compare high and low shapes of the land surface"
      }
    ],
    [
      {
        "vi": "Cùng dải gần xích đạo nên chung đới nóng",
        "en": "Same equatorial band means the same warm zone"
      },
      {
        "vi": "Cùng một đới vẫn có đồng bằng và núi",
        "en": "One climate zone can contain both plains and mountains"
      }
    ]
  ],
  "note": {
    "vi": "Đới khí hậu được chia theo vị trí các dải quanh Trái Đất và đặc điểm thời tiết nhiều năm, còn địa hình là hình dạng bề mặt đất như đồng bằng, đồi, núi hay cao nguyên. Vì vậy, hai nơi trong cùng một đới khí hậu vẫn có thể có địa hình rất khác nhau.",
    "en": "Climate zones depend on position in bands around Earth and long-term weather patterns, whereas landforms describe the shape of the ground such as plains, hills, or mountains. Two places in the same climate zone can therefore have very different landforms."
  },
  "check": {
    "question": {
      "vi": "Một địa phương có nhiều đồi núi cao và hôm nay trời rất nắng. Chỉ dựa vào hai chi tiết đó, ta có kết luận ngay nơi ấy thuộc đới lạnh hay đới nóng không?",
      "en": "A region has high mountains and today is very sunny. Using only those two clues, can we immediately decide whether it is in a cold zone or a warm zone?"
    },
    "choices": [
      {
        "vi": "Có, vì cứ có núi cao là thuộc đới lạnh hoặc cứ nắng là đới nóng",
        "en": "Yes, because high mountains mean a cold zone and a sunny day means a warm zone"
      },
      {
        "vi": "Không, vì phải xem vị trí trên Trái Đất và thời tiết nhiều năm",
        "en": "No, because we must check its band on Earth and its multi-year weather"
      }
    ],
    "correct": 1,
    "why": {
      "vi": "Đồi núi là dạng địa hình, còn một ngày nắng chỉ là thời tiết nhất thời. Muốn xác định đới khí hậu, cần biết vị trí nơi đó nằm ở dải nào trên Trái Đất và đặc điểm thời tiết lặp lại trong nhiều năm.",
      "en": "Mountains describe landform, and one sunny day is only short-term weather. Determining a climate zone requires knowing its position on Earth and its weather patterns over many years."
    }
  },
  "art": {
    "1-0": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  <rect x=\"2\" y=\"2\" width=\"96\" height=\"56\" rx=\"6\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1.2\"/>\n  <circle cx=\"50\" cy=\"30\" r=\"23\" fill=\"#BAE6FD\"/><path fill=\"#A7F3D0\" d=\"M33.47728835814169 14H66.52271164185831A23 23 0 0 1 66.52271164185831 46H33.47728835814169A23 23 0 0 1 33.47728835814169 14Z\"/><path fill=\"#FDE68A\" d=\"M28.091097699793355 23H71.90890230020665A23 23 0 0 1 71.90890230020665 37H28.091097699793355A23 23 0 0 1 28.091097699793355 23Z\"/><path d=\"M27 30H73\" stroke=\"#D97706\" stroke-width=\"1.4\" stroke-dasharray=\"3 2\"/>\n  \n  <circle cx=\"50\" cy=\"30\" r=\"23\" fill=\"none\" stroke=\"#1E293B\" stroke-width=\"1.8\"/>\n  \n  <circle cx=\"40\" cy=\"28\" r=\"3.4\" fill=\"#2563EB\" stroke=\"#FFFFFF\" stroke-width=\"1.2\"/>\n  <circle cx=\"61\" cy=\"32\" r=\"3.4\" fill=\"#7C3AED\" stroke=\"#FFFFFF\" stroke-width=\"1.2\"/>\n  \n  <path d=\"M77 23 L81 23 L81 37 L77 37\" fill=\"none\" stroke=\"#D97706\" stroke-width=\"1.6\" stroke-linecap=\"round\"/>\n</svg>",
    "1-1": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  <rect x=\"2\" y=\"2\" width=\"96\" height=\"56\" rx=\"6\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1.2\"/>\n  \n  <rect x=\"8\" y=\"6\" width=\"84\" height=\"5\" rx=\"2.5\" fill=\"#FDE68A\" stroke=\"#D97706\" stroke-width=\"1\"/>\n  \n  <line x1=\"50\" y1=\"14\" x2=\"50\" y2=\"54\" stroke=\"#94A3B8\" stroke-width=\"1.2\" stroke-dasharray=\"2.5 2\"/>\n  \n  <path d=\"M8 42 L46 42 L46 53 L8 53 Z\" fill=\"#86EFAC\" stroke=\"#15803D\" stroke-width=\"1.3\"/>\n  <path d=\"M16 42 Q26 46 22 53 L30 53 Q34 46 24 42 Z\" fill=\"#60A5FA\"/>\n  <circle cx=\"15\" cy=\"20\" r=\"3.2\" fill=\"#2563EB\" stroke=\"#FFFFFF\" stroke-width=\"1\"/>\n  \n  <polygon points=\"54,53 65,24 76,53\" fill=\"#C4B5FD\" stroke=\"#5B21B6\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/>\n  <polygon points=\"68,53 81,18 92,53\" fill=\"#A78BFA\" stroke=\"#5B21B6\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/>\n  <circle cx=\"58\" cy=\"20\" r=\"3.2\" fill=\"#7C3AED\" stroke=\"#FFFFFF\" stroke-width=\"1\"/>\n</svg>"
  }
},
{
  "id": "s64",
  "grade": 7,
  "course": "toan7",
  "title": {
    "vi": "Bình phương một số rồi lấy căn bậc hai số học có luôn ra số ban đầu?",
    "en": "Does squaring a number and taking the principal square root always return the starting number?"
  },
  "rows": [
    [
      {
        "lesson": "m7-powers",
        "tone": "gold",
        "label": {
          "vi": "Lấy hai số đối nhau −5 và 5 rồi cùng bình phương",
          "en": "Take two opposite numbers, −5 and 5, and square both"
        },
        "badge": "(−5)² = 5² = 25"
      }
    ],
    [
      {
        "lesson": "m7-powers",
        "tone": "blue",
        "label": {
          "vi": "Cả −5 và 5 đều cho cùng bình phương bằng 25",
          "en": "Both −5 and 5 produce the exact same square, 25"
        },
        "badge": "−5 → 25 ← +5"
      },
      {
        "lesson": "m7-real",
        "tone": "violet",
        "label": {
          "vi": "Căn bậc hai số học của 25 là số không âm 5",
          "en": "The principal square root of 25 is the nonnegative number 5"
        },
        "badge": "√25 = 5 ≥ 0"
      }
    ],
    [
      {
        "lesson": "m7-real",
        "tone": "mint",
        "label": {
          "vi": "Kết quả luôn không âm, không trả về số âm ban đầu",
          "en": "The result is always nonnegative, never returning a negative input"
        },
        "badge": "√((−5)²) = 5 ≠ −5"
      }
    ]
  ],
  "captions": [
    [
      {
        "vi": "Hai số đối nhau cách đều gốc 0 trên trục số",
        "en": "Opposite numbers sit equally far from 0 on the number line"
      },
      {
        "vi": "Diện tích hình vuông cạnh 5 luôn là số không âm",
        "en": "A square of side 5 has nonnegative area 25"
      }
    ],
    [
      {
        "vi": "Bình phương làm mất dấu trừ nên không phân biệt −5 với 5",
        "en": "Squaring erases the minus sign, merging −5 and 5"
      },
      {
        "vi": "Kí hiệu √25 chỉ chọn một số không âm duy nhất",
        "en": "√25 picks only the nonnegative value, unlike solving x² = 25"
      }
    ]
  ],
  "note": {
    "vi": "Với số dương a = 5 hoặc a = 0, ta có √(5²) = 5 và √(0²) = 0 nên kết quả trùng số ban đầu. Nhưng với số âm a = −5, ta tính (−5)² = 25 rồi √25 = 5 ≠ −5 vì căn bậc hai số học luôn không âm. Cần phân biệt giá trị duy nhất √25 = 5 với bài toán tìm x thỏa mãn x² = 25 (có hai giá trị 5 và −5).",
    "en": "For a = 5 or a = 0, √(5²) = 5 and √(0²) = 0 match the starting number. For a negative number like a = −5, (−5)² = 25 and √25 = 5 ≠ −5 because the principal square root is always nonnegative. Distinguish the single value √25 = 5 from solving x² = 25, which has two solutions 5 and −5."
  },
  "check": {
    "question": {
      "vi": "Với a = −7, bạn An viết √(a²) = −7 vì nghĩ phép căn luôn khử phép bình phương. Bạn An đúng hay sai?",
      "en": "For a = −7, An writes √(a²) = −7, thinking the square root always cancels squaring. Is An right or wrong?"
    },
    "choices": [
      {
        "vi": "Sai, vì a² = (−7)² = 49 nên căn bậc hai số học √49 = 7",
        "en": "Wrong, because a² = (−7)² = 49 and the principal square root is √49 = 7"
      },
      {
        "vi": "Đúng, vì lấy bình phương rồi lấy căn luôn quay lại đúng số a",
        "en": "Right, because squaring and taking the square root always returns a"
      }
    ],
    "correct": 0,
    "why": {
      "vi": "Khi thay a = −7 vào biểu thức, ta tính trong căn trước được (−7)² = 49, rồi lấy căn bậc hai số học của 49 là số không âm 7, không phải −7.",
      "en": "Substituting a = −7 gives (−7)² = 49 inside the radical first, and the principal square root of 49 is the nonnegative number 7, not −7."
    }
  },
  "art": {
    "1-0": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  <rect x=\"2\" y=\"2\" width=\"96\" height=\"56\" rx=\"6\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1.2\"/>\n  \n  <rect x=\"40\" y=\"6\" width=\"20\" height=\"20\" fill=\"#FEF3C7\" stroke=\"#D97706\" stroke-width=\"1.5\"/>\n  <g stroke=\"#F59E0B\" stroke-width=\"0.6\" stroke-opacity=\"0.7\">\n    <line x1=\"44\" y1=\"6\" x2=\"44\" y2=\"26\"/>\n    <line x1=\"48\" y1=\"6\" x2=\"48\" y2=\"26\"/>\n    <line x1=\"52\" y1=\"6\" x2=\"52\" y2=\"26\"/>\n    <line x1=\"56\" y1=\"6\" x2=\"56\" y2=\"26\"/>\n    <line x1=\"40\" y1=\"10\" x2=\"60\" y2=\"10\"/>\n    <line x1=\"40\" y1=\"14\" x2=\"60\" y2=\"14\"/>\n    <line x1=\"40\" y1=\"18\" x2=\"60\" y2=\"18\"/>\n    <line x1=\"40\" y1=\"22\" x2=\"60\" y2=\"22\"/>\n  </g>\n  \n  <line x1=\"10\" y1=\"46\" x2=\"90\" y2=\"46\" stroke=\"#334155\" stroke-width=\"1.6\" stroke-linecap=\"round\"/>\n  <polygon points=\"92,46 87,43.5 87,48.5\" fill=\"#334155\"/>\n  \n  <line x1=\"50\" y1=\"42\" x2=\"50\" y2=\"50\" stroke=\"#334155\" stroke-width=\"1.8\"/>\n  \n  <circle cx=\"20\" cy=\"46\" r=\"3.4\" fill=\"#7C3AED\" stroke=\"#FFFFFF\" stroke-width=\"1\"/>\n  <circle cx=\"80\" cy=\"46\" r=\"3.4\" fill=\"#2563EB\" stroke=\"#FFFFFF\" stroke-width=\"1\"/>\n  \n  <path d=\"M20 42 Q22 20 37 16\" fill=\"none\" stroke=\"#7C3AED\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n  <polygon points=\"39.5,15.5 34.8,13.5 35.8,18.5\" fill=\"#7C3AED\"/>\n  <path d=\"M80 42 Q78 20 63 16\" fill=\"none\" stroke=\"#2563EB\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n  <polygon points=\"60.5,15.5 64.2,18.5 65.2,13.5\" fill=\"#2563EB\"/>\n</svg>",
    "1-1": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  <rect x=\"2\" y=\"2\" width=\"96\" height=\"56\" rx=\"6\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1.2\"/>\n  \n  <rect x=\"10\" y=\"14\" width=\"20\" height=\"20\" fill=\"#FEF3C7\" stroke=\"#D97706\" stroke-width=\"1.4\"/>\n  <g stroke=\"#F59E0B\" stroke-width=\"0.6\" stroke-opacity=\"0.7\">\n    <line x1=\"14\" y1=\"14\" x2=\"14\" y2=\"34\"/>\n    <line x1=\"18\" y1=\"14\" x2=\"18\" y2=\"34\"/>\n    <line x1=\"22\" y1=\"14\" x2=\"22\" y2=\"34\"/>\n    <line x1=\"26\" y1=\"14\" x2=\"26\" y2=\"34\"/>\n    <line x1=\"10\" y1=\"18\" x2=\"30\" y2=\"18\"/>\n    <line x1=\"10\" y1=\"22\" x2=\"30\" y2=\"22\"/>\n    <line x1=\"10\" y1=\"26\" x2=\"30\" y2=\"26\"/>\n    <line x1=\"10\" y1=\"30\" x2=\"30\" y2=\"30\"/>\n  </g>\n  \n  <line x1=\"10\" y1=\"37\" x2=\"30\" y2=\"37\" stroke=\"#059669\" stroke-width=\"2.4\" stroke-linecap=\"round\"/>\n  \n  <path d=\"M33 24 Q62 12 82 39\" fill=\"none\" stroke=\"#059669\" stroke-width=\"2\" stroke-linecap=\"round\"/>\n  <polygon points=\"83.5,41.5 83.8,36.2 79,38.8\" fill=\"#059669\"/>\n  \n  <line x1=\"42\" y1=\"46\" x2=\"64\" y2=\"46\" stroke=\"#CBD5E1\" stroke-width=\"2\"/>\n  <line x1=\"64\" y1=\"46\" x2=\"90\" y2=\"46\" stroke=\"#059669\" stroke-width=\"2.2\" stroke-linecap=\"round\"/>\n  <polygon points=\"92,46 87.5,43.5 87.5,48.5\" fill=\"#059669\"/>\n  \n  <line x1=\"64\" y1=\"41.5\" x2=\"64\" y2=\"50.5\" stroke=\"#1E293B\" stroke-width=\"1.8\"/>\n  \n  <circle cx=\"46\" cy=\"46\" r=\"3\" fill=\"none\" stroke=\"#EF4444\" stroke-width=\"1.3\" stroke-dasharray=\"1.8 1.2\"/>\n  <line x1=\"43.5\" y1=\"43.5\" x2=\"48.5\" y2=\"48.5\" stroke=\"#EF4444\" stroke-width=\"1.5\"/>\n  <line x1=\"48.5\" y1=\"43.5\" x2=\"43.5\" y2=\"48.5\" stroke=\"#EF4444\" stroke-width=\"1.5\"/>\n  \n  <circle cx=\"82\" cy=\"46\" r=\"3.6\" fill=\"#059669\" stroke=\"#FFFFFF\" stroke-width=\"1.1\"/>\n</svg>"
  }
},
{
  "id": "s65",
  "grade": 7,
  "course": "toan7",
  "title": {
    "vi": "Bậc của tổng hai đa thức có luôn bằng bậc cao nhất của hai đa thức không?",
    "en": "Does the degree of a sum of two polynomials always equal the highest degree of the two?"
  },
  "rows": [
    [
      {
        "lesson": "m7-polynomial",
        "tone": "gold",
        "label": {
          "vi": "Cộng hai đa thức bậc 3 bằng cách nhóm cùng bậc",
          "en": "Add two degree-3 polynomials by grouping like-degree terms"
        },
        "badge": "P(x) = 3x³ + 2x + 1"
      }
    ],
    [
      {
        "lesson": "m7-polynomial-operations",
        "tone": "blue",
        "label": {
          "vi": "Hệ số x³ cộng lại khác 0 nên tổng giữ bậc 3",
          "en": "The x³ coefficients add to a nonzero number, keeping degree 3"
        },
        "badge": "3x³ + x³ = 4x³ → bậc 3"
      },
      {
        "lesson": "m7-polynomial-operations",
        "tone": "violet",
        "label": {
          "vi": "Hai hạng tử bậc ba triệt tiêu, ví dụ này còn bậc hai",
          "en": "The cubic terms cancel, leaving degree two in this example"
        },
        "badge": "3x³ − 3x³ = 0 → bậc 2"
      }
    ],
    [
      {
        "lesson": "m7-polynomial",
        "tone": "mint",
        "label": {
          "vi": "Phải thu gọn hết rồi mới đọc bậc của tổng đa thức",
          "en": "Always simplify completely before reading the degree of the sum"
        },
        "badge": "Bậc tổng ≤ bậc lớn nhất"
      }
    ]
  ],
  "captions": [
    [
      {
        "vi": "Cộng với x³ + x² − 2, cùng dấu ở bậc cao nhất",
        "en": "Add x³ + x² − 2, same sign on the leading term"
      },
      {
        "vi": "Cộng với −3x³ + x² − 2, trái dấu ở bậc cao nhất",
        "en": "Add −3x³ + x² − 2, opposite sign on the leading term"
      }
    ],
    [
      {
        "vi": "Tổng 4x³ + x² + 2x − 1 còn hạng tử bậc 3",
        "en": "The sum 4x³ + x² + 2x − 1 keeps its degree-3 term"
      },
      {
        "vi": "Tổng x² + 2x − 1 chỉ còn bậc cao nhất là 2",
        "en": "The sum x² + 2x − 1 now has highest degree 2"
      }
    ]
  ],
  "note": {
    "vi": "Bậc của tổng hai đa thức khác không không vượt quá bậc lớn nhất của hai đa thức ban đầu, nhưng có thể nhỏ hơn nếu các hạng tử bậc cao nhất triệt tiêu nhau. Nếu mọi hạng tử đều triệt tiêu hết cho ra đa thức 0 thì đa thức 0 không có bậc.",
    "en": "The degree of the sum of two polynomials cannot exceed the highest original degree, yet it can drop whenever the leading terms cancel. If every term cancels to give the zero polynomial, remember that the zero polynomial has no degree."
  },
  "check": {
    "question": {
      "vi": "Cho A(x) = 4x³ − 2x + 5 và B(x) = ax³ + 3x² + x. Muốn đa thức tổng A(x) + B(x) có bậc 2 thì hệ số a phải bằng bao nhiêu?",
      "en": "Given A(x) = 4x³ − 2x + 5 and B(x) = ax³ + 3x² + x, what value of a makes the sum A(x) + B(x) have degree 2?"
    },
    "choices": [
      {
        "vi": "a = −4, để hạng tử x³ triệt tiêu và còn lại 3x² bậc 2",
        "en": "a = −4, so the x³ terms cancel and 3x² remains as degree 2"
      },
      {
        "vi": "a = 0, vì bỏ hệ số x³ ở B(x) sẽ làm tổng giảm bậc",
        "en": "a = 0, because removing x³ from B(x) lowers the sum's degree"
      }
    ],
    "correct": 0,
    "why": {
      "vi": "Ta có A(x) + B(x) = (4 + a)x³ + 3x² − x + 5. Để tổng có bậc 2 thì 4 + a = 0 nên a = −4. Nếu chọn a = 0 thì vẫn còn 4x³ nên tổng vẫn có bậc 3.",
      "en": "Adding gives A(x) + B(x) = (4 + a)x³ + 3x² − x + 5. For degree 2 we need 4 + a = 0, so a = −4. Choosing a = 0 leaves 4x³, keeping degree 3."
    }
  },
  "art": {
    "1-0": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  <rect x=\"2\" y=\"2\" width=\"96\" height=\"56\" rx=\"6\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1.2\"/>\n  \n  \n  <rect x=\"9\" y=\"8\" width=\"32\" height=\"44\" rx=\"3\" fill=\"#EFF6FF\" stroke=\"#2563EB\" stroke-width=\"1.5\"/>\n  <g fill=\"#3B82F6\" stroke=\"#1D4ED8\" stroke-width=\"1\">\n    <rect x=\"13\" y=\"13\" width=\"11\" height=\"8\" rx=\"1.2\"/>\n    <rect x=\"26\" y=\"13\" width=\"11\" height=\"8\" rx=\"1.2\"/>\n    <rect x=\"13\" y=\"24\" width=\"11\" height=\"8\" rx=\"1.2\"/>\n    <rect x=\"26\" y=\"24\" width=\"11\" height=\"8\" rx=\"1.2\"/>\n  </g>\n  \n  <rect x=\"13\" y=\"42\" width=\"24\" height=\"5.5\" rx=\"2\" fill=\"#10B981\"/>\n  \n  <rect x=\"46\" y=\"16\" width=\"22\" height=\"36\" rx=\"3\" fill=\"#F1F5F9\" stroke=\"#94A3B8\" stroke-width=\"1.1\"/>\n  <rect x=\"51\" y=\"24\" width=\"12\" height=\"12\" rx=\"1.5\" fill=\"#34D399\" stroke=\"#047857\" stroke-width=\"1.1\"/>\n  \n  <rect x=\"73\" y=\"24\" width=\"19\" height=\"28\" rx=\"3\" fill=\"#F1F5F9\" stroke=\"#94A3B8\" stroke-width=\"1.1\"/>\n  <rect x=\"77\" y=\"31\" width=\"11\" height=\"5\" rx=\"1\" fill=\"#FBBF24\" stroke=\"#B45309\" stroke-width=\"1\"/>\n  <rect x=\"77\" y=\"39\" width=\"11\" height=\"5\" rx=\"1\" fill=\"#FBBF24\" stroke=\"#B45309\" stroke-width=\"1\"/>\n</svg>",
    "1-1": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  <rect x=\"2\" y=\"2\" width=\"96\" height=\"56\" rx=\"6\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1.2\"/>\n  \n  <rect x=\"9\" y=\"8\" width=\"32\" height=\"44\" rx=\"3\" fill=\"#FEF2F2\" stroke=\"#EF4444\" stroke-width=\"1.2\" stroke-dasharray=\"2.5 2\"/>\n  \n  <g fill=\"#3B82F6\" stroke=\"#1D4ED8\" stroke-width=\"0.9\">\n    <rect x=\"12\" y=\"12\" width=\"11\" height=\"6.5\" rx=\"1\"/>\n    <rect x=\"12\" y=\"21\" width=\"11\" height=\"6.5\" rx=\"1\"/>\n    <rect x=\"12\" y=\"30\" width=\"11\" height=\"6.5\" rx=\"1\"/>\n  </g>\n  \n  <g fill=\"#FFFFFF\" stroke=\"#DC2626\" stroke-width=\"1.1\" stroke-dasharray=\"2 1.2\">\n    <rect x=\"27\" y=\"12\" width=\"11\" height=\"6.5\" rx=\"1\"/>\n    <rect x=\"27\" y=\"21\" width=\"11\" height=\"6.5\" rx=\"1\"/>\n    <rect x=\"27\" y=\"30\" width=\"11\" height=\"6.5\" rx=\"1\"/>\n  </g>\n  \n  <line x1=\"11\" y1=\"38\" x2=\"39\" y2=\"11\" stroke=\"#DC2626\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n  \n  <circle cx=\"25\" cy=\"44.5\" r=\"3.2\" fill=\"none\" stroke=\"#DC2626\" stroke-width=\"1.5\"/>\n  \n  <rect x=\"46\" y=\"14\" width=\"22\" height=\"38\" rx=\"3\" fill=\"#F5F3FF\" stroke=\"#7C3AED\" stroke-width=\"1.6\"/>\n  <rect x=\"51\" y=\"22\" width=\"12\" height=\"12\" rx=\"1.5\" fill=\"#A78BFA\" stroke=\"#5B21B6\" stroke-width=\"1.2\"/>\n  <rect x=\"50\" y=\"42\" width=\"14\" height=\"5.5\" rx=\"2\" fill=\"#7C3AED\"/>\n  \n  <rect x=\"73\" y=\"24\" width=\"19\" height=\"28\" rx=\"3\" fill=\"#F1F5F9\" stroke=\"#94A3B8\" stroke-width=\"1.1\"/>\n  <rect x=\"77\" y=\"31\" width=\"11\" height=\"5\" rx=\"1\" fill=\"#FBBF24\" stroke=\"#B45309\" stroke-width=\"1\"/>\n  <rect x=\"77\" y=\"39\" width=\"11\" height=\"5\" rx=\"1\" fill=\"#FBBF24\" stroke=\"#B45309\" stroke-width=\"1\"/>\n</svg>"
  }
},
{
  "id": "s66",
  "grade": 7,
  "course": "toan7",
  "title": {
    "vi": "Vì sao biết cạnh huyền và một cạnh góc vuông là đủ kết luận hai tam giác vuông bằng nhau?",
    "en": "Why are the hypotenuse and one leg enough to prove two right triangles congruent?"
  },
  "rows": [
    [
      {
        "lesson": "m7-congruent-triangles",
        "tone": "gold",
        "label": {
          "vi": "So sánh hai tam giác vuông có cạnh huyền bằng nhau",
          "en": "Compare two right triangles with equal hypotenuses"
        },
        "badge": "∠A = ∠D = 90° · BC = EF"
      }
    ],
    [
      {
        "lesson": "m7-congruent-triangles",
        "tone": "blue",
        "label": {
          "vi": "Chỉ biết cạnh huyền, vẫn vẽ được nhiều tam giác khác hình",
          "en": "Knowing only the hypotenuse still allows differently shaped triangles"
        },
        "badge": "Chỉ 1 cạnh huyền → chưa đủ"
      },
      {
        "lesson": "m7-right-triangle-congruence",
        "tone": "violet",
        "label": {
          "vi": "Thêm một cạnh góc vuông bằng nhau, hình dáng được khóa chặt",
          "en": "Adding one equal leg locks the triangle into a single shape"
        },
        "badge": "BC = EF · AB = DE"
      }
    ],
    [
      {
        "lesson": "m7-right-triangle-congruence",
        "tone": "mint",
        "label": {
          "vi": "Huyền và một cạnh góc vuông đủ kết luận bằng nhau",
          "en": "Hypotenuse and one leg suffice for right-triangle congruence"
        },
        "badge": "△ABC = △DEF (ch–cgv)"
      }
    ]
  ],
  "captions": [
    [
      {
        "vi": "Hai cạnh góc vuông còn lại có thể dài ngắn khác nhau",
        "en": "The two legs can still vary in length"
      },
      {
        "vi": "Góc vuông cố định và hai cạnh khóa duy nhất đỉnh còn lại",
        "en": "The right angle and two sides fix the remaining vertex uniquely"
      }
    ],
    [
      {
        "vi": "Cùng cạnh huyền nhưng các góc nhọn lệch nên không bằng nhau",
        "en": "Same hypotenuse but different acute angles mean not congruent"
      },
      {
        "vi": "Kể cả khi xoay hay lật, viết đúng thứ tự đỉnh tương ứng",
        "en": "Even when rotated or flipped, match corresponding vertices in order"
      }
    ]
  ],
  "note": {
    "vi": "Với tam giác thường, biết hai cạnh bất kì chưa đủ để kết luận bằng nhau. Riêng với tam giác vuông, góc 90° đã biết sẵn nên nếu có thêm cạnh huyền bằng nhau và một cạnh góc vuông bằng nhau (trường hợp cạnh huyền – cạnh góc vuông), hai tam giác vuông chắc chắn bằng nhau dù có xoay hay lật vị trí.",
    "en": "For general triangles, two equal sides alone do not prove congruence. In right triangles, the 90° angle is already fixed, so an equal hypotenuse and one equal leg (HL congruence) guarantee the two triangles are congruent regardless of rotation or reflection."
  },
  "check": {
    "question": {
      "vi": "Hai tam giác vuông ABC (vuông tại A) và DEF (vuông tại E) có BC = DF và AB = DE. Cách viết bằng nhau nào đúng thứ tự đỉnh tương ứng?",
      "en": "Right triangles ABC (right angle at A) and DEF (right angle at E) satisfy BC = DF and AB = DE. Which congruence statement lists corresponding vertices in the right order?"
    },
    "choices": [
      {
        "vi": "△ABC = △DEF vì đọc theo thứ tự bảng chữ cái",
        "en": "△ABC = △DEF by listing vertices in alphabetical order"
      },
      {
        "vi": "△ABC = △EDF vì đỉnh góc vuông A ứng với E và B ứng với D",
        "en": "△ABC = △EDF because right vertex A matches E and B matches D"
      }
    ],
    "correct": 1,
    "why": {
      "vi": "Đỉnh góc vuông A phải tương ứng với đỉnh góc vuông E. Vì cạnh góc vuông AB = DE nên đỉnh B tương ứng với D, suy ra C tương ứng với F và cạnh huyền BC ứng với DF. Do đó viết đúng là △ABC = △EDF.",
      "en": "Right vertex A must match right vertex E. Since leg AB = DE, vertex B matches D, leaving C to match F and hypotenuse BC to match DF. Thus △ABC = △EDF."
    }
  },
  "art": {
    "1-0": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  <rect x=\"2\" y=\"2\" width=\"96\" height=\"56\" rx=\"6\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1.2\"/>\n  \n  <path d=\"M18 48 A32 32 0 0 1 82 48\" fill=\"none\" stroke=\"#CBD5E1\" stroke-width=\"1.2\" stroke-dasharray=\"2.5 2\"/>\n  \n  <polygon points=\"18,48 50,16 82,48\" fill=\"#A7F3D0\" fill-opacity=\"0.35\" stroke=\"#059669\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/>\n  \n  <polyline points=\"46.5,19.5 50,23 53.5,19.5\" fill=\"none\" stroke=\"#059669\" stroke-width=\"1.2\"/>\n  \n  <polygon points=\"18,48 75.6,28.8 82,48\" fill=\"#DDD6FE\" fill-opacity=\"0.45\" stroke=\"#7C3AED\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/>\n  \n  <polyline points=\"71.3,30.2 72.8,34.5 77.0,33.1\" fill=\"none\" stroke=\"#7C3AED\" stroke-width=\"1.2\"/>\n  \n  <line x1=\"18\" y1=\"48\" x2=\"82\" y2=\"48\" stroke=\"#2563EB\" stroke-width=\"2.4\" stroke-linecap=\"round\"/>\n  <line x1=\"48.5\" y1=\"45\" x2=\"48.5\" y2=\"51\" stroke=\"#1D4ED8\" stroke-width=\"1.4\"/>\n  <line x1=\"51.5\" y1=\"45\" x2=\"51.5\" y2=\"51\" stroke=\"#1D4ED8\" stroke-width=\"1.4\"/>\n  \n  <circle cx=\"50\" cy=\"16\" r=\"2.4\" fill=\"#059669\"/>\n  <circle cx=\"75.6\" cy=\"28.8\" r=\"2.4\" fill=\"#7C3AED\"/>\n</svg>",
    "1-1": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  <rect x=\"2\" y=\"2\" width=\"96\" height=\"56\" rx=\"6\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1.2\"/>\n  \n  <polygon points=\"14,48 14,20 35,48\" fill=\"#DBEAFE\" fill-opacity=\"0.45\" stroke=\"#64748B\" stroke-width=\"1.2\" stroke-linejoin=\"round\"/>\n  \n  <polyline points=\"14,43 19,43 19,48\" fill=\"none\" stroke=\"#D97706\" stroke-width=\"1.5\"/>\n  \n  <line x1=\"14\" y1=\"48\" x2=\"14\" y2=\"20\" stroke=\"#059669\" stroke-width=\"2.3\" stroke-linecap=\"round\"/>\n  <line x1=\"11.2\" y1=\"34\" x2=\"16.8\" y2=\"34\" stroke=\"#047857\" stroke-width=\"1.5\"/>\n  \n  <line x1=\"14\" y1=\"20\" x2=\"35\" y2=\"48\" stroke=\"#2563EB\" stroke-width=\"2.3\" stroke-linecap=\"round\"/>\n  <line x1=\"21.5\" y1=\"34.5\" x2=\"25.5\" y2=\"31.5\" stroke=\"#1D4ED8\" stroke-width=\"1.4\"/>\n  <line x1=\"23.5\" y1=\"37\" x2=\"27.5\" y2=\"34\" stroke=\"#1D4ED8\" stroke-width=\"1.4\"/>\n  \n  <polygon points=\"86,48 86,20 65,48\" fill=\"#EDE9FE\" fill-opacity=\"0.55\" stroke=\"#64748B\" stroke-width=\"1.2\" stroke-linejoin=\"round\"/>\n  \n  <polyline points=\"86,43 81,43 81,48\" fill=\"none\" stroke=\"#D97706\" stroke-width=\"1.5\"/>\n  \n  <line x1=\"86\" y1=\"48\" x2=\"86\" y2=\"20\" stroke=\"#059669\" stroke-width=\"2.3\" stroke-linecap=\"round\"/>\n  <line x1=\"83.2\" y1=\"34\" x2=\"88.8\" y2=\"34\" stroke=\"#047857\" stroke-width=\"1.5\"/>\n  \n  <line x1=\"86\" y1=\"20\" x2=\"65\" y2=\"48\" stroke=\"#2563EB\" stroke-width=\"2.3\" stroke-linecap=\"round\"/>\n  <line x1=\"78.5\" y1=\"34.5\" x2=\"74.5\" y2=\"31.5\" stroke=\"#1D4ED8\" stroke-width=\"1.4\"/>\n  <line x1=\"76.5\" y1=\"37\" x2=\"72.5\" y2=\"34\" stroke=\"#1D4ED8\" stroke-width=\"1.4\"/>\n  \n  <path d=\"M36 22 Q50 10 64 22\" fill=\"none\" stroke=\"#7C3AED\" stroke-width=\"1.4\" stroke-dasharray=\"2.5 2\"/>\n  <polygon points=\"65.5,23.5 63.8,18.8 60.5,22.2\" fill=\"#7C3AED\"/>\n  \n  <circle cx=\"14\" cy=\"48\" r=\"2.3\" fill=\"#D97706\"/>\n  <circle cx=\"86\" cy=\"48\" r=\"2.3\" fill=\"#D97706\"/>\n  <circle cx=\"14\" cy=\"20\" r=\"2.3\" fill=\"#059669\"/>\n  <circle cx=\"86\" cy=\"20\" r=\"2.3\" fill=\"#059669\"/>\n  <circle cx=\"35\" cy=\"48\" r=\"2.3\" fill=\"#2563EB\"/>\n  <circle cx=\"65\" cy=\"48\" r=\"2.3\" fill=\"#2563EB\"/>\n</svg>"
  }
},
{
  "id": "s67",
  "grade": 7,
  "course": "toan7",
  "title": {
    "vi": "Muốn đặt một điểm cách đều hai cổng A và B, có nhất thiết phải đặt đúng trung điểm?",
    "en": "To place a point equidistant from two gates A and B, must it be at the midpoint?"
  },
  "rows": [
    [
      {
        "lesson": "m7-geo-real",
        "tone": "gold",
        "label": {
          "vi": "Tìm vị trí đặt trạm nước cách đều hai cổng A và B",
          "en": "Find where to place a water station equidistant from gates A and B"
        },
        "badge": "PA = PB"
      }
    ],
    [
      {
        "lesson": "m7-geo-real",
        "tone": "blue",
        "label": {
          "vi": "Trên đoạn nối AB, chỉ có duy nhất trung điểm M cách đều",
          "en": "On segment AB itself, only the midpoint M is equidistant"
        },
        "badge": "MA = MB (1 điểm)"
      },
      {
        "lesson": "m7-isosceles",
        "tone": "violet",
        "label": {
          "vi": "Mọi điểm trên đường trung trực đều cách đều A và B",
          "en": "Every point on the perpendicular bisector is equidistant from A and B"
        },
        "badge": "P₁A = P₁B · P₂A = P₂B"
      }
    ],
    [
      {
        "lesson": "m7-isosceles",
        "tone": "mint",
        "label": {
          "vi": "Không nhất thiết ở trung điểm, cả đường trung trực đều hợp lệ",
          "en": "Not limited to the midpoint, the whole perpendicular bisector works"
        },
        "badge": "Vô số vị trí trên trung trực"
      }
    ]
  ],
  "captions": [
    [
      {
        "vi": "Xét các điểm nằm thẳng trên lối đi nối A và B",
        "en": "Consider points lying directly on the straight path AB"
      },
      {
        "vi": "Dựng đường thẳng vuông góc với AB ngay tại trung điểm M",
        "en": "Draw the line perpendicular to AB right at midpoint M"
      }
    ],
    [
      {
        "vi": "Dịch khỏi M trên đoạn AB sẽ gần một cổng hơn cổng kia",
        "en": "Moving off M along AB makes one gate closer than the other"
      },
      {
        "vi": "Mỗi điểm P tạo tam giác cân PAB có PA = PB",
        "en": "Each point P forms an isosceles triangle PAB with PA = PB"
      }
    ]
  ],
  "note": {
    "vi": "Trung điểm M chỉ là một điểm trong rất nhiều vị trí cách đều A và B. Theo tính chất đường trung trực và tam giác cân, mọi điểm nằm trên đường trung trực của đoạn thẳng AB đều cách đều hai đầu mút A và B, giúp ta chọn được vị trí thuận tiện mà không chắn lối đi thẳng AB.",
    "en": "The midpoint M is only one of infinitely many points equidistant from A and B. By the perpendicular bisector and isosceles triangle properties, every point on the perpendicular bisector of AB is equally far from A and B, allowing convenient placement off the direct path AB."
  },
  "check": {
    "question": {
      "vi": "Nhà trường muốn đặt một bảng tin cách đều hai cổng A và B nhưng không chắn lối đi thẳng nối A với B. Có thể đặt được không và đặt ở đâu?",
      "en": "A school wants to place a notice board equidistant from gates A and B without blocking the straight path AB. Is it possible, and where?"
    },
    "choices": [
      {
        "vi": "Không thể đặt, vì chỉ có duy nhất trung điểm M của đoạn AB mới cách đều hai cổng",
        "en": "Not possible, because only the midpoint M of segment AB is equidistant from both gates"
      },
      {
        "vi": "Đặt được tại bất kì điểm nào nằm trên đường trung trực của AB và khác trung điểm M",
        "en": "Yes, at any point on the perpendicular bisector of AB other than the midpoint M"
      }
    ],
    "correct": 1,
    "why": {
      "vi": "Mọi điểm trên đường trung trực của đoạn thẳng AB đều cách đều A và B. Chỉ cần chọn một điểm trên đường trung trực đó nằm lệch khỏi đoạn thẳng AB (khác M) là vừa cách đều hai cổng vừa không chắn lối đi.",
      "en": "Every point on the perpendicular bisector of AB is equidistant from A and B. Picking any point on that line other than M keeps the distance equal without blocking the path AB."
    }
  },
  "art": {
    "1-0": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  <rect x=\"2\" y=\"2\" width=\"96\" height=\"56\" rx=\"6\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1.2\"/>\n  \n  <line x1=\"16\" y1=\"36\" x2=\"84\" y2=\"36\" stroke=\"#1E293B\" stroke-width=\"2\" stroke-linecap=\"round\"/>\n  \n  <line x1=\"33\" y1=\"33\" x2=\"33\" y2=\"39\" stroke=\"#059669\" stroke-width=\"1.6\"/>\n  <line x1=\"67\" y1=\"33\" x2=\"67\" y2=\"39\" stroke=\"#059669\" stroke-width=\"1.6\"/>\n  \n  <path d=\"M16 24 Q26 17 36 24\" fill=\"none\" stroke=\"#EF4444\" stroke-width=\"1.3\" stroke-dasharray=\"2 1.5\"/>\n  <path d=\"M36 24 Q60 12 84 24\" fill=\"none\" stroke=\"#EF4444\" stroke-width=\"1.3\" stroke-dasharray=\"2 1.5\"/>\n  <circle cx=\"36\" cy=\"36\" r=\"2.8\" fill=\"#FFFFFF\" stroke=\"#DC2626\" stroke-width=\"1.6\"/>\n  <line x1=\"34\" y1=\"43\" x2=\"38\" y2=\"47\" stroke=\"#DC2626\" stroke-width=\"1.5\"/>\n  <line x1=\"38\" y1=\"43\" x2=\"34\" y2=\"47\" stroke=\"#DC2626\" stroke-width=\"1.5\"/>\n  \n  <circle cx=\"50\" cy=\"36\" r=\"3.6\" fill=\"#059669\" stroke=\"#FFFFFF\" stroke-width=\"1.2\"/>\n  \n  <circle cx=\"16\" cy=\"36\" r=\"3.2\" fill=\"#2563EB\" stroke=\"#FFFFFF\" stroke-width=\"1.1\"/>\n  <circle cx=\"84\" cy=\"36\" r=\"3.2\" fill=\"#2563EB\" stroke=\"#FFFFFF\" stroke-width=\"1.1\"/>\n</svg>",
    "1-1": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  <rect x=\"2\" y=\"2\" width=\"96\" height=\"56\" rx=\"6\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1.2\"/>\n  \n  <line x1=\"20\" y1=\"46\" x2=\"80\" y2=\"46\" stroke=\"#1E293B\" stroke-width=\"2\" stroke-linecap=\"round\"/>\n  \n  <line x1=\"50\" y1=\"6\" x2=\"50\" y2=\"54\" stroke=\"#059669\" stroke-width=\"2\" stroke-linecap=\"round\"/>\n  \n  <polyline points=\"50,41 55,41 55,46\" fill=\"none\" stroke=\"#059669\" stroke-width=\"1.4\"/>\n  \n  <line x1=\"35\" y1=\"43.5\" x2=\"35\" y2=\"48.5\" stroke=\"#1E293B\" stroke-width=\"1.4\"/>\n  <line x1=\"65\" y1=\"43.5\" x2=\"65\" y2=\"48.5\" stroke=\"#1E293B\" stroke-width=\"1.4\"/>\n  \n  <line x1=\"50\" y1=\"12\" x2=\"20\" y2=\"46\" stroke=\"#7C3AED\" stroke-width=\"1.5\" stroke-dasharray=\"3 2\"/>\n  <line x1=\"50\" y1=\"12\" x2=\"80\" y2=\"46\" stroke=\"#7C3AED\" stroke-width=\"1.5\" stroke-dasharray=\"3 2\"/>\n  \n  <line x1=\"33\" y1=\"27\" x2=\"37\" y2=\"31\" stroke=\"#7C3AED\" stroke-width=\"1.3\"/>\n  <line x1=\"67\" y1=\"27\" x2=\"63\" y2=\"31\" stroke=\"#7C3AED\" stroke-width=\"1.3\"/>\n  \n  <line x1=\"50\" y1=\"27\" x2=\"20\" y2=\"46\" stroke=\"#2563EB\" stroke-width=\"1.7\"/>\n  <line x1=\"50\" y1=\"27\" x2=\"80\" y2=\"46\" stroke=\"#2563EB\" stroke-width=\"1.7\"/>\n  \n  <circle cx=\"50\" cy=\"12\" r=\"3\" fill=\"#7C3AED\" stroke=\"#FFFFFF\" stroke-width=\"1\"/>\n  <circle cx=\"50\" cy=\"27\" r=\"3\" fill=\"#2563EB\" stroke=\"#FFFFFF\" stroke-width=\"1\"/>\n  <circle cx=\"50\" cy=\"46\" r=\"2.8\" fill=\"#059669\" stroke=\"#FFFFFF\" stroke-width=\"1\"/>\n  \n  <circle cx=\"20\" cy=\"46\" r=\"3.2\" fill=\"#1E293B\" stroke=\"#FFFFFF\" stroke-width=\"1\"/>\n  <circle cx=\"80\" cy=\"46\" r=\"3.2\" fill=\"#1E293B\" stroke=\"#FFFFFF\" stroke-width=\"1\"/>\n</svg>"
  }
},
{
  "id": "s68",
  "grade": 7,
  "course": "cross",
  "title": {
    "vi": "Hai nhóm cùng đo một hiện tượng, phép so sánh nào đáng tin hơn?",
    "en": "When two groups measure the same phenomenon, which comparison is more trustworthy?"
  },
  "rows": [
    [
      {
        "lesson": "p7-methods",
        "tone": "gold",
        "label": {
          "vi": "Hai nhóm đo thời gian tan đường ở 20°C và 60°C",
          "en": "Two groups time sugar dissolving at 20°C and 60°C"
        },
        "badge": "Cùng thang đo 0–100 s"
      }
    ],
    [
      {
        "lesson": "p7-methods",
        "tone": "blue",
        "label": {
          "vi": "Nhóm 1 chỉ đổi nhiệt độ, giữ nguyên các điều kiện khác",
          "en": "Group 1 changes only temperature and keeps other conditions fixed"
        },
        "badge": "90 s → 30 s · đổi 1 biến"
      },
      {
        "lesson": "m7-data-problems",
        "tone": "violet",
        "label": {
          "vi": "Nhóm 2 vừa tăng nhiệt độ vừa khuấy thêm ở cốc ấm",
          "en": "Group 2 raises temperature and also stirs the warmer cup"
        },
        "badge": "90 s → 15 s · đổi 2 biến"
      }
    ],
    [
      {
        "lesson": "m7-data-problems",
        "tone": "mint",
        "label": {
          "vi": "Phép đo chỉ đáng tin kết luận khi giữ nguyên yếu tố khác",
          "en": "A comparison supports a fair conclusion only when other factors stay constant"
        },
        "badge": "Quan sát ≠ kết luận nguyên nhân"
      }
    ]
  ],
  "captions": [
    [
      {
        "vi": "Cả hai cốc cùng 100 mL nước và đều không khuấy",
        "en": "Both cups hold 100 mL of water and neither is stirred"
      },
      {
        "vi": "Cốc 60°C lại được khuấy nên trộn lẫn hai tác động",
        "en": "The 60°C cup is also stirred, mixing two effects together"
      }
    ],
    [
      {
        "vi": "Chênh lệch 60 giây chỉ do thay đổi nhiệt độ nước",
        "en": "The 60-second drop comes solely from changing water temperature"
      },
      {
        "vi": "Thấy tan nhanh 15 giây nhưng chưa tách được nguyên nhân",
        "en": "It dissolves in 15 seconds, but the cause cannot be isolated"
      }
    ]
  ],
  "note": {
    "vi": "Cả hai biểu đồ đều vẽ trên cùng một thang đo từ 0 đến 100 giây và ghi nhận kết quả quan sát thật. Tuy nhiên, chỉ thí nghiệm công bằng của nhóm 1 (chỉ thay đổi nhiệt độ, giữ nguyên lượng nước, lượng đường và cách khuấy) mới đủ cơ sở kết luận nhiệt độ làm đường tan nhanh hơn.",
    "en": "Both charts use the exact same 0–100 s scale and report real observations. However, only Group 1's fair test—changing temperature alone while keeping water volume, sugar amount, and stirring identical—supports concluding that higher temperature speeds up dissolving."
  },
  "check": {
    "question": {
      "vi": "Muốn kiểm tra ánh sáng có giúp cây đậu cao nhanh hơn không, nhóm A đặt hai chậu cùng lượng nước ở chỗ sáng và chỗ tối, còn nhóm B đặt chậu ở chỗ sáng nhưng tưới gấp đôi nước. Kết luận của nhóm nào đáng tin hơn?",
      "en": "To test whether light helps bean plants grow taller, Group A gives equal water to pots in light and dark, while Group B gives the lit pot twice as much water. Whose conclusion is more trustworthy?"
    },
    "choices": [
      {
        "vi": "Nhóm A, vì chỉ thay đổi ánh sáng và giữ nguyên lượng nước",
        "en": "Group A, because only light is changed while water is held constant"
      },
      {
        "vi": "Nhóm B, vì chậu ở chỗ sáng cao vượt trội hơn hẳn trên biểu đồ",
        "en": "Group B, because the lit plant's bar looks much taller on the chart"
      }
    ],
    "correct": 0,
    "why": {
      "vi": "Nhóm B thay đổi cùng lúc cả ánh sáng và lượng nước nên không thể biết cây cao hơn là nhờ ánh sáng hay nhờ nhiều nước hơn. Nhóm A kiểm soát lượng nước như nhau nên phép so sánh mới công bằng và đáng tin.",
      "en": "Group B changes both light and water at once, so you cannot tell which factor caused the extra growth. Group A holds water constant, making the comparison fair and trustworthy."
    }
  },
  "art": {
    "1-0": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  <rect x=\"2\" y=\"2\" width=\"96\" height=\"56\" rx=\"6\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1.2\"/>\n  \n  <line x1=\"16\" y1=\"10\" x2=\"16\" y2=\"48\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  <line x1=\"16\" y1=\"48\" x2=\"66\" y2=\"48\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  \n  <g stroke=\"#CBD5E1\" stroke-width=\"0.8\" stroke-dasharray=\"2 1.5\">\n    <line x1=\"16\" y1=\"39\" x2=\"66\" y2=\"39\"/>\n    <line x1=\"16\" y1=\"30\" x2=\"66\" y2=\"30\"/>\n    <line x1=\"16\" y1=\"21\" x2=\"66\" y2=\"21\"/>\n    <line x1=\"16\" y1=\"12\" x2=\"66\" y2=\"12\"/>\n  </g>\n  \n  <rect x=\"23\" y=\"15.6\" width=\"14\" height=\"32.4\" rx=\"1.5\" fill=\"#60A5FA\" stroke=\"#1D4ED8\" stroke-width=\"1.2\"/>\n  \n  <rect x=\"44\" y=\"37.2\" width=\"14\" height=\"10.8\" rx=\"1.5\" fill=\"#F59E0B\" stroke=\"#B45309\" stroke-width=\"1.2\"/>\n  \n  <rect x=\"71\" y=\"12\" width=\"21\" height=\"36\" rx=\"3\" fill=\"#ECFDF5\" stroke=\"#059669\" stroke-width=\"1.3\"/>\n  \n  <circle cx=\"81.5\" cy=\"20\" r=\"3\" fill=\"#F59E0B\"/>\n  \n  <rect x=\"75.5\" y=\"28\" width=\"12\" height=\"3.5\" rx=\"1.5\" fill=\"#10B981\"/>\n  \n  <rect x=\"75.5\" y=\"36\" width=\"12\" height=\"3.5\" rx=\"1.5\" fill=\"#10B981\"/>\n  \n  <polyline points=\"77.5,43.5 80.5,46 85.5,41.5\" fill=\"none\" stroke=\"#059669\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n</svg>",
    "1-1": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  <rect x=\"2\" y=\"2\" width=\"96\" height=\"56\" rx=\"6\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1.2\"/>\n  \n  <line x1=\"16\" y1=\"10\" x2=\"16\" y2=\"48\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  <line x1=\"16\" y1=\"48\" x2=\"66\" y2=\"48\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  \n  <g stroke=\"#CBD5E1\" stroke-width=\"0.8\" stroke-dasharray=\"2 1.5\">\n    <line x1=\"16\" y1=\"39\" x2=\"66\" y2=\"39\"/>\n    <line x1=\"16\" y1=\"30\" x2=\"66\" y2=\"30\"/>\n    <line x1=\"16\" y1=\"21\" x2=\"66\" y2=\"21\"/>\n    <line x1=\"16\" y1=\"12\" x2=\"66\" y2=\"12\"/>\n  </g>\n  \n  <rect x=\"23\" y=\"15.6\" width=\"14\" height=\"32.4\" rx=\"1.5\" fill=\"#60A5FA\" stroke=\"#1D4ED8\" stroke-width=\"1.2\"/>\n  \n  <rect x=\"44\" y=\"42.6\" width=\"14\" height=\"5.4\" rx=\"1.5\" fill=\"#A78BFA\" stroke=\"#6D28D9\" stroke-width=\"1.2\"/>\n  \n  <path d=\"M47 36 Q51 32 55 36 Q51 39 48 36\" fill=\"none\" stroke=\"#7C3AED\" stroke-width=\"1.4\" stroke-linecap=\"round\"/>\n  \n  <rect x=\"71\" y=\"12\" width=\"21\" height=\"36\" rx=\"3\" fill=\"#FEF2F2\" stroke=\"#DC2626\" stroke-width=\"1.3\"/>\n  \n  <circle cx=\"81.5\" cy=\"20\" r=\"3\" fill=\"#F59E0B\"/>\n  \n  <circle cx=\"81.5\" cy=\"29\" r=\"3\" fill=\"#7C3AED\"/>\n  \n  <rect x=\"75.5\" y=\"36\" width=\"12\" height=\"3.5\" rx=\"1.5\" fill=\"#10B981\"/>\n  \n  <line x1=\"78.5\" y1=\"41.5\" x2=\"84.5\" y2=\"46.5\" stroke=\"#DC2626\" stroke-width=\"1.6\" stroke-linecap=\"round\"/>\n  <line x1=\"84.5\" y1=\"41.5\" x2=\"78.5\" y2=\"46.5\" stroke=\"#DC2626\" stroke-width=\"1.6\" stroke-linecap=\"round\"/>\n</svg>"
  }
},
{
  "id": "s69",
  "grade": 7,
  "course": "cross",
  "title": {
    "vi": "Gỗ trong thân cây lấy carbon từ đâu?",
    "en": "Where does the carbon in wood come from?"
  },
  "rows": [
    [
      {
        "lesson": "c7-molecules",
        "tone": "blue",
        "label": {
          "vi": "Khí carbon dioxide trong không khí",
          "en": "Carbon dioxide in air"
        },
        "badge": "CO₂"
      },
      {
        "lesson": "b7-plant-transport",
        "tone": "blue",
        "label": {
          "vi": "Nước do rễ hút từ đất",
          "en": "Water absorbed by roots"
        },
        "badge": "H₂O"
      }
    ],
    [
      {
        "lesson": "b7-photosynthesis",
        "tone": "mint",
        "label": {
          "vi": "Lá quang hợp nhờ năng lượng ánh sáng",
          "en": "Leaves use light energy for photosynthesis"
        },
        "badge": {
          "vi": "Sinh học × Vật lý",
          "en": "Biology × Physics"
        }
      }
    ],
    [
      {
        "lesson": "c7-molecules",
        "tone": "gold",
        "label": {
          "vi": "Đường có chứa carbon",
          "en": "Sugar contains carbon"
        },
        "badge": "C₆H₁₂O₆"
      },
      {
        "lesson": "b7-photosynthesis",
        "tone": "blue",
        "label": {
          "vi": "Khí oxygen thoát ra",
          "en": "Oxygen is released"
        },
        "badge": "O₂"
      }
    ],
    [
      {
        "lesson": "b7-growth",
        "tone": "peach",
        "label": {
          "vi": "Cây tạo cellulose trong thành tế bào gỗ",
          "en": "Plants build cellulose in wood cell walls"
        },
        "badge": {
          "vi": "Thân cây",
          "en": "Tree trunk"
        }
      },
      {
        "lesson": "b7-respiration",
        "tone": "violet",
        "label": {
          "vi": "Sinh vật hô hấp hiếu khí",
          "en": "Organisms respire aerobically"
        },
        "badge": {
          "vi": "Hô hấp",
          "en": "Respiration"
        }
      }
    ]
  ],
  "captions": [
    [
      {
        "vi": "Đi qua khí khổng vào lá",
        "en": "Enters the leaf through stomata"
      },
      {
        "vi": "Theo mạch gỗ lên lá",
        "en": "Travels to leaves in xylem"
      }
    ],
    [
      {
        "vi": "Carbon từ CO₂ đi vào đường",
        "en": "Carbon from CO₂ enters sugars"
      },
      {
        "vi": "Quang hợp cũng giải phóng O₂",
        "en": "Photosynthesis also releases O₂"
      }
    ],
    [
      {
        "vi": "Một phần đường dùng để tạo vật liệu",
        "en": "Some sugar supplies building material"
      },
      {
        "vi": "O₂ có thể được dùng cho",
        "en": "O₂ can be used for"
      }
    ]
  ],
  "note": {
    "vi": "Trong mô hình CO₂, chấm sẫm là carbon. Hãy tìm chữ C trong công thức đường. Ánh sáng cung cấp năng lượng, còn carbon để tạo gỗ chủ yếu đến từ CO₂. Rễ vẫn cần hút nước và chất khoáng.",
    "en": "The dark dot in CO₂ is carbon. Find C in the sugar formula. Light supplies energy, while most carbon in wood comes from CO₂. Roots still take up water and minerals."
  },
  "check": {
    "question": {
      "vi": "Một cây được trồng trong nước có đủ chất khoáng, không dùng đất. Carbon để tạo thân mới chủ yếu đến từ đâu?",
      "en": "A plant grows without soil in water with minerals. Where does most carbon in its new stem come from?"
    },
    "choices": [
      {
        "vi": "Từ khoáng chất hòa tan",
        "en": "From dissolved minerals"
      },
      {
        "vi": "Từ CO₂ lá hấp thụ",
        "en": "From CO₂ taken up by leaves"
      }
    ],
    "correct": 1,
    "why": {
      "vi": "Không cần đất để lá nhận CO₂ từ không khí. Chính nguyên tử C trong CO₂ đi vào chất hữu cơ của cây.",
      "en": "Leaves take up CO₂ from air even without soil. Its carbon enters organic compounds in the plant."
    }
  },
  "art": {
    "0-0": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\"><path d=\"M23 30H77\" stroke=\"#334870\" stroke-width=\"8\"/><circle cx=\"22\" cy=\"30\" r=\"14\" fill=\"#d45745\"/><circle cx=\"78\" cy=\"30\" r=\"14\" fill=\"#d45745\"/><circle cx=\"50\" cy=\"30\" r=\"12\" fill=\"#223754\"/></svg>",
    "0-1": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\"><path d=\"M50 3Q9 54 50 56Q91 54 50 3\" fill=\"#429de8\"/><path d=\"M36 35Q32 45 44 49\" stroke=\"white\" stroke-width=\"4\" fill=\"none\"/></svg>",
    "1-0": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\"><path d=\"M17 47Q12 6 86 6Q79 59 17 47\" fill=\"#30ad74\"/><path d=\"M7 54L74 14M34 39L37 21M51 29L67 31\" stroke=\"#074d47\" stroke-width=\"3\" fill=\"none\"/></svg>",
    "3-0": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\"><path d=\"M24 10H74V50H24Q6 30 24 10\" fill=\"#d99548\"/><path d=\"M25 20h43M18 35h47M32 42h31\" stroke=\"#965632\" stroke-width=\"2\"/><ellipse cx=\"74\" cy=\"30\" rx=\"16\" ry=\"20\" fill=\"#ffe0a0\" stroke=\"#925029\" stroke-width=\"2\"/><ellipse cx=\"74\" cy=\"30\" rx=\"11\" ry=\"14\" fill=\"#ffe0a0\" stroke=\"#925029\" stroke-width=\"2\"/><ellipse cx=\"74\" cy=\"30\" rx=\"6\" ry=\"8\" fill=\"#ffe0a0\" stroke=\"#925029\" stroke-width=\"2\"/></svg>"
  }
},
{
  "id": "s70",
  "grade": 7,
  "course": "cross",
  "title": {
    "vi": "Vì sao ao nhiều rong vẫn có thể thiếu O₂ gần sáng?",
    "en": "Why can a pond full of plants run low on O₂ near dawn?"
  },
  "rows": [
    [
      {
        "lesson": "p7-light-shadow",
        "tone": "gold",
        "label": {
          "vi": "Ban ngày có ánh sáng",
          "en": "Daylight"
        },
        "badge": {
          "vi": "Vật lý",
          "en": "Physics"
        }
      },
      {
        "lesson": "b7-photosynthesis",
        "tone": "violet",
        "label": {
          "vi": "Ban đêm không đủ ánh sáng",
          "en": "Too little light at night"
        },
        "badge": {
          "vi": "Sinh học",
          "en": "Biology"
        }
      }
    ],
    [
      {
        "lesson": "b7-photosynthesis",
        "tone": "mint",
        "label": {
          "vi": "Rong và tảo quang hợp, tạo O₂",
          "en": "Aquatic plants and algae release O₂"
        },
        "badge": {
          "vi": "Quang hợp",
          "en": "Photosynthesis"
        }
      },
      {
        "lesson": "b7-respiration",
        "tone": "rose",
        "label": {
          "vi": "Hô hấp vẫn tiêu thụ O₂",
          "en": "Respiration still uses O₂"
        },
        "badge": {
          "vi": "Hô hấp",
          "en": "Respiration"
        }
      }
    ],
    [
      {
        "lesson": "c7-molecules",
        "tone": "blue",
        "label": {
          "vi": "Lượng O₂ hòa tan trong nước",
          "en": "Dissolved oxygen in water"
        },
        "badge": {
          "vi": "Hóa học",
          "en": "Chemistry"
        }
      }
    ],
    [
      {
        "lesson": "m7-data",
        "tone": "gold",
        "label": {
          "vi": "Cuối chiều có thể cao",
          "en": "May be high in late afternoon"
        },
        "badge": {
          "vi": "Ví dụ · 17:00",
          "en": "Example · 5 pm"
        }
      },
      {
        "lesson": "m7-data",
        "tone": "violet",
        "label": {
          "vi": "Gần sáng có thể thấp",
          "en": "May be low near dawn"
        },
        "badge": {
          "vi": "Ví dụ · 05:00",
          "en": "Example · 5 am"
        }
      }
    ],
    [
      {
        "lesson": "b7-animal-exchange",
        "tone": "peach",
        "label": {
          "vi": "Cá lấy O₂ hòa tan qua mang",
          "en": "Fish take up dissolved O₂ through their gills"
        },
        "badge": {
          "vi": "Cá trong ao",
          "en": "Pond fish"
        }
      }
    ]
  ],
  "captions": [
    [
      {
        "vi": "Cung cấp năng lượng cho quang hợp",
        "en": "Provides energy for photosynthesis"
      },
      {
        "vi": "Quang hợp ngừng, hô hấp tiếp diễn",
        "en": "Photosynthesis stops, respiration continues"
      }
    ],
    [
      {
        "vi": "Bổ sung O₂ vào nước",
        "en": "Adds O₂ to the water"
      },
      {
        "vi": "Lấy bớt O₂ từ nước",
        "en": "Removes O₂ from the water"
      }
    ],
    [
      {
        "vi": "Khi lượng tạo ra lớn hơn lượng dùng",
        "en": "When production exceeds use"
      },
      {
        "vi": "Sau một đêm liên tục tiêu thụ O₂",
        "en": "After a night of continuous O₂ use"
      }
    ],
    [
      {
        "vi": "Nhiều O₂ hơn để cá sử dụng",
        "en": "More O₂ available to fish"
      },
      {
        "vi": "Ít O₂ hơn để cá sử dụng",
        "en": "Less O₂ available to fish"
      }
    ]
  ],
  "note": {
    "vi": "Rong cũng hô hấp cả ngày lẫn đêm. Cá và nhiều vi sinh vật cũng dùng O₂. Gió, nhiệt độ và dòng nước còn có thể làm thay đổi lượng O₂ hòa tan. Hai giờ trên chỉ là ví dụ.",
    "en": "Aquatic plants also respire day and night. Fish and many microbes use O₂ too. Wind, temperature and currents also affect dissolved O₂. The times are examples."
  },
  "check": {
    "question": {
      "vi": "Muốn kiểm tra lượng O₂ có giảm qua đêm, con nên so hai lần đo nào ở cùng chỗ và cùng độ sâu?",
      "en": "Which two readings at the same location and depth would test for an overnight drop?"
    },
    "choices": [
      {
        "vi": "Chiều nay và sáng sớm mai",
        "en": "This afternoon and early tomorrow"
      },
      {
        "vi": "Trưa nay và chiều hôm nay",
        "en": "Noon and this afternoon"
      }
    ],
    "correct": 0,
    "why": {
      "vi": "Hai lần đo cần nằm ở hai đầu khoảng thời gian muốn tìm hiểu. Lặp lại nhiều đêm để xem kết quả có giống nhau không.",
      "en": "Measure on either side of the period in question. Repeat over several nights to see if the pattern holds."
    }
  },
  "art": {
    "0-0": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\"><g transform=\"translate(14 0) scale(.62)\"><circle cx=\"50\" cy=\"26\" r=\"15\" fill=\"#ffbd30\"/><path d=\"M50 2v6m0 36v7M26 26h6m36 0h6M32 8l5 5m26 26 5 5M32 44l5-5M63 13l5-5\" stroke=\"#c45b0c\" stroke-width=\"3\" stroke-linecap=\"round\"/></g><path d=\"M3 34H97V58H3Z\" fill=\"#99ddfa\"/><path d=\"M18 58Q14 40 10 38M18 58Q23 37 35 36M71 58Q68 44 62 41M71 58L82 38\" stroke=\"#138461\" stroke-width=\"4\" fill=\"none\"/></svg>",
    "0-1": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\"><path d=\"M55 2A15 15 0 1 0 68 23Q48 24 55 2\" fill=\"#6653b4\"/><path d=\"M3 34H97V58H3Z\" fill=\"#99ddfa\"/><path d=\"M18 58Q14 40 10 38M18 58Q23 37 35 36M71 58Q68 44 62 41M71 58L82 38\" stroke=\"#138461\" stroke-width=\"4\" fill=\"none\"/></svg>",
    "4-0": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\"><path d=\"M3 22L26 33 3 47Z\" fill=\"#de701d\"/><ellipse cx=\"44\" cy=\"33\" rx=\"29\" ry=\"15\" fill=\"#f69b35\"/><circle cx=\"60\" cy=\"29\" r=\"3\" fill=\"#172e50\"/><path d=\"M49 22Q41 34 50 44\" fill=\"none\" stroke=\"#a44621\" stroke-width=\"3\"/><g fill=\"none\" stroke=\"#267cc2\" stroke-width=\"2\"><circle cx=\"80\" cy=\"24\" r=\"4\"/><circle cx=\"90\" cy=\"11\" r=\"6\"/></g></svg>"
  }
},
{
  "id": "s71",
  "grade": 7,
  "course": "cross",
  "title": {
    "vi": "Từ hạt gạo đến vòng quay bánh xe",
    "en": "From a grain of rice to a turning wheel"
  },
  "rows": [
    [
      {
        "lesson": "b7-photosynthesis",
        "tone": "mint",
        "label": {
          "vi": "Cây lúa tạo đường nhờ ánh sáng",
          "en": "Rice plants use light to make sugars"
        },
        "badge": {
          "vi": "Quang hợp",
          "en": "Photosynthesis"
        }
      }
    ],
    [
      {
        "lesson": "b7-water-nutrients",
        "tone": "gold",
        "label": {
          "vi": "Tinh bột dự trữ trong hạt gạo",
          "en": "Starch stored in rice grains"
        },
        "badge": {
          "vi": "Thức ăn",
          "en": "Food"
        }
      },
      {
        "lesson": "b7-animal-exchange",
        "tone": "blue",
        "label": {
          "vi": "O₂ trong không khí",
          "en": "O₂ in the air"
        },
        "badge": {
          "vi": "Hơi thở",
          "en": "Breathing"
        }
      }
    ],
    [
      {
        "lesson": "b7-respiration",
        "tone": "violet",
        "label": {
          "vi": "Tế bào cơ phân giải glucose nhờ O₂",
          "en": "Muscle cells break down glucose using O₂"
        },
        "badge": {
          "vi": "Hô hấp hiếu khí",
          "en": "Aerobic respiration"
        }
      }
    ],
    [
      {
        "lesson": "b7-metabolism",
        "tone": "peach",
        "label": {
          "vi": "Cơ co, chân đạp bàn đạp",
          "en": "Muscles contract to push the pedals"
        },
        "badge": {
          "vi": "Sinh học",
          "en": "Biology"
        }
      }
    ],
    [
      {
        "lesson": "p7-friction",
        "tone": "mint",
        "label": {
          "vi": "Bánh sau đẩy mặt đường về sau",
          "en": "The rear tyre pushes back on the road"
        },
        "badge": {
          "vi": "Vật lý",
          "en": "Physics"
        }
      }
    ],
    [
      {
        "lesson": "p7-speed",
        "tone": "blue",
        "label": {
          "vi": "Xe có thể tăng tốc về phía trước",
          "en": "The bike can speed up forwards"
        },
        "badge": {
          "vi": "Chuyển động",
          "en": "Motion"
        }
      }
    ]
  ],
  "captions": [
    [
      {
        "vi": "Một phần đường chuyển thành tinh bột",
        "en": "Some sugar is converted to starch"
      },
      {
        "vi": "Quang hợp còn bổ sung O₂ vào không khí",
        "en": "Photosynthesis also adds O₂ to the air"
      }
    ],
    [
      {
        "vi": "Tinh bột được tiêu hóa thành glucose, máu vận chuyển đến cơ",
        "en": "Starch is digested into glucose, carried to muscles by blood"
      },
      {
        "vi": "O₂ từ phổi theo máu tới cơ",
        "en": "Blood carries O₂ from lungs to muscles"
      }
    ],
    [
      {
        "vi": "Một phần năng lượng giải phóng giúp cơ co",
        "en": "Some released energy powers muscle contraction"
      }
    ],
    [
      {
        "vi": "Xích truyền chuyển động đến bánh sau",
        "en": "The chain drives the rear wheel"
      }
    ],
    [
      {
        "vi": "Ma sát của mặt đường đẩy bánh sau về trước",
        "en": "Road friction pushes the rear tyre forwards"
      }
    ]
  ],
  "note": {
    "vi": "Có hai câu hỏi khác nhau. Năng lượng để đạp đến từ đâu? Lực nào từ bên ngoài giúp xe tiến lên? Thức ăn cung cấp năng lượng, còn mặt đường tạo lực đẩy lên bánh xe chủ động khi lốp bám đường.",
    "en": "Where does the energy to pedal come from? What external force helps the bike move? Food supplies energy. The road pushes the driving tyre forward when it grips."
  },
  "check": {
    "question": {
      "vi": "Xe được kê để bánh sau quay trong không khí. Vì sao chân vẫn đạp mà xe đứng yên?",
      "en": "The rear wheel spins in the air on a stand. Why does the bike stay in place despite pedalling?"
    },
    "choices": [
      {
        "vi": "Bánh sau không đẩy được mặt đường",
        "en": "The rear wheel cannot push the road"
      },
      {
        "vi": "Cơ chân không còn dùng năng lượng",
        "en": "Leg muscles no longer use energy"
      }
    ],
    "correct": 0,
    "why": {
      "vi": "Cơ vẫn dùng năng lượng để quay bánh. Bánh sau không chạm đường nên không nhận được lực ma sát đẩy tới từ đường.",
      "en": "Muscles still use energy to turn the wheel. Without contact, the rear tyre gets no forward friction force from the road."
    }
  },
  "art": {
    "0-0": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\"><path d=\"M17 47Q12 6 86 6Q79 59 17 47\" fill=\"#30ad74\"/><path d=\"M7 54L74 14M34 39L37 21M51 29L67 31\" stroke=\"#074d47\" stroke-width=\"3\" fill=\"none\"/></svg>",
    "1-0": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\"><path fill=\"white\" stroke=\"#b77b37\" stroke-width=\"2\" d=\"M12 30Q10 15 27 16Q36 0 48 12Q62 4 70 16Q87 12 88 30Z\"/><path d=\"M7 28H93Q86 54 50 54Q14 54 7 28\" fill=\"#2875bc\"/><path d=\"M24 35Q50 49 76 35\" fill=\"none\" stroke=\"white\" stroke-width=\"3\"/></svg>",
    "1-1": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\"><g fill=\"#ca5042\" stroke=\"#923138\" stroke-width=\"2\"><circle cx=\"35\" cy=\"30\" r=\"17\"/><circle cx=\"65\" cy=\"30\" r=\"17\"/></g></svg>",
    "4-0": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\"><g stroke=\"#224267\" fill=\"none\" stroke-width=\"3\"><circle cx=\"20\" cy=\"39\" r=\"16\"/><circle cx=\"80\" cy=\"39\" r=\"16\"/><path d=\"M32 10H46M63 6H72\"/></g><path d=\"M20 39L39 17H70L48 39H20M36 10L48 39M66 6L80 39\" stroke=\"#118568\" fill=\"none\" stroke-width=\"4\"/><circle cx=\"48\" cy=\"39\" r=\"5\" fill=\"#e18922\"/></svg>"
  }
},
{
  "id": "s72",
  "grade": 7,
  "course": "cross",
  "title": {
    "vi": "Trong tối, dơi biết vật cản ở xa hay gần bằng cách nào?",
    "en": "How can a bat judge distance in the dark?"
  },
  "rows": [
    [
      {
        "lesson": "p7-sound",
        "tone": "violet",
        "label": {
          "vi": "Dơi phát một xung siêu âm",
          "en": "A bat sends out an ultrasonic pulse"
        },
        "badge": {
          "vi": "Vật lý",
          "en": "Physics"
        }
      }
    ],
    [
      {
        "lesson": "p7-sound-reflection",
        "tone": "blue",
        "label": {
          "vi": "Âm tới vật cản rồi phản xạ về tai",
          "en": "Sound reflects from an obstacle back to the ears"
        },
        "badge": {
          "vi": "Hai lượt",
          "en": "Round trip"
        }
      }
    ],
    [
      {
        "lesson": "p7-speed",
        "tone": "gold",
        "label": {
          "vi": "Tốc độ âm trong không khí",
          "en": "Speed of sound in air"
        },
        "badge": "≈ 340 m/s"
      },
      {
        "lesson": "m7-rational",
        "tone": "mint",
        "label": {
          "vi": "Thời gian chờ tiếng vọng",
          "en": "Echo delay"
        },
        "badge": "0,02 s · 20 ms"
      }
    ],
    [
      {
        "lesson": "m7-proportional",
        "tone": "blue",
        "label": {
          "vi": "Âm đi cả hai lượt dài 6,8 m",
          "en": "Sound travels 6.8 m in total"
        },
        "badge": "340 × 0,02 = 6,8"
      }
    ],
    [
      {
        "lesson": "p7-speed",
        "tone": "peach",
        "label": {
          "vi": "Vật cản cách dơi khoảng 3,4 m",
          "en": "The obstacle is about 3.4 m away"
        },
        "badge": "6,8 : 2 = 3,4"
      }
    ],
    [
      {
        "lesson": "b7-responses",
        "tone": "mint",
        "label": {
          "vi": "Dơi có thể đổi hướng để tránh vật cản",
          "en": "The bat can turn to avoid the obstacle"
        },
        "badge": {
          "vi": "Cảm ứng",
          "en": "Response"
        }
      }
    ]
  ],
  "captions": [
    [
      {
        "vi": "Âm truyền trong không khí",
        "en": "Sound travels through air"
      }
    ],
    [
      {
        "vi": "Muốn tính đường đi, cần biết tốc độ",
        "en": "To find the path length we need speed"
      },
      {
        "vi": "Tính từ lúc phát đến lúc nhận",
        "en": "Measure from emission to reception"
      }
    ],
    [
      {
        "vi": "Nhân tốc độ với thời gian",
        "en": "Multiply speed by time"
      },
      {
        "vi": "Dùng thời gian cho cả hai lượt",
        "en": "Use the full round-trip time"
      }
    ],
    [
      {
        "vi": "Chia đôi vì âm đi rồi quay lại",
        "en": "Halve the distance for the one-way trip"
      }
    ],
    [
      {
        "vi": "Thông tin từ tiếng vọng giúp định hướng",
        "en": "The echo helps the bat navigate"
      }
    ]
  ],
  "note": {
    "vi": "Ta coi dơi và vật cản đứng yên trong lúc âm đi và về. Dơi không cần làm phép nhân như con. Hệ thần kinh của dơi dùng độ trễ của tiếng vọng để ước lượng khoảng cách.",
    "en": "Treat the bat and obstacle as stationary during the round trip. The bat does not do written arithmetic. Its nervous system uses the echo delay to estimate distance."
  },
  "check": {
    "question": {
      "vi": "Cùng tốc độ âm, tiếng vọng thứ hai về sau thời gian gấp đôi. Vật thứ hai ở đâu?",
      "en": "At the same sound speed, the second echo takes twice as long. Where is the second object?"
    },
    "choices": [
      {
        "vi": "Cách dơi bằng một nửa",
        "en": "Half as far away"
      },
      {
        "vi": "Cách dơi xa gấp đôi",
        "en": "Twice as far away"
      }
    ],
    "correct": 1,
    "why": {
      "vi": "Thời gian gấp đôi thì cả đường đi lẫn đường về đều dài gấp đôi. Chia cả hai tổng cho 2 vẫn giữ nguyên tỉ lệ.",
      "en": "Doubling the delay doubles the round trip. Halving both round trips preserves that ratio."
    }
  },
  "art": {
    "0-0": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\"><path fill=\"#503e87\" d=\"M50 25Q22 0 2 15Q15 18 11 36Q26 28 33 44Q44 39 50 55Q56 39 67 44Q74 28 89 36Q85 18 98 15Q78 0 50 25\"/><path d=\"M39 26L41 6 50 16 59 6 61 26Z\" fill=\"#352b65\"/><circle cx=\"46\" cy=\"22\" r=\"2\" fill=\"white\"/><circle cx=\"54\" cy=\"22\" r=\"2\" fill=\"white\"/></svg>",
    "1-0": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\"><path d=\"M87 5V55\" stroke=\"#4a5272\" stroke-width=\"7\"/><path d=\"M8 18H81L70 10M81 18L70 26\" fill=\"none\" stroke=\"#2860c6\" stroke-width=\"4\"/><path d=\"M81 42H8L20 34M8 42L20 50\" stroke=\"#168664\" fill=\"none\" stroke-width=\"4\"/></svg>"
  }
},
{
  "id": "s73",
  "grade": 7,
  "course": "cross",
  "title": {
    "vi": "Vì sao đứng dưới tán cây thường thấy mát hơn ngoài nắng?",
    "en": "Why does standing under a tree canopy usually feel cooler than in direct sun?"
  },
  "rows": [
    [
      {
        "lesson": "p7-light-shadow",
        "tone": "gold",
        "label": {
          "vi": "Cùng một sân trường và cùng thời điểm trưa nắng",
          "en": "Same schoolyard at the exact same sunny noon moment"
        },
        "badge": {
          "vi": "Cùng sân · cùng giờ",
          "en": "Same yard · same time"
        }
      }
    ],
    [
      {
        "lesson": "p7-light-shadow",
        "tone": "blue",
        "label": {
          "vi": "Tán lá chắn một phần tia nắng chiếu xuống người",
          "en": "The leaf canopy blocks part of the sunlight"
        },
        "badge": {
          "vi": "Vật lý · bóng râm",
          "en": "Physics · shade"
        }
      },
      {
        "lesson": "b7-water-nutrients",
        "tone": "mint",
        "label": {
          "vi": "Rễ hút nước từ đất theo mạch gỗ lên lá",
          "en": "Roots absorb soil water and lift it through xylem"
        },
        "badge": {
          "vi": "Sinh học · mạch gỗ",
          "en": "Biology · xylem"
        }
      }
    ],
    [
      {
        "lesson": "p7-light-shadow",
        "tone": "peach",
        "label": {
          "vi": "Người và mặt sân nhận ít năng lượng bức xạ hơn",
          "en": "Body and ground receive less direct solar radiation"
        },
        "badge": {
          "vi": "Ít bức xạ trực tiếp",
          "en": "Less direct radiation"
        }
      },
      {
        "lesson": "b7-plant-transport",
        "tone": "violet",
        "label": {
          "vi": "Nước bay hơi trong lá, hơi nước thoát qua khí khổng",
          "en": "Water evaporates inside leaves and vapour exits through stomata"
        },
        "badge": {
          "vi": "Thoát hơi nước",
          "en": "Transpiration"
        }
      }
    ],
    [
      {
        "lesson": "b7-plant-transport",
        "tone": "mint",
        "label": {
          "vi": "Hai cơ chế hội tụ giúp vùng dưới tán dễ mát hơn",
          "en": "Both mechanisms combine to help cool the space beneath"
        },
        "badge": {
          "vi": "Che nắng + bay hơi",
          "en": "Shade + evaporation"
        }
      }
    ],
    [
      {
        "lesson": "p7-methods",
        "tone": "blue",
        "label": {
          "vi": "Phân biệt cảm giác mát, nhiệt độ mặt sân và không khí",
          "en": "Distinguish how cool it feels, surface temperature, and air temperature"
        },
        "badge": {
          "vi": "Đo có kiểm soát",
          "en": "Fair measurement"
        }
      }
    ]
  ],
  "captions": [
    [
      {
        "vi": "Ánh sáng truyền thẳng gặp tán lá dày",
        "en": "Straight light rays strike the leafy canopy"
      },
      {
        "vi": "Cây có dòng nước liên tục từ đất lên tán",
        "en": "A steady stream of water moves from soil to leaves"
      }
    ],
    [
      {
        "vi": "Vùng tối dưới tán giảm nắng chiếu trực tiếp",
        "en": "Shade beneath the canopy cuts direct sunlight"
      },
      {
        "vi": "Sự bay hơi nước ở lá cần hấp thụ năng lượng",
        "en": "Evaporating water from leaves absorbs energy"
      }
    ],
    [
      {
        "vi": "Da và mặt sân đỡ nóng lên vì nắng",
        "en": "Skin and pavement heat up less under shade"
      },
      {
        "vi": "Lá và không khí sát tán có thể hạ nhiệt thêm",
        "en": "Leaves and nearby air can cool further"
      }
    ],
    [
      {
        "vi": "Đo nhiệt độ không khí cần che nắng cho nhiệt kế",
        "en": "Measure air temperature with a shaded, ventilated thermometer"
      }
    ]
  ],
  "note": {
    "vi": "Cảm giác mát dưới tán cây đến từ hai nhánh kết hợp là chắn bớt bức xạ nắng trực tiếp và hơi nước thoát ra từ lá bay hơi lấy bớt năng lượng. Tuy nhiên không thể khẳng định dưới cây luôn mát hơn mọi mái che (còn tùy độ dày tán, gió, độ ẩm và vật liệu mái). Khi so sánh nhiệt độ không khí, tuyệt đối không phơi trực tiếp nhiệt kế dưới nắng vì nhiệt kế sẽ nóng lên do hấp thụ bức xạ.",
    "en": "Feeling cooler under a tree comes from two combined pathways—blocking direct solar radiation and evaporative cooling from leaf transpiration. A tree is not guaranteed to be cooler than every roof (canopy density, breeze, humidity, and roof material all matter). Never leave a thermometer in direct sunlight to measure air temperature."
  },
  "check": {
    "question": {
      "vi": "Vào buổi trưa đất quá khô, cây đóng bớt khí khổng nên giảm thoát hơi nước. Khi đó đứng dưới tán cây có còn mát hơn ngoài nắng không và vì sao?",
      "en": "On a very dry noon, a tree partially closes its stomata and reduces transpiration. Can standing under its canopy still feel cooler than direct sun, and why?"
    },
    "choices": [
      {
        "vi": "Vẫn có thể mát hơn, vì tán lá vẫn chắn bớt ánh nắng chiếu trực tiếp",
        "en": "It can still feel cooler, because the canopy still blocks direct sunlight"
      },
      {
        "vi": "Không còn mát hơn chút nào, vì cây chỉ làm mát nhờ thoát hơi nước",
        "en": "Not at all cooler, because trees cool only through transpiration"
      }
    ],
    "correct": 0,
    "why": {
      "vi": "Khi thoát hơi nước giảm, hiệu ứng làm mát do bay hơi yếu đi nhưng nhánh vật lý là tán lá chắn bớt bức xạ mặt trời chiếu xuống da và mặt sân vẫn còn tác dụng.",
      "en": "Reduced transpiration weakens evaporative cooling, yet the physical shading effect of the canopy blocking direct solar radiation still remains."
    }
  },
  "art": {
    "1-0": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  <rect x=\"2\" y=\"2\" width=\"96\" height=\"56\" rx=\"6\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1.2\"/>\n  \n  <circle cx=\"15\" cy=\"12\" r=\"5\" fill=\"#FBBF24\" stroke=\"#D97706\" stroke-width=\"1.3\"/>\n  \n  <line x1=\"6\" y1=\"50\" x2=\"94\" y2=\"50\" stroke=\"#64748B\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n  \n  <rect x=\"8\" y=\"48.5\" width=\"34\" height=\"3\" rx=\"1\" fill=\"#FCA5A5\"/>\n  \n  <rect x=\"48\" y=\"48.5\" width=\"42\" height=\"3\" rx=\"1\" fill=\"#93C5FD\"/>\n  \n  <g stroke=\"#F59E0B\" stroke-width=\"1.4\" stroke-linecap=\"round\">\n    <line x1=\"15\" y1=\"19\" x2=\"21\" y2=\"46\"/>\n    <line x1=\"21\" y1=\"17\" x2=\"31\" y2=\"46\"/>\n    \n    <line x1=\"26\" y1=\"14\" x2=\"54\" y2=\"21\"/>\n    <line x1=\"28\" y1=\"10\" x2=\"66\" y2=\"16\"/>\n  </g>\n  \n  <circle cx=\"26\" cy=\"36\" r=\"2.6\" fill=\"#EF4444\"/>\n  <line x1=\"26\" y1=\"39\" x2=\"26\" y2=\"47\" stroke=\"#EF4444\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n  \n  <rect x=\"65\" y=\"30\" width=\"6\" height=\"20\" rx=\"1\" fill=\"#92400E\"/>\n  <ellipse cx=\"68\" cy=\"22\" rx=\"20\" ry=\"11\" fill=\"#34D399\" stroke=\"#047857\" stroke-width=\"1.5\"/>\n  \n  <circle cx=\"56\" cy=\"38\" r=\"2.6\" fill=\"#2563EB\"/>\n  <line x1=\"56\" y1=\"41\" x2=\"56\" y2=\"48\" stroke=\"#2563EB\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n</svg>",
    "2-1": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  <rect x=\"2\" y=\"2\" width=\"96\" height=\"56\" rx=\"6\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1.2\"/>\n  \n  <rect x=\"6\" y=\"45\" width=\"88\" height=\"10\" rx=\"2\" fill=\"#E7D8C9\" stroke=\"#A16207\" stroke-width=\"1\"/>\n  \n  <path d=\"M50 45 L42 52 M50 45 L50 53 M50 45 L58 52\" fill=\"none\" stroke=\"#92400E\" stroke-width=\"1.6\" stroke-linecap=\"round\"/>\n  \n  <rect x=\"45\" y=\"26\" width=\"10\" height=\"19\" fill=\"#B45309\" stroke=\"#78350F\" stroke-width=\"1.1\"/>\n  <line x1=\"50\" y1=\"44\" x2=\"50\" y2=\"27\" stroke=\"#38BDF8\" stroke-width=\"2.4\" stroke-dasharray=\"2.5 2\"/>\n  <polygon points=\"50,24.5 47.5,28.5 52.5,28.5\" fill=\"#0284C7\"/>\n  \n  <ellipse cx=\"50\" cy=\"21\" rx=\"22\" ry=\"10\" fill=\"#86EFAC\" stroke=\"#15803D\" stroke-width=\"1.5\"/>\n  \n  <circle cx=\"38\" cy=\"49\" r=\"1.8\" fill=\"#0284C7\"/>\n  <circle cx=\"62\" cy=\"49\" r=\"1.8\" fill=\"#0284C7\"/>\n  \n  <g fill=\"none\" stroke=\"#2563EB\" stroke-width=\"1.5\" stroke-linecap=\"round\">\n    <path d=\"M36 14 Q34 10 37 7\"/>\n    <path d=\"M50 11 Q48 7 51 4\"/>\n    <path d=\"M64 14 Q62 10 65 7\"/>\n  </g>\n  \n  <path d=\"M22 22 Q26 16 32 15\" fill=\"none\" stroke=\"#7C3AED\" stroke-width=\"1.4\" stroke-dasharray=\"2 1.5\"/>\n  <polygon points=\"33.5,14.8 29.8,13.2 30.5,16.8\" fill=\"#7C3AED\"/>\n  <path d=\"M78 22 Q74 16 68 15\" fill=\"none\" stroke=\"#7C3AED\" stroke-width=\"1.4\" stroke-dasharray=\"2 1.5\"/>\n  <polygon points=\"66.5,14.8 69.5,16.8 70.2,13.2\" fill=\"#7C3AED\"/>\n</svg>"
  }
},
{
  "id": "s74",
  "grade": 7,
  "course": "cross",
  "title": {
    "vi": "Vì sao thấy chớp rồi mới nghe sấm, và khoảng chờ cho biết gì?",
    "en": "Why do we see lightning before hearing thunder, and what does the delay tell us?"
  },
  "rows": [
    [
      {
        "lesson": "p7-light-shadow",
        "tone": "gold",
        "label": {
          "vi": "Một tia sét phóng điện làm nóng không khí cực nhanh",
          "en": "A lightning discharge heats surrounding air extremely rapidly"
        },
        "badge": {
          "vi": "Cùng 1 sự kiện",
          "en": "One single event"
        }
      }
    ],
    [
      {
        "lesson": "p7-light-shadow",
        "tone": "blue",
        "label": {
          "vi": "Ánh sáng chớp truyền gần như tức thì tới mắt",
          "en": "The flash of light reaches our eyes almost instantly"
        },
        "badge": "≈ 300 000 km/s"
      },
      {
        "lesson": "p7-sound",
        "tone": "violet",
        "label": {
          "vi": "Không khí giãn nở đột ngột tạo sóng âm tiếng sấm",
          "en": "Rapid air expansion creates the thunder sound wave"
        },
        "badge": "≈ 340 m/s"
      }
    ],
    [
      {
        "lesson": "p7-speed",
        "tone": "peach",
        "label": {
          "vi": "Cùng quãng đường, tín hiệu đi nhanh hơn đến trước",
          "en": "Over the same distance, the faster signal arrives first"
        },
        "badge": {
          "vi": "Vật lý · tốc độ",
          "en": "Physics · speed"
        }
      },
      {
        "lesson": "p7-speed",
        "tone": "mint",
        "label": {
          "vi": "Ví dụ ghi hình đo tiếng sấm trễ sau 4 giây",
          "en": "A recorded example measures thunder arriving 4 seconds later"
        },
        "badge": "Δt = 4 s"
      }
    ],
    [
      {
        "lesson": "m7-proportional",
        "tone": "blue",
        "label": {
          "vi": "Quãng đường tỉ lệ thuận thời gian chờ một chiều",
          "en": "Distance is proportional to the one-way delay time"
        },
        "badge": "340 × 4 = 1 360 m"
      }
    ],
    [
      {
        "lesson": "m7-proportional",
        "tone": "gold",
        "label": {
          "vi": "Chỉ là khoảng ước lượng gần đúng từ nơi an toàn",
          "en": "Only a rough distance estimate made from indoors"
        },
        "badge": "≈ 1,36 km"
      }
    ]
  ],
  "captions": [
    [
      {
        "vi": "Phát ra ánh sáng truyền cực nhanh qua không khí",
        "en": "Emits light travelling extremely fast through air"
      },
      {
        "vi": "Sóng âm truyền chậm hơn ánh sáng rất nhiều lần",
        "en": "Sound travels vastly slower than light"
      }
    ],
    [
      {
        "vi": "Ta bỏ qua thời gian truyền ánh sáng rất nhỏ",
        "en": "Light travel time is tiny enough to ignore"
      },
      {
        "vi": "Thời gian trễ gần bằng thời gian âm đi một chiều",
        "en": "The delay roughly equals one-way sound travel time"
      }
    ],
    [
      {
        "vi": "Nhân tốc độ âm 340 m/s với thời gian chờ",
        "en": "Multiply 340 m/s sound speed by the delay"
      },
      {
        "vi": "Không chia đôi vì âm chỉ đi từ sét tới người",
        "en": "Do not halve because sound travels one way only"
      }
    ],
    [
      {
        "vi": "Nhiệt độ không khí và điểm phóng điện làm số liệu xấp xỉ",
        "en": "Air temperature and bolt path make the value approximate"
      }
    ]
  ],
  "note": {
    "vi": "Chớp và sấm sinh ra cùng một lúc từ sự phóng điện, nhưng ánh sáng đi nhanh hơn âm thanh rất nhiều lần nên ta thấy chớp trước. Với ví dụ ghi hình giả định trễ 4 giây và tốc độ âm gần đúng 340 m/s, khoảng cách ước lượng là 340 × 4 = 1 360 m (khoảng 1,36 km). Đây chỉ là ước lượng gần đúng, không phải phép đo chính xác và tuyệt đối không dùng làm mốc an toàn khi có giông sét; khi có giông hãy ở trong nhà an toàn.",
    "en": "Lightning and thunder start at the exact same instant, but light travels far faster than sound. For a 4-second recorded delay at roughly 340 m/s, the estimated one-way distance is 340 × 4 = 1,360 m (about 1.36 km). This is only an approximation, never a safety rule—always stay indoors during thunderstorms."
  },
  "check": {
    "question": {
      "vi": "Ở bài con dơi (s72), ta lấy tốc độ nhân thời gian rồi chia đôi, còn khi ước lượng khoảng cách tia sét từ khoảng chờ chớp – sấm thì không chia đôi. Vì sao?",
      "en": "In the bat diagram (s72) we multiply speed by time and divide by 2, whereas for lightning-to-thunder delay we do not divide by 2. Why?"
    },
    "choices": [
      {
        "vi": "Vì sóng âm của tiếng sấm truyền nhanh gấp đôi sóng siêu âm của dơi",
        "en": "Because thunder travels twice as fast as a bat's ultrasound"
      },
      {
        "vi": "Vì tiếng sấm chỉ đi một chiều từ sét tới người, không đi rồi dội ngược lại",
        "en": "Because thunder travels one way from lightning to listener, not out and back"
      }
    ],
    "correct": 1,
    "why": {
      "vi": "Cả hai đều truyền trong không khí với tốc độ âm xấp xỉ 340 m/s. Tiếng vọng của dơi đi hai lượt (đi tới vật cản rồi phản xạ quay về) nên phải chia đôi, còn tiếng sấm chỉ truyền một lượt từ tia sét đến tai người.",
      "en": "Both travel through air at roughly 340 m/s. A bat's echo makes a round trip (out and back) so we halve it, while thunder travels only one way from the bolt to the listener."
    }
  },
  "art": {
    "1-0": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  <rect x=\"2\" y=\"2\" width=\"96\" height=\"56\" rx=\"6\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1.2\"/>\n  \n  <path d=\"M8 16 Q8 10 14 10 Q18 7 23 11 Q27 11 27 16 Z\" fill=\"#64748B\"/>\n  <polyline points=\"17,16 12,29 17,29 13,44\" fill=\"none\" stroke=\"#F59E0B\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n  \n  <polygon points=\"80,28 87,21 94,28\" fill=\"#475569\"/>\n  <rect x=\"81.5\" y=\"28\" width=\"11\" height=\"17\" fill=\"#E2E8F0\" stroke=\"#475569\" stroke-width=\"1.3\"/>\n  <rect x=\"84.5\" y=\"32\" width=\"5\" height=\"5\" fill=\"#FEF08A\" stroke=\"#475569\" stroke-width=\"1\"/>\n  \n  <line x1=\"22\" y1=\"24\" x2=\"77\" y2=\"24\" stroke=\"#F59E0B\" stroke-width=\"2.2\" stroke-linecap=\"round\"/>\n  <polygon points=\"80,24 75,21.5 75,26.5\" fill=\"#F59E0B\"/>\n  \n  <line x1=\"22\" y1=\"40\" x2=\"77\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"1.2\" stroke-dasharray=\"2.5 2\"/>\n  <path d=\"M28 34 A7 7 0 0 1 28 46\" fill=\"none\" stroke=\"#7C3AED\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n  <path d=\"M36 32 A10 10 0 0 1 36 48\" fill=\"none\" stroke=\"#7C3AED\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n  <path d=\"M45 31 A12 12 0 0 1 45 49\" fill=\"none\" stroke=\"#A78BFA\" stroke-width=\"1.6\" stroke-linecap=\"round\"/>\n  \n  <line x1=\"17\" y1=\"53\" x2=\"87\" y2=\"53\" stroke=\"#334155\" stroke-width=\"1.2\"/>\n  <line x1=\"17\" y1=\"50.5\" x2=\"17\" y2=\"55.5\" stroke=\"#334155\" stroke-width=\"1.2\"/>\n  <line x1=\"87\" y1=\"50.5\" x2=\"87\" y2=\"55.5\" stroke=\"#334155\" stroke-width=\"1.2\"/>\n</svg>",
    "2-1": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  <rect x=\"2\" y=\"2\" width=\"96\" height=\"56\" rx=\"6\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1.2\"/>\n  \n  \n  <circle cx=\"14\" cy=\"24\" r=\"3.5\" fill=\"#F59E0B\" stroke=\"#B45309\" stroke-width=\"1.2\"/>\n  \n  <g stroke=\"#7C3AED\" stroke-width=\"2.2\" stroke-linecap=\"round\">\n    <line x1=\"18\" y1=\"24\" x2=\"31\" y2=\"24\"/>\n    <line x1=\"33\" y1=\"24\" x2=\"49\" y2=\"24\"/>\n    <line x1=\"51\" y1=\"24\" x2=\"67\" y2=\"24\"/>\n    <line x1=\"69\" y1=\"24\" x2=\"82\" y2=\"24\"/>\n  </g>\n  <polygon points=\"85,24 80,21.2 80,26.8\" fill=\"#7C3AED\"/>\n  \n  <g stroke=\"#1E293B\" stroke-width=\"1.4\">\n    <line x1=\"32\" y1=\"19\" x2=\"32\" y2=\"29\"/>\n    <line x1=\"50\" y1=\"19\" x2=\"50\" y2=\"29\"/>\n    <line x1=\"68\" y1=\"19\" x2=\"68\" y2=\"29\"/>\n  </g>\n  \n  <rect x=\"85\" y=\"19\" width=\"7\" height=\"10\" rx=\"1\" fill=\"#2563EB\"/>\n  \n  <g fill=\"#A7F3D0\" stroke=\"#059669\" stroke-width=\"1.2\">\n    <rect x=\"15\" y=\"38\" width=\"16\" height=\"8\" rx=\"2\"/>\n    <rect x=\"33\" y=\"38\" width=\"16\" height=\"8\" rx=\"2\"/>\n    <rect x=\"51\" y=\"38\" width=\"16\" height=\"8\" rx=\"2\"/>\n    <rect x=\"69\" y=\"38\" width=\"16\" height=\"8\" rx=\"2\"/>\n  </g>\n  \n  <path d=\"M16 14 Q50 5 83 14\" fill=\"none\" stroke=\"#059669\" stroke-width=\"1.5\" stroke-dasharray=\"3 2\"/>\n  <polygon points=\"85,14.5 80.5,11.5 79.8,15.5\" fill=\"#059669\"/>\n</svg>"
  }
},
{
  "id": "s75",
  "grade": 8,
  "course": "cross",
  "title": {
    "vi": "Vì sao chạy xong, tim vẫn đập nhanh dù chân đã dừng?",
    "en": "Why does the heart keep beating fast right after running even though the legs have stopped?"
  },
  "rows": [
    [
      {
        "lesson": "b8-movement",
        "tone": "gold",
        "label": {
          "vi": "Khi chạy, cơ chân co mạnh và tiêu thụ nhiều năng lượng",
          "en": "While running, leg muscles contract strongly and use much energy"
        },
        "badge": {
          "vi": "Vận động bên ngoài",
          "en": "External motion"
        }
      }
    ],
    [
      {
        "lesson": "b8-breathing",
        "tone": "blue",
        "label": {
          "vi": "Ta thở nhanh hơn để lấy O₂ và thải CO₂",
          "en": "We breathe faster to take in O₂ and release CO₂"
        },
        "badge": {
          "vi": "Hô hấp · O₂/CO₂",
          "en": "Breathing · O₂/CO₂"
        }
      },
      {
        "lesson": "b8-circulation",
        "tone": "rose",
        "label": {
          "vi": "Tim đập nhanh hơn, tăng lượng máu đến cơ",
          "en": "The heart beats faster to supply more blood to muscles"
        },
        "badge": {
          "vi": "Tuần hoàn · máu",
          "en": "Circulation · blood"
        }
      }
    ],
    [
      {
        "lesson": "b8-movement",
        "tone": "peach",
        "label": {
          "vi": "Lúc t = 3 phút, chân dừng lại ngay trên sân",
          "en": "At t = 3 minutes, the legs stop moving right away"
        },
        "badge": {
          "vi": "t = 3 phút (dừng)",
          "en": "t = 3 min (stop)"
        }
      },
      {
        "lesson": "b8-circulation",
        "tone": "violet",
        "label": {
          "vi": "Bên trong cơ thể vẫn cần thời gian hồi phục dần",
          "en": "Internal recovery processes still take time to settle"
        },
        "badge": {
          "vi": "Hồi phục bên trong",
          "en": "Internal recovery"
        }
      }
    ],
    [
      {
        "lesson": "m8-functions-graphs",
        "tone": "mint",
        "label": {
          "vi": "Đồ thị mẫu cho thấy nhịp tim giảm dần về 80 nhịp/phút",
          "en": "The sample graph shows heart rate drifting down to 80 bpm"
        },
        "badge": "140 → 115 → 80 nhịp/phút"
      }
    ],
    [
      {
        "lesson": "m8-functions-graphs",
        "tone": "blue",
        "label": {
          "vi": "Đang giảm không có nghĩa là đã về mức ban đầu",
          "en": "Decreasing does not mean it has returned to baseline"
        },
        "badge": "115 > 80 (t = 4 phút)"
      }
    ]
  ],
  "captions": [
    [
      {
        "vi": "Nhu cầu trao đổi khí của cơ tăng cao",
        "en": "Working muscles demand faster gas exchange"
      },
      {
        "vi": "Cần tăng tốc độ vận chuyển khí và tỏa nhiệt",
        "en": "Faster blood flow moves gases and helps release heat"
      }
    ],
    [
      {
        "vi": "Hoạt động chạy bên ngoài ngừng ở phút thứ 3",
        "en": "External running stops at minute 3"
      },
      {
        "vi": "Tim và phổi tiếp tục hỗ trợ cơ hồi phục",
        "en": "Heart and lungs keep supporting muscle recovery"
      }
    ],
    [
      {
        "vi": "Mốc t = 3 phút đánh dấu điểm bắt đầu hạ nhịp",
        "en": "t = 3 min marks when the rate begins to drop"
      },
      {
        "vi": "Máu vẫn chuyển O₂, thải CO₂ và điều hòa nhiệt",
        "en": "Blood keeps delivering O₂, clearing CO₂, and shedding heat"
      }
    ],
    [
      {
        "vi": "So giá trị tại t = 4 phút với mức ban đầu",
        "en": "Compare the reading at t = 4 min with baseline"
      }
    ]
  ],
  "note": {
    "vi": "Cử động chân có thể dừng tức thì, nhưng bên trong cơ thể vẫn cần thêm thời gian để tiếp tục vận chuyển O₂, thải CO₂, tỏa bớt nhiệt và đưa hoạt động điều hòa thần kinh về trạng thái nghỉ. Số liệu 80, 140, 115 nhịp/phút trong đồ thị chỉ là dữ liệu minh họa hư cấu để học cách đọc xu hướng, không phải ngưỡng chẩn đoán sức khỏe.",
    "en": "Leg motion can stop immediately, yet inside the body it takes extra time to finish transporting O₂ and CO₂, releasing heat, and letting autonomic control settle back to rest. The numbers 80, 140, and 115 bpm are fictional illustrative data for reading trends, not medical thresholds."
  },
  "check": {
    "question": {
      "vi": "Trên đồ thị minh họa, lúc t = 3 phút chân dừng chạy (140 nhịp/phút), đến t = 4 phút nhịp tim còn 115 nhịp/phút (mức ban đầu là 80 nhịp/phút). Nhận xét nào đúng?",
      "en": "In the sample graph, running stops at t = 3 min (140 bpm) and by t = 4 min heart rate is 115 bpm (baseline is 80 bpm). Which statement is right?"
    },
    "choices": [
      {
        "vi": "Nhịp tim đã giảm nên cơ thể đã hồi phục hoàn toàn về mức ban đầu",
        "en": "Heart rate dropped, so the body has already returned to baseline"
      },
      {
        "vi": "Nhịp tim đang giảm dần nhưng vẫn cao hơn mức ban đầu 35 nhịp/phút",
        "en": "Heart rate is decreasing yet still sits 35 bpm above baseline"
      }
    ],
    "correct": 1,
    "why": {
      "vi": "Từ phút thứ 3 đến phút thứ 4, nhịp tim giảm 140 − 115 = 25 nhịp/phút (xu hướng đang giảm), nhưng 115 vẫn lớn hơn mức ban đầu 80 tới 35 nhịp/phút nên chưa trở về mức nghỉ.",
      "en": "From minute 3 to 4, heart rate falls by 140 − 115 = 25 bpm (decreasing), yet 115 is still 35 bpm above the 80 bpm baseline, so recovery is not finished."
    }
  },
  "art": {
    "1-0": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  <rect x=\"2\" y=\"2\" width=\"96\" height=\"56\" rx=\"6\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1.2\"/>\n  \n  <path d=\"M18 16 C11 16 9 25 10 34 C11 39 16 40 18 37 Z\" fill=\"#BFDBFE\" stroke=\"#2563EB\" stroke-width=\"1.3\"/>\n  <path d=\"M21 16 C28 16 30 25 29 34 C28 39 23 40 21 37 Z\" fill=\"#BFDBFE\" stroke=\"#2563EB\" stroke-width=\"1.3\"/>\n  <line x1=\"19.5\" y1=\"10\" x2=\"19.5\" y2=\"20\" stroke=\"#1D4ED8\" stroke-width=\"1.6\" stroke-linecap=\"round\"/>\n  \n  <path d=\"M50 38 C42 32 39 26 42 21 C45 17 49 19 50 22 C51 19 55 17 58 21 C61 26 58 32 50 38 Z\" fill=\"#FCA5A5\" stroke=\"#DC2626\" stroke-width=\"1.5\"/>\n  <path d=\"M40 16 A13 13 0 0 1 60 16\" fill=\"none\" stroke=\"#EF4444\" stroke-width=\"1.3\" stroke-dasharray=\"2.5 2\"/>\n  \n  <rect x=\"74\" y=\"18\" width=\"16\" height=\"20\" rx=\"6\" fill=\"#FDE68A\" stroke=\"#D97706\" stroke-width=\"1.4\"/>\n  <line x1=\"78\" y1=\"22\" x2=\"86\" y2=\"34\" stroke=\"#B45309\" stroke-width=\"1.4\" stroke-linecap=\"round\"/>\n  <line x1=\"86\" y1=\"22\" x2=\"78\" y2=\"34\" stroke=\"#B45309\" stroke-width=\"1.4\" stroke-linecap=\"round\"/>\n  \n  <path d=\"M29 18 Q36 12 43 18\" fill=\"none\" stroke=\"#2563EB\" stroke-width=\"1.6\" stroke-linecap=\"round\"/>\n  <polygon points=\"44.5,19 42.5,15.2 40,17.8\" fill=\"#2563EB\"/>\n  <path d=\"M57 18 Q65 12 73 18\" fill=\"none\" stroke=\"#2563EB\" stroke-width=\"1.6\" stroke-linecap=\"round\"/>\n  <polygon points=\"74.5,19 72.5,15.2 70,17.8\" fill=\"#2563EB\"/>\n  \n  <path d=\"M74 40 Q65 48 56 41\" fill=\"none\" stroke=\"#7C3AED\" stroke-width=\"1.6\" stroke-dasharray=\"3 2\" stroke-linecap=\"round\"/>\n  <polygon points=\"54.5,40 56.5,43.8 59,41.2\" fill=\"#7C3AED\"/>\n  <path d=\"M44 41 Q35 48 27 40\" fill=\"none\" stroke=\"#7C3AED\" stroke-width=\"1.6\" stroke-dasharray=\"3 2\" stroke-linecap=\"round\"/>\n  <polygon points=\"25.5,39 27.5,42.8 30,40.2\" fill=\"#7C3AED\"/>\n</svg>",
    "3-0": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  <rect x=\"2\" y=\"2\" width=\"96\" height=\"56\" rx=\"6\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1.2\"/>\n  \n  <line x1=\"14\" y1=\"8\" x2=\"14\" y2=\"48\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  <polygon points=\"14,6 11.8,10 16.2,10\" fill=\"#334155\"/>\n  <line x1=\"14\" y1=\"48\" x2=\"92\" y2=\"48\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  <polygon points=\"94,48 90,45.8 90,50.2\" fill=\"#334155\"/>\n  \n  <line x1=\"14\" y1=\"40.4\" x2=\"90\" y2=\"40.4\" stroke=\"#059669\" stroke-width=\"1.3\" stroke-dasharray=\"3 2\"/>\n  \n  <line x1=\"42.5\" y1=\"12\" x2=\"42.5\" y2=\"48\" stroke=\"#D97706\" stroke-width=\"1.3\" stroke-dasharray=\"2.5 2\"/>\n  \n  <line x1=\"52\" y1=\"27.1\" x2=\"52\" y2=\"40.4\" stroke=\"#7C3AED\" stroke-width=\"2\" stroke-dasharray=\"2 1.5\"/>\n  \n  <polyline points=\"14,40.4 23.5,27.1 33,19.5 42.5,17.6 52,27.1 71,35.8 90,40.4\" fill=\"none\" stroke=\"#DC2626\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n  \n  <circle cx=\"14\" cy=\"40.4\" r=\"2.4\" fill=\"#059669\"/>\n  <circle cx=\"42.5\" cy=\"17.6\" r=\"2.8\" fill=\"#D97706\" stroke=\"#FFFFFF\" stroke-width=\"0.9\"/>\n  <circle cx=\"52\" cy=\"27.1\" r=\"2.8\" fill=\"#7C3AED\" stroke=\"#FFFFFF\" stroke-width=\"0.9\"/>\n  <circle cx=\"90\" cy=\"40.4\" r=\"2.6\" fill=\"#059669\" stroke=\"#FFFFFF\" stroke-width=\"0.9\"/>\n  \n  <g stroke=\"#64748B\" stroke-width=\"1.2\">\n    <line x1=\"42.5\" y1=\"48\" x2=\"42.5\" y2=\"51\"/>\n    <line x1=\"52\" y1=\"48\" x2=\"52\" y2=\"51\"/>\n    <line x1=\"71\" y1=\"48\" x2=\"71\" y2=\"51\"/>\n    <line x1=\"90\" y1=\"48\" x2=\"90\" y2=\"51\"/>\n  </g>\n</svg>"
  }
},
{
  "id": "s76",
  "grade": 7,
  "course": "cross",
  "title": {
    "vi": "Vì sao cây trong nhà kính vẫn cần được thông gió?",
    "en": "Why do plants inside a greenhouse still need ventilation?"
  },
  "rows": [
    [
      {
        "lesson": "p7-light-shadow",
        "tone": "gold",
        "label": {
          "vi": "Ban ngày, nắng chiếu qua mái nhà kính đang đóng cửa",
          "en": "Daylight enters a greenhouse with closed vents"
        },
        "badge": {
          "vi": "Ban ngày · không bơm CO₂",
          "en": "Sunny day · no added CO₂"
        }
      }
    ],
    [
      {
        "lesson": "b7-photosynthesis",
        "tone": "mint",
        "label": {
          "vi": "Lá nhận ánh sáng, quang hợp và dùng dần khí CO₂",
          "en": "Leaves use light to photosynthesize and consume CO₂"
        },
        "badge": {
          "vi": "Sinh × Hóa · CO₂",
          "en": "Bio × Chem · CO₂"
        }
      },
      {
        "lesson": "p7-light-shadow",
        "tone": "peach",
        "label": {
          "vi": "Không gian kín giữ lại không khí nóng nên nhiệt độ tăng",
          "en": "The enclosed space traps warmed air, raising indoor temperature"
        },
        "badge": {
          "vi": "Vật lý · tích nhiệt",
          "en": "Physics · heat buildup"
        }
      }
    ],
    [
      {
        "lesson": "c7-molecules",
        "tone": "blue",
        "label": {
          "vi": "Khí bên ngoài khó vào, lượng phân tử CO₂ có thể giảm",
          "en": "With limited air exchange, indoor CO₂ levels can drop"
        },
        "badge": {
          "vi": "Hạn chế trao đổi khí",
          "en": "Limited gas exchange"
        }
      },
      {
        "lesson": "b7-plant-transport",
        "tone": "rose",
        "label": {
          "vi": "Quá nóng làm cây mất nước mạnh, dễ đóng bớt khí khổng",
          "en": "Excess heat speeds water loss and can close stomata"
        },
        "badge": {
          "vi": "Căng thẳng nhiệt",
          "en": "Heat stress"
        }
      }
    ],
    [
      {
        "lesson": "p7-methods",
        "tone": "violet",
        "label": {
          "vi": "Mở thông gió giúp đổi không khí và thoát bớt nhiệt",
          "en": "Ventilation helps refresh indoor air and release excess heat"
        },
        "badge": {
          "vi": "Hai vai trò tách biệt",
          "en": "Two distinct roles"
        }
      }
    ],
    [
      {
        "lesson": "p7-methods",
        "tone": "mint",
        "label": {
          "vi": "Cần đo riêng nhiệt độ và nồng độ CO₂ để kiểm chứng",
          "en": "Measure temperature and CO₂ separately to test both effects"
        },
        "badge": {
          "vi": "Tách 2 giả thuyết",
          "en": "Test 2 hypotheses"
        }
      }
    ]
  ],
  "captions": [
    [
      {
        "vi": "Năng lượng ánh sáng thúc đẩy quang hợp ở lá",
        "en": "Light energy drives photosynthesis in leaves"
      },
      {
        "vi": "Nắng làm ấm đất và khí bị vách kính giữ lại",
        "en": "Sunlight warms soil and air trapped by glass walls"
      }
    ],
    [
      {
        "vi": "Không khí kín khó tự bổ sung CO₂ từ ngoài",
        "en": "Sealed walls slow fresh CO₂ from entering"
      },
      {
        "vi": "Nhiệt độ quá cao không phải lúc nào cũng có lợi",
        "en": "Excessive heat does not always help plants grow"
      }
    ],
    [
      {
        "vi": "Luồng khí ngoài trời phù hợp giúp bổ sung CO₂",
        "en": "Suitable outdoor air brings in fresh CO₂"
      },
      {
        "vi": "Khí nóng thoát ra khi trời ngoài mát hơn trong nhà",
        "en": "Warm air escapes when outside air is cooler"
      }
    ],
    [
      {
        "vi": "Không gộp chung hai nguyên nhân khi chưa đo tách biệt",
        "en": "Do not merge two causes without separate measurements"
      }
    ]
  ],
  "note": {
    "vi": "Trong nhà kính trồng cây đóng kín vào ban ngày nắng (không bổ sung CO₂ nhân tạo), thông gió đóng hai vai trò khác nhau là trao đổi không khí (có thể bổ sung CO₂) và thoát bớt khí nóng khi ngoài trời mát hơn. Không phải mọi nhà kính lúc nào cũng thiếu CO₂, cũng không nên đồng nhất cơ chế giữ khí nóng của nhà kính trồng cây với hiệu ứng nhà kính của khí quyển Trái Đất.",
    "en": "In a closed daytime greenhouse without added CO₂, ventilation serves two distinct roles—exchanging air (which can replenish CO₂) and letting trapped warm air escape when outdoor air is cooler. Not every greenhouse is always low in CO₂, and a plant greenhouse's trapped-air warming differs from Earth's atmospheric greenhouse effect."
  },
  "check": {
    "question": {
      "vi": "Một nhà kính đóng kín buổi trưa nắng thấy cây có dấu hiệu héo và quang hợp chậm lại. Phép đo nào giúp phân biệt nguyên nhân chính là do quá nóng hay do giảm CO₂?",
      "en": "Plants in a closed sunny greenhouse wilt and slow down photosynthesis. Which measurement distinguishes whether excess heat or lower CO₂ is the main factor?"
    },
    "choices": [
      {
        "vi": "Đo riêng nhiệt độ không khí và nồng độ CO₂ bên trong so với bên ngoài",
        "en": "Measure indoor air temperature and CO₂ concentration separately against outdoors"
      },
      {
        "vi": "Chỉ cần mở cửa thấy cây tươi hơn là chứng minh chắc chắn do thiếu CO₂",
        "en": "Simply opening vents and seeing plants recover proves CO₂ lack was the cause"
      }
    ],
    "correct": 0,
    "why": {
      "vi": "Mở cửa thông gió làm thay đổi đồng thời cả nhiệt độ lẫn thành phần khí nên không tách được nguyên nhân. Muốn phân biệt hai giả thuyết, cần đo riêng nhiệt độ và nồng độ CO₂ ở trong và ngoài nhà kính.",
      "en": "Opening vents changes both temperature and air composition at once, confounding the cause. Distinguishing the two hypotheses requires measuring temperature and CO₂ separately."
    }
  },
  "art": {
    "1-0": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  <rect x=\"2\" y=\"2\" width=\"96\" height=\"56\" rx=\"6\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1.2\"/>\n  \n  <circle cx=\"13\" cy=\"11\" r=\"4.2\" fill=\"#FBBF24\" stroke=\"#D97706\" stroke-width=\"1.2\"/>\n  <line x1=\"18\" y1=\"14\" x2=\"34\" y2=\"24\" stroke=\"#F59E0B\" stroke-width=\"1.3\" stroke-linecap=\"round\"/>\n  <line x1=\"21\" y1=\"11\" x2=\"41\" y2=\"21\" stroke=\"#F59E0B\" stroke-width=\"1.3\" stroke-linecap=\"round\"/>\n  \n  <polygon points=\"22,26 50,10 78,26 78,52 22,52\" fill=\"#FEF3C7\" fill-opacity=\"0.45\" stroke=\"#475569\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n  \n  <line x1=\"50\" y1=\"51\" x2=\"50\" y2=\"34\" stroke=\"#15803D\" stroke-width=\"2\" stroke-linecap=\"round\"/>\n  <ellipse cx=\"43\" cy=\"39\" rx=\"6\" ry=\"3.2\" fill=\"#34D399\" stroke=\"#15803D\" stroke-width=\"1.1\" transform=\"rotate(-20 43 39)\"/>\n  <ellipse cx=\"57\" cy=\"39\" rx=\"6\" ry=\"3.2\" fill=\"#34D399\" stroke=\"#15803D\" stroke-width=\"1.1\" transform=\"rotate(20 57 39)\"/>\n  \n  <g fill=\"none\" stroke=\"#EF4444\" stroke-width=\"1.4\" stroke-linecap=\"round\">\n    <path d=\"M40 25 Q42 21 40 18\"/>\n    <path d=\"M50 23 Q52 19 50 16\"/>\n    <path d=\"M60 25 Q62 21 60 18\"/>\n  </g>\n  \n  <g fill=\"#2563EB\">\n    <circle cx=\"10\" cy=\"34\" r=\"1.8\"/>\n    <circle cx=\"14\" cy=\"40\" r=\"1.8\"/>\n    <circle cx=\"11\" cy=\"46\" r=\"1.8\"/>\n    <circle cx=\"86\" cy=\"34\" r=\"1.8\"/>\n    <circle cx=\"90\" cy=\"41\" r=\"1.8\"/>\n    <circle cx=\"85\" cy=\"47\" r=\"1.8\"/>\n  </g>\n  \n  <circle cx=\"33\" cy=\"44\" r=\"1.6\" fill=\"#60A5FA\"/>\n  <circle cx=\"67\" cy=\"43\" r=\"1.6\" fill=\"#60A5FA\"/>\n</svg>",
    "3-0": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  <rect x=\"2\" y=\"2\" width=\"96\" height=\"56\" rx=\"6\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1.2\"/>\n  \n  <path d=\"M22 33 L22 26 L50 10 L58 14.5 M68 20.3 L78 26 L78 52 L22 52 L22 45\" fill=\"#EFF6FF\" fill-opacity=\"0.4\" stroke=\"#475569\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n  \n  <line x1=\"58\" y1=\"14.5\" x2=\"66\" y2=\"9\" stroke=\"#475569\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n  \n  <line x1=\"50\" y1=\"51\" x2=\"50\" y2=\"33\" stroke=\"#15803D\" stroke-width=\"2\" stroke-linecap=\"round\"/>\n  <ellipse cx=\"43\" cy=\"38\" rx=\"6.5\" ry=\"3.4\" fill=\"#34D399\" stroke=\"#15803D\" stroke-width=\"1.1\" transform=\"rotate(-20 43 38)\"/>\n  <ellipse cx=\"57\" cy=\"38\" rx=\"6.5\" ry=\"3.4\" fill=\"#34D399\" stroke=\"#15803D\" stroke-width=\"1.1\" transform=\"rotate(20 57 38)\"/>\n  \n  <path d=\"M8 39 L33 39\" fill=\"none\" stroke=\"#2563EB\" stroke-width=\"2\" stroke-linecap=\"round\"/>\n  <polygon points=\"35.5,39 30.8,36.5 30.8,41.5\" fill=\"#2563EB\"/>\n  <circle cx=\"14\" cy=\"34\" r=\"1.8\" fill=\"#2563EB\"/>\n  <circle cx=\"24\" cy=\"34\" r=\"1.8\" fill=\"#2563EB\"/>\n  <circle cx=\"34\" cy=\"45\" r=\"1.8\" fill=\"#2563EB\"/>\n  <circle cx=\"64\" cy=\"43\" r=\"1.8\" fill=\"#2563EB\"/>\n  \n  <path d=\"M54 27 Q62 20 71 11\" fill=\"none\" stroke=\"#EF4444\" stroke-width=\"2\" stroke-linecap=\"round\"/>\n  <polygon points=\"73,9 67.8,10.5 71.2,14\" fill=\"#EF4444\"/>\n</svg>"
  }
},
{
  "id": "s77",
  "grade": 3,
  "course": "cross",
  "title": {
    "vi": "Vì sao ngoài cốc nước lạnh có giọt nước dù cốc không rò?",
    "en": "Why do water droplets form outside a cold cup even when it does not leak?"
  },
  "rows": [
    [
      {
        "lesson": "m3-measure",
        "tone": "gold",
        "label": {
          "vi": "Hai cốc kín lau khô, đặt cùng một phòng",
          "en": "Two sealed dry cups placed in the same room"
        },
        "badge": {
          "vi": "0 phút · đều khô",
          "en": "0 min · both dry"
        }
      }
    ],
    [
      {
        "lesson": "s3-states",
        "tone": "blue",
        "label": {
          "vi": "Không khí quanh cốc luôn có sẵn hơi nước",
          "en": "Room air around both cups already holds water vapor"
        },
        "badge": {
          "vi": "Nguồn hơi nước",
          "en": "Water vapor source"
        }
      },
      {
        "lesson": "s3-heat",
        "tone": "violet",
        "label": {
          "vi": "Nước cốc A 28 °C, cốc B 6 °C",
          "en": "Water in A is 28 °C, in B 6 °C"
        },
        "badge": "A 28°C · B 6°C"
      }
    ],
    [
      {
        "lesson": "m3-data-tables",
        "tone": "peach",
        "label": {
          "vi": "Sau 5 phút, chỉ ngoài cốc B đọng giọt",
          "en": "After 5 minutes, only Cup B has outside droplets"
        },
        "badge": {
          "vi": "Bảng 0 và 5 phút",
          "en": "0 & 5 min table"
        }
      },
      {
        "lesson": "s3-states",
        "tone": "mint",
        "label": {
          "vi": "Hơi nước ngưng tụ trên bề mặt đủ lạnh",
          "en": "Water vapour condenses on a sufficiently cold surface"
        },
        "badge": {
          "vi": "Khí → lỏng bên ngoài",
          "en": "Gas → liquid outside"
        }
      }
    ],
    [
      {
        "lesson": "m3-data-tables",
        "tone": "blue",
        "label": {
          "vi": "Giọt nước từ không khí, không rò qua cốc",
          "en": "Droplets come from room air, not leaking through the cup"
        },
        "badge": {
          "vi": "Cốc kín · không rò",
          "en": "Sealed · no leak"
        }
      }
    ]
  ],
  "captions": [
    [
      {
        "vi": "Hơi nước vô hình sẵn có trong phòng",
        "en": "Invisible water vapor is already in the room"
      },
      {
        "vi": "Đo nước trong cốc khác đo không khí",
        "en": "Water temperature inside differs from room air temperature"
      }
    ],
    [
      {
        "vi": "Ghi bảng hai mốc thời gian để đối chiếu",
        "en": "Record two time points in a table to compare"
      },
      {
        "vi": "Thành cốc đủ lạnh làm hơi nước ngưng tụ",
        "en": "A cold enough surface causes vapor to condense"
      }
    ],
    [
      {
        "vi": "Cả hai cốc kín nên không rò nước",
        "en": "Both cups are sealed so water cannot leak"
      },
      {
        "vi": "Hai điều kiện cùng đủ mới xuất hiện giọt",
        "en": "Both vapor and a cold surface are needed"
      }
    ]
  ],
  "note": {
    "vi": "Số đo 28°C và 6°C là nhiệt độ nước trong hai cốc ví dụ, không phải nhiệt độ không khí phòng. Khi hơi nước sẵn có trong không khí gặp bề mặt ngoài đủ lạnh của cốc B, hơi nước ngưng tụ thành giọt lỏng. Mức lạnh cần thiết còn phụ thuộc độ ẩm của phòng nên không có một mốc cố định duy nhất.",
    "en": "The readings 28°C and 6°C are sample water temperatures inside the cups, not room air temperature. When water vapor in room air meets Cup B's cold outer wall, it condenses into droplets. How cold the surface must be depends on room humidity, so there is no single fixed threshold."
  },
  "check": {
    "question": {
      "vi": "Lấy một hộp kim loại kín, bên trong hoàn toàn rỗng và khô, vừa để lạnh trong tủ mát rồi đặt ra bàn. Một lát sau mặt ngoài hộp có giọt nước. Quan sát này giúp loại trừ điều gì?",
      "en": "A sealed, completely empty, dry metal box is taken from a cold fridge onto a table. Soon droplets appear outside. What does this observation rule out?"
    },
    "choices": [
      {
        "vi": "Loại trừ việc không khí trong phòng có chứa hơi nước",
        "en": "It rules out the presence of water vapor in room air"
      },
      {
        "vi": "Loại trừ giả thuyết giọt nước thấm rò từ bên trong hộp ra",
        "en": "It rules out water leaking from inside the box to the outside"
      }
    ],
    "correct": 1,
    "why": {
      "vi": "Bên trong hộp hoàn toàn rỗng và khô, không hề có nước để rò ra ngoài. Vậy các giọt nước bám bên ngoài chỉ có thể do hơi nước trong không khí phòng gặp mặt hộp lạnh rồi ngưng tụ.",
      "en": "Because the sealed box is empty and dry inside, no water could leak out. The outside droplets must come from water vapor in the room air condensing on the cold surface."
    }
  },
  "art": {
    "1-0": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  <rect x=\"2\" y=\"2\" width=\"96\" height=\"56\" rx=\"6\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1.2\"/>\n  \n  <line x1=\"8\" y1=\"51\" x2=\"92\" y2=\"51\" stroke=\"#64748B\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n  \n  <g fill=\"#60A5FA\" fill-opacity=\"0.7\">\n    <circle cx=\"10\" cy=\"14\" r=\"1.5\"/>\n    <circle cx=\"48\" cy=\"11\" r=\"1.5\"/>\n    <circle cx=\"52\" cy=\"24\" r=\"1.5\"/>\n    <circle cx=\"89\" cy=\"14\" r=\"1.5\"/>\n    <circle cx=\"91\" cy=\"34\" r=\"1.5\"/>\n    <circle cx=\"9\" cy=\"36\" r=\"1.5\"/>\n  </g>\n  \n  <rect x=\"17\" y=\"20\" width=\"24\" height=\"30\" rx=\"2\" fill=\"#FEF3C7\" stroke=\"#334155\" stroke-width=\"1.8\"/>\n  <rect x=\"15\" y=\"16\" width=\"28\" height=\"4\" rx=\"1.5\" fill=\"#475569\"/>\n  \n  <rect x=\"59\" y=\"20\" width=\"24\" height=\"30\" rx=\"2\" fill=\"#BAE6FD\" stroke=\"#1D4ED8\" stroke-width=\"1.8\"/>\n  <rect x=\"57\" y=\"16\" width=\"28\" height=\"4\" rx=\"1.5\" fill=\"#475569\"/>\n  \n  <g fill=\"#2563EB\">\n    <circle cx=\"56.5\" cy=\"27\" r=\"2\"/>\n    <circle cx=\"56.5\" cy=\"35\" r=\"2.2\"/>\n    <circle cx=\"56.5\" cy=\"43\" r=\"1.9\"/>\n    <circle cx=\"85.5\" cy=\"29\" r=\"2.1\"/>\n    <circle cx=\"85.5\" cy=\"38\" r=\"2.2\"/>\n    <circle cx=\"85.5\" cy=\"45\" r=\"1.8\"/>\n  </g>\n</svg>",
    "2-1": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  <rect x=\"2\" y=\"2\" width=\"96\" height=\"56\" rx=\"6\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1.2\"/>\n  \n  <rect x=\"8\" y=\"8\" width=\"36\" height=\"44\" rx=\"2\" fill=\"#BAE6FD\"/>\n  \n  <rect x=\"14\" y=\"14\" width=\"11\" height=\"11\" rx=\"2\" fill=\"#E0F2FE\" stroke=\"#0284C7\" stroke-width=\"1.2\"/>\n  <rect x=\"27\" y=\"28\" width=\"11\" height=\"11\" rx=\"2\" fill=\"#E0F2FE\" stroke=\"#0284C7\" stroke-width=\"1.2\"/>\n  \n  <rect x=\"44\" y=\"6\" width=\"8\" height=\"48\" fill=\"#94A3B8\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  \n  <g fill=\"#60A5FA\">\n    <circle cx=\"84\" cy=\"14\" r=\"1.8\"/>\n    <circle cx=\"74\" cy=\"19\" r=\"1.8\"/>\n    <circle cx=\"86\" cy=\"30\" r=\"1.8\"/>\n    <circle cx=\"76\" cy=\"34\" r=\"1.8\"/>\n    <circle cx=\"82\" cy=\"46\" r=\"1.8\"/>\n  </g>\n  \n  <g stroke=\"#2563EB\" stroke-width=\"1.4\" stroke-dasharray=\"2 1.5\" stroke-linecap=\"round\">\n    <line x1=\"72\" y1=\"18\" x2=\"60\" y2=\"18\"/>\n    <line x1=\"74\" y1=\"33\" x2=\"60\" y2=\"33\"/>\n    <line x1=\"78\" y1=\"45\" x2=\"60\" y2=\"45\"/>\n  </g>\n  <polygon points=\"58,18 62,16 62,20\" fill=\"#2563EB\"/>\n  <polygon points=\"58,33 62,31 62,35\" fill=\"#2563EB\"/>\n  <polygon points=\"58,45 62,43 62,47\" fill=\"#2563EB\"/>\n  \n  <path d=\"M52 14 C57 14 58 21 52 22 Z\" fill=\"#1D4ED8\"/>\n  <path d=\"M52 29 C58 29 59 37 52 38 Z\" fill=\"#1D4ED8\"/>\n  <path d=\"M52 42 C57 42 57.5 48 52 49 Z\" fill=\"#1D4ED8\"/>\n</svg>"
  }
},
{
  "id": "s78",
  "grade": 7,
  "course": "cross",
  "title": {
    "vi": "Vì sao bóng của cột cờ có thể giúp đo chiều cao cây mà không cần trèo?",
    "en": "Why can a flagpole's shadow help measure a tree's height without climbing?"
  },
  "rows": [
    [
      {
        "lesson": "p7-light-shadow",
        "tone": "gold",
        "label": {
          "vi": "Cùng một thời điểm nắng chiếu gần song song xuống sân phẳng",
          "en": "At the same moment, nearly parallel sun rays hit level ground"
        },
        "badge": {
          "vi": "Cùng giờ · nền ngang",
          "en": "Same time · level ground"
        }
      }
    ],
    [
      {
        "lesson": "p7-light-shadow",
        "tone": "blue",
        "label": {
          "vi": "Cọc chuẩn thẳng đứng cao 2 m đổ bóng dài 1,5 m",
          "en": "A vertical 2 m reference pole casts a 1.5 m shadow"
        },
        "badge": "Cọc 2 m · bóng 1,5 m"
      },
      {
        "lesson": "p7-methods",
        "tone": "mint",
        "label": {
          "vi": "Cây thẳng đứng cùng lúc có bóng dài 4,5 m",
          "en": "A vertical tree at the same time casts a 4.5 m shadow"
        },
        "badge": "Bóng cây 4,5 m"
      }
    ],
    [
      {
        "lesson": "m7-proportional",
        "tone": "peach",
        "label": {
          "vi": "Bóng cây dài gấp 3 lần bóng cọc chuẩn",
          "en": "The tree's shadow is 3 times as long as the pole's"
        },
        "badge": "4,5 : 1,5 = 3"
      },
      {
        "lesson": "m7-proportional",
        "tone": "violet",
        "label": {
          "vi": "Cùng góc nắng nên chiều cao và bóng tỉ lệ thuận",
          "en": "With the same sun angle, height and shadow are proportional"
        },
        "badge": {
          "vi": "Cùng nhân hệ số 3",
          "en": "Both scaled by 3"
        }
      }
    ],
    [
      {
        "lesson": "m7-proportional",
        "tone": "mint",
        "label": {
          "vi": "Nhân chiều cao cọc với hệ số 3 được cây cao 6 m",
          "en": "Scaling the 2 m pole height by 3 gives a 6 m tree"
        },
        "badge": "2 × 3 = 6 m"
      }
    ],
    [
      {
        "lesson": "p7-methods",
        "tone": "blue",
        "label": {
          "vi": "Cần cùng góc nắng, vật thẳng đứng và nền ngang",
          "en": "Use the same sun angle, vertical objects and level ground"
        },
        "badge": {
          "vi": "Điều kiện áp dụng",
          "en": "Required conditions"
        }
      }
    ]
  ],
  "captions": [
    [
      {
        "vi": "Tia nắng truyền thẳng tạo góc nghiêng như nhau",
        "en": "Straight sun rays strike at the same angle"
      },
      {
        "vi": "Đo bóng cây ngay cùng lúc trên cùng mặt sân",
        "en": "Measure the tree shadow immediately on the same ground"
      }
    ],
    [
      {
        "vi": "So sánh hai độ dài bóng đo được trên sân",
        "en": "Compare the two measured shadow lengths"
      },
      {
        "vi": "Hai đại lượng cùng nhân một hệ số khi góc nắng không đổi",
        "en": "Both quantities scale by the same factor at a fixed sun angle"
      }
    ],
    [
      {
        "vi": "Lấy chiều cao gốc 2 m nhân hệ số 3",
        "en": "Multiply the original 2 m height by factor 3"
      },
      {
        "vi": "Không cần trèo vẫn suy ra chiều cao cây",
        "en": "Find the tree's height without climbing"
      }
    ],
    [
      {
        "vi": "Đổi giờ đo sẽ làm góc nắng và tỉ số thay đổi",
        "en": "Changing the time changes the sun angle and ratio"
      }
    ]
  ],
  "note": {
    "vi": "Vì Mặt Trời ở rất xa, các tia nắng chiếu xuống sân trường tại cùng một thời điểm gần như song song. Khi cả cọc chuẩn và cây đều thẳng đứng trên nền nằm ngang, chiều dài bóng và chiều cao cùng nhân một hệ số. Từ bộ số đo gốc (cọc 2 m, bóng 1,5 m) và bóng cây 4,5 m (gấp 3 lần), ta suy ra cây cao 2 × 3 = 6 m.",
    "en": "Because the Sun is very far away, sun rays hitting a schoolyard at the same moment are nearly parallel. When both pole and tree stand vertically on flat ground, shadow length and height scale by the same factor. From the 2 m pole with a 1.5 m shadow and the tree's 4.5 m shadow (3 times as long), the tree is 2 × 3 = 6 m tall."
  },
  "check": {
    "question": {
      "vi": "Bạn Nam đo bóng cọc chuẩn cao 2 m lúc 9 giờ sáng được 3 m, rồi đợi đến 12 giờ trưa mới ra đo bóng cây được 1,5 m. Bạn có thể dùng cùng tỉ số lúc 9 giờ để tính chiều cao cây không?",
      "en": "Nam measures a 2 m pole's shadow as 3 m at 9 a.m., then waits until noon to measure a tree's shadow as 1.5 m. Can he use the 9 a.m. ratio to find the tree's height?"
    },
    "choices": [
      {
        "vi": "Không, vì hai lần đo khác giờ nên góc chiếu nắng đã thay đổi",
        "en": "No, because measuring at different times means the sun angle changed"
      },
      {
        "vi": "Có, vì chiều cao cọc chuẩn 2 m vẫn giữ nguyên từ sáng đến trưa",
        "en": "Yes, because the reference pole's 2 m height stayed the same"
      }
    ],
    "correct": 0,
    "why": {
      "vi": "Đo khác giờ thì góc nắng có thể khác. Khi đó không thể dùng ngay tỉ số của cọc buổi sáng để tính chiều cao cây từ bóng lúc trưa.",
      "en": "The sun angle can change between readings. A morning ratio may not apply to a shadow measured at noon."
    }
  },
  "art": {
    "1-0": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  <rect x=\"2\" y=\"2\" width=\"96\" height=\"56\" rx=\"6\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1.2\"/>\n  \n  <line x1=\"6\" y1=\"50\" x2=\"94\" y2=\"50\" stroke=\"#475569\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n  \n  <line x1=\"10\" y1=\"30\" x2=\"25\" y2=\"50\" stroke=\"#F59E0B\" stroke-width=\"1.4\" stroke-dasharray=\"3 2\"/>\n  <line x1=\"50\" y1=\"6\" x2=\"83\" y2=\"50\" stroke=\"#F59E0B\" stroke-width=\"1.4\" stroke-dasharray=\"3 2\"/>\n  \n  <line x1=\"16\" y1=\"38\" x2=\"16\" y2=\"50\" stroke=\"#2563EB\" stroke-width=\"2.4\" stroke-linecap=\"round\"/>\n  <polyline points=\"16,46.5 19.5,46.5 19.5,50\" fill=\"none\" stroke=\"#64748B\" stroke-width=\"1\"/>\n  <line x1=\"16\" y1=\"50\" x2=\"25\" y2=\"50\" stroke=\"#D97706\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n  \n  <line x1=\"56\" y1=\"26\" x2=\"56\" y2=\"50\" stroke=\"#92400E\" stroke-width=\"2.6\" stroke-linecap=\"round\"/>\n  <ellipse cx=\"56\" cy=\"21\" rx=\"9\" ry=\"7\" fill=\"#34D399\" stroke=\"#047857\" stroke-width=\"1.4\"/>\n  \n  <line x1=\"56\" y1=\"14\" x2=\"56\" y2=\"50\" stroke=\"#2563EB\" stroke-width=\"1.2\" stroke-dasharray=\"2 1.5\"/>\n  <polyline points=\"56,46.5 59.5,46.5 59.5,50\" fill=\"none\" stroke=\"#64748B\" stroke-width=\"1\"/>\n  <line x1=\"56\" y1=\"50\" x2=\"83\" y2=\"50\" stroke=\"#D97706\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n  \n  <line x1=\"65\" y1=\"47.5\" x2=\"65\" y2=\"52.5\" stroke=\"#1E293B\" stroke-width=\"1.3\"/>\n  <line x1=\"74\" y1=\"47.5\" x2=\"74\" y2=\"52.5\" stroke=\"#1E293B\" stroke-width=\"1.3\"/>\n</svg>",
    "2-0": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  <rect x=\"2\" y=\"2\" width=\"96\" height=\"56\" rx=\"6\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1.2\"/>\n  \n  <rect x=\"12\" y=\"14\" width=\"16\" height=\"10\" rx=\"2\" fill=\"#60A5FA\" stroke=\"#1D4ED8\" stroke-width=\"1.4\"/>\n  <rect x=\"12\" y=\"34\" width=\"16\" height=\"10\" rx=\"2\" fill=\"#FBBF24\" stroke=\"#B45309\" stroke-width=\"1.4\"/>\n  \n  <line x1=\"31\" y1=\"19\" x2=\"42\" y2=\"19\" stroke=\"#2563EB\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n  <polygon points=\"44.5,19 40,16.5 40,21.5\" fill=\"#2563EB\"/>\n  <line x1=\"31\" y1=\"39\" x2=\"42\" y2=\"39\" stroke=\"#D97706\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n  <polygon points=\"44.5,39 40,36.5 40,41.5\" fill=\"#D97706\"/>\n  \n  <g fill=\"#60A5FA\" stroke=\"#1D4ED8\" stroke-width=\"1.3\">\n    <rect x=\"47\" y=\"14\" width=\"14\" height=\"10\" rx=\"1.8\"/>\n    <rect x=\"62\" y=\"14\" width=\"14\" height=\"10\" rx=\"1.8\"/>\n    <rect x=\"77\" y=\"14\" width=\"14\" height=\"10\" rx=\"1.8\"/>\n  </g>\n  <g fill=\"#FBBF24\" stroke=\"#B45309\" stroke-width=\"1.3\">\n    <rect x=\"47\" y=\"34\" width=\"14\" height=\"10\" rx=\"1.8\"/>\n    <rect x=\"62\" y=\"34\" width=\"14\" height=\"10\" rx=\"1.8\"/>\n    <rect x=\"77\" y=\"34\" width=\"14\" height=\"10\" rx=\"1.8\"/>\n  </g>\n</svg>"
  }
},
{
  "id": "s79",
  "grade": 7,
  "course": "cross",
  "title": {
    "vi": "Vì sao hai bạn xuất phát cùng lúc, bạn đi nhanh hơn vẫn có thể đến sau?",
    "en": "When two friends start at the same time, why can the faster one still arrive later?"
  },
  "rows": [
    [
      {
        "lesson": "p7-speed",
        "tone": "gold",
        "label": {
          "vi": "An và Bình cùng xuất phát từ A đến B, không nghỉ",
          "en": "An and Binh leave A for B at the same time without stopping"
        },
        "badge": {
          "vi": "Cùng A → B · không nghỉ",
          "en": "Same A → B · no stops"
        }
      }
    ],
    [
      {
        "lesson": "p7-speed",
        "tone": "blue",
        "label": {
          "vi": "An đi đường thẳng 600 m với tốc độ 60 m/phút",
          "en": "An walks the 600 m straight path at 60 m/min"
        },
        "badge": "600 m · 60 m/phút"
      },
      {
        "lesson": "p7-speed",
        "tone": "violet",
        "label": {
          "vi": "Bình đi đường vòng 1 200 m nhanh hơn, 80 m/phút",
          "en": "Binh takes the 1,200 m detour faster, at 80 m/min"
        },
        "badge": "1 200 m · 80 m/phút"
      }
    ],
    [
      {
        "lesson": "m7-proportional",
        "tone": "mint",
        "label": {
          "vi": "An đi hết 10 phút nên tới đích B trước",
          "en": "An takes 10 minutes and reaches B first"
        },
        "badge": "600 : 60 = 10 phút"
      },
      {
        "lesson": "m7-data",
        "tone": "peach",
        "label": {
          "vi": "Đường của Bình dốc hơn, nhưng Bình mất 15 phút",
          "en": "Bình’s line is steeper, but his trip takes 15 minutes"
        },
        "badge": "1 200 : 80 = 15 phút"
      }
    ],
    [
      {
        "lesson": "m7-data-problems",
        "tone": "blue",
        "label": {
          "vi": "Thời gian phụ thuộc cả tốc độ lẫn quãng đường thực đi",
          "en": "Arrival time depends on both speed and actual path length"
        },
        "badge": "t = s : v"
      }
    ],
    [
      {
        "lesson": "m7-proportional",
        "tone": "mint",
        "label": {
          "vi": "Đường dài gấp đôi cần tốc độ gấp đôi mới đến cùng lúc",
          "en": "Twice the path length requires twice the speed to tie"
        },
        "badge": "1 200 : 10 = 120 m/phút"
      }
    ]
  ],
  "captions": [
    [
      {
        "vi": "Quãng đường đi bằng đúng khoảng cách thẳng A đến B",
        "en": "Path length equals the straight distance from A to B"
      },
      {
        "vi": "Quãng đường thực đi dài gấp đôi khoảng cách thẳng",
        "en": "Actual path length is twice the straight distance"
      }
    ],
    [
      {
        "vi": "Lấy quãng đường chia tốc độ tìm thời gian đi",
        "en": "Divide path length by speed to find travel time"
      },
      {
        "vi": "Đồ thị dốc hơn chứng tỏ Bình đi nhanh hơn An",
        "en": "A steeper slope shows Binh moves faster than An"
      }
    ],
    [
      {
        "vi": "Đường ngắn hơn giúp An chạm mốc đích sớm hơn",
        "en": "The shorter route lets An reach the goal earlier"
      },
      {
        "vi": "Đi nhanh hơn nhưng chưa đủ bù phần đường vòng",
        "en": "Higher speed is not enough to offset the detour"
      }
    ],
    [
      {
        "vi": "Đảo chiều câu hỏi tìm tốc độ để hai bạn đến cùng lúc",
        "en": "Reverse the question to find the speed needed to arrive together"
      }
    ]
  ],
  "note": {
    "vi": "Khoảng cách thẳng giữa A và B là 600 m, nhưng quãng đường thực đi phụ thuộc tuyến đường mỗi bạn chọn. Dù Bình đi đều nhanh hơn An (80 > 60 m/phút) và không hề nghỉ, đường vòng 1 200 m dài gấp đôi nên Bình mất 15 phút, chậm hơn An 5 phút. Đây là bài toán minh họa trên giấy, không cần thử nghiệm ngoài đường.",
    "en": "The straight-line distance from A to B is 600 m, yet actual path length depends on the route chosen. Even though Binh moves steadily faster than An (80 > 60 m/min) with no stops, the 1,200 m detour is twice as long and takes 15 minutes—5 minutes longer than An."
  },
  "check": {
    "question": {
      "vi": "Giữ nguyên đường thẳng 600 m của An (đi đều 60 m/phút, hết 10 phút) và đường vòng 1 200 m của Bình. Muốn đến đích B cùng lúc với An mà không nghỉ, Bình cần đi đều với tốc độ bao nhiêu?",
      "en": "Keeping An's 600 m straight route (60 m/min, 10 min) and Binh's 1,200 m detour, what steady speed must Binh keep to arrive at B at the exact same time as An?"
    },
    "choices": [
      {
        "vi": "120 m/phút, vì quãng đường dài gấp đôi nên tốc độ cũng phải gấp đôi",
        "en": "120 m/min, because twice the path length requires twice the speed"
      },
      {
        "vi": "70 m/phút, vì chỉ cần đi nhanh hơn An 10 m/phút là bù được đường vòng",
        "en": "70 m/min, because going 10 m/min faster than An makes up for the detour"
      }
    ],
    "correct": 0,
    "why": {
      "vi": "Để đi hết 1 200 m trong đúng 10 phút, tốc độ cần đạt là 1 200 : 10 = 120 m/phút (gấp đôi tốc độ 60 m/phút của An). Nếu chỉ đi 70 m/phút thì Bình mất hơn 17 phút nên vẫn đến sau.",
      "en": "Covering 1,200 m in exactly 10 minutes requires 1,200 ÷ 10 = 120 m/min (double An's 60 m/min). At 70 m/min Binh would need over 17 minutes and still arrive later."
    }
  },
  "art": {
    "1-0": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  <rect x=\"2\" y=\"2\" width=\"96\" height=\"56\" rx=\"6\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1.2\"/>\n  \n  <ellipse cx=\"50\" cy=\"28\" rx=\"18\" ry=\"8\" fill=\"#BBF7D0\" stroke=\"#16A34A\" stroke-width=\"1.2\"/>\n  \n  <line x1=\"16\" y1=\"44\" x2=\"84\" y2=\"44\" stroke=\"#2563EB\" stroke-width=\"2.4\" stroke-linecap=\"round\"/>\n  <polygon points=\"56,44 51,41.3 51,46.7\" fill=\"#2563EB\"/>\n  \n  <polyline points=\"16,44 16,10 84,10 84,44\" fill=\"none\" stroke=\"#7C3AED\" stroke-width=\"2.2\" stroke-dasharray=\"4 2.5\" stroke-linejoin=\"round\"/>\n  <polygon points=\"56,10 51,7.3 51,12.7\" fill=\"#7C3AED\"/>\n  \n  <circle cx=\"16\" cy=\"44\" r=\"3.8\" fill=\"#059669\" stroke=\"#FFFFFF\" stroke-width=\"1.2\"/>\n  <circle cx=\"84\" cy=\"44\" r=\"3.8\" fill=\"#DC2626\" stroke=\"#FFFFFF\" stroke-width=\"1.2\"/>\n</svg>",
    "2-1": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  <rect x=\"2\" y=\"2\" width=\"96\" height=\"56\" rx=\"6\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1.2\"/>\n  \n  <line x1=\"14\" y1=\"8\" x2=\"14\" y2=\"48\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  <polygon points=\"14,6 11.8,10 16.2,10\" fill=\"#334155\"/>\n  <line x1=\"14\" y1=\"48\" x2=\"92\" y2=\"48\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  <polygon points=\"94,48 90,45.8 90,50.2\" fill=\"#334155\"/>\n  \n  <line x1=\"14\" y1=\"31.7\" x2=\"61.5\" y2=\"31.7\" stroke=\"#93C5FD\" stroke-width=\"1.2\" stroke-dasharray=\"2.5 2\"/>\n  <line x1=\"14\" y1=\"15.4\" x2=\"85.25\" y2=\"15.4\" stroke=\"#C4B5FD\" stroke-width=\"1.2\" stroke-dasharray=\"2.5 2\"/>\n  \n  <line x1=\"61.5\" y1=\"31.7\" x2=\"61.5\" y2=\"48\" stroke=\"#2563EB\" stroke-width=\"1.2\" stroke-dasharray=\"2 1.5\"/>\n  <line x1=\"85.25\" y1=\"15.4\" x2=\"85.25\" y2=\"48\" stroke=\"#7C3AED\" stroke-width=\"1.2\" stroke-dasharray=\"2 1.5\"/>\n  \n  <line x1=\"14\" y1=\"48\" x2=\"61.5\" y2=\"31.7\" stroke=\"#2563EB\" stroke-width=\"2.2\" stroke-linecap=\"round\"/>\n  \n  <line x1=\"14\" y1=\"48\" x2=\"85.25\" y2=\"15.4\" stroke=\"#7C3AED\" stroke-width=\"2.2\" stroke-linecap=\"round\"/>\n  \n  <circle cx=\"61.5\" cy=\"31.7\" r=\"2.8\" fill=\"#2563EB\" stroke=\"#FFFFFF\" stroke-width=\"0.9\"/>\n  <circle cx=\"85.25\" cy=\"15.4\" r=\"2.8\" fill=\"#7C3AED\" stroke=\"#FFFFFF\" stroke-width=\"0.9\"/>\n  \n  <g stroke=\"#64748B\" stroke-width=\"1.2\">\n    <line x1=\"37.75\" y1=\"48\" x2=\"37.75\" y2=\"51\"/>\n    <line x1=\"61.5\" y1=\"48\" x2=\"61.5\" y2=\"51\"/>\n    <line x1=\"85.25\" y1=\"48\" x2=\"85.25\" y2=\"51\"/>\n  </g>\n</svg>"
  }
},
{
  "id": "s80",
  "grade": 8,
  "course": "cross",
  "title": {
    "vi": "Vì sao đi giày có đế rộng có thể ít lún hơn trên nền mềm?",
    "en": "Why can wearing wider-soled shoes sink less into soft ground?"
  },
  "rows": [
    [
      {
        "lesson": "p8-pressure",
        "tone": "gold",
        "label": {
          "vi": "Cùng một người tạo áp lực F = 600 N lên nền mềm",
          "en": "The same person applies a constant 600 N force on soft ground"
        },
        "badge": "F = 600 N (không đổi)"
      }
    ],
    [
      {
        "lesson": "p8-pressure",
        "tone": "rose",
        "label": {
          "vi": "Đế hẹp S = 0,01 m² chịu áp suất tới 60 000 Pa",
          "en": "A narrow 0.01 m² sole creates 60,000 Pa of pressure"
        },
        "badge": "600 : 0,01 = 60 000 Pa"
      },
      {
        "lesson": "p8-pressure",
        "tone": "blue",
        "label": {
          "vi": "Đế rộng S = 0,04 m² giảm áp suất còn 15 000 Pa",
          "en": "A wide 0.04 m² sole drops pressure to 15,000 Pa"
        },
        "badge": "600 : 0,04 = 15 000 Pa"
      }
    ],
    [
      {
        "lesson": "m8-word-problems",
        "tone": "violet",
        "label": {
          "vi": "Cùng áp lực, diện tích tiếp xúc thực tăng thì áp suất giảm",
          "en": "At fixed force, larger contact area lowers pressure"
        },
        "badge": "p = F / S"
      },
      {
        "lesson": "m8-functions-graphs",
        "tone": "mint",
        "label": {
          "vi": "Đồ thị p theo S là đường cong giảm dần, không thẳng",
          "en": "The pressure-vs-area graph is a decreasing curve, not a line"
        },
        "badge": "60 → 30 → 15 kPa"
      }
    ],
    [
      {
        "lesson": "p8-pressure",
        "tone": "peach",
        "label": {
          "vi": "Áp suất nhỏ hơn giúp đế giày có thể ít lún hơn",
          "en": "Lower pressure helps the wider sole sink less deeply"
        },
        "badge": {
          "vi": "Áp lực ≠ áp suất ≠ độ lún",
          "en": "Force ≠ pressure ≠ sink depth"
        }
      }
    ],
    [
      {
        "lesson": "m8-word-problems",
        "tone": "blue",
        "label": {
          "vi": "Độ lún không tự động giảm đúng một nửa khi S gấp đôi",
          "en": "Sinking depth does not automatically halve when area doubles"
        },
        "badge": {
          "vi": "Còn tùy tính chất nền",
          "en": "Depends on ground softness"
        }
      }
    ]
  ],
  "captions": [
    [
      {
        "vi": "Lực ép tập trung vào diện tích tiếp xúc nhỏ",
        "en": "The force concentrates onto a small contact area"
      },
      {
        "vi": "Cùng lực ép nhưng dàn đều ra diện tích gấp 4",
        "en": "The same force spreads over four times the area"
      }
    ],
    [
      {
        "vi": "Thay F = 600 N và từng giá trị S vào công thức",
        "en": "Substitute F = 600 N and each area S into p = F/S"
      },
      {
        "vi": "Diện tích gấp đôi, áp suất còn một nửa",
        "en": "Doubling the contact area halves the pressure"
      }
    ],
    [
      {
        "vi": "Áp suất nhỏ giảm tác dụng ép lên từng phần nền",
        "en": "Lower pressure reduces the push on each patch of ground"
      },
      {
        "vi": "Quan hệ nghịch đảo giữa p và S tạo đường cong",
        "en": "The inverse relationship between p and S forms a curve"
      }
    ],
    [
      {
        "vi": "Áp lực, áp suất và độ lún là ba khái niệm khác nhau",
        "en": "Force, pressure, and sinking depth are three distinct concepts"
      }
    ]
  ],
  "note": {
    "vi": "Với cùng áp lực F = 600 N, khi diện tích tiếp xúc thực S tăng từ 0,01 m² lên 0,02 m² rồi 0,04 m², áp suất p = F/S giảm phi tuyến từ 60 000 Pa xuống 30 000 Pa rồi 15 000 Pa. Áp suất nhỏ hơn giúp giày có thể ít lún hơn trên cùng nền mềm, nhưng không được suy ra S gấp đôi thì độ lún giảm đúng một nửa vì độ lún còn tùy cấu trúc và độ ẩm của nền đất.",
    "en": "At constant force F = 600 N, increasing actual contact area S from 0.01 to 0.02 to 0.04 m² reduces pressure p = F/S nonlinearly from 60,000 to 30,000 to 15,000 Pa. Lower pressure helps shoes sink less on the same soft ground, yet doubling area does not guarantee halving sink depth because soil structure and moisture also matter."
  },
  "check": {
    "question": {
      "vi": "Một người đứng trên nền mềm mang thêm ba lô làm áp lực F tăng gấp đôi, đồng thời mang giày đế rộng hơn làm diện tích tiếp xúc S cũng tăng gấp đôi. Áp suất p tác dụng lên nền thay đổi thế nào?",
      "en": "A person on soft ground adds a heavy pack that doubles force F while switching to wider soles that also double contact area S. How does pressure p change?"
    },
    "choices": [
      {
        "vi": "Tăng gấp đôi, vì áp lực F tăng gấp đôi đè mạnh hơn xuống nền",
        "en": "It doubles, because doubling force F pushes twice as hard on the ground"
      },
      {
        "vi": "Không đổi, vì cả F và S đều nhân 2 nên tỉ số p = F/S giữ nguyên",
        "en": "It stays the same, because doubling both F and S leaves p = F/S unchanged"
      }
    ],
    "correct": 1,
    "why": {
      "vi": "Theo p = F/S, khi cả tử số F và mẫu số S cùng nhân 2 thì p mới bằng (2F)/(2S) = F/S, tức là áp suất giữ nguyên không đổi.",
      "en": "From p = F/S, multiplying both numerator F and denominator S by 2 gives (2F)/(2S) = F/S, so the pressure remains unchanged."
    }
  },
  "art": {
    "1-0": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  <rect x=\"2\" y=\"2\" width=\"96\" height=\"56\" rx=\"6\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1.2\"/>\n  \n  <path d=\"M6 41 L20 41 Q27 51 34 41 L52 41 Q70 45 88 41 L94 41 L94 54 L6 54 Z\" fill=\"#E7D8C9\" stroke=\"#A16207\" stroke-width=\"1.3\"/>\n  \n  <rect x=\"21\" y=\"34\" width=\"12\" height=\"7\" rx=\"1.5\" fill=\"#FCA5A5\" stroke=\"#DC2626\" stroke-width=\"1.5\"/>\n  \n  <rect x=\"53\" y=\"34\" width=\"34\" height=\"7\" rx=\"1.5\" fill=\"#93C5FD\" stroke=\"#1D4ED8\" stroke-width=\"1.5\"/>\n  \n  <line x1=\"27\" y1=\"10\" x2=\"27\" y2=\"30\" stroke=\"#1E293B\" stroke-width=\"2.4\" stroke-linecap=\"round\"/>\n  <polygon points=\"27,33.5 23.8,28.5 30.2,28.5\" fill=\"#1E293B\"/>\n  <line x1=\"70\" y1=\"10\" x2=\"70\" y2=\"30\" stroke=\"#1E293B\" stroke-width=\"2.4\" stroke-linecap=\"round\"/>\n  <polygon points=\"70,33.5 66.8,28.5 73.2,28.5\" fill=\"#1E293B\"/>\n  \n  <line x1=\"21\" y1=\"42.5\" x2=\"33\" y2=\"42.5\" stroke=\"#DC2626\" stroke-width=\"2.2\" stroke-linecap=\"round\"/>\n  <line x1=\"53\" y1=\"42.5\" x2=\"87\" y2=\"42.5\" stroke=\"#1D4ED8\" stroke-width=\"2.2\" stroke-linecap=\"round\"/>\n</svg>",
    "2-1": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  <rect x=\"2\" y=\"2\" width=\"96\" height=\"56\" rx=\"6\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1.2\"/>\n  \n  <line x1=\"14\" y1=\"8\" x2=\"14\" y2=\"48\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  <polygon points=\"14,6 11.8,10 16.2,10\" fill=\"#334155\"/>\n  <line x1=\"14\" y1=\"48\" x2=\"92\" y2=\"48\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n  <polygon points=\"94,48 90,45.8 90,50.2\" fill=\"#334155\"/>\n  \n  <g stroke=\"#CBD5E1\" stroke-width=\"1\" stroke-dasharray=\"2 1.5\">\n    <line x1=\"14\" y1=\"15.4\" x2=\"30.9\" y2=\"15.4\"/>\n    <line x1=\"30.9\" y1=\"15.4\" x2=\"30.9\" y2=\"48\"/>\n    <line x1=\"14\" y1=\"31.7\" x2=\"47.8\" y2=\"31.7\"/>\n    <line x1=\"47.8\" y1=\"31.7\" x2=\"47.8\" y2=\"48\"/>\n    <line x1=\"14\" y1=\"39.9\" x2=\"81.6\" y2=\"39.9\"/>\n    <line x1=\"81.6\" y1=\"39.9\" x2=\"81.6\" y2=\"48\"/>\n  </g>\n  \n  <path d=\"M28.52 10.13 L29.03 11.40 L29.54 12.60 L30.04 13.71 L30.55 14.76 L31.06 15.75 L31.56 16.68 L32.07 17.56 L32.58 18.39 L33.08 19.18 L33.59 19.92 L34.10 20.63 L34.60 21.30 L35.11 21.94 L35.62 22.55 L36.12 23.14 L36.63 23.69 L37.14 24.23 L37.64 24.73 L38.15 25.22 L38.66 25.69 L39.16 26.14 L39.67 26.57 L40.18 26.99 L40.68 27.39 L41.19 27.77 L41.70 28.14 L42.20 28.50 L42.71 28.84 L43.22 29.17 L43.72 29.49 L44.23 29.80 L44.74 30.10 L45.24 30.39 L45.75 30.67 L46.26 30.95 L46.76 31.21 L47.27 31.47 L47.78 31.71 L48.28 31.95 L48.79 32.19 L49.30 32.42 L49.80 32.64 L50.31 32.85 L50.82 33.06 L51.32 33.26 L51.83 33.46 L52.34 33.65 L52.84 33.84 L53.35 34.02 L53.86 34.20 L54.36 34.37 L54.87 34.54 L55.38 34.71 L55.88 34.87 L56.39 35.02 L56.90 35.18 L57.40 35.33 L57.91 35.47 L58.42 35.62 L58.92 35.76 L59.43 35.89 L59.94 36.03 L60.44 36.16 L60.95 36.28 L61.46 36.41 L61.96 36.53 L62.47 36.65 L62.98 36.77 L63.48 36.88 L63.99 37.00 L64.50 37.11 L65.00 37.21 L65.51 37.32 L66.02 37.42 L66.52 37.53 L67.03 37.63 L67.54 37.73 L68.04 37.82 L68.55 37.92 L69.06 38.01 L69.56 38.10 L70.07 38.19 L70.58 38.28 L71.08 38.36 L71.59 38.45 L72.10 38.53 L72.60 38.61 L73.11 38.69 L73.62 38.77 L74.12 38.85 L74.63 38.93 L75.14 39.00 L75.64 39.08 L76.15 39.15 L76.66 39.22 L77.16 39.29 L77.67 39.36 L78.18 39.43 L78.68 39.50 L79.19 39.56 L79.70 39.63 L80.20 39.69 L80.71 39.75 L81.22 39.82 L81.72 39.88 L82.23 39.94 L82.74 40.00 L83.24 40.06 L83.75 40.11 L84.26 40.17 L84.76 40.23 L85.27 40.28 L85.78 40.34 L86.28 40.39 L86.79 40.44 L87.30 40.50 L87.80 40.55 L88.31 40.60\" fill=\"none\" stroke=\"#7C3AED\" stroke-width=\"2.2\" stroke-linecap=\"round\"/>\n  \n  <circle cx=\"30.9\" cy=\"15.4\" r=\"2.9\" fill=\"#DC2626\" stroke=\"#FFFFFF\" stroke-width=\"0.9\"/>\n  <circle cx=\"47.8\" cy=\"31.7\" r=\"2.9\" fill=\"#7C3AED\" stroke=\"#FFFFFF\" stroke-width=\"0.9\"/>\n  <circle cx=\"81.6\" cy=\"39.9\" r=\"2.9\" fill=\"#2563EB\" stroke=\"#FFFFFF\" stroke-width=\"0.9\"/>\n  \n  <g stroke=\"#64748B\" stroke-width=\"1.2\">\n    <line x1=\"30.9\" y1=\"48\" x2=\"30.9\" y2=\"51\"/>\n    <line x1=\"47.8\" y1=\"48\" x2=\"47.8\" y2=\"51\"/>\n    <line x1=\"81.6\" y1=\"48\" x2=\"81.6\" y2=\"51\"/>\n  </g>\n</svg>"
  }
},
{
  "id": "s81",
  "grade": 4,
  "course": "cross",
  "title": {
    "vi": "Úp cốc xuống nước, vì sao nước không lấp đầy cốc ngay?",
    "en": "Why doesn't water immediately fill a cup pushed upside down?"
  },
  "rows": [
    [
      {
        "lesson": "s4-air",
        "tone": "gold",
        "label": {
          "vi": "Cốc tưởng rỗng nhưng chứa không khí",
          "en": "An apparently empty cup contains air"
        },
        "badge": {
          "vi": "4 phần bằng nhau",
          "en": "4 equal parts"
        }
      }
    ],
    [
      {
        "lesson": "s4-air",
        "tone": "blue",
        "label": {
          "vi": "Nước vào một phần, khí còn chiếm ba phần",
          "en": "Water fills one part and air occupies three"
        },
        "badge": {
          "vi": "Ít nước",
          "en": "Less water"
        }
      },
      {
        "lesson": "s4-water",
        "tone": "mint",
        "label": {
          "vi": "Nước vào ba phần, khí còn chiếm một phần",
          "en": "Water fills three parts and air occupies one"
        },
        "badge": {
          "vi": "Nhiều nước",
          "en": "More water"
        }
      }
    ],
    [
      {
        "lesson": "m4-fractions",
        "tone": "peach",
        "label": {
          "vi": "Không khí chiếm ba phần tư cốc",
          "en": "Air occupies three quarters"
        },
        "badge": {
          "vi": "1/4 nước · 3/4 khí",
          "en": "1/4 water · 3/4 air"
        }
      },
      {
        "lesson": "m4-fractions",
        "tone": "violet",
        "label": {
          "vi": "Không khí chiếm một phần tư cốc",
          "en": "Air occupies one quarter"
        },
        "badge": {
          "vi": "3/4 nước · 1/4 khí",
          "en": "3/4 water · 1/4 air"
        }
      }
    ],
    [
      {
        "lesson": "s4-air",
        "tone": "rose",
        "label": {
          "vi": "Muốn nước vào đầy, cần cho khí thoát ra",
          "en": "Air must escape for water to fill the cup"
        },
        "badge": {
          "vi": "Nghiêng cốc để khí thoát",
          "en": "Tilt to let air out"
        }
      }
    ]
  ],
  "captions": [
    [
      {
        "vi": "Úp cốc giữ lại nhiều khí",
        "en": "Trap more air in the cup"
      },
      {
        "vi": "Nghiêng cho khí thoát rồi dựng lại",
        "en": "Tilt to release air, then straighten"
      }
    ],
    [
      {
        "vi": "Còn 4 − 1 = 3 phần",
        "en": "4 − 1 = 3 parts remain"
      },
      {
        "vi": "Còn 4 − 3 = 1 phần",
        "en": "4 − 3 = 1 part remains"
      }
    ],
    [
      {
        "vi": "Khí chiếm chỗ nên nước chưa đầy",
        "en": "Air still takes up space"
      },
      {
        "vi": "Còn khí thì vẫn còn chỗ thiếu nước",
        "en": "Air still occupies part of the cup"
      }
    ]
  ],
  "note": {
    "vi": "Hai hình minh hoạ thể tích sau khi cho một phần khí thoát ra. Khi úp thẳng, nước giữ khí trong cốc. Khí có thể bị nén nên nước vẫn vào được một ít.",
    "en": "Both diagrams show volumes after some air has escaped. Water traps air in an inverted cup. Air can compress, letting a little water in."
  },
  "check": {
    "question": {
      "vi": "Đang úp thẳng cốc hình trụ chia 4 phần bằng nhau trong chậu nước, con nghiêng cốc cho bọt khí thoát ra đến khi nước chiếm đúng 3/4 cốc. Phần cốc còn chứa khí lúc này là bao nhiêu?",
      "en": "A cylindrical cup split into 4 equal parts is pushed into water, then tilted until bubbles escape and water fills exactly 3/4 of the cup. What fraction of the cup still holds air?"
    },
    "choices": [
      {
        "vi": "1/4 cốc, vì 3 phần đã có nước nên còn 1 trong 4 phần bằng nhau chứa khí",
        "en": "1/4 of the cup, because 3 parts hold water leaving 1 of 4 equal parts for air"
      },
      {
        "vi": "1/3 cốc, vì lấy 1 phần còn khí chia cho 3 phần đã có nước",
        "en": "1/3 of the cup, comparing 1 air part against the 3 water parts"
      }
    ],
    "correct": 0,
    "why": {
      "vi": "Mẫu số của phân số phải đếm tất cả 4 phần bằng nhau của cả cốc, không chỉ đếm 3 phần nước. Khi nước chiếm 3/4 cốc thì phần còn khí là 1/4 cốc.",
      "en": "The denominator must count all 4 equal parts of the whole cup, not just the 3 water parts. With 3/4 filled by water, 1/4 holds air."
    }
  },
  "art": {
    "1-0": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n<rect width=\"100\" height=\"60\" rx=\"6\" fill=\"#f5faff\"/>\n<path d=\"M6 39H94V55H6Z\" fill=\"#c3e6ff\"/>\n<path d=\"M6 11V55H94V11\" stroke=\"#446484\" stroke-width=\"2\" fill=\"none\"/>\n<path d=\"M30 9H70V39H30Z\" fill=\"#ffdf9b\"/>\n<path d=\"M30 39H70V49H30Z\" fill=\"#78c6fc\"/>\n<path d=\"M30 19H70M30 29H70M30 39H70\" stroke=\"#426383\" stroke-dasharray=\"3 2\"/>\n<path d=\"M30 39H70\" stroke=\"#1766ab\" stroke-width=\"2\"/>\n<path d=\"M30 49V9H70V49\" stroke=\"#183860\" stroke-width=\"2.4\" fill=\"none\"/>\n</svg>",
    "1-1": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n<rect width=\"100\" height=\"60\" rx=\"6\" fill=\"#f5faff\"/>\n<path d=\"M6 19H94V55H6Z\" fill=\"#c3e6ff\"/>\n<path d=\"M6 11V55H94V11\" stroke=\"#446484\" stroke-width=\"2\" fill=\"none\"/>\n<path d=\"M30 9H70V19H30Z\" fill=\"#ffdf9b\"/>\n<path d=\"M30 19H70V49H30Z\" fill=\"#78c6fc\"/>\n<path d=\"M30 19H70M30 29H70M30 39H70\" stroke=\"#426383\" stroke-dasharray=\"3 2\"/>\n<path d=\"M30 19H70\" stroke=\"#1766ab\" stroke-width=\"2\"/>\n<path d=\"M30 49V9H70V49\" stroke=\"#183860\" stroke-width=\"2.4\" fill=\"none\"/>\n</svg>"
  }
},
{
  "id": "s82",
  "grade": 4,
  "course": "cross",
  "title": {
    "vi": "Đếm vòng quay của chong chóng có biết gió thổi từ đâu không?",
    "en": "Can counting pinwheel turns tell us where wind comes from?"
  },
  "rows": [
    [
      {
        "lesson": "s4-wind",
        "tone": "gold",
        "label": {
          "vi": "Không khí chuyển động tạo gió đẩy cánh và cờ",
          "en": "Moving air creates wind that pushes blades and vanes"
        },
        "badge": {
          "vi": "Nhìn từ trên xuống",
          "en": "Top-down view"
        }
      }
    ],
    [
      {
        "lesson": "s4-wind",
        "tone": "blue",
        "label": {
          "vi": "Cùng một chong chóng, đếm số vòng trong một phút",
          "en": "Count turns of the same pinwheel in one minute"
        },
        "badge": {
          "vi": "Không rõ hướng gió",
          "en": "No wind direction"
        }
      },
      {
        "lesson": "s4-wind",
        "tone": "mint",
        "label": {
          "vi": "Đầu nhọn cờ gió quay về phía đón gió",
          "en": "The vane points towards the source of the wind"
        },
        "badge": {
          "vi": "Đầu nhọn đón gió",
          "en": "Facing the wind"
        }
      }
    ],
    [
      {
        "lesson": "m4-angles",
        "tone": "peach",
        "label": {
          "vi": "Gió đổi hướng vuông góc làm cờ xoay góc 90°",
          "en": "A right-angle wind shift turns the vane 90°"
        },
        "badge": {
          "vi": "Góc vuông = 90°",
          "en": "Right angle = 90°"
        }
      },
      {
        "lesson": "m4-angles",
        "tone": "violet",
        "label": {
          "vi": "Gió đổi ngược chiều làm cờ xoay nửa vòng 180°",
          "en": "An opposite wind shift turns the vane 180°"
        },
        "badge": {
          "vi": "Góc bẹt = 180°",
          "en": "Straight angle = 180°"
        }
      }
    ],
    [
      {
        "lesson": "m4-angles",
        "tone": "rose",
        "label": {
          "vi": "Đối chiếu đầu nhọn với la bàn để tìm hướng",
          "en": "Read the pointer against a compass to find the wind direction"
        },
        "badge": {
          "vi": "Góc xoay cho biết mức đổi hướng",
          "en": "Angle measures the change"
        }
      }
    ]
  ],
  "captions": [
    [
      {
        "vi": "Cánh quay tròn quanh trục nên không chỉ hướng",
        "en": "Spinning blades turn in place without pointing direction"
      },
      {
        "vi": "Đuôi cờ bay xuôi, đầu nhọn hướng về nguồn gió",
        "en": "The tail trails downwind while the tip faces upwind"
      }
    ],
    [
      {
        "vi": "Nhìn từ trên xuống khi gió đổi sang hướng kề",
        "en": "Seen from above when wind turns to a side direction"
      },
      {
        "vi": "Hai hướng gió nằm thẳng hàng nhưng ngược chiều nhau",
        "en": "The two wind directions lie opposite on one line"
      }
    ],
    [
      {
        "vi": "Góc 90° giúp đo mức đổi hướng chính xác",
        "en": "A 90° angle measures a quarter-turn shift clearly"
      },
      {
        "vi": "Góc 180° cho thấy gió đã đổi ngược hẳn",
        "en": "A 180° angle shows a complete wind reversal"
      }
    ]
  ],
  "note": {
    "vi": "Đầu nhọn chỉ về nơi gió thổi đến từ đó. Ví dụ, gió từ Bắc thổi lá về Nam. Đếm số vòng trong cùng thời gian chỉ gợi ý gió mạnh hay nhẹ nếu đặt cùng chong chóng đón gió như nhau.",
    "en": "The pointer faces into the wind. A north wind blows leaves south. Turn counts only suggest relative wind strength when the same pinwheel faces the wind for equal times."
  },
  "check": {
    "question": {
      "vi": "Nhìn từ trên xuống, đầu nhọn cờ gió đang hướng thẳng lên phía Bắc để đón gió thổi từ Bắc. Nếu gió đổi sang thổi từ phía Nam ngược lại hẳn, đầu nhọn cờ gió cần xoay một góc bao nhiêu độ?",
      "en": "Seen from above, a wind vane's pointed tip faces North into a North wind. If the wind reverses to blow from the South, through what angle must the pointed tip turn?"
    },
    "choices": [
      {
        "vi": "Góc vuông 90°, vì gió đổi hướng sang phía khác nên cờ xoay một góc vuông",
        "en": "A 90° right angle, because any shift to another direction is a right angle"
      },
      {
        "vi": "Góc bẹt 180°, vì hướng Nam nằm thẳng hàng và ngược hẳn với hướng Bắc ban đầu",
        "en": "A 180° straight angle, because South lies directly opposite North on a straight line"
      }
    ],
    "correct": 1,
    "why": {
      "vi": "Hướng Bắc và hướng Nam đối diện nhau trên cùng một đường thẳng, tạo thành góc bẹt 180° (nửa vòng tròn), còn góc vuông 90° chỉ ứng với hướng Đông hoặc Tây.",
      "en": "North and South lie opposite each other on one straight line, forming a 180° straight angle (half a turn); 90° would point East or West."
    }
  },
  "art": {
    "1-0": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  <rect x=\"2\" y=\"2\" width=\"96\" height=\"56\" rx=\"6\" fill=\"#F8FAFC\"/>\n  <path d=\"M50 30 L50 13 L61 20 Z\" fill=\"#60A5FA\" stroke=\"#1D4ED8\" stroke-width=\"1.3\" stroke-linejoin=\"round\"/>\n  <path d=\"M50 30 L67 30 L60 41 Z\" fill=\"#F59E0B\" stroke=\"#B45309\" stroke-width=\"1.3\" stroke-linejoin=\"round\"/>\n  <path d=\"M50 30 L50 47 L39 40 Z\" fill=\"#34D399\" stroke=\"#047857\" stroke-width=\"1.3\" stroke-linejoin=\"round\"/>\n  <path d=\"M50 30 L33 30 L40 19 Z\" fill=\"#F472B6\" stroke=\"#BE185D\" stroke-width=\"1.3\" stroke-linejoin=\"round\"/>\n  <circle cx=\"50\" cy=\"30\" r=\"3.2\" fill=\"#1E293B\"/>\n  <path d=\"M32 14 A24 24 0 0 1 68 14\" fill=\"none\" stroke=\"#64748B\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n  <path d=\"M64 10 L69 14 L63 17\" fill=\"none\" stroke=\"#64748B\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n  <path d=\"M68 46 A24 24 0 0 1 32 46\" fill=\"none\" stroke=\"#64748B\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n  <path d=\"M36 50 L31 46 L37 43\" fill=\"none\" stroke=\"#64748B\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n</svg>",
    "1-1": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  <rect x=\"2\" y=\"2\" width=\"96\" height=\"56\" rx=\"6\" fill=\"#F8FAFC\"/>\n  <line x1=\"50\" y1=\"6\" x2=\"50\" y2=\"54\" stroke=\"#CBD5E1\" stroke-width=\"1.2\" stroke-dasharray=\"3 2\"/>\n  <line x1=\"18\" y1=\"30\" x2=\"82\" y2=\"30\" stroke=\"#CBD5E1\" stroke-width=\"1.2\" stroke-dasharray=\"3 2\"/>\n  <rect x=\"50\" y=\"24\" width=\"6\" height=\"6\" fill=\"none\" stroke=\"#0F766E\" stroke-width=\"1.4\"/>\n  <path d=\"M50 18 A12 12 0 0 1 62 30\" fill=\"none\" stroke=\"#0F766E\" stroke-width=\"1.6\"/>\n  <path d=\"M62 30 A12 12 0 0 1 50 42\" fill=\"none\" stroke=\"#7C3AED\" stroke-width=\"1.5\" stroke-dasharray=\"2.5 2\"/>\n  <line x1=\"50\" y1=\"44\" x2=\"50\" y2=\"10\" stroke=\"#1D4ED8\" stroke-width=\"2.2\" stroke-linecap=\"round\"/>\n  <polygon points=\"50,6 46.5,13 53.5,13\" fill=\"#1D4ED8\"/>\n  <polygon points=\"46,42 54,42 52,48 48,48\" fill=\"#93C5FD\" stroke=\"#1D4ED8\" stroke-width=\"1\"/>\n  <line x1=\"36\" y1=\"30\" x2=\"72\" y2=\"30\" stroke=\"#DC2626\" stroke-width=\"2.2\" stroke-linecap=\"round\"/>\n  <polygon points=\"76,30 69,26.5 69,33.5\" fill=\"#DC2626\"/>\n  <polygon points=\"38,26 38,34 32,32 32,28\" fill=\"#FCA5A5\" stroke=\"#DC2626\" stroke-width=\"1\"/>\n  <circle cx=\"50\" cy=\"30\" r=\"2.8\" fill=\"#1E293B\"/>\n</svg>"
  }
},
{
  "id": "s83",
  "grade": 5,
  "course": "cross",
  "title": {
    "vi": "Cùng tỉ lệ đất có cây che phủ, vườn nào còn nhiều đất trống hơn?",
    "en": "With the same share of plant cover, which garden has more bare soil?"
  },
  "rows": [
    [
      {
        "lesson": "m5-decimals",
        "tone": "gold",
        "label": {
          "vi": "Mỗi vườn có cây che phủ 0,6 diện tích",
          "en": "Plants cover six tenths of each garden"
        },
        "badge": {
          "vi": "Đất trống cùng 0,4",
          "en": "Both 0.4 bare soil"
        }
      }
    ],
    [
      {
        "lesson": "m5-area-units",
        "tone": "blue",
        "label": {
          "vi": "Vườn nhỏ rộng 0,5 ha chỉ còn 0,2 ha trống",
          "en": "The smaller 0.5 ha garden leaves 0.2 ha bare"
        },
        "badge": {
          "vi": "0,5 × 0,4 = 0,2 ha",
          "en": "0.5 × 0.4 = 0.2 ha"
        }
      },
      {
        "lesson": "m5-area-units",
        "tone": "peach",
        "label": {
          "vi": "Vườn lớn rộng 1,5 ha còn tới 0,6 ha trống",
          "en": "The larger 1.5 ha garden leaves 0.6 ha bare"
        },
        "badge": {
          "vi": "1,5 × 0,4 = 0,6 ha",
          "en": "1.5 × 0.4 = 0.6 ha"
        }
      }
    ],
    [
      {
        "lesson": "s5-soil",
        "tone": "mint",
        "label": {
          "vi": "Rễ cây bám giữ đất, tán che bớt mưa rơi",
          "en": "Plant roots grip soil and leaves soften falling rain"
        },
        "badge": {
          "vi": "Có cây giữ đất",
          "en": "Plants hold soil"
        }
      },
      {
        "lesson": "s5-soil",
        "tone": "rose",
        "label": {
          "vi": "Đất trống thiếu lớp cây bảo vệ khi mưa",
          "en": "Bare soil lacks plant cover during rain"
        },
        "badge": {
          "vi": "0,6 ha > 0,2 ha",
          "en": "0.6 ha > 0.2 ha"
        }
      }
    ],
    [
      {
        "lesson": "s5-soil",
        "tone": "violet",
        "label": {
          "vi": "Cần biết cả tổng diện tích, không chỉ tỉ lệ",
          "en": "Check total area too, not just the plant-cover share"
        },
        "badge": {
          "vi": "Xói mòn còn tùy dốc, mưa",
          "en": "Erosion also depends on slope, rain"
        }
      }
    ]
  ],
  "captions": [
    [
      {
        "vi": "Trên cùng lưới tỉ lệ, vườn A gồm 5 ô",
        "en": "On the same grid scale, garden A has 5 squares"
      },
      {
        "vi": "Trên cùng lưới tỉ lệ, vườn B gồm 15 ô",
        "en": "On the same grid scale, garden B has 15 squares"
      }
    ],
    [
      {
        "vi": "Phần đất trồng cây chiếm 3 ô tức 0,3 ha",
        "en": "Planted ground covers 3 squares, or 0.3 ha"
      },
      {
        "vi": "Phần đất trống rộng tới 6 ô tức 0,6 ha",
        "en": "Bare ground covers 6 squares, or 0.6 ha"
      }
    ],
    [
      {
        "vi": "Cây xanh giúp giữ lớp đất mặt tốt hơn",
        "en": "Plants help keep the topsoil in place"
      },
      {
        "vi": "Mức xói mòn thực còn tùy độ dốc và mưa",
        "en": "Actual erosion also depends on slope and rainfall"
      }
    ]
  ],
  "note": {
    "vi": "Mỗi ô là 0,1 ha, tức 1 000 m². Phần trống ở B rộng gấp ba phần trống ở A. Muốn so mức xói mòn, còn cần biết độ dốc, loại đất và mưa.",
    "en": "Each square is 0.1 ha or 1,000 m². B has three times as much bare land as A. Erosion also depends on slope, soil type and rain."
  },
  "check": {
    "question": {
      "vi": "Khu đất C rộng 2 ha, đã trồng cây che phủ 0,7 diện tích nên còn 0,3 diện tích là đất trống. So với vườn A (0,5 ha, đất trống 0,2 ha), khu nào còn diện tích đất trống lớn hơn?",
      "en": "Plot C covers 2 ha, with 0.7 planted and 0.3 left bare. Compared with garden A (0.5 ha, with 0.2 ha bare), which one has a larger area of bare soil?"
    },
    "choices": [
      {
        "vi": "Vườn A, vì tỉ lệ đất trống 0,4 lớn hơn tỉ lệ 0,3 của khu C",
        "en": "Garden A, because its bare share of 0.4 is larger than 0.3 in plot C"
      },
      {
        "vi": "Khu C, vì 0,3 của 2 ha là 0,6 ha, lớn hơn 0,2 ha của vườn A",
        "en": "Plot C, because 0.3 of 2 ha is 0.6 ha, larger than 0.2 ha in garden A"
      }
    ],
    "correct": 1,
    "why": {
      "vi": "Diện tích đất trống của khu C là 2 × 0,3 = 0,6 ha, lớn gấp 3 lần 0,2 ha của vườn A dù tỉ lệ đất trống của khu C nhỏ hơn.",
      "en": "Plot C's bare area is 2 × 0.3 = 0.6 ha, three times garden A's 0.2 ha even though plot C has a smaller bare share."
    }
  },
  "art": {
    "1-0": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  <rect x=\"2\" y=\"2\" width=\"96\" height=\"56\" rx=\"6\" fill=\"#F8FAFC\"/>\n  <rect x=\"20\" y=\"24\" width=\"12\" height=\"12\" fill=\"#86EFAC\" stroke=\"#15803D\" stroke-width=\"1.2\"/>\n  <rect x=\"32\" y=\"24\" width=\"12\" height=\"12\" fill=\"#86EFAC\" stroke=\"#15803D\" stroke-width=\"1.2\"/>\n  <rect x=\"44\" y=\"24\" width=\"12\" height=\"12\" fill=\"#86EFAC\" stroke=\"#15803D\" stroke-width=\"1.2\"/>\n  <rect x=\"56\" y=\"24\" width=\"12\" height=\"12\" fill=\"#D6A679\" stroke=\"#78350F\" stroke-width=\"1.2\"/>\n  <rect x=\"68\" y=\"24\" width=\"12\" height=\"12\" fill=\"#D6A679\" stroke=\"#78350F\" stroke-width=\"1.2\"/>\n  <circle cx=\"26\" cy=\"30\" r=\"3.2\" fill=\"#16A34A\"/>\n  <circle cx=\"38\" cy=\"30\" r=\"3.2\" fill=\"#16A34A\"/>\n  <circle cx=\"50\" cy=\"30\" r=\"3.2\" fill=\"#16A34A\"/>\n  <rect x=\"20\" y=\"24\" width=\"60\" height=\"12\" fill=\"none\" stroke=\"#1E293B\" stroke-width=\"1.8\"/>\n</svg>",
    "1-1": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  <rect x=\"2\" y=\"2\" width=\"96\" height=\"56\" rx=\"6\" fill=\"#F8FAFC\"/>\n  <rect x=\"20\" y=\"12\" width=\"12\" height=\"12\" fill=\"#86EFAC\" stroke=\"#15803D\" stroke-width=\"1.2\"/>\n  <rect x=\"32\" y=\"12\" width=\"12\" height=\"12\" fill=\"#86EFAC\" stroke=\"#15803D\" stroke-width=\"1.2\"/>\n  <rect x=\"44\" y=\"12\" width=\"12\" height=\"12\" fill=\"#86EFAC\" stroke=\"#15803D\" stroke-width=\"1.2\"/>\n  <rect x=\"56\" y=\"12\" width=\"12\" height=\"12\" fill=\"#D6A679\" stroke=\"#78350F\" stroke-width=\"1.2\"/>\n  <rect x=\"68\" y=\"12\" width=\"12\" height=\"12\" fill=\"#D6A679\" stroke=\"#78350F\" stroke-width=\"1.2\"/>\n  <rect x=\"20\" y=\"24\" width=\"12\" height=\"12\" fill=\"#86EFAC\" stroke=\"#15803D\" stroke-width=\"1.2\"/>\n  <rect x=\"32\" y=\"24\" width=\"12\" height=\"12\" fill=\"#86EFAC\" stroke=\"#15803D\" stroke-width=\"1.2\"/>\n  <rect x=\"44\" y=\"24\" width=\"12\" height=\"12\" fill=\"#86EFAC\" stroke=\"#15803D\" stroke-width=\"1.2\"/>\n  <rect x=\"56\" y=\"24\" width=\"12\" height=\"12\" fill=\"#D6A679\" stroke=\"#78350F\" stroke-width=\"1.2\"/>\n  <rect x=\"68\" y=\"24\" width=\"12\" height=\"12\" fill=\"#D6A679\" stroke=\"#78350F\" stroke-width=\"1.2\"/>\n  <rect x=\"20\" y=\"36\" width=\"12\" height=\"12\" fill=\"#86EFAC\" stroke=\"#15803D\" stroke-width=\"1.2\"/>\n  <rect x=\"32\" y=\"36\" width=\"12\" height=\"12\" fill=\"#86EFAC\" stroke=\"#15803D\" stroke-width=\"1.2\"/>\n  <rect x=\"44\" y=\"36\" width=\"12\" height=\"12\" fill=\"#86EFAC\" stroke=\"#15803D\" stroke-width=\"1.2\"/>\n  <rect x=\"56\" y=\"36\" width=\"12\" height=\"12\" fill=\"#D6A679\" stroke=\"#78350F\" stroke-width=\"1.2\"/>\n  <rect x=\"68\" y=\"36\" width=\"12\" height=\"12\" fill=\"#D6A679\" stroke=\"#78350F\" stroke-width=\"1.2\"/>\n  <circle cx=\"26\" cy=\"18\" r=\"3.2\" fill=\"#16A34A\"/>\n  <circle cx=\"38\" cy=\"18\" r=\"3.2\" fill=\"#16A34A\"/>\n  <circle cx=\"50\" cy=\"18\" r=\"3.2\" fill=\"#16A34A\"/>\n  <circle cx=\"26\" cy=\"30\" r=\"3.2\" fill=\"#16A34A\"/>\n  <circle cx=\"38\" cy=\"30\" r=\"3.2\" fill=\"#16A34A\"/>\n  <circle cx=\"50\" cy=\"30\" r=\"3.2\" fill=\"#16A34A\"/>\n  <circle cx=\"26\" cy=\"42\" r=\"3.2\" fill=\"#16A34A\"/>\n  <circle cx=\"38\" cy=\"42\" r=\"3.2\" fill=\"#16A34A\"/>\n  <circle cx=\"50\" cy=\"42\" r=\"3.2\" fill=\"#16A34A\"/>\n  <rect x=\"20\" y=\"12\" width=\"60\" height=\"36\" fill=\"none\" stroke=\"#1E293B\" stroke-width=\"1.8\"/>\n</svg>"
  }
},
{
  "id": "s84",
  "grade": 5,
  "course": "cross",
  "title": {
    "vi": "Cây có nhiều hoa hơn có chắc cho nhiều quả hơn?",
    "en": "Does a plant with more flowers always produce more fruit?"
  },
  "rows": [
    [
      {
        "lesson": "s5-flowers",
        "tone": "gold",
        "label": {
          "vi": "Bầu nhuỵ hoa cà chua có thể lớn thành quả",
          "en": "In tomatoes, the ovary can develop into a fruit"
        },
        "badge": {
          "vi": "1 hoa → tối đa 1 quả",
          "en": "1 flower → at most 1 fruit"
        }
      }
    ],
    [
      {
        "lesson": "s5-flowers",
        "tone": "mint",
        "label": {
          "vi": "Cây A có 7 trong 10 hoa đậu quả",
          "en": "On plant A, 7 of 10 flowers set fruit"
        },
        "badge": {
          "vi": "7/10 = 0,7 · 7 quả",
          "en": "7/10 = 0.7 · 7 fruits"
        }
      },
      {
        "lesson": "s5-flowers",
        "tone": "rose",
        "label": {
          "vi": "Cây B có 6 trong 20 hoa đậu quả",
          "en": "On plant B, 6 of 20 flowers set fruit"
        },
        "badge": {
          "vi": "6/20 = 0,3 · 6 quả",
          "en": "6/20 = 0.3 · 6 fruits"
        }
      }
    ],
    [
      {
        "lesson": "m5-decimals",
        "tone": "blue",
        "label": {
          "vi": "Cứ 10 hoa ở A có 7 quả",
          "en": "A produces 7 fruits per 10 flowers"
        },
        "badge": {
          "vi": "7/10",
          "en": "7/10"
        }
      },
      {
        "lesson": "s5-flowers",
        "tone": "peach",
        "label": {
          "vi": "Trung bình 10 hoa ở B có 3 quả",
          "en": "B averages 3 fruits per 10 flowers"
        },
        "badge": {
          "vi": "6/20 = 3/10",
          "en": "6/20 = 3/10"
        }
      }
    ],
    [
      {
        "lesson": "m5-decimals",
        "tone": "violet",
        "label": {
          "vi": "Nhiều hoa hơn chưa chắc cho nhiều quả hơn",
          "en": "Having more flowers does not guarantee more fruit"
        },
        "badge": {
          "vi": "Cần xem tỉ lệ đậu quả",
          "en": "Check the fruit-set rate"
        }
      }
    ]
  ],
  "captions": [
    [
      {
        "vi": "Theo dõi 10 hoa trên cây A",
        "en": "Track ten flowers on plant A"
      },
      {
        "vi": "Theo dõi 20 hoa trên cây B",
        "en": "Track twenty flowers on plant B"
      }
    ],
    [
      {
        "vi": "Cây A đạt tỉ lệ đậu quả 7/10 tức 0,7",
        "en": "Plant A reaches a fruit-set rate of 7/10, or 0.7"
      },
      {
        "vi": "Cây B đạt tỉ lệ 6/20 bằng 3/10 tức 0,3",
        "en": "Plant B reaches 6/20, equal to 3/10, or 0.3"
      }
    ],
    [
      {
        "vi": "Cây A có 10 × 0,7 = 7 quả",
        "en": "Plant A has 10 × 0.7 = 7 fruits"
      },
      {
        "vi": "Cây B có 20 × 0,3 = 6 quả",
        "en": "Plant B has 20 × 0.3 = 6 fruits"
      }
    ]
  ],
  "note": {
    "vi": "Ví dụ giả định với hai cây cà chua. Mỗi hoa cho tối đa một quả. Muốn tính số quả, lấy số hoa nhân với tỉ lệ đậu quả.",
    "en": "In this example each tomato flower produces at most one fruit. Multiply the flower count by the fraction setting fruit."
  },
  "check": {
    "question": {
      "vi": "Một cây cà chua C cùng loài có 20 hoa. Nếu điều kiện thuận lợi giúp tỉ lệ đậu quả đạt 0,5 (tức 5/10 số hoa thành quả), cây C sẽ cho số quả thế nào so với cây A (7 quả)?",
      "en": "Another tomato plant C of the same species has 20 flowers. If favourable conditions allow a 0.5 fruit-set rate (5/10 of flowers forming fruit), how will plant C's fruit count compare with plant A (7 fruits)?"
    },
    "choices": [
      {
        "vi": "Nhiều hơn cây A, vì 0,5 của 20 hoa là 10 quả, lớn hơn 7 quả của cây A",
        "en": "More than plant A, because 0.5 of 20 flowers is 10 fruits, more than 7"
      },
      {
        "vi": "Ít hơn cây A, vì tỉ lệ đậu quả 0,5 vẫn bé hơn tỉ lệ 0,7 của cây A",
        "en": "Fewer than plant A, because a 0.5 rate is still lower than plant A's 0.7"
      }
    ],
    "correct": 0,
    "why": {
      "vi": "Nếu tỉ lệ đậu quả của cây C đạt 0,5 trên 20 hoa thì số quả là 20 × 0,5 = 10 quả, nhiều hơn 7 quả của cây A dù tỉ lệ 0,5 < 0,7.",
      "en": "At a 0.5 rate across 20 flowers, plant C yields 20 × 0.5 = 10 fruits—more than plant A's 7 fruits even though 0.5 < 0.7."
    }
  },
  "art": {
    "1-0": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  <rect x=\"2\" y=\"2\" width=\"96\" height=\"56\" rx=\"6\" fill=\"#F8FAFC\"/>\n  <circle cx=\"18\" cy=\"20\" r=\"5.5\" fill=\"#EF4444\" stroke=\"#991B1B\" stroke-width=\"1.2\"/>\n  <circle cx=\"34\" cy=\"20\" r=\"5.5\" fill=\"#EF4444\" stroke=\"#991B1B\" stroke-width=\"1.2\"/>\n  <circle cx=\"50\" cy=\"20\" r=\"5.5\" fill=\"#EF4444\" stroke=\"#991B1B\" stroke-width=\"1.2\"/>\n  <circle cx=\"66\" cy=\"20\" r=\"5.5\" fill=\"#EF4444\" stroke=\"#991B1B\" stroke-width=\"1.2\"/>\n  <circle cx=\"82\" cy=\"20\" r=\"5.5\" fill=\"#EF4444\" stroke=\"#991B1B\" stroke-width=\"1.2\"/>\n  <circle cx=\"18\" cy=\"40\" r=\"5.5\" fill=\"#EF4444\" stroke=\"#991B1B\" stroke-width=\"1.2\"/>\n  <circle cx=\"34\" cy=\"40\" r=\"5.5\" fill=\"#EF4444\" stroke=\"#991B1B\" stroke-width=\"1.2\"/>\n  <path d=\"M16 14 L18 16 L20 14 M32 14 L34 16 L36 14 M48 14 L50 16 L52 14 M64 14 L66 16 L68 14 M80 14 L82 16 L84 14 M16 34 L18 36 L20 34 M32 34 L34 36 L36 34\" fill=\"none\" stroke=\"#15803D\" stroke-width=\"1.4\" stroke-linecap=\"round\"/>\n  <circle cx=\"50\" cy=\"40\" r=\"4.8\" fill=\"#FEF08A\" stroke=\"#94A3B8\" stroke-width=\"1.2\" stroke-dasharray=\"2 1.5\"/>\n  <circle cx=\"66\" cy=\"40\" r=\"4.8\" fill=\"#FEF08A\" stroke=\"#94A3B8\" stroke-width=\"1.2\" stroke-dasharray=\"2 1.5\"/>\n  <circle cx=\"82\" cy=\"40\" r=\"4.8\" fill=\"#FEF08A\" stroke=\"#94A3B8\" stroke-width=\"1.2\" stroke-dasharray=\"2 1.5\"/>\n</svg>",
    "1-1": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  <rect x=\"2\" y=\"2\" width=\"96\" height=\"56\" rx=\"6\" fill=\"#F8FAFC\"/>\n  <circle cx=\"18\" cy=\"12\" r=\"4\" fill=\"#EF4444\" stroke=\"#991B1B\" stroke-width=\"1\"/>\n  <circle cx=\"34\" cy=\"12\" r=\"4\" fill=\"#EF4444\" stroke=\"#991B1B\" stroke-width=\"1\"/>\n  <circle cx=\"50\" cy=\"12\" r=\"4\" fill=\"#EF4444\" stroke=\"#991B1B\" stroke-width=\"1\"/>\n  <circle cx=\"66\" cy=\"12\" r=\"4\" fill=\"#EF4444\" stroke=\"#991B1B\" stroke-width=\"1\"/>\n  <circle cx=\"82\" cy=\"12\" r=\"4\" fill=\"#EF4444\" stroke=\"#991B1B\" stroke-width=\"1\"/>\n  <circle cx=\"18\" cy=\"24\" r=\"4\" fill=\"#EF4444\" stroke=\"#991B1B\" stroke-width=\"1\"/>\n  <circle cx=\"34\" cy=\"24\" r=\"3.6\" fill=\"#FEF08A\" stroke=\"#94A3B8\" stroke-width=\"1\" stroke-dasharray=\"2 1.2\"/>\n  <circle cx=\"50\" cy=\"24\" r=\"3.6\" fill=\"#FEF08A\" stroke=\"#94A3B8\" stroke-width=\"1\" stroke-dasharray=\"2 1.2\"/>\n  <circle cx=\"66\" cy=\"24\" r=\"3.6\" fill=\"#FEF08A\" stroke=\"#94A3B8\" stroke-width=\"1\" stroke-dasharray=\"2 1.2\"/>\n  <circle cx=\"82\" cy=\"24\" r=\"3.6\" fill=\"#FEF08A\" stroke=\"#94A3B8\" stroke-width=\"1\" stroke-dasharray=\"2 1.2\"/>\n  <circle cx=\"18\" cy=\"36\" r=\"3.6\" fill=\"#FEF08A\" stroke=\"#94A3B8\" stroke-width=\"1\" stroke-dasharray=\"2 1.2\"/>\n  <circle cx=\"34\" cy=\"36\" r=\"3.6\" fill=\"#FEF08A\" stroke=\"#94A3B8\" stroke-width=\"1\" stroke-dasharray=\"2 1.2\"/>\n  <circle cx=\"50\" cy=\"36\" r=\"3.6\" fill=\"#FEF08A\" stroke=\"#94A3B8\" stroke-width=\"1\" stroke-dasharray=\"2 1.2\"/>\n  <circle cx=\"66\" cy=\"36\" r=\"3.6\" fill=\"#FEF08A\" stroke=\"#94A3B8\" stroke-width=\"1\" stroke-dasharray=\"2 1.2\"/>\n  <circle cx=\"82\" cy=\"36\" r=\"3.6\" fill=\"#FEF08A\" stroke=\"#94A3B8\" stroke-width=\"1\" stroke-dasharray=\"2 1.2\"/>\n  <circle cx=\"18\" cy=\"48\" r=\"3.6\" fill=\"#FEF08A\" stroke=\"#94A3B8\" stroke-width=\"1\" stroke-dasharray=\"2 1.2\"/>\n  <circle cx=\"34\" cy=\"48\" r=\"3.6\" fill=\"#FEF08A\" stroke=\"#94A3B8\" stroke-width=\"1\" stroke-dasharray=\"2 1.2\"/>\n  <circle cx=\"50\" cy=\"48\" r=\"3.6\" fill=\"#FEF08A\" stroke=\"#94A3B8\" stroke-width=\"1\" stroke-dasharray=\"2 1.2\"/>\n  <circle cx=\"66\" cy=\"48\" r=\"3.6\" fill=\"#FEF08A\" stroke=\"#94A3B8\" stroke-width=\"1\" stroke-dasharray=\"2 1.2\"/>\n  <circle cx=\"82\" cy=\"48\" r=\"3.6\" fill=\"#FEF08A\" stroke=\"#94A3B8\" stroke-width=\"1\" stroke-dasharray=\"2 1.2\"/>\n</svg>"
  }
},
{
  "id": "s85",
  "grade": 6,
  "course": "cross",
  "title": {
    "vi": "Từ một tế bào, vì sao sau 4 lần phân chia đồng loạt không phải 8 tế bào?",
    "en": "From one cell, why do 4 simultaneous divisions not give 8 cells?"
  },
  "rows": [
    [
      {
        "lesson": "b6-cell-division",
        "tone": "mint",
        "label": {
          "vi": "Một tế bào chia đôi tạo hai tế bào con",
          "en": "One cell divides into two daughter cells"
        },
        "badge": {
          "vi": "1 tế bào → 2 tế bào con",
          "en": "1 cell → 2 daughter cells"
        }
      }
    ],
    [
      {
        "lesson": "b6-cell-division",
        "tone": "blue",
        "label": {
          "vi": "Giả sử mọi tế bào đều lớn đủ và chia đôi đồng loạt",
          "en": "Assume every cell grows enough and divides together"
        },
        "badge": {
          "vi": "1 → 2 → 4 → 8 → 16",
          "en": "1 → 2 → 4 → 8 → 16"
        }
      },
      {
        "lesson": "m6-powers",
        "tone": "gold",
        "label": {
          "vi": "Nhân đôi bốn lần liên tiếp là luỹ thừa hai mũ bốn",
          "en": "Doubling four times in a row is two to the fourth power"
        },
        "badge": {
          "vi": "2⁴ = 2 · 2 · 2 · 2 = 16",
          "en": "2⁴ = 2 · 2 · 2 · 2 = 16"
        }
      }
    ],
    [
      {
        "lesson": "m6-powers",
        "tone": "violet",
        "label": {
          "vi": "Số mũ cho biết số thừa số, không nhân với cơ số",
          "en": "The exponent counts factors and is not multiplied by the base"
        },
        "badge": {
          "vi": "2⁴ = 16 ≠ 2 · 4 = 8",
          "en": "2⁴ = 16 ≠ 2 · 4 = 8"
        }
      },
      {
        "lesson": "b6-cell-division",
        "tone": "peach",
        "label": {
          "vi": "Mọi tế bào con ở lượt trước đều tham gia chia tiếp",
          "en": "Every daughter cell from the previous round divides again"
        },
        "badge": {
          "vi": "Lượt 4 có 8 tế bào cùng chia",
          "en": "Round 4 has 8 cells dividing together"
        }
      }
    ],
    [
      {
        "lesson": "m6-powers",
        "tone": "mint",
        "label": {
          "vi": "Từ một tế bào, n lượt chia đồng loạt cho 2ⁿ tế bào",
          "en": "Starting with one cell, n simultaneous rounds give 2ⁿ cells"
        },
        "badge": {
          "vi": "Sau 4 lần có 16 tế bào",
          "en": "After 4 rounds there are 16 cells"
        }
      }
    ]
  ],
  "captions": [
    [
      {
        "vi": "Mỗi lần phân chia, tất cả tế bào hiện có đều tách đôi",
        "en": "At each division, every existing cell splits in two"
      },
      {
        "vi": "Số tế bào gấp đôi mỗi lượt, tạo tích nhiều thừa số 2",
        "en": "Cell count doubles each round, forming a product of 2s"
      }
    ],
    [
      {
        "vi": "Lần 4 không chỉ thêm 2, mà cả 8 tế bào cùng chia",
        "en": "Round 4 does not add 2; all 8 cells divide together"
      },
      {
        "vi": "Bốn thừa số 2 nhân nhau ra 16, khác hẳn 2 · 4",
        "en": "Four factors of 2 multiply to 16, unlike 2 · 4"
      }
    ],
    [
      {
        "vi": "Đúng khi mọi tế bào đều lớn đủ và chia cùng lúc",
        "en": "Holds when every cell grows enough and divides together"
      },
      {
        "vi": "Trong cơ thể thật, tế bào chia lệch nhịp hoặc ngừng chia",
        "en": "In a real body, cells divide out of sync or stop"
      }
    ]
  ],
  "note": {
    "vi": "Công thức 2ⁿ áp dụng cho mô hình giả định mọi tế bào đều lớn đủ kích thước, phân chia đồng loạt thành 2 tế bào con và không tế bào nào chết đi. Trong cơ thể sinh vật thật, các tế bào phân chia không đồng loạt, có tế bào chết đi và có những tế bào trưởng thành (như tế bào thần kinh) không còn phân chia nữa.",
    "en": "The formula 2ⁿ applies to an idealised model where every cell grows large enough, divides simultaneously into two daughter cells, and none die. In real organisms, cells divide at different times, some die, and certain mature cells (such as nerve cells) no longer divide."
  },
  "check": {
    "question": {
      "vi": "Từ 1 tế bào ban đầu, 3 lần đầu mọi tế bào đều chia đôi đồng loạt nên tạo ra 8 tế bào. Đến lần thứ 4, có đúng 1 tế bào ngừng chia, chỉ 7 tế bào còn lại chia đôi. Sau lần thứ 4 có tất cả bao nhiêu tế bào?",
      "en": "Starting from 1 cell, all cells double together for the first 3 rounds, making 8 cells. In round 4, exactly 1 cell stops dividing while the other 7 cells split in two. How many cells are there in total after round 4?"
    },
    "choices": [
      {
        "vi": "15 tế bào, vì 7 tế bào chia thành 14 tế bào con cộng thêm 1 tế bào không chia vẫn tồn tại",
        "en": "15 cells, because 7 cells split into 14 daughter cells plus the 1 non-dividing cell that remains"
      },
      {
        "vi": "14 tế bào, vì chỉ có 7 tế bào chia đôi và tế bào không chia sẽ biến mất ngay lập tức",
        "en": "14 cells, because only 7 cells split in two and the non-dividing cell vanishes immediately"
      }
    ],
    "correct": 0,
    "why": {
      "vi": "Sau 3 lần có 2³ = 8 tế bào. Ở lần thứ 4, 7 tế bào chia đôi tạo 7 · 2 = 14 tế bào con, cộng thêm 1 tế bào không chia vẫn tồn tại nên tổng là 14 + 1 = 15 tế bào (ít hơn 2⁴ = 16 đúng 1 tế bào).",
      "en": "After 3 rounds there are 2³ = 8 cells. In round 4, 7 cells split into 7 · 2 = 14 daughter cells, plus the 1 non-dividing cell that stays, giving 14 + 1 = 15 cells (1 fewer than 2⁴ = 16)."
    }
  },
  "art": {
    "1-0": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  <rect x=\"0\" y=\"0\" width=\"100\" height=\"60\" rx=\"6\" fill=\"#f8fafc\"/>\n  \n  <line x1=\"9\" y1=\"30\" x2=\"26\" y2=\"16\" stroke=\"#94a3b8\" stroke-width=\"1.2\"/>\n  <line x1=\"9\" y1=\"30\" x2=\"26\" y2=\"44\" stroke=\"#94a3b8\" stroke-width=\"1.2\"/>\n  \n  <line x1=\"26\" y1=\"16\" x2=\"44\" y2=\"9\" stroke=\"#94a3b8\" stroke-width=\"1\"/>\n  <line x1=\"26\" y1=\"16\" x2=\"44\" y2=\"23\" stroke=\"#94a3b8\" stroke-width=\"1\"/>\n  <line x1=\"26\" y1=\"44\" x2=\"44\" y2=\"37\" stroke=\"#94a3b8\" stroke-width=\"1\"/>\n  <line x1=\"26\" y1=\"44\" x2=\"44\" y2=\"51\" stroke=\"#94a3b8\" stroke-width=\"1\"/>\n  \n  <line x1=\"44\" y1=\"9\" x2=\"64\" y2=\"5.5\" stroke=\"#94a3b8\" stroke-width=\"0.9\"/>\n  <line x1=\"44\" y1=\"9\" x2=\"64\" y2=\"12.5\" stroke=\"#94a3b8\" stroke-width=\"0.9\"/>\n  <line x1=\"44\" y1=\"23\" x2=\"64\" y2=\"19.5\" stroke=\"#94a3b8\" stroke-width=\"0.9\"/>\n  <line x1=\"44\" y1=\"23\" x2=\"64\" y2=\"26.5\" stroke=\"#94a3b8\" stroke-width=\"0.9\"/>\n  <line x1=\"44\" y1=\"37\" x2=\"64\" y2=\"33.5\" stroke=\"#94a3b8\" stroke-width=\"0.9\"/>\n  <line x1=\"44\" y1=\"37\" x2=\"64\" y2=\"40.5\" stroke=\"#94a3b8\" stroke-width=\"0.9\"/>\n  <line x1=\"44\" y1=\"51\" x2=\"64\" y2=\"47.5\" stroke=\"#94a3b8\" stroke-width=\"0.9\"/>\n  <line x1=\"44\" y1=\"51\" x2=\"64\" y2=\"54.5\" stroke=\"#94a3b8\" stroke-width=\"0.9\"/>\n  \n  <line x1=\"64\" y1=\"5.5\" x2=\"88\" y2=\"3.75\" stroke=\"#94a3b8\" stroke-width=\"0.7\"/>\n  <line x1=\"64\" y1=\"5.5\" x2=\"88\" y2=\"7.25\" stroke=\"#94a3b8\" stroke-width=\"0.7\"/>\n  <line x1=\"64\" y1=\"12.5\" x2=\"88\" y2=\"10.75\" stroke=\"#94a3b8\" stroke-width=\"0.7\"/>\n  <line x1=\"64\" y1=\"12.5\" x2=\"88\" y2=\"14.25\" stroke=\"#94a3b8\" stroke-width=\"0.7\"/>\n  <line x1=\"64\" y1=\"19.5\" x2=\"88\" y2=\"17.75\" stroke=\"#94a3b8\" stroke-width=\"0.7\"/>\n  <line x1=\"64\" y1=\"19.5\" x2=\"88\" y2=\"21.25\" stroke=\"#94a3b8\" stroke-width=\"0.7\"/>\n  <line x1=\"64\" y1=\"26.5\" x2=\"88\" y2=\"24.75\" stroke=\"#94a3b8\" stroke-width=\"0.7\"/>\n  <line x1=\"64\" y1=\"26.5\" x2=\"88\" y2=\"28.25\" stroke=\"#94a3b8\" stroke-width=\"0.7\"/>\n  <line x1=\"64\" y1=\"33.5\" x2=\"88\" y2=\"31.75\" stroke=\"#94a3b8\" stroke-width=\"0.7\"/>\n  <line x1=\"64\" y1=\"33.5\" x2=\"88\" y2=\"35.25\" stroke=\"#94a3b8\" stroke-width=\"0.7\"/>\n  <line x1=\"64\" y1=\"40.5\" x2=\"88\" y2=\"38.75\" stroke=\"#94a3b8\" stroke-width=\"0.7\"/>\n  <line x1=\"64\" y1=\"40.5\" x2=\"88\" y2=\"42.25\" stroke=\"#94a3b8\" stroke-width=\"0.7\"/>\n  <line x1=\"64\" y1=\"47.5\" x2=\"88\" y2=\"45.75\" stroke=\"#94a3b8\" stroke-width=\"0.7\"/>\n  <line x1=\"64\" y1=\"47.5\" x2=\"88\" y2=\"49.25\" stroke=\"#94a3b8\" stroke-width=\"0.7\"/>\n  <line x1=\"64\" y1=\"54.5\" x2=\"88\" y2=\"52.75\" stroke=\"#94a3b8\" stroke-width=\"0.7\"/>\n  <line x1=\"64\" y1=\"54.5\" x2=\"88\" y2=\"56.25\" stroke=\"#94a3b8\" stroke-width=\"0.7\"/>\n  \n  <circle cx=\"9\" cy=\"30\" r=\"3.4\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"1\"/>\n  <circle cx=\"9\" cy=\"30\" r=\"1.1\" fill=\"#7c3aed\"/>\n  \n  <circle cx=\"26\" cy=\"16\" r=\"2.8\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"0.9\"/>\n  <circle cx=\"26\" cy=\"16\" r=\"0.9\" fill=\"#7c3aed\"/>\n  <circle cx=\"26\" cy=\"44\" r=\"2.8\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"0.9\"/>\n  <circle cx=\"26\" cy=\"44\" r=\"0.9\" fill=\"#7c3aed\"/>\n  \n  <circle cx=\"44\" cy=\"9\" r=\"2.3\" fill=\"#e0e7ff\" stroke=\"#4f46e5\" stroke-width=\"0.8\"/>\n  <circle cx=\"44\" cy=\"9\" r=\"0.8\" fill=\"#7c3aed\"/>\n  <circle cx=\"44\" cy=\"23\" r=\"2.3\" fill=\"#e0e7ff\" stroke=\"#4f46e5\" stroke-width=\"0.8\"/>\n  <circle cx=\"44\" cy=\"23\" r=\"0.8\" fill=\"#7c3aed\"/>\n  <circle cx=\"44\" cy=\"37\" r=\"2.3\" fill=\"#e0e7ff\" stroke=\"#4f46e5\" stroke-width=\"0.8\"/>\n  <circle cx=\"44\" cy=\"37\" r=\"0.8\" fill=\"#7c3aed\"/>\n  <circle cx=\"44\" cy=\"51\" r=\"2.3\" fill=\"#e0e7ff\" stroke=\"#4f46e5\" stroke-width=\"0.8\"/>\n  <circle cx=\"44\" cy=\"51\" r=\"0.8\" fill=\"#7c3aed\"/>\n  \n  <circle cx=\"64\" cy=\"5.5\" r=\"1.8\" fill=\"#ede9fe\" stroke=\"#6d28d9\" stroke-width=\"0.7\"/>\n  <circle cx=\"64\" cy=\"5.5\" r=\"0.6\" fill=\"#6d28d9\"/>\n  <circle cx=\"64\" cy=\"12.5\" r=\"1.8\" fill=\"#ede9fe\" stroke=\"#6d28d9\" stroke-width=\"0.7\"/>\n  <circle cx=\"64\" cy=\"12.5\" r=\"0.6\" fill=\"#6d28d9\"/>\n  <circle cx=\"64\" cy=\"19.5\" r=\"1.8\" fill=\"#ede9fe\" stroke=\"#6d28d9\" stroke-width=\"0.7\"/>\n  <circle cx=\"64\" cy=\"19.5\" r=\"0.6\" fill=\"#6d28d9\"/>\n  <circle cx=\"64\" cy=\"26.5\" r=\"1.8\" fill=\"#ede9fe\" stroke=\"#6d28d9\" stroke-width=\"0.7\"/>\n  <circle cx=\"64\" cy=\"26.5\" r=\"0.6\" fill=\"#6d28d9\"/>\n  <circle cx=\"64\" cy=\"33.5\" r=\"1.8\" fill=\"#ede9fe\" stroke=\"#6d28d9\" stroke-width=\"0.7\"/>\n  <circle cx=\"64\" cy=\"33.5\" r=\"0.6\" fill=\"#6d28d9\"/>\n  <circle cx=\"64\" cy=\"40.5\" r=\"1.8\" fill=\"#ede9fe\" stroke=\"#6d28d9\" stroke-width=\"0.7\"/>\n  <circle cx=\"64\" cy=\"40.5\" r=\"0.6\" fill=\"#6d28d9\"/>\n  <circle cx=\"64\" cy=\"47.5\" r=\"1.8\" fill=\"#ede9fe\" stroke=\"#6d28d9\" stroke-width=\"0.7\"/>\n  <circle cx=\"64\" cy=\"47.5\" r=\"0.6\" fill=\"#6d28d9\"/>\n  <circle cx=\"64\" cy=\"54.5\" r=\"1.8\" fill=\"#ede9fe\" stroke=\"#6d28d9\" stroke-width=\"0.7\"/>\n  <circle cx=\"64\" cy=\"54.5\" r=\"0.6\" fill=\"#6d28d9\"/>\n  \n  <circle cx=\"88\" cy=\"3.75\" r=\"1.35\" fill=\"#bbf7d0\" stroke=\"#15803d\" stroke-width=\"0.6\"/>\n  <circle cx=\"88\" cy=\"3.75\" r=\"0.45\" fill=\"#15803d\"/>\n  <circle cx=\"88\" cy=\"7.25\" r=\"1.35\" fill=\"#bbf7d0\" stroke=\"#15803d\" stroke-width=\"0.6\"/>\n  <circle cx=\"88\" cy=\"7.25\" r=\"0.45\" fill=\"#15803d\"/>\n  <circle cx=\"88\" cy=\"10.75\" r=\"1.35\" fill=\"#bbf7d0\" stroke=\"#15803d\" stroke-width=\"0.6\"/>\n  <circle cx=\"88\" cy=\"10.75\" r=\"0.45\" fill=\"#15803d\"/>\n  <circle cx=\"88\" cy=\"14.25\" r=\"1.35\" fill=\"#bbf7d0\" stroke=\"#15803d\" stroke-width=\"0.6\"/>\n  <circle cx=\"88\" cy=\"14.25\" r=\"0.45\" fill=\"#15803d\"/>\n  <circle cx=\"88\" cy=\"17.75\" r=\"1.35\" fill=\"#bbf7d0\" stroke=\"#15803d\" stroke-width=\"0.6\"/>\n  <circle cx=\"88\" cy=\"17.75\" r=\"0.45\" fill=\"#15803d\"/>\n  <circle cx=\"88\" cy=\"21.25\" r=\"1.35\" fill=\"#bbf7d0\" stroke=\"#15803d\" stroke-width=\"0.6\"/>\n  <circle cx=\"88\" cy=\"21.25\" r=\"0.45\" fill=\"#15803d\"/>\n  <circle cx=\"88\" cy=\"24.75\" r=\"1.35\" fill=\"#bbf7d0\" stroke=\"#15803d\" stroke-width=\"0.6\"/>\n  <circle cx=\"88\" cy=\"24.75\" r=\"0.45\" fill=\"#15803d\"/>\n  <circle cx=\"88\" cy=\"28.25\" r=\"1.35\" fill=\"#bbf7d0\" stroke=\"#15803d\" stroke-width=\"0.6\"/>\n  <circle cx=\"88\" cy=\"28.25\" r=\"0.45\" fill=\"#15803d\"/>\n  <circle cx=\"88\" cy=\"31.75\" r=\"1.35\" fill=\"#bbf7d0\" stroke=\"#15803d\" stroke-width=\"0.6\"/>\n  <circle cx=\"88\" cy=\"31.75\" r=\"0.45\" fill=\"#15803d\"/>\n  <circle cx=\"88\" cy=\"35.25\" r=\"1.35\" fill=\"#bbf7d0\" stroke=\"#15803d\" stroke-width=\"0.6\"/>\n  <circle cx=\"88\" cy=\"35.25\" r=\"0.45\" fill=\"#15803d\"/>\n  <circle cx=\"88\" cy=\"38.75\" r=\"1.35\" fill=\"#bbf7d0\" stroke=\"#15803d\" stroke-width=\"0.6\"/>\n  <circle cx=\"88\" cy=\"38.75\" r=\"0.45\" fill=\"#15803d\"/>\n  <circle cx=\"88\" cy=\"42.25\" r=\"1.35\" fill=\"#bbf7d0\" stroke=\"#15803d\" stroke-width=\"0.6\"/>\n  <circle cx=\"88\" cy=\"42.25\" r=\"0.45\" fill=\"#15803d\"/>\n  <circle cx=\"88\" cy=\"45.75\" r=\"1.35\" fill=\"#bbf7d0\" stroke=\"#15803d\" stroke-width=\"0.6\"/>\n  <circle cx=\"88\" cy=\"45.75\" r=\"0.45\" fill=\"#15803d\"/>\n  <circle cx=\"88\" cy=\"49.25\" r=\"1.35\" fill=\"#bbf7d0\" stroke=\"#15803d\" stroke-width=\"0.6\"/>\n  <circle cx=\"88\" cy=\"49.25\" r=\"0.45\" fill=\"#15803d\"/>\n  <circle cx=\"88\" cy=\"52.75\" r=\"1.35\" fill=\"#bbf7d0\" stroke=\"#15803d\" stroke-width=\"0.6\"/>\n  <circle cx=\"88\" cy=\"52.75\" r=\"0.45\" fill=\"#15803d\"/>\n  <circle cx=\"88\" cy=\"56.25\" r=\"1.35\" fill=\"#bbf7d0\" stroke=\"#15803d\" stroke-width=\"0.6\"/>\n  <circle cx=\"88\" cy=\"56.25\" r=\"0.45\" fill=\"#15803d\"/>\n</svg>",
    "1-1": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  <rect x=\"0\" y=\"0\" width=\"100\" height=\"60\" rx=\"6\" fill=\"#f8fafc\"/>\n  \n  <rect x=\"6\" y=\"12\" width=\"8\" height=\"8\" rx=\"1.2\" fill=\"#bbf7d0\" stroke=\"#15803d\" stroke-width=\"0.9\"/>\n  <rect x=\"15\" y=\"12\" width=\"8\" height=\"8\" rx=\"1.2\" fill=\"#bbf7d0\" stroke=\"#15803d\" stroke-width=\"0.9\"/>\n  <rect x=\"24\" y=\"12\" width=\"8\" height=\"8\" rx=\"1.2\" fill=\"#bbf7d0\" stroke=\"#15803d\" stroke-width=\"0.9\"/>\n  <rect x=\"33\" y=\"12\" width=\"8\" height=\"8\" rx=\"1.2\" fill=\"#bbf7d0\" stroke=\"#15803d\" stroke-width=\"0.9\"/>\n  <rect x=\"6\" y=\"21\" width=\"8\" height=\"8\" rx=\"1.2\" fill=\"#bbf7d0\" stroke=\"#15803d\" stroke-width=\"0.9\"/>\n  <rect x=\"15\" y=\"21\" width=\"8\" height=\"8\" rx=\"1.2\" fill=\"#bbf7d0\" stroke=\"#15803d\" stroke-width=\"0.9\"/>\n  <rect x=\"24\" y=\"21\" width=\"8\" height=\"8\" rx=\"1.2\" fill=\"#bbf7d0\" stroke=\"#15803d\" stroke-width=\"0.9\"/>\n  <rect x=\"33\" y=\"21\" width=\"8\" height=\"8\" rx=\"1.2\" fill=\"#bbf7d0\" stroke=\"#15803d\" stroke-width=\"0.9\"/>\n  <rect x=\"6\" y=\"30\" width=\"8\" height=\"8\" rx=\"1.2\" fill=\"#bbf7d0\" stroke=\"#15803d\" stroke-width=\"0.9\"/>\n  <rect x=\"15\" y=\"30\" width=\"8\" height=\"8\" rx=\"1.2\" fill=\"#bbf7d0\" stroke=\"#15803d\" stroke-width=\"0.9\"/>\n  <rect x=\"24\" y=\"30\" width=\"8\" height=\"8\" rx=\"1.2\" fill=\"#bbf7d0\" stroke=\"#15803d\" stroke-width=\"0.9\"/>\n  <rect x=\"33\" y=\"30\" width=\"8\" height=\"8\" rx=\"1.2\" fill=\"#bbf7d0\" stroke=\"#15803d\" stroke-width=\"0.9\"/>\n  <rect x=\"6\" y=\"39\" width=\"8\" height=\"8\" rx=\"1.2\" fill=\"#bbf7d0\" stroke=\"#15803d\" stroke-width=\"0.9\"/>\n  <rect x=\"15\" y=\"39\" width=\"8\" height=\"8\" rx=\"1.2\" fill=\"#bbf7d0\" stroke=\"#15803d\" stroke-width=\"0.9\"/>\n  <rect x=\"24\" y=\"39\" width=\"8\" height=\"8\" rx=\"1.2\" fill=\"#bbf7d0\" stroke=\"#15803d\" stroke-width=\"0.9\"/>\n  <rect x=\"33\" y=\"39\" width=\"8\" height=\"8\" rx=\"1.2\" fill=\"#bbf7d0\" stroke=\"#15803d\" stroke-width=\"0.9\"/>\n  \n  <line x1=\"46\" y1=\"27\" x2=\"54\" y2=\"27\" stroke=\"#dc2626\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n  <line x1=\"46\" y1=\"33\" x2=\"54\" y2=\"33\" stroke=\"#dc2626\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n  <line x1=\"47.5\" y1=\"37\" x2=\"52.5\" y2=\"23\" stroke=\"#dc2626\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n  \n  <rect x=\"59\" y=\"21\" width=\"8\" height=\"8\" rx=\"1.2\" fill=\"#fecdd3\" stroke=\"#e11d48\" stroke-width=\"0.9\"/>\n  <rect x=\"68\" y=\"21\" width=\"8\" height=\"8\" rx=\"1.2\" fill=\"#fecdd3\" stroke=\"#e11d48\" stroke-width=\"0.9\"/>\n  <rect x=\"77\" y=\"21\" width=\"8\" height=\"8\" rx=\"1.2\" fill=\"#fecdd3\" stroke=\"#e11d48\" stroke-width=\"0.9\"/>\n  <rect x=\"86\" y=\"21\" width=\"8\" height=\"8\" rx=\"1.2\" fill=\"#fecdd3\" stroke=\"#e11d48\" stroke-width=\"0.9\"/>\n  <rect x=\"59\" y=\"30\" width=\"8\" height=\"8\" rx=\"1.2\" fill=\"#fecdd3\" stroke=\"#e11d48\" stroke-width=\"0.9\"/>\n  <rect x=\"68\" y=\"30\" width=\"8\" height=\"8\" rx=\"1.2\" fill=\"#fecdd3\" stroke=\"#e11d48\" stroke-width=\"0.9\"/>\n  <rect x=\"77\" y=\"30\" width=\"8\" height=\"8\" rx=\"1.2\" fill=\"#fecdd3\" stroke=\"#e11d48\" stroke-width=\"0.9\"/>\n  <rect x=\"86\" y=\"30\" width=\"8\" height=\"8\" rx=\"1.2\" fill=\"#fecdd3\" stroke=\"#e11d48\" stroke-width=\"0.9\"/>\n</svg>"
  }
},
{
  "id": "s86",
  "grade": 6,
  "course": "cross",
  "title": {
    "vi": "Nhiệt độ thấp hơn 0 °C thì thay đổi 5 độ nghĩa là gì?",
    "en": "Below 0 °C, what does a 5-degree temperature change mean?"
  },
  "rows": [
    [
      {
        "lesson": "p6-measuring",
        "tone": "blue",
        "label": {
          "vi": "Ở áp suất thường, đá tinh khiết tan tại 0 °C",
          "en": "At normal pressure, pure ice melts at 0 °C"
        },
        "badge": {
          "vi": "Mốc 0 °C",
          "en": "Zero on the Celsius scale"
        }
      }
    ],
    [
      {
        "lesson": "m6-integers",
        "tone": "violet",
        "label": {
          "vi": "Nhiệt độ là vị trí, còn đổi 5 độ là bước dịch chuyển",
          "en": "Temperature is a position, while a 5-degree change is a shift"
        },
        "badge": {
          "vi": "−3 + 5 = 2 · −3 − 5 = −8",
          "en": "−3 + 5 = 2 · −3 − 5 = −8"
        }
      },
      {
        "lesson": "p6-measuring",
        "tone": "gold",
        "label": {
          "vi": "Thang nhiệt kế chia đều nên mỗi bước 5 °C dài bằng nhau",
          "en": "Even thermometer divisions make every 5 °C step equal"
        },
        "badge": {
          "vi": "Đọc ngang tầm mắt",
          "en": "Read at eye level"
        }
      }
    ],
    [
      {
        "lesson": "m6-integers",
        "tone": "rose",
        "label": {
          "vi": "Giảm 5 độ từ −3 °C đi sang trái tới −8 °C",
          "en": "Dropping 5 degrees from −3 °C moves left to −8 °C"
        },
        "badge": {
          "vi": "(−3) + (−5) = −8 °C",
          "en": "(−3) + (−5) = −8 °C"
        }
      },
      {
        "lesson": "c6-states",
        "tone": "mint",
        "label": {
          "vi": "Tăng 5 độ từ −3 °C vượt 0 °C lên 2 °C",
          "en": "Rising 5 degrees from −3 °C crosses 0 °C to 2 °C"
        },
        "badge": {
          "vi": "Đá tan ở 0 °C cần thêm nhiệt",
          "en": "Melting at 0 °C needs heat"
        }
      }
    ],
    [
      {
        "lesson": "c6-states",
        "tone": "blue",
        "label": {
          "vi": "Cần tách rõ nhiệt độ hiện tại, chiều đổi và mốc 0 °C",
          "en": "Distinguish current temperature, direction of change, and 0 °C"
        },
        "badge": {
          "vi": "Chạm 0 °C chưa đông đặc ngay",
          "en": "Reaching 0 °C is not instant freezing"
        }
      }
    ]
  ],
  "captions": [
    [
      {
        "vi": "Điểm −3 °C nằm dưới mốc 0 ba đơn vị trên trục số",
        "en": "The point −3 °C lies three units below zero on the line"
      },
      {
        "vi": "Cùng 5 độ nhưng tăng hay giảm đi theo hai chiều ngược nhau",
        "en": "The same 5 degrees goes opposite ways for rising or falling"
      }
    ],
    [
      {
        "vi": "Cộng hai số âm giữ dấu âm, không làm nhiệt độ ấm lên",
        "en": "Adding two negatives stays negative and does not warm up"
      },
      {
        "vi": "Đi sang phải 5 đơn vị, vượt qua mốc 0",
        "en": "Go five steps right, crossing zero"
      }
    ],
    [
      {
        "vi": "Không nhầm nhiệt độ −5 °C với mức giảm 5 °C",
        "en": "Do not confuse −5 °C with a 5 °C drop"
      },
      {
        "vi": "Nước chạm 0 °C cần toả thêm nhiệt mới đông đặc hết",
        "en": "Water at 0 °C must lose more heat to freeze completely"
      }
    ]
  ],
  "note": {
    "vi": "Xét nước tinh khiết ở áp suất khí quyển bình thường (mốc nóng chảy và đông đặc cùng ở 0 °C). Trong suốt quá trình nước đá đang tan hoặc nước đang đông đặc, nhiệt độ đứng yên ở 0 °C; vì vậy vừa chạm 0 °C không có nghĩa là toàn bộ nước đông đặc ngay lập tức.",
    "en": "This refers to pure water at normal atmospheric pressure (melting and freezing point at 0 °C). While ice is melting or water is freezing, temperature stays constant at 0 °C; simply touching 0 °C does not mean all the water freezes instantaneously."
  },
  "check": {
    "question": {
      "vi": "Một cốc nước tinh khiết ở áp suất thường đang có nhiệt độ 3 °C. Nếu nhiệt độ giảm đi 5 °C, nhiệt độ mới là bao nhiêu và nước có đông đặc hoàn toàn ngay lúc vừa chạm 0 °C không?",
      "en": "A cup of pure water at normal pressure is at 3 °C. If the temperature drops by 5 °C, what is the new temperature, and does all the water freeze completely the instant it hits 0 °C?"
    },
    "choices": [
      {
        "vi": "Nhiệt độ mới là 2 °C, và nước đông đặc hoàn toàn ngay khoảnh khắc vừa chạm 0 °C",
        "en": "The new temperature is 2 °C, and all the water freezes completely the moment it touches 0 °C"
      },
      {
        "vi": "Nhiệt độ mới là −2 °C, và lúc vừa chạm 0 °C nước chưa đông đặc hết ngay mà cần tiếp tục toả nhiệt",
        "en": "The new temperature is −2 °C, and upon touching 0 °C it does not freeze completely right away without losing more heat"
      }
    ],
    "correct": 1,
    "why": {
      "vi": "Giảm 5 °C từ 3 °C là 3 − 5 = 3 + (−5) = −2 °C. Ở áp suất thường, nước tinh khiết bắt đầu đông đặc ở 0 °C và giữ nguyên 0 °C trong lúc tiếp tục toả nhiệt chuyển thể; chạm 0 °C không làm nước đóng băng tức thì.",
      "en": "Dropping 5 °C from 3 °C gives 3 − 5 = 3 + (−5) = −2 °C. At normal pressure, pure water freezes at 0 °C while staying at 0 °C as it keeps releasing heat; reaching 0 °C does not freeze it instantaneously."
    }
  },
  "art": {
    "1-0": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  <rect x=\"0\" y=\"0\" width=\"100\" height=\"60\" rx=\"6\" fill=\"#f8fafc\"/>\n  \n  <rect x=\"4\" y=\"6\" width=\"64\" height=\"48\" rx=\"3\" fill=\"#eff6ff\"/>\n  <rect x=\"68\" y=\"6\" width=\"28\" height=\"48\" rx=\"3\" fill=\"#fff7ed\"/>\n  \n  <line x1=\"68\" y1=\"8\" x2=\"68\" y2=\"52\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"2.5 2\"/>\n  \n  <line x1=\"6\" y1=\"34\" x2=\"94\" y2=\"34\" stroke=\"#1e293b\" stroke-width=\"1.6\"/>\n  <polygon points=\"96,34 92,31.5 92,36.5\" fill=\"#1e293b\"/>\n  \n  <line x1=\"8\" y1=\"31.5\" x2=\"8\" y2=\"36.5\" stroke=\"#475569\" stroke-width=\"1\"/>\n  <line x1=\"14\" y1=\"32\" x2=\"14\" y2=\"36\" stroke=\"#94a3b8\" stroke-width=\"0.8\"/>\n  <line x1=\"20\" y1=\"31.5\" x2=\"20\" y2=\"36.5\" stroke=\"#dc2626\" stroke-width=\"1.3\"/>\n  <line x1=\"26\" y1=\"32\" x2=\"26\" y2=\"36\" stroke=\"#94a3b8\" stroke-width=\"0.8\"/>\n  <line x1=\"32\" y1=\"32\" x2=\"32\" y2=\"36\" stroke=\"#94a3b8\" stroke-width=\"0.8\"/>\n  <line x1=\"38\" y1=\"31.5\" x2=\"38\" y2=\"36.5\" stroke=\"#475569\" stroke-width=\"1\"/>\n  <line x1=\"44\" y1=\"32\" x2=\"44\" y2=\"36\" stroke=\"#94a3b8\" stroke-width=\"0.8\"/>\n  <line x1=\"50\" y1=\"31\" x2=\"50\" y2=\"37\" stroke=\"#2563eb\" stroke-width=\"1.4\"/>\n  <line x1=\"56\" y1=\"32\" x2=\"56\" y2=\"36\" stroke=\"#94a3b8\" stroke-width=\"0.8\"/>\n  <line x1=\"62\" y1=\"32\" x2=\"62\" y2=\"36\" stroke=\"#94a3b8\" stroke-width=\"0.8\"/>\n  <line x1=\"68\" y1=\"30\" x2=\"68\" y2=\"38\" stroke=\"#1e293b\" stroke-width=\"1.6\"/>\n  <line x1=\"74\" y1=\"32\" x2=\"74\" y2=\"36\" stroke=\"#94a3b8\" stroke-width=\"0.8\"/>\n  <line x1=\"80\" y1=\"31.5\" x2=\"80\" y2=\"36.5\" stroke=\"#15803d\" stroke-width=\"1.3\"/>\n  <line x1=\"86\" y1=\"32\" x2=\"86\" y2=\"36\" stroke=\"#94a3b8\" stroke-width=\"0.8\"/>\n  <line x1=\"92\" y1=\"31.5\" x2=\"92\" y2=\"36.5\" stroke=\"#475569\" stroke-width=\"1\"/>\n  \n  <line x1=\"50\" y1=\"18\" x2=\"50\" y2=\"31\" stroke=\"#15803d\" stroke-width=\"0.9\" stroke-dasharray=\"2 1.5\"/>\n  <line x1=\"80\" y1=\"18\" x2=\"80\" y2=\"31\" stroke=\"#15803d\" stroke-width=\"0.9\" stroke-dasharray=\"2 1.5\"/>\n  <line x1=\"50\" y1=\"18\" x2=\"77\" y2=\"18\" stroke=\"#15803d\" stroke-width=\"2\" stroke-linecap=\"round\"/>\n  <polygon points=\"80,18 75.5,15.5 75.5,20.5\" fill=\"#15803d\"/>\n  \n  <line x1=\"50\" y1=\"37\" x2=\"50\" y2=\"48\" stroke=\"#dc2626\" stroke-width=\"0.9\" stroke-dasharray=\"2 1.5\"/>\n  <line x1=\"20\" y1=\"37\" x2=\"20\" y2=\"48\" stroke=\"#dc2626\" stroke-width=\"0.9\" stroke-dasharray=\"2 1.5\"/>\n  <line x1=\"50\" y1=\"48\" x2=\"23\" y2=\"48\" stroke=\"#dc2626\" stroke-width=\"2\" stroke-linecap=\"round\"/>\n  <polygon points=\"20,48 24.5,45.5 24.5,50.5\" fill=\"#dc2626\"/>\n  \n  <circle cx=\"50\" cy=\"34\" r=\"2.4\" fill=\"#2563eb\"/>\n  <circle cx=\"80\" cy=\"34\" r=\"2.2\" fill=\"#15803d\"/>\n  <circle cx=\"20\" cy=\"34\" r=\"2.2\" fill=\"#dc2626\"/>\n  <circle cx=\"68\" cy=\"34\" r=\"1.8\" fill=\"#1e293b\"/>\n</svg>",
    "1-1": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 60\">\n  <rect x=\"0\" y=\"0\" width=\"100\" height=\"60\" rx=\"6\" fill=\"#f8fafc\"/>\n  \n  <rect x=\"54\" y=\"6\" width=\"40\" height=\"12\" rx=\"2\" fill=\"#ccfbf1\"/>\n  <rect x=\"54\" y=\"18\" width=\"40\" height=\"8\" rx=\"1\" fill=\"#e0f2fe\"/>\n  <rect x=\"54\" y=\"26\" width=\"40\" height=\"28\" rx=\"2\" fill=\"#dbeafe\"/>\n  \n  <line x1=\"26\" y1=\"18\" x2=\"94\" y2=\"18\" stroke=\"#0369a1\" stroke-width=\"1\" stroke-dasharray=\"2.5 2\"/>\n  \n  <rect x=\"17\" y=\"5\" width=\"8\" height=\"45\" rx=\"4\" fill=\"#ffffff\" stroke=\"#475569\" stroke-width=\"1.3\"/>\n  <rect x=\"19\" y=\"27\" width=\"4\" height=\"24\" fill=\"#dc2626\"/>\n  <circle cx=\"21\" cy=\"52\" r=\"5\" fill=\"#dc2626\" stroke=\"#475569\" stroke-width=\"1.3\"/>\n  \n  <line x1=\"25\" y1=\"6\" x2=\"29\" y2=\"6\" stroke=\"#475569\" stroke-width=\"0.9\"/>\n  <line x1=\"25\" y1=\"12\" x2=\"29\" y2=\"12\" stroke=\"#15803d\" stroke-width=\"1.1\"/>\n  <line x1=\"25\" y1=\"18\" x2=\"31\" y2=\"18\" stroke=\"#1e293b\" stroke-width=\"1.4\"/>\n  <line x1=\"25\" y1=\"24\" x2=\"29\" y2=\"24\" stroke=\"#475569\" stroke-width=\"0.9\"/>\n  <line x1=\"25\" y1=\"30\" x2=\"29\" y2=\"30\" stroke=\"#475569\" stroke-width=\"0.9\"/>\n  <line x1=\"25\" y1=\"36\" x2=\"29\" y2=\"36\" stroke=\"#475569\" stroke-width=\"0.9\"/>\n  <line x1=\"25\" y1=\"42\" x2=\"29\" y2=\"42\" stroke=\"#dc2626\" stroke-width=\"1.1\"/>\n  <line x1=\"25\" y1=\"48\" x2=\"29\" y2=\"48\" stroke=\"#475569\" stroke-width=\"0.9\"/>\n  \n  <line x1=\"25\" y1=\"27\" x2=\"46\" y2=\"27\" stroke=\"#2563eb\" stroke-width=\"1\" stroke-dasharray=\"2 1.5\"/>\n  \n  <line x1=\"36\" y1=\"27\" x2=\"36\" y2=\"14.5\" stroke=\"#15803d\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n  <polygon points=\"36,12 33.5,16 38.5,16\" fill=\"#15803d\"/>\n  <line x1=\"43\" y1=\"27\" x2=\"43\" y2=\"39.5\" stroke=\"#dc2626\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n  <polygon points=\"43,42 40.5,38 45.5,38\" fill=\"#dc2626\"/>\n  \n  <path d=\"M58,13 Q63,10 68,13 T78,13 T88,13\" fill=\"none\" stroke=\"#0d9488\" stroke-width=\"1.4\" stroke-linecap=\"round\"/>\n  <path d=\"M84,7.5 C86,10 86,11.5 84,11.5 C82,11.5 82,10 84,7.5 Z\" fill=\"#0d9488\"/>\n  \n  <rect x=\"60\" y=\"19.5\" width=\"5.5\" height=\"5.5\" rx=\"1\" fill=\"#ffffff\" stroke=\"#38bdf8\" stroke-width=\"1\"/>\n  <path d=\"M74,19.5 C76,22 76,24.5 74,24.5 C72,24.5 72,22 74,19.5 Z\" fill=\"#0284c7\"/>\n  <rect x=\"82\" y=\"19.5\" width=\"5.5\" height=\"5.5\" rx=\"1\" fill=\"#ffffff\" stroke=\"#38bdf8\" stroke-width=\"1\"/>\n  \n  <rect x=\"60\" y=\"31\" width=\"9\" height=\"9\" rx=\"1.5\" fill=\"#eff6ff\" stroke=\"#2563eb\" stroke-width=\"1.1\"/>\n  <rect x=\"75\" y=\"33\" width=\"9\" height=\"9\" rx=\"1.5\" fill=\"#eff6ff\" stroke=\"#2563eb\" stroke-width=\"1.1\"/>\n  <rect x=\"67\" y=\"42\" width=\"9\" height=\"9\" rx=\"1.5\" fill=\"#eff6ff\" stroke=\"#2563eb\" stroke-width=\"1.1\"/>\n</svg>"
  }
},
{
  "id": "s87",
  "grade": 8,
  "course": "cross",
  "title": {
    "vi": "Hai khối có cùng thể tích, vì sao cân lên lại khác?",
    "en": "Two blocks have the same volume, why do they weigh differently?"
  },
  "rows": [
    [
      {
        "lesson": "p8-density",
        "tone": "blue",
        "label": {
          "vi": "Hai khối đặc cùng thể tích, cân lên khối lượng khác hẳn",
          "en": "Two solid blocks of equal volume have very different masses"
        },
        "badge": {
          "vi": "Cùng 10 cm³, nhôm 27 g, sắt 78 g",
          "en": "Same 10 cm³, aluminium 27 g, iron 78 g"
        }
      }
    ],
    [
      {
        "lesson": "p8-density",
        "tone": "mint",
        "label": {
          "vi": "Khối lượng riêng đặc trưng từng chất đặc đồng chất",
          "en": "Density characterises each solid homogeneous material"
        },
        "badge": {
          "vi": "D = m : V (g/cm³)",
          "en": "D = m : V (g/cm³)"
        }
      },
      {
        "lesson": "m8-linear-function",
        "tone": "gold",
        "label": {
          "vi": "Đồ thị m = D · V đi qua gốc tọa độ",
          "en": "The graph of m = D · V passes through the origin"
        },
        "badge": {
          "vi": "m = D · V đi qua (0; 0)",
          "en": "m = D · V passes through (0, 0)"
        }
      }
    ],
    [
      {
        "lesson": "p8-density",
        "tone": "peach",
        "label": {
          "vi": "Cùng điều kiện, sắt 7,8 g/cm³ lớn hơn nhôm 2,7 g/cm³",
          "en": "Under equal conditions, iron at 7.8 exceeds aluminium at 2.7 g/cm³"
        },
        "badge": {
          "vi": "D sắt gần gấp 3 lần D nhôm",
          "en": "Iron density is nearly 3× aluminium"
        }
      },
      {
        "lesson": "m8-slope",
        "tone": "violet",
        "label": {
          "vi": "Đường biểu diễn của sắt dốc hơn vì D lớn hơn",
          "en": "The iron line is steeper because its density is higher"
        },
        "badge": {
          "vi": "a = 7,8 dốc hơn a = 2,7",
          "en": "Slope 7.8 is steeper than 2.7"
        }
      }
    ],
    [
      {
        "lesson": "m8-slope",
        "tone": "mint",
        "label": {
          "vi": "Cùng thể tích V, đường dốc hơn cho khối lượng lớn hơn",
          "en": "At equal volume V, the steeper line gives a larger mass"
        },
        "badge": {
          "vi": "Cùng V, m sắt > m nhôm",
          "en": "Same V gives iron mass > aluminium mass"
        }
      }
    ]
  ],
  "captions": [
    [
      {
        "vi": "Mỗi chất đặc đồng chất có một khối lượng riêng xác định",
        "en": "Each solid homogeneous substance has its own fixed density"
      },
      {
        "vi": "Với chất không đổi, m phụ thuộc bậc nhất vào thể tích V",
        "en": "For a fixed material, mass varies linearly with volume V"
      }
    ],
    [
      {
        "vi": "So sánh số liệu cùng đơn vị cho thấy sắt đặc hơn nhôm",
        "en": "Comparing data in the same units shows iron is denser"
      },
      {
        "vi": "Trên cùng hệ trục, D càng lớn thì đường càng dốc",
        "en": "On the same axes, greater density makes a steeper line"
      }
    ],
    [
      {
        "vi": "Cùng thể tích, điểm biểu diễn sắt nằm cao hơn",
        "en": "At equal volume, the iron point is higher"
      },
      {
        "vi": "Mỗi cm³ sắt có khối lượng lớn hơn mỗi cm³ nhôm",
        "en": "A cubic centimetre of iron has more mass than one of aluminium"
      }
    ]
  ],
  "note": {
    "vi": "Cách so sánh này đúng cho các khối đặc đồng chất đo ở cùng điều kiện và cùng hệ đơn vị (g và cm³, hoặc kg và m³). Nếu khối rỗng bên trong hoặc pha lẫn tạp chất thì tỉ số m : V đo được chỉ là khối lượng riêng trung bình chứ không còn là khối lượng riêng của chất nguyên chất.",
    "en": "This comparison holds for solid homogeneous blocks measured under the same conditions and in compatible units (g and cm³, or kg and m³). If a block is hollow or mixed with other materials, m : V gives only an average density rather than the pure material's density."
  },
  "check": {
    "question": {
      "vi": "Đảo ngược bài toán sang cùng khối lượng. Hai khối đặc đồng chất bằng nhôm (2,7 g/cm³) và sắt (7,8 g/cm³) đều cân nặng đúng 78 g. Khối nào có thể tích lớn hơn?",
      "en": "Now reverse the problem to equal mass. Two solid homogeneous blocks of aluminium (2.7 g/cm³) and iron (7.8 g/cm³) both have mass 78 g. Which block has the larger volume?"
    },
    "choices": [
      {
        "vi": "Khối sắt có thể tích lớn hơn vì đường biểu diễn sắt có hệ số góc 7,8 lớn hơn",
        "en": "The iron block has a larger volume because its graph line has the steeper slope 7.8"
      },
      {
        "vi": "Khối nhôm có thể tích lớn hơn vì V = m : D, lấy 78 : 2,7 ra gần 28,9 cm³, lớn hơn 78 : 7,8 = 10 cm³",
        "en": "The aluminium block has a larger volume because V = m : D gives 78 : 2.7 ≈ 28.9 cm³, larger than 78 : 7.8 = 10 cm³"
      }
    ],
    "correct": 1,
    "why": {
      "vi": "Từ m = D · V suy ra V = m : D. Khi cùng khối lượng m = 78 g (kẻ đường nằm ngang trên đồ thị), đường ít dốc hơn của nhôm cắt tại hoành độ V lớn hơn nhiều (khoảng 28,9 cm³ so với 10 cm³ của sắt).",
      "en": "From m = D · V we get V = m : D. At equal mass m = 78 g (a horizontal line on the graph), the less steep aluminium line crosses at a much larger volume V (about 28.9 cm³ versus 10 cm³ for iron)."
    }
  },
  "art": {
    "1-0": "<svg viewBox=\"0 0 100 60\" xmlns=\"http://www.w3.org/2000/svg\">\n  <rect x=\"2\" y=\"2\" width=\"96\" height=\"56\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1\"/>\n  \n  <rect x=\"36\" y=\"51\" width=\"28\" height=\"4\" rx=\"2\" fill=\"#475569\"/>\n  <polygon points=\"50,30 43,51 57,51\" fill=\"#64748b\"/>\n  \n  <line x1=\"22\" y1=\"24\" x2=\"78\" y2=\"36\" stroke=\"#1e293b\" stroke-width=\"2.4\" stroke-linecap=\"round\"/>\n  <circle cx=\"50\" cy=\"30\" r=\"2.2\" fill=\"#0f172a\"/>\n  \n  <line x1=\"22\" y1=\"24\" x2=\"15\" y2=\"33\" stroke=\"#64748b\" stroke-width=\"1\"/>\n  <line x1=\"22\" y1=\"24\" x2=\"29\" y2=\"33\" stroke=\"#64748b\" stroke-width=\"1\"/>\n  <rect x=\"12\" y=\"33\" width=\"20\" height=\"2.6\" rx=\"1.2\" fill=\"#334155\"/>\n  \n  <rect x=\"15\" y=\"19\" width=\"14\" height=\"14\" rx=\"1.5\" fill=\"#bfdbfe\" stroke=\"#2563eb\" stroke-width=\"1.3\"/>\n  <circle cx=\"19\" cy=\"23\" r=\"1.1\" fill=\"#1d4ed8\"/>\n  <circle cx=\"25\" cy=\"23\" r=\"1.1\" fill=\"#1d4ed8\"/>\n  <circle cx=\"19\" cy=\"29\" r=\"1.1\" fill=\"#1d4ed8\"/>\n  <circle cx=\"25\" cy=\"29\" r=\"1.1\" fill=\"#1d4ed8\"/>\n  \n  <line x1=\"78\" y1=\"36\" x2=\"71\" y2=\"45\" stroke=\"#64748b\" stroke-width=\"1\"/>\n  <line x1=\"78\" y1=\"36\" x2=\"85\" y2=\"45\" stroke=\"#64748b\" stroke-width=\"1\"/>\n  <rect x=\"68\" y=\"45\" width=\"20\" height=\"2.6\" rx=\"1.2\" fill=\"#334155\"/>\n  \n  <rect x=\"71\" y=\"31\" width=\"14\" height=\"14\" rx=\"1.5\" fill=\"#fed7aa\" stroke=\"#ea580c\" stroke-width=\"1.3\"/>\n  <circle cx=\"74\" cy=\"34\" r=\"1\" fill=\"#9a3412\"/>\n  <circle cx=\"78\" cy=\"34\" r=\"1\" fill=\"#9a3412\"/>\n  <circle cx=\"82\" cy=\"34\" r=\"1\" fill=\"#9a3412\"/>\n  <circle cx=\"74\" cy=\"38\" r=\"1\" fill=\"#9a3412\"/>\n  <circle cx=\"78\" cy=\"38\" r=\"1\" fill=\"#9a3412\"/>\n  <circle cx=\"82\" cy=\"38\" r=\"1\" fill=\"#9a3412\"/>\n  <circle cx=\"74\" cy=\"42\" r=\"1\" fill=\"#9a3412\"/>\n  <circle cx=\"78\" cy=\"42\" r=\"1\" fill=\"#9a3412\"/>\n  <circle cx=\"82\" cy=\"42\" r=\"1\" fill=\"#9a3412\"/>\n  \n  <line x1=\"15\" y1=\"14\" x2=\"29\" y2=\"14\" stroke=\"#0f766e\" stroke-width=\"1.2\"/>\n  <line x1=\"15\" y1=\"12\" x2=\"15\" y2=\"16\" stroke=\"#0f766e\" stroke-width=\"1.2\"/>\n  <line x1=\"29\" y1=\"12\" x2=\"29\" y2=\"16\" stroke=\"#0f766e\" stroke-width=\"1.2\"/>\n  <line x1=\"71\" y1=\"26\" x2=\"85\" y2=\"26\" stroke=\"#0f766e\" stroke-width=\"1.2\"/>\n  <line x1=\"71\" y1=\"24\" x2=\"71\" y2=\"28\" stroke=\"#0f766e\" stroke-width=\"1.2\"/>\n  <line x1=\"85\" y1=\"24\" x2=\"85\" y2=\"28\" stroke=\"#0f766e\" stroke-width=\"1.2\"/>\n</svg>",
    "1-1": "<svg viewBox=\"0 0 100 60\" xmlns=\"http://www.w3.org/2000/svg\">\n  <rect x=\"2\" y=\"2\" width=\"96\" height=\"56\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1\"/>\n  \n  <line x1=\"16\" y1=\"42\" x2=\"90\" y2=\"42\" stroke=\"#e2e8f0\" stroke-width=\"0.7\"/>\n  <line x1=\"16\" y1=\"32\" x2=\"90\" y2=\"32\" stroke=\"#e2e8f0\" stroke-width=\"0.7\"/>\n  <line x1=\"16\" y1=\"22\" x2=\"90\" y2=\"22\" stroke=\"#e2e8f0\" stroke-width=\"0.7\"/>\n  <line x1=\"16\" y1=\"12\" x2=\"90\" y2=\"12\" stroke=\"#e2e8f0\" stroke-width=\"0.7\"/>\n  <line x1=\"46\" y1=\"8\" x2=\"46\" y2=\"52\" stroke=\"#e2e8f0\" stroke-width=\"0.7\"/>\n  <line x1=\"76\" y1=\"8\" x2=\"76\" y2=\"52\" stroke=\"#e2e8f0\" stroke-width=\"0.7\"/>\n  \n  <line x1=\"16\" y1=\"52\" x2=\"92\" y2=\"52\" stroke=\"#1e293b\" stroke-width=\"1.5\"/>\n  <polygon points=\"94,52 90,50 90,54\" fill=\"#1e293b\"/>\n  <line x1=\"16\" y1=\"52\" x2=\"16\" y2=\"8\" stroke=\"#1e293b\" stroke-width=\"1.5\"/>\n  <polygon points=\"16,6 14,10 18,10\" fill=\"#1e293b\"/>\n  \n  <line x1=\"46\" y1=\"50.5\" x2=\"46\" y2=\"53.5\" stroke=\"#1e293b\" stroke-width=\"1.2\"/>\n  <line x1=\"76\" y1=\"50.5\" x2=\"76\" y2=\"53.5\" stroke=\"#1e293b\" stroke-width=\"1.2\"/>\n  <line x1=\"14.5\" y1=\"42\" x2=\"17.5\" y2=\"42\" stroke=\"#1e293b\" stroke-width=\"1.2\"/>\n  <line x1=\"14.5\" y1=\"32\" x2=\"17.5\" y2=\"32\" stroke=\"#1e293b\" stroke-width=\"1.2\"/>\n  <line x1=\"14.5\" y1=\"22\" x2=\"17.5\" y2=\"22\" stroke=\"#1e293b\" stroke-width=\"1.2\"/>\n  <line x1=\"14.5\" y1=\"12\" x2=\"17.5\" y2=\"12\" stroke=\"#1e293b\" stroke-width=\"1.2\"/>\n  \n  <line x1=\"76\" y1=\"52\" x2=\"76\" y2=\"13\" stroke=\"#0f766e\" stroke-width=\"1.1\" stroke-dasharray=\"2.5 2\"/>\n  \n  <line x1=\"16\" y1=\"38.5\" x2=\"76\" y2=\"38.5\" stroke=\"#2563eb\" stroke-width=\"0.9\" stroke-dasharray=\"2.5 2\"/>\n  <line x1=\"16\" y1=\"13\" x2=\"76\" y2=\"13\" stroke=\"#ea580c\" stroke-width=\"0.9\" stroke-dasharray=\"2.5 2\"/>\n  \n  <line x1=\"16\" y1=\"52\" x2=\"88\" y2=\"35.8\" stroke=\"#2563eb\" stroke-width=\"2.2\" stroke-linecap=\"round\"/>\n  \n  <line x1=\"16\" y1=\"52\" x2=\"82\" y2=\"9.1\" stroke=\"#ea580c\" stroke-width=\"2.2\" stroke-linecap=\"round\"/>\n  \n  <circle cx=\"16\" cy=\"52\" r=\"2\" fill=\"#1e293b\"/>\n  <circle cx=\"76\" cy=\"38.5\" r=\"2.6\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"0.8\"/>\n  <circle cx=\"76\" cy=\"13\" r=\"2.6\" fill=\"#ea580c\" stroke=\"#ffffff\" stroke-width=\"0.8\"/>\n  \n  <path d=\"M 32,52 A 16,16 0 0 0 31.6,48.5\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.2\"/>\n  <path d=\"M 27,52 A 11,11 0 0 0 25.2,46\" fill=\"none\" stroke=\"#ea580c\" stroke-width=\"1.2\"/>\n</svg>"
  }
},
{
  "id": "s88",
  "grade": 8,
  "course": "cross",
  "title": {
    "vi": "Mồ hôi làm mát lúc tiết ra hay lúc bay hơi?",
    "en": "Does sweat cool the skin when secreted or when it evaporates?"
  },
  "rows": [
    [
      {
        "lesson": "b8-skin-temperature",
        "tone": "peach",
        "label": {
          "vi": "Trời nóng đổ mồ hôi nhưng nồm ẩm vẫn thấy oi bức",
          "en": "Sweating on a humid still day still feels hot and stuffy"
        },
        "badge": {
          "vi": "Tiết ra hay bay hơi?",
          "en": "Secreted or evaporated?"
        }
      }
    ],
    [
      {
        "lesson": "b8-nerves-senses",
        "tone": "blue",
        "label": {
          "vi": "Não nhận tín hiệu nhiệt và điều khiển tuyến mồ hôi",
          "en": "The brain receives temperature signals and regulates sweat glands"
        },
        "badge": {
          "vi": "Da → Não → Tuyến mồ hôi",
          "en": "Skin → Brain → Sweat glands"
        }
      },
      {
        "lesson": "m8-functions-graphs",
        "tone": "gold",
        "label": {
          "vi": "Trục ngang là thời gian, trục dọc là lượng đã bay hơi",
          "en": "Time runs horizontally and the amount evaporated runs vertically"
        },
        "badge": {
          "vi": "Cùng lượng nước mẫu ban đầu",
          "en": "Same starting water amount"
        }
      }
    ],
    [
      {
        "lesson": "b8-skin-temperature",
        "tone": "mint",
        "label": {
          "vi": "Mồ hôi bay hơi lấy nhiệt từ da và môi trường",
          "en": "Evaporating sweat draws heat from skin and surroundings"
        },
        "badge": {
          "vi": "Bay hơi cần nhiệt",
          "en": "Evaporation needs heat"
        }
      },
      {
        "lesson": "m8-functions-graphs",
        "tone": "violet",
        "label": {
          "vi": "Đường gió khô dốc và cao hơn đường trời ẩm lặng gió",
          "en": "The breezy dry line rises steeper and higher than humid still"
        },
        "badge": {
          "vi": "So tại cùng thời điểm",
          "en": "Compare at the same time"
        }
      }
    ],
    [
      {
        "lesson": "b8-skin-temperature",
        "tone": "mint",
        "label": {
          "vi": "Mồ hôi giúp làm mát da khi bay hơi",
          "en": "Sweat helps cool the skin as it evaporates"
        },
        "badge": {
          "vi": "Không khí ẩm cản bay hơi",
          "en": "Humidity slows evaporation"
        }
      }
    ]
  ],
  "captions": [
    [
      {
        "vi": "Cơ thể phản ứng khi nóng",
        "en": "The body responds to heat"
      },
      {
        "vi": "So hai môi trường với cùng lượng nước ban đầu",
        "en": "Compare two settings with equal starting amounts"
      }
    ],
    [
      {
        "vi": "Giọt nước trên da có thể chuyển thành hơi",
        "en": "Liquid on skin can turn to vapour"
      },
      {
        "vi": "Đường dốc hơn cho thấy nước bay hơi nhanh hơn",
        "en": "The steeper line indicates faster evaporation"
      }
    ],
    [
      {
        "vi": "Trời ẩm, mồ hôi khó bay hơi",
        "en": "Sweat evaporates less readily in humid air"
      },
      {
        "vi": "Đồ thị không cho biết thân nhiệt",
        "en": "The graph does not measure body temperature"
      }
    ]
  ],
  "note": {
    "vi": "Ví dụ giả định. Đường xanh là nơi có gió khô, đường xám là nơi ẩm và lặng gió. Vì cả gió và độ ẩm đều khác, ta không thể tách riêng tác động của gió từ hai đường này.",
    "en": "Illustrative example. Blue represents dry moving air, grey represents humid still air. Since both humidity and airflow change, the graph cannot isolate airflow alone."
  },
  "check": {
    "question": {
      "vi": "Muốn biết riêng ảnh hưởng của gió tới tốc độ bay hơi, nên so sánh hai mẫu nước giống nhau thế nào?",
      "en": "How should we compare two identical water samples to isolate the effect of airflow on evaporation?"
    },
    "choices": [
      {
        "vi": "Giữ cùng nhiệt độ và độ ẩm, chỉ thay đổi tốc độ gió",
        "en": "Keep temperature and humidity equal and vary only airflow"
      },
      {
        "vi": "Cho một mẫu ở nơi khô có gió, mẫu kia ở nơi ẩm lặng gió",
        "en": "Compare dry moving air with humid still air"
      }
    ],
    "correct": 0,
    "why": {
      "vi": "Nếu cả độ ẩm và gió đều thay đổi, ta chưa biết phần chênh lệch nào do riêng gió gây ra.",
      "en": "When both humidity and airflow change, the difference cannot be attributed to airflow alone."
    }
  },
  "art": {
    "1-0": "<svg viewBox=\"0 0 100 60\" xmlns=\"http://www.w3.org/2000/svg\">\n  <rect x=\"2\" y=\"2\" width=\"96\" height=\"56\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1\"/>\n  \n  <line x1=\"50\" y1=\"6\" x2=\"50\" y2=\"54\" stroke=\"#cbd5e1\" stroke-width=\"1.2\" stroke-dasharray=\"3 2\"/>\n  \n  \n  <rect x=\"6\" y=\"42\" width=\"40\" height=\"6\" rx=\"1\" fill=\"#fed7aa\" stroke=\"#ea580c\" stroke-width=\"0.9\"/>\n  <rect x=\"6\" y=\"48\" width=\"40\" height=\"6\" rx=\"1\" fill=\"#fdba74\"/>\n  \n  <ellipse cx=\"14\" cy=\"40.5\" rx=\"3.4\" ry=\"2.2\" fill=\"#38bdf8\" stroke=\"#0284c7\" stroke-width=\"0.9\"/>\n  <ellipse cx=\"26\" cy=\"40.5\" rx=\"3.8\" ry=\"2.4\" fill=\"#38bdf8\" stroke=\"#0284c7\" stroke-width=\"0.9\"/>\n  <ellipse cx=\"38\" cy=\"40.5\" rx=\"3.4\" ry=\"2.2\" fill=\"#38bdf8\" stroke=\"#0284c7\" stroke-width=\"0.9\"/>\n  \n  <ellipse cx=\"18\" cy=\"22\" rx=\"9\" ry=\"5\" fill=\"#cbd5e1\" stroke=\"#94a3b8\" stroke-width=\"0.9\"/>\n  <ellipse cx=\"29\" cy=\"20\" rx=\"10\" ry=\"5.5\" fill=\"#cbd5e1\" stroke=\"#94a3b8\" stroke-width=\"0.9\"/>\n  <ellipse cx=\"36\" cy=\"24\" rx=\"7\" ry=\"4\" fill=\"#cbd5e1\" stroke=\"#94a3b8\" stroke-width=\"0.9\"/>\n  \n  <line x1=\"26\" y1=\"36\" x2=\"26\" y2=\"30\" stroke=\"#64748b\" stroke-width=\"1.3\" stroke-linecap=\"round\"/>\n  <polygon points=\"26,28 24,31 28,31\" fill=\"#64748b\"/>\n  \n  \n  <rect x=\"54\" y=\"42\" width=\"40\" height=\"6\" rx=\"1\" fill=\"#fed7aa\" stroke=\"#ea580c\" stroke-width=\"0.9\"/>\n  <rect x=\"54\" y=\"48\" width=\"40\" height=\"6\" rx=\"1\" fill=\"#fdba74\"/>\n  \n  <ellipse cx=\"62\" cy=\"41.2\" rx=\"2.1\" ry=\"1.1\" fill=\"#7dd3fc\" stroke=\"#0284c7\" stroke-width=\"0.8\"/>\n  <ellipse cx=\"74\" cy=\"41.2\" rx=\"2.1\" ry=\"1.1\" fill=\"#7dd3fc\" stroke=\"#0284c7\" stroke-width=\"0.8\"/>\n  <ellipse cx=\"86\" cy=\"41.2\" rx=\"2.1\" ry=\"1.1\" fill=\"#7dd3fc\" stroke=\"#0284c7\" stroke-width=\"0.8\"/>\n  \n  <path d=\"M 55,14 Q 68,11 82,14 L 91,14\" fill=\"none\" stroke=\"#0ea5e9\" stroke-width=\"1.3\" stroke-linecap=\"round\"/>\n  <polygon points=\"94,14 90,12 90,16\" fill=\"#0ea5e9\"/>\n  <path d=\"M 55,22 Q 68,19 82,22 L 91,22\" fill=\"none\" stroke=\"#0ea5e9\" stroke-width=\"1.3\" stroke-linecap=\"round\"/>\n  <polygon points=\"94,22 90,20 90,24\" fill=\"#0ea5e9\"/>\n  \n  <line x1=\"62\" y1=\"38\" x2=\"62\" y2=\"26\" stroke=\"#f97316\" stroke-width=\"1.5\" stroke-linecap=\"round\"/>\n  <polygon points=\"62,24 60,27.5 64,27.5\" fill=\"#f97316\"/>\n  <line x1=\"74\" y1=\"38\" x2=\"74\" y2=\"18\" stroke=\"#f97316\" stroke-width=\"1.5\" stroke-linecap=\"round\"/>\n  <polygon points=\"74,16 72,19.5 76,19.5\" fill=\"#f97316\"/>\n  <line x1=\"86\" y1=\"38\" x2=\"86\" y2=\"26\" stroke=\"#f97316\" stroke-width=\"1.5\" stroke-linecap=\"round\"/>\n  <polygon points=\"86,24 84,27.5 88,27.5\" fill=\"#f97316\"/>\n</svg>",
    "1-1": "<svg viewBox=\"0 0 100 60\" xmlns=\"http://www.w3.org/2000/svg\">\n  <rect x=\"2\" y=\"2\" width=\"96\" height=\"56\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1\"/>\n  \n  <line x1=\"16\" y1=\"43\" x2=\"90\" y2=\"43\" stroke=\"#e2e8f0\" stroke-width=\"0.7\"/>\n  <line x1=\"16\" y1=\"34\" x2=\"90\" y2=\"34\" stroke=\"#e2e8f0\" stroke-width=\"0.7\"/>\n  <line x1=\"16\" y1=\"25\" x2=\"90\" y2=\"25\" stroke=\"#e2e8f0\" stroke-width=\"0.7\"/>\n  <line x1=\"16\" y1=\"16\" x2=\"90\" y2=\"16\" stroke=\"#e2e8f0\" stroke-width=\"0.7\"/>\n  <line x1=\"44\" y1=\"8\" x2=\"44\" y2=\"52\" stroke=\"#e2e8f0\" stroke-width=\"0.7\"/>\n  <line x1=\"72\" y1=\"8\" x2=\"72\" y2=\"52\" stroke=\"#e2e8f0\" stroke-width=\"0.7\"/>\n  <line x1=\"86\" y1=\"8\" x2=\"86\" y2=\"52\" stroke=\"#e2e8f0\" stroke-width=\"0.7\"/>\n  \n  <line x1=\"16\" y1=\"52\" x2=\"92\" y2=\"52\" stroke=\"#1e293b\" stroke-width=\"1.5\"/>\n  <polygon points=\"94,52 90,50 90,54\" fill=\"#1e293b\"/>\n  <line x1=\"16\" y1=\"52\" x2=\"16\" y2=\"8\" stroke=\"#1e293b\" stroke-width=\"1.5\"/>\n  <polygon points=\"16,6 14,10 18,10\" fill=\"#1e293b\"/>\n  \n  <line x1=\"44\" y1=\"50.5\" x2=\"44\" y2=\"53.5\" stroke=\"#1e293b\" stroke-width=\"1.1\"/>\n  <line x1=\"72\" y1=\"50.5\" x2=\"72\" y2=\"53.5\" stroke=\"#1e293b\" stroke-width=\"1.1\"/>\n  <line x1=\"86\" y1=\"50.5\" x2=\"86\" y2=\"53.5\" stroke=\"#1e293b\" stroke-width=\"1.1\"/>\n  <line x1=\"14.5\" y1=\"43\" x2=\"17.5\" y2=\"43\" stroke=\"#1e293b\" stroke-width=\"1.1\"/>\n  <line x1=\"14.5\" y1=\"34\" x2=\"17.5\" y2=\"34\" stroke=\"#1e293b\" stroke-width=\"1.1\"/>\n  <line x1=\"14.5\" y1=\"25\" x2=\"17.5\" y2=\"25\" stroke=\"#1e293b\" stroke-width=\"1.1\"/>\n  <line x1=\"14.5\" y1=\"16\" x2=\"17.5\" y2=\"16\" stroke=\"#1e293b\" stroke-width=\"1.1\"/>\n  \n  <line x1=\"86\" y1=\"52\" x2=\"86\" y2=\"18.25\" stroke=\"#0f766e\" stroke-width=\"1.1\" stroke-dasharray=\"2.5 2\"/>\n  <line x1=\"16\" y1=\"18.25\" x2=\"86\" y2=\"18.25\" stroke=\"#0284c7\" stroke-width=\"0.8\" stroke-dasharray=\"2.5 2\"/>\n  <line x1=\"16\" y1=\"43\" x2=\"86\" y2=\"43\" stroke=\"#64748b\" stroke-width=\"0.8\" stroke-dasharray=\"2.5 2\"/>\n  \n  <polyline points=\"16,52 44,38.5 72,25 86,18.25\" fill=\"none\" stroke=\"#0284c7\" stroke-width=\"2.3\" stroke-linecap=\"round\"/>\n  \n  <polyline points=\"16,52 44,48.4 72,44.8 86,43\" fill=\"none\" stroke=\"#64748b\" stroke-width=\"2.1\" stroke-linecap=\"round\"/>\n  \n  <circle cx=\"16\" cy=\"52\" r=\"2\" fill=\"#1e293b\"/>\n  <circle cx=\"44\" cy=\"38.5\" r=\"2\" fill=\"#0284c7\"/>\n  <circle cx=\"72\" cy=\"25\" r=\"2\" fill=\"#0284c7\"/>\n  <circle cx=\"86\" cy=\"18.25\" r=\"2.6\" fill=\"#0284c7\" stroke=\"#ffffff\" stroke-width=\"0.8\"/>\n  <circle cx=\"44\" cy=\"48.4\" r=\"1.9\" fill=\"#64748b\"/>\n  <circle cx=\"72\" cy=\"44.8\" r=\"1.9\" fill=\"#64748b\"/>\n  <circle cx=\"86\" cy=\"43\" r=\"2.6\" fill=\"#64748b\" stroke=\"#ffffff\" stroke-width=\"0.8\"/>\n</svg>"
  }
},
{
  "id": "s89",
  "grade": 8,
  "course": "cross",
  "title": {
    "vi": "Khi nào đèn sáng và 100 nghìn mua được mấy bóng?",
    "en": "When will the lamp light, and how many lamps can the budget buy?"
  },
  "rows": [
    [
      {
        "lesson": "p8-circuits",
        "tone": "blue",
        "label": {
          "vi": "Trên giấy, xét riêng điều kiện đèn sáng và chi phí",
          "en": "On paper, check the lamp circuit and the budget separately"
        },
        "badge": {
          "vi": "Đọc mạch giấy và lập phương trình",
          "en": "Read diagram and solve equation"
        }
      }
    ],
    [
      {
        "lesson": "p8-circuits",
        "tone": "mint",
        "label": {
          "vi": "Bên phải, công tắc đóng nên đèn sáng",
          "en": "On the right, the closed switch lets the lamp light"
        },
        "badge": {
          "vi": "Công tắc đóng → mạch kín",
          "en": "Closed switch → closed loop"
        }
      },
      {
        "lesson": "m8-word-problems",
        "tone": "gold",
        "label": {
          "vi": "Bộ đế và công tắc giá 40 nghìn, mỗi bóng 15 nghìn",
          "en": "The holder and switch cost 40 thousand, each lamp 15 thousand"
        },
        "badge": {
          "vi": "40 + 15x = 100 (nghìn đồng)",
          "en": "40 + 15x = 100 (thousand VND)"
        }
      }
    ],
    [
      {
        "lesson": "p8-circuits",
        "tone": "peach",
        "label": {
          "vi": "Bên trái, công tắc mở nên đèn tắt",
          "en": "On the left, the switch is open and the lamp is off"
        },
        "badge": {
          "vi": "Mạch hở → không có dòng",
          "en": "Open loop → no current"
        }
      },
      {
        "lesson": "m8-linear-eq",
        "tone": "violet",
        "label": {
          "vi": "Giải phương trình bậc nhất tìm đúng số bóng đèn mua được",
          "en": "Solve the linear equation to find the exact bulb count"
        },
        "badge": {
          "vi": "15x = 60 → x = 4 bóng",
          "en": "15x = 60 → x = 4 bulbs"
        }
      }
    ],
    [
      {
        "lesson": "m8-linear-eq",
        "tone": "mint",
        "label": {
          "vi": "Mua được bốn bóng, cần mạch kín để đèn sáng",
          "en": "The budget buys four lamps. A closed loop lets a lamp light."
        },
        "badge": {
          "vi": "Ví dụ trên giấy",
          "en": "Paper example"
        }
      }
    ]
  ],
  "captions": [
    [
      {
        "vi": "Kiểm tra kí hiệu nguồn pin, công tắc và đường nối trên giấy",
        "en": "Check battery, switch, and wire symbols on the paper diagram"
      },
      {
        "vi": "Gọi x là số bóng đèn cần mua",
        "en": "Let x be the number of lamps"
      }
    ],
    [
      {
        "vi": "So sánh hai hình, tìm chỗ hở",
        "en": "Compare the drawings to find the gap"
      },
      {
        "vi": "Trừ phần cố định trước rồi mới chia cho đơn giá từng bóng",
        "en": "Subtract the fixed cost first before dividing by unit bulb price"
      }
    ],
    [
      {
        "vi": "Đủ vật liệu vẫn cần mạch kín",
        "en": "Having all the parts still requires a closed loop"
      },
      {
        "vi": "Thử lại bằng 40 + 15 × 4 = 100",
        "en": "Check with 40 + 15 × 4 = 100"
      }
    ]
  ],
  "note": {
    "vi": "Sơ đồ giả định pin còn điện, đèn và dây đều tốt. Hình mạch chỉ minh hoạ một bóng. Bài toán tính số bóng có thể mua cho cả bộ học cụ.",
    "en": "Assume a working battery, lamp and wires. Each circuit shows one lamp. The budget covers the lamps for the entire kit."
  },
  "check": {
    "question": {
      "vi": "Trên sơ đồ giấy, công tắc đang đóng tạo mạch kín. Bộ đế pin và công tắc mô hình giá 40 nghìn đồng, mỗi bóng đèn mô hình giá 15 nghìn đồng. Với đúng 115 nghìn đồng (không mua thêm dây), mua được tối đa mấy bóng đèn?",
      "en": "On a paper diagram, the switch is closed forming a complete loop. A battery holder and switch set costs 40 thousand VND, and each model bulb costs 15 thousand VND. With 115 thousand VND, how many bulbs can be bought?"
    },
    "choices": [
      {
        "vi": "7 bóng đèn, vì lấy 115 : 15 được thương là 7 mà chưa trừ 40 nghìn phần cố định",
        "en": "7 bulbs, by dividing 115 : 15 to get 7 without subtracting the 40 thousand fixed cost"
      },
      {
        "vi": "5 bóng đèn, vì giải 40 + 15x = 115 được 15x = 75, suy ra x = 5",
        "en": "5 bulbs, because solving 40 + 15x = 115 gives 15x = 75, so x = 5"
      }
    ],
    "correct": 1,
    "why": {
      "vi": "Tổng chi phí gồm phần cố định 40 nghìn (đế pin và công tắc) cộng 15x nghìn cho x bóng đèn. Từ 40 + 15x = 115, trừ hai vế cho 40 được 15x = 75, chia cho 15 được x = 5 bóng đèn (thử lại 40 + 15 · 5 = 115).",
      "en": "Total cost equals the fixed 40 thousand (holder and switch) plus 15x thousand for x bulbs. From 40 + 15x = 115, subtracting 40 gives 15x = 75, and dividing by 15 gives x = 5 bulbs (check 40 + 15 · 5 = 115)."
    }
  },
  "art": {
    "1-0": "<svg viewBox=\"0 0 100 60\" xmlns=\"http://www.w3.org/2000/svg\">\n  <rect x=\"2\" y=\"2\" width=\"96\" height=\"56\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1\"/>\n  \n  <line x1=\"50\" y1=\"6\" x2=\"50\" y2=\"54\" stroke=\"#cbd5e1\" stroke-width=\"1.1\" stroke-dasharray=\"3 2\"/>\n  \n  \n  <polyline points=\"12,26 12,14 21,14\" fill=\"none\" stroke=\"#475569\" stroke-width=\"1.6\" stroke-linecap=\"round\"/>\n  <polyline points=\"31,14 40,14 40,46 31,46\" fill=\"none\" stroke=\"#475569\" stroke-width=\"1.6\" stroke-linecap=\"round\"/>\n  <polyline points=\"21,46 12,46 12,34\" fill=\"none\" stroke=\"#475569\" stroke-width=\"1.6\" stroke-linecap=\"round\"/>\n  \n  <line x1=\"7\" y1=\"26\" x2=\"17\" y2=\"26\" stroke=\"#dc2626\" stroke-width=\"1.4\"/>\n  <line x1=\"9.5\" y1=\"31\" x2=\"14.5\" y2=\"31\" stroke=\"#1e293b\" stroke-width=\"2.6\"/>\n  <line x1=\"12\" y1=\"31\" x2=\"12\" y2=\"34\" stroke=\"#475569\" stroke-width=\"1.6\"/>\n  \n  <circle cx=\"21\" cy=\"14\" r=\"1.6\" fill=\"#1e293b\"/>\n  <circle cx=\"31\" cy=\"14\" r=\"1.6\" fill=\"#1e293b\"/>\n  <line x1=\"21\" y1=\"14\" x2=\"29.5\" y2=\"8.5\" stroke=\"#dc2626\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n  \n  <circle cx=\"26\" cy=\"46\" r=\"5\" fill=\"#e2e8f0\" stroke=\"#64748b\" stroke-width=\"1.4\"/>\n  <line x1=\"23\" y1=\"43\" x2=\"29\" y2=\"49\" stroke=\"#64748b\" stroke-width=\"1.2\"/>\n  <line x1=\"29\" y1=\"43\" x2=\"23\" y2=\"49\" stroke=\"#64748b\" stroke-width=\"1.2\"/>\n  \n  \n  <polyline points=\"60,26 60,14 69,14\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"1.6\" stroke-linecap=\"round\"/>\n  <polyline points=\"79,14 88,14 88,46 79,46\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"1.6\" stroke-linecap=\"round\"/>\n  <polyline points=\"69,46 60,46 60,34\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"1.6\" stroke-linecap=\"round\"/>\n  \n  <line x1=\"55\" y1=\"26\" x2=\"65\" y2=\"26\" stroke=\"#dc2626\" stroke-width=\"1.4\"/>\n  <line x1=\"57.5\" y1=\"31\" x2=\"62.5\" y2=\"31\" stroke=\"#1e293b\" stroke-width=\"2.6\"/>\n  <line x1=\"60\" y1=\"31\" x2=\"60\" y2=\"34\" stroke=\"#1e293b\" stroke-width=\"1.6\"/>\n  \n  <circle cx=\"69\" cy=\"14\" r=\"1.6\" fill=\"#1e293b\"/>\n  <circle cx=\"79\" cy=\"14\" r=\"1.6\" fill=\"#1e293b\"/>\n  <line x1=\"69\" y1=\"14\" x2=\"79\" y2=\"14\" stroke=\"#16a34a\" stroke-width=\"2\" stroke-linecap=\"round\"/>\n  \n  <polygon points=\"88,31 86,27 90,27\" fill=\"#ea580c\"/>\n  <polygon points=\"64,14 67,12 67,16\" fill=\"#ea580c\" transform=\"rotate(180 65.5 14)\"/>\n  \n  <circle cx=\"74\" cy=\"46\" r=\"5\" fill=\"#fef08a\" stroke=\"#d97706\" stroke-width=\"1.5\"/>\n  <line x1=\"71\" y1=\"43\" x2=\"77\" y2=\"49\" stroke=\"#b45309\" stroke-width=\"1.2\"/>\n  <line x1=\"77\" y1=\"43\" x2=\"71\" y2=\"49\" stroke=\"#b45309\" stroke-width=\"1.2\"/>\n  <line x1=\"74\" y1=\"37\" x2=\"74\" y2=\"39.2\" stroke=\"#eab308\" stroke-width=\"1.3\" stroke-linecap=\"round\"/>\n  <line x1=\"74\" y1=\"52.8\" x2=\"74\" y2=\"55\" stroke=\"#eab308\" stroke-width=\"1.3\" stroke-linecap=\"round\"/>\n  <line x1=\"67\" y1=\"39.5\" x2=\"68.8\" y2=\"41.2\" stroke=\"#eab308\" stroke-width=\"1.3\" stroke-linecap=\"round\"/>\n  <line x1=\"81\" y1=\"39.5\" x2=\"79.2\" y2=\"41.2\" stroke=\"#eab308\" stroke-width=\"1.3\" stroke-linecap=\"round\"/>\n</svg>",
    "1-1": "<svg viewBox=\"0 0 100 60\" xmlns=\"http://www.w3.org/2000/svg\">\n  <rect x=\"2\" y=\"2\" width=\"96\" height=\"56\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1\"/>\n  \n  \n  <rect x=\"10\" y=\"12\" width=\"80\" height=\"12\" rx=\"2\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"1.4\"/>\n  \n  <line x1=\"10\" y1=\"24\" x2=\"10\" y2=\"34\" stroke=\"#94a3b8\" stroke-width=\"1\" stroke-dasharray=\"2 2\"/>\n  <line x1=\"42\" y1=\"24\" x2=\"42\" y2=\"34\" stroke=\"#d97706\" stroke-width=\"1\" stroke-dasharray=\"2 2\"/>\n  <line x1=\"90\" y1=\"24\" x2=\"90\" y2=\"34\" stroke=\"#94a3b8\" stroke-width=\"1\" stroke-dasharray=\"2 2\"/>\n  \n  <rect x=\"10\" y=\"34\" width=\"32\" height=\"12\" rx=\"2\" fill=\"#fde68a\" stroke=\"#d97706\" stroke-width=\"1.4\"/>\n  \n  <line x1=\"20\" y1=\"37\" x2=\"20\" y2=\"43\" stroke=\"#b45309\" stroke-width=\"1.4\"/>\n  <line x1=\"23\" y1=\"38.5\" x2=\"23\" y2=\"41.5\" stroke=\"#b45309\" stroke-width=\"2.2\"/>\n  <line x1=\"27\" y1=\"40\" x2=\"33\" y2=\"40\" stroke=\"#b45309\" stroke-width=\"1.4\"/>\n  \n  <rect x=\"42\" y=\"34\" width=\"12\" height=\"12\" rx=\"1.5\" fill=\"#bbf7d0\" stroke=\"#16a34a\" stroke-width=\"1.3\"/>\n  <circle cx=\"48\" cy=\"40\" r=\"2.8\" fill=\"#fef08a\" stroke=\"#15803d\" stroke-width=\"0.9\"/>\n  <rect x=\"54\" y=\"34\" width=\"12\" height=\"12\" rx=\"1.5\" fill=\"#bbf7d0\" stroke=\"#16a34a\" stroke-width=\"1.3\"/>\n  <circle cx=\"60\" cy=\"40\" r=\"2.8\" fill=\"#fef08a\" stroke=\"#15803d\" stroke-width=\"0.9\"/>\n  <rect x=\"66\" y=\"34\" width=\"12\" height=\"12\" rx=\"1.5\" fill=\"#bbf7d0\" stroke=\"#16a34a\" stroke-width=\"1.3\"/>\n  <circle cx=\"72\" cy=\"40\" r=\"2.8\" fill=\"#fef08a\" stroke=\"#15803d\" stroke-width=\"0.9\"/>\n  <rect x=\"78\" y=\"34\" width=\"12\" height=\"12\" rx=\"1.5\" fill=\"#bbf7d0\" stroke=\"#16a34a\" stroke-width=\"1.3\"/>\n  <circle cx=\"84\" cy=\"40\" r=\"2.8\" fill=\"#fef08a\" stroke=\"#15803d\" stroke-width=\"0.9\"/>\n  \n  <line x1=\"42\" y1=\"51\" x2=\"90\" y2=\"51\" stroke=\"#16a34a\" stroke-width=\"1.3\"/>\n  <line x1=\"42\" y1=\"49\" x2=\"42\" y2=\"53\" stroke=\"#16a34a\" stroke-width=\"1.3\"/>\n  <line x1=\"90\" y1=\"49\" x2=\"90\" y2=\"53\" stroke=\"#16a34a\" stroke-width=\"1.3\"/>\n</svg>"
  }
},
{
  "id": "s90",
  "grade": 9,
  "course": "cross",
  "title": {
    "vi": "Động năng tăng gấp bốn, tốc độ có tăng gấp bốn không?",
    "en": "If kinetic energy quadruples, does speed also quadruple?"
  },
  "rows": [
    [
      {
        "lesson": "p9-mechanical-energy",
        "tone": "peach",
        "label": {
          "vi": "Xe 2 kg tăng động năng từ 4 J lên 16 J",
          "en": "A 2 kg toy car goes from 4 J to 16 J of kinetic energy"
        },
        "badge": {
          "vi": "Xe đồ chơi m = 2 kg cố định",
          "en": "Fixed 2 kg toy car"
        }
      }
    ],
    [
      {
        "lesson": "p9-mechanical-energy",
        "tone": "blue",
        "label": {
          "vi": "Động năng tỉ lệ với bình phương tốc độ xe",
          "en": "Kinetic energy varies with the square of speed"
        },
        "badge": {
          "vi": "Wđ = ½ · m · v²",
          "en": "KE = ½ · m · v²"
        }
      },
      {
        "lesson": "m9-quadratic",
        "tone": "gold",
        "label": {
          "vi": "Đồ thị động năng theo tốc độ là một nhánh parabol",
          "en": "Kinetic energy versus speed follows half a parabola"
        },
        "badge": {
          "vi": "Cong bậc hai, khác đường thẳng",
          "en": "Quadratic curve, unlike linear"
        }
      }
    ],
    [
      {
        "lesson": "m9-square-roots",
        "tone": "violet",
        "label": {
          "vi": "Lấy căn bậc hai không âm vì tốc độ v ≥ 0",
          "en": "Take the non-negative square root since speed v ≥ 0"
        },
        "badge": {
          "vi": "v² gấp 4 → v gấp √4 = 2",
          "en": "v² × 4 → v × √4 = 2"
        }
      },
      {
        "lesson": "p9-mechanical-energy",
        "tone": "mint",
        "label": {
          "vi": "Nếu giữ tốc độ, động năng tỉ lệ thuận với khối lượng",
          "en": "At fixed speed, kinetic energy is proportional to mass"
        },
        "badge": {
          "vi": "m × 4 → Wđ × 4 (bậc nhất)",
          "en": "m × 4 → KE × 4 (linear)"
        }
      }
    ],
    [
      {
        "lesson": "m9-square-roots",
        "tone": "mint",
        "label": {
          "vi": "Giữ nguyên khối lượng, tốc độ tăng từ 2 lên 4 m/s",
          "en": "At fixed mass, speed rises from 2 to 4 m/s"
        },
        "badge": {
          "vi": "Wđ × 4 ⇒ v × 2 (cùng m)",
          "en": "KE × 4 ⇒ v × 2 (same m)"
        }
      }
    ]
  ],
  "captions": [
    [
      {
        "vi": "Trong công thức động năng, tốc độ mang luỹ thừa bậc hai",
        "en": "In the kinetic energy formula, speed is squared"
      },
      {
        "vi": "Giữ khối lượng, tốc độ tăng gấp đôi thì năng lượng gấp bốn",
        "en": "With fixed mass, doubling speed quadruples kinetic energy"
      }
    ],
    [
      {
        "vi": "Giải phương trình v² = 16 chọn nghiệm dương v = 4",
        "en": "Solving v² = 16 keeps the positive root v = 4"
      },
      {
        "vi": "Động năng phụ thuộc bậc nhất vào m, bậc hai vào v",
        "en": "Kinetic energy is linear in mass m, quadratic in speed v"
      }
    ],
    [
      {
        "vi": "Tốc độ gấp bốn sẽ làm động năng gấp mười sáu lần",
        "en": "Quadrupling speed would multiply kinetic energy by sixteen"
      },
      {
        "vi": "Ở đây khối lượng không đổi, chỉ tốc độ thay đổi",
        "en": "In this example only speed changes, not mass"
      }
    ]
  ],
  "note": {
    "vi": "Với xe 2 kg, số đo động năng theo J bằng bình phương số đo tốc độ theo m/s. Nếu đổi khối lượng, con cần dùng lại công thức đầy đủ.",
    "en": "For a 2 kg car, kinetic energy in joules equals the square of speed in metres per second. If mass changes, use the full formula."
  },
  "check": {
    "question": {
      "vi": "Một xe đồ chơi khối lượng cố định 2 kg đang chạy 2 m/s nên có động năng 4 J. Nếu giữ nguyên khối lượng và muốn động năng tăng gấp 9 lần (lên 36 J), tốc độ xe phải là bao nhiêu?",
      "en": "A 2 kg toy car moves at 2 m/s with 4 J of kinetic energy. Keeping the same mass, what speed is needed to make its kinetic energy 9 times larger (36 J)?"
    },
    "choices": [
      {
        "vi": "6 m/s, vì v² = 36 với v ≥ 0 cho v = √36 = 6 m/s (tốc độ chỉ gấp √9 = 3 lần)",
        "en": "6 m/s, because v² = 36 with v ≥ 0 gives v = √36 = 6 m/s (speed is only √9 = 3 times larger)"
      },
      {
        "vi": "18 m/s, vì động năng tăng gấp 9 lần nên tốc độ cũng tăng gấp 9 lần từ 2 m/s lên 18 m/s",
        "en": "18 m/s, because 9 times the kinetic energy means 9 times the speed, from 2 m/s to 18 m/s"
      }
    ],
    "correct": 0,
    "why": {
      "vi": "Với m = 2 kg, Wđ = ½ · 2 · v² = v². Khi Wđ = 36 J, ta giải phương trình bậc hai v² = 36. Vì tốc độ không âm (v ≥ 0), ta chọn căn bậc hai số học v = √36 = 6 m/s, tức gấp √9 = 3 lần tốc độ ban đầu 2 m/s (nếu tăng lên 18 m/s thì động năng lên tới 324 J, gấp 81 lần).",
      "en": "For m = 2 kg, KE = ½ · 2 · v² = v². When KE = 36 J, solving v² = 36 with v ≥ 0 gives the principal root v = √36 = 6 m/s, which is √9 = 3 times the starting 2 m/s (18 m/s would give 324 J, 81 times larger)."
    }
  },
  "art": {
    "1-0": "<svg viewBox=\"0 0 100 60\" xmlns=\"http://www.w3.org/2000/svg\">\n  <rect x=\"2\" y=\"2\" width=\"96\" height=\"56\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1\"/>\n  \n  <line x1=\"6\" y1=\"26\" x2=\"94\" y2=\"26\" stroke=\"#cbd5e1\" stroke-width=\"1\"/>\n  \n  <rect x=\"10\" y=\"17\" width=\"16\" height=\"6\" rx=\"1.5\" fill=\"#0ea5e9\" stroke=\"#0369a1\" stroke-width=\"1\"/>\n  <rect x=\"13\" y=\"13.5\" width=\"9\" height=\"4\" rx=\"1\" fill=\"#bae6fd\" stroke=\"#0369a1\" stroke-width=\"0.9\"/>\n  <circle cx=\"14\" cy=\"24\" r=\"2\" fill=\"#1e293b\"/>\n  <circle cx=\"22\" cy=\"24\" r=\"2\" fill=\"#1e293b\"/>\n  \n  <line x1=\"10\" y1=\"9\" x2=\"20\" y2=\"9\" stroke=\"#16a34a\" stroke-width=\"2\" stroke-linecap=\"round\"/>\n  <polygon points=\"23,9 19,7 19,11\" fill=\"#16a34a\"/>\n  \n  <rect x=\"44\" y=\"15\" width=\"12\" height=\"8\" rx=\"1.2\" fill=\"#fb923c\" stroke=\"#c2410c\" stroke-width=\"1.1\"/>\n  \n  <line x1=\"6\" y1=\"53\" x2=\"94\" y2=\"53\" stroke=\"#cbd5e1\" stroke-width=\"1\"/>\n  \n  <rect x=\"10\" y=\"44\" width=\"16\" height=\"6\" rx=\"1.5\" fill=\"#0ea5e9\" stroke=\"#0369a1\" stroke-width=\"1\"/>\n  <rect x=\"13\" y=\"40.5\" width=\"9\" height=\"4\" rx=\"1\" fill=\"#bae6fd\" stroke=\"#0369a1\" stroke-width=\"0.9\"/>\n  <circle cx=\"14\" cy=\"51\" r=\"2\" fill=\"#1e293b\"/>\n  <circle cx=\"22\" cy=\"51\" r=\"2\" fill=\"#1e293b\"/>\n  \n  <line x1=\"10\" y1=\"36\" x2=\"32\" y2=\"36\" stroke=\"#16a34a\" stroke-width=\"2\" stroke-linecap=\"round\"/>\n  <polygon points=\"35,36 31,34 31,38\" fill=\"#16a34a\"/>\n  \n  <rect x=\"44\" y=\"42\" width=\"12\" height=\"8\" rx=\"1.2\" fill=\"#fb923c\" stroke=\"#c2410c\" stroke-width=\"1.1\"/>\n  <rect x=\"56\" y=\"42\" width=\"12\" height=\"8\" rx=\"1.2\" fill=\"#fb923c\" stroke=\"#c2410c\" stroke-width=\"1.1\"/>\n  <rect x=\"68\" y=\"42\" width=\"12\" height=\"8\" rx=\"1.2\" fill=\"#fb923c\" stroke=\"#c2410c\" stroke-width=\"1.1\"/>\n  <rect x=\"80\" y=\"42\" width=\"12\" height=\"8\" rx=\"1.2\" fill=\"#fb923c\" stroke=\"#c2410c\" stroke-width=\"1.1\"/>\n  \n  <line x1=\"44\" y1=\"23\" x2=\"44\" y2=\"42\" stroke=\"#94a3b8\" stroke-width=\"0.9\" stroke-dasharray=\"2 2\"/>\n  <line x1=\"56\" y1=\"23\" x2=\"56\" y2=\"42\" stroke=\"#94a3b8\" stroke-width=\"0.9\" stroke-dasharray=\"2 2\"/>\n</svg>",
    "1-1": "<svg viewBox=\"0 0 100 60\" xmlns=\"http://www.w3.org/2000/svg\">\n  <rect x=\"2\" y=\"2\" width=\"96\" height=\"56\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1\"/>\n  \n  <line x1=\"16\" y1=\"42\" x2=\"90\" y2=\"42\" stroke=\"#e2e8f0\" stroke-width=\"0.7\"/>\n  <line x1=\"16\" y1=\"32\" x2=\"90\" y2=\"32\" stroke=\"#e2e8f0\" stroke-width=\"0.7\"/>\n  <line x1=\"16\" y1=\"22\" x2=\"90\" y2=\"22\" stroke=\"#e2e8f0\" stroke-width=\"0.7\"/>\n  <line x1=\"16\" y1=\"12\" x2=\"90\" y2=\"12\" stroke=\"#e2e8f0\" stroke-width=\"0.7\"/>\n  <line x1=\"34\" y1=\"8\" x2=\"34\" y2=\"52\" stroke=\"#e2e8f0\" stroke-width=\"0.7\"/>\n  <line x1=\"52\" y1=\"8\" x2=\"52\" y2=\"52\" stroke=\"#e2e8f0\" stroke-width=\"0.7\"/>\n  <line x1=\"70\" y1=\"8\" x2=\"70\" y2=\"52\" stroke=\"#e2e8f0\" stroke-width=\"0.7\"/>\n  <line x1=\"88\" y1=\"8\" x2=\"88\" y2=\"52\" stroke=\"#e2e8f0\" stroke-width=\"0.7\"/>\n  \n  <line x1=\"16\" y1=\"52\" x2=\"92\" y2=\"52\" stroke=\"#1e293b\" stroke-width=\"1.5\"/>\n  <polygon points=\"94,52 90,50 90,54\" fill=\"#1e293b\"/>\n  <line x1=\"16\" y1=\"52\" x2=\"16\" y2=\"8\" stroke=\"#1e293b\" stroke-width=\"1.5\"/>\n  <polygon points=\"16,6 14,10 18,10\" fill=\"#1e293b\"/>\n  \n  <line x1=\"34\" y1=\"50.5\" x2=\"34\" y2=\"53.5\" stroke=\"#1e293b\" stroke-width=\"1.1\"/>\n  <line x1=\"52\" y1=\"50.5\" x2=\"52\" y2=\"53.5\" stroke=\"#1e293b\" stroke-width=\"1.1\"/>\n  <line x1=\"70\" y1=\"50.5\" x2=\"70\" y2=\"53.5\" stroke=\"#1e293b\" stroke-width=\"1.1\"/>\n  <line x1=\"88\" y1=\"50.5\" x2=\"88\" y2=\"53.5\" stroke=\"#1e293b\" stroke-width=\"1.1\"/>\n  <line x1=\"14.5\" y1=\"42\" x2=\"17.5\" y2=\"42\" stroke=\"#1e293b\" stroke-width=\"1.1\"/>\n  <line x1=\"14.5\" y1=\"32\" x2=\"17.5\" y2=\"32\" stroke=\"#1e293b\" stroke-width=\"1.1\"/>\n  <line x1=\"14.5\" y1=\"22\" x2=\"17.5\" y2=\"22\" stroke=\"#1e293b\" stroke-width=\"1.1\"/>\n  <line x1=\"14.5\" y1=\"12\" x2=\"17.5\" y2=\"12\" stroke=\"#1e293b\" stroke-width=\"1.1\"/>\n  \n  <line x1=\"16\" y1=\"52\" x2=\"88\" y2=\"32\" stroke=\"#94a3b8\" stroke-width=\"1.2\" stroke-dasharray=\"3 2\"/>\n  \n  <line x1=\"52\" y1=\"52\" x2=\"52\" y2=\"42\" stroke=\"#2563eb\" stroke-width=\"1\" stroke-dasharray=\"2 2\"/>\n  <line x1=\"16\" y1=\"42\" x2=\"52\" y2=\"42\" stroke=\"#2563eb\" stroke-width=\"1\" stroke-dasharray=\"2 2\"/>\n  <line x1=\"88\" y1=\"52\" x2=\"88\" y2=\"12\" stroke=\"#ea580c\" stroke-width=\"1\" stroke-dasharray=\"2 2\"/>\n  <line x1=\"16\" y1=\"12\" x2=\"88\" y2=\"12\" stroke=\"#ea580c\" stroke-width=\"1\" stroke-dasharray=\"2 2\"/>\n  \n  <polyline points=\"16,52 25,51.4 34,49.5 43,46.4 52,42 61,36.4 70,29.5 79,21.4 88,12\" fill=\"none\" stroke=\"#7c3aed\" stroke-width=\"2.3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n  \n  <circle cx=\"16\" cy=\"52\" r=\"2\" fill=\"#1e293b\"/>\n  <circle cx=\"52\" cy=\"42\" r=\"2.6\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"0.8\"/>\n  <circle cx=\"88\" cy=\"12\" r=\"2.6\" fill=\"#ea580c\" stroke=\"#ffffff\" stroke-width=\"0.8\"/>\n</svg>"
  }
},
{
  "id": "s91",
  "grade": 3,
  "course": "cross",
  "title": {
    "vi": "Cùng kích thước, khăn nào hút được nhiều nước hơn?",
    "en": "With the same size, which cloth absorbs more water?"
  },
  "rows": [
    [
      {
        "lesson": "s3-materials",
        "tone": "blue",
        "label": {
          "vi": "Hai khăn bằng nhau nhúng cùng lượng nước",
          "en": "Two equal-sized cloths dip into equal water"
        },
        "badge": {
          "vi": "Đổ sẵn 100 ml mỗi cốc",
          "en": "100 ml poured in each cup"
        }
      }
    ],
    [
      {
        "lesson": "s3-materials",
        "tone": "mint",
        "label": {
          "vi": "Trong ví dụ, khăn bông hút nhiều hơn",
          "en": "In this example cotton absorbs more"
        },
        "badge": {
          "vi": "Khác vật liệu nên thấm khác",
          "en": "Different materials absorb differently"
        }
      },
      {
        "lesson": "m3-data-tables",
        "tone": "gold",
        "label": {
          "vi": "Đọc bảng số đo nước còn lại",
          "en": "Read the table of remaining water"
        },
        "badge": {
          "vi": "Bông còn 40 ml, ni-lông còn 90 ml",
          "en": "Cotton 40 ml left, plastic 90 ml left"
        }
      }
    ],
    [
      {
        "lesson": "s3-materials",
        "tone": "peach",
        "label": {
          "vi": "Cùng kích thước, cùng nước, không đổ tràn",
          "en": "Same size, same water, no spilling"
        },
        "badge": {
          "vi": "Giữ điều kiện công bằng",
          "en": "Keep conditions fair"
        }
      },
      {
        "lesson": "m3-data-tables",
        "tone": "violet",
        "label": {
          "vi": "Lấy nước đầu trừ phần còn lại",
          "en": "Subtract remaining water from starting amount"
        },
        "badge": {
          "vi": "100 − 40 = 60 ml; 100 − 90 = 10 ml",
          "en": "100 − 40 = 60 ml; 100 − 90 = 10 ml"
        }
      }
    ],
    [
      {
        "lesson": "m3-data-tables",
        "tone": "mint",
        "label": {
          "vi": "Cùng lượng đầu, còn ít thì hút nhiều",
          "en": "With equal starts, less left means more absorbed"
        },
        "badge": {
          "vi": "Khăn bông hút 60 ml > 10 ml",
          "en": "Cotton absorbs 60 ml > 10 ml"
        }
      }
    ]
  ],
  "captions": [
    [
      {
        "vi": "Vật liệu khác nhau có tính thấm khác nhau",
        "en": "Different materials have different absorption"
      },
      {
        "vi": "Ghi số nước còn lại vào bảng so sánh",
        "en": "Record remaining water in a comparison table"
      }
    ],
    [
      {
        "vi": "Giữ nguyên kích thước khăn và lượng nước đầu",
        "en": "Keep cloth size and starting water equal"
      },
      {
        "vi": "Lượng hút bằng nước ban đầu trừ còn lại",
        "en": "Absorbed amount equals start minus remainder"
      }
    ],
    [
      {
        "vi": "Nước chỉ giảm do khăn hút",
        "en": "Only the cloth removes water"
      },
      {
        "vi": "Đổi lượng nước đầu phải trừ từ số mới",
        "en": "If starting water changes, subtract from the new total"
      }
    ]
  ],
  "note": {
    "vi": "Số liệu 100 ml, 40 ml và 90 ml là số liệu minh hoạ giả định với điều kiện hai khăn có cùng kích thước, cùng lượng nước ban đầu và không bị đổ tràn ra ngoài khi nhúng hoặc nhấc khăn. Nếu làm rớt nước ra bàn thì phần nước thiếu đi không còn chỉ do khăn hút.",
    "en": "The values 100 ml, 40 ml, and 90 ml are illustrative sample data assuming equal-sized cloths, equal starting water, and no spilling when dipping or lifting. If water spills onto the table, the missing amount is no longer solely absorbed by the cloth."
  },
  "check": {
    "question": {
      "vi": "A có 100 ml, còn 30 ml. B có 120 ml, còn 40 ml. Nếu nước chỉ giảm do khăn hút, khăn nào hút nhiều hơn?",
      "en": "A starts with 100 ml and has 30 ml left. B starts with 120 ml and has 40 ml left. Only the cloth removes water. Which absorbs more?"
    },
    "choices": [
      {
        "vi": "Khăn B",
        "en": "Cloth B"
      },
      {
        "vi": "Khăn A",
        "en": "Cloth A"
      }
    ],
    "correct": 0,
    "why": {
      "vi": "A hút 100 − 30 = 70 ml. B hút 120 − 40 = 80 ml. Phải tính từ lượng nước ban đầu của từng cốc.",
      "en": "A absorbs 100 − 30 = 70 ml. B absorbs 120 − 40 = 80 ml. Use each starting amount."
    }
  },
  "art": {
    "1-0": "<svg viewBox=\"0 0 100 60\" xmlns=\"http://www.w3.org/2000/svg\">\n  <rect x=\"2\" y=\"2\" width=\"96\" height=\"56\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1\"/>\n  \n  \n  \n  <rect x=\"19\" y=\"5\" width=\"14\" height=\"9\" rx=\"1.5\" fill=\"#0d9488\" stroke=\"#115e59\" stroke-width=\"1.1\"/>\n  <circle cx=\"24\" cy=\"15.5\" r=\"1\" fill=\"#0d9488\"/>\n  <circle cx=\"28\" cy=\"17.5\" r=\"1\" fill=\"#0d9488\"/>\n  \n  <rect x=\"15\" y=\"37.6\" width=\"22\" height=\"14.4\" fill=\"#7dd3fc\"/>\n  \n  <line x1=\"15\" y1=\"16\" x2=\"37\" y2=\"16\" stroke=\"#2563eb\" stroke-width=\"1\" stroke-dasharray=\"2.5 1.5\"/>\n  \n  <polyline points=\"15,14 15,52 37,52 37,14\" fill=\"none\" stroke=\"#334155\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\n  \n  <line x1=\"15\" y1=\"44.8\" x2=\"18.5\" y2=\"44.8\" stroke=\"#475569\" stroke-width=\"0.9\"/>\n  <line x1=\"15\" y1=\"37.6\" x2=\"19.5\" y2=\"37.6\" stroke=\"#1e293b\" stroke-width=\"1.1\"/>\n  <line x1=\"15\" y1=\"30.4\" x2=\"18.5\" y2=\"30.4\" stroke=\"#475569\" stroke-width=\"0.9\"/>\n  <line x1=\"15\" y1=\"23.2\" x2=\"18.5\" y2=\"23.2\" stroke=\"#475569\" stroke-width=\"0.9\"/>\n  \n  <line x1=\"41\" y1=\"16.5\" x2=\"41\" y2=\"37\" stroke=\"#0d9488\" stroke-width=\"1.4\"/>\n  <polygon points=\"41,38 39,34.5 43,34.5\" fill=\"#0d9488\"/>\n  \n  \n  <rect x=\"67\" y=\"5\" width=\"14\" height=\"9\" rx=\"1.5\" fill=\"#e2e8f0\" stroke=\"#64748b\" stroke-width=\"1.1\"/>\n  \n  <rect x=\"63\" y=\"19.6\" width=\"22\" height=\"32.4\" fill=\"#7dd3fc\"/>\n  \n  <line x1=\"63\" y1=\"16\" x2=\"85\" y2=\"16\" stroke=\"#2563eb\" stroke-width=\"1\" stroke-dasharray=\"2.5 1.5\"/>\n  \n  <polyline points=\"63,14 63,52 85,52 85,14\" fill=\"none\" stroke=\"#334155\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\n  \n  <line x1=\"63\" y1=\"44.8\" x2=\"66.5\" y2=\"44.8\" stroke=\"#475569\" stroke-width=\"0.9\"/>\n  <line x1=\"63\" y1=\"37.6\" x2=\"66.5\" y2=\"37.6\" stroke=\"#475569\" stroke-width=\"0.9\"/>\n  <line x1=\"63\" y1=\"30.4\" x2=\"66.5\" y2=\"30.4\" stroke=\"#475569\" stroke-width=\"0.9\"/>\n  <line x1=\"63\" y1=\"23.2\" x2=\"66.5\" y2=\"23.2\" stroke=\"#475569\" stroke-width=\"0.9\"/>\n  \n  <line x1=\"89\" y1=\"16\" x2=\"89\" y2=\"19.6\" stroke=\"#0d9488\" stroke-width=\"1.6\"/>\n</svg>",
    "1-1": "<svg viewBox=\"0 0 100 60\" xmlns=\"http://www.w3.org/2000/svg\">\n  <rect x=\"2\" y=\"2\" width=\"96\" height=\"56\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1\"/>\n  \n  \n  <line x1=\"18\" y1=\"10\" x2=\"18\" y2=\"50\" stroke=\"#94a3b8\" stroke-width=\"1\"/>\n  <line x1=\"32\" y1=\"10\" x2=\"32\" y2=\"48\" stroke=\"#e2e8f0\" stroke-width=\"0.8\"/>\n  <line x1=\"46\" y1=\"10\" x2=\"46\" y2=\"48\" stroke=\"#e2e8f0\" stroke-width=\"0.8\"/>\n  <line x1=\"60\" y1=\"10\" x2=\"60\" y2=\"48\" stroke=\"#e2e8f0\" stroke-width=\"0.8\"/>\n  <line x1=\"74\" y1=\"10\" x2=\"74\" y2=\"48\" stroke=\"#e2e8f0\" stroke-width=\"0.8\"/>\n  <line x1=\"88\" y1=\"10\" x2=\"88\" y2=\"50\" stroke=\"#2563eb\" stroke-width=\"1.1\" stroke-dasharray=\"2.5 2\"/>\n  \n  <rect x=\"7\" y=\"15\" width=\"7\" height=\"10\" rx=\"1.2\" fill=\"#0d9488\" stroke=\"#115e59\" stroke-width=\"0.9\"/>\n  <rect x=\"18\" y=\"14\" width=\"28\" height=\"12\" rx=\"1.2\" fill=\"#93c5fd\" stroke=\"#2563eb\" stroke-width=\"1.1\"/>\n  <rect x=\"46\" y=\"14\" width=\"42\" height=\"12\" rx=\"1.2\" fill=\"#14b8a6\" stroke=\"#0f766e\" stroke-width=\"1.1\"/>\n  \n  <rect x=\"7\" y=\"34\" width=\"7\" height=\"10\" rx=\"1.2\" fill=\"#e2e8f0\" stroke=\"#64748b\" stroke-width=\"0.9\"/>\n  <rect x=\"18\" y=\"33\" width=\"63\" height=\"12\" rx=\"1.2\" fill=\"#93c5fd\" stroke=\"#2563eb\" stroke-width=\"1.1\"/>\n  <rect x=\"81\" y=\"33\" width=\"7\" height=\"12\" rx=\"1.2\" fill=\"#14b8a6\" stroke=\"#0f766e\" stroke-width=\"1.1\"/>\n  \n  <rect x=\"24\" y=\"51\" width=\"8\" height=\"4\" rx=\"1\" fill=\"#93c5fd\" stroke=\"#2563eb\" stroke-width=\"0.8\"/>\n  <rect x=\"58\" y=\"51\" width=\"8\" height=\"4\" rx=\"1\" fill=\"#14b8a6\" stroke=\"#0f766e\" stroke-width=\"0.8\"/>\n</svg>"
  }
},
{
  "id": "s92",
  "grade": 3,
  "course": "cross",
  "title": {
    "vi": "Hai ngày khác mùa có chung mấy giờ ban ngày?",
    "en": "How many daytime hours do two dates share?"
  },
  "rows": [
    [
      {
        "lesson": "s3-day-night",
        "tone": "gold",
        "label": {
          "vi": "Cùng nơi, giờ mọc và lặn thay đổi",
          "en": "Sunrise and sunset times vary at one place"
        },
        "badge": {
          "vi": "Ngày 1 (5:30–18:30), ngày 2 (6:30–17:30)",
          "en": "Day 1 (5:30–18:30), Day 2 (6:30–17:30)"
        }
      }
    ],
    [
      {
        "lesson": "s3-day-night",
        "tone": "blue",
        "label": {
          "vi": "Trái Đất tự quay tạo ra ngày và đêm",
          "en": "Earth's spinning creates day and night"
        },
        "badge": {
          "vi": "Nửa hướng Mặt Trời là ban ngày",
          "en": "Sunlit half is daytime"
        }
      },
      {
        "lesson": "m3-clock",
        "tone": "mint",
        "label": {
          "vi": "Đọc giờ mọc lặn tính thời lượng sáng",
          "en": "Read sunrise and sunset to find daylight length"
        },
        "badge": {
          "vi": "Ngày 1 sáng 13 giờ, ngày 2 sáng 11 giờ",
          "en": "Day 1 has 13 h, Day 2 has 11 h"
        }
      }
    ],
    [
      {
        "lesson": "s3-day-night",
        "tone": "peach",
        "label": {
          "vi": "Độ dài ngày thay đổi theo từng mùa",
          "en": "Daylight length changes with the seasons"
        },
        "badge": {
          "vi": "Khác nguyên nhân sinh ngày đêm",
          "en": "Distinct from why day and night occur"
        }
      },
      {
        "lesson": "m3-data-compare",
        "tone": "violet",
        "label": {
          "vi": "Tìm khoảng giờ trùng nhau của hai ngày",
          "en": "Find the overlapping daylight hours of both days"
        },
        "badge": {
          "vi": "Cả hai ngày đều sáng 6:30–17:30",
          "en": "Both days are bright 6:30–17:30"
        }
      }
    ],
    [
      {
        "lesson": "m3-clock",
        "tone": "mint",
        "label": {
          "vi": "Khoảng ban ngày chung dài 11 giờ",
          "en": "The shared daytime interval is 11 hours"
        },
        "badge": {
          "vi": "Chỉ trùng sáng từ 6:30 đến 17:30",
          "en": "Shared daylight only from 6:30 to 17:30"
        }
      }
    ]
  ],
  "captions": [
    [
      {
        "vi": "Tự quay tạo ngày đêm luân phiên mỗi ngày",
        "en": "Spinning creates the daily cycle of day and night"
      },
      {
        "vi": "Lấy giờ lặn trừ giờ mọc ra số giờ",
        "en": "Subtract sunrise from sunset to get daylight hours"
      }
    ],
    [
      {
        "vi": "Ngày dài hay ngắn đổi theo mùa trong năm",
        "en": "Daylight grows longer or shorter across seasons"
      },
      {
        "vi": "Lấy mốc mọc muộn hơn và lặn sớm hơn",
        "en": "Pick the later sunrise and earlier sunset"
      }
    ],
    [
      {
        "vi": "Lúc 6 giờ, ngày hai chưa mọc",
        "en": "At six, sunrise is still ahead on day two"
      },
      {
        "vi": "Ví dụ giả định tại cùng một nơi",
        "en": "Example times at one location"
      }
    ]
  ],
  "note": {
    "vi": "Ở đây, ban ngày tính từ lúc Mặt Trời mọc đến lúc lặn. Trời vẫn có thể sáng trước khi mọc hoặc sau khi lặn.",
    "en": "Here daytime means sunrise to sunset. There may still be light before sunrise or after sunset."
  },
  "check": {
    "question": {
      "vi": "Ngày A từ 6 giờ đến 17 giờ. Ngày B từ 7 giờ đến 18 giờ. Khoảng ban ngày chung là khi nào?",
      "en": "Daytime runs from 6 to 17 on A and 7 to 18 on B. Which interval is shared?"
    },
    "choices": [
      {
        "vi": "6 giờ đến 18 giờ",
        "en": "06:00 to 18:00"
      },
      {
        "vi": "7 giờ đến 17 giờ",
        "en": "07:00 to 17:00"
      }
    ],
    "correct": 1,
    "why": {
      "vi": "Chọn giờ mọc muộn hơn là 7 giờ và giờ lặn sớm hơn là 17 giờ. Hai ngày có chung 10 giờ ban ngày.",
      "en": "Use the later sunrise at 07:00 and the earlier sunset at 17:00. The overlap is ten hours."
    }
  },
  "art": {
    "1-0": "<svg viewBox=\"0 0 100 60\" xmlns=\"http://www.w3.org/2000/svg\">\n  <rect x=\"2\" y=\"2\" width=\"96\" height=\"56\" rx=\"6\" fill=\"#0f172a\" stroke=\"#334155\" stroke-width=\"1\"/>\n  \n  <circle cx=\"17\" cy=\"30\" r=\"8\" fill=\"#facc15\" stroke=\"#eab308\" stroke-width=\"1.2\"/>\n  \n  <line x1=\"28\" y1=\"20\" x2=\"40\" y2=\"22\" stroke=\"#fde047\" stroke-width=\"1.4\" stroke-linecap=\"round\"/>\n  <line x1=\"29\" y1=\"30\" x2=\"41\" y2=\"30\" stroke=\"#fde047\" stroke-width=\"1.4\" stroke-linecap=\"round\"/>\n  <line x1=\"28\" y1=\"40\" x2=\"40\" y2=\"38\" stroke=\"#fde047\" stroke-width=\"1.4\" stroke-linecap=\"round\"/>\n  \n  \n  <circle cx=\"64\" cy=\"30\" r=\"16\" fill=\"#1e293b\" stroke=\"#94a3b8\" stroke-width=\"1.2\"/>\n  <path d=\"M 64,14 A 16,16 0 0 0 64,46 Z\" fill=\"#fef08a\" stroke=\"#eab308\" stroke-width=\"0.9\"/>\n  \n  <line x1=\"69\" y1=\"9\" x2=\"59\" y2=\"51\" stroke=\"#cbd5e1\" stroke-width=\"1.2\" stroke-dasharray=\"2.5 2\"/>\n  \n  <path d=\"M 61,11 Q 69,7 76,12\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"1.4\" stroke-linecap=\"round\"/>\n  <polygon points=\"78,13 73.5,13 75.5,9.5\" fill=\"#38bdf8\"/>\n  \n  <line x1=\"64\" y1=\"14\" x2=\"64\" y2=\"46\" stroke=\"#f59e0b\" stroke-width=\"1\"/>\n</svg>",
    "1-1": "<svg viewBox=\"0 0 100 60\" xmlns=\"http://www.w3.org/2000/svg\">\n  <rect x=\"2\" y=\"2\" width=\"96\" height=\"56\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1\"/>\n  \n  \n  \n  <line x1=\"10\" y1=\"9\" x2=\"10\" y2=\"45\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/>\n  <line x1=\"30\" y1=\"9\" x2=\"30\" y2=\"45\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/>\n  <line x1=\"50\" y1=\"9\" x2=\"50\" y2=\"45\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/>\n  <line x1=\"70\" y1=\"9\" x2=\"70\" y2=\"45\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/>\n  <line x1=\"90\" y1=\"9\" x2=\"90\" y2=\"45\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/>\n  \n  <rect x=\"10\" y=\"12\" width=\"80\" height=\"10\" rx=\"2\" fill=\"#334155\"/>\n  <rect x=\"28.3\" y=\"12\" width=\"43.4\" height=\"10\" fill=\"#fde047\" stroke=\"#ca8a04\" stroke-width=\"0.9\"/>\n  \n  <rect x=\"10\" y=\"29\" width=\"80\" height=\"10\" rx=\"2\" fill=\"#334155\"/>\n  <rect x=\"31.7\" y=\"29\" width=\"36.6\" height=\"10\" fill=\"#fde047\" stroke=\"#ca8a04\" stroke-width=\"0.9\"/>\n  \n  <line x1=\"31.7\" y1=\"10\" x2=\"31.7\" y2=\"51\" stroke=\"#16a34a\" stroke-width=\"1.1\" stroke-dasharray=\"2.5 1.5\"/>\n  <line x1=\"68.3\" y1=\"10\" x2=\"68.3\" y2=\"51\" stroke=\"#16a34a\" stroke-width=\"1.1\" stroke-dasharray=\"2.5 1.5\"/>\n  \n  <rect x=\"31.7\" y=\"46\" width=\"36.6\" height=\"6\" rx=\"1.5\" fill=\"#22c55e\" stroke=\"#15803d\" stroke-width=\"1\"/>\n</svg>"
  }
},
{
  "id": "s93",
  "grade": 3,
  "course": "cross",
  "title": {
    "vi": "Đếm chân và cánh làm sao tìm đúng số gà và thỏ?",
    "en": "How do counting legs and wings identify chickens and rabbits?"
  },
  "rows": [
    [
      {
        "lesson": "s3-animal-parts",
        "tone": "gold",
        "label": {
          "vi": "Gà và thỏ có tất cả 5 con",
          "en": "Five animals are chickens or rabbits"
        },
        "badge": {
          "vi": "6 cánh và 14 chân",
          "en": "6 wings and 14 legs"
        }
      }
    ],
    [
      {
        "lesson": "s3-animal-parts",
        "tone": "peach",
        "label": {
          "vi": "Gà 2 chân 2 cánh, thỏ 4 chân",
          "en": "Chicken has 2 legs 2 wings, rabbit 4 legs"
        },
        "badge": {
          "vi": "Thỏ không có cánh",
          "en": "Rabbits have no wings"
        }
      },
      {
        "lesson": "m3-expressions",
        "tone": "blue",
        "label": {
          "vi": "Tính biểu thức chân cho từng nhóm con",
          "en": "Compute the leg expression for each group"
        },
        "badge": {
          "vi": "3 × 2 + 2 × 4 = 14",
          "en": "3 × 2 + 2 × 4 = 14"
        }
      }
    ],
    [
      {
        "lesson": "s3-animal-parts",
        "tone": "mint",
        "label": {
          "vi": "Chỉ gà có cánh, không gộp vào chân",
          "en": "Only chickens have wings, never count as legs"
        },
        "badge": {
          "vi": "6 cánh → 6 : 2 = 3 con gà",
          "en": "6 wings → 6 : 2 = 3 chickens"
        }
      },
      {
        "lesson": "m3-expressions",
        "tone": "violet",
        "label": {
          "vi": "Lấy tổng số con trừ số gà",
          "en": "Subtract chickens from the total"
        },
        "badge": {
          "vi": "5 − 3 = 2 con thỏ",
          "en": "5 − 3 = 2 rabbits"
        }
      }
    ],
    [
      {
        "lesson": "m3-expressions",
        "tone": "mint",
        "label": {
          "vi": "Nhóm có đúng 3 gà và 2 thỏ",
          "en": "The group has exactly 3 chickens, 2 rabbits"
        },
        "badge": {
          "vi": "Khớp cả 6 cánh và 14 chân",
          "en": "Matches 6 wings and 14 legs"
        }
      }
    ]
  ],
  "captions": [
    [
      {
        "vi": "Mỗi loài có số chân và cánh riêng",
        "en": "Each animal has its own leg and wing count"
      },
      {
        "vi": "Dùng phép nhân cộng tính tổng số chân",
        "en": "Use multiplication and addition for total legs"
      }
    ],
    [
      {
        "vi": "Đếm cánh tách ngay được số con gà",
        "en": "Counting wings immediately finds the chickens"
      },
      {
        "vi": "Tính biểu thức kiểm lại tổng số chân",
        "en": "Evaluate the expression to verify total legs"
      }
    ],
    [
      {
        "vi": "Ba gà có 6 cánh và 6 chân",
        "en": "Three chickens have 6 wings and 6 legs"
      },
      {
        "vi": "Hai thỏ thêm 8 chân, tổng đúng 14",
        "en": "Two rabbits add 8 legs, making 14 total"
      }
    ]
  ],
  "note": {
    "vi": "Con có thể đếm cánh trước để tìm số gà. Dùng số chân để kiểm tra lại.",
    "en": "Count wings first to find the chickens. Check your result by counting legs."
  },
  "check": {
    "question": {
      "vi": "Có 4 con gà và thỏ, tổng cộng 12 chân. Nhóm nào đúng?",
      "en": "Four chickens and rabbits have 12 legs altogether. Which group fits?"
    },
    "choices": [
      {
        "vi": "3 gà và 1 thỏ",
        "en": "3 chickens and 1 rabbit"
      },
      {
        "vi": "2 gà và 2 thỏ",
        "en": "2 chickens and 2 rabbits"
      }
    ],
    "correct": 1,
    "why": {
      "vi": "Hai gà có 4 chân, hai thỏ có 8 chân. Tổng là 12. Ba gà và một thỏ chỉ có 10 chân.",
      "en": "Two chickens have 4 legs and two rabbits have 8, making 12. Three chickens and one rabbit have only 10."
    }
  },
  "art": {
    "1-0": "<svg viewBox=\"0 0 100 60\" xmlns=\"http://www.w3.org/2000/svg\">\n  <rect x=\"2\" y=\"2\" width=\"96\" height=\"56\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1\"/>\n  <line x1=\"50\" y1=\"6\" x2=\"50\" y2=\"54\" stroke=\"#cbd5e1\" stroke-width=\"1.1\" stroke-dasharray=\"3 2\"/>\n  \n  <line x1=\"6\" y1=\"50\" x2=\"46\" y2=\"50\" stroke=\"#94a3b8\" stroke-width=\"1\"/>\n  <line x1=\"54\" y1=\"50\" x2=\"94\" y2=\"50\" stroke=\"#94a3b8\" stroke-width=\"1\"/>\n  \n  \n  <ellipse cx=\"14\" cy=\"29\" rx=\"5\" ry=\"2.8\" fill=\"#f59e0b\" stroke=\"#b45309\" stroke-width=\"1\"/>\n  <ellipse cx=\"38\" cy=\"29\" rx=\"5\" ry=\"2.8\" fill=\"#f59e0b\" stroke=\"#b45309\" stroke-width=\"1\"/>\n  \n  <ellipse cx=\"26\" cy=\"31\" rx=\"9\" ry=\"7.5\" fill=\"#fde68a\" stroke=\"#d97706\" stroke-width=\"1.2\"/>\n  <circle cx=\"26\" cy=\"18.5\" r=\"5\" fill=\"#fde68a\" stroke=\"#d97706\" stroke-width=\"1.2\"/>\n  \n  <circle cx=\"25\" cy=\"12.5\" r=\"1.5\" fill=\"#dc2626\"/>\n  <circle cx=\"27.5\" cy=\"13\" r=\"1.3\" fill=\"#dc2626\"/>\n  <polygon points=\"31,18 35,19.5 31,20.8\" fill=\"#ea580c\"/>\n  <circle cx=\"27.8\" cy=\"17.8\" r=\"0.9\" fill=\"#1e293b\"/>\n  \n  <line x1=\"22.5\" y1=\"38.5\" x2=\"22.5\" y2=\"49.5\" stroke=\"#ea580c\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n  <line x1=\"29.5\" y1=\"38.5\" x2=\"29.5\" y2=\"49.5\" stroke=\"#ea580c\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n  <line x1=\"20.5\" y1=\"49.5\" x2=\"24.5\" y2=\"49.5\" stroke=\"#ea580c\" stroke-width=\"1.4\"/>\n  <line x1=\"27.5\" y1=\"49.5\" x2=\"31.5\" y2=\"49.5\" stroke=\"#ea580c\" stroke-width=\"1.4\"/>\n  \n  \n  <ellipse cx=\"80\" cy=\"12\" rx=\"2.1\" ry=\"6.2\" fill=\"#e2e8f0\" stroke=\"#475569\" stroke-width=\"1.1\"/>\n  <ellipse cx=\"84.5\" cy=\"12.5\" rx=\"2.1\" ry=\"6\" fill=\"#e2e8f0\" stroke=\"#475569\" stroke-width=\"1.1\"/>\n  \n  <circle cx=\"59.5\" cy=\"31\" r=\"2.8\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"1\"/>\n  <ellipse cx=\"72\" cy=\"33\" rx=\"11.5\" ry=\"7.2\" fill=\"#e2e8f0\" stroke=\"#475569\" stroke-width=\"1.2\"/>\n  <circle cx=\"83\" cy=\"23\" r=\"5.2\" fill=\"#e2e8f0\" stroke=\"#475569\" stroke-width=\"1.2\"/>\n  <circle cx=\"84.8\" cy=\"22\" r=\"0.9\" fill=\"#1e293b\"/>\n  \n  <line x1=\"64\" y1=\"39.5\" x2=\"64\" y2=\"49.5\" stroke=\"#334155\" stroke-width=\"2\" stroke-linecap=\"round\"/>\n  <line x1=\"69\" y1=\"40\" x2=\"69\" y2=\"49.5\" stroke=\"#334155\" stroke-width=\"2\" stroke-linecap=\"round\"/>\n  <line x1=\"76\" y1=\"40\" x2=\"76\" y2=\"49.5\" stroke=\"#334155\" stroke-width=\"2\" stroke-linecap=\"round\"/>\n  <line x1=\"81\" y1=\"39.5\" x2=\"81\" y2=\"49.5\" stroke=\"#334155\" stroke-width=\"2\" stroke-linecap=\"round\"/>\n</svg>",
    "1-1": "<svg viewBox=\"0 0 100 60\" xmlns=\"http://www.w3.org/2000/svg\">\n  <rect x=\"2\" y=\"2\" width=\"96\" height=\"56\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1\"/>\n  \n  <rect x=\"7\" y=\"8\" width=\"54\" height=\"20\" rx=\"3\" fill=\"#fef3c7\" stroke=\"#f59e0b\" stroke-width=\"1\"/>\n  \n  <circle cx=\"17\" cy=\"15\" r=\"3.5\" fill=\"#fbbf24\" stroke=\"#b45309\" stroke-width=\"0.9\"/>\n  <line x1=\"15.5\" y1=\"19\" x2=\"15.5\" y2=\"25\" stroke=\"#ea580c\" stroke-width=\"1.6\" stroke-linecap=\"round\"/>\n  <line x1=\"18.5\" y1=\"19\" x2=\"18.5\" y2=\"25\" stroke=\"#ea580c\" stroke-width=\"1.6\" stroke-linecap=\"round\"/>\n  \n  <circle cx=\"34\" cy=\"15\" r=\"3.5\" fill=\"#fbbf24\" stroke=\"#b45309\" stroke-width=\"0.9\"/>\n  <line x1=\"32.5\" y1=\"19\" x2=\"32.5\" y2=\"25\" stroke=\"#ea580c\" stroke-width=\"1.6\" stroke-linecap=\"round\"/>\n  <line x1=\"35.5\" y1=\"19\" x2=\"35.5\" y2=\"25\" stroke=\"#ea580c\" stroke-width=\"1.6\" stroke-linecap=\"round\"/>\n  \n  <circle cx=\"51\" cy=\"15\" r=\"3.5\" fill=\"#fbbf24\" stroke=\"#b45309\" stroke-width=\"0.9\"/>\n  <line x1=\"49.5\" y1=\"19\" x2=\"49.5\" y2=\"25\" stroke=\"#ea580c\" stroke-width=\"1.6\" stroke-linecap=\"round\"/>\n  <line x1=\"52.5\" y1=\"19\" x2=\"52.5\" y2=\"25\" stroke=\"#ea580c\" stroke-width=\"1.6\" stroke-linecap=\"round\"/>\n  \n  <rect x=\"7\" y=\"33\" width=\"54\" height=\"20\" rx=\"3\" fill=\"#e2e8f0\" stroke=\"#64748b\" stroke-width=\"1\"/>\n  \n  <ellipse cx=\"21\" cy=\"40\" rx=\"6.5\" ry=\"3.3\" fill=\"#cbd5e1\" stroke=\"#475569\" stroke-width=\"0.9\"/>\n  <line x1=\"16.5\" y1=\"43.8\" x2=\"16.5\" y2=\"50\" stroke=\"#334155\" stroke-width=\"1.6\" stroke-linecap=\"round\"/>\n  <line x1=\"19.5\" y1=\"43.8\" x2=\"19.5\" y2=\"50\" stroke=\"#334155\" stroke-width=\"1.6\" stroke-linecap=\"round\"/>\n  <line x1=\"22.5\" y1=\"43.8\" x2=\"22.5\" y2=\"50\" stroke=\"#334155\" stroke-width=\"1.6\" stroke-linecap=\"round\"/>\n  <line x1=\"25.5\" y1=\"43.8\" x2=\"25.5\" y2=\"50\" stroke=\"#334155\" stroke-width=\"1.6\" stroke-linecap=\"round\"/>\n  \n  <ellipse cx=\"47\" cy=\"40\" rx=\"6.5\" ry=\"3.3\" fill=\"#cbd5e1\" stroke=\"#475569\" stroke-width=\"0.9\"/>\n  <line x1=\"42.5\" y1=\"43.8\" x2=\"42.5\" y2=\"50\" stroke=\"#334155\" stroke-width=\"1.6\" stroke-linecap=\"round\"/>\n  <line x1=\"45.5\" y1=\"43.8\" x2=\"45.5\" y2=\"50\" stroke=\"#334155\" stroke-width=\"1.6\" stroke-linecap=\"round\"/>\n  <line x1=\"48.5\" y1=\"43.8\" x2=\"48.5\" y2=\"50\" stroke=\"#334155\" stroke-width=\"1.6\" stroke-linecap=\"round\"/>\n  <line x1=\"51.5\" y1=\"43.8\" x2=\"51.5\" y2=\"50\" stroke=\"#334155\" stroke-width=\"1.6\" stroke-linecap=\"round\"/>\n  \n  <rect x=\"66\" y=\"8\" width=\"27\" height=\"45\" rx=\"3\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"1\"/>\n  \n  <circle cx=\"72\" cy=\"15\" r=\"2.1\" fill=\"#ea580c\"/>\n  <circle cx=\"79.5\" cy=\"15\" r=\"2.1\" fill=\"#ea580c\"/>\n  <circle cx=\"87\" cy=\"15\" r=\"2.1\" fill=\"#ea580c\"/>\n  <circle cx=\"72\" cy=\"22\" r=\"2.1\" fill=\"#ea580c\"/>\n  <circle cx=\"79.5\" cy=\"22\" r=\"2.1\" fill=\"#ea580c\"/>\n  <circle cx=\"87\" cy=\"22\" r=\"2.1\" fill=\"#ea580c\"/>\n  <line x1=\"69\" y1=\"28.5\" x2=\"90\" y2=\"28.5\" stroke=\"#cbd5e1\" stroke-width=\"1\"/>\n  \n  <circle cx=\"70.5\" cy=\"35.5\" r=\"1.9\" fill=\"#334155\"/>\n  <circle cx=\"76.5\" cy=\"35.5\" r=\"1.9\" fill=\"#334155\"/>\n  <circle cx=\"82.5\" cy=\"35.5\" r=\"1.9\" fill=\"#334155\"/>\n  <circle cx=\"88.5\" cy=\"35.5\" r=\"1.9\" fill=\"#334155\"/>\n  <circle cx=\"70.5\" cy=\"43.5\" r=\"1.9\" fill=\"#334155\"/>\n  <circle cx=\"76.5\" cy=\"43.5\" r=\"1.9\" fill=\"#334155\"/>\n  <circle cx=\"82.5\" cy=\"43.5\" r=\"1.9\" fill=\"#334155\"/>\n  <circle cx=\"88.5\" cy=\"43.5\" r=\"1.9\" fill=\"#334155\"/>\n</svg>"
  }
},
{
  "id": "s94",
  "grade": 3,
  "course": "cross",
  "title": {
    "vi": "Gấp hình lá theo gân giữa có luôn khít nhau không?",
    "en": "Does folding a leaf along its midrib always match evenly?"
  },
  "rows": [
    [
      {
        "lesson": "s3-plant-parts",
        "tone": "mint",
        "label": {
          "vi": "Gấp chiếc lá theo gân giữa có khít?",
          "en": "Does folding a leaf along its midrib match?"
        },
        "badge": {
          "vi": "Lá đều mẫu và lá khuyết",
          "en": "Ideal leaf vs notched leaf"
        }
      }
    ],
    [
      {
        "lesson": "s3-plant-parts",
        "tone": "blue",
        "label": {
          "vi": "Phiến lá có gân giữa nâng đỡ lá",
          "en": "The leaf blade has a midrib for support"
        },
        "badge": {
          "vi": "Gân lá là bộ phận thật",
          "en": "Midrib is a real plant part"
        }
      },
      {
        "lesson": "m3-symmetry",
        "tone": "gold",
        "label": {
          "vi": "Trục đối xứng chia hai nửa gấp khít",
          "en": "A line of symmetry folds two halves evenly"
        },
        "badge": {
          "vi": "Cặp điểm cách trục bằng nhau",
          "en": "Paired points sit equally far"
        }
      }
    ],
    [
      {
        "lesson": "s3-plant-parts",
        "tone": "peach",
        "label": {
          "vi": "Lá bị khuyết một bên không còn đều",
          "en": "A leaf notched on one side is uneven"
        },
        "badge": {
          "vi": "Hai bên phiến lá lệch nhau",
          "en": "Two sides of the blade differ"
        }
      },
      {
        "lesson": "m3-symmetry",
        "tone": "violet",
        "label": {
          "vi": "Đo cặp điểm đối xứng qua đường gấp",
          "en": "Measure paired points across the fold line"
        },
        "badge": {
          "vi": "Mọi cặp đều phải khít",
          "en": "All pairs must match"
        }
      }
    ],
    [
      {
        "lesson": "m3-symmetry",
        "tone": "mint",
        "label": {
          "vi": "Gân giữa chỉ là trục khi hai nửa khít",
          "en": "The midrib is an axis only if halves match"
        },
        "badge": {
          "vi": "Đo hai bên, không kết luận vội",
          "en": "Measure both sides before deciding"
        }
      }
    ]
  ],
  "captions": [
    [
      {
        "vi": "Gân giữa là bộ phận thật của lá",
        "en": "The midrib is a real part of the leaf"
      },
      {
        "vi": "Trục đối xứng là đường hình học chính xác",
        "en": "An axis of symmetry is an exact geometric line"
      }
    ],
    [
      {
        "vi": "Sâu ăn hay rách làm một bên hụt",
        "en": "Insect bites or tears make one side shorter"
      },
      {
        "vi": "Đo khoảng cách từng cặp điểm tới trục",
        "en": "Measure each point pair's distance to the fold"
      }
    ],
    [
      {
        "vi": "Lá hình mẫu đều hai bên nên gấp khít",
        "en": "The ideal leaf is even and folds cleanly"
      },
      {
        "vi": "Lá khuyết một bên có cặp điểm lệch",
        "en": "The notched leaf has mismatched point pairs"
      }
    ]
  ],
  "note": {
    "vi": "Gân giữa là một phần thật của lá. Để là trục đối xứng, đường gấp phải làm cả hai nửa hình chồng khít.",
    "en": "The midrib is part of a leaf. For a line of symmetry, the two halves must match completely when folded."
  },
  "check": {
    "question": {
      "vi": "Cùng một hàng, mép trái cách gân 4 ô, mép phải cách 2 ô. Gấp theo gân có khít không?",
      "en": "At one row the edges are 4 and 2 squares from the midrib. Will they match when folded?"
    },
    "choices": [
      {
        "vi": "Không khít",
        "en": "No"
      },
      {
        "vi": "Khít",
        "en": "Yes"
      }
    ],
    "correct": 0,
    "why": {
      "vi": "Hai mép lệch nhau 4 − 2 = 2 ô. Chỉ một chỗ lệch đã đủ để biết hai nửa không khít.",
      "en": "The edges differ by 4 − 2 = 2 squares. One mismatch rules out symmetry."
    }
  },
  "art": {
    "1-0": "<svg viewBox=\"0 0 100 60\" xmlns=\"http://www.w3.org/2000/svg\">\n  <rect x=\"2\" y=\"2\" width=\"96\" height=\"56\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1\"/>\n  <line x1=\"50\" y1=\"6\" x2=\"50\" y2=\"54\" stroke=\"#cbd5e1\" stroke-width=\"1.1\" stroke-dasharray=\"3 2\"/>\n  \n  <path d=\"M 25,10 Q 41,22 39,36 Q 35,46 25,48 Q 15,46 11,36 Q 9,22 25,10 Z\" fill=\"#86efac\" stroke=\"#15803d\" stroke-width=\"1.3\"/>\n  \n  <line x1=\"25\" y1=\"48\" x2=\"25\" y2=\"54\" stroke=\"#15803d\" stroke-width=\"1.6\" stroke-linecap=\"round\"/>\n  \n  <line x1=\"25\" y1=\"22\" x2=\"17\" y2=\"19\" stroke=\"#16a34a\" stroke-width=\"0.9\"/>\n  <line x1=\"25\" y1=\"22\" x2=\"33\" y2=\"19\" stroke=\"#16a34a\" stroke-width=\"0.9\"/>\n  <line x1=\"25\" y1=\"32\" x2=\"14\" y2=\"28\" stroke=\"#16a34a\" stroke-width=\"0.9\"/>\n  <line x1=\"25\" y1=\"32\" x2=\"36\" y2=\"28\" stroke=\"#16a34a\" stroke-width=\"0.9\"/>\n  <line x1=\"25\" y1=\"41\" x2=\"16\" y2=\"38\" stroke=\"#16a34a\" stroke-width=\"0.9\"/>\n  <line x1=\"25\" y1=\"41\" x2=\"34\" y2=\"38\" stroke=\"#16a34a\" stroke-width=\"0.9\"/>\n  \n  <line x1=\"25\" y1=\"6\" x2=\"25\" y2=\"52\" stroke=\"#dc2626\" stroke-width=\"1.2\" stroke-dasharray=\"2.5 1.8\"/>\n  \n  <path d=\"M 75,10 Q 91,22 89,29 L 81,32 L 81,37 L 88,40 Q 84,46 75,48 Q 65,46 61,36 Q 59,22 75,10 Z\" fill=\"#86efac\" stroke=\"#15803d\" stroke-width=\"1.3\" stroke-linejoin=\"round\"/>\n  \n  <path d=\"M 89,29 Q 90,35 88,40\" fill=\"none\" stroke=\"#ea580c\" stroke-width=\"1.1\" stroke-dasharray=\"2 1.5\"/>\n  \n  <line x1=\"75\" y1=\"48\" x2=\"75\" y2=\"54\" stroke=\"#15803d\" stroke-width=\"1.6\" stroke-linecap=\"round\"/>\n  \n  <line x1=\"75\" y1=\"6\" x2=\"75\" y2=\"52\" stroke=\"#dc2626\" stroke-width=\"1.2\" stroke-dasharray=\"2.5 1.8\"/>\n</svg>",
    "1-1": "<svg viewBox=\"0 0 100 60\" xmlns=\"http://www.w3.org/2000/svg\">\n  <rect x=\"2\" y=\"2\" width=\"96\" height=\"56\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1\"/>\n  \n  <line x1=\"15\" y1=\"6\" x2=\"15\" y2=\"54\" stroke=\"#e2e8f0\" stroke-width=\"0.6\"/>\n  <line x1=\"35\" y1=\"6\" x2=\"35\" y2=\"54\" stroke=\"#e2e8f0\" stroke-width=\"0.6\"/>\n  <line x1=\"65\" y1=\"6\" x2=\"65\" y2=\"54\" stroke=\"#e2e8f0\" stroke-width=\"0.6\"/>\n  <line x1=\"85\" y1=\"6\" x2=\"85\" y2=\"54\" stroke=\"#e2e8f0\" stroke-width=\"0.6\"/>\n  <line x1=\"6\" y1=\"22\" x2=\"94\" y2=\"22\" stroke=\"#e2e8f0\" stroke-width=\"0.6\"/>\n  <line x1=\"6\" y1=\"35\" x2=\"94\" y2=\"35\" stroke=\"#e2e8f0\" stroke-width=\"0.6\"/>\n  <line x1=\"50\" y1=\"6\" x2=\"50\" y2=\"54\" stroke=\"#cbd5e1\" stroke-width=\"1.1\" stroke-dasharray=\"3 2\"/>\n  \n  <path d=\"M 25,10 Q 41,22 39,36 Q 35,46 25,48 Q 15,46 11,36 Q 9,22 25,10 Z\" fill=\"#dcfce7\" stroke=\"#16a34a\" stroke-width=\"1\"/>\n  <line x1=\"25\" y1=\"6\" x2=\"25\" y2=\"54\" stroke=\"#dc2626\" stroke-width=\"1.3\" stroke-dasharray=\"2.5 1.8\"/>\n  \n  <line x1=\"13\" y1=\"22\" x2=\"37\" y2=\"22\" stroke=\"#15803d\" stroke-width=\"1.6\"/>\n  <circle cx=\"13\" cy=\"22\" r=\"2\" fill=\"#15803d\"/>\n  <circle cx=\"37\" cy=\"22\" r=\"2\" fill=\"#15803d\"/>\n  \n  <line x1=\"11\" y1=\"35\" x2=\"39\" y2=\"35\" stroke=\"#15803d\" stroke-width=\"1.6\"/>\n  <circle cx=\"11\" cy=\"35\" r=\"2\" fill=\"#15803d\"/>\n  <circle cx=\"39\" cy=\"35\" r=\"2\" fill=\"#15803d\"/>\n  \n  <path d=\"M 75,10 Q 91,22 89,29 L 81,32 L 81,37 L 88,40 Q 84,46 75,48 Q 65,46 61,36 Q 59,22 75,10 Z\" fill=\"#dcfce7\" stroke=\"#16a34a\" stroke-width=\"1\"/>\n  <line x1=\"75\" y1=\"6\" x2=\"75\" y2=\"54\" stroke=\"#dc2626\" stroke-width=\"1.3\" stroke-dasharray=\"2.5 1.8\"/>\n  \n  <line x1=\"63\" y1=\"22\" x2=\"87\" y2=\"22\" stroke=\"#15803d\" stroke-width=\"1.6\"/>\n  <circle cx=\"63\" cy=\"22\" r=\"2\" fill=\"#15803d\"/>\n  <circle cx=\"87\" cy=\"22\" r=\"2\" fill=\"#15803d\"/>\n  \n  <line x1=\"61\" y1=\"35\" x2=\"75\" y2=\"35\" stroke=\"#2563eb\" stroke-width=\"1.8\"/>\n  <line x1=\"75\" y1=\"35\" x2=\"81\" y2=\"35\" stroke=\"#ea580c\" stroke-width=\"1.8\"/>\n  <circle cx=\"61\" cy=\"35\" r=\"2\" fill=\"#2563eb\"/>\n  <circle cx=\"81\" cy=\"35\" r=\"2\" fill=\"#ea580c\"/>\n</svg>"
  }
},
{
  "id": "s95",
  "grade": 7,
  "course": "cross",
  "title": {
    "vi": "Kim la bàn gần nam châm lệch bao nhiêu so với ban đầu?",
    "en": "How much does a compass needle deflect near a magnet?"
  },
  "rows": [
    [
      {
        "lesson": "p7-magnet",
        "tone": "blue",
        "label": {
          "vi": "Đưa nam châm lại gần, kim la bàn lệch bao nhiêu?",
          "en": "Near a magnet, how far does a compass needle turn?"
        },
        "badge": {
          "vi": "So hướng trước và sau",
          "en": "Compare before and after"
        }
      }
    ],
    [
      {
        "lesson": "p7-magnet",
        "tone": "peach",
        "label": {
          "vi": "Nam châm tác dụng lực từ làm kim la bàn xoay",
          "en": "Magnetic force turns the needle away from north"
        },
        "badge": {
          "vi": "Lệch khỏi hướng Bắc ban đầu",
          "en": "Deflected from initial north"
        }
      },
      {
        "lesson": "m7-angles",
        "tone": "gold",
        "label": {
          "vi": "Đặt tâm thước trùng trục kim, đọc góc nhỏ hai hướng",
          "en": "Align protractor center to read the smaller angle"
        },
        "badge": {
          "vi": "Lệch 35°, không lấy 325°",
          "en": "35° deflection, not 325°"
        }
      }
    ],
    [
      {
        "lesson": "p7-magnet",
        "tone": "mint",
        "label": {
          "vi": "Góc lệch phụ thuộc khoảng cách, không suy ngay độ mạnh",
          "en": "Deflection depends on distance, not magnet strength alone"
        },
        "badge": {
          "vi": "Không suy độ mạnh từ góc",
          "en": "Do not infer strength from angle"
        }
      },
      {
        "lesson": "m7-angles",
        "tone": "violet",
        "label": {
          "vi": "So hai hướng và chọn góc nhỏ hơn",
          "en": "Compare the directions and choose the smaller angle"
        },
        "badge": {
          "vi": "Đo từ cùng một mốc",
          "en": "Use the same reference"
        }
      }
    ],
    [
      {
        "lesson": "m7-angles",
        "tone": "mint",
        "label": {
          "vi": "Độ lệch kim đo bằng góc nhỏ giữa hai hướng cùng mốc",
          "en": "Needle deflection is the smaller angle on one reference"
        },
        "badge": {
          "vi": "Cùng tâm, cùng mốc, lấy góc nhỏ",
          "en": "Same center, same zero, smaller angle"
        }
      }
    ]
  ],
  "captions": [
    [
      {
        "vi": "Từ trường nam châm làm kim đổi hướng so với ban đầu",
        "en": "The magnet's field shifts the needle from its start"
      },
      {
        "vi": "Góc tạo bởi hai tia hướng đo tại cùng trục quay",
        "en": "Measure the angle between both direction rays at the pivot"
      }
    ],
    [
      {
        "vi": "Đặt nam châm gần hay xa làm góc lệch thay đổi",
        "en": "Moving the magnet closer or farther changes the deflection"
      },
      {
        "vi": "Đọc cùng vòng chia trên thước rồi trừ hai số đo",
        "en": "Read both rays on the same scale and subtract"
      }
    ],
    [
      {
        "vi": "Góc lệch chỉ mô tả độ xoay, chưa đo độ mạnh",
        "en": "The angle describes turning, not absolute magnet strength"
      },
      {
        "vi": "Nếu hiệu vượt 180°, lấy 360° trừ hiệu",
        "en": "If the difference exceeds 180°, subtract it from 360°"
      }
    ]
  ],
  "note": {
    "vi": "Số đo góc lệch (35° hay 45°) là ví dụ minh hoạ khi giữ thước đo góc cố định cùng tâm trục kim và cùng mốc 0°. Không suy trực tiếp độ mạnh của nam châm chỉ từ góc lệch của kim la bàn, vì góc lệch còn phụ thuộc khoảng cách, hướng đặt nam châm và từ trường xung quanh.",
    "en": "The deflection angles (35° or 45°) are sample readings with a fixed protractor sharing the needle's pivot and 0° reference. Do not infer magnet strength solely from deflection angle, since distance, orientation, and nearby fields also affect it."
  },
  "check": {
    "question": {
      "vi": "Trên cùng một vòng chia, kim đổi từ 350° sang 20°. Góc nhỏ giữa hai hướng là bao nhiêu?",
      "en": "On the same scale, the needle moves from 350° to 20°. What is the smaller angle?"
    },
    "choices": [
      {
        "vi": "30°",
        "en": "30°"
      },
      {
        "vi": "330°",
        "en": "330°"
      }
    ],
    "correct": 0,
    "why": {
      "vi": "Từ 350° đến 360° là 10°. Qua vạch 0° đi thêm 20°, được 30°. Góc này chưa cho biết độ mạnh của nam châm.",
      "en": "From 350° to 360° is 10°. Add 20° past zero to get 30°. This angle alone does not measure magnet strength."
    }
  },
  "art": {
    "1-0": "<svg viewBox=\"0 0 100 60\" xmlns=\"http://www.w3.org/2000/svg\">\n  <rect x=\"2\" y=\"2\" width=\"96\" height=\"56\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1\"/>\n  \n  <circle cx=\"35\" cy=\"30\" r=\"20\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n  <circle cx=\"35\" cy=\"30\" r=\"17.5\" fill=\"none\" stroke=\"#e2e8f0\" stroke-width=\"0.8\"/>\n  \n  <line x1=\"35\" y1=\"11\" x2=\"35\" y2=\"49\" stroke=\"#94a3b8\" stroke-width=\"1.1\" stroke-dasharray=\"2.5 2\"/>\n  <line x1=\"16\" y1=\"30\" x2=\"54\" y2=\"30\" stroke=\"#e2e8f0\" stroke-width=\"0.8\"/>\n  \n  \n  <path d=\"M 35,19 A 11,11 0 0 1 41.3,21\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"1.6\"/>\n  \n  <polygon points=\"44.2,16.9 37.5,31.7 32.5,28.3\" fill=\"#dc2626\"/>\n  <polygon points=\"25.8,43.1 32.5,28.3 37.5,31.7\" fill=\"#2563eb\"/>\n  <circle cx=\"35\" cy=\"30\" r=\"2\" fill=\"#1e293b\"/>\n  \n  <rect x=\"66\" y=\"23\" width=\"13\" height=\"12\" rx=\"1\" fill=\"#ef4444\" stroke=\"#991b1b\" stroke-width=\"1.1\"/>\n  <rect x=\"79\" y=\"23\" width=\"13\" height=\"12\" rx=\"1\" fill=\"#3b82f6\" stroke=\"#1e40af\" stroke-width=\"1.1\"/>\n  \n  <path d=\"M 64,25 Q 57,23 51,25\" fill=\"none\" stroke=\"#94a3b8\" stroke-width=\"0.9\" stroke-dasharray=\"2 1.5\"/>\n  <path d=\"M 64,33 Q 57,35 51,33\" fill=\"none\" stroke=\"#94a3b8\" stroke-width=\"0.9\" stroke-dasharray=\"2 1.5\"/>\n</svg>",
    "1-1": "<svg viewBox=\"0 0 100 60\" xmlns=\"http://www.w3.org/2000/svg\">\n  <rect x=\"2\" y=\"2\" width=\"96\" height=\"56\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1\"/>\n  \n  <path d=\"M 16,48 A 34,34 0 0 1 84,48 Z\" fill=\"#eff6ff\" stroke=\"#3b82f6\" stroke-width=\"1.2\"/>\n  \n  <line x1=\"50\" y1=\"14\" x2=\"50\" y2=\"18\" stroke=\"#1e293b\" stroke-width=\"1.2\"/>\n  <line x1=\"67\" y1=\"18.6\" x2=\"65\" y2=\"22\" stroke=\"#64748b\" stroke-width=\"0.9\"/>\n  <line x1=\"79.4\" y1=\"31\" x2=\"76\" y2=\"33\" stroke=\"#64748b\" stroke-width=\"0.9\"/>\n  <line x1=\"33\" y1=\"18.6\" x2=\"35\" y2=\"22\" stroke=\"#64748b\" stroke-width=\"0.9\"/>\n  <line x1=\"20.6\" y1=\"31\" x2=\"24\" y2=\"33\" stroke=\"#64748b\" stroke-width=\"0.9\"/>\n  \n  <line x1=\"50\" y1=\"48\" x2=\"50\" y2=\"10\" stroke=\"#475569\" stroke-width=\"1.8\" stroke-dasharray=\"3 2\"/>\n  <polygon points=\"50,8 48,12 52,12\" fill=\"#475569\"/>\n  \n  <line x1=\"50\" y1=\"48\" x2=\"70.7\" y2=\"18.5\" stroke=\"#dc2626\" stroke-width=\"2\" stroke-linecap=\"round\"/>\n  <polygon points=\"71.8,16.9 67.8,18.7 71.1,21\" fill=\"#dc2626\"/>\n  \n  <path d=\"M 50,30 A 18,18 0 0 1 60.3,33.3\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"2.2\"/>\n  \n  <circle cx=\"50\" cy=\"48\" r=\"2.4\" fill=\"#1e293b\"/>\n</svg>"
  }
}
];
