// PRONTO! v5 — 8 Graded Bilingual Stories (with Quizzes), 6 Chat RPs & Grammar Reference
const STORIES_DATA = [
  {
    "id": "st1",
    "title": "Un caffè a Roma",
    "level": "A1",
    "city": "Roma",
    "emoji": "☕",
    "desc": "O dimineață clasică la un bar autentic din centrul Romei.",
    "paragraphs": [
      {
        "it": "È lunedì mattina a Roma. Il sole splende e l'aria è fresca. Entro in un piccolo bar vicino alla piazza.",
        "ro": "Este luni dimineață la Roma. Soarele strălucește și aerul este proaspăt. Intru într-un mic bar aproape de piață."
      },
      {
        "it": "Buongiorno! Vorrei un caffè e un cornetto alla crema, per favore, dico al barista con un sorriso.",
        "ro": "Bună dimineața! Aș dori o cafea și un croissant cu cremă, vă rog, îi spun barmanului cu un zâmbet."
      },
      {
        "it": "Il barista prepara il caffè in un minuto. È caldo, forte e profumato. Il cornetto è davvero morbido.",
        "ro": "Barmanul pregătește cafeaua într-un minut. Este caldă, tare și aromată. Croissantul este chiar moale."
      },
      {
        "it": "Quanto costa tutto? chiedo. Solo due euro e cinquanta! Pago, dico grazie mille e comincio la giornata felice.",
        "ro": "Cât costă totul? întreb. Doar doi euro și cincizeci! Plătesc, spun mulțumesc mult și încep ziua fericit."
      }
    ],
    "glossary": {
      "è": "este",
      "lunedì": "luni",
      "mattina": "dimineața",
      "sole": "soare",
      "splende": "strălucește",
      "aria": "aer",
      "fresca": "proaspăt / răcoros",
      "entro": "intru",
      "piccolo": "mic",
      "vicino": "aproape",
      "piazza": "piață",
      "buongiorno": "bună dimineața",
      "vorrei": "aș dori",
      "caffè": "cafea",
      "cornetto": "croissant",
      "crema": "cremă",
      "favore": "favoare (per favore = vă rog)",
      "dico": "spun",
      "barista": "barman / cafegiu",
      "sorriso": "zâmbet",
      "prepara": "pregătește",
      "minuto": "minut",
      "caldo": "cald",
      "forte": "tare",
      "profumato": "aromat",
      "davvero": "într-adevăr / chiar",
      "morbido": "moale (Falso Amico!)",
      "quanto": "cât",
      "costa": "costă",
      "tutto": "tot",
      "chiedo": "întreb",
      "solo": "doar",
      "due": "doi",
      "cinquanta": "cincizeci",
      "pago": "plătesc",
      "grazie": "mulțumesc",
      "mille": "o mie (grazie mille = mulțumesc mult)",
      "comincio": "încep",
      "giornata": "zi / zi întreagă",
      "felice": "fericit"
    },
    "quiz": [
      {
        "q": "Ce a comandat naratorul la bar?",
        "opts": [
          "O cafea și un croissant cu cremă",
          "Un ceai și o pizza",
          "Doar apă plată"
        ],
        "ans": 0
      },
      {
        "q": "Cât a costat totul?",
        "opts": [
          "Cinci euro",
          "Doi euro și cincizeci",
          "Un euro"
        ],
        "ans": 1
      },
      {
        "q": "Ce înseamnă cuvântul 'morbido' din text?",
        "opts": [
          "Morbid",
          "Rece",
          "Moale"
        ],
        "ans": 2
      }
    ]
  },
  {
    "id": "st2",
    "title": "Il treno per Firenze",
    "level": "A1",
    "city": "Florența",
    "emoji": "🚄",
    "desc": "Cursa contracronometru prin gară ca să nu pierzi trenul.",
    "paragraphs": [
      {
        "it": "Oggi vado a Firenze in treno. Arrivo alla stazione dieci minuti prima della partenza con il mio zaino.",
        "ro": "Astăzi merg la Florența cu trenul. Ajung la gară cu zece minute înainte de plecare cu rucsacul meu."
      },
      {
        "it": "Guardo il tabellone grande. Mamma mia! Il treno parte dal binario dodici, molto lontano dall'ingresso.",
        "ro": "Privesc tabela mare. Vai de mine! Trenul pleacă de la linia doisprezece, foarte departe de intrare."
      },
      {
        "it": "Mi scusi, dov'è il binario dodici? chiedo a un signore. Vai sempre dritto e poi gira a sinistra, risponde.",
        "ro": "Mă scuzați, unde este linia doisprezece? întreb un domn. Mergi tot înainte și apoi fă la stânga, răspunde el."
      },
      {
        "it": "Corro veloce, convalido il biglietto e salgo sul treno giusto in tempo. Meno male! Che sollievo!",
        "ro": "Alerg repede, validez biletul și urc în tren exact la timp. Slavă Domnului! Ce ușurare!"
      }
    ],
    "glossary": {
      "oggi": "astăzi",
      "vado": "merg",
      "treno": "tren",
      "arrivo": "ajung",
      "stazione": "gară",
      "dieci": "zece",
      "minuti": "minute",
      "prima": "înainte",
      "partenza": "plecare",
      "zaino": "rucsac",
      "guardo": "privesc (Falso Amico!)",
      "tabellone": "tabelă de afișaj",
      "grande": "mare",
      "parte": "pleacă",
      "binario": "peron / linie",
      "dodici": "doisprezece",
      "molto": "foarte",
      "lontano": "departe",
      "ingresso": "intrare",
      "scusi": "scuzați",
      "dov'è": "unde este",
      "signore": "domn",
      "sempre": "mereu / tot",
      "dritto": "drept / înainte",
      "poi": "apoi",
      "gira": "întoarce / fă",
      "sinistra": "stânga",
      "risponde": "răspunde",
      "corro": "alerg",
      "veloce": "repede",
      "convalido": "validez",
      "biglietto": "bilet",
      "salgo": "urc (salire!)",
      "giusto": "exact",
      "tempo": "timp",
      "meno": "mai puțin (meno male = bine că!)",
      "sollievo": "ușurare"
    },
    "quiz": [
      {
        "q": "De la ce peron pleca trenul spre Florența?",
        "opts": [
          "Linia 3",
          "Linia 12",
          "Linia 5"
        ],
        "ans": 1
      },
      {
        "q": "Ce indicație a primit naratorul de la domnul din gară?",
        "opts": [
          "Tot înainte, apoi la stânga",
          "Înapoi spre intrare",
          "La dreapta după bar"
        ],
        "ans": 0
      },
      {
        "q": "Ce a făcut chiar înainte să urce în tren?",
        "opts": [
          "A cumpărat o cafea",
          "A validat biletul",
          "A pierdut rucsacul"
        ],
        "ans": 1
      }
    ]
  },
  {
    "id": "st3",
    "title": "Alla pizzeria a Napoli",
    "level": "A2",
    "city": "Napoli",
    "emoji": "🍕",
    "desc": "O seară cu prietenii la o pizzerie tradițională din Napoli.",
    "paragraphs": [
      {
        "it": "Stasera io e il mio amico Marco abbiamo molta fame. Cerchiamo una vera pizzeria nel centro di Napoli.",
        "ro": "Diseară eu și prietenul meu Marco suntem foarte flămânzi. Căutăm o adevărată pizzerie în centrul orașului Napoli."
      },
      {
        "it": "Davanti a un piccolo ristorante c'è una fila lunga, ma un ragazzo ci dice: Aspettate, ne vale davvero la pena!",
        "ro": "În fața unui mic restaurant este o coadă lungă, dar un băiat ne spune: Așteptați, chiar merită!"
      },
      {
        "it": "Dopo quindici minuti troviamo un tavolo. Ordiniamo due pizze margherita con pomodoro fresco, mozzarella e basilico.",
        "ro": "După cincisprezece minute găsim o masă. Comandăm două pizza margherita cu roșii proaspete, mozzarella și busuioc."
      },
      {
        "it": "Quando arriva la pizza, il profumo è incredibile. È deliziosa! Dopo cena prendiamo anche un gelato al pistacchio.",
        "ro": "Când ajunge pizza, mirosul este incredibil. Este delicioasă! După cină luăm și o înghețată de fistic."
      }
    ],
    "glossary": {
      "stasera": "diseară",
      "amico": "prieten",
      "abbiamo": "avem",
      "fame": "foame",
      "cerchiamo": "căutăm",
      "vera": "adevărată",
      "centro": "centru",
      "davanti": "în fața",
      "fila": "coadă / rând",
      "lunga": "lungă",
      "ragazzo": "băiat",
      "dice": "spune",
      "aspettate": "așteptați",
      "vale": "merită (vale la pena)",
      "pena": "efort / osteneală",
      "dopo": "după",
      "quindici": "cincisprezece",
      "troviamo": "găsim",
      "tavolo": "masă",
      "ordiniamo": "comandăm",
      "pomodoro": "roșie",
      "fresco": "proaspăt",
      "basilico": "busuioc",
      "quando": "când",
      "arriva": "sosește",
      "profumo": "parfum / miros",
      "incredibile": "incredibil",
      "deliziosa": "delicioasă",
      "cena": "cină",
      "prendiamo": "luăm",
      "anche": "de asemenea / și",
      "gelato": "înghețată",
      "pistacchio": "fistic"
    },
    "quiz": [
      {
        "q": "Cât au așteptat pentru o masă liberă?",
        "opts": [
          "O oră",
          "Cinci minute",
          "Cincisprezece minute"
        ],
        "ans": 2
      },
      {
        "q": "Ce au comandat de mâncare?",
        "opts": [
          "Două pizza margherita",
          "Paste cu brânză",
          "Pește la grătar"
        ],
        "ans": 0
      },
      {
        "q": "Ce au luat după cină?",
        "opts": [
          "Cafea",
          "Înghețată de fistic",
          "Croissant"
        ],
        "ans": 1
      }
    ]
  },
  {
    "id": "st4",
    "title": "Un pomeriggio a Venezia",
    "level": "A2",
    "city": "Veneția",
    "emoji": "🛶",
    "desc": "Plimbare pe poduri fără hartă și o conversație amuzantă.",
    "paragraphs": [
      {
        "it": "A Venezia non ci sono macchine né autobus. Tutti camminano a piedi o prendono il vaporetto sui canali.",
        "ro": "În Veneția nu există mașini și nici autobuze. Toată lumea merge pe jos sau ia vaporașul pe canale."
      },
      {
        "it": "Nel pomeriggio perdo la strada tra i vicoli stretti. Il mio telefono è scarico, quindi non posso guardare la mappa.",
        "ro": "După-amiaza rătăcesc drumul printre străduțele înguste. Telefonul meu e descărcat, așa că nu mă pot uita pe hartă."
      },
      {
        "it": "Chiedo a una signora gentile: Scusi, come arrivo a Piazza San Marco? Lei sorride e indica un ponte piccolo.",
        "ro": "Întreb o doamnă amabilă: Scuzați, cum ajung la Piața San Marco? Ea zâmbește și arată spre un pod mic."
      },
      {
        "it": "Segui i cartelli gialli sui muri, dice lei. Per fortuna dopo dieci minuti vedo la piazza illuminata dal tramonto.",
        "ro": "Urmează indicatoarele galbene de pe ziduri, spune ea. Din fericire, după zece minute văd piața luminată de apus."
      }
    ],
    "glossary": {
      "macchine": "mașini",
      "autobus": "autobuz",
      "tutti": "toți",
      "camminano": "merg pe jos",
      "piedi": "picioare (a piedi = pe jos)",
      "vaporetto": "vaporaș-autobuz",
      "canali": "canale",
      "pomeriggio": "după-amiază",
      "perdo": "pierd",
      "strada": "stradă / drum",
      "vicoli": "străduțe / alei",
      "stretti": "înguste",
      "telefono": "telefon",
      "scarico": "descărcat",
      "quindi": "așadar / deci",
      "posso": "pot",
      "guardare": "a privi",
      "mappa": "hartă",
      "signora": "doamnă",
      "gentile": "amabilă",
      "sorride": "zâmbește",
      "indica": "arată",
      "ponte": "pod",
      "segui": "urmează",
      "cartelli": "indicatoare / semne",
      "gialli": "galbene",
      "muri": "ziduri",
      "fortuna": "noroc (per fortuna = din fericire)",
      "vedo": "văd",
      "illuminata": "luminată",
      "tramonto": "apus"
    },
    "quiz": [
      {
        "q": "De ce nu s-a putut uita pe harta de pe telefon?",
        "opts": [
          "Nu avea semnal",
          "Telefonul era descărcat",
          "A uitat telefonul la hotel"
        ],
        "ans": 1
      },
      {
        "q": "Ce a sfătuit doamna amabilă?",
        "opts": [
          "Să ia autobuzul",
          "Să urmeze indicatoarele galbene de pe ziduri",
          "Să meargă la gară"
        ],
        "ans": 1
      },
      {
        "q": "Când a ajuns în Piața San Marco?",
        "opts": [
          "Dimineața",
          "La apus",
          "Noaptea târziu"
        ],
        "ans": 1
      }
    ]
  },
  {
    "id": "st5",
    "title": "Il laboratorio di Torino",
    "level": "B1",
    "city": "Torino",
    "emoji": "⚙️",
    "desc": "O vizită la un atelier de mecanică și un dialog plin de Falsi Amici.",
    "paragraphs": [
      {
        "it": "Mio zio abita vicino a Torino e lavora in una piccola officina dove ripara motori e costruisce pezzi in metallo.",
        "ro": "Unchiul meu locuiește lângă Torino și lucrează într-un mic atelier unde repară motoare și construiește piese din metal."
      },
      {
        "it": "Ieri siamo andati a trovarlo. Nel magazzino dietro l'officina c'erano un sacco di attrezzi ordinati con cura.",
        "ro": "Ieri am mers să îl vizităm. În depozitul din spatele atelierului erau o grămadă de unelte aranjate cu grijă."
      },
      {
        "it": "Mi ha mostrato un vecchio progetto disegnato su carta millimetrata. Secondo me la precisione è tutto, mi ha detto.",
        "ro": "Mi-a arătat un proiect vechi desenat pe hârtie milimetrică. După părerea mea precizia este totul, mi-a spus el."
      },
      {
        "it": "Alla fine abbiamo bevuto un tè caldo e mi ha regalato una chiave inglese. Che giornata in gamba!",
        "ro": "La final am băut un ceai cald și mi-a dăruit o cheie franceză. Ce zi grozavă!"
      }
    ],
    "glossary": {
      "zio": "unchi",
      "abita": "locuiește",
      "lavora": "lucrează",
      "officina": "atelier mecanic (Falso Amico!)",
      "ripara": "repară",
      "motori": "motoare",
      "costruisce": "construiește",
      "pezzi": "piese",
      "metallo": "metal",
      "ieri": "ieri",
      "trovarlo": "să-l vizităm",
      "magazzino": "depozit (Falso Amico!)",
      "dietro": "în spatele",
      "sacco": "grămadă (un sacco di)",
      "attrezzi": "unelte / scule",
      "ordinati": "aranjate",
      "cura": "grijă",
      "mostrato": "arătat",
      "vecchio": "vechi",
      "progetto": "proiect",
      "disegnato": "desenat",
      "carta": "hârtie",
      "millimetrata": "milimetrică",
      "secondo": "după (secondo me)",
      "precisione": "precizie",
      "detto": "spus",
      "fine": "final",
      "bevuto": "băut",
      "regalato": "dăruit",
      "chiave": "cheie",
      "gamba": "capabil / grozav (in gamba)"
    },
    "quiz": [
      {
        "q": "Unde lucrează unchiul din poveste?",
        "opts": [
          "Într-un birou de bancă",
          "Într-un mic atelier mecanic",
          "Într-un magazin de cărți"
        ],
        "ans": 1
      },
      {
        "q": "Pe ce era desenat proiectul vechi?",
        "opts": [
          "Pe hârtie milimetrică",
          "Pe o tablă",
          "Pe telefon"
        ],
        "ans": 0
      },
      {
        "q": "Ce i-a dăruit unchiul la final?",
        "opts": [
          "O carte",
          "O cheie franceză",
          "Un rucsac"
        ],
        "ans": 1
      }
    ]
  },
  {
    "id": "st6",
    "title": "Sulla vetta all'alba",
    "level": "A2",
    "city": "Alpi",
    "desc": "O urcare pe munte în zori până la cabană și vârf.",
    "paragraphs": [
      {
        "it": "Sabato mattina io e mia madre ci svegliamo alle cinque. Prepariamo lo zaino con acqua, pane e una giacca pesante.",
        "ro": "Sâmbătă dimineață eu și mama mea ne trezim la cinci. Pregătim rucsacul cu apă, pâine și o geacă groasă."
      },
      {
        "it": "Il sentiero attraversa prima un bosco silenzioso e fresco. Poi inizia la salita ripida tra le pietre verso il rifugio.",
        "ro": "Poteca traversează mai întâi o pădure liniștită și răcoroasă. Apoi începe urcușul abrupt printre pietre spre cabană."
      },
      {
        "it": "Nonostante il vento freddo, non ci fermiamo. Dopo quattro ore arriviamo finalmente in vetta: il panorama è spettacolare!",
        "ro": "În ciuda vântului rece, nu ne oprim. După patru ore ajungem în sfârșit pe vârf: panorama este spectaculoasă!"
      },
      {
        "it": "Al rifugio beviamo un tè caldo e riposiamo un po'. Siamo stanchi, ma davvero felici di questa impresa.",
        "ro": "La cabană bem un ceai cald și ne odihnim puțin. Suntem obosiți, dar chiar fericiți de această reușită."
      }
    ],
    "glossary": {
      "sabato": "sâmbătă",
      "madre": "mamă",
      "svegliamo": "ne trezim",
      "prepariamo": "pregătim",
      "zaino": "rucsac",
      "giacca": "geacă",
      "pesante": "groasă / grea",
      "sentiero": "potecă / traseu",
      "attraversa": "traversează",
      "bosco": "pădure",
      "silenzioso": "liniștit",
      "salita": "urcuș",
      "ripida": "abruptă",
      "pietre": "pietre",
      "rifugio": "cabană / refugiu",
      "nonostante": "în ciuda",
      "vento": "vânt",
      "fermiamo": "ne oprim",
      "quattro": "patru",
      "finalmente": "în sfârșit",
      "vetta": "vârf",
      "panorama": "panoramă",
      "spettacolare": "spectaculos",
      "beviamo": "bem",
      "riposiamo": "ne odihnim",
      "stanchi": "obosiți",
      "impresa": "reușită / ispravă"
    },
    "quiz": [
      {
        "q": "La ce oră s-au trezit sâmbătă?",
        "opts": [
          "La șapte",
          "La cinci",
          "La opt"
        ],
        "ans": 1
      },
      {
        "q": "Cum era vremea pe urcare?",
        "opts": [
          "Ploua torențial",
          "Era un vânt rece",
          "Era caniculă"
        ],
        "ans": 1
      },
      {
        "q": "Ce au băut la cabană?",
        "opts": [
          "O cafea rece",
          "Un ceai cald",
          "Suc de portocale"
        ],
        "ans": 1
      }
    ]
  },
  {
    "id": "st7",
    "title": "Una partita a scacchi",
    "level": "A2",
    "city": "Bologna",
    "desc": "O seară liniștită fără ecrane, cu o partidă tensionată de șah.",
    "paragraphs": [
      {
        "it": "Di solito la sera spengo il computer presto per avere più concentrazione e dormire nove ore.",
        "ro": "De obicei seara sting calculatorul devreme ca să am mai multă concentrare și să dorm nouă ore."
      },
      {
        "it": "Ieri sera è venuto il mio amico Matteo. Abbiamo messo la scacchiera di legno sul tavolo della cucina.",
        "ro": "Aseară a venit prietenul meu Matteo. Am pus tabla de șah din lemn pe masa din bucătărie."
      },
      {
        "it": "All'inizio ho fatto un piccolo errore, ma poi ho trovato una soluzione intelligente senza avere fretta.",
        "ro": "La început am făcut o mică greșeală, dar apoi am găsit o soluție inteligentă fără să mă grăbesc."
      },
      {
        "it": "Dopo mezz'ora di silenzio: scacco matto! Matteo ha sorriso e ha detto: Complimenti, giochi sempre meglio!",
        "ro": "După o jumătate de oră de liniște: șah mat! Matteo a zâmbit și a spus: Felicitări, joci din ce în ce mai bine!"
      }
    ],
    "glossary": {
      "solito": "obicei (di solito)",
      "spengo": "sting / opresc",
      "presto": "devreme",
      "concentrazione": "concentrare",
      "dormire": "a dormi",
      "nove": "nouă",
      "venuto": "a venit",
      "scacchiera": "tablă de șah",
      "legno": "lemn",
      "tavolo": "masă",
      "cucina": "bucătărie",
      "inizio": "început",
      "errore": "greșeală",
      "trovato": "am găsit",
      "soluzione": "soluție",
      "intelligente": "inteligentă",
      "fretta": "grabă",
      "mezz'ora": "jumătate de oră",
      "silenzio": "liniște",
      "scacco": "șah (scacco matto = șah mat)",
      "sorriso": "a zâmbit",
      "complimenti": "felicitări",
      "giochi": "joci",
      "meglio": "mai bine"
    },
    "quiz": [
      {
        "q": "De ce stinge naratorul calculatorul devreme seara?",
        "opts": [
          "Pentru concentrare și 9 ore de somn",
          "Pentru că nu are internet",
          "Pentru că se uită la TV"
        ],
        "ans": 0
      },
      {
        "q": "Din ce material era tabla de șah?",
        "opts": [
          "Plastic",
          "Lemn",
          "Sticlă"
        ],
        "ans": 1
      },
      {
        "q": "Cum a reușit să câștige partida?",
        "opts": [
          "Grăbindu-se",
          "Fără grabă, găsind o soluție inteligentă",
          "A renunțat Matteo"
        ],
        "ans": 1
      }
    ]
  },
  {
    "id": "st8",
    "title": "La giornata senza distrazioni",
    "level": "B1",
    "city": "Milano",
    "desc": "Cum un obicei simplu de 15 minute pe zi schimbă învățarea unei limbi.",
    "paragraphs": [
      {
        "it": "Prima di tutto devo ammettere una cosa: un anno fa pensavo che imparare una nuova lingua fosse difficilissimo.",
        "ro": "În primul rând trebuie să recunosc un lucru: acum un an credeam că a învăța o limbă nouă este extrem de greu."
      },
      {
        "it": "Poi ho capito che non servono tre ore al giorno. Basta un'abitudine semplice: quindici minuti ogni mattina, senza distrazioni.",
        "ro": "Apoi am înțeles că nu este nevoie de trei ore pe zi. Ajunge un obicei simplu: cincisprezece minute în fiecare dimineață, fără distrageri."
      },
      {
        "it": "A dire il vero, all'inizio facevo molti errori con le preposizioni e i falsi amici, ma non mi sono arreso.",
        "ro": "Ca să spun adevărul, la început făceam multe greșeli la prepoziții și falsi amici, dar nu am renunțat."
      },
      {
        "it": "Poco a poco le parole sono rimaste in memoria. In fin dei conti, la costanza vale molto più del talento.",
        "ro": "Puțin câte puțin cuvintele au rămas în memorie. La urma urmei, consecvența valorează mult mai mult decât talentul."
      }
    ],
    "glossary": {
      "prima": "înainte (prima di tutto = în primul rând)",
      "ammettere": "a recunoaște",
      "pensavo": "credeam",
      "imparare": "a învăța",
      "lingua": "limbă",
      "difficilissimo": "foarte greu",
      "capito": "am înțeles",
      "servono": "sunt necesare",
      "basta": "ajunge / este suficient",
      "abitudine": "obicei",
      "quindici": "cincisprezece",
      "distrazioni": "distrageri",
      "vero": "adevăr (a dire il vero)",
      "facevo": "făceam",
      "preposizioni": "prepoziții",
      "arreso": "renunțat",
      "poco": "puțin",
      "rimaste": "au rămas",
      "memoria": "memorie",
      "conti": "socoteli (in fin dei conti = la urma urmei)",
      "costanza": "consecvență",
      "talento": "talent"
    },
    "quiz": [
      {
        "q": "Câte minute pe zi recomandă textul ca obicei zilnic?",
        "opts": [
          "Trei ore",
          "Cincisprezece minute",
          "Două minute"
        ],
        "ans": 1
      },
      {
        "q": "La ce făcea naratorul greșeli la început?",
        "opts": [
          "La numere",
          "La prepoziții și falsi amici",
          "La saluturi"
        ],
        "ans": 1
      },
      {
        "q": "Care este concluzia din ultimul paragraf?",
        "opts": [
          "Consecvența valorează mai mult decât talentul",
          "Doar talentul contează",
          "Nu poți învăța singur"
        ],
        "ans": 0
      }
    ]
  }
];

const CHAT_RP_DATA = [
  {
    "id": "rp_bar",
    "title": "La cafenea (Al Bar)",
    "npc": "Marco • Barista",
    "avatar": "☕",
    "level": "A1",
    "steps": [
      {
        "npcIt": "Buongiorno! Dimmi pure, che cosa prendi oggi?",
        "npcRo": "Bună dimineața! Spune-mi, ce servești azi?",
        "choices": [
          {
            "it": "Buongiorno! Vorrei un caffè e un cornetto, per favore.",
            "ro": "Bună dimineața! Aș dori o cafea și un croissant, vă rog.",
            "quality": "perfect",
            "replyIt": "Subito! Un caffè e un cornetto alla crema o vuoto?",
            "replyRo": "Imediat! O cafea și un croissant cu cremă sau simplu?"
          },
          {
            "it": "Ciao, dammi acqua.",
            "ro": "Salut, dă-mi apă.",
            "quality": "ok",
            "replyIt": "Un po' diretto, ma va bene! Naturale o frizzante?",
            "replyRo": "Cam direct, dar e în regulă! Plată sau minerală?"
          },
          {
            "it": "Buonanotte, dov'è il treno?",
            "ro": "Noapte bună, unde e trenul?",
            "quality": "wrong",
            "replyIt": "Haha, è mattina e siamo al bar! Vuoi un caffè per svegliarti?",
            "replyRo": "Haha, e dimineață și suntem la bar! Vrei o cafea ca să te trezești?"
          }
        ]
      },
      {
        "npcIt": "Lo prendi qui al banco o ti siedi al tavolo?",
        "npcRo": "O iei aici la bar sau te așezi la masă?",
        "choices": [
          {
            "it": "Qui al banco, grazie. Così è più veloce!",
            "ro": "Aici la bar, mulțumesc. Așa e mai rapid!",
            "quality": "perfect",
            "replyIt": "Bravo, come un vero italiano! Ecco il tuo caffè.",
            "replyRo": "Bravo, ca un adevărat italian! Iată cafeaua ta."
          },
          {
            "it": "Al tavolo, sono un po' stanco.",
            "ro": "La masă, sunt puțin obosit.",
            "quality": "perfect",
            "replyIt": "Certo, accomodati pure, te lo porto subito.",
            "replyRo": "Desigur, așază-te liniștit, ți-o aduc imediat."
          },
          {
            "it": "Non capisco il pane.",
            "ro": "Nu înțeleg pâinea.",
            "quality": "wrong",
            "replyIt": "Tranquillo! Te lo preparo qui al banco.",
            "replyRo": "Stai liniștit! Ți-o pregătesc aici la bar."
          }
        ]
      },
      {
        "npcIt": "Ecco a te! Tutto a posto? Altro?",
        "npcRo": "Poftim! Totul în regulă? Altceva?",
        "choices": [
          {
            "it": "Tutto perfetto! Quanto costa, posso pagare con la carta?",
            "ro": "Totul perfect! Cât costă, pot plăti cu cardul?",
            "quality": "perfect",
            "replyIt": "Certo! Sono due euro e cinquanta. Grazie e buona giornata!",
            "replyRo": "Desigur! Sunt doi euro și cincizeci. Mulțumesc și o zi bună!"
          },
          {
            "it": "Grazie mille, arrivederci!",
            "ro": "Mulțumesc mult, la revedere!",
            "quality": "ok",
            "replyIt": "Ehi, aspetta il conto prima! Haha, sono due euro e cinquanta!",
            "replyRo": "Hei, așteaptă nota mai întâi! Haha, sunt doi euro și cincizeci!"
          },
          {
            "it": "È delizioso! Un altro caffè, per favore.",
            "ro": "Este delicios! Încă o cafea, vă rog.",
            "quality": "perfect",
            "replyIt": "Con piacere! Sei davvero un appassionato di caffè!",
            "replyRo": "Cu plăcere! Chiar ești un pasionat de cafea!"
          }
        ]
      }
    ]
  },
  {
    "id": "rp_station",
    "title": "În gară (Alla Stazione)",
    "npc": "Giulia • Biglietteria",
    "avatar": "🚄",
    "level": "A1",
    "steps": [
      {
        "npcIt": "Buongiorno, come posso aiutarla?",
        "npcRo": "Bună ziua, cu ce vă pot ajuta?",
        "choices": [
          {
            "it": "Buongiorno, vorrei un biglietto per Firenze, andata e ritorno.",
            "ro": "Bună ziua, aș dori un bilet pentru Florența, dus-întors.",
            "quality": "perfect",
            "replyIt": "Perfetto! Vuole il treno regionale o l'alta velocità?",
            "replyRo": "Perfect! Doriți trenul regional sau cel de mare viteză?"
          },
          {
            "it": "Un biglietto Firenze, grazie.",
            "ro": "Un bilet Florența, mulțumesc.",
            "quality": "ok",
            "replyIt": "Va bene, solo andata o anche ritorno? Oggi c'è un treno alle 14:30.",
            "replyRo": "Bine, doar dus sau și întors? Azi există un tren la 14:30."
          },
          {
            "it": "Vorrei una pizza da asporto.",
            "ro": "Aș dori o pizza la pachet.",
            "quality": "wrong",
            "replyIt": "Qui vendiamo solo biglietti del treno! Dove vuole andare?",
            "replyRo": "Aici vindem doar bilete de tren! Unde doriți să mergeți?"
          }
        ]
      },
      {
        "npcIt": "Il prossimo treno parte tra venti minuti. Da che ora preferisce partire?",
        "npcRo": "Următorul tren pleacă peste douăzeci de minute. De la ce oră preferați să plecați?",
        "choices": [
          {
            "it": "Va benissimo il prossimo! Da quale binario parte?",
            "ro": "E foarte bun următorul! De la ce peron pleacă?",
            "quality": "perfect",
            "replyIt": "Parte dal binario quattro. Non dimentichi di convalidare il biglietto!",
            "replyRo": "Pleacă de la linia patru. Nu uitați să validați biletul!"
          },
          {
            "it": "Preferisco quello più tardi, devo comprare dell'acqua.",
            "ro": "Îl prefer pe cel mai târziu, trebuie să cumpăr apă.",
            "quality": "perfect",
            "replyIt": "Ottima idea, il treno successivo è tra un'ora.",
            "replyRo": "Excelentă idee, trenul următor este peste o oră."
          },
          {
            "it": "Ieri mattina.",
            "ro": "Ieri dimineață.",
            "quality": "wrong",
            "replyIt": "Purtroppo non abbiamo ancora treni nel passato! Le do quello delle 15:00.",
            "replyRo": "Din păcate nu avem încă trenuri în trecut! Vi-l dau pe cel de 15:00."
          }
        ]
      },
      {
        "npcIt": "Ecco il biglietto, sono diciotto euro. Buon viaggio!",
        "npcRo": "Iată biletul, sunt optsprezece euro. Călătorie plăcută!",
        "choices": [
          {
            "it": "Grazie mille, è molto gentile! Arrivederci!",
            "ro": "Mulțumesc mult, sunteți foarte amabilă! La revedere!",
            "quality": "perfect",
            "replyIt": "Si figuri, buona giornata e buon viaggio a Firenze!",
            "replyRo": "N-aveți pentru ce, o zi bună și călătorie plăcută la Florența!"
          },
          {
            "it": "Posso pagare con la carta? Grazie!",
            "ro": "Pot plăti cu cardul? Mulțumesc!",
            "quality": "perfect",
            "replyIt": "Certamente, appoggi pure qui. Buon viaggio!",
            "replyRo": "Desigur, atingeți aici. Călătorie plăcută!"
          },
          {
            "it": "Non mi interessa.",
            "ro": "Nu mă interesează.",
            "quality": "wrong",
            "replyIt": "Oh! Comunque il binario quattro è a destra. Arrivederci.",
            "replyRo": "Oh! Oricum, linia patru este la dreapta. La revedere."
          }
        ]
      }
    ]
  },
  {
    "id": "rp_street",
    "title": "Direcții pe stradă",
    "npc": "Luca • Localnic",
    "avatar": "🗺️",
    "level": "A2",
    "steps": [
      {
        "npcIt": "Ciao! Sembri un po' perso, cerchi qualcosa?",
        "npcRo": "Salut! Pari puțin rătăcit, cauți ceva?",
        "choices": [
          {
            "it": "Ciao! Sì, scusa il disturbo: dov'è il museo storico?",
            "ro": "Salut! Da, scuze de deranj: unde este muzeul de istorie?",
            "quality": "perfect",
            "replyIt": "Ma figurati! È molto vicino da qui, a cinque minuti a piedi.",
            "replyRo": "Nici vorbă! E foarte aproape de aici, la cinci minute pe jos."
          },
          {
            "it": "Cerco il negozio di libri, la libreria.",
            "ro": "Caut librăria.",
            "quality": "perfect",
            "replyIt": "Ah, bravo che hai detto libreria e non biblioteca! È dietro l'angolo.",
            "replyRo": "Ah, bravo că ai spus 'libreria' și nu 'biblioteca'! E după colț."
          },
          {
            "it": "Il telefono è freddo.",
            "ro": "Telefonul e rece.",
            "quality": "wrong",
            "replyIt": "Intendi che è scarico? Tranquillo, ti aiuto io a orientarti!",
            "replyRo": "Vrei să spui că e descărcat? Stai liniștit, te ajut eu să te orientezi!"
          }
        ]
      },
      {
        "npcIt": "Vai sempre dritto fino al semaforo, poi gira a destra. Capito?",
        "npcRo": "Mergi tot înainte până la semafor, apoi fă la dreapta. Ai înțeles?",
        "choices": [
          {
            "it": "Puoi ripetere più lentamente, per favore?",
            "ro": "Poți repeta mai rar, te rog?",
            "quality": "perfect",
            "replyIt": "Certo! Sempre dritto... poi al semaforo, a destra. È facilissimo!",
            "replyRo": "Sigur! Tot înainte... apoi la semafor, la dreapta. E foarte ușor!"
          },
          {
            "it": "Esatto, sempre dritto e poi a destra! Chiarissimo!",
            "ro": "Exact, tot înainte și apoi la dreapta! Foarte clar!",
            "quality": "perfect",
            "replyIt": "Perfetto! Sei proprio in gamba con l'italiano!",
            "replyRo": "Perfect! Chiar te pricepi la italiană!"
          },
          {
            "it": "No, vado a dormire.",
            "ro": "Nu, merg să dorm.",
            "quality": "wrong",
            "replyIt": "Haha, allora buona notte! L'albergo è a sinistra.",
            "replyRo": "Haha, atunci noapte bună! Hotelul e la stânga."
          }
        ]
      }
    ]
  },
  {
    "id": "rp_hotel",
    "title": "Check-in la Hotel",
    "npc": "Elena • Reception",
    "avatar": "🏨",
    "level": "A2",
    "steps": [
      {
        "npcIt": "Buonasera e benvenuto all'Albergo Aurora! Ha una prenotazione?",
        "npcRo": "Bună seara și bine ați venit la Hotelul Aurora! Aveți o rezervare?",
        "choices": [
          {
            "it": "Buonasera! Sì, ho una prenotazione per due notti.",
            "ro": "Bună seara! Da, am o rezervare pentru două nopți.",
            "quality": "perfect",
            "replyIt": "Benissimo, la camera 204 al secondo piano è già pronta!",
            "replyRo": "Foarte bine, camera 204 de la etajul doi este deja gata!"
          },
          {
            "it": "Sì, è a nome di mia madre.",
            "ro": "Da, este pe numele mamei mele.",
            "quality": "perfect",
            "replyIt": "Trovata subito! Ecco le chiavi della stanza.",
            "replyRo": "Găsită imediat! Iată cheile camerei."
          },
          {
            "it": "Boh, non lo so.",
            "ro": "Habar n-am, nu știu.",
            "quality": "ok",
            "replyIt": "Nessun problema, controlliamo insieme con il suo cognome!",
            "replyRo": "Nicio problemă, verificăm împreună după numele de familie!"
          }
        ]
      },
      {
        "npcIt": "La colazione è inclusa dalle sette alle dieci. Ha bisogno di qualcos'altro?",
        "npcRo": "Micul dejun este inclus între șapte și zece. Mai aveți nevoie de altceva?",
        "choices": [
          {
            "it": "Sì, per favore: qual è la password del Wi-Fi?",
            "ro": "Da, vă rog: care este parola de la Wi-Fi?",
            "quality": "perfect",
            "replyIt": "È scritta sulla tessera della camera: 'aurora2026'. Buona permanenza!",
            "replyRo": "Este scrisă pe cartela camerei: 'aurora2026'. Ședere plăcută!"
          },
          {
            "it": "No grazie, tutto a posto. A domani mattina!",
            "ro": "Nu mulțumesc, totul în regulă. Pe mâine dimineață!",
            "quality": "perfect",
            "replyIt": "Buonanotte e buon riposo!",
            "replyRo": "Noapte bună și odihnă plăcută!"
          },
          {
            "it": "Ho bisogno della polizia!",
            "ro": "Am nevoie de poliție!",
            "quality": "wrong",
            "replyIt": "Mamma mia, spero sia uno scherzo! Se serve qualcosa chiami la reception.",
            "replyRo": "Vai de mine, sper că e o glumă! Dacă aveți nevoie de ceva sunați la recepție."
          }
        ]
      }
    ]
  },
  {
    "id": "rp_pizzeria",
    "title": "La pizzerie",
    "npc": "Matteo • Cameriere",
    "level": "A1",
    "steps": [
      {
        "npcIt": "Buonasera! Benvenuti! Avete prenotato un tavolo?",
        "npcRo": "Bună seara! Bine ați venit! Ați rezervat o masă?",
        "choices": [
          {
            "it": "Buonasera! No, ma vorremmo un tavolo per due, se possibile.",
            "ro": "Bună seara! Nu, dar am dori o masă pentru doi, dacă e posibil.",
            "quality": "perfect",
            "replyIt": "Certamente, seguitemi pure vicino alla finestra!",
            "replyRo": "Desigur, urmați-mă liniștit lângă fereastră!"
          },
          {
            "it": "Tavolo due, grazie.",
            "ro": "Masă doi, mulțumesc.",
            "quality": "ok",
            "replyIt": "Nessun problema, accomodatevi qui!",
            "replyRo": "Nicio problemă, luați loc aici!"
          },
          {
            "it": "Vorrei un biglietto per Milano.",
            "ro": "Aș dori un bilet pentru Milano.",
            "quality": "wrong",
            "replyIt": "Haha, qui serviamo pizza, non treni! Prego, sedetevi qui.",
            "replyRo": "Haha, aici servim pizza, nu trenuri! Poftiți, așezați-vă aici."
          }
        ]
      },
      {
        "npcIt": "Perfetto. Che cosa ordinate da mangiare e da bere?",
        "npcRo": "Perfect. Ce comandați de mâncare și de băut?",
        "choices": [
          {
            "it": "Prendiamo due pizze margherita e una bottiglia d'acqua naturale.",
            "ro": "Luăm două pizza margherita și o sticlă de apă plată.",
            "quality": "perfect",
            "replyIt": "Ottima scelta, andiamo sul sicuro! Arrivano tra dieci minuti.",
            "replyRo": "Excelentă alegere, mergem la sigur! Ajung în zece minute."
          },
          {
            "it": "Una pasta piccante senza formaggio, per favore.",
            "ro": "O porție de paste picante fără brânză, vă rog.",
            "quality": "perfect",
            "replyIt": "Subito, lo segno per la cucina!",
            "replyRo": "Imediat, notez pentru bucătărie!"
          },
          {
            "it": "Ho sete di scuola.",
            "ro": "Mi-e sete de școală.",
            "quality": "wrong",
            "replyIt": "Intendi dell'acqua? Te la porto subito!",
            "replyRo": "Vrei să spui apă? Ți-o aduc imediat!"
          }
        ]
      },
      {
        "npcIt": "Com'era la pizza? Volete anche un dolce o il caffè?",
        "npcRo": "Cum a fost pizza? Doriți și un desert sau cafea?",
        "choices": [
          {
            "it": "Era deliziosa! Solo il conto, per favore. Possiamo pagare con la carta?",
            "ro": "A fost delicioasă! Doar nota, vă rog. Putem plăti cu cardul?",
            "quality": "perfect",
            "replyIt": "Certo, porto subito il POS. Grazie mille e buona serata!",
            "replyRo": "Desigur, aduc imediat POS-ul. Mulțumesc mult și o seară frumoasă!"
          },
          {
            "it": "Tutto ottimo! Prendiamo due gelati al pistacchio.",
            "ro": "Totul excelent! Luăm două înghețate de fistic.",
            "quality": "perfect",
            "replyIt": "Bravissimi, è la nostra specialità!",
            "replyRo": "Excelent, este specialitatea noastră!"
          },
          {
            "it": "Il magazzino è morbido.",
            "ro": "Depozitul e moale.",
            "quality": "wrong",
            "replyIt": "Haha, forse volevi dire che l'impasto era morbido! Ecco il conto.",
            "replyRo": "Haha, poate voiai să spui că aluatul era moale! Iată nota."
          }
        ]
      }
    ]
  },
  {
    "id": "rp_shop",
    "title": "La librărie (In libreria)",
    "npc": "Chiara • Libraia",
    "level": "A2",
    "steps": [
      {
        "npcIt": "Buongiorno! Cerchi un libro in particolare o dai solo un'occhiata?",
        "npcRo": "Bună ziua! Cauți o carte anume sau doar arunci o privire?",
        "choices": [
          {
            "it": "Buongiorno! Cerco un libro facile di racconti in italiano.",
            "ro": "Bună ziua! Caut o carte ușoară de povestiri în italiană.",
            "quality": "perfect",
            "replyIt": "Che bella idea! Abbiamo uno scaffale apposta per chi studia italiano.",
            "replyRo": "Ce idee frumoasă! Avem un raft special pentru cei care studiază italiana."
          },
          {
            "it": "Do solo un'occhiata, grazie mille!",
            "ro": "Doar arunc o privire, mulțumesc mult!",
            "quality": "perfect",
            "replyIt": "Fai pure con calma, se hai bisogno chiedi!",
            "replyRo": "Stai liniștit, dacă ai nevoie întreabă!"
          },
          {
            "it": "Vorrei noleggiare una camera.",
            "ro": "Aș dori să închiriez o cameră.",
            "quality": "wrong",
            "replyIt": "Qui siamo in libreria, non in albergo! Cerchi un libro?",
            "replyRo": "Aici suntem în librărie, nu la hotel! Cauți o carte?"
          }
        ]
      },
      {
        "npcIt": "Ecco questo volume livello A2 con glossario. Ti piace?",
        "npcRo": "Iată volumul acesta de nivel A2 cu glosar. Îți place?",
        "choices": [
          {
            "it": "Sì, mi piace molto! Quanto costa?",
            "ro": "Da, îmi place mult! Cât costă?",
            "quality": "perfect",
            "replyIt": "Costa dodici euro. Ti faccio subito lo scontrino alla cassa!",
            "replyRo": "Costă doisprezece euro. Îți fac imediat bonul la casă!"
          },
          {
            "it": "A dire il vero, vorrei qualcosa di leggermente più avanzato.",
            "ro": "Ca să spun adevărul, aș vrea ceva ușor mai avansat.",
            "quality": "perfect",
            "replyIt": "Allora guarda questo B1 — vale davvero la pena!",
            "replyRo": "Atunci uită-te la acest B1 — chiar merită!"
          },
          {
            "it": "È troppo caldo.",
            "ro": "E prea cald.",
            "quality": "wrong",
            "replyIt": "Haha, intendi difficile? Proviamo con un livello A1!",
            "replyRo": "Haha, vrei să spui greu? Încercăm un nivel A1!"
          }
        ]
      }
    ]
  }
];

const GRAMMAR_DATA = {
  "pronunciation": [
    {
      "rule": "C + e / i → CE / CI",
      "sound": "Exact ca în română (ce, ci).",
      "examples": [
        "cena (ce-na)",
        "ciao (ciao)",
        "cinque (cin-cue)"
      ]
    },
    {
      "rule": "CH + e / i → CHE / CHI",
      "sound": "Ca în română: che, chi (sunet dur K).",
      "examples": [
        "che cosa (che co-za)",
        "chiave (chia-ve)",
        "perché (per-che)"
      ]
    },
    {
      "rule": "G + e / i → GE / GI",
      "sound": "Exact ca în română: ge, gi.",
      "examples": [
        "gelato (ge-la-to)",
        "giorno (gior-no)"
      ]
    },
    {
      "rule": "GH + e / i → GHE / GHI",
      "sound": "Ca în română: ghe, ghi.",
      "examples": [
        "spaghetti (spa-ghet-ti)",
        "ghiaccio (ghia-cio)"
      ]
    },
    {
      "rule": "GLI → LYI (l muiat)",
      "sound": "Ca un 'li' moale și lipit.",
      "examples": [
        "famiglia (fa-mi-lya)",
        "biglietto (bi-lyet-to)",
        "scegliere (șe-lye-re)"
      ]
    },
    {
      "rule": "GN → NY (n muiat)",
      "sound": "Ca 'ni' lipit rapid.",
      "examples": [
        "bagno (ba-nyo)",
        "lasagna (la-za-nya)",
        "ogni (o-nyi)"
      ]
    },
    {
      "rule": "SC + e / i → ȘE / ȘI",
      "sound": "Exact ca 'șe / și' în română.",
      "examples": [
        "uscita (u-și-ta)",
        "pesce (pe-șe)",
        "scendere (șen-de-re)"
      ]
    },
    {
      "rule": "H la început",
      "sound": "ÎNTOTDEAUNA complet mut!",
      "examples": [
        "ho (o)",
        "hai (ai)",
        "hotel (o-tel)"
      ]
    },
    {
      "rule": "Z / ZZ → Ț sau DZ",
      "sound": "Dubla consoană se pronunță mai lung și apăsat.",
      "examples": [
        "grazie (gra-ție)",
        "piazza (piaț-ța)",
        "zaino (dzai-no)"
      ]
    }
  ],
  "articles": [
    {
      "type": "Masculin singular — il",
      "when": "Înainte de consoană normală.",
      "example": "il libro, il treno, il cane"
    },
    {
      "type": "Masculin singular — lo",
      "when": "Înainte de s+consoană, z, ps, gn, x, y.",
      "example": "lo studente, lo zaino, lo sport"
    },
    {
      "type": "Masculin singular — l'",
      "when": "Înainte de vocală.",
      "example": "l'amico, l'albergo, l'orario"
    },
    {
      "type": "Feminin singular — la",
      "when": "Înainte de consoană.",
      "example": "la casa, la pizza, la strada"
    },
    {
      "type": "Feminin singular — l'",
      "when": "Înainte de vocală.",
      "example": "l'acqua, l'amica, l'officina"
    },
    {
      "type": "Plural masculin — i / gli",
      "when": "i (consoane normale) / gli (vocale, s+cons., z).",
      "example": "i libri, gli amici, gli studenti"
    },
    {
      "type": "Plural feminin — le",
      "when": "Pentru TOATE substantivele feminine la plural.",
      "example": "le case, le amiche, le acque"
    }
  ],
  "prepositions": [
    {
      "type": "A (la / spre) → al, allo, all', alla, ai, agli, alle",
      "when": "Direcție, orașe (a Roma) sau ore (alle otto).",
      "example": "Vado alla stazione. Ci vediamo alle cinque."
    },
    {
      "type": "IN (în) → nel, nello, nell', nella, nei, negli, nelle",
      "when": "Țări (in Italia), spații interioare, mijloace de transport.",
      "example": "Il libro è nello zaino. Abito in Romania."
    },
    {
      "type": "DI (de / al) → del, dello, dell', della, dei, degli, delle",
      "when": "Posesie, materie sau cantitate nespecificată.",
      "example": "La chiave della stanza. Vorrei dell'acqua."
    },
    {
      "type": "DA (de la / la cineva) → dal, dallo, dall', dalla, dai, dagli, dalle",
      "when": "Punct de plecare sau acasă/la cabinetul unei persoane.",
      "example": "Il treno parte dal binario tre."
    },
    {
      "type": "SU (pe) → sul, sullo, sull', sulla, sui, sugli, sulle",
      "when": "Poziție pe o suprafață sau subiectul unui text.",
      "example": "Il caffè è sul tavolo."
    }
  ],
  "questions": [
    {
      "it": "Chi?",
      "ro": "Cine?",
      "ex": "Chi è quella persona?"
    },
    {
      "it": "Che cosa? / Cosa?",
      "ro": "Ce?",
      "ex": "Che cosa fai stasera?"
    },
    {
      "it": "Dove?",
      "ro": "Unde?",
      "ex": "Dove abiti?"
    },
    {
      "it": "Quando?",
      "ro": "Când?",
      "ex": "Quando parte il treno?"
    },
    {
      "it": "Perché?",
      "ro": "De ce? / Pentru că",
      "ex": "Perché studi l'italiano?"
    },
    {
      "it": "Come?",
      "ro": "Cum?",
      "ex": "Come si scrive il tuo nome?"
    },
    {
      "it": "Quanto / Quanti?",
      "ro": "Cât / Câți?",
      "ex": "Quanti anni hai?"
    },
    {
      "it": "Quale?",
      "ro": "Care?",
      "ex": "Qual è il tuo colore preferito?"
    }
  ]
};
