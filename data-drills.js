// PRONTO! v5 — Verbs (16), Sentence Builders (28), Cloze (28) & Dictation (24)
const VERB_DOJO_PRONOUNS = ['io', 'tu', 'lui / lei', 'noi', 'voi', 'loro'];
const VERB_DOJO_DATA = [
  {
    "inf": "essere",
    "ro": "a fi",
    "irregular": true,
    "note": "Verb auxiliar fundamental. Participiu trecut: stato (cu essere!).",
    "tenses": {
      "Presente": [
        "sono",
        "sei",
        "è",
        "siamo",
        "siete",
        "sono"
      ],
      "Passato Prossimo": [
        "sono stato",
        "sei stato",
        "è stato",
        "siamo stati",
        "siete stati",
        "sono stati"
      ],
      "Imperfetto": [
        "ero",
        "eri",
        "era",
        "eravamo",
        "eravate",
        "erano"
      ],
      "Futuro": [
        "sarò",
        "sarai",
        "sarà",
        "saremo",
        "sarete",
        "saranno"
      ]
    }
  },
  {
    "inf": "avere",
    "ro": "a avea",
    "irregular": true,
    "note": "H-ul la ho, hai, ha, hanno este complet mut!",
    "tenses": {
      "Presente": [
        "ho",
        "hai",
        "ha",
        "abbiamo",
        "avete",
        "hanno"
      ],
      "Passato Prossimo": [
        "ho avuto",
        "hai avuto",
        "ha avuto",
        "abbiamo avuto",
        "avete avuto",
        "hanno avuto"
      ],
      "Imperfetto": [
        "avevo",
        "avevi",
        "aveva",
        "avevamo",
        "avevate",
        "avevano"
      ],
      "Futuro": [
        "avrò",
        "avrai",
        "avrà",
        "avremo",
        "avrete",
        "avranno"
      ]
    }
  },
  {
    "inf": "fare",
    "ro": "a face",
    "irregular": true,
    "note": "Foarte neregulat la prezent (faccio, fai...) și participiu (fatto).",
    "tenses": {
      "Presente": [
        "faccio",
        "fai",
        "fa",
        "facciamo",
        "fate",
        "fanno"
      ],
      "Passato Prossimo": [
        "ho fatto",
        "hai fatto",
        "ha fatto",
        "abbiamo fatto",
        "avete fatto",
        "hanno fatto"
      ],
      "Imperfetto": [
        "facevo",
        "facevi",
        "faceva",
        "facevamo",
        "facevate",
        "facevano"
      ],
      "Futuro": [
        "farò",
        "farai",
        "farà",
        "faremo",
        "farete",
        "faranno"
      ]
    }
  },
  {
    "inf": "andare",
    "ro": "a merge",
    "irregular": true,
    "note": "Verb de mișcare → folosește auxiliarul ESSERE la Passato Prossimo!",
    "tenses": {
      "Presente": [
        "vado",
        "vai",
        "va",
        "andiamo",
        "andate",
        "vanno"
      ],
      "Passato Prossimo": [
        "sono andato",
        "sei andato",
        "è andato",
        "siamo andati",
        "siete andati",
        "sono andati"
      ],
      "Imperfetto": [
        "andavo",
        "andavi",
        "andava",
        "andavamo",
        "andavate",
        "andavano"
      ],
      "Futuro": [
        "andrò",
        "andrai",
        "andrà",
        "andremo",
        "andrete",
        "andranno"
      ]
    }
  },
  {
    "inf": "venire",
    "ro": "a veni",
    "irregular": true,
    "note": "Folosește ESSERE la trecut (sono venuto). La viitor are dublu R: verrò.",
    "tenses": {
      "Presente": [
        "vengo",
        "vieni",
        "viene",
        "veniamo",
        "venite",
        "vengono"
      ],
      "Passato Prossimo": [
        "sono venuto",
        "sei venuto",
        "è venuto",
        "siamo venuti",
        "siete venuti",
        "sono venuti"
      ],
      "Imperfetto": [
        "venivo",
        "venivi",
        "veniva",
        "venivamo",
        "venivate",
        "venivano"
      ],
      "Futuro": [
        "verrò",
        "verrai",
        "verrà",
        "verremo",
        "verrete",
        "verranno"
      ]
    }
  },
  {
    "inf": "volere",
    "ro": "a vrea",
    "irregular": true,
    "note": "Verb modal. La viitor: vorrò (dublu R).",
    "tenses": {
      "Presente": [
        "voglio",
        "vuoi",
        "vuole",
        "vogliamo",
        "volete",
        "vogliono"
      ],
      "Passato Prossimo": [
        "ho voluto",
        "hai voluto",
        "ha voluto",
        "abbiamo voluto",
        "avete voluto",
        "hanno voluto"
      ],
      "Imperfetto": [
        "volevo",
        "volevi",
        "voleva",
        "volevamo",
        "volevate",
        "volevano"
      ],
      "Futuro": [
        "vorrò",
        "vorrai",
        "vorrà",
        "vorremo",
        "vorrete",
        "vorranno"
      ]
    }
  },
  {
    "inf": "potere",
    "ro": "a putea",
    "irregular": true,
    "note": "Atenție la 'lui/lei può' (cu accent pe ò).",
    "tenses": {
      "Presente": [
        "posso",
        "puoi",
        "può",
        "possiamo",
        "potete",
        "possono"
      ],
      "Passato Prossimo": [
        "ho potuto",
        "hai potuto",
        "ha potuto",
        "abbiamo potuto",
        "avete potuto",
        "hanno potuto"
      ],
      "Imperfetto": [
        "potevo",
        "potevi",
        "poteva",
        "potevamo",
        "potevate",
        "potevano"
      ],
      "Futuro": [
        "potrò",
        "potrai",
        "potrà",
        "potremo",
        "potrete",
        "potranno"
      ]
    }
  },
  {
    "inf": "dovere",
    "ro": "a trebui",
    "irregular": true,
    "note": "La io/tu/lui rădăcina devine dev- (devo, devi, deve).",
    "tenses": {
      "Presente": [
        "devo",
        "devi",
        "deve",
        "dobbiamo",
        "dovete",
        "devono"
      ],
      "Passato Prossimo": [
        "ho dovuto",
        "hai dovuto",
        "ha dovuto",
        "abbiamo dovuto",
        "avete dovuto",
        "hanno dovuto"
      ],
      "Imperfetto": [
        "dovevo",
        "dovevi",
        "doveva",
        "dovevamo",
        "dovevate",
        "dovevano"
      ],
      "Futuro": [
        "dovrò",
        "dovrai",
        "dovrà",
        "dovremo",
        "dovrete",
        "dovranno"
      ]
    }
  },
  {
    "inf": "parlare",
    "ro": "a vorbi",
    "irregular": false,
    "note": "Model regulat grupa I (-ARE): -o, -i, -a, -iamo, -ate, -ano.",
    "tenses": {
      "Presente": [
        "parlo",
        "parli",
        "parla",
        "parliamo",
        "parlate",
        "parlano"
      ],
      "Passato Prossimo": [
        "ho parlato",
        "hai parlato",
        "ha parlato",
        "abbiamo parlato",
        "avete parlato",
        "hanno parlato"
      ],
      "Imperfetto": [
        "parlavo",
        "parlavi",
        "parlava",
        "parlavamo",
        "parlavate",
        "parlavano"
      ],
      "Futuro": [
        "parlerò",
        "parlerai",
        "parlerà",
        "parleremo",
        "parlerete",
        "parleranno"
      ]
    }
  },
  {
    "inf": "prendere",
    "ro": "a lua",
    "irregular": false,
    "note": "Model grupa II (-ERE), dar participiu neregulat: preso.",
    "tenses": {
      "Presente": [
        "prendo",
        "prendi",
        "prende",
        "prendiamo",
        "prendete",
        "prendono"
      ],
      "Passato Prossimo": [
        "ho preso",
        "hai preso",
        "ha preso",
        "abbiamo preso",
        "avete preso",
        "hanno preso"
      ],
      "Imperfetto": [
        "prendevo",
        "prendevi",
        "prendeva",
        "prendevamo",
        "prendevate",
        "prendevano"
      ],
      "Futuro": [
        "prenderò",
        "prenderai",
        "prenderà",
        "prenderemo",
        "prenderete",
        "prenderanno"
      ]
    }
  },
  {
    "inf": "capire",
    "ro": "a înțelege",
    "irregular": true,
    "note": "Verb în -IRE cu sufix -ISC- la prezent (capisco, capisci, capisce, capiscono).",
    "tenses": {
      "Presente": [
        "capisco",
        "capisci",
        "capisce",
        "capiamo",
        "capite",
        "capiscono"
      ],
      "Passato Prossimo": [
        "ho capito",
        "hai capito",
        "ha capito",
        "abbiamo capito",
        "avete capito",
        "hanno capito"
      ],
      "Imperfetto": [
        "capivo",
        "capivi",
        "capiva",
        "capivamo",
        "capivate",
        "capivano"
      ],
      "Futuro": [
        "capirò",
        "capirai",
        "capirà",
        "capiremo",
        "capirete",
        "capiranno"
      ]
    }
  },
  {
    "inf": "dire",
    "ro": "a spune",
    "irregular": true,
    "note": "Rădăcină din latină dic- (dico, dici, dice). Participiu: detto.",
    "tenses": {
      "Presente": [
        "dico",
        "dici",
        "dice",
        "diciamo",
        "dite",
        "dicono"
      ],
      "Passato Prossimo": [
        "ho detto",
        "hai detto",
        "ha detto",
        "abbiamo detto",
        "avete detto",
        "hanno detto"
      ],
      "Imperfetto": [
        "dicevo",
        "dicevi",
        "diceva",
        "dicevamo",
        "dicevate",
        "dicevano"
      ],
      "Futuro": [
        "dirò",
        "dirai",
        "dirà",
        "diremo",
        "direte",
        "diranno"
      ]
    }
  },
  {
    "inf": "bere",
    "ro": "a bea",
    "irregular": true,
    "note": "Rădăcină bev- (bevo, bevi, beve). La viitor: berrò.",
    "tenses": {
      "Presente": [
        "bevo",
        "bevi",
        "beve",
        "beviamo",
        "bevete",
        "bevono"
      ],
      "Passato Prossimo": [
        "ho bevuto",
        "hai bevuto",
        "ha bevuto",
        "abbiamo bevuto",
        "avete bevuto",
        "hanno bevuto"
      ],
      "Imperfetto": [
        "bevevo",
        "bevevi",
        "beveva",
        "bevevamo",
        "bevevate",
        "bevevano"
      ],
      "Futuro": [
        "berrò",
        "berrai",
        "berrà",
        "berremo",
        "berrete",
        "berranno"
      ]
    }
  },
  {
    "inf": "uscire",
    "ro": "a ieși",
    "irregular": true,
    "note": "U devine E la singular și loro (esco, esci, esce, escono). Auxiliar: ESSERE.",
    "tenses": {
      "Presente": [
        "esco",
        "esci",
        "esce",
        "usciamo",
        "uscite",
        "escono"
      ],
      "Passato Prossimo": [
        "sono uscito",
        "sei uscito",
        "è uscito",
        "siamo usciti",
        "siete usciti",
        "sono usciti"
      ],
      "Imperfetto": [
        "uscivo",
        "uscivi",
        "usciva",
        "uscivamo",
        "uscivate",
        "uscivano"
      ],
      "Futuro": [
        "uscirò",
        "uscirai",
        "uscirà",
        "usciremo",
        "uscirete",
        "usciranno"
      ]
    }
  },
  {
    "inf": "sapere",
    "ro": "a ști",
    "irregular": true,
    "note": "Foarte neregulat la prezent (so, sai, sa, sappiamo). La viitor: saprò.",
    "tenses": {
      "Presente": [
        "so",
        "sai",
        "sa",
        "sappiamo",
        "sapete",
        "sanno"
      ],
      "Passato Prossimo": [
        "ho saputo",
        "hai saputo",
        "ha saputo",
        "abbiamo saputo",
        "avete saputo",
        "hanno saputo"
      ],
      "Imperfetto": [
        "sapevo",
        "sapevi",
        "sapeva",
        "sapevamo",
        "sapevate",
        "sapevano"
      ],
      "Futuro": [
        "saprò",
        "saprai",
        "saprà",
        "sapremo",
        "saprete",
        "sapranno"
      ]
    }
  },
  {
    "inf": "vedere",
    "ro": "a vedea",
    "irregular": true,
    "note": "Participiu neregulat: visto. La viitor dispare e-ul: vedrò.",
    "tenses": {
      "Presente": [
        "vedo",
        "vedi",
        "vede",
        "vediamo",
        "vedete",
        "vedono"
      ],
      "Passato Prossimo": [
        "ho visto",
        "hai visto",
        "ha visto",
        "abbiamo visto",
        "avete visto",
        "hanno visto"
      ],
      "Imperfetto": [
        "vedevo",
        "vedevi",
        "vedeva",
        "vedevamo",
        "vedevate",
        "vedevano"
      ],
      "Futuro": [
        "vedrò",
        "vedrai",
        "vedrà",
        "vedremo",
        "vedrete",
        "vedranno"
      ]
    }
  }
];

const SENTENCE_BUILDER_DATA = [
  {
    "ro": "Aș dori o cafea și un croissant, vă rog.",
    "it": [
      "Vorrei",
      "un",
      "caffè",
      "e",
      "un",
      "cornetto,",
      "per",
      "favore."
    ],
    "decoys": [
      "una",
      "sono"
    ]
  },
  {
    "ro": "Unde este gara centrală?",
    "it": [
      "Dov'è",
      "la",
      "stazione",
      "centrale?"
    ],
    "decoys": [
      "il",
      "quando"
    ]
  },
  {
    "ro": "Trenul pentru Roma pleacă de la linia trei.",
    "it": [
      "Il",
      "treno",
      "per",
      "Roma",
      "parte",
      "dal",
      "binario",
      "tre."
    ],
    "decoys": [
      "sul",
      "vado"
    ]
  },
  {
    "ro": "Îmi pare rău, nu înțeleg cuvântul acesta.",
    "it": [
      "Mi",
      "dispiace,",
      "non",
      "capisco",
      "questa",
      "parola."
    ],
    "decoys": [
      "questo",
      "parlo"
    ]
  },
  {
    "ro": "Mâine dimineață mă trezesc devreme.",
    "it": [
      "Domani",
      "mattina",
      "mi",
      "sveglio",
      "presto."
    ],
    "decoys": [
      "ieri",
      "tardi"
    ]
  },
  {
    "ro": "În fiecare zi studiez italiană cincisprezece minute.",
    "it": [
      "Ogni",
      "giorno",
      "studio",
      "italiano",
      "quindici",
      "minuti."
    ],
    "decoys": [
      "mai",
      "sempre"
    ]
  },
  {
    "ro": "Pot să plătesc cu cardul?",
    "it": [
      "Posso",
      "pagare",
      "con",
      "la",
      "carta?"
    ],
    "decoys": [
      "il",
      "devo"
    ]
  },
  {
    "ro": "După părerea mea este o idee foarte bună.",
    "it": [
      "Secondo",
      "me",
      "è",
      "una",
      "buona",
      "idea."
    ],
    "decoys": [
      "un",
      "sei"
    ]
  },
  {
    "ro": "Fă la dreapta după semafor.",
    "it": [
      "Gira",
      "a",
      "destra",
      "dopo",
      "il",
      "semaforo."
    ],
    "decoys": [
      "sinistra",
      "prima"
    ]
  },
  {
    "ro": "Abia aștept să merg la munte!",
    "it": [
      "Non",
      "vedo",
      "l'ora",
      "di",
      "andare",
      "in",
      "montagna!"
    ],
    "decoys": [
      "al",
      "fare"
    ]
  },
  {
    "ro": "Scuzați, pot primi nota de plată?",
    "it": [
      "Scusi,",
      "posso",
      "avere",
      "il",
      "conto?"
    ],
    "decoys": [
      "la",
      "voglio"
    ]
  },
  {
    "ro": "Ieri am mâncat o pizza delicioasă.",
    "it": [
      "Ieri",
      "ho",
      "mangiato",
      "una",
      "pizza",
      "deliziosa."
    ],
    "decoys": [
      "sono",
      "domani"
    ]
  },
  {
    "ro": "Urcăm scările până la etajul trei.",
    "it": [
      "Saliamo",
      "le",
      "scale",
      "fino",
      "al",
      "terzo",
      "piano."
    ],
    "decoys": [
      "saltiamo",
      "nel"
    ]
  },
  {
    "ro": "Acest magazin este închis duminica.",
    "it": [
      "Questo",
      "negozio",
      "è",
      "chiuso",
      "di",
      "domenica."
    ],
    "decoys": [
      "magazzino",
      "aperto"
    ]
  },
  {
    "ro": "Poți să repeți mai rar, te rog?",
    "it": [
      "Puoi",
      "ripetere",
      "più",
      "lentamente,",
      "per",
      "favore?"
    ],
    "decoys": [
      "veloce",
      "posso"
    ]
  },
  {
    "ro": "Mi-am pierdut rucsacul în tren.",
    "it": [
      "Ho",
      "perso",
      "il",
      "mio",
      "zaino",
      "in",
      "treno."
    ],
    "decoys": [
      "mia",
      "lo"
    ]
  },
  {
    "ro": "Din păcate nu pot veni diseară.",
    "it": [
      "Purtroppo",
      "non",
      "posso",
      "venire",
      "stasera."
    ],
    "decoys": [
      "fortuna",
      "ieri"
    ]
  },
  {
    "ro": "Care este parola de la Wi-Fi?",
    "it": [
      "Qual",
      "è",
      "la",
      "password",
      "del",
      "Wi-Fi?"
    ],
    "decoys": [
      "chi",
      "nel"
    ]
  },
  {
    "ro": "Beau mereu ceaiul fără zahăr.",
    "it": [
      "Bevo",
      "sempre",
      "il",
      "tè",
      "senza",
      "zucchero."
    ],
    "decoys": [
      "con",
      "mangio"
    ]
  },
  {
    "ro": "Mă scuzați, cât costă un bilet dus-întors?",
    "it": [
      "Mi",
      "scusi,",
      "quanto",
      "costa",
      "un",
      "biglietto",
      "andata",
      "e",
      "ritorno?"
    ],
    "decoys": [
      "quale",
      "due"
    ]
  },
  {
    "ro": "După cinci ore am ajuns pe vârf.",
    "it": [
      "Dopo",
      "cinque",
      "ore",
      "siamo",
      "arrivati",
      "in",
      "vetta."
    ],
    "decoys": [
      "abbiamo",
      "sul"
    ]
  },
  {
    "ro": "De obicei studiez dimineața devreme.",
    "it": [
      "Di",
      "solito",
      "studio",
      "la",
      "mattina",
      "presto."
    ],
    "decoys": [
      "sera",
      "tardi"
    ]
  },
  {
    "ro": "Fără distrageri am mai multă concentrare.",
    "it": [
      "Senza",
      "distrazioni",
      "ho",
      "più",
      "concentrazione."
    ],
    "decoys": [
      "con",
      "meno"
    ]
  },
  {
    "ro": "În primul rând trebuie să înțelegem problema.",
    "it": [
      "Prima",
      "di",
      "tutto",
      "dobbiamo",
      "capire",
      "il",
      "problema."
    ],
    "decoys": [
      "la",
      "possiamo"
    ]
  },
  {
    "ro": "Am plecat în zori ca să evităm căldura.",
    "it": [
      "Siamo",
      "partiti",
      "all'alba",
      "per",
      "evitare",
      "il",
      "caldo."
    ],
    "decoys": [
      "freddo",
      "abbiamo"
    ]
  },
  {
    "ro": "Eu prefer muntele, el în schimb marea.",
    "it": [
      "Io",
      "preferisco",
      "la",
      "montagna,",
      "lui",
      "invece",
      "il",
      "mare."
    ],
    "decoys": [
      "anche",
      "lo"
    ]
  },
  {
    "ro": "Îmi place să rezolv probleme de informatică.",
    "it": [
      "Mi",
      "piace",
      "risolvere",
      "problemi",
      "di",
      "informatica."
    ],
    "decoys": [
      "ti",
      "per"
    ]
  },
  {
    "ro": "Puțin câte puțin italiana devine naturală.",
    "it": [
      "Poco",
      "a",
      "poco",
      "l'italiano",
      "diventa",
      "naturale."
    ],
    "decoys": [
      "molto",
      "in"
    ]
  }
];

const CLOZE_DRILLS_DATA = [
  {
    "sentence": "Vado ___ stazione a prendere il treno.",
    "answer": "alla",
    "options": [
      "alla",
      "al",
      "nella",
      "della"
    ],
    "ro": "Merg la gară să iau trenul.",
    "tip": "a + la = alla (stazione e feminin)."
  },
  {
    "sentence": "I libri sono ___ zaino.",
    "answer": "nello",
    "options": [
      "nello",
      "nel",
      "allo",
      "sul"
    ],
    "ro": "Cărțile sunt în rucsac.",
    "tip": "in + lo = nello (zaino începe cu 'z' → articol 'lo')."
  },
  {
    "sentence": "Il treno parte ___ binario cinque.",
    "answer": "dal",
    "options": [
      "dal",
      "del",
      "al",
      "nel"
    ],
    "ro": "Trenul pleacă de la linia cinci.",
    "tip": "da + il = dal (de la peronul...)."
  },
  {
    "sentence": "Mi piace molto ___ musica italiana.",
    "answer": "la",
    "options": [
      "la",
      "il",
      "l'",
      "le"
    ],
    "ro": "Îmi place mult muzica italiană.",
    "tip": "'Musica' este feminin singular → la."
  },
  {
    "sentence": "Ieri ___ andato al cinema con Luca.",
    "answer": "sono",
    "options": [
      "sono",
      "ho",
      "sei",
      "abbiamo"
    ],
    "ro": "Ieri am mers la cinema cu Luca.",
    "tip": "Verbele de mișcare (andare) folosesc auxiliarul ESSERE."
  },
  {
    "sentence": "Scusa, ___ puoi aiutare un attimo?",
    "answer": "mi",
    "options": [
      "mi",
      "ti",
      "lo",
      "si"
    ],
    "ro": "Scuze, mă poți ajuta o clipă?",
    "tip": "Pronumele complement direct pentru 'pe mine' este 'mi'."
  },
  {
    "sentence": "Vorrei ___ acqua naturale, per favore.",
    "answer": "dell'",
    "options": [
      "dell'",
      "del",
      "dalla",
      "nell'"
    ],
    "ro": "Aș dori niște apă plată, vă rog.",
    "tip": "Articol partitiv înainte de vocală: di + l' = dell'."
  },
  {
    "sentence": "___ studente studia molto bene.",
    "answer": "Lo",
    "options": [
      "Lo",
      "Il",
      "La",
      "L'"
    ],
    "ro": "Elevul învață foarte bine.",
    "tip": "Înainte de 's + consoană' (st-) se folosește întotdeauna 'lo'."
  },
  {
    "sentence": "Ci vediamo ___ otto di sera.",
    "answer": "alle",
    "options": [
      "alle",
      "a",
      "nelle",
      "dalle"
    ],
    "ro": "Ne vedem la opt seara.",
    "tip": "Pentru orele 2–24 se folosește mereu 'alle' (excepție: all'una)."
  },
  {
    "sentence": "Il caffè è ___ tavolo.",
    "answer": "sul",
    "options": [
      "sul",
      "nel",
      "dal",
      "col"
    ],
    "ro": "Cafeaua este pe masă.",
    "tip": "su + il = sul (pe masă)."
  },
  {
    "sentence": "Non ___ mai stato a Napoli.",
    "answer": "sono",
    "options": [
      "sono",
      "ho",
      "ero",
      "sarò"
    ],
    "ro": "Nu am fost niciodată la Napoli.",
    "tip": "'Essere' se conjugă cu el însuși la Passato Prossimo: sono stato."
  },
  {
    "sentence": "Questo è il libro ___ mio amico.",
    "answer": "del",
    "options": [
      "del",
      "dal",
      "nel",
      "al"
    ],
    "ro": "Aceasta este cartea prietenului meu.",
    "tip": "di + il = del (al / a prietenului)."
  },
  {
    "sentence": "A Natale invitiamo tutti ___ parenti.",
    "answer": "i",
    "options": [
      "i",
      "gli",
      "le",
      "il"
    ],
    "ro": "De Crăciun invităm toate rudele.",
    "tip": "'Parenti' (rude) începe cu consoană normală → plural masculin 'i'."
  },
  {
    "sentence": "Parlo con ___ amici in piazza.",
    "answer": "gli",
    "options": [
      "gli",
      "i",
      "le",
      "lo"
    ],
    "ro": "Vorbesc cu prietenii în piață.",
    "tip": "'Amici' începe cu vocală → plural masculin 'gli'."
  },
  {
    "sentence": "Domani ___ a studiare in biblioteca.",
    "answer": "andrò",
    "options": [
      "andrò",
      "vado",
      "andavo",
      "andato"
    ],
    "ro": "Mâine voi merge să învăț la bibliotecă.",
    "tip": "'Domani' cere timpul viitor: andare → io andrò."
  },
  {
    "sentence": "Ho comprato due ___ freschi.",
    "answer": "cornetti",
    "options": [
      "cornetti",
      "cornetto",
      "cornette",
      "cornetta"
    ],
    "ro": "Am cumpărat două croissante proaspete.",
    "tip": "Masculin singular -o devine -i la plural (cornetto → cornetti)."
  },
  {
    "sentence": "___ che ore parte l'autobus?",
    "answer": "A",
    "options": [
      "A",
      "In",
      "Da",
      "Per"
    ],
    "ro": "La ce oră pleacă autobuzul?",
    "tip": "Expresie fixă: 'A che ore...?' (La ce oră?)."
  },
  {
    "sentence": "Non capisco ___ cosa dici.",
    "answer": "che",
    "options": [
      "che",
      "chi",
      "dove",
      "quando"
    ],
    "ro": "Nu înțeleg ce spui.",
    "tip": "'Che cosa' = ce (iar 'chi' = cine)."
  },
  {
    "sentence": "La chiave è ___ tasca della giacca.",
    "answer": "nella",
    "options": [
      "nella",
      "alla",
      "sulla",
      "della"
    ],
    "ro": "Cheia este în buzunarul gecii.",
    "tip": "in + la = nella (în buzunar)."
  },
  {
    "sentence": "Ragazzi, ___ pronti per l'esame?",
    "answer": "siete",
    "options": [
      "siete",
      "siamo",
      "sono",
      "sei"
    ],
    "ro": "Băieți, sunteți gata pentru examen?",
    "tip": "Adresare către 'voi' (ragazzi) → voi siete."
  },
  {
    "sentence": "Siamo arrivati ___ vetta prima del tramonto.",
    "answer": "in",
    "options": [
      "in",
      "sul",
      "dal",
      "con"
    ],
    "ro": "Am ajuns pe vârf înainte de apus.",
    "tip": "Expresie fixă: 'arrivare in vetta' / 'in cima'."
  },
  {
    "sentence": "Di solito studio almeno venti minuti ___ giorno.",
    "answer": "al",
    "options": [
      "al",
      "nel",
      "del",
      "sul"
    ],
    "ro": "De obicei studiez cel puțin 20 de minute pe zi.",
    "tip": "'Pe zi' se spune 'al giorno' (a + il)."
  },
  {
    "sentence": "Non mi ero reso conto ___ fosse così tardi.",
    "answer": "che",
    "options": [
      "che",
      "chi",
      "dove",
      "quale"
    ],
    "ro": "Nu mi-am dat seama că e așa târziu.",
    "tip": "'Rendersi conto che...' = a-și da seama că..."
  },
  {
    "sentence": "Spegni ___ luce quando esci dalla stanza.",
    "answer": "la",
    "options": [
      "la",
      "il",
      "lo",
      "le"
    ],
    "ro": "Stinge lumina când ieși din cameră.",
    "tip": "'Luce' este feminin singular → la luce."
  },
  {
    "sentence": "Ho costruito ___ sgabello robusto in legno.",
    "answer": "uno",
    "options": [
      "uno",
      "un",
      "una",
      "un'"
    ],
    "ro": "Am construit un scăunel solid din lemn.",
    "tip": "Înainte de s+consoană (sg-) articolul nehotărât masculin este 'uno'."
  },
  {
    "sentence": "Siamo usciti ___ il vento freddo.",
    "answer": "nonostante",
    "options": [
      "nonostante",
      "quindi",
      "invece",
      "perché"
    ],
    "ro": "Am ieșit în ciuda vântului rece.",
    "tip": "'Nonostante' = în ciuda / deși."
  },
  {
    "sentence": "Ho voglia ___ una bella passeggiata nel bosco.",
    "answer": "di",
    "options": [
      "di",
      "da",
      "a",
      "in"
    ],
    "ro": "Am chef de o plimbare faină prin pădure.",
    "tip": "Expresie fixă: 'avere voglia di...'."
  },
  {
    "sentence": "Impariamo molto ___ nostri errori.",
    "answer": "dai",
    "options": [
      "dai",
      "dei",
      "nei",
      "sui"
    ],
    "ro": "Învățăm mult din greșelile noastre.",
    "tip": "'Imparare da' + i = dai (din / de la)."
  }
];

const DICTATION_DATA = [
  {
    "it": "Buongiorno, un caffè per favore.",
    "ro": "Bună dimineața, o cafea vă rog."
  },
  {
    "it": "Mi scusi, dov'è la stazione?",
    "ro": "Mă scuzați, unde este gara?"
  },
  {
    "it": "Quanto costa questo biglietto?",
    "ro": "Cât costă biletul acesta?"
  },
  {
    "it": "Non capisco, puoi ripetere?",
    "ro": "Nu înțeleg, poți repeta?"
  },
  {
    "it": "Il treno parte dal binario tre.",
    "ro": "Trenul pleacă de la linia trei."
  },
  {
    "it": "Oggi è una bella giornata.",
    "ro": "Astăzi este o zi frumoasă."
  },
  {
    "it": "Ho molta fame, mangiamo la pizza.",
    "ro": "Mi-e foarte foame, mâncăm pizza."
  },
  {
    "it": "Posso pagare con la carta?",
    "ro": "Pot plăti cu cardul?"
  },
  {
    "it": "Gira a destra dopo il semaforo.",
    "ro": "Fă la dreapta după semafor."
  },
  {
    "it": "Studio italiano ogni giorno.",
    "ro": "Studiez italiană în fiecare zi."
  },
  {
    "it": "Abito vicino al centro.",
    "ro": "Locuiesc aproape de centru."
  },
  {
    "it": "Qual è la password del Wi-Fi?",
    "ro": "Care este parola de la Wi-Fi?"
  },
  {
    "it": "Ci vediamo domani mattina.",
    "ro": "Ne vedem mâine dimineață."
  },
  {
    "it": "Non vedo l'ora di partire.",
    "ro": "Abia aștept să plec."
  },
  {
    "it": "Tranquillo, nessun problema!",
    "ro": "Stai liniștit, nicio problemă!"
  },
  {
    "it": "Prendiamo un gelato al pistacchio.",
    "ro": "Luăm o înghețată de fistic."
  },
  {
    "it": "Il negozio è chiuso di domenica.",
    "ro": "Magazinul este închis duminica."
  },
  {
    "it": "Secondo me hai ragione tu.",
    "ro": "După părerea mea tu ai dreptate."
  },
  {
    "it": "Amo camminare in montagna d'estate.",
    "ro": "Îmi place să merg pe munte vara."
  },
  {
    "it": "Di solito studio la mattina presto.",
    "ro": "De obicei studiez dimineața devreme."
  },
  {
    "it": "Apri la finestra per cambiare l'aria.",
    "ro": "Deschide fereastra ca să aerisești."
  },
  {
    "it": "Poco a poco l'italiano diventa naturale.",
    "ro": "Puțin câte puțin italiana devine naturală."
  },
  {
    "it": "Senza distrazioni ho più concentrazione.",
    "ro": "Fără distrageri am mai multă concentrare."
  },
  {
    "it": "Fai attenzione sul sentiero bagnato.",
    "ro": "Ai grijă pe poteca udă."
  }
];
