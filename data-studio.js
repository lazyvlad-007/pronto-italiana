// PRONTO v7.1 — Structural Patterns (16 with synonyms), Shadowing Studio (15) & Daily Journal Prompts (14)
const PATTERNS_DATA = [
  {
    "id": "pat01",
    "level": "A1",
    "frame": "Vorrei + [substantiv / infinitiv]",
    "meaning": "Aș dori... (forma politicoasă esențială)",
    "explain": "Condiționalul lui 'volere'. Înlocuiește 'voglio' în orice bar, magazin sau gară.",
    "examples": [
      {
        "it": "Vorrei un biglietto per Torino, per favore.",
        "ro": "Aș dori un bilet pentru Torino, vă rog."
      },
      {
        "it": "Vorrei capire meglio questa regola.",
        "ro": "Aș dori să înțeleg mai bine regula aceasta."
      }
    ],
    "drill": {
      "promptRo": "Aș dori să rezerv o masă pentru doi.",
      "template": "___ prenotare un tavolo per due.",
      "answer": "Vorrei",
      "alt": [
        "Voglio",
        "Desidererei",
        "Mi piacerebbe",
        "Posso"
      ]
    }
  },
  {
    "id": "pat02",
    "level": "A1",
    "frame": "Ho bisogno di + [substantiv / infinitiv]",
    "meaning": "Am nevoie de / să...",
    "explain": "Nu uita niciodată prepoziția 'di' după 'bisogno'.",
    "examples": [
      {
        "it": "Ho bisogno di un attrezzo per il legno.",
        "ro": "Am nevoie de o unealtă pentru lemn."
      },
      {
        "it": "Abbiamo bisogno di riposare un po'.",
        "ro": "Avem nevoie să ne odihnim puțin."
      }
    ],
    "drill": {
      "promptRo": "Am nevoie de o informație.",
      "template": "Ho ___ un'informazione.",
      "answer": "bisogno di",
      "alt": [
        "necessità di",
        "bisogno d'"
      ]
    }
  },
  {
    "id": "pat03",
    "level": "A2",
    "frame": "Stare + [gerundio: -ando / -endo]",
    "meaning": "Acțiune chiar în desfășurare (chiar acum)",
    "explain": "Echivalentul lui '-ing' din engleză: sto studiando, stai mangiando, sta piovendo.",
    "examples": [
      {
        "it": "Sto lavorando a un nuovo progetto.",
        "ro": "Lucrez chiar acum la un proiect nou."
      },
      {
        "it": "Che cosa stai leggendo in questo periodo?",
        "ro": "Ce citești în perioada asta?"
      }
    ],
    "drill": {
      "promptRo": "Învăț chiar acum italiană.",
      "template": "___ studiando l'italiano.",
      "answer": "Sto",
      "alt": [
        "Io sto"
      ]
    }
  },
  {
    "id": "pat04",
    "level": "A2",
    "frame": "Non vedo l'ora di + [infinitiv]",
    "meaning": "Abia aștept să...",
    "explain": "Una dintre cele mai naturale expresii italiene; cere mereu 'di' + infinitiv.",
    "examples": [
      {
        "it": "Non vedo l'ora di salire in montagna.",
        "ro": "Abia aștept să urc la munte."
      },
      {
        "it": "Non vedo l'ora di visitare Firenze.",
        "ro": "Abia aștept să vizitez Florența."
      }
    ],
    "drill": {
      "promptRo": "Abia aștept să plec mâine.",
      "template": "Non vedo ___ partire domani.",
      "answer": "l'ora di",
      "alt": [
        "l'ora di",
        "ora di"
      ]
    }
  },
  {
    "id": "pat05",
    "level": "A2",
    "frame": "Avere voglia di + [substantiv / infinitiv]",
    "meaning": "A avea chef de / să...",
    "explain": "Mult mai natural decât 'voglio' când exprimi o dorință relaxată de moment.",
    "examples": [
      {
        "it": "Ho voglia di una bella passeggiata nel bosco.",
        "ro": "Am chef de o plimbare faină prin pădure."
      },
      {
        "it": "Stasera non ho voglia di guardare schermi.",
        "ro": "Diseară nu am chef să mă uit la ecrane."
      }
    ],
    "drill": {
      "promptRo": "Am chef să joc șah.",
      "template": "Ho ___ giocare a scacchi.",
      "answer": "voglia di",
      "alt": [
        "desiderio di",
        "piacere di"
      ]
    }
  },
  {
    "id": "pat06",
    "level": "A2",
    "frame": "Prima di + [infinitiv] / Dopo aver(e) + [participiu]",
    "meaning": "Înainte să... / După ce am...",
    "explain": "Cu același subiect, italiana preferă infinitivul (prima di uscire, prima di dormire).",
    "examples": [
      {
        "it": "Chiudi la finestra prima di uscire.",
        "ro": "Închide fereastra înainte să ieși."
      },
      {
        "it": "Ricorda di convalidare il biglietto prima di salire.",
        "ro": "Amintește-ți să validezi biletul înainte să urci."
      }
    ],
    "drill": {
      "promptRo": "Citesc zece pagini înainte să dorm.",
      "template": "Leggo dieci pagine ___ dormire.",
      "answer": "prima di",
      "alt": [
        "prima di andare a"
      ]
    }
  },
  {
    "id": "pat07",
    "level": "A2",
    "frame": "Ci vuole / Ci vogliono + [timp / lucru]",
    "meaning": "Este nevoie de / Durează...",
    "explain": "Singular: ci vuole (un'ora, pazienza). Plural: ci vogliono (due ore, dieci minuti).",
    "examples": [
      {
        "it": "Ci vuole molta pazienza per costruire bene.",
        "ro": "Este nevoie de multă răbdare ca să construiești bine."
      },
      {
        "it": "Ci vogliono venti minuti a piedi fino alla stazione.",
        "ro": "Durează douăzeci de minute pe jos până la gară."
      }
    ],
    "drill": {
      "promptRo": "Durează o oră până pe vârf.",
      "template": "___ un'ora fino alla vetta.",
      "answer": "Ci vuole",
      "alt": [
        "Serve",
        "Occorre",
        "Ci vorrà"
      ]
    }
  },
  {
    "id": "pat08",
    "level": "B1",
    "frame": "Metterci + [timp] + a + [infinitiv]",
    "meaning": "Îmi ia [timp] ca să fac ceva (personal)",
    "explain": "Spre deosebire de 'ci vuole' (impersonal), 'metterci' se conjugă: ci metto, ci metti, ci mette...",
    "examples": [
      {
        "it": "Ci metto quindici minuti ad arrivare a scuola.",
        "ro": "Îmi ia cincisprezece minute să ajung la școală."
      },
      {
        "it": "Quanto tempo ci hai messo a risolvere il problema?",
        "ro": "Cât timp ți-a luat să rezolvi problema?"
      }
    ],
    "drill": {
      "promptRo": "Îmi ia zece minute să mă pregătesc.",
      "template": "___ dieci minuti a prepararmi.",
      "answer": "Ci metto",
      "alt": [
        "Impiego",
        "Io ci metto"
      ]
    }
  },
  {
    "id": "pat09",
    "level": "B1",
    "frame": "Farcela (ce la faccio / non ce la faccio)",
    "meaning": "A reuși / A face față (colocvial esențial)",
    "explain": "Verbul pronominal #1 al italienilor. 'Ce la fai?' = Reușești? / Poți?",
    "examples": [
      {
        "it": "È una salita ripida, ma ce la facciamo!",
        "ro": "E un urcuș abrupt, dar reușim!"
      },
      {
        "it": "Scusa, stasera sono troppo stanco, non ce la faccio.",
        "ro": "Scuze, diseară sunt prea obosit, nu mai pot."
      }
    ],
    "drill": {
      "promptRo": "E greu, dar eu reușesc!",
      "template": "È difficile, ma io ___!",
      "answer": "ce la faccio",
      "alt": [
        "riuscirò",
        "riesco",
        "ce la farò",
        "posso farcela"
      ]
    }
  },
  {
    "id": "pat10",
    "level": "B1",
    "frame": "Vale la pena (di) + [infinitiv]",
    "meaning": "Merită efortul să...",
    "explain": "Se folosește des cu 'ne' înainte: 'Ne vale davvero la pena!' (Chiar merită!).",
    "examples": [
      {
        "it": "Vale la pena studiare quindici minuti ogni giorno.",
        "ro": "Merită să studiezi cincisprezece minute în fiecare zi."
      },
      {
        "it": "La fila è lunga, ma ne vale davvero la pena.",
        "ro": "Coada e lungă, dar chiar merită."
      }
    ],
    "drill": {
      "promptRo": "Merită să vizitezi Veneția.",
      "template": "___ visitare Venezia.",
      "answer": "Vale la pena",
      "alt": [
        "Merita",
        "Ne vale la pena",
        "Vale la pena di"
      ]
    }
  },
  {
    "id": "pat11",
    "level": "B1",
    "frame": "Rendersi conto di / che...",
    "meaning": "A-și da seama de / că...",
    "explain": "Verb reflexiv neregulat la participiu: mi sono reso conto (mi-am dat seama).",
    "examples": [
      {
        "it": "Non mi sono reso conto dell'orario.",
        "ro": "Nu mi-am dat seama cât e ceasul."
      },
      {
        "it": "Ti rendi conto di quanto hai migliorato?",
        "ro": "Îți dai seama cât de mult ai progresat?"
      }
    ],
    "drill": {
      "promptRo": "Îmi dau seama că nu e ușor.",
      "template": "Mi ___ che non è facile.",
      "answer": "rendo conto",
      "alt": [
        "accorgo",
        "sono reso conto"
      ]
    }
  },
  {
    "id": "pat12",
    "level": "B1",
    "frame": "Essere abituato a + [infinitiv / substantiv]",
    "meaning": "A fi obișnuit să / cu...",
    "explain": "Se acordă în gen și număr: abituato (m), abituata (f), abituati (pl).",
    "examples": [
      {
        "it": "Sono abituato a svegliarmi presto la mattina.",
        "ro": "Sunt obișnuit să mă trezesc devreme dimineața."
      },
      {
        "it": "Siamo abituati al freddo d'inverno.",
        "ro": "Suntem obișnuiți cu frigul iarna."
      }
    ],
    "drill": {
      "promptRo": "Sunt obișnuit să învăț singur.",
      "template": "Sono ___ studiare da solo.",
      "answer": "abituato a",
      "alt": [
        "abituata a",
        "solito"
      ]
    }
  },
  {
    "id": "pat13",
    "level": "A2",
    "frame": "Senza + [infinitiv / substantiv]",
    "meaning": "Fără să... / Fără...",
    "explain": "În română spunem 'fără să + conjunctiv', în italiană e mult mai simplu: senza + infinitiv!",
    "examples": [
      {
        "it": "Ho risolto l'esercizio senza guardare la soluzione.",
        "ro": "Am rezolvat exercițiul fără să mă uit la soluție."
      },
      {
        "it": "Studio meglio senza distrazioni.",
        "ro": "Învăț mai bine fără distrageri."
      }
    ],
    "drill": {
      "promptRo": "Am găsit o soluție fără să mă grăbesc.",
      "template": "Ho trovato una soluzione ___ avere fretta.",
      "answer": "senza",
      "alt": [
        "senza dover"
      ]
    }
  },
  {
    "id": "pat14",
    "level": "B1",
    "frame": "Come mai + [propoziție]?",
    "meaning": "Cum de...? / Cum se face că...?",
    "explain": "O alternativă mult mai naturală și mai caldă la 'Perché?' când ești curios sau surprins.",
    "examples": [
      {
        "it": "Come mai il treno è in ritardo oggi?",
        "ro": "Cum de are trenul întârziere azi?"
      },
      {
        "it": "Come mai studi l'italiano da solo?",
        "ro": "Cum se face că studiezi italiana singur?"
      }
    ],
    "drill": {
      "promptRo": "Cum de e închis magazinul azi?",
      "template": "___ il negozio è chiuso oggi?",
      "answer": "Come mai",
      "alt": [
        "Perché",
        "Come si spiega che"
      ]
    }
  },
  {
    "id": "pat15",
    "level": "B1",
    "frame": "Nonostante + [substantiv / il fatto che]",
    "meaning": "În ciuda (faptului că)...",
    "explain": "Conector esențial de nivel B1 care face frazele tale să sune cursiv și matur.",
    "examples": [
      {
        "it": "Siamo arrivati in vetta nonostante il vento forte.",
        "ro": "Am ajuns pe vârf în ciuda vântului puternic."
      },
      {
        "it": "Nonostante la stanchezza, ha finito il progetto.",
        "ro": "În ciuda oboselii, a terminat proiectul."
      }
    ],
    "drill": {
      "promptRo": "Am ieșit în ciuda ploii.",
      "template": "Siamo usciti ___ la pioggia.",
      "answer": "nonostante",
      "alt": [
        "malgrado"
      ]
    }
  },
  {
    "id": "pat16",
    "level": "A2",
    "frame": "Appena + [trecut / viitor]",
    "meaning": "De îndată ce / Tocmai ce...",
    "explain": "Două sensuri utile: 'Ho appena finito' (Tocmai am terminat) și 'Appena arrivo, ti scrivo' (De îndată ce ajung, îți scriu).",
    "examples": [
      {
        "it": "Ho appena finito di leggere questo capitolo.",
        "ro": "Tocmai am terminat de citit capitolul acesta."
      },
      {
        "it": "Appena arrivo alla stazione ti mando un messaggio.",
        "ro": "De îndată ce ajung la gară îți trimit un mesaj."
      }
    ],
    "drill": {
      "promptRo": "Tocmai am terminat exercițiul.",
      "template": "Ho ___ finito l'esercizio.",
      "answer": "appena",
      "alt": [
        "giusto",
        "ora"
      ]
    }
  }
];

const SHADOWING_DATA = [
  {
    "id": "sh01",
    "level": "A1",
    "focus": "Intonație de bar & politețe",
    "it": "Buongiorno! Vorrei un caffè al banco e un cornetto alla crema, per favore.",
    "ro": "Bună dimineața! Aș dori o cafea la bar și un croissant cu cremă, vă rog."
  },
  {
    "id": "sh02",
    "level": "A1",
    "focus": "Sunetul GLI & dubla T",
    "it": "Devo comprare un biglietto di andata e ritorno per la mia famiglia.",
    "ro": "Trebuie să cumpăr un bilet dus-întors pentru familia mea."
  },
  {
    "id": "sh03",
    "level": "A1",
    "focus": "Ritm rapid în gară",
    "it": "Mi scusi, da quale binario parte il prossimo treno per Firenze?",
    "ro": "Mă scuzați, de la ce peron pleacă următorul tren spre Florența?"
  },
  {
    "id": "sh04",
    "level": "A1",
    "focus": "Sunetul GN & vocale clare",
    "it": "Ogni giorno studio l'italiano quindici minuti senza distrazioni.",
    "ro": "În fiecare zi studiez italiana cincisprezece minute fără distrageri."
  },
  {
    "id": "sh05",
    "level": "A1",
    "focus": "Sunetul SC + E / I",
    "it": "Stasera usciamo presto e scendiamo alla prossima fermata.",
    "ro": "Diseară ieșim devreme și coborâm la următoarea stație."
  },
  {
    "id": "sh06",
    "level": "A2",
    "focus": "H mut & legarea cuvintelor",
    "it": "Ho appena finito il progetto e adesso ho voglia di una passeggiata.",
    "ro": "Tocmai am terminat proiectul și acum am chef de o plimbare."
  },
  {
    "id": "sh07",
    "level": "A2",
    "focus": "Falsi Amici în vorbire reală",
    "it": "Guarda che bel panorama! Saliamo fino all'ultimo piano.",
    "ro": "Privește ce panoramă frumoasă! Urcăm până la ultimul etaj."
  },
  {
    "id": "sh08",
    "level": "A2",
    "focus": "Expresii colocviale naturale",
    "it": "Tranquillo, ci penso io! In fin dei conti non è così difficile.",
    "ro": "Stai liniștit, mă ocup eu! La urma urmei nu este atât de greu."
  },
  {
    "id": "sh09",
    "level": "A2",
    "focus": "Prepoziții articulate cursive",
    "it": "Le chiavi sono nello zaino, mentre il quaderno è sulla scrivania.",
    "ro": "Cheile sunt în rucsac, în timp ce caietul este pe birou."
  },
  {
    "id": "sh10",
    "level": "A2",
    "focus": "Consoane duble (ZZ, TT, LL)",
    "it": "Ci incontriamo in piazza alle otto davanti alla vecchia libreria.",
    "ro": "Ne întâlnim în piață la opt în fața vechii librării."
  },
  {
    "id": "sh11",
    "level": "B1",
    "focus": "Cadență de conversație B1",
    "it": "A dire il vero, all'inizio facevo molti errori, ma poco a poco ho capito la logica.",
    "ro": "Ca să spun adevărul, la început făceam multe greșeli, dar treptat am înțeles logica."
  },
  {
    "id": "sh12",
    "level": "B1",
    "focus": "Articulare clară pe propoziție lungă",
    "it": "Nonostante il vento freddo, siamo arrivati in vetta prima del tramonto.",
    "ro": "În ciuda vântului rece, am ajuns pe vârf înainte de apus."
  },
  {
    "id": "sh13",
    "level": "B1",
    "focus": "Structura 'metterci'",
    "it": "Quanto tempo ci hai messo a costruire quello sgabello di legno?",
    "ro": "Cât timp ți-a luat să construiești scăunelul acela din lemn?"
  },
  {
    "id": "sh14",
    "level": "B1",
    "focus": "Structura 'farcela' & entuziasm",
    "it": "La salita è ripida, ma sono sicuro che ce la facciamo senza problemi!",
    "ro": "Urcușul e abrupt, dar sunt sigur că reușim fără probleme!"
  },
  {
    "id": "sh15",
    "level": "B1",
    "focus": "Ton natural de povestire",
    "it": "Prima di tutto dobbiamo controllare l'orario, altrimenti perdiamo l'autobus.",
    "ro": "În primul rând trebuie să verificăm orarul, altfel pierdem autobuzul."
  }
];

const JOURNAL_PROMPTS = [
  {
    "it": "Che cosa hai fatto oggi di interessante?",
    "ro": "Ce ai făcut interesant astăzi?"
  },
  {
    "it": "Descrivi la tua routine della mattina in 3 frasi.",
    "ro": "Descrie rutina ta de dimineață în 3 propoziții."
  },
  {
    "it": "Qual è un posto in Italia che vorresti visitare e perché?",
    "ro": "Care este un loc din Italia pe care ai vrea să-l vizitezi și de ce?"
  },
  {
    "it": "Che cosa ti piace fare quando vuoi staccare dagli schermi?",
    "ro": "Ce îți place să faci când vrei să te deconectezi de la ecrane?"
  },
  {
    "it": "Racconta un piccolo progetto che stai costruendo o studiando.",
    "ro": "Povestește despre un mic proiect pe care îl construiești sau studiezi."
  },
  {
    "it": "Preferisci la montagna o il mare? Spiega il motivo.",
    "ro": "Preferi muntele sau marea? Explică motivul."
  },
  {
    "it": "Che cosa hai mangiato oggi a pranzo o a cena?",
    "ro": "Ce ai mâncat azi la prânz sau la cină?"
  },
  {
    "it": "Qual è una buona abitudine che vuoi mantenere quest'anno?",
    "ro": "Care este un obicei bun pe care vrei să-l păstrezi anul acesta?"
  },
  {
    "it": "Descrivi il tempo di oggi fuori dalla tua finestra.",
    "ro": "Descrie vremea de azi de afară de la fereastra ta."
  },
  {
    "it": "Qual è la materia scolastica che trovi più logica e perché?",
    "ro": "Care este materia școlară pe care o găsești cea mai logică și de ce?"
  },
  {
    "it": "Immagina di ordinare al bar in Italia: scrivi il tuo dialogo.",
    "ro": "Imaginează-ți că comanzi la bar în Italia: scrie dialogul tău."
  },
  {
    "it": "Che cosa hai imparato di nuovo questa settimana?",
    "ro": "Ce ai învățat nou săptămâna aceasta?"
  },
  {
    "it": "Quale libro, serie o gioco ti ha colpito di recente?",
    "ro": "Ce carte, serial sau joc te-a impresionat recent?"
  },
  {
    "it": "Come immagini una giornata perfetta nel weekend?",
    "ro": "Cum îți imaginezi o zi perfectă de weekend?"
  }
];

const JOURNAL_CONNECTORS = ["Prima di tutto,", "Di solito", "Oggi", "Ieri", "Poi", "Invece", "Quindi", "Nonostante", "Secondo me,", "Alla fine,", "Per fortuna", "Purtroppo"];
