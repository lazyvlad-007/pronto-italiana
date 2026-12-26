// PRONTO Studio v7.1 — Curated Italian-Romanian Vocabulary (300 entries with synonyms)
const DEFAULT_VOCAB = [
  {
    "id": "b01",
    "it": "Ciao",
    "ro": "Salut / Pa",
    "cat": "Bază",
    "pron": "ciao",
    "exIt": "Ciao Marco, come stai?",
    "exRo": "Salut Marco, ce mai faci?",
    "level": "A1",
    "alt": [
      "Salve",
      "Buongiorno",
      "Ehi",
      "Arrivederci",
      "Ci vediamo",
      "Addio",
      "Ciao ciao"
    ]
  },
  {
    "id": "b02",
    "it": "Buongiorno",
    "ro": "Bună ziua / Bună dimineața",
    "cat": "Bază",
    "pron": "buon-gior-no",
    "exIt": "Buongiorno a tutti!",
    "exRo": "Bună ziua tuturor!",
    "level": "A1",
    "alt": [
      "Buondì",
      "Salve",
      "Ciao",
      "Buon giorno"
    ]
  },
  {
    "id": "b03",
    "it": "Buonasera",
    "ro": "Bună seara",
    "cat": "Bază",
    "pron": "buo-na-se-ra",
    "exIt": "Buonasera, un tavolo per due.",
    "exRo": "Bună seara, o masă pentru doi.",
    "level": "A1",
    "alt": [
      "Buona sera",
      "Salve"
    ]
  },
  {
    "id": "b04",
    "it": "Buonanotte",
    "ro": "Noapte bună",
    "cat": "Bază",
    "pron": "buo-na-not-te",
    "exIt": "Buonanotte, a domani!",
    "exRo": "Noapte bună, pe mâine!",
    "level": "A1",
    "alt": [
      "Buona notte",
      "Notte"
    ]
  },
  {
    "id": "b05",
    "it": "Arrivederci",
    "ro": "La revedere",
    "cat": "Bază",
    "pron": "ar-ri-ve-der-ci",
    "exIt": "Grazie mille, arrivederci!",
    "exRo": "Mulțumesc mult, la revedere!",
    "level": "A1",
    "alt": [
      "Arrivederla",
      "Ciao",
      "A presto",
      "Ci vediamo",
      "Salve"
    ]
  },
  {
    "id": "b06",
    "it": "A presto",
    "ro": "Pe curând",
    "cat": "Bază",
    "pron": "a pres-to",
    "exIt": "Ci vediamo a presto!",
    "exRo": "Ne vedem pe curând!",
    "level": "A1",
    "alt": [
      "Ci vediamo presto",
      "A tra poco",
      "A fra poco",
      "Ci vediamo"
    ]
  },
  {
    "id": "b07",
    "it": "Grazie mille",
    "ro": "Mulțumesc mult",
    "cat": "Bază",
    "pron": "gra-ție mil-le",
    "exIt": "Grazie mille per il tuo aiuto.",
    "exRo": "Mulțumesc mult pentru ajutorul tău.",
    "level": "A1",
    "alt": [
      "Grazie",
      "Molte grazie",
      "Grazie tante",
      "Ti ringrazio",
      "La ringrazio",
      "Tante grazie"
    ]
  },
  {
    "id": "b08",
    "it": "Prego",
    "ro": "Cu plăcere / Poftiți",
    "cat": "Bază",
    "pron": "pre-go",
    "exIt": "Grazie! — Prego, di niente.",
    "exRo": "Mulțumesc! — Cu plăcere, pentru puțin.",
    "level": "A1",
    "alt": [
      "Di niente",
      "Figurati",
      "Di nulla",
      "Non c'è di che",
      "Si figuri",
      "Prego!"
    ]
  },
  {
    "id": "b09",
    "it": "Per favore",
    "ro": "Te rog / Vă rog",
    "cat": "Bază",
    "pron": "per fa-vo-re",
    "exIt": "Un caffè, per favore.",
    "exRo": "O cafea, vă rog.",
    "level": "A1",
    "alt": [
      "Per piacere",
      "Per cortesia",
      "Ti prego",
      "La prego",
      "Gentilmente"
    ]
  },
  {
    "id": "b10",
    "it": "Scusa / Mi scusi",
    "ro": "Scuză-mă / Mă scuzați",
    "cat": "Bază",
    "pron": "scu-za / mi scu-zi",
    "exIt": "Mi scusi, dov'è la stazione?",
    "exRo": "Mă scuzați, unde este gara?",
    "level": "A1",
    "alt": [
      "Scusami",
      "Scusi",
      "Perdonami",
      "Chiedo scusa",
      "Scusa",
      "Mi scusi"
    ]
  },
  {
    "id": "b11",
    "it": "Mi dispiace",
    "ro": "Îmi pare rău",
    "cat": "Bază",
    "pron": "mi dis-pia-ce",
    "exIt": "Mi dispiace, sono in ritardo.",
    "exRo": "Îmi pare rău, am întârziat.",
    "level": "A1",
    "alt": [
      "Scusa",
      "Scusami",
      "Peccato",
      "Mi scusi",
      "Sono dispiaciuto"
    ]
  },
  {
    "id": "b12",
    "it": "Piacere",
    "ro": "Încântat de cunoștință",
    "cat": "Bază",
    "pron": "pia-ce-re",
    "exIt": "Ciao, sono Luca. — Piacere!",
    "exRo": "Salut, sunt Luca. — Încântat!",
    "level": "A1",
    "alt": [
      "Molto piacere",
      "Piacere mio",
      "Piacere di conoscerti",
      "Lieto"
    ]
  },
  {
    "id": "b13",
    "it": "Come stai?",
    "ro": "Ce mai faci?",
    "cat": "Bază",
    "pron": "co-me stai?",
    "exIt": "Ciao Giulia, come stai oggi?",
    "exRo": "Salut Giulia, ce mai faci azi?",
    "level": "A1",
    "alt": [
      "Come va?",
      "Come va",
      "Come stai",
      "Tutto bene?",
      "Come ti senti?"
    ]
  },
  {
    "id": "b14",
    "it": "Tutto bene",
    "ro": "Totul bine",
    "cat": "Bază",
    "pron": "tut-to be-ne",
    "exIt": "Sì, tutto bene, grazie!",
    "exRo": "Da, totul bine, mulțumesc!",
    "level": "A1",
    "alt": [
      "Bene",
      "Benissimo",
      "Tutto a posto",
      "Va bene",
      "Molto bene"
    ]
  },
  {
    "id": "b15",
    "it": "Non lo so",
    "ro": "Nu știu",
    "cat": "Bază",
    "pron": "non lo so",
    "exIt": "Non lo so ancora, vediamo domani.",
    "exRo": "Nu știu încă, vedem mâine.",
    "level": "A1",
    "alt": [
      "Boh",
      "Non saprei",
      "Non so",
      "Chi lo sa"
    ]
  },
  {
    "id": "b16",
    "it": "Benvenuto",
    "ro": "Bine ai venit",
    "cat": "Bază",
    "pron": "ben-ve-nu-to",
    "exIt": "Benvenuto in Italia!",
    "exRo": "Bine ai venit în Italia!",
    "level": "A1",
    "alt": [
      "Benvenuta",
      "Benvenuti",
      "Benvenute"
    ]
  },
  {
    "id": "b17",
    "it": "Mi chiamo...",
    "ro": "Mă numesc...",
    "cat": "Bază",
    "pron": "mi chia-mo",
    "exIt": "Ciao, mi chiamo Vlad.",
    "exRo": "Salut, mă numesc Vlad.",
    "level": "A1",
    "alt": [
      "Mi chiamo",
      "Sono",
      "Il mio nome è"
    ]
  },
  {
    "id": "b18",
    "it": "Di dove sei?",
    "ro": "De unde ești?",
    "cat": "Bază",
    "pron": "di do-ve sei?",
    "exIt": "Di dove sei? — Sono della Romania.",
    "exRo": "De unde ești? — Sunt din România.",
    "level": "A1",
    "alt": [
      "Da dove vieni?",
      "Di dove sei",
      "Da dove vieni"
    ]
  },
  {
    "id": "b19",
    "it": "Buona giornata",
    "ro": "O zi bună",
    "cat": "Bază",
    "pron": "buo-na gior-na-ta",
    "exIt": "Grazie, buona giornata anche a te!",
    "exRo": "Mulțumesc, o zi bună și ție!",
    "level": "A1",
    "alt": [
      "Buon giorno",
      "Buongiorno"
    ]
  },
  {
    "id": "b20",
    "it": "A domani",
    "ro": "Pe mâine",
    "cat": "Bază",
    "pron": "a do-ma-ni",
    "exIt": "Ci sentiamo, a domani!",
    "exRo": "Ne auzim, pe mâine!",
    "level": "A1",
    "alt": [
      "Ci vediamo domani",
      "Fino a domani"
    ]
  },
  {
    "id": "b21",
    "it": "Permesso?",
    "ro": "Îmi permiteți? (la intrare)",
    "cat": "Bază",
    "pron": "per-mes-so?",
    "exIt": "Permesso, posso entrare?",
    "exRo": "Îmi permiteți, pot intra?",
    "level": "A2",
    "alt": [
      "Posso entrare?",
      "È permesso?",
      "Permesso"
    ]
  },
  {
    "id": "b22",
    "it": "Complimenti!",
    "ro": "Felicitări! / Bravo!",
    "cat": "Bază",
    "pron": "com-pli-men-ti",
    "exIt": "Complimenti per il tuo italiano!",
    "exRo": "Felicitări pentru italiana ta!",
    "level": "A2",
    "alt": [
      "Bravo",
      "Brava",
      "Bravi",
      "Congratulazioni",
      "Auguri"
    ]
  },
  {
    "id": "b23",
    "it": "Auguri!",
    "ro": "La mulți ani! / Felicitări!",
    "cat": "Bază",
    "pron": "au-gu-ri",
    "exIt": "Tanti auguri di buon compleanno!",
    "exRo": "La mulți ani de ziua ta!",
    "level": "A1",
    "alt": [
      "Buon compleanno",
      "Tanti auguri",
      "Felicitazioni",
      "Congratulazioni"
    ]
  },
  {
    "id": "b24",
    "it": "Non c'è di che",
    "ro": "N-ai pentru ce",
    "cat": "Bază",
    "pron": "non ce di che",
    "exIt": "Grazie! — Non c'è di che.",
    "exRo": "Mulțumesc! — N-ai pentru ce.",
    "level": "A2",
    "alt": [
      "Prego",
      "Figurati",
      "Di niente",
      "Di nulla",
      "Niente"
    ]
  },
  {
    "id": "c01",
    "it": "Non capisco",
    "ro": "Nu înțeleg",
    "cat": "Conversație",
    "pron": "non ca-pis-co",
    "exIt": "Scusa, non capisco questa parola.",
    "exRo": "Scuze, nu înțeleg cuvântul acesta.",
    "level": "A1",
    "alt": [
      "Non ho capito",
      "Non riesco a capire"
    ]
  },
  {
    "id": "c02",
    "it": "Puoi ripetere?",
    "ro": "Poți repeta?",
    "cat": "Conversație",
    "pron": "puoi ri-pe-te-re?",
    "exIt": "Puoi ripetere più lentamente?",
    "exRo": "Poți repeta mai rar?",
    "level": "A1",
    "alt": [
      "Può ripetere?",
      "Ripeti per favore",
      "Puoi ripetere",
      "Scusa, puoi ripetere?"
    ]
  },
  {
    "id": "c03",
    "it": "Come si dice...?",
    "ro": "Cum se spune...?",
    "cat": "Conversație",
    "pron": "co-me si di-ce?",
    "exIt": "Come si dice 'carte' in italiano?",
    "exRo": "Cum se spune 'carte' în italiană?",
    "level": "A1",
    "alt": [
      "Come si dice"
    ]
  },
  {
    "id": "c04",
    "it": "Che cosa significa?",
    "ro": "Ce înseamnă?",
    "cat": "Conversație",
    "pron": "che co-za si-nyi-fi-ca?",
    "exIt": "Che cosa significa questa frase?",
    "exRo": "Ce înseamnă propoziția aceasta?",
    "level": "A1",
    "alt": [
      "Cosa significa?",
      "Che significa?",
      "Cosa vuol dire?",
      "Che vuol dire?",
      "Che cosa vuol dire?"
    ]
  },
  {
    "id": "c05",
    "it": "D'accordo",
    "ro": "De acord",
    "cat": "Conversație",
    "pron": "dac-cor-do",
    "exIt": "Va bene, sono d'accordo con te.",
    "exRo": "Bine, sunt de acord cu tine.",
    "level": "A1",
    "alt": [
      "Va bene",
      "Ok",
      "Okay",
      "Sono d'accordo",
      "Perfetto",
      "Certo",
      "Ci sta"
    ]
  },
  {
    "id": "c06",
    "it": "Certo",
    "ro": "Desigur / Sigur",
    "cat": "Conversație",
    "pron": "cer-to",
    "exIt": "Certo, nessun problema!",
    "exRo": "Desigur, nicio problemă!",
    "level": "A1",
    "alt": [
      "Certamente",
      "Sicuro",
      "Sicuramente",
      "Ovviamente",
      "Senz'altro",
      "Sì"
    ]
  },
  {
    "id": "c07",
    "it": "Forse",
    "ro": "Poate",
    "cat": "Conversație",
    "pron": "for-se",
    "exIt": "Forse piove stasera.",
    "exRo": "Poate plouă diseară.",
    "level": "A1",
    "alt": [
      "Può darsi",
      "Magari",
      "Probabilmente"
    ]
  },
  {
    "id": "c08",
    "it": "Davvero?",
    "ro": "Chiar așa? / Serios?",
    "cat": "Conversație",
    "pron": "dav-ve-ro?",
    "exIt": "Hai vinto? Davvero?",
    "exRo": "Ai câștigat? Serios?",
    "level": "A1",
    "alt": [
      "Veramente?",
      "Sul serio?",
      "Ma dai?",
      "Davvero",
      "Veramente",
      "Sul serio"
    ]
  },
  {
    "id": "c09",
    "it": "Non importa",
    "ro": "Nu contează",
    "cat": "Conversație",
    "pron": "non im-por-ta",
    "exIt": "Non importa, riproviamo domani.",
    "exRo": "Nu contează, încercăm din nou mâine.",
    "level": "A2",
    "alt": [
      "Non fa niente",
      "Fa niente",
      "Non preoccuparti",
      "Tranquillo",
      "Lascia stare"
    ]
  },
  {
    "id": "c10",
    "it": "Hai ragione",
    "ro": "Ai dreptate",
    "cat": "Conversație",
    "pron": "ai ra-gio-ne",
    "exIt": "Sì, hai ragione tu.",
    "exRo": "Da, tu ai dreptate.",
    "level": "A2",
    "alt": [
      "È vero",
      "Esatto",
      "Giusto"
    ]
  },
  {
    "id": "c11",
    "it": "Mi piace molto",
    "ro": "Îmi place mult",
    "cat": "Conversație",
    "pron": "mi pia-ce mol-to",
    "exIt": "Mi piace molto la musica italiana.",
    "exRo": "Îmi place mult muzica italiană.",
    "level": "A1",
    "alt": [
      "Mi piace tantissimo",
      "Mi piace tanto",
      "Adoro",
      "Mi piace"
    ]
  },
  {
    "id": "c12",
    "it": "Secondo me",
    "ro": "După părerea mea",
    "cat": "Conversație",
    "pron": "se-con-do me",
    "exIt": "Secondo me è una buona idea.",
    "exRo": "După părerea mea e o idee bună.",
    "level": "A2",
    "alt": [
      "A mio parere",
      "Per me",
      "A parer mio",
      "Penso che"
    ]
  },
  {
    "id": "c13",
    "it": "In bocca al lupo",
    "ro": "Mult noroc! (baftă)",
    "cat": "Conversație",
    "pron": "in boc-ca al lu-po",
    "exIt": "In bocca al lupo per l'esame!",
    "exRo": "Mult succes la examen!",
    "level": "A2",
    "alt": [
      "Buona fortuna",
      "Auguri",
      "Buona sorte"
    ]
  },
  {
    "id": "c14",
    "it": "Che bello!",
    "ro": "Ce frumos! / Super!",
    "cat": "Conversație",
    "pron": "che bel-lo!",
    "exIt": "Che bello vederti qui!",
    "exRo": "Ce frumos să te văd aici!",
    "level": "A1",
    "alt": [
      "Fantastico",
      "Bellissimo",
      "Meraviglioso",
      "Che figata",
      "Stupendo",
      "Super"
    ]
  },
  {
    "id": "c15",
    "it": "Aspetta un attimo",
    "ro": "Așteaptă o clipă",
    "cat": "Conversație",
    "pron": "as-pet-ta un at-ti-mo",
    "exIt": "Aspetta un attimo, arrivo subito.",
    "exRo": "Așteaptă o clipă, vin imediat.",
    "level": "A1",
    "alt": [
      "Aspetta",
      "Aspetta un secondo",
      "Un attimo",
      "Un momento",
      "Aspetta un momento"
    ]
  },
  {
    "id": "c16",
    "it": "Dipende",
    "ro": "Depinde",
    "cat": "Conversație",
    "pron": "di-pen-de",
    "exIt": "Andiamo al mare? — Dipende dal tempo.",
    "exRo": "Mergem la mare? — Depinde de vreme.",
    "level": "A2"
  },
  {
    "id": "c17",
    "it": "In realtà",
    "ro": "De fapt / În realitate",
    "cat": "Conversație",
    "pron": "in re-al-ta",
    "exIt": "In realtà non è così difficile.",
    "exRo": "De fapt nu este atât de greu.",
    "level": "B1",
    "alt": [
      "Di fatto",
      "Effettivamente",
      "A dire il vero",
      "Veramente"
    ]
  },
  {
    "id": "c18",
    "it": "Comunque",
    "ro": "Oricum / În orice caz",
    "cat": "Conversație",
    "pron": "co-mun-cue",
    "exIt": "Comunque ci proviamo lo stesso.",
    "exRo": "Oricum încercăm la fel.",
    "level": "B1",
    "alt": [
      "In ogni caso",
      "Ad ogni modo",
      "Tuttavia"
    ]
  },
  {
    "id": "c19",
    "it": "Infatti",
    "ro": "Într-adevăr / Exact",
    "cat": "Conversație",
    "pron": "in-fat-ti",
    "exIt": "Fa freddo oggi. — Infatti, ho preso la giacca.",
    "exRo": "E frig azi. — Într-adevăr, mi-am luat geaca.",
    "level": "B1",
    "alt": [
      "Esatto",
      "Proprio così",
      "Davvero",
      "Effettivamente",
      "Appunto"
    ]
  },
  {
    "id": "c20",
    "it": "Purtroppo",
    "ro": "Din păcate",
    "cat": "Conversație",
    "pron": "pur-trop-po",
    "exIt": "Purtroppo non posso venire stasera.",
    "exRo": "Din păcate nu pot veni diseară.",
    "level": "A2",
    "alt": [
      "Disgraziatamente",
      "Peccato",
      "Sfortunatamente"
    ]
  },
  {
    "id": "c21",
    "it": "Per fortuna",
    "ro": "Din fericire",
    "cat": "Conversație",
    "pron": "per for-tu-na",
    "exIt": "Per fortuna abbiamo preso il treno in tempo.",
    "exRo": "Din fericire am prins trenul la timp.",
    "level": "A2",
    "alt": [
      "Fortunatamente",
      "Meno male"
    ]
  },
  {
    "id": "c22",
    "it": "Non mi interessa",
    "ro": "Nu mă interesează",
    "cat": "Conversație",
    "pron": "non mi in-te-res-sa",
    "exIt": "Questo argomento non mi interessa.",
    "exRo": "Subiectul acesta nu mă interesează.",
    "level": "A2",
    "alt": [
      "Non m'interessa",
      "Non importa",
      "Non me ne importa"
    ]
  },
  {
    "id": "c23",
    "it": "Senza dubbio",
    "ro": "Fără îndoială",
    "cat": "Conversație",
    "pron": "sen-ța dub-bio",
    "exIt": "È senza dubbio la scelta migliore.",
    "exRo": "Este fără îndoială cea mai bună alegere.",
    "level": "B1",
    "alt": [
      "Senz'altro",
      "Sicuramente",
      "Certamente",
      "Indubbiamente"
    ]
  },
  {
    "id": "c24",
    "it": "Vale la pena",
    "ro": "Merită (efortul)",
    "cat": "Conversație",
    "pron": "va-le la pe-na",
    "exIt": "Visitare Firenze vale davvero la pena.",
    "exRo": "Să vizitezi Florența chiar merită.",
    "level": "B1",
    "alt": [
      "Ne vale la pena",
      "Merita"
    ]
  },
  {
    "id": "m01",
    "it": "L'acqua",
    "ro": "Apa",
    "cat": "Mâncare",
    "pron": "lac-cua",
    "exIt": "Vorrei dell'acqua naturale.",
    "exRo": "Aș dori apă plată.",
    "level": "A1"
  },
  {
    "id": "m02",
    "it": "Il pane",
    "ro": "Pâinea",
    "cat": "Mâncare",
    "pron": "il pa-ne",
    "exIt": "Il pane è caldo e fresco.",
    "exRo": "Pâinea este caldă și proaspătă.",
    "level": "A1"
  },
  {
    "id": "m03",
    "it": "Il caffè",
    "ro": "Cafeaua",
    "cat": "Mâncare",
    "pron": "il caf-fe",
    "exIt": "Prendo un caffè al banco.",
    "exRo": "Iau o cafea la bar.",
    "level": "A1"
  },
  {
    "id": "m04",
    "it": "La colazione",
    "ro": "Micul dejun",
    "cat": "Mâncare",
    "pron": "la co-la-țio-ne",
    "exIt": "Faccio colazione alle sette.",
    "exRo": "Iau micul dejun la șapte.",
    "level": "A1"
  },
  {
    "id": "m05",
    "it": "Il pranzo",
    "ro": "Prânzul",
    "cat": "Mâncare",
    "pron": "il pran-țo",
    "exIt": "Che cosa mangiamo a pranzo?",
    "exRo": "Ce mâncăm la prânz?",
    "level": "A1"
  },
  {
    "id": "m06",
    "it": "La cena",
    "ro": "Cina",
    "cat": "Mâncare",
    "pron": "la ce-na",
    "exIt": "La cena è pronta alle otto.",
    "exRo": "Cina este gata la opt.",
    "level": "A1"
  },
  {
    "id": "m07",
    "it": "Il conto, per favore",
    "ro": "Nota de plată, vă rog",
    "cat": "Mâncare",
    "pron": "il con-to, per fa-vo-re",
    "exIt": "Scusi, posso avere il conto, per favore?",
    "exRo": "Scuzați, pot primi nota, vă rog?",
    "level": "A1",
    "alt": [
      "Il conto",
      "Il conto per favore",
      "Posso avere il conto?",
      "Il conto per piacere"
    ]
  },
  {
    "id": "m08",
    "it": "Ho fame",
    "ro": "Mi-e foame",
    "cat": "Mâncare",
    "pron": "o fa-me",
    "exIt": "Ho molta fame oggi!",
    "exRo": "Mi-e foarte foame azi!",
    "level": "A1",
    "alt": [
      "Sono affamato",
      "Ho molta fame"
    ]
  },
  {
    "id": "m09",
    "it": "Ho sete",
    "ro": "Mi-e sete",
    "cat": "Mâncare",
    "pron": "o se-te",
    "exIt": "Ho sete, compriamo una bottiglia d'acqua.",
    "exRo": "Mi-e sete, cumpărăm o sticlă de apă.",
    "level": "A1",
    "alt": [
      "Sono assetato",
      "Ho molta sete"
    ]
  },
  {
    "id": "m10",
    "it": "Buon appetito",
    "ro": "Poftă bună",
    "cat": "Mâncare",
    "pron": "buon ap-pe-ti-to",
    "exIt": "Buon appetito a tutti!",
    "exRo": "Poftă bună tuturor!",
    "level": "A1"
  },
  {
    "id": "m11",
    "it": "Il formaggio",
    "ro": "Brânza",
    "cat": "Mâncare",
    "pron": "il for-ma-gio",
    "exIt": "Mi piace la pasta con il formaggio.",
    "exRo": "Îmi plac pastele cu brânză.",
    "level": "A1"
  },
  {
    "id": "m12",
    "it": "La frutta",
    "ro": "Fructele",
    "cat": "Mâncare",
    "pron": "la frut-ta",
    "exIt": "Mangio molta frutta fresca.",
    "exRo": "Mănânc multe fructe proaspete.",
    "level": "A1"
  },
  {
    "id": "m13",
    "it": "La verdura",
    "ro": "Legumele",
    "cat": "Mâncare",
    "pron": "la ver-du-ra",
    "exIt": "Ordino un piatto di verdure grigliate.",
    "exRo": "Comand o porție de legume la grătar.",
    "level": "A1"
  },
  {
    "id": "m14",
    "it": "Il gelato",
    "ro": "Înghețata",
    "cat": "Mâncare",
    "pron": "il ge-la-to",
    "exIt": "Prendiamo un gelato al pistacchio?",
    "exRo": "Luăm o înghețată de fistic?",
    "level": "A1"
  },
  {
    "id": "m15",
    "it": "È delizioso",
    "ro": "Este delicios",
    "cat": "Mâncare",
    "pron": "e de-li-țio-zo",
    "exIt": "Questo tiramisù è delizioso!",
    "exRo": "Acest tiramisu este delicios!",
    "level": "A1",
    "alt": [
      "È buonissimo",
      "È ottimo",
      "È squisito",
      "Delizioso",
      "Buonissimo"
    ]
  },
  {
    "id": "m16",
    "it": "Senza zucchero",
    "ro": "Fără zahăr",
    "cat": "Mâncare",
    "pron": "sen-ța țuc-che-ro",
    "exIt": "Bevo sempre il tè senza zucchero.",
    "exRo": "Beau mereu ceaiul fără zahăr.",
    "level": "A2"
  },
  {
    "id": "m17",
    "it": "Il cornetto",
    "ro": "Croissantul",
    "cat": "Mâncare",
    "pron": "il cor-net-to",
    "exIt": "Un cappuccino e un cornetto alla crema.",
    "exRo": "Un cappuccino și un croissant cu cremă.",
    "level": "A1",
    "alt": [
      "La brioche",
      "Il croissant",
      "Cornetto",
      "Brioche"
    ]
  },
  {
    "id": "m18",
    "it": "Il pesce",
    "ro": "Peștele",
    "cat": "Mâncare",
    "pron": "il pe-șe",
    "exIt": "Al mare mangiamo spesso il pesce fresco.",
    "exRo": "La mare mâncăm des pește proaspăt.",
    "level": "A1"
  },
  {
    "id": "m19",
    "it": "La carne",
    "ro": "Carnea",
    "cat": "Mâncare",
    "pron": "la car-ne",
    "exIt": "Preferisco la carne alla griglia.",
    "exRo": "Prefer carnea la grătar.",
    "level": "A1"
  },
  {
    "id": "m20",
    "it": "Il pomodoro",
    "ro": "Roșia",
    "cat": "Mâncare",
    "pron": "il po-mo-do-ro",
    "exIt": "La salsa di pomodoro è fatta in casa.",
    "exRo": "Sosul de roșii este făcut în casă.",
    "level": "A1"
  },
  {
    "id": "m21",
    "it": "L'olio d'oliva",
    "ro": "Uleiul de măsline",
    "cat": "Mâncare",
    "pron": "lo-lio do-li-va",
    "exIt": "Aggiungi un po' d'olio d'oliva sull'insalata.",
    "exRo": "Adaugă puțin ulei de măsline pe salată.",
    "level": "A2"
  },
  {
    "id": "m22",
    "it": "Il coperto",
    "ro": "Taxa de masă (Italia)",
    "cat": "Mâncare",
    "pron": "il co-per-to",
    "exIt": "Il coperto costa due euro a persona.",
    "exRo": "Taxa de masă costă doi euro de persoană.",
    "level": "A2"
  },
  {
    "id": "m23",
    "it": "Piccante",
    "ro": "Picant / Iute",
    "cat": "Mâncare",
    "pron": "pic-can-te",
    "exIt": "Mi piace la pasta arrabbiata piccante.",
    "exRo": "Îmi plac pastele arrabbiata picante.",
    "level": "A2",
    "alt": [
      "Forte",
      "Pepato"
    ]
  },
  {
    "id": "m24",
    "it": "Da asporto",
    "ro": "La pachet",
    "cat": "Mâncare",
    "pron": "da as-por-to",
    "exIt": "Vorrei due pizze margherita da asporto.",
    "exRo": "Aș dori două pizza margherita la pachet.",
    "level": "A2",
    "alt": [
      "Portar via",
      "Da portare via"
    ]
  },
  {
    "id": "t01",
    "it": "La stazione",
    "ro": "Gara / Stația",
    "cat": "Călătorie",
    "pron": "la sta-țio-ne",
    "exIt": "La stazione centrale è vicina.",
    "exRo": "Gara centrală este aproape.",
    "level": "A1"
  },
  {
    "id": "t02",
    "it": "Il biglietto",
    "ro": "Biletul",
    "cat": "Călătorie",
    "pron": "il bi-lyet-to",
    "exIt": "Devo comprare un biglietto per Roma.",
    "exRo": "Trebuie să cumpăr un bilet pentru Roma.",
    "level": "A1"
  },
  {
    "id": "t03",
    "it": "Il treno",
    "ro": "Trenul",
    "cat": "Călătorie",
    "pron": "il tre-no",
    "exIt": "Il treno parte dal binario tre.",
    "exRo": "Trenul pleacă de la peronul trei.",
    "level": "A1"
  },
  {
    "id": "t04",
    "it": "L'aeroporto",
    "ro": "Aeroportul",
    "cat": "Călătorie",
    "pron": "la-e-ro-por-to",
    "exIt": "Come arrivo all'aeroporto?",
    "exRo": "Cum ajung la aeroport?",
    "level": "A1"
  },
  {
    "id": "t05",
    "it": "A destra",
    "ro": "La dreapta",
    "cat": "Călătorie",
    "pron": "a des-tra",
    "exIt": "Gira a destra dopo il semaforo.",
    "exRo": "Fă la dreapta după semafor.",
    "level": "A1",
    "alt": [
      "Destra",
      "Alla destra"
    ]
  },
  {
    "id": "t06",
    "it": "A sinistra",
    "ro": "La stânga",
    "cat": "Călătorie",
    "pron": "a si-nis-tra",
    "exIt": "Il museo è a sinistra.",
    "exRo": "Muzeul este pe stânga.",
    "level": "A1",
    "alt": [
      "Sinistra",
      "Alla sinistra"
    ]
  },
  {
    "id": "t07",
    "it": "Sempre dritto",
    "ro": "Tot înainte",
    "cat": "Călătorie",
    "pron": "sem-pre drit-to",
    "exIt": "Vai sempre dritto per duecento metri.",
    "exRo": "Mergi tot înainte două sute de metri.",
    "level": "A1",
    "alt": [
      "Dritto",
      "Sempre diritto",
      "Diritto",
      "Avanti"
    ]
  },
  {
    "id": "t08",
    "it": "Vicino / Lontano",
    "ro": "Aproape / Departe",
    "cat": "Călătorie",
    "pron": "vi-ci-no / lon-ta-no",
    "exIt": "L'albergo è vicino al centro.",
    "exRo": "Hotelul este aproape de centru.",
    "level": "A1",
    "alt": [
      "Vicino",
      "Lontano",
      "Accanto",
      "Distante"
    ]
  },
  {
    "id": "t09",
    "it": "Quanto costa?",
    "ro": "Cât costă?",
    "cat": "Călătorie",
    "pron": "cuan-to cos-ta?",
    "exIt": "Scusi, quanto costa questo libro?",
    "exRo": "Scuzați, cât costă cartea aceasta?",
    "level": "A1",
    "alt": [
      "Quanto viene?",
      "Che prezzo ha?",
      "Quanto costa"
    ]
  },
  {
    "id": "t10",
    "it": "Dov'è il bagno?",
    "ro": "Unde este baia?",
    "cat": "Călătorie",
    "pron": "do-ve il ba-nyo?",
    "exIt": "Mi scusi, dov'è il bagno?",
    "exRo": "Mă scuzați, unde este baia?",
    "level": "A1",
    "alt": [
      "Dove è il bagno?",
      "Dov'è la toilette?",
      "Dove sono i bagni?"
    ]
  },
  {
    "id": "t11",
    "it": "L'albergo",
    "ro": "Hotelul",
    "cat": "Călătorie",
    "pron": "lal-ber-go",
    "exIt": "Ho prenotato una camera in albergo.",
    "exRo": "Am rezervat o cameră la hotel.",
    "level": "A1",
    "alt": [
      "L'hotel",
      "Hotel",
      "Albergo"
    ]
  },
  {
    "id": "t12",
    "it": "La piazza",
    "ro": "Piața (publică)",
    "cat": "Călătorie",
    "pron": "la piaț-ța",
    "exIt": "Ci incontriamo in piazza alle cinque.",
    "exRo": "Ne întâlnim în piață la cinci.",
    "level": "A1"
  },
  {
    "id": "t13",
    "it": "La strada",
    "ro": "Strada / Drumul",
    "cat": "Călătorie",
    "pron": "la stra-da",
    "exIt": "Questa strada porta al mare.",
    "exRo": "Această stradă duce spre mare.",
    "level": "A1",
    "alt": [
      "La via",
      "Il corso",
      "Il viale",
      "Il cammino",
      "Strada",
      "Via"
    ]
  },
  {
    "id": "t14",
    "it": "L'orario",
    "ro": "Programul / Orarul",
    "cat": "Călătorie",
    "pron": "lo-ra-rio",
    "exIt": "Controlliamo l'orario degli autobus.",
    "exRo": "Verificăm orarul autobuzelor.",
    "level": "A2",
    "alt": [
      "Il programma",
      "Orario"
    ]
  },
  {
    "id": "t15",
    "it": "Andata e ritorno",
    "ro": "Dus-întors",
    "cat": "Călătorie",
    "pron": "an-da-ta e ri-tor-no",
    "exIt": "Un biglietto di andata e ritorno, grazie.",
    "exRo": "Un bilet dus-întors, mulțumesc.",
    "level": "A2"
  },
  {
    "id": "t16",
    "it": "La mappa",
    "ro": "Harta",
    "cat": "Călătorie",
    "pron": "la map-pa",
    "exIt": "Guardiamo sulla mappa dove siamo.",
    "exRo": "Să ne uităm pe hartă unde suntem.",
    "level": "A1",
    "alt": [
      "La cartina",
      "Mappa",
      "Cartina"
    ]
  },
  {
    "id": "t17",
    "it": "Il binario",
    "ro": "Peronul / Linia de tren",
    "cat": "Călătorie",
    "pron": "il bi-na-rio",
    "exIt": "Il treno per Milano arriva al binario cinque.",
    "exRo": "Trenul spre Milano sosește la linia cinci.",
    "level": "A2",
    "alt": [
      "La banchina",
      "Il marciapiede",
      "Binario"
    ]
  },
  {
    "id": "t18",
    "it": "La fermata",
    "ro": "Stația (de autobuz/metrou)",
    "cat": "Călătorie",
    "pron": "la fer-ma-ta",
    "exIt": "Scendiamo alla prossima fermata.",
    "exRo": "Coborâm la următoarea stație.",
    "level": "A2",
    "alt": [
      "La stazione",
      "Fermata"
    ]
  },
  {
    "id": "t19",
    "it": "In ritardo",
    "ro": "Cu întârziere",
    "cat": "Călătorie",
    "pron": "in ri-tar-do",
    "exIt": "Il treno regionale ha dieci minuti di ritardo.",
    "exRo": "Trenul regional are zece minute întârziere.",
    "level": "A2"
  },
  {
    "id": "t20",
    "it": "La prenotazione",
    "ro": "Rezervarea",
    "cat": "Călătorie",
    "pron": "la pre-no-ta-țio-ne",
    "exIt": "Ho una prenotazione a nome Rossi.",
    "exRo": "Am o rezervare pe numele Rossi.",
    "level": "A2"
  },
  {
    "id": "t21",
    "it": "Lo zaino",
    "ro": "Rucsacul",
    "cat": "Călătorie",
    "pron": "lo dzai-no",
    "exIt": "Ho messo l'acqua nello zaino.",
    "exRo": "Am pus apa în rucsac.",
    "level": "A1",
    "alt": [
      "Lo zainetto",
      "Zaino"
    ]
  },
  {
    "id": "t22",
    "it": "Il sentiero",
    "ro": "Traseul / Poteca de munte",
    "cat": "Călătorie",
    "pron": "il sen-tie-ro",
    "exIt": "Questo sentiero sale fino alla vetta.",
    "exRo": "Acest traseu urcă până pe vârf.",
    "level": "B1",
    "alt": [
      "Il percorso",
      "La pista",
      "Il cammino",
      "La traccia",
      "Sentiero"
    ]
  },
  {
    "id": "t23",
    "it": "La dogana",
    "ro": "Vama",
    "cat": "Călătorie",
    "pron": "la do-ga-na",
    "exIt": "Il controllo alla dogana è stato veloce.",
    "exRo": "Controlul la vamă a fost rapid.",
    "level": "B1"
  },
  {
    "id": "t24",
    "it": "Convalidare il biglietto",
    "ro": "A valida biletul",
    "cat": "Călătorie",
    "pron": "con-va-li-da-re",
    "exIt": "Ricorda di convalidare il biglietto prima di salire.",
    "exRo": "Amintește-ți să validezi biletul înainte să urci.",
    "level": "B1",
    "alt": [
      "Timbrare il biglietto",
      "Obliterare il biglietto",
      "Convalidare",
      "Timbrare"
    ]
  },
  {
    "id": "v01",
    "it": "Essere",
    "ro": "A fi",
    "cat": "Verbe",
    "pron": "es-se-re",
    "exIt": "Io sono pronto per partire.",
    "exRo": "Eu sunt gata de plecare.",
    "level": "A1"
  },
  {
    "id": "v02",
    "it": "Avere",
    "ro": "A avea",
    "cat": "Verbe",
    "pron": "a-ve-re",
    "exIt": "Hai tempo oggi pomeriggio?",
    "exRo": "Ai timp azi după-amiază?",
    "level": "A1"
  },
  {
    "id": "v03",
    "it": "Fare",
    "ro": "A face",
    "cat": "Verbe",
    "pron": "fa-re",
    "exIt": "Che cosa fai nel weekend?",
    "exRo": "Ce faci în weekend?",
    "level": "A1"
  },
  {
    "id": "v04",
    "it": "Andare",
    "ro": "A merge",
    "cat": "Verbe",
    "pron": "an-da-re",
    "exIt": "Vado a scuola a piedi.",
    "exRo": "Merg la școală pe jos.",
    "level": "A1",
    "alt": [
      "Camminare",
      "Recarsi"
    ]
  },
  {
    "id": "v05",
    "it": "Venire",
    "ro": "A veni",
    "cat": "Verbe",
    "pron": "ve-ni-re",
    "exIt": "Vieni con noi al cinema?",
    "exRo": "Vii cu noi la cinema?",
    "level": "A1"
  },
  {
    "id": "v06",
    "it": "Volere",
    "ro": "A vrea",
    "cat": "Verbe",
    "pron": "vo-le-re",
    "exIt": "Voglio imparare bene l'italiano.",
    "exRo": "Vreau să învăț bine italiana.",
    "level": "A1",
    "alt": [
      "Desiderare"
    ]
  },
  {
    "id": "v07",
    "it": "Potere",
    "ro": "A putea",
    "cat": "Verbe",
    "pron": "po-te-re",
    "exIt": "Posso aprire la finestra?",
    "exRo": "Pot deschide fereastra?",
    "level": "A1",
    "alt": [
      "Riuscire"
    ]
  },
  {
    "id": "v08",
    "it": "Dovere",
    "ro": "A trebui",
    "cat": "Verbe",
    "pron": "do-ve-re",
    "exIt": "Devo studiare per domani.",
    "exRo": "Trebuie să învăț pentru mâine.",
    "level": "A1",
    "alt": [
      "Bisognare"
    ]
  },
  {
    "id": "v09",
    "it": "Sapere",
    "ro": "A ști",
    "cat": "Verbe",
    "pron": "sa-pe-re",
    "exIt": "Sai dov'è la biblioteca?",
    "exRo": "Știi unde este biblioteca?",
    "level": "A1",
    "alt": [
      "Conoscere"
    ]
  },
  {
    "id": "v10",
    "it": "Parlare",
    "ro": "A vorbi",
    "cat": "Verbe",
    "pron": "par-la-re",
    "exIt": "Parlo un po' di italiano.",
    "exRo": "Vorbesc puțină italiană.",
    "level": "A1",
    "alt": [
      "Chiacchierare",
      "Conversare",
      "Dire"
    ]
  },
  {
    "id": "v11",
    "it": "Mangiare",
    "ro": "A mânca",
    "cat": "Verbe",
    "pron": "man-gia-re",
    "exIt": "Mangiamo la pizza stasera.",
    "exRo": "Mâncăm pizza diseară.",
    "level": "A1"
  },
  {
    "id": "v12",
    "it": "Bere",
    "ro": "A bea",
    "cat": "Verbe",
    "pron": "be-re",
    "exIt": "Bevo molta acqua ogni giorno.",
    "exRo": "Beau multă apă în fiecare zi.",
    "level": "A1"
  },
  {
    "id": "v13",
    "it": "Capire",
    "ro": "A înțelege",
    "cat": "Verbe",
    "pron": "ca-pi-re",
    "exIt": "Capisco quasi tutto quando parli piano.",
    "exRo": "Înțeleg aproape tot când vorbești rar.",
    "level": "A1",
    "alt": [
      "Comprendere",
      "Intendere"
    ]
  },
  {
    "id": "v14",
    "it": "Vedere",
    "ro": "A vedea",
    "cat": "Verbe",
    "pron": "ve-de-re",
    "exIt": "Vedo le montagne dalla finestra.",
    "exRo": "Văd munții de la fereastră.",
    "level": "A1",
    "alt": [
      "Guardare",
      "Osservare"
    ]
  },
  {
    "id": "v15",
    "it": "Ascoltare",
    "ro": "A asculta",
    "cat": "Verbe",
    "pron": "as-col-ta-re",
    "exIt": "Ascolto un podcast in italiano.",
    "exRo": "Ascult un podcast în italiană.",
    "level": "A1",
    "alt": [
      "Sentire"
    ]
  },
  {
    "id": "v16",
    "it": "Leggere",
    "ro": "A citi",
    "cat": "Verbe",
    "pron": "leg-ge-re",
    "exIt": "Leggo dieci pagine ogni sera.",
    "exRo": "Citesc zece pagini în fiecare seară.",
    "level": "A1"
  },
  {
    "id": "v17",
    "it": "Scrivere",
    "ro": "A scrie",
    "cat": "Verbe",
    "pron": "scri-ve-re",
    "exIt": "Scrivo un messaggio al mio amico.",
    "exRo": "Scriu un mesaj prietenului meu.",
    "level": "A1"
  },
  {
    "id": "v18",
    "it": "Cercare",
    "ro": "A căuta",
    "cat": "Verbe",
    "pron": "cer-ca-re",
    "exIt": "Cerco le chiavi di casa.",
    "exRo": "Caut cheile de la casă.",
    "level": "A2",
    "alt": [
      "Trovare",
      "Ricercare"
    ]
  },
  {
    "id": "v19",
    "it": "Prendere",
    "ro": "A lua",
    "cat": "Verbe",
    "pron": "pren-de-re",
    "exIt": "Prendiamo l'autobus delle otto.",
    "exRo": "Luăm autobuzul de ora opt.",
    "level": "A1",
    "alt": [
      "Pigliare",
      "Acquistare"
    ]
  },
  {
    "id": "v20",
    "it": "Dire",
    "ro": "A spune",
    "cat": "Verbe",
    "pron": "di-re",
    "exIt": "Dimmi la verità, per favore.",
    "exRo": "Spune-mi adevărul, te rog.",
    "level": "A1",
    "alt": [
      "Parlare",
      "Raccontare",
      "Affermare"
    ]
  },
  {
    "id": "v21",
    "it": "Dare",
    "ro": "A da",
    "cat": "Verbe",
    "pron": "da-re",
    "exIt": "Mi dai una mano con questo progetto?",
    "exRo": "Îmi dai o mână de ajutor la proiectul ăsta?",
    "level": "A1",
    "alt": [
      "Offrire",
      "Regalare",
      "Consegnare"
    ]
  },
  {
    "id": "v22",
    "it": "Uscire",
    "ro": "A ieși",
    "cat": "Verbe",
    "pron": "u-și-re",
    "exIt": "Stasera usciamo a fare una passeggiata.",
    "exRo": "Diseară ieșim la o plimbare.",
    "level": "A2"
  },
  {
    "id": "v23",
    "it": "Rimanere",
    "ro": "A rămâne",
    "cat": "Verbe",
    "pron": "ri-ma-ne-re",
    "exIt": "Rimango a casa perché piove.",
    "exRo": "Rămân acasă pentru că plouă.",
    "level": "A2",
    "alt": [
      "Restare"
    ]
  },
  {
    "id": "v24",
    "it": "Scegliere",
    "ro": "A alege",
    "cat": "Verbe",
    "pron": "șe-lye-re",
    "exIt": "È difficile scegliere un solo libro.",
    "exRo": "E greu să alegi o singură carte.",
    "level": "B1",
    "alt": [
      "Selezionare",
      "Decidere"
    ]
  },
  {
    "id": "v25",
    "it": "Riuscire",
    "ro": "A reuși",
    "cat": "Verbe",
    "pron": "riu-și-re",
    "exIt": "Sono riuscito a risolvere il problema!",
    "exRo": "Am reușit să rezolv problema!",
    "level": "B1",
    "alt": [
      "Farcela",
      "Potere"
    ]
  },
  {
    "id": "v26",
    "it": "Costruire",
    "ro": "A construi",
    "cat": "Verbe",
    "pron": "cos-tru-i-re",
    "exIt": "Voglio costruire uno sgabello di legno.",
    "exRo": "Vreau să construiesc un scăunel din lemn.",
    "level": "A2",
    "alt": [
      "Fabbricare",
      "Realizzare",
      "Creare"
    ]
  },
  {
    "id": "n01",
    "it": "Oggi",
    "ro": "Astăzi",
    "cat": "Timp",
    "pron": "o-gi",
    "exIt": "Oggi è una bella giornata.",
    "exRo": "Astăzi este o zi frumoasă.",
    "level": "A1"
  },
  {
    "id": "n02",
    "it": "Domani",
    "ro": "Mâine",
    "cat": "Timp",
    "pron": "do-ma-ni",
    "exIt": "Domani mattina mi sveglio presto.",
    "exRo": "Mâine dimineață mă trezesc devreme.",
    "level": "A1"
  },
  {
    "id": "n03",
    "it": "Ieri",
    "ro": "Ieri",
    "cat": "Timp",
    "pron": "ie-ri",
    "exIt": "Ieri ho studiato matematica.",
    "exRo": "Ieri am studiat matematică.",
    "level": "A1"
  },
  {
    "id": "n04",
    "it": "Adesso / Ora",
    "ro": "Acum",
    "cat": "Timp",
    "pron": "a-des-so / o-ra",
    "exIt": "Adesso non posso parlare.",
    "exRo": "Acum nu pot vorbi.",
    "level": "A1",
    "alt": [
      "Adesso",
      "Ora",
      "In questo momento",
      "Attualmente"
    ]
  },
  {
    "id": "n05",
    "it": "Sempre",
    "ro": "Mereu / Întotdeauna",
    "cat": "Timp",
    "pron": "sem-pre",
    "exIt": "Lui arriva sempre in orario.",
    "exRo": "El ajunge mereu la timp.",
    "level": "A1",
    "alt": [
      "Ogni volta",
      "Continuamente",
      "Ognora"
    ]
  },
  {
    "id": "n06",
    "it": "Mai",
    "ro": "Niciodată",
    "cat": "Timp",
    "pron": "mai",
    "exIt": "Non sono mai stato a Venezia.",
    "exRo": "Nu am fost niciodată la Veneția.",
    "level": "A1"
  },
  {
    "id": "n07",
    "it": "Presto / Tardi",
    "ro": "Devreme / Târziu",
    "cat": "Timp",
    "pron": "pres-to / tar-di",
    "exIt": "È già tardi, devo andare.",
    "exRo": "E deja târziu, trebuie să plec.",
    "level": "A1",
    "alt": [
      "Presto",
      "Tardi"
    ]
  },
  {
    "id": "n08",
    "it": "La settimana",
    "ro": "Săptămâna",
    "cat": "Timp",
    "pron": "la set-ti-ma-na",
    "exIt": "La prossima settimana inizia la vacanza.",
    "exRo": "Săptămâna viitoare începe vacanța.",
    "level": "A1"
  },
  {
    "id": "n09",
    "it": "Che ore sono?",
    "ro": "Cât este ceasul?",
    "cat": "Timp",
    "pron": "che o-re so-no?",
    "exIt": "Scusa, sai che ore sono?",
    "exRo": "Scuze, știi cât e ceasul?",
    "level": "A1",
    "alt": [
      "Che ora è?",
      "Che ore sono",
      "Che ora è"
    ]
  },
  {
    "id": "n10",
    "it": "La mattina",
    "ro": "Dimineața",
    "cat": "Timp",
    "pron": "la mat-ti-na",
    "exIt": "La mattina mi alleno in cortile.",
    "exRo": "Dimineața mă antrenez în curte.",
    "level": "A1",
    "alt": [
      "Il mattino",
      "Stamattina",
      "Mattina",
      "Mattino"
    ]
  },
  {
    "id": "n11",
    "it": "Il pomeriggio",
    "ro": "După-amiaza",
    "cat": "Timp",
    "pron": "il po-me-ri-gio",
    "exIt": "Nel pomeriggio leggo un libro.",
    "exRo": "După-amiaza citesc o carte.",
    "level": "A1"
  },
  {
    "id": "n12",
    "it": "La sera",
    "ro": "Seara",
    "cat": "Timp",
    "pron": "la se-ra",
    "exIt": "La sera guardiamo un film.",
    "exRo": "Seara ne uităm la un film.",
    "level": "A1"
  },
  {
    "id": "n13",
    "it": "Uno, due, tre, quattro, cinque",
    "ro": "1, 2, 3, 4, 5",
    "cat": "Timp",
    "pron": "u-no, du-e, tre, cuat-tro, cin-cue",
    "exIt": "Ho cinque minuti liberi.",
    "exRo": "Am cinci minute libere.",
    "level": "A1"
  },
  {
    "id": "n14",
    "it": "Sei, sette, otto, nove, dieci",
    "ro": "6, 7, 8, 9, 10",
    "cat": "Timp",
    "pron": "sei, set-te, ot-to, no-ve, die-ci",
    "exIt": "Ci vediamo alle otto di sera.",
    "exRo": "Ne vedem la opt seara.",
    "level": "A1"
  },
  {
    "id": "n15",
    "it": "Venti, cinquanta, cento",
    "ro": "20, 50, 100",
    "cat": "Timp",
    "pron": "ven-ti, cin-cuan-ta, cen-to",
    "exIt": "Costa venti euro.",
    "exRo": "Costă douăzeci de euro.",
    "level": "A1"
  },
  {
    "id": "n16",
    "it": "Ogni giorno",
    "ro": "În fiecare zi",
    "cat": "Timp",
    "pron": "o-nyi gior-no",
    "exIt": "Studio italiano quindici minuti ogni giorno.",
    "exRo": "Studiez italiană cincisprezece minute în fiecare zi.",
    "level": "A2",
    "alt": [
      "Tutti i giorni",
      "Quotidiano"
    ]
  },
  {
    "id": "n17",
    "it": "Spesso",
    "ro": "Adesea / Des",
    "cat": "Timp",
    "pron": "spes-so",
    "exIt": "Gioco spesso a scacchi la sera.",
    "exRo": "Joc des șah seara.",
    "level": "A2",
    "alt": [
      "Frequentemente",
      "Sovente",
      "Molte volte"
    ]
  },
  {
    "id": "n18",
    "it": "Qualche volta",
    "ro": "Uneori / Câteodată",
    "cat": "Timp",
    "pron": "cual-che vol-ta",
    "exIt": "Qualche volta vado in montagna.",
    "exRo": "Uneori merg la munte.",
    "level": "A2",
    "alt": [
      "A volte",
      "Talvolta",
      "Ogni tanto",
      "Certe volte"
    ]
  },
  {
    "id": "n19",
    "it": "Subito",
    "ro": "Imediat",
    "cat": "Timp",
    "pron": "su-bi-to",
    "exIt": "Arrivo subito, dammi un secondo.",
    "exRo": "Vin imediat, dă-mi o secundă.",
    "level": "A1",
    "alt": [
      "Immediatamente",
      "All'istante",
      "Ora",
      "Adesso",
      "Presto"
    ]
  },
  {
    "id": "n20",
    "it": "Nel frattempo",
    "ro": "Între timp",
    "cat": "Timp",
    "pron": "nel frat-tem-po",
    "exIt": "Tu prepara lo zaino, nel frattempo controllo la mappa.",
    "exRo": "Tu pregătește rucsacul, între timp verific harta.",
    "level": "B1",
    "alt": [
      "Intanto",
      "Frattanto",
      "Mentre"
    ]
  },
  {
    "id": "o01",
    "it": "L'amico / L'amica",
    "ro": "Prietenul / Prietena",
    "cat": "Oameni",
    "pron": "la-mi-co / la-mi-ca",
    "exIt": "Marco è il mio migliore amico.",
    "exRo": "Marco este cel mai bun prieten al meu.",
    "level": "A1",
    "alt": [
      "L'amico",
      "L'amica",
      "Amico",
      "Amica",
      "Compagno"
    ]
  },
  {
    "id": "o02",
    "it": "La famiglia",
    "ro": "Familia",
    "cat": "Oameni",
    "pron": "la fa-mi-lya",
    "exIt": "Passo le feste con la mia famiglia.",
    "exRo": "Petrec sărbătorile cu familia mea.",
    "level": "A1"
  },
  {
    "id": "o03",
    "it": "La madre / La mamma",
    "ro": "Mama",
    "cat": "Oameni",
    "pron": "la ma-dre / la mam-ma",
    "exIt": "Mia mamma cucina benissimo.",
    "exRo": "Mama mea gătește excelent.",
    "level": "A1",
    "alt": [
      "La madre",
      "La mamma",
      "Madre",
      "Mamma"
    ]
  },
  {
    "id": "o04",
    "it": "Il padre / Il papà",
    "ro": "Tatăl",
    "cat": "Oameni",
    "pron": "il pa-dre / il pa-pa",
    "exIt": "Mio padre lavora in città.",
    "exRo": "Tatăl meu lucrează în oraș.",
    "level": "A1",
    "alt": [
      "Il padre",
      "Il papà",
      "Padre",
      "Papà",
      "Babbo"
    ]
  },
  {
    "id": "o05",
    "it": "Il fratello / La sorella",
    "ro": "Fratele / Sora",
    "cat": "Oameni",
    "pron": "il fra-tel-lo / la so-rel-la",
    "exIt": "Hai fratelli o sorelle?",
    "exRo": "Ai frați sau surori?",
    "level": "A1",
    "alt": [
      "Il fratello",
      "La sorella",
      "Fratello",
      "Sorella"
    ]
  },
  {
    "id": "o06",
    "it": "Grande / Piccolo",
    "ro": "Mare / Mic",
    "cat": "Oameni",
    "pron": "gran-de / pic-co-lo",
    "exIt": "Abito in una casa grande.",
    "exRo": "Locuiesc într-o casă mare.",
    "level": "A1",
    "alt": [
      "Grande",
      "Piccolo",
      "Grosso",
      "Ampio",
      "Piccino"
    ]
  },
  {
    "id": "o07",
    "it": "Nuovo / Vecchio",
    "ro": "Nou / Vechi",
    "cat": "Oameni",
    "pron": "nuo-vo / vec-chio",
    "exIt": "Ho comprato un telefono nuovo.",
    "exRo": "Mi-am cumpărat un telefon nou.",
    "level": "A1",
    "alt": [
      "Nuovo",
      "Vecchio",
      "Antico",
      "Recente"
    ]
  },
  {
    "id": "o08",
    "it": "Facile / Difficile",
    "ro": "Ușor / Greu",
    "cat": "Oameni",
    "pron": "fa-ci-le / dif-fi-ci-le",
    "exIt": "Questo esercizio è molto facile.",
    "exRo": "Acest exercițiu este foarte ușor.",
    "level": "A1",
    "alt": [
      "Facile",
      "Difficile",
      "Semplice",
      "Complicato",
      "Duro"
    ]
  },
  {
    "id": "o09",
    "it": "Veloce / Lento",
    "ro": "Rapid / Lent",
    "cat": "Oameni",
    "pron": "ve-lo-ce / len-to",
    "exIt": "Il treno ad alta velocità è velocissimo.",
    "exRo": "Trenul de mare viteză este foarte rapid.",
    "level": "A1",
    "alt": [
      "Veloce",
      "Lento",
      "Rapido",
      "Svelto",
      "Piano"
    ]
  },
  {
    "id": "o10",
    "it": "Caldo / Freddo",
    "ro": "Cald / Frig",
    "cat": "Oameni",
    "pron": "cal-do / fred-do",
    "exIt": "In inverno fa molto freddo qui.",
    "exRo": "Iarna este foarte frig aici.",
    "level": "A1",
    "alt": [
      "Caldo",
      "Freddo",
      "Bollente",
      "Gelido"
    ]
  },
  {
    "id": "o11",
    "it": "Felice / Stanco",
    "ro": "Fericit / Obosit",
    "cat": "Oameni",
    "pron": "fe-li-ce / stan-co",
    "exIt": "Sono un po' stanco ma felice.",
    "exRo": "Sunt puțin obosit, dar fericit.",
    "level": "A1",
    "alt": [
      "Felice",
      "Stanco",
      "Contento",
      "Allegro",
      "Lieto",
      "Esausto",
      "Affaticato"
    ]
  },
  {
    "id": "o12",
    "it": "Gentile",
    "ro": "Amabil / Drăguț",
    "cat": "Oameni",
    "pron": "gen-ti-le",
    "exIt": "Sei molto gentile, grazie!",
    "exRo": "Ești foarte amabil, mulțumesc!",
    "level": "A2",
    "alt": [
      "Cortese",
      "Carino",
      "Simpatico",
      "Educato",
      "Amabile"
    ]
  },
  {
    "id": "o13",
    "it": "Simpatico",
    "ro": "Simpatic / Plăcut",
    "cat": "Oameni",
    "pron": "sim-pa-ti-co",
    "exIt": "Il nostro professore è molto simpatico.",
    "exRo": "Profesorul nostru este foarte simpatic.",
    "level": "A1",
    "alt": [
      "Carino",
      "Gradevole",
      "Piacevole",
      "Gentile"
    ]
  },
  {
    "id": "o14",
    "it": "Intelligente",
    "ro": "Inteligent",
    "cat": "Oameni",
    "pron": "in-tel-li-gen-te",
    "exIt": "È una soluzione molto intelligente.",
    "exRo": "Este o soluție foarte inteligentă.",
    "level": "A1",
    "alt": [
      "Sveglio",
      "Brillante",
      "In gamba",
      "Furbo"
    ]
  },
  {
    "id": "o15",
    "it": "Coraggioso",
    "ro": "Curajos",
    "cat": "Oameni",
    "pron": "co-ra-gio-zo",
    "exIt": "Bisogna essere coraggiosi per cambiare.",
    "exRo": "Trebuie să fii curajos ca să faci o schimbare.",
    "level": "A2",
    "alt": [
      "Audace",
      "Valoroso",
      "Forte"
    ]
  },
  {
    "id": "o16",
    "it": "Paziente",
    "ro": "Răbdător",
    "cat": "Oameni",
    "pron": "pa-țien-te",
    "exIt": "Per imparare una lingua devi essere paziente.",
    "exRo": "Ca să înveți o limbă trebuie să fii răbdător.",
    "level": "A2"
  },
  {
    "id": "o17",
    "it": "Curioso",
    "ro": "Curios",
    "cat": "Oameni",
    "pron": "cu-rio-zo",
    "exIt": "Sono curioso di sapere come funziona.",
    "exRo": "Sunt curios să știu cum funcționează.",
    "level": "A2"
  },
  {
    "id": "o18",
    "it": "Affidabile",
    "ro": "De încredere",
    "cat": "Oameni",
    "pron": "af-fi-da-bi-le",
    "exIt": "Un amico affidabile vale oro.",
    "exRo": "Un prieten de încredere valorează aur.",
    "level": "B1",
    "alt": [
      "Fidato",
      "Sicuro",
      "Serio"
    ]
  },
  {
    "id": "p01",
    "it": "Aiuto!",
    "ro": "Ajutor!",
    "cat": "Practic",
    "pron": "a-iu-to!",
    "exIt": "Aiuto, ho bisogno di una mano!",
    "exRo": "Ajutor, am nevoie de o mână de ajutor!",
    "level": "A1",
    "alt": [
      "Soccorso",
      "Aiutami",
      "Aiuto"
    ]
  },
  {
    "id": "p02",
    "it": "Ho bisogno di...",
    "ro": "Am nevoie de...",
    "cat": "Practic",
    "pron": "o bi-zo-nyo di",
    "exIt": "Ho bisogno di un'informazione.",
    "exRo": "Am nevoie de o informație.",
    "level": "A1",
    "alt": [
      "Ho bisogno di",
      "Mi serve",
      "Necessito di"
    ]
  },
  {
    "id": "p03",
    "it": "La farmacia",
    "ro": "Farmacia",
    "cat": "Practic",
    "pron": "la far-ma-cia",
    "exIt": "C'è una farmacia aperta vicino?",
    "exRo": "Există o farmacie deschisă aproape?",
    "level": "A1"
  },
  {
    "id": "p04",
    "it": "L'ospedale",
    "ro": "Spitalul",
    "cat": "Practic",
    "pron": "los-pe-da-le",
    "exIt": "Dove si trova l'ospedale più vicino?",
    "exRo": "Unde se află cel mai apropiat spital?",
    "level": "A1"
  },
  {
    "id": "p05",
    "it": "La polizia",
    "ro": "Poliția",
    "cat": "Practic",
    "pron": "la po-li-ția",
    "exIt": "Chiama la polizia subito!",
    "exRo": "Sună la poliție imediat!",
    "level": "A1"
  },
  {
    "id": "p06",
    "it": "Ho perso...",
    "ro": "Am pierdut...",
    "cat": "Practic",
    "pron": "o per-so",
    "exIt": "Ho perso il mio zaino in treno.",
    "exRo": "Mi-am pierdut rucsacul în tren.",
    "level": "A2",
    "alt": [
      "Ho perso",
      "Ho smarrito"
    ]
  },
  {
    "id": "p07",
    "it": "Posso pagare con la carta?",
    "ro": "Pot plăti cu cardul?",
    "cat": "Practic",
    "pron": "pos-so pa-ga-re con la car-ta?",
    "exIt": "Scusi, posso pagare con la carta?",
    "exRo": "Scuzați, pot plăti cu cardul?",
    "level": "A1",
    "alt": [
      "Si può pagare con la carta?",
      "Accettate la carta?",
      "Pago con la carta"
    ]
  },
  {
    "id": "p08",
    "it": "Aperto / Chiuso",
    "ro": "Deschis / Închis",
    "cat": "Practic",
    "pron": "a-per-to / chiu-zo",
    "exIt": "Il negozio è chiuso di domenica.",
    "exRo": "Magazinul este închis duminica.",
    "level": "A1",
    "alt": [
      "Aperto",
      "Chiuso"
    ]
  },
  {
    "id": "p09",
    "it": "Ingresso / Uscita",
    "ro": "Intrare / Ieșire",
    "cat": "Practic",
    "pron": "in-gres-so / u-și-ta",
    "exIt": "L'uscita di emergenza è là in fondo.",
    "exRo": "Ieșirea de urgență este acolo în capăt.",
    "level": "A1",
    "alt": [
      "Ingresso",
      "Uscita",
      "Entrata"
    ]
  },
  {
    "id": "p10",
    "it": "La password del Wi-Fi",
    "ro": "Parola de la Wi-Fi",
    "cat": "Practic",
    "pron": "la pas-uord del uai-fai",
    "exIt": "Qual è la password del Wi-Fi?",
    "exRo": "Care este parola de la Wi-Fi?",
    "level": "A1"
  },
  {
    "id": "p11",
    "it": "Il telefono è scarico",
    "ro": "Telefonul e descărcat",
    "cat": "Practic",
    "pron": "il te-le-fo-no e sca-ri-co",
    "exIt": "Il mio telefono è scarico, hai un caricatore?",
    "exRo": "Telefonul meu e descărcat, ai un încărcător?",
    "level": "A2",
    "alt": [
      "Ho il telefono scarico",
      "La batteria è scarica"
    ]
  },
  {
    "id": "p12",
    "it": "Nessun problema",
    "ro": "Nicio problemă",
    "cat": "Practic",
    "pron": "nes-sun pro-ble-ma",
    "exIt": "Tranquillo, nessun problema!",
    "exRo": "Stai liniștit, nicio problemă!",
    "level": "A1",
    "alt": [
      "Non c'è problema",
      "Non fa niente",
      "Tranquillo",
      "Tutto a posto",
      "Figurati"
    ]
  },
  {
    "id": "p13",
    "it": "Lo schermo",
    "ro": "Ecranul",
    "cat": "Practic",
    "pron": "lo scher-mo",
    "exIt": "Lo schermo del computer è molto nitido.",
    "exRo": "Ecranul calculatorului este foarte clar.",
    "level": "A2",
    "alt": [
      "Il monitor",
      "Il display",
      "Schermo"
    ]
  },
  {
    "id": "p14",
    "it": "La tastiera",
    "ro": "Tastatura",
    "cat": "Practic",
    "pron": "la tas-tie-ra",
    "exIt": "Scrivo velocemente sulla tastiera.",
    "exRo": "Scriu repede la tastatură.",
    "level": "A2"
  },
  {
    "id": "p15",
    "it": "La batteria",
    "ro": "Bateria",
    "cat": "Practic",
    "pron": "la bat-te-ria",
    "exIt": "La batteria dura tutto il giorno.",
    "exRo": "Bateria ține toată ziua.",
    "level": "A1"
  },
  {
    "id": "p16",
    "it": "Lo scontrino",
    "ro": "Bonul fiscal",
    "cat": "Practic",
    "pron": "lo scon-tri-no",
    "exIt": "Tieni sempre lo scontrino dopo aver pagato.",
    "exRo": "Păstrează mereu bonul după ce ai plătit.",
    "level": "A2",
    "alt": [
      "La ricevuta",
      "Scontrino"
    ]
  },
  {
    "id": "p17",
    "it": "L'attrezzo",
    "ro": "Unealta / Scula",
    "cat": "Practic",
    "pron": "lat-treț-țo",
    "exIt": "Ho bisogno di un attrezzo per il legno.",
    "exRo": "Am nevoie de o unealtă pentru lemn.",
    "level": "B1",
    "alt": [
      "Lo strumento",
      "L'utensile",
      "Attrezzo"
    ]
  },
  {
    "id": "p18",
    "it": "Il motore",
    "ro": "Motorul",
    "cat": "Practic",
    "pron": "il mo-to-re",
    "exIt": "Questo motore funziona benissimo.",
    "exRo": "Acest motor funcționează excelent.",
    "level": "A2"
  },
  {
    "id": "p19",
    "it": "La centrale elettrica",
    "ro": "Centrala electrică",
    "cat": "Practic",
    "pron": "la cen-tra-le e-let-tri-ca",
    "exIt": "Studia come funziona una centrale elettrica.",
    "exRo": "Studiază cum funcționează o centrală electrică.",
    "level": "B1"
  },
  {
    "id": "p20",
    "it": "Il progetto",
    "ro": "Proiectul",
    "cat": "Practic",
    "pron": "il pro-get-to",
    "exIt": "Sto lavorando a un nuovo progetto.",
    "exRo": "Lucrez la un proiect nou.",
    "level": "A2",
    "alt": [
      "Il piano",
      "Progetto"
    ]
  },
  {
    "id": "f01",
    "it": "Salire",
    "ro": "A urca (NU a sări!)",
    "cat": "Falsi Amici",
    "pron": "sa-li-re",
    "exIt": "Saliamo le scale fino al terzo piano.",
    "exRo": "Urcăm scările până la etajul trei.",
    "level": "A2",
    "note": "'A sări' în italiană este saltare!"
  },
  {
    "id": "f02",
    "it": "Guardare",
    "ro": "A privi / A se uita (NU a păzi!)",
    "cat": "Falsi Amici",
    "pron": "guar-da-re",
    "exIt": "Guarda che bel panorama!",
    "exRo": "Privește ce panoramă frumoasă!",
    "level": "A1",
    "note": "'A păzi' este sorvegliare / fare la guardia.",
    "alt": [
      "Osservare",
      "Vedere",
      "Mirare"
    ]
  },
  {
    "id": "f03",
    "it": "Fermare",
    "ro": "A opri (NU a ferma!)",
    "cat": "Falsi Amici",
    "pron": "fer-ma-re",
    "exIt": "L'autobus si ferma davanti alla scuola.",
    "exRo": "Autobuzul se oprește în fața școlii.",
    "level": "A2",
    "note": "De aici vine 'la fermata' = stația.",
    "alt": [
      "Arrestare",
      "Bloccare",
      "Stoppare"
    ]
  },
  {
    "id": "f04",
    "it": "Il negozio",
    "ro": "Magazinul (NU negocierea!)",
    "cat": "Falsi Amici",
    "pron": "il ne-go-țio",
    "exIt": "Questo negozio vende libri usati.",
    "exRo": "Acest magazin vinde cărți second-hand.",
    "level": "A1",
    "note": "'Magazzino' înseamnă depozit!",
    "alt": [
      "La bottega",
      "Negozio"
    ]
  },
  {
    "id": "f05",
    "it": "Il magazzino",
    "ro": "Depozitul (NU magazinul!)",
    "cat": "Falsi Amici",
    "pron": "il ma-ga-dzi-no",
    "exIt": "Le scatole sono tutte nel magazzino.",
    "exRo": "Cutiile sunt toate în depozit.",
    "level": "A2",
    "note": "Pentru magazin spui 'negozio'.",
    "alt": [
      "Il deposito",
      "Magazzino"
    ]
  },
  {
    "id": "f06",
    "it": "Morbido",
    "ro": "Moale / Pufos (NU morbid!)",
    "cat": "Falsi Amici",
    "pron": "mor-bi-do",
    "exIt": "Questo cuscino è davvero morbido.",
    "exRo": "Perna aceasta este chiar moale.",
    "level": "A2",
    "note": "'Morbid' în italiană este morboso.",
    "alt": [
      "Soffice",
      "Tenero",
      "Delicato"
    ]
  },
  {
    "id": "f07",
    "it": "La firma",
    "ro": "Semnătura (NU compania!)",
    "cat": "Falsi Amici",
    "pron": "la fir-ma",
    "exIt": "Serve la tua firma in fondo al foglio.",
    "exRo": "Este nevoie de semnătura ta jos pe foaie.",
    "level": "A2",
    "note": "'Companie / firmă' este azienda sau ditta."
  },
  {
    "id": "f08",
    "it": "I parenti",
    "ro": "Rudele (NU părinții!)",
    "cat": "Falsi Amici",
    "pron": "i pa-ren-ti",
    "exIt": "A Natale invitiamo tutti i parenti.",
    "exRo": "De Crăciun invităm toate rudele.",
    "level": "A2",
    "note": "'Părinții' se spune 'i genitori'!",
    "alt": [
      "I familiari",
      "Parenti"
    ]
  },
  {
    "id": "f09",
    "it": "L'officina",
    "ro": "Atelierul mecanic (NU biroul!)",
    "cat": "Falsi Amici",
    "pron": "lof-fi-ci-na",
    "exIt": "Ho portato la macchina in officina.",
    "exRo": "Am dus mașina la service/atelier.",
    "level": "B1",
    "note": "'Biroul' este 'l'ufficio'."
  },
  {
    "id": "f10",
    "it": "La stanza",
    "ro": "Camera / Încăperea",
    "cat": "Falsi Amici",
    "pron": "la stan-ța",
    "exIt": "La mia stanza ha una grande finestra.",
    "exRo": "Camera mea are o fereastră mare.",
    "level": "A1",
    "note": "Atenție: 'camera' se folosește des la hotel sau dormitor.",
    "alt": [
      "La camera",
      "Stanza",
      "Camera"
    ]
  },
  {
    "id": "f11",
    "it": "Caldo",
    "ro": "Cald / Fierbinte (NU rece!)",
    "cat": "Falsi Amici",
    "pron": "cal-do",
    "exIt": "Bevo un tè caldo d'inverno.",
    "exRo": "Beau un ceai cald iarna.",
    "level": "A1",
    "note": "Sună a 'cold' din engleză, dar înseamnă exact opusul!",
    "alt": [
      "Bollente",
      "Tiepido",
      "Caloroso",
      "Calda"
    ]
  },
  {
    "id": "f12",
    "it": "Brutto",
    "ro": "Urât (NU brut!)",
    "cat": "Falsi Amici",
    "pron": "brut-to",
    "exIt": "Oggi fa davvero brutto tempo.",
    "exRo": "Azi este o vreme chiar urâtă.",
    "level": "A1",
    "note": "'Brut' (la greutate) este lordo.",
    "alt": [
      "Orribile",
      "Sgradevole"
    ]
  },
  {
    "id": "f13",
    "it": "Restare",
    "ro": "A rămâne (NU a se odihni!)",
    "cat": "Falsi Amici",
    "pron": "res-ta-re",
    "exIt": "Restiamo qui ancora dieci minuti.",
    "exRo": "Rămânem aici încă zece minute.",
    "level": "A2",
    "note": "'A se odihni' este riposare.",
    "alt": [
      "Rimanere"
    ]
  },
  {
    "id": "f14",
    "it": "La cantina",
    "ro": "Pivnița / Crama (NU cantina!)",
    "cat": "Falsi Amici",
    "pron": "la can-ti-na",
    "exIt": "Il vino vecchio è in cantina.",
    "exRo": "Vinul vechi este în pivniță.",
    "level": "B1",
    "note": "'Cantina' (de școală/muncă) este 'la mensa'."
  },
  {
    "id": "f15",
    "it": "Scendere",
    "ro": "A coborî (NU a aprinde!)",
    "cat": "Falsi Amici",
    "pron": "șen-de-re",
    "exIt": "Scendiamo dal treno a Bologna.",
    "exRo": "Coborâm din tren la Bologna.",
    "level": "A2",
    "note": "Opusul lui 'salire' (a urca)."
  },
  {
    "id": "f16",
    "it": "Raro / Strano",
    "ro": "Ciudat (strano = ciudat)",
    "cat": "Falsi Amici",
    "pron": "stra-no",
    "exIt": "È strano che non abbia risposto.",
    "exRo": "E ciudat că nu a răspuns.",
    "level": "A2",
    "note": "'Strano' NU înseamnă străin ('straniero').",
    "alt": [
      "Strano",
      "Raro",
      "Bizzarro",
      "Curioso",
      "Insolito"
    ]
  },
  {
    "id": "f17",
    "it": "Annoiato",
    "ro": "Plictisit (NU enervat!)",
    "cat": "Falsi Amici",
    "pron": "an-no-ia-to",
    "exIt": "Sono un po' annoiato, facciamo qualcosa!",
    "exRo": "Sunt puțin plictisit, hai să facem ceva!",
    "level": "A2",
    "note": "'Enervat' este arrabbiato / infastidito."
  },
  {
    "id": "f18",
    "it": "Educato",
    "ro": "Politicos / Bine-crescut",
    "cat": "Falsi Amici",
    "pron": "e-du-ca-to",
    "exIt": "È un ragazzo molto educato.",
    "exRo": "Este un băiat foarte politicos.",
    "level": "A2",
    "note": "'Instruit / școlit' este istruito.",
    "alt": [
      "Cortese",
      "Gentile",
      "Garbato"
    ]
  },
  {
    "id": "f19",
    "it": "Sbrigarsi",
    "ro": "A se grăbi",
    "cat": "Falsi Amici",
    "pron": "zbri-gar-si",
    "exIt": "Sbrigati, altrimenti perdiamo il treno!",
    "exRo": "Grăbește-te, altfel pierdem trenul!",
    "level": "B1",
    "note": "Foarte folosit în vorbirea zilnică.",
    "alt": [
      "Affrettarsi",
      "Fare in fretta",
      "Muoversi"
    ]
  },
  {
    "id": "f20",
    "it": "La biblioteca",
    "ro": "Biblioteca (NU librăria!)",
    "cat": "Falsi Amici",
    "pron": "la bi-blio-te-ca",
    "exIt": "Prendo un libro in prestito in biblioteca.",
    "exRo": "Împrumut o carte de la bibliotecă.",
    "level": "A1",
    "note": "Unde cumperi cărți se numește 'libreria'."
  },
  {
    "id": "s01",
    "it": "Boh",
    "ro": "Habar n-am / Nu știu",
    "cat": "Slang",
    "pron": "bo",
    "exIt": "Dove andiamo stasera? — Boh, vediamo!",
    "exRo": "Unde mergem diseară? — Habar n-am, vedem!",
    "level": "A2",
    "note": "Cuvântul #1 din italiana vorbită zilnic.",
    "alt": [
      "Non lo so",
      "Chi lo sa",
      "Mah",
      "Non saprei"
    ]
  },
  {
    "id": "s02",
    "it": "Magari!",
    "ro": "De-ar fi așa! / Doamne ajută!",
    "cat": "Slang",
    "pron": "ma-ga-ri!",
    "exIt": "Vinciamo la partita? — Magari!",
    "exRo": "Câștigăm meciul? — De-ar fi așa!",
    "level": "A2",
    "note": "Exprimă o dorință puternică sau un 'poate'.",
    "alt": [
      "Magari",
      "Speriamo",
      "Volentieri",
      "Fosse vero"
    ]
  },
  {
    "id": "s03",
    "it": "Dai!",
    "ro": "Hai! / Haide! / Pe bune?",
    "cat": "Slang",
    "pron": "dai!",
    "exIt": "Dai, vieni anche tu con noi!",
    "exRo": "Hai, vino și tu cu noi!",
    "level": "A1",
    "note": "Folosit pentru încurajare sau uimire.",
    "alt": [
      "Dai",
      "Forza",
      "Su",
      "Avanti",
      "Andiamo"
    ]
  },
  {
    "id": "s04",
    "it": "Figurati!",
    "ro": "N-ai pentru ce! / Nici vorbă!",
    "cat": "Slang",
    "pron": "fi-gu-ra-ti!",
    "exIt": "Scusa il disturbo! — Ma figurati!",
    "exRo": "Scuze de deranj! — Nici vorbă!",
    "level": "A2",
    "note": "Cel mai natural răspuns la 'Grazie' sau 'Scusa'.",
    "alt": [
      "Figurati",
      "Ma figurati",
      "Prego",
      "Di niente",
      "Non c'è di che",
      "Si figuri"
    ]
  },
  {
    "id": "s05",
    "it": "Ci sta",
    "ro": "Merge / Sună bine / E tare",
    "cat": "Slang",
    "pron": "ci sta",
    "exIt": "Pizza e film stasera? — Sì, ci sta!",
    "exRo": "Pizza și film diseară? — Da, merge!",
    "level": "B1",
    "note": "Super popular printre tineri.",
    "alt": [
      "Va bene",
      "D'accordo",
      "Suona bene",
      "Perfetto"
    ]
  },
  {
    "id": "s06",
    "it": "Che figata!",
    "ro": "Ce tare! / Ce mișto!",
    "cat": "Slang",
    "pron": "che fi-ga-ta!",
    "exIt": "Hai fatto questa app da solo? Che figata!",
    "exRo": "Ai făcut aplicația asta singur? Ce tare!",
    "level": "B1",
    "note": "Colocvial, între prieteni.",
    "alt": [
      "Che bello",
      "Fantastico",
      "Bellissimo",
      "Forte",
      "Figo"
    ]
  },
  {
    "id": "s07",
    "it": "Meno male!",
    "ro": "Bine că... / Slavă Domnului!",
    "cat": "Slang",
    "pron": "me-no ma-le!",
    "exIt": "Ha smesso di piovere. — Meno male!",
    "exRo": "A încetat să plouă. — Slavă Domnului!",
    "level": "A2",
    "note": "Exprimă ușurare imediată.",
    "alt": [
      "Per fortuna",
      "Meno male",
      "Fortunatamente",
      "Grazie a Dio"
    ]
  },
  {
    "id": "s08",
    "it": "Non vedo l'ora",
    "ro": "Abia aștept",
    "cat": "Slang",
    "pron": "non ve-do lo-ra",
    "exIt": "Non vedo l'ora di andare in montagna!",
    "exRo": "Abia aștept să merg la munte!",
    "level": "A2",
    "note": "Literal: 'nu văd ora'.",
    "alt": [
      "Non vedo l'ora di",
      "Aspetto con ansia"
    ]
  },
  {
    "id": "s09",
    "it": "Mamma mia!",
    "ro": "Vai de mine! / Doamne!",
    "cat": "Slang",
    "pron": "mam-ma mi-a!",
    "exIt": "Mamma mia, quanto traffico c'è oggi!",
    "exRo": "Vai de mine, cât trafic e azi!",
    "level": "A1",
    "note": "Exprimă uimire, frustrare sau entuziasm.",
    "alt": [
      "Mamma mia",
      "Oddio",
      "Cavolo",
      "Accidenti"
    ]
  },
  {
    "id": "s10",
    "it": "Tranquillo",
    "ro": "Stai liniștit / Nicio grijă",
    "cat": "Slang",
    "pron": "tran-cuil-lo",
    "exIt": "Tranquillo, ci penso io!",
    "exRo": "Stai liniștit, mă ocup eu!",
    "level": "A1",
    "note": "Extrem de des folosit de italieni.",
    "alt": [
      "Calmo",
      "Stai tranquillo",
      "Non ti preoccupare",
      "Nessun problema",
      "Sereno"
    ]
  },
  {
    "id": "s11",
    "it": "Allora",
    "ro": "Deci / Atunci / Ei bine",
    "cat": "Slang",
    "pron": "al-lo-ra",
    "exIt": "Allora, da dove cominciamo?",
    "exRo": "Deci, de unde începem?",
    "level": "A1",
    "note": "Cuvânt de legătură esențial în conversație.",
    "alt": [
      "Quindi",
      "Dunque",
      "Beh",
      "Ebbene"
    ]
  },
  {
    "id": "s12",
    "it": "Cioè",
    "ro": "Adică",
    "cat": "Slang",
    "pron": "cio-e",
    "exIt": "È gratis, cioè non devi pagare nulla.",
    "exRo": "E gratis, adică nu trebuie să plătești nimic.",
    "level": "A2",
    "note": "Echivalentul exact al lui 'adică'.",
    "alt": [
      "Ovvero",
      "Voglio dire"
    ]
  },
  {
    "id": "s13",
    "it": "Esatto!",
    "ro": "Exact! / Întocmai!",
    "cat": "Slang",
    "pron": "e-zat-to!",
    "exIt": "Quindi giriamo a destra? — Esatto!",
    "exRo": "Deci facem la dreapta? — Exact!",
    "level": "A1",
    "note": "Răspuns scurt și natural.",
    "alt": [
      "Esatto",
      "Giusto",
      "Proprio così",
      "Infatti",
      "Preciso"
    ]
  },
  {
    "id": "s14",
    "it": "In gamba",
    "ro": "Deștept / Capabil / Priceput",
    "cat": "Slang",
    "pron": "in gam-ba",
    "exIt": "Tuo fratello è proprio un ragazzo in gamba.",
    "exRo": "Fratele tău e chiar un băiat priceput.",
    "level": "B1",
    "note": "Compliment foarte apreciat în Italia.",
    "alt": [
      "Bravo",
      "Capace",
      "Sveglio",
      "Intelligente"
    ]
  },
  {
    "id": "s15",
    "it": "Un sacco di...",
    "ro": "O grămadă de... / Foarte mult",
    "cat": "Slang",
    "pron": "un sac-co di",
    "exIt": "Ho un sacco di cose da fare oggi.",
    "exRo": "Am o grămadă de lucruri de făcut azi.",
    "level": "A2",
    "note": "Alternativă naturală la 'molto'.",
    "alt": [
      "Un sacco di",
      "Molto",
      "Tanto",
      "Un mucchio di"
    ]
  },
  {
    "id": "s16",
    "it": "Che peccato!",
    "ro": "Ce păcat!",
    "cat": "Slang",
    "pron": "che pec-ca-to!",
    "exIt": "Il museo è chiuso? Che peccato!",
    "exRo": "Muzeul e închis? Ce păcat!",
    "level": "A2",
    "note": "Expresie clasică de regret.",
    "alt": [
      "Peccato",
      "Che peccato",
      "Purtroppo"
    ]
  },
  {
    "id": "s17",
    "it": "Fregarsene",
    "ro": "A nu-i păsa (informal)",
    "cat": "Slang",
    "pron": "fre-gar-se-ne",
    "exIt": "Non me ne frega niente del freddo!",
    "exRo": "Nu-mi pasă deloc de frig!",
    "level": "B1",
    "note": "Informal — doar între prieteni."
  },
  {
    "id": "s18",
    "it": "Spaccare",
    "ro": "A rupe / A fi genial (slang)",
    "cat": "Slang",
    "pron": "spac-ca-re",
    "exIt": "Questa canzone spacca!",
    "exRo": "Piesa asta rupe!",
    "level": "B1",
    "note": "Slang modern al tinerilor italieni."
  },
  {
    "id": "s19",
    "it": "Andiamo sul sicuro",
    "ro": "Mergem la sigur",
    "cat": "Slang",
    "pron": "an-dia-mo sul si-cu-ro",
    "exIt": "Prendiamo la margherita, andiamo sul sicuro.",
    "exRo": "Luăm margherita, mergem la sigur.",
    "level": "B1",
    "note": "Expresie foarte practică."
  },
  {
    "id": "s20",
    "it": "Tutto a posto",
    "ro": "Totul în regulă / Rezolvat",
    "cat": "Slang",
    "pron": "tut-to a pos-to",
    "exIt": "Hai controllato il codice? — Tutto a posto!",
    "exRo": "Ai verificat codul? — Totul în regulă!",
    "level": "A1",
    "note": "Echivalent cu 'all good'.",
    "alt": [
      "Tutto bene",
      "Tutto ok",
      "Apposto",
      "Perfetto"
    ]
  },
  {
    "id": "g01",
    "it": "La montagna",
    "ro": "Muntele",
    "cat": "Natură",
    "pron": "la mon-ta-nya",
    "exIt": "Amo camminare in montagna d'estate.",
    "exRo": "Îmi place să merg pe munte vara.",
    "level": "A1"
  },
  {
    "id": "g02",
    "it": "La vetta",
    "ro": "Vârful (de munte)",
    "cat": "Natură",
    "pron": "la vet-ta",
    "exIt": "Dopo cinque ore siamo arrivati in vetta.",
    "exRo": "După cinci ore am ajuns pe vârf.",
    "level": "B1",
    "alt": [
      "La cima",
      "Cima",
      "Vetta",
      "Il picco"
    ]
  },
  {
    "id": "g03",
    "it": "Il bosco",
    "ro": "Pădurea",
    "cat": "Natură",
    "pron": "il bos-co",
    "exIt": "Il sentiero attraversa un bosco silenzioso.",
    "exRo": "Poteca traversează o pădure liniștită.",
    "level": "A2",
    "alt": [
      "La foresta",
      "Foresta",
      "Bosco"
    ]
  },
  {
    "id": "g04",
    "it": "Il fiume",
    "ro": "Râul",
    "cat": "Natură",
    "pron": "il fiu-me",
    "exIt": "L'acqua del fiume è molto fredda.",
    "exRo": "Apa râului este foarte rece.",
    "level": "A1"
  },
  {
    "id": "g05",
    "it": "Il lago",
    "ro": "Lacul",
    "cat": "Natură",
    "pron": "il la-go",
    "exIt": "Abbiamo fatto una pausa vicino al lago.",
    "exRo": "Am făcut o pauză lângă lac.",
    "level": "A1"
  },
  {
    "id": "g06",
    "it": "Il mare",
    "ro": "Marea",
    "cat": "Natură",
    "pron": "il ma-re",
    "exIt": "D'estate il mare è calmo e azzurro.",
    "exRo": "Vara marea este calmă și albastră.",
    "level": "A1"
  },
  {
    "id": "g07",
    "it": "Il cielo",
    "ro": "Cerul",
    "cat": "Natură",
    "pron": "il ce-lo",
    "exIt": "Stasera il cielo è pieno di stelle.",
    "exRo": "Diseară cerul este plin de stele.",
    "level": "A1"
  },
  {
    "id": "g08",
    "it": "Il sole",
    "ro": "Soarele",
    "cat": "Natură",
    "pron": "il so-le",
    "exIt": "Il sole tramonta dietro le montagne.",
    "exRo": "Soarele apune după munți.",
    "level": "A1"
  },
  {
    "id": "g09",
    "it": "La pioggia",
    "ro": "Ploaia",
    "cat": "Natură",
    "pron": "la pio-gia",
    "exIt": "Porta la giacca in caso di pioggia.",
    "exRo": "Ia geaca în caz de ploaie.",
    "level": "A1"
  },
  {
    "id": "g10",
    "it": "La neve",
    "ro": "Zăpada",
    "cat": "Natură",
    "pron": "la ne-ve",
    "exIt": "In inverno le cime sono coperte di neve.",
    "exRo": "Iarna crestele sunt acoperite de zăpadă.",
    "level": "A1"
  },
  {
    "id": "g11",
    "it": "Il vento",
    "ro": "Vântul",
    "cat": "Natură",
    "pron": "il ven-to",
    "exIt": "In cima soffia sempre un vento forte.",
    "exRo": "Pe vârf bate mereu un vânt puternic.",
    "level": "A2"
  },
  {
    "id": "g12",
    "it": "La nebbia",
    "ro": "Ceața",
    "cat": "Natură",
    "pron": "la neb-bia",
    "exIt": "Con questa nebbia non si vede nulla.",
    "exRo": "Cu ceața asta nu se vede nimic.",
    "level": "A2"
  },
  {
    "id": "g13",
    "it": "L'albero",
    "ro": "Copacul",
    "cat": "Natură",
    "pron": "lal-be-ro",
    "exIt": "C'è un grande albero nel nostro cortile.",
    "exRo": "Este un copac mare în curtea noastră.",
    "level": "A1"
  },
  {
    "id": "g14",
    "it": "Il legno",
    "ro": "Lemnul",
    "cat": "Natură",
    "pron": "il le-nyo",
    "exIt": "Lavoro il legno all'aperto nel pomeriggio.",
    "exRo": "Lucrez lemnul afară după-amiaza.",
    "level": "A2"
  },
  {
    "id": "g15",
    "it": "La pietra",
    "ro": "Piatra",
    "cat": "Natură",
    "pron": "la pie-tra",
    "exIt": "Il ponte antico è costruito in pietra.",
    "exRo": "Podul vechi este construit din piatră.",
    "level": "A2",
    "alt": [
      "Il sasso",
      "La roccia",
      "Pietra"
    ]
  },
  {
    "id": "g16",
    "it": "L'alba",
    "ro": "Răsăritul / Zorii",
    "cat": "Natură",
    "pron": "lal-ba",
    "exIt": "Siamo partiti all'alba per evitare il caldo.",
    "exRo": "Am plecat în zori ca să evităm căldura.",
    "level": "B1",
    "alt": [
      "Il sorgere del sole",
      "Alba"
    ]
  },
  {
    "id": "g17",
    "it": "Il tramonto",
    "ro": "Apusul",
    "cat": "Natură",
    "pron": "il tra-mon-to",
    "exIt": "Il tramonto dalla cima è indimenticabile.",
    "exRo": "Apusul de pe vârf este de neuitat.",
    "level": "A2"
  },
  {
    "id": "g18",
    "it": "Il rifugio",
    "ro": "Cabana / Refugiul montan",
    "cat": "Natură",
    "pron": "il ri-fu-gio",
    "exIt": "Ci fermiamo al rifugio per mangiare qualcosa.",
    "exRo": "Ne oprim la cabană să mâncăm ceva.",
    "level": "B1",
    "alt": [
      "La baita",
      "Rifugio"
    ]
  },
  {
    "id": "g19",
    "it": "La salita",
    "ro": "Urcușul / Panta",
    "cat": "Natură",
    "pron": "la sa-li-ta",
    "exIt": "L'ultima salita è ripida ma breve.",
    "exRo": "Ultimul urcuș este abrupt, dar scurt.",
    "level": "B1",
    "alt": [
      "La pendenza",
      "L'ascesa",
      "Salita"
    ]
  },
  {
    "id": "g20",
    "it": "Il panorama",
    "ro": "Panorama / Priveliștea",
    "cat": "Natură",
    "pron": "il pa-no-ra-ma",
    "exIt": "Da qui si gode un panorama spettacolare.",
    "exRo": "De aici te bucuri de o priveliște spectaculoasă.",
    "level": "A2",
    "alt": [
      "La vista",
      "Il paesaggio",
      "Panorama"
    ]
  },
  {
    "id": "h01",
    "it": "La casa",
    "ro": "Casa",
    "cat": "Casă",
    "pron": "la ca-za",
    "exIt": "La nostra casa ha un bel giardino.",
    "exRo": "Casa noastră are o grădină frumoasă.",
    "level": "A1",
    "alt": [
      "L'abitazione",
      "L'appartamento",
      "Casa"
    ]
  },
  {
    "id": "h02",
    "it": "Il cortile",
    "ro": "Curtea",
    "cat": "Casă",
    "pron": "il cor-ti-le",
    "exIt": "Mi alleno ogni mattina nel cortile.",
    "exRo": "Mă antrenez în fiecare dimineață în curte.",
    "level": "A2",
    "alt": [
      "Il giardino",
      "Cortile"
    ]
  },
  {
    "id": "h03",
    "it": "La cucina",
    "ro": "Bucătăria",
    "cat": "Casă",
    "pron": "la cu-ci-na",
    "exIt": "In cucina c'è un buon profumo di pane.",
    "exRo": "În bucătărie e un miros bun de pâine.",
    "level": "A1"
  },
  {
    "id": "h04",
    "it": "La finestra",
    "ro": "Fereastra",
    "cat": "Casă",
    "pron": "la fi-nes-tra",
    "exIt": "Apri la finestra per cambiare l'aria.",
    "exRo": "Deschide fereastra ca să aerisești.",
    "level": "A1"
  },
  {
    "id": "h05",
    "it": "La porta",
    "ro": "Ușa",
    "cat": "Casă",
    "pron": "la por-ta",
    "exIt": "Chiudi bene la porta prima di uscire.",
    "exRo": "Închide bine ușa înainte să ieși.",
    "level": "A1"
  },
  {
    "id": "h06",
    "it": "La scrivania",
    "ro": "Biroul (masa de studiu)",
    "cat": "Casă",
    "pron": "la scri-va-nia",
    "exIt": "Tengo la scrivania sempre in ordine.",
    "exRo": "Îmi țin biroul mereu în ordine.",
    "level": "A2",
    "alt": [
      "Il tavolo",
      "Scrivania"
    ]
  },
  {
    "id": "h07",
    "it": "La sedia",
    "ro": "Scaunul",
    "cat": "Casă",
    "pron": "la se-dia",
    "exIt": "Prendi una sedia e siediti qui.",
    "exRo": "Ia un scaun și așază-te aici.",
    "level": "A1"
  },
  {
    "id": "h08",
    "it": "Lo sgabello",
    "ro": "Scăunelul (fără spătar)",
    "cat": "Casă",
    "pron": "lo zga-bel-lo",
    "exIt": "Ho costruito uno sgabello robusto.",
    "exRo": "Am construit un scăunel solid.",
    "level": "B1"
  },
  {
    "id": "h09",
    "it": "Il letto",
    "ro": "Patul",
    "cat": "Casă",
    "pron": "il let-to",
    "exIt": "Vado a letto presto per dormire nove ore.",
    "exRo": "Merg la culcare devreme ca să dorm nouă ore.",
    "level": "A1"
  },
  {
    "id": "h10",
    "it": "La chiave",
    "ro": "Cheia",
    "cat": "Casă",
    "pron": "la chia-ve",
    "exIt": "Dove ho messo la chiave di casa?",
    "exRo": "Unde am pus cheia de la casă?",
    "level": "A1"
  },
  {
    "id": "h11",
    "it": "La luce",
    "ro": "Lumina",
    "cat": "Casă",
    "pron": "la lu-ce",
    "exIt": "Spegni la luce quando esci dalla stanza.",
    "exRo": "Stinge lumina când ieși din cameră.",
    "level": "A1"
  },
  {
    "id": "h12",
    "it": "Lo specchio",
    "ro": "Oglinda",
    "cat": "Casă",
    "pron": "lo spec-chio",
    "exIt": "C'è uno specchio grande in bagno.",
    "exRo": "Este o oglindă mare în baie.",
    "level": "A2"
  },
  {
    "id": "h13",
    "it": "Svegliarsi",
    "ro": "A se trezi",
    "cat": "Casă",
    "pron": "zve-lyar-si",
    "exIt": "Mi sveglio sempre alle sette senza fatica.",
    "exRo": "Mă trezesc mereu la șapte fără efort.",
    "level": "A2"
  },
  {
    "id": "h14",
    "it": "Allenarsi",
    "ro": "A se antrena",
    "cat": "Casă",
    "pron": "al-le-nar-si",
    "exIt": "Mi alleno tre volte alla settimana.",
    "exRo": "Mă antrenez de trei ori pe săptămână.",
    "level": "A2"
  },
  {
    "id": "h15",
    "it": "Riposare",
    "ro": "A se odihni",
    "cat": "Casă",
    "pron": "ri-po-za-re",
    "exIt": "Dopo lo studio devo riposare un po'.",
    "exRo": "După învățat trebuie să mă odihnesc puțin.",
    "level": "A2",
    "alt": [
      "Riposarsi",
      "Rilassarsi"
    ]
  },
  {
    "id": "h16",
    "it": "Pulire",
    "ro": "A curăța / A face curat",
    "cat": "Casă",
    "pron": "pu-li-re",
    "exIt": "Devo pulire la mia stanza sabato.",
    "exRo": "Trebuie să fac curat în camera mea sâmbătă.",
    "level": "A2",
    "alt": [
      "Lavare",
      "Riordinare",
      "Sistemare"
    ]
  },
  {
    "id": "h17",
    "it": "Cucinare",
    "ro": "A găti",
    "cat": "Casă",
    "pron": "cu-ci-na-re",
    "exIt": "Imparo a cucinare la pasta al pesto.",
    "exRo": "Învăț să gătesc paste cu pesto.",
    "level": "A1"
  },
  {
    "id": "h18",
    "it": "Il tavolo",
    "ro": "Masa",
    "cat": "Casă",
    "pron": "il ta-vo-lo",
    "exIt": "Mettiamo la scacchiera sul tavolo.",
    "exRo": "Punem tabla de șah pe masă.",
    "level": "A1",
    "alt": [
      "La tavola",
      "Tavolo"
    ]
  },
  {
    "id": "h19",
    "it": "La coperta",
    "ro": "Pătura",
    "cat": "Casă",
    "pron": "la co-per-ta",
    "exIt": "D'inverno serve una coperta pesante.",
    "exRo": "Iarna e nevoie de o pătură groasă.",
    "level": "A2"
  },
  {
    "id": "h20",
    "it": "L'abitudine",
    "ro": "Obiceiul / Rutina",
    "cat": "Casă",
    "pron": "la-bi-tu-di-ne",
    "exIt": "Una buona abitudine cambia tutto.",
    "exRo": "Un obicei bun schimbă totul.",
    "level": "B1",
    "alt": [
      "La routine",
      "Il costume",
      "Abitudine"
    ]
  },
  {
    "id": "e01",
    "it": "La scuola",
    "ro": "Școala",
    "cat": "Școală",
    "pron": "la scuo-la",
    "exIt": "La scuola inizia alle otto di mattina.",
    "exRo": "Școala începe la opt dimineața.",
    "level": "A1"
  },
  {
    "id": "e02",
    "it": "Il liceo",
    "ro": "Liceul",
    "cat": "Școală",
    "pron": "il li-ce-o",
    "exIt": "Frequento il primo anno di liceo.",
    "exRo": "Sunt în primul an de liceu.",
    "level": "A2"
  },
  {
    "id": "e03",
    "it": "La matematica",
    "ro": "Matematica",
    "cat": "Școală",
    "pron": "la ma-te-ma-ti-ca",
    "exIt": "La matematica richiede logica e pazienza.",
    "exRo": "Matematica cere logică și răbdare.",
    "level": "A1"
  },
  {
    "id": "e04",
    "it": "La fisica",
    "ro": "Fizica",
    "cat": "Școală",
    "pron": "la fi-zi-ca",
    "exIt": "La fisica spiega come funziona l'universo.",
    "exRo": "Fizica explică cum funcționează universul.",
    "level": "A2"
  },
  {
    "id": "e05",
    "it": "La chimica",
    "ro": "Chimia",
    "cat": "Școală",
    "pron": "la chi-mi-ca",
    "exIt": "Domani abbiamo un laboratorio di chimica.",
    "exRo": "Mâine avem laborator de chimie.",
    "level": "A2"
  },
  {
    "id": "e06",
    "it": "L'informatica",
    "ro": "Informatica",
    "cat": "Școală",
    "pron": "lin-for-ma-ti-ca",
    "exIt": "Mi piace risolvere problemi di informatica.",
    "exRo": "Îmi place să rezolv probleme de informatică.",
    "level": "A2"
  },
  {
    "id": "e07",
    "it": "L'ingegneria",
    "ro": "Ingineria",
    "cat": "Școală",
    "pron": "lin-ge-nye-ria",
    "exIt": "Vorrei studiare ingegneria meccanica.",
    "exRo": "Aș vrea să studiez inginerie mecanică.",
    "level": "B1"
  },
  {
    "id": "e08",
    "it": "L'energia",
    "ro": "Energia",
    "cat": "Școală",
    "pron": "le-ner-gia",
    "exIt": "L'energia nucleare produce molta elettricità.",
    "exRo": "Energia nucleară produce multă electricitate.",
    "level": "B1"
  },
  {
    "id": "e09",
    "it": "Il quaderno",
    "ro": "Caietul",
    "cat": "Școală",
    "pron": "il cua-der-no",
    "exIt": "Scrivo gli appunti sul quaderno.",
    "exRo": "Scriu notițele pe caiet.",
    "level": "A1"
  },
  {
    "id": "e10",
    "it": "La matita",
    "ro": "Creionul",
    "cat": "Școală",
    "pron": "la ma-ti-ta",
    "exIt": "Disegno la pianta della casa a matita.",
    "exRo": "Desenez planul casei în creion.",
    "level": "A1"
  },
  {
    "id": "e11",
    "it": "Il libro",
    "ro": "Cartea",
    "cat": "Școală",
    "pron": "il li-bro",
    "exIt": "Questo libro di storia è molto interessante.",
    "exRo": "Cartea aceasta de istorie e foarte interesantă.",
    "level": "A1"
  },
  {
    "id": "e12",
    "it": "L'esame",
    "ro": "Examenul",
    "cat": "Școală",
    "pron": "le-za-me",
    "exIt": "Mi preparo bene per l'esame finale.",
    "exRo": "Mă pregătesc bine pentru examenul final.",
    "level": "A2",
    "alt": [
      "La prova",
      "Il test",
      "Esame"
    ]
  },
  {
    "id": "e13",
    "it": "L'esercizio",
    "ro": "Exercițiul",
    "cat": "Școală",
    "pron": "le-zer-ci-țio",
    "exIt": "Ho finito tutti gli esercizi di oggi.",
    "exRo": "Am terminat toate exercițiile de azi.",
    "level": "A1",
    "alt": [
      "Il compito",
      "La pratica",
      "Esercizio"
    ]
  },
  {
    "id": "e14",
    "it": "La domanda",
    "ro": "Întrebarea",
    "cat": "Școală",
    "pron": "la do-man-da",
    "exIt": "Posso fare una domanda al professore?",
    "exRo": "Pot pune o întrebare profesorului?",
    "level": "A1",
    "alt": [
      "Il quesito",
      "La richiesta",
      "Domanda"
    ]
  },
  {
    "id": "e15",
    "it": "La risposta",
    "ro": "Răspunsul",
    "cat": "Școală",
    "pron": "la ris-pos-ta",
    "exIt": "La tua risposta è completamente esatta.",
    "exRo": "Răspunsul tău este complet exact.",
    "level": "A1"
  },
  {
    "id": "e16",
    "it": "L'errore",
    "ro": "Greșeala / Eroarea",
    "cat": "Școală",
    "pron": "ler-ro-re",
    "exIt": "Impariamo molto dai nostri errori.",
    "exRo": "Învățăm mult din greșelile noastre.",
    "level": "A2",
    "alt": [
      "Lo sbaglio",
      "Sbaglio",
      "Errore"
    ]
  },
  {
    "id": "e17",
    "it": "La soluzione",
    "ro": "Soluția",
    "cat": "Școală",
    "pron": "la so-lu-țio-ne",
    "exIt": "Ho trovato una soluzione più semplice.",
    "exRo": "Am găsit o soluție mai simplă.",
    "level": "A2"
  },
  {
    "id": "e18",
    "it": "Il disegno",
    "ro": "Desenul / Schița",
    "cat": "Școală",
    "pron": "il di-ze-nyo",
    "exIt": "Il disegno tecnico richiede precisione.",
    "exRo": "Desenul tehnic necesită precizie.",
    "level": "A2",
    "alt": [
      "Lo schizzo",
      "Il progetto",
      "Disegno"
    ]
  },
  {
    "id": "e19",
    "it": "Gli scacchi",
    "ro": "Șahul",
    "cat": "Școală",
    "pron": "lyi scac-chi",
    "exIt": "Giocare a scacchi allena la concentrazione.",
    "exRo": "Să joci șah antrenează concentrarea.",
    "level": "A2"
  },
  {
    "id": "e20",
    "it": "La concentrazione",
    "ro": "Concentrarea",
    "cat": "Școală",
    "pron": "la con-cen-tra-țio-ne",
    "exIt": "Senza distrazioni ho più concentrazione.",
    "exRo": "Fără distrageri am mai multă concentrare.",
    "level": "B1",
    "alt": [
      "L'attenzione",
      "Il focus",
      "Concentrazione"
    ]
  },
  {
    "id": "x01",
    "it": "Prima di tutto",
    "ro": "În primul rând",
    "cat": "Expresii",
    "pron": "pri-ma di tut-to",
    "exIt": "Prima di tutto dobbiamo capire il problema.",
    "exRo": "În primul rând trebuie să înțelegem problema.",
    "level": "B1",
    "alt": [
      "Innanzitutto",
      "Anzitutto",
      "Per prima cosa"
    ]
  },
  {
    "id": "x02",
    "it": "A proposito",
    "ro": "Apropo",
    "cat": "Expresii",
    "pron": "a pro-po-zi-to",
    "exIt": "A proposito, hai visto quel film?",
    "exRo": "Apropo, ai văzut filmul acela?",
    "level": "B1",
    "alt": [
      "Tra l'altro",
      "Già che ci siamo"
    ]
  },
  {
    "id": "x03",
    "it": "In fin dei conti",
    "ro": "La urma urmei",
    "cat": "Expresii",
    "pron": "in fin dei con-ti",
    "exIt": "In fin dei conti è stata una buona scelta.",
    "exRo": "La urma urmei a fost o alegere bună.",
    "level": "B1",
    "alt": [
      "Tutto sommato",
      "Alla fine",
      "In fondo"
    ]
  },
  {
    "id": "x04",
    "it": "A dire il vero",
    "ro": "Ca să spun adevărul",
    "cat": "Expresii",
    "pron": "a di-re il ve-ro",
    "exIt": "A dire il vero non me l'aspettavo.",
    "exRo": "Ca să spun adevărul, nu mă așteptam.",
    "level": "B1",
    "alt": [
      "A essere sincero",
      "Sinceramente",
      "In realtà",
      "Onestamente"
    ]
  },
  {
    "id": "x05",
    "it": "Poco a poco",
    "ro": "Puțin câte puțin",
    "cat": "Expresii",
    "pron": "po-co a po-co",
    "exIt": "Poco a poco l'italiano diventa naturale.",
    "exRo": "Puțin câte puțin italiana devine naturală.",
    "level": "A2",
    "alt": [
      "Piano piano",
      "Gradualmente",
      "Man mano"
    ]
  },
  {
    "id": "x06",
    "it": "All'improvviso",
    "ro": "Deodată / Pe neașteptate",
    "cat": "Expresii",
    "pron": "al-lim-prov-vi-zo",
    "exIt": "All'improvviso ha iniziato a nevicare.",
    "exRo": "Deodată a început să ningă.",
    "level": "B1",
    "alt": [
      "Improvvisamente",
      "Di colpo",
      "D'un tratto",
      "Subito"
    ]
  },
  {
    "id": "x07",
    "it": "Da solo",
    "ro": "Singur (pe cont propriu)",
    "cat": "Expresii",
    "pron": "da so-lo",
    "exIt": "Ho imparato a programmare da solo.",
    "exRo": "Am învățat să programez singur.",
    "level": "A2",
    "alt": [
      "Solo",
      "Da sola",
      "Autonomamente",
      "Per conto mio"
    ]
  },
  {
    "id": "x08",
    "it": "Di solito",
    "ro": "De obicei",
    "cat": "Expresii",
    "pron": "di so-li-to",
    "exIt": "Di solito studio la mattina presto.",
    "exRo": "De obicei studiez dimineața devreme.",
    "level": "A2",
    "alt": [
      "Normalmente",
      "Generalmente",
      "Solitamente",
      "Spesso"
    ]
  },
  {
    "id": "x09",
    "it": "Almeno",
    "ro": "Cel puțin",
    "cat": "Expresii",
    "pron": "al-me-no",
    "exIt": "Leggo almeno venti minuti al giorno.",
    "exRo": "Citesc cel puțin douăzeci de minute pe zi.",
    "level": "A2",
    "alt": [
      "Perlomeno",
      "Quantomeno"
    ]
  },
  {
    "id": "x10",
    "it": "Invece",
    "ro": "În schimb",
    "cat": "Expresii",
    "pron": "in-ve-ce",
    "exIt": "Io preferisco la montagna, lui invece il mare.",
    "exRo": "Eu prefer muntele, el în schimb marea.",
    "level": "A2",
    "alt": [
      "Al contrario",
      "Piuttosto",
      "Mentre"
    ]
  },
  {
    "id": "x11",
    "it": "Quindi",
    "ro": "Deci / Așadar",
    "cat": "Expresii",
    "pron": "cuin-di",
    "exIt": "Ho finito i compiti, quindi posso uscire.",
    "exRo": "Am terminat temele, deci pot ieși.",
    "level": "A2",
    "alt": [
      "Dunque",
      "Allora",
      "Perciò",
      "Così",
      "Pertanto"
    ]
  },
  {
    "id": "x12",
    "it": "Nonostante",
    "ro": "În ciuda faptului că",
    "cat": "Expresii",
    "pron": "no-nos-tan-te",
    "exIt": "Siamo usciti nonostante il vento freddo.",
    "exRo": "Am ieșit în ciuda vântului rece.",
    "level": "B1",
    "alt": [
      "Malgrado",
      "Sebbene",
      "Benché",
      "Anche se"
    ]
  },
  {
    "id": "x13",
    "it": "Magari fosse vero",
    "ro": "De-ar fi adevărat",
    "cat": "Expresii",
    "pron": "ma-ga-ri fos-se ve-ro",
    "exIt": "Un mese di vacanza? Magari fosse vero!",
    "exRo": "O lună de vacanță? De-ar fi adevărat!",
    "level": "B1",
    "alt": [
      "Magari",
      "Speriamo",
      "Fosse vero"
    ]
  },
  {
    "id": "x14",
    "it": "Avere fretta",
    "ro": "A se grăbi / A fi pe grabă",
    "cat": "Expresii",
    "pron": "a-ve-re fret-ta",
    "exIt": "Scusa, oggi ho un po' di fretta.",
    "exRo": "Scuze, azi sunt puțin pe grabă.",
    "level": "A2",
    "alt": [
      "Sbrigarsi",
      "Essere di fretta",
      "Ho fretta"
    ]
  },
  {
    "id": "x15",
    "it": "Fare attenzione",
    "ro": "A avea grijă / A fi atent",
    "cat": "Expresii",
    "pron": "fa-re at-ten-țio-ne",
    "exIt": "Fai attenzione sul sentiero bagnato.",
    "exRo": "Ai grijă pe poteca udă.",
    "level": "A2",
    "alt": [
      "Stare attento",
      "Badare",
      "Fai attenzione",
      "Attento"
    ]
  },
  {
    "id": "x16",
    "it": "Mettersi d'accordo",
    "ro": "A se înțelege / A cădea de acord",
    "cat": "Expresii",
    "pron": "met-ter-si dac-cor-do",
    "exIt": "Ci mettiamo d'accordo sull'orario stasera.",
    "exRo": "Ne înțelegem asupra orei diseară.",
    "level": "B1",
    "alt": [
      "Accordarsi",
      "Trovare un accordo"
    ]
  },
  {
    "id": "x17",
    "it": "Rendersi conto",
    "ro": "A-și da seama",
    "cat": "Expresii",
    "pron": "ren-der-si con-to",
    "exIt": "Non mi ero reso conto che fosse così tardi.",
    "exRo": "Nu mi-am dat seama că e așa târziu.",
    "level": "B1",
    "alt": [
      "Accorgersi",
      "Capire"
    ]
  },
  {
    "id": "x18",
    "it": "Avere voglia di",
    "ro": "A avea chef de",
    "cat": "Expresii",
    "pron": "a-ve-re vo-lya di",
    "exIt": "Ho voglia di una bella passeggiata.",
    "exRo": "Am chef de o plimbare faină.",
    "level": "A2",
    "alt": [
      "Avere voglia",
      "Desiderare",
      "Ho voglia di"
    ]
  },
  {
    "id": "x19",
    "it": "Non fa niente",
    "ro": "Nu face nimic / Nu-i problemă",
    "cat": "Expresii",
    "pron": "non fa nien-te",
    "exIt": "Hai dimenticato la penna? Non fa niente!",
    "exRo": "Ai uitat pixul? Nu face nimic!",
    "level": "A1",
    "alt": [
      "Non importa",
      "Nessun problema",
      "Fa niente",
      "Tranquillo",
      "Figurati"
    ]
  },
  {
    "id": "x20",
    "it": "Andare a buon fine",
    "ro": "A ieși cu bine / A reuși",
    "cat": "Expresii",
    "pron": "an-da-re a buon fi-ne",
    "exIt": "Il nostro progetto è andato a buon fine!",
    "exRo": "Proiectul nostru a reușit cu bine!",
    "level": "B1",
    "alt": [
      "Riuscire",
      "Avere successo",
      "Funzionare"
    ]
  }
];
