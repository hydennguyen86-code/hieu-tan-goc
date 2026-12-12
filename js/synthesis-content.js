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
}
];
