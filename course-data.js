// PRONTO! v5 — Structured 6-Unit Curriculum (30 Guided Steps)
const COURSE_UNITS = [
  {
    "id": "u1",
    "num": 1,
    "title": "Unitatea 1",
    "subtitle": "Bază, saluturi și timp",
    "level": "A1",
    "tip": "În italiană, H la început de cuvânt (ho, hai, hotel) este întotdeauna mut.",
    "nodes": [
      {
        "id": "u1_n1",
        "type": "lesson",
        "title": "Saluturi esențiale",
        "cat": "Bază",
        "wordIds": [
          "b01",
          "b02",
          "b03",
          "b04",
          "b05",
          "b07",
          "b08",
          "b09"
        ],
        "mins": 3
      },
      {
        "id": "u1_n2",
        "type": "lesson",
        "title": "Prezentări & politețe",
        "cat": "Bază",
        "wordIds": [
          "b10",
          "b11",
          "b12",
          "b13",
          "b14",
          "b15",
          "b17",
          "b18"
        ],
        "mins": 3
      },
      {
        "id": "u1_n3",
        "type": "story",
        "title": "Poveste: Un caffè a Roma",
        "storyId": "st1",
        "mins": 4
      },
      {
        "id": "u1_n4",
        "type": "lesson",
        "title": "Timp & Numere",
        "cat": "Timp",
        "wordIds": [
          "n01",
          "n02",
          "n03",
          "n04",
          "n05",
          "n09",
          "n13",
          "n14"
        ],
        "mins": 3
      },
      {
        "id": "u1_n5",
        "type": "checkpoint",
        "title": "Recapitulare Unitatea 1",
        "cats": [
          "Bază",
          "Timp"
        ],
        "level": "A1",
        "mins": 4
      }
    ]
  },
  {
    "id": "u2",
    "num": 2,
    "title": "Unitatea 2",
    "subtitle": "Mâncare, cafenea și casă",
    "level": "A1",
    "tip": "Articolul hotărât: il (consoană), lo (s+consoană / z), la (feminin), l' (vocală).",
    "nodes": [
      {
        "id": "u2_n1",
        "type": "lesson",
        "title": "La micul dejun & bar",
        "cat": "Mâncare",
        "wordIds": [
          "m01",
          "m02",
          "m03",
          "m04",
          "m16",
          "m17",
          "m08",
          "m09"
        ],
        "mins": 3
      },
      {
        "id": "u2_n2",
        "type": "chat",
        "title": "Dialog: La cafenea",
        "chatId": "rp_bar",
        "mins": 3
      },
      {
        "id": "u2_n3",
        "type": "lesson",
        "title": "La restaurant",
        "cat": "Mâncare",
        "wordIds": [
          "m05",
          "m06",
          "m07",
          "m10",
          "m11",
          "m14",
          "m15",
          "m24"
        ],
        "mins": 3
      },
      {
        "id": "u2_n4",
        "type": "lesson",
        "title": "Casă & rutină zilnică",
        "cat": "Casă",
        "wordIds": [
          "h01",
          "h02",
          "h03",
          "h04",
          "h06",
          "h09",
          "h13",
          "h14"
        ],
        "mins": 3
      },
      {
        "id": "u2_n5",
        "type": "checkpoint",
        "title": "Recapitulare Unitatea 2",
        "cats": [
          "Mâncare",
          "Casă"
        ],
        "level": "A1",
        "mins": 4
      }
    ]
  },
  {
    "id": "u3",
    "num": 3,
    "title": "Unitatea 3",
    "subtitle": "Călătorie, orientare și natură",
    "level": "A1–A2",
    "tip": "Prepozițiile se lipesc de articol: a + la = alla, in + lo = nello, da + il = dal.",
    "nodes": [
      {
        "id": "u3_n1",
        "type": "lesson",
        "title": "Gara & Trenul",
        "cat": "Călătorie",
        "wordIds": [
          "t01",
          "t02",
          "t03",
          "t14",
          "t15",
          "t17",
          "t19",
          "t21"
        ],
        "mins": 3
      },
      {
        "id": "u3_n2",
        "type": "chat",
        "title": "Dialog: În gară",
        "chatId": "rp_station",
        "mins": 3
      },
      {
        "id": "u3_n3",
        "type": "lesson",
        "title": "Direcții în oraș",
        "cat": "Călătorie",
        "wordIds": [
          "t05",
          "t06",
          "t07",
          "t08",
          "t09",
          "t10",
          "t12",
          "t16"
        ],
        "mins": 3
      },
      {
        "id": "u3_n4",
        "type": "lesson",
        "title": "Natură & Munte",
        "cat": "Natură",
        "wordIds": [
          "g01",
          "g02",
          "g03",
          "g05",
          "g08",
          "g11",
          "g17",
          "g18"
        ],
        "mins": 3
      },
      {
        "id": "u3_n5",
        "type": "story",
        "title": "Poveste: Sulla vetta all'alba",
        "storyId": "st6",
        "mins": 4
      }
    ]
  },
  {
    "id": "u4",
    "num": 4,
    "title": "Unitatea 4",
    "subtitle": "Verbe esențiale, oameni și școală",
    "level": "A2",
    "tip": "Verbele de mișcare (andare, venire, uscire) folosesc auxiliarul ESSERE la trecut.",
    "nodes": [
      {
        "id": "u4_n1",
        "type": "lesson",
        "title": "Verbe fundamentale",
        "cat": "Verbe",
        "wordIds": [
          "v01",
          "v02",
          "v03",
          "v04",
          "v05",
          "v06",
          "v07",
          "v08"
        ],
        "mins": 4
      },
      {
        "id": "u4_n2",
        "type": "lesson",
        "title": "Acțiuni & studiu",
        "cat": "Verbe",
        "wordIds": [
          "v10",
          "v13",
          "v16",
          "v17",
          "v19",
          "v22",
          "v25",
          "v26"
        ],
        "mins": 4
      },
      {
        "id": "u4_n3",
        "type": "lesson",
        "title": "Școală, logică & știință",
        "cat": "Școală",
        "wordIds": [
          "e02",
          "e03",
          "e04",
          "e06",
          "e07",
          "e12",
          "e17",
          "e19"
        ],
        "mins": 3
      },
      {
        "id": "u4_n4",
        "type": "story",
        "title": "Poveste: Una partita a scacchi",
        "storyId": "st7",
        "mins": 4
      },
      {
        "id": "u4_n5",
        "type": "checkpoint",
        "title": "Recapitulare Unitatea 4",
        "cats": [
          "Verbe",
          "Școală",
          "Oameni"
        ],
        "level": "A2",
        "mins": 5
      }
    ]
  },
  {
    "id": "u5",
    "num": 5,
    "title": "Unitatea 5",
    "subtitle": "Conversație naturală și Slang",
    "level": "A2–B1",
    "tip": "Expresii ca 'boh', 'dai', 'figurati' și 'ci sta' sunt cheia italienei vorbite zilnic.",
    "nodes": [
      {
        "id": "u5_n1",
        "type": "lesson",
        "title": "Dialog fluid",
        "cat": "Conversație",
        "wordIds": [
          "c01",
          "c02",
          "c05",
          "c06",
          "c10",
          "c12",
          "c20",
          "c21"
        ],
        "mins": 3
      },
      {
        "id": "u5_n2",
        "type": "story",
        "title": "Poveste: Pomeriggio a Venezia",
        "storyId": "st4",
        "mins": 4
      },
      {
        "id": "u5_n3",
        "type": "lesson",
        "title": "Italiană reală (Slang)",
        "cat": "Slang",
        "wordIds": [
          "s01",
          "s02",
          "s03",
          "s04",
          "s05",
          "s07",
          "s08",
          "s10"
        ],
        "mins": 3
      },
      {
        "id": "u5_n4",
        "type": "chat",
        "title": "Dialog: Check-in la Hotel",
        "chatId": "rp_hotel",
        "mins": 3
      },
      {
        "id": "u5_n5",
        "type": "checkpoint",
        "title": "Recapitulare Unitatea 5",
        "cats": [
          "Conversație",
          "Slang"
        ],
        "level": "B1",
        "mins": 5
      }
    ]
  },
  {
    "id": "u6",
    "num": 6,
    "title": "Unitatea 6",
    "subtitle": "Falsi Amici, practic & conectori B1",
    "level": "B1",
    "tip": "Atenție la capcane: salire = a urca, guardare = a privi, negozio = magazin, officina = atelier.",
    "nodes": [
      {
        "id": "u6_n1",
        "type": "lesson",
        "title": "Falsi Amici — Capcane #1",
        "cat": "Falsi Amici",
        "wordIds": [
          "f01",
          "f02",
          "f03",
          "f04",
          "f05",
          "f06",
          "f07",
          "f08"
        ],
        "mins": 4
      },
      {
        "id": "u6_n2",
        "type": "lesson",
        "title": "Falsi Amici — Capcane #2",
        "cat": "Falsi Amici",
        "wordIds": [
          "f09",
          "f11",
          "f12",
          "f13",
          "f14",
          "f15",
          "f17",
          "f20"
        ],
        "mins": 4
      },
      {
        "id": "u6_n3",
        "type": "lesson",
        "title": "Conectori & Expresii B1",
        "cat": "Expresii",
        "wordIds": [
          "x01",
          "x02",
          "x03",
          "x04",
          "x05",
          "x08",
          "x11",
          "x12"
        ],
        "mins": 4
      },
      {
        "id": "u6_n4",
        "type": "story",
        "title": "Poveste: Senza distrazioni",
        "storyId": "st8",
        "mins": 4
      },
      {
        "id": "u6_n5",
        "type": "checkpoint",
        "title": "Evaluare Finală B1",
        "cats": [
          "Falsi Amici",
          "Expresii",
          "Practic"
        ],
        "level": "B1",
        "mins": 6
      }
    ]
  }
];
