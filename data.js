// Curated Italian-Romanian Curriculum & Grammar Reference
const DEFAULT_VOCAB = [
  {
    "id": "b01",
    "it": "Ciao",
    "ro": "Salut / Pa",
    "cat": "Bază",
    "pron": "ciao",
    "exIt": "Ciao Marco, come stai?",
    "exRo": "Salut Marco, ce mai faci?",
    "level": "A1"
  },
  {
    "id": "b02",
    "it": "Buongiorno",
    "ro": "Bună ziua / Bună dimineața",
    "cat": "Bază",
    "pron": "buon-gior-no",
    "exIt": "Buongiorno a tutti!",
    "exRo": "Bună ziua tuturor!",
    "level": "A1"
  },
  {
    "id": "b03",
    "it": "Buonasera",
    "ro": "Bună seara",
    "cat": "Bază",
    "pron": "buo-na-se-ra",
    "exIt": "Buonasera, un tavolo per due.",
    "exRo": "Bună seara, o masă pentru doi.",
    "level": "A1"
  },
  {
    "id": "b04",
    "it": "Buonanotte",
    "ro": "Noapte bună",
    "cat": "Bază",
    "pron": "buo-na-not-te",
    "exIt": "Buonanotte, a domani!",
    "exRo": "Noapte bună, pe mâine!",
    "level": "A1"
  },
  {
    "id": "b05",
    "it": "Arrivederci",
    "ro": "La revedere",
    "cat": "Bază",
    "pron": "ar-ri-ve-der-ci",
    "exIt": "Grazie mille, arrivederci!",
    "exRo": "Mulțumesc mult, la revedere!",
    "level": "A1"
  },
  {
    "id": "b06",
    "it": "A presto",
    "ro": "Pe curând",
    "cat": "Bază",
    "pron": "a pres-to",
    "exIt": "Ci vediamo a presto!",
    "exRo": "Ne vedem pe curând!",
    "level": "A1"
  },
  {
    "id": "b07",
    "it": "Grazie mille",
    "ro": "Mulțumesc mult",
    "cat": "Bază",
    "pron": "gra-ție mil-le",
    "exIt": "Grazie mille per il tuo aiuto.",
    "exRo": "Mulțumesc mult pentru ajutorul tău.",
    "level": "A1"
  },
  {
    "id": "b08",
    "it": "Prego",
    "ro": "Cu plăcere / Poftiți",
    "cat": "Bază",
    "pron": "pre-go",
    "exIt": "Grazie! — Prego, di niente.",
    "exRo": "Mulțumesc! — Cu plăcere, pentru puțin.",
    "level": "A1"
  },
  {
    "id": "b09",
    "it": "Per favore",
    "ro": "Te rog / Vă rog",
    "cat": "Bază",
    "pron": "per fa-vo-re",
    "exIt": "Un caffè, per favore.",
    "exRo": "O cafea, vă rog.",
    "level": "A1"
  },
  {
    "id": "b10",
    "it": "Scusa / Mi scusi",
    "ro": "Scuză-mă / Mă scuzați",
    "cat": "Bază",
    "pron": "scu-za / mi scu-zi",
    "exIt": "Mi scusi, dov'è la stazione?",
    "exRo": "Mă scuzați, unde este gara?",
    "level": "A1"
  },
  {
    "id": "b11",
    "it": "Mi dispiace",
    "ro": "Îmi pare rău",
    "cat": "Bază",
    "pron": "mi dis-pia-ce",
    "exIt": "Mi dispiace, sono in ritardo.",
    "exRo": "Îmi pare rău, am întârziat.",
    "level": "A1"
  },
  {
    "id": "b12",
    "it": "Piacere",
    "ro": "Încântat de cunoștință",
    "cat": "Bază",
    "pron": "pia-ce-re",
    "exIt": "Ciao, sono Luca. — Piacere!",
    "exRo": "Salut, sunt Luca. — Încântat!",
    "level": "A1"
  },
  {
    "id": "b13",
    "it": "Come stai?",
    "ro": "Ce mai faci?",
    "cat": "Bază",
    "pron": "co-me stai?",
    "exIt": "Ciao Giulia, come stai oggi?",
    "exRo": "Salut Giulia, ce mai faci azi?",
    "level": "A1"
  },
  {
    "id": "b14",
    "it": "Tutto bene",
    "ro": "Totul bine",
    "cat": "Bază",
    "pron": "tut-to be-ne",
    "exIt": "Sì, tutto bene, grazie!",
    "exRo": "Da, totul bine, mulțumesc!",
    "level": "A1"
  },
  {
    "id": "b15",
    "it": "Non lo so",
    "ro": "Nu știu",
    "cat": "Bază",
    "pron": "non lo so",
    "exIt": "Non lo so ancora, vediamo domani.",
    "exRo": "Nu știu încă, vedem mâine.",
    "level": "A1"
  },
  {
    "id": "c01",
    "it": "Non capisco",
    "ro": "Nu înțeleg",
    "cat": "Conversație",
    "pron": "non ca-pis-co",
    "exIt": "Scusa, non capisco questa parola.",
    "exRo": "Scuze, nu înțeleg cuvântul acesta.",
    "level": "A1"
  },
  {
    "id": "c02",
    "it": "Puoi ripetere?",
    "ro": "Poți repeta?",
    "cat": "Conversație",
    "pron": "puoi ri-pe-te-re?",
    "exIt": "Puoi ripetere più lentamente?",
    "exRo": "Poți repeta mai rar?",
    "level": "A1"
  },
  {
    "id": "c03",
    "it": "Come si dice...?",
    "ro": "Cum se spune...?",
    "cat": "Conversație",
    "pron": "co-me si di-ce?",
    "exIt": "Come si dice 'carte' in italiano?",
    "exRo": "Cum se spune 'carte' în italiană?",
    "level": "A1"
  },
  {
    "id": "c04",
    "it": "Che cosa significa?",
    "ro": "Ce înseamnă?",
    "cat": "Conversație",
    "pron": "che co-za si-nyi-fi-ca?",
    "exIt": "Che cosa significa questa frase?",
    "exRo": "Ce înseamnă propoziția aceasta?",
    "level": "A1"
  },
  {
    "id": "c05",
    "it": "D'accordo",
    "ro": "De acord",
    "cat": "Conversație",
    "pron": "dac-cor-do",
    "exIt": "Va bene, sono d'accordo con te.",
    "exRo": "Bine, sunt de acord cu tine.",
    "level": "A1"
  },
  {
    "id": "c06",
    "it": "Certo",
    "ro": "Desigur / Sigur",
    "cat": "Conversație",
    "pron": "cer-to",
    "exIt": "Certo, nessun problema!",
    "exRo": "Desigur, nicio problemă!",
    "level": "A1"
  },
  {
    "id": "c07",
    "it": "Forse",
    "ro": "Poate",
    "cat": "Conversație",
    "pron": "for-se",
    "exIt": "Forse piove stasera.",
    "exRo": "Poate plouă diseară.",
    "level": "A1"
  },
  {
    "id": "c08",
    "it": "Davvero?",
    "ro": "Chiar așa? / Serios?",
    "cat": "Conversație",
    "pron": "dav-ve-ro?",
    "exIt": "Hai vinto? Davvero?",
    "exRo": "Ai câștigat? Serios?",
    "level": "A1"
  },
  {
    "id": "c09",
    "it": "Non importa",
    "ro": "Nu contează",
    "cat": "Conversație",
    "pron": "non im-por-ta",
    "exIt": "Non importa, riproviamo domani.",
    "exRo": "Nu contează, încercăm din nou mâine.",
    "level": "A2"
  },
  {
    "id": "c10",
    "it": "Hai ragione",
    "ro": "Ai dreptate",
    "cat": "Conversație",
    "pron": "ai ra-gio-ne",
    "exIt": "Sì, hai ragione tu.",
    "exRo": "Da, tu ai dreptate.",
    "level": "A2"
  },
  {
    "id": "c11",
    "it": "Mi piace molto",
    "ro": "Îmi place mult",
    "cat": "Conversație",
    "pron": "mi pia-ce mol-to",
    "exIt": "Mi piace molto la musica italiana.",
    "exRo": "Îmi place mult muzica italiană.",
    "level": "A1"
  },
  {
    "id": "c12",
    "it": "Secondo me",
    "ro": "După părerea mea",
    "cat": "Conversație",
    "pron": "se-con-do me",
    "exIt": "Secondo me è una buona idea.",
    "exRo": "După părerea mea e o idee bună.",
    "level": "A2"
  },
  {
    "id": "c13",
    "it": "In bocca al lupo",
    "ro": "Mult noroc! (baftă)",
    "cat": "Conversație",
    "pron": "in boc-ca al lu-po",
    "exIt": "In bocca al lupo per l'esame!",
    "exRo": "Mult succes la examen!",
    "level": "A2"
  },
  {
    "id": "c14",
    "it": "Che bello!",
    "ro": "Ce frumos! / Super!",
    "cat": "Conversație",
    "pron": "che bel-lo!",
    "exIt": "Che bello vederti qui!",
    "exRo": "Ce frumos să te văd aici!",
    "level": "A1"
  },
  {
    "id": "c15",
    "it": "Aspetta un attimo",
    "ro": "Așteaptă o clipă",
    "cat": "Conversație",
    "pron": "as-pet-ta un at-ti-mo",
    "exIt": "Aspetta un attimo, arrivo subito.",
    "exRo": "Așteaptă o clipă, vin imediat.",
    "level": "A1"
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
    "level": "A1"
  },
  {
    "id": "m08",
    "it": "Ho fame",
    "ro": "Mi-e foame",
    "cat": "Mâncare",
    "pron": "o fa-me",
    "exIt": "Ho molta fame oggi!",
    "exRo": "Mi-e foarte foame azi!",
    "level": "A1"
  },
  {
    "id": "m09",
    "it": "Ho sete",
    "ro": "Mi-e sete",
    "cat": "Mâncare",
    "pron": "o se-te",
    "exIt": "Ho sete, compriamo una bottiglia d'acqua.",
    "exRo": "Mi-e sete, cumpărăm o sticlă de apă.",
    "level": "A1"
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
    "level": "A1"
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
    "level": "A1"
  },
  {
    "id": "t06",
    "it": "A sinistra",
    "ro": "La stânga",
    "cat": "Călătorie",
    "pron": "a si-nis-tra",
    "exIt": "Il museo è a sinistra.",
    "exRo": "Muzeul este pe stânga.",
    "level": "A1"
  },
  {
    "id": "t07",
    "it": "Sempre dritto",
    "ro": "Tot înainte",
    "cat": "Călătorie",
    "pron": "sem-pre drit-to",
    "exIt": "Vai sempre dritto per duecento metri.",
    "exRo": "Mergi tot înainte două sute de metri.",
    "level": "A1"
  },
  {
    "id": "t08",
    "it": "Vicino / Lontano",
    "ro": "Aproape / Departe",
    "cat": "Călătorie",
    "pron": "vi-ci-no / lon-ta-no",
    "exIt": "L'albergo è vicino al centro.",
    "exRo": "Hotelul este aproape de centru.",
    "level": "A1"
  },
  {
    "id": "t09",
    "it": "Quanto costa?",
    "ro": "Cât costă?",
    "cat": "Călătorie",
    "pron": "cuan-to cos-ta?",
    "exIt": "Scusi, quanto costa questo libro?",
    "exRo": "Scuzați, cât costă cartea aceasta?",
    "level": "A1"
  },
  {
    "id": "t10",
    "it": "Dov'è il bagno?",
    "ro": "Unde este baia?",
    "cat": "Călătorie",
    "pron": "do-ve il ba-nyo?",
    "exIt": "Mi scusi, dov'è il bagno?",
    "exRo": "Mă scuzați, unde este baia?",
    "level": "A1"
  },
  {
    "id": "t11",
    "it": "L'albergo",
    "ro": "Hotelul",
    "cat": "Călătorie",
    "pron": "lal-ber-go",
    "exIt": "Ho prenotato una camera in albergo.",
    "exRo": "Am rezervat o cameră la hotel.",
    "level": "A1"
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
    "level": "A1"
  },
  {
    "id": "t14",
    "it": "L'orario",
    "ro": "Programul / Orarul",
    "cat": "Călătorie",
    "pron": "lo-ra-rio",
    "exIt": "Controlliamo l'orario degli autobus.",
    "exRo": "Verificăm orarul autobuzelor.",
    "level": "A2"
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
    "level": "A1"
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
    "level": "A1"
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
    "level": "A1"
  },
  {
    "id": "v07",
    "it": "Potere",
    "ro": "A putea",
    "cat": "Verbe",
    "pron": "po-te-re",
    "exIt": "Posso aprire la finestra?",
    "exRo": "Pot deschide fereastra?",
    "level": "A1"
  },
  {
    "id": "v08",
    "it": "Dovere",
    "ro": "A trebui",
    "cat": "Verbe",
    "pron": "do-ve-re",
    "exIt": "Devo studiare per domani.",
    "exRo": "Trebuie să învăț pentru mâine.",
    "level": "A1"
  },
  {
    "id": "v09",
    "it": "Sapere",
    "ro": "A ști",
    "cat": "Verbe",
    "pron": "sa-pe-re",
    "exIt": "Sai dov'è la biblioteca?",
    "exRo": "Știi unde este biblioteca?",
    "level": "A1"
  },
  {
    "id": "v10",
    "it": "Parlare",
    "ro": "A vorbi",
    "cat": "Verbe",
    "pron": "par-la-re",
    "exIt": "Parlo un po' di italiano.",
    "exRo": "Vorbesc puțină italiană.",
    "level": "A1"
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
    "level": "A1"
  },
  {
    "id": "v14",
    "it": "Vedere",
    "ro": "A vedea",
    "cat": "Verbe",
    "pron": "ve-de-re",
    "exIt": "Vedo le montagne dalla finestra.",
    "exRo": "Văd munții de la fereastră.",
    "level": "A1"
  },
  {
    "id": "v15",
    "it": "Ascoltare",
    "ro": "A asculta",
    "cat": "Verbe",
    "pron": "as-col-ta-re",
    "exIt": "Ascolto un podcast in italiano.",
    "exRo": "Ascult un podcast în italiană.",
    "level": "A1"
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
    "level": "A2"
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
    "level": "A1"
  },
  {
    "id": "n05",
    "it": "Sempre",
    "ro": "Mereu / Întotdeauna",
    "cat": "Timp",
    "pron": "sem-pre",
    "exIt": "Lui arriva sempre in orario.",
    "exRo": "El ajunge mereu la timp.",
    "level": "A1"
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
    "level": "A1"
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
    "level": "A1"
  },
  {
    "id": "n10",
    "it": "La mattina",
    "ro": "Dimineața",
    "cat": "Timp",
    "pron": "la mat-ti-na",
    "exIt": "La mattina mi alleno in cortile.",
    "exRo": "Dimineața mă antrenez în curte.",
    "level": "A1"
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
    "level": "A2"
  },
  {
    "id": "o01",
    "it": "L'amico / L'amica",
    "ro": "Prietenul / Prietena",
    "cat": "Oameni",
    "pron": "la-mi-co / la-mi-ca",
    "exIt": "Marco è il mio migliore amico.",
    "exRo": "Marco este cel mai bun prieten al meu.",
    "level": "A1"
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
    "level": "A1"
  },
  {
    "id": "o04",
    "it": "Il padre / Il papà",
    "ro": "Tatăl",
    "cat": "Oameni",
    "pron": "il pa-dre / il pa-pa",
    "exIt": "Mio padre lavora in città.",
    "exRo": "Tatăl meu lucrează în oraș.",
    "level": "A1"
  },
  {
    "id": "o05",
    "it": "Il fratello / La sorella",
    "ro": "Fratele / Sora",
    "cat": "Oameni",
    "pron": "il fra-tel-lo / la so-rel-la",
    "exIt": "Hai fratelli o sorelle?",
    "exRo": "Ai frați sau surori?",
    "level": "A1"
  },
  {
    "id": "o06",
    "it": "Grande / Piccolo",
    "ro": "Mare / Mic",
    "cat": "Oameni",
    "pron": "gran-de / pic-co-lo",
    "exIt": "Abito in una casa grande.",
    "exRo": "Locuiesc într-o casă mare.",
    "level": "A1"
  },
  {
    "id": "o07",
    "it": "Nuovo / Vecchio",
    "ro": "Nou / Vechi",
    "cat": "Oameni",
    "pron": "nuo-vo / vec-chio",
    "exIt": "Ho comprato un telefono nuovo.",
    "exRo": "Mi-am cumpărat un telefon nou.",
    "level": "A1"
  },
  {
    "id": "o08",
    "it": "Facile / Difficile",
    "ro": "Ușor / Greu",
    "cat": "Oameni",
    "pron": "fa-ci-le / dif-fi-ci-le",
    "exIt": "Questo esercizio è molto facile.",
    "exRo": "Acest exercițiu este foarte ușor.",
    "level": "A1"
  },
  {
    "id": "o09",
    "it": "Veloce / Lento",
    "ro": "Rapid / Lent",
    "cat": "Oameni",
    "pron": "ve-lo-ce / len-to",
    "exIt": "Il treno ad alta velocità è velocissimo.",
    "exRo": "Trenul de mare viteză este foarte rapid.",
    "level": "A1"
  },
  {
    "id": "o10",
    "it": "Caldo / Freddo",
    "ro": "Cald / Frig",
    "cat": "Oameni",
    "pron": "cal-do / fred-do",
    "exIt": "In inverno fa molto freddo qui.",
    "exRo": "Iarna este foarte frig aici.",
    "level": "A1"
  },
  {
    "id": "o11",
    "it": "Felice / Stanco",
    "ro": "Fericit / Obosit",
    "cat": "Oameni",
    "pron": "fe-li-ce / stan-co",
    "exIt": "Sono un po' stanco ma felice.",
    "exRo": "Sunt puțin obosit, dar fericit.",
    "level": "A1"
  },
  {
    "id": "o12",
    "it": "Gentile",
    "ro": "Amabil / Drăguț",
    "cat": "Oameni",
    "pron": "gen-ti-le",
    "exIt": "Sei molto gentile, grazie!",
    "exRo": "Ești foarte amabil, mulțumesc!",
    "level": "A2"
  },
  {
    "id": "p01",
    "it": "Aiuto!",
    "ro": "Ajutor!",
    "cat": "Practic",
    "pron": "a-iu-to!",
    "exIt": "Aiuto, ho bisogno di una mano!",
    "exRo": "Ajutor, am nevoie de o mână de ajutor!",
    "level": "A1"
  },
  {
    "id": "p02",
    "it": "Ho bisogno di...",
    "ro": "Am nevoie de...",
    "cat": "Practic",
    "pron": "o bi-zo-nyo di",
    "exIt": "Ho bisogno di un'informazione.",
    "exRo": "Am nevoie de o informație.",
    "level": "A1"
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
    "level": "A2"
  },
  {
    "id": "p07",
    "it": "Posso pagare con la carta?",
    "ro": "Pot plăti cu cardul?",
    "cat": "Practic",
    "pron": "pos-so pa-ga-re con la car-ta?",
    "exIt": "Scusi, posso pagare con la carta?",
    "exRo": "Scuzați, pot plăti cu cardul?",
    "level": "A1"
  },
  {
    "id": "p08",
    "it": "Aperto / Chiuso",
    "ro": "Deschis / Închis",
    "cat": "Practic",
    "pron": "a-per-to / chiu-zo",
    "exIt": "Il negozio è chiuso di domenica.",
    "exRo": "Magazinul este închis duminica.",
    "level": "A1"
  },
  {
    "id": "p09",
    "it": "Ingresso / Uscita",
    "ro": "Intrare / Ieșire",
    "cat": "Practic",
    "pron": "in-gres-so / u-și-ta",
    "exIt": "L'uscita di emergenza è là in fondo.",
    "exRo": "Ieșirea de urgență este acolo în capăt.",
    "level": "A1"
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
    "level": "A2"
  },
  {
    "id": "p12",
    "it": "Nessun problema",
    "ro": "Nicio problemă",
    "cat": "Practic",
    "pron": "nes-sun pro-ble-ma",
    "exIt": "Tranquillo, nessun problema!",
    "exRo": "Stai liniștit, nicio problemă!",
    "level": "A1"
  }
];

const GRAMMAR_DATA = {
  "pronunciation": [
    {
      "rule": "C + e / i → CE / CI",
      "sound": "exact ca în română (ce, ci)",
      "examples": [
        "cena (ce-na)",
        "ciao (ciao)",
        "cinque (cin-cue)"
      ]
    },
    {
      "rule": "CH + e / i → CHE / CHI",
      "sound": "ca în română: che, chi (sunet dur K)",
      "examples": [
        "che cosa (che co-za)",
        "chiave (chia-ve)",
        "perché (per-che)"
      ]
    },
    {
      "rule": "G + e / i → GE / GI",
      "sound": "ca în română: ge, gi",
      "examples": [
        "gelato (ge-la-to)",
        "giorno (gior-no)"
      ]
    },
    {
      "rule": "GH + e / i → GHE / GHI",
      "sound": "ca în română: ghe, ghi",
      "examples": [
        "spaghetti (spa-ghet-ti)",
        "ghiaccio (ghia-cio)"
      ]
    },
    {
      "rule": "GLI → LYI (l muiat)",
      "sound": "aproximativ 'li' rapid și moale",
      "examples": [
        "famiglia (fa-mi-lya)",
        "biglietto (bi-lyet-to)",
        "figlio (fi-lyo)"
      ]
    },
    {
      "rule": "GN → NY (n muiat)",
      "sound": "ca 'ni' lipit rapid",
      "examples": [
        "bagno (ba-nyo)",
        "lasagna (la-za-nya)",
        "ogni (o-nyi)"
      ]
    },
    {
      "rule": "SC + e / i → ȘE / ȘI",
      "sound": "ca 'șe / și' în română",
      "examples": [
        "uscita (u-și-ta)",
        "pesce (pe-șe)",
        "scena (șe-na)"
      ]
    },
    {
      "rule": "H la început",
      "sound": "este ÎNTOTDEAUNA mut!",
      "examples": [
        "ho (o)",
        "hai (ai)",
        "hotel (o-tel)"
      ]
    },
    {
      "rule": "Z / ZZ → Ț sau DZ",
      "sound": "pizza = piț-ța, zero = dze-ro",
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
      "when": "înainte de consoană normală",
      "example": "il libro, il treno, il cane"
    },
    {
      "type": "Masculin singular — lo",
      "when": "înainte de s+consoană, z, ps, gn, x, y",
      "example": "lo studente, lo zaino, lo sport"
    },
    {
      "type": "Masculin singular — l'",
      "when": "înainte de vocală",
      "example": "l'amico, l'albergo, l'orario"
    },
    {
      "type": "Feminin singular — la",
      "when": "înainte de consoană",
      "example": "la casa, la pizza, la strada"
    },
    {
      "type": "Feminin singular — l'",
      "when": "înainte de vocală",
      "example": "l'acqua, l'amica, l'isola"
    },
    {
      "type": "Plural masculin — i / gli",
      "when": "i (consoane normale) / gli (vocale, s+cons., z)",
      "example": "i libri, gli amici, gli studenti"
    },
    {
      "type": "Plural feminin — le",
      "when": "pentru TOATE substantivele feminine la plural",
      "example": "le case, le amiche, le acque"
    }
  ],
  "verbs": [
    {
      "inf": "Essere",
      "ro": "A fi",
      "forms": [
        [
          "io",
          "sono"
        ],
        [
          "tu",
          "sei"
        ],
        [
          "lui / lei",
          "è"
        ],
        [
          "noi",
          "siamo"
        ],
        [
          "voi",
          "siete"
        ],
        [
          "loro",
          "sono"
        ]
      ]
    },
    {
      "inf": "Avere",
      "ro": "A avea",
      "forms": [
        [
          "io",
          "ho"
        ],
        [
          "tu",
          "hai"
        ],
        [
          "lui / lei",
          "ha"
        ],
        [
          "noi",
          "abbiamo"
        ],
        [
          "voi",
          "avete"
        ],
        [
          "loro",
          "hanno"
        ]
      ]
    },
    {
      "inf": "Fare",
      "ro": "A face",
      "forms": [
        [
          "io",
          "faccio"
        ],
        [
          "tu",
          "fai"
        ],
        [
          "lui / lei",
          "fa"
        ],
        [
          "noi",
          "facciamo"
        ],
        [
          "voi",
          "fate"
        ],
        [
          "loro",
          "fanno"
        ]
      ]
    },
    {
      "inf": "Andare",
      "ro": "A merge",
      "forms": [
        [
          "io",
          "vado"
        ],
        [
          "tu",
          "vai"
        ],
        [
          "lui / lei",
          "va"
        ],
        [
          "noi",
          "andiamo"
        ],
        [
          "voi",
          "andate"
        ],
        [
          "loro",
          "vanno"
        ]
      ]
    },
    {
      "inf": "Volere",
      "ro": "A vrea",
      "forms": [
        [
          "io",
          "voglio"
        ],
        [
          "tu",
          "vuoi"
        ],
        [
          "lui / lei",
          "vuole"
        ],
        [
          "noi",
          "vogliamo"
        ],
        [
          "voi",
          "volete"
        ],
        [
          "loro",
          "vogliono"
        ]
      ]
    },
    {
      "inf": "Potere",
      "ro": "A putea",
      "forms": [
        [
          "io",
          "posso"
        ],
        [
          "tu",
          "puoi"
        ],
        [
          "lui / lei",
          "può"
        ],
        [
          "noi",
          "possiamo"
        ],
        [
          "voi",
          "potete"
        ],
        [
          "loro",
          "possono"
        ]
      ]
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
