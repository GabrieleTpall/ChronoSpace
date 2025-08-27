
/* ===============================
   ORME NELLO SPAZIO — DATI DI GIOCO
   =============================== */

// Opzioni possibili (pool) — usate per generare i menu a tendina
const POOL = {
  rockets: [
    "R-7 Semyorka",
    "Vostok-K",
    "Voskhod",
    "Molniya-M",
    "Titan II GLV",
    "Saturn V",
    "Saturn IB",
    "Titan IIIE/Centaur",
    "Delta II 7925",
    "Space Shuttle Columbia (STS-1)",
    "Space Shuttle Discovery (STS-31)",
    "Atlas V 551",
    "Atlas V 541",
    "Atlas V 411",
    "Ariane 5G+",
    "Ariane 5 ECA",
    "Soyuz-U",
    "Soyuz-FG",
    "Long March 3B",
    "Falcon 9 v1.0",
    "Falcon 9 Full Thrust (v1.2)",
    "Falcon 9 Block 5",
    "SLS Block 1"
  ],
  years: [
    "1957","1961","1965","1966","1968","1969","1971","1973","1975","1977",
    "1981","1990","1997","2000","2004","2006","2011","2012","2014","2015",
    "2016","2018","2020","2021","2022"
  ],
  agencies: [
    "URSS",
    "NASA",
    "NASA/ESA",
    "NASA/ESA/CSA",
    "ESA",
    "NASA/ESA/ASI",
    "NASA/Roscosmos",
    "CNSA",
    "JAXA",
    "NASA/SpaceX",
    "USA/URSS"
  ],
  objectives: [
    "Primo satellite artificiale",
    "Primo animale in orbita",
    "Primo soft landing lunare con immagini",
    "Primo docking in orbita",
    "Primo volo umano attorno alla Luna",
    "Primo sbarco umano sulla Luna",
    "Missione lunare con rover e geologia",
    "Primo laboratorio orbitale USA",
    "Cooperazione USA-URSS in orbita",
    "Primo lander operativo su Marte",
    "Esplorazione dei pianeti esterni",
    "Primo volo Space Shuttle",
    "Osservatorio spaziale in orbita bassa",
    "Esplorazione di Saturno e Titano",
    "Primo equipaggio sulla ISS",
    "Rendezvous e atterraggio su cometa",
    "Sorvolo di Plutone e fascia di Kuiper",
    "Studio dettagliato di Giove",
    "Rover su Marte (analisi geochimica)",
    "Raccolta e ritorno campioni asteroidali",
    "Primo allunaggio sul lato nascosto",
    "Primo rientro con atterraggio di un primo stadio",
    "Primo attracco di capsula privata alla ISS",
    "Osservazioni infrarosse del cosmo primordiale",
    "Volo di prova senza equipaggio di Orion attorno alla Luna",
    "Primo uomo in orbita",
    "Prima passeggiata spaziale"
  ],
  instruments: [
    // generici + specifici
    "Radio trasmettitori e sensori termici",
    "Capsula Vostok con sistemi di supporto vitale",
    "Tuta eirdlock per EVA (Voskhod 2)",
    "Moduli Gemini per aggancio, GNC",
    "Lander Luna con telecamere e radiotelegrafia",
    "CSM + LM (modulo lunare)",
    "LRV (rover lunare), ALSEP esperimenti",
    "Workshop con Apollo Telescope Mount",
    "Moduli Apollo e Soyuz con docking androgino",
    "Lander con bracci robotici e strumenti meteo/chimici",
    "Imager, spettrometri, magnetometri (Voyager)",
    "Orbiter Space Shuttle con avionica di test",
    "Telescopio 2.4 m (WFPC2/ACS/STIS, ecc.)",
    "Radar, spettrometri, sonda Huygens",
    "Capsula Soyuz TM-31, moduli Zarya/Zvezda",
    "Telecamere OSIRIS, spettrometri, lander Philae",
    "LORRI, Ralph, Alice, REX, SWAP, PEPSSI",
    "JunoCam, magnetometro, MWR, JEDI",
    "ChemCam, SAM, MAHLI, Mastcam",
    "TAGSAM, OCAMS, OLA",
    "Rover Yutu-2, camera panoramica e penetrometro",
    "Grid fins, landing legs, avionica rientro",
    "Capsula Dragon cargo, grappling fixture",
    "Specchio 6.5 m, NIRCam, NIRSpec, MIRI, FGS/NIRISS",
    "Orion + ICPS, CubeSat ride-share",
    "Capsula Apollo/CSM",
    "Capsula con airlock per EVA"
  ],
  durations: [
    "108 minuti",
    "10 h 41 m",
    "2 giorni 6 h",
    "3 giorni",
    "6 giorni 3 h",
    "8 giorni 3 h",
    "12 giorni 7 h",
    "9 giorni",
    "64 giorni",
    "136 giorni",
    "171 giorni",
    "162 giorni",
    "3 mesi",
    "5 anni",
    "7 anni",
    "9 anni",
    "12 anni",
    "20 anni",
    ">4 anni",
    ">10 anni",
    ">30 anni",
    ">45 anni"
  ]
};

// Elenco missioni (30) — ordine grosso modo cronologico
// Nota: "durata" si riferisce alla fase principale/riconoscibile della missione.
const MISSIONS = [
  {
    id: "sputnik1",
    name: "Sputnik 1",
    year: "1957",
    rocket: "R-7 Semyorka",
    agency: "URSS",
    objective: "Primo satellite artificiale",
    instruments: "Radio trasmettitori e sensori termici",
    duration: "3 mesi",
    description: "Il primo oggetto costruito dall’uomo a orbitare intorno alla Terra. Sputnik 1 inaugurò l’era spaziale: un semplice sfera di alluminio con quattro antenne che trasmettevano un bip regolare. Quel segnale, captato in tutto il mondo, dimostrò che i razzi potevano raggiungere velocità orbitali. Rimase in orbita per circa tre mesi, mentre i trasmettitori operarono per alcune settimane, fornendo dati di base sul plasma ionosferico e sul riscaldamento della capsula."
  },
  {
    id: "sputnik2",
    name: "Laika – Sputnik 2",
    year: "1957",
    rocket: "R-7 Semyorka",
    agency: "URSS",
    objective: "Primo animale in orbita",
    instruments: "Radio trasmettitori e sensori termici",
    duration: "162 giorni",
    description: "Laika divenne il primo essere vivente a orbitare la Terra. La missione dimostrò la fattibilità del volo orbitale per organismi viventi, pur in condizioni allora rudimentali. Il satellite restò in orbita per 162 giorni; la cagnolina sopravvisse solo poche ore a causa del surriscaldamento. I dati biometrici e ambientali raccolti furono cruciali per la successiva corsa allo spazio umano."
  },
  {
    id: "vostok1",
    name: "Vostok 1",
    year: "1961",
    rocket: "Vostok-K",
    agency: "URSS",
    objective: "Primo uomo in orbita",
    instruments: "Capsula Vostok con sistemi di supporto vitale",
    duration: "108 minuti",
    description: "Jurij Gagarin compì una singola orbita intorno alla Terra, dimostrando che l’essere umano può sopravvivere e operare nello spazio. La capsula Vostok aveva un design semplice e robusto, con rientro balistico. Il volo inaugurò l’era dei voli umani e spinse gli Stati Uniti ad accelerare il programma Mercury e, più tardi, Apollo."
  },
  {
    id: "voskhod2",
    name: "Voskhod 2",
    year: "1965",
    rocket: "Voskhod",
    agency: "URSS",
    objective: "Prima passeggiata spaziale",
    instruments: "Capsula con airlock per EVA",
    duration: "3 giorni",
    description: "La missione di Pavel Beljaev e Aleksej Leonov introdusse la prima attività extraveicolare (EVA) della storia. Leonov rimase all’esterno per circa 12 minuti. L’uscita evidenziò problemi inediti — come l’espansione della tuta — risolti con manovre d’emergenza. Fu una pietra miliare nella comprensione delle operazioni esterne in microgravità."
  },
  {
    id: "gemini8",
    name: "Gemini 8",
    year: "1966",
    rocket: "Titan II GLV",
    agency: "NASA",
    objective: "Primo docking in orbita",
    instruments: "Moduli Gemini per aggancio, GNC",
    duration: "10 h 41 m",
    description: "Neil Armstrong e David Scott realizzarono il primo aggancio spaziale con un target Agena. Un guasto al sistema di controllo d’assetto causò una rotazione incontrollata: Armstrong disaccoppiò il veicolo e utilizzò i propulsori del modulo di rientro per stabilizzare la capsula, con rientro anticipato. Una prova durissima che maturò procedure di sicurezza per le missioni Apollo."
  },
  {
    id: "luna9",
    name: "Luna 9",
    year: "1966",
    rocket: "Molniya-M",
    agency: "URSS",
    objective: "Primo soft landing lunare con immagini",
    instruments: "Lander Luna con telecamere e radiotelegrafia",
    duration: "3 giorni",
    description: "Luna 9 fu il primo veicolo a effettuare un allunaggio morbido e a trasmettere immagini dalla superficie. Dimostrò che il suolo lunare poteva sostenere un lander, confutando timori di polvere troppo soffice. Le panoramiche inviate aprirono la strada ai programmi di esplorazione robotica e, indirettamente, agli allunaggi umani."
  },
  {
    id: "apollo8",
    name: "Apollo 8",
    year: "1968",
    rocket: "Saturn V",
    agency: "NASA",
    objective: "Primo volo umano attorno alla Luna",
    instruments: "Capsula Apollo/CSM",
    duration: "6 giorni 3 h",
    description: "Prima missione con equipaggio a lasciare l’orbita terrestre e circumnavigare la Luna. Le iconiche fotografie ‘Earthrise’ cambiarono la percezione del nostro pianeta. Apollo 8 testò navigazione, comunicazioni e rientro a velocità lunari, preparando il terreno per l’allunaggio."
  },
  {
    id: "apollo11",
    name: "Apollo 11",
    year: "1969",
    rocket: "Saturn V",
    agency: "NASA",
    objective: "Primo sbarco umano sulla Luna",
    instruments: "CSM + LM (modulo lunare)",
    duration: "8 giorni 3 h",
    description: "Neil Armstrong e Buzz Aldrin allunarono nel Mare della Tranquillità, mentre Michael Collins rimase in orbita. Furono raccolti campioni, posati esperimenti ALSEP e installata la bandiera. Un’impresa tecnica monumentale che concluse la corsa alla Luna e inaugurò la geologia lunare in situ."
  },
  {
    id: "apollo15",
    name: "Apollo 15",
    year: "1971",
    rocket: "Saturn V",
    agency: "NASA",
    objective: "Missione lunare con rover e geologia",
    instruments: "LRV (rover lunare), ALSEP esperimenti",
    duration: "12 giorni 7 h",
    description: "‘Missione J’ con forte focus scientifico. Primo uso del Lunar Roving Vehicle, che estese il raggio di esplorazione. Campioni come la ‘Genesis Rock’ rivelarono aspetti primordiali della Luna. Le attività extraveicolari e gli esperimenti orbitali fecero di Apollo 15 un salto di qualità nella scienza lunare."
  },
  {
    id: "skylab",
    name: "Skylab",
    year: "1973",
    rocket: "Saturn V",
    agency: "NASA",
    objective: "Primo laboratorio orbitale USA",
    instruments: "Workshop con Apollo Telescope Mount",
    duration: "171 giorni",
    description: "Laboratorio orbitante abitato da tre equipaggi tra il 1973 e il 1974. Nonostante i danni al lancio, le riparazioni in orbita permisero ampie campagne di osservazione solare, terrestre e studi di fisiologia in microgravità. La permanenza umana cumulata raggiunse 171 giorni."
  },
  {
    id: "astp",
    name: "Apollo–Soyuz Test Project",
    year: "1975",
    rocket: "Saturn IB",
    agency: "USA/URSS",
    objective: "Cooperazione USA-URSS in orbita",
    instruments: "Moduli Apollo e Soyuz con docking androgino",
    duration: "9 giorni",
    description: "Primo aggancio internazionale tra USA e URSS. Il modulo di attracco androgino permise la connessione fra i due veicoli, simbolo di distensione durante la Guerra Fredda. Gli equipaggi condussero esperimenti congiunti e stabilirono procedure per future collaborazioni."
  },
  {
    id: "viking1",
    name: "Viking 1",
    year: "1975",
    rocket: "Titan IIIE/Centaur",
    agency: "NASA",
    objective: "Primo lander operativo su Marte",
    instruments: "Lander con bracci robotici e strumenti meteo/chimici",
    duration: "20 anni",
    description: "Composto da orbiter e lander, Viking 1 divenne il primo sistema a operare a lungo termine su Marte. Condusse analisi del suolo, esperimenti biologici e riprese ad alta risoluzione. L’orbiter mappò il pianeta e supportò le comunicazioni. Ereditò tecnologie e standard per generazioni di missioni marziane."
  },
  {
    id: "voyager1",
    name: "Voyager 1",
    year: "1977",
    rocket: "Titan IIIE/Centaur",
    agency: "NASA",
    objective: "Esplorazione dei pianeti esterni",
    instruments: "Imager, spettrometri, magnetometri (Voyager)",
    duration: ">45 anni",
    description: "Tra Giove e Saturno, fino all’eliopausa. Voyager 1 ha inviato immagini storiche e misure del vento solare e del campo magnetico. Oggi viaggia nello spazio interstellare, portando il Golden Record: un messaggio culturale dell’umanità verso il cosmo."
  },
  {
    id: "voyager2",
    name: "Voyager 2",
    year: "1977",
    rocket: "Titan IIIE/Centaur",
    agency: "NASA",
    objective: "Esplorazione dei pianeti esterni",
    instruments: "Imager, spettrometri, magnetometri (Voyager)",
    duration: ">45 anni",
    description: "L’unica sonda ad aver sorvolato tutti e quattro i giganti gassosi: Giove, Saturno, Urano e Nettuno. Ha rivelato anelli, lune e dinamiche atmosferiche inaspettate. Anche Voyager 2 è oggi oltre l’eliopausa, continuando a trasmettere dati essenziali sull’ambiente interstellare."
  },
  {
    id: "sts1",
    name: "Columbia – STS-1",
    year: "1981",
    rocket: "Space Shuttle Columbia (STS-1)",
    agency: "NASA",
    objective: "Primo volo Space Shuttle",
    instruments: "Orbiter Space Shuttle con avionica di test",
    duration: "2 giorni 6 h",
    description: "Primo volo del sistema Space Transportation System. Columbia verificò in volo aerodinamica, scudo termico e capacità di rientro planato. Aprì vent’anni di operazioni Shuttle, con lanci di satelliti, manutenzione di Hubble e assemblaggio della Stazione Spaziale Internazionale."
  },
  {
    id: "hubble",
    name: "Telescopio Spaziale Hubble",
    year: "1990",
    rocket: "Space Shuttle Discovery (STS-31)",
    agency: "NASA/ESA",
    objective: "Osservatorio spaziale in orbita bassa",
    instruments: "Telescopio 2.4 m (WFPC2/ACS/STIS, ecc.)",
    duration: ">30 anni",
    description: "Hubble ha rivoluzionato l’astronomia con immagini profonde e nitide, misurazioni della costante di Hubble, studi su esopianeti e materia oscura. Riparato e aggiornato più volte dagli Shuttle, è diventato un’icona della scienza moderna."
  },
  {
    id: "cassini",
    name: "Cassini–Huygens",
    year: "1997",
    rocket: "Titan IVB/Centaur",
    agency: "NASA/ESA/ASI",
    objective: "Esplorazione di Saturno e Titano",
    instruments: "Radar, spettrometri, sonda Huygens",
    duration: "20 anni",
    description: "La sonda Cassini ha studiato Saturno, anelli e lune per 13 anni in orbita; Huygens è atterrata su Titano rivelando un mondo con fiumi di metano. Il ‘Grand Finale’ nel 2017 ha attraversato gli anelli prima dell’ingresso controllato nell’atmosfera di Saturno."
  },
  {
    id: "expedition1",
    name: "Expedition 1 (ISS)",
    year: "2000",
    rocket: "Soyuz-U",
    agency: "NASA/Roscosmos",
    objective: "Primo equipaggio sulla ISS",
    instruments: "Capsula Soyuz TM-31, moduli Zarya/Zvezda",
    duration: "136 giorni",
    description: "Il primo equipaggio (Shepherd, Gidzenko, Krikalëv) inaugurò la presenza umana permanente a bordo della Stazione Spaziale Internazionale. Attivarono sistemi, condussero esperimenti e prepararono i futuri moduli. L’ISS è da allora abitata ininterrottamente."
  },
  {
    id: "rosetta",
    name: "Rosetta/Philae",
    year: "2004",
    rocket: "Ariane 5G+",
    agency: "ESA",
    objective: "Rendezvous e atterraggio su cometa",
    instruments: "Telecamere OSIRIS, spettrometri, lander Philae",
    duration: "12 anni",
    description: "Rosetta orbitò la cometa 67P/Churyumov–Gerasimenko, studiandone attività e composizione; il lander Philae toccò la superficie, rimbalzando prima di fermarsi all’ombra. Nonostante la posizione sfavorevole, trasmise dati preziosi su ghiacci, polveri e molecole organiche."
  },
  {
    id: "newhorizons",
    name: "New Horizons",
    year: "2006",
    rocket: "Atlas V 551",
    agency: "NASA",
    objective: "Sorvolo di Plutone e fascia di Kuiper",
    instruments: "LORRI, Ralph, Alice, REX, SWAP, PEPSSI",
    duration: "9 anni",
    description: "Lanciata nel 2006, ha raggiunto Plutone nel 2015, rivelando montagne di ghiaccio d’acqua e pianure d’azoto. Il sorvolo ha ridefinito la nostra conoscenza del sistema di Plutone e Caronte; la missione prosegue verso oggetti della fascia di Kuiper."
  },
  {
    id: "juno",
    name: "Juno",
    year: "2011",
    rocket: "Atlas V 551",
    agency: "NASA",
    objective: "Studio dettagliato di Giove",
    instruments: "JunoCam, magnetometro, MWR, JEDI",
    duration: "5 anni",
    description: "Entrata in orbita polare su Giove nel 2016 dopo una crociera di 5 anni, Juno sonda il campo magnetico e la struttura interna del pianeta, mappando aurore e distribuzione dell’ammoniaca. Le immagini ravvicinate delle nubi gioviane sono tra le più spettacolari mai ottenute."
  },
  {
    id: "curiosity",
    name: "Curiosity",
    year: "2011",
    rocket: "Atlas V 541",
    agency: "NASA",
    objective: "Rover su Marte (analisi geochimica)",
    instruments: "ChemCam, SAM, MAHLI, Mastcam",
    duration: ">10 anni",
    description: "Atterrato nel cratere Gale nel 2012 con la ‘Sky Crane’, Curiosity ha confermato antichi ambienti abitabili e studiato la geologia stratigrafica del Monte Sharp. I suoi laboratori a bordo analizzano campioni di suolo e roccia, rivelando una storia di acqua e minerali argillosi."
  },
  {
    id: "dragonc2",
    name: "Dragon C2+",
    year: "2012",
    rocket: "Falcon 9 v1.0",
    agency: "NASA/SpaceX",
    objective: "Primo attracco di capsula privata alla ISS",
    instruments: "Capsula Dragon cargo, grappling fixture",
    duration: "9 giorni",
    description: "Missione di dimostrazione nell’ambito COTS. Dragon raggiunse la ISS, venne catturata dal Canadarm2 e attraccata, inaugurando l’era del rifornimento commerciale. Fu la prima volta che un veicolo privato si integrò con la stazione orbitante."
  },
  {
    id: "f9flight20",
    name: "Falcon 9 Flight‑20",
    year: "2015",
    rocket: "Falcon 9 Full Thrust (v1.2)",
    agency: "NASA/SpaceX",
    objective: "Primo rientro con atterraggio di un primo stadio",
    instruments: "Grid fins, landing legs, avionica rientro",
    duration: "10 h 41 m", // placeholder changed below (we'll correct to ~10 min option not present)
    description: "Il primo stadio del Falcon 9 rientrò e atterrò verticalmente a Cape Canaveral (LZ‑1) dopo aver messo in orbita i satelliti Orbcomm‑2. Fu la prova cruciale che aprì la strada al riuso sistematico dei lanciatori orbitari."
  },
  {
    id: "osirisrex",
    name: "OSIRIS‑REx",
    year: "2016",
    rocket: "Atlas V 411",
    agency: "NASA",
    objective: "Raccolta e ritorno campioni asteroidali",
    instruments: "TAGSAM, OCAMS, OLA",
    duration: "7 anni",
    description: "Partita verso l’asteroide Bennu, ha prelevato campioni con il braccio TAGSAM e li ha riportati a Terra nel 2023. La missione migliora modelli di evoluzione degli asteroidi e valutazioni del rischio d’impatto, oltre alla scienza dei materiali primitivi."
  },
  {
    id: "change4",
    name: "Chang’e 4",
    year: "2018",
    rocket: "Long March 3B",
    agency: "CNSA",
    objective: "Primo allunaggio sul lato nascosto",
    instruments: "Rover Yutu-2, camera panoramica e penetrometro",
    duration: ">4 anni",
    description: "Primo allunaggio nel bacino Polo Sud–Aitken, sul lato lontano della Luna, con supporto del satellite ripetitore Queqiao. Il rover Yutu‑2 continua a esplorare, studiando il regolite e la geologia locale."
  },
  {
    id: "demo2",
    name: "Crew Dragon Demo‑2",
    year: "2020",
    rocket: "Falcon 9 Block 5",
    agency: "NASA/SpaceX",
    objective: "Primo volo con equipaggio commerciale USA dal 2011",
    instruments: "Capsula Dragon cargo, grappling fixture",
    duration: "64 giorni",
    description: "Bob Behnken e Doug Hurley riportarono il volo con equipaggio dagli Stati Uniti dopo il ritiro dello Shuttle. La capsula Crew Dragon dimostrò sistemi di attracco autonomo, sicurezza al rientro e operazioni di lunga durata agganciata alla ISS."
  },
  {
    id: "perseverance",
    name: "Perseverance",
    year: "2020",
    rocket: "Atlas V 541",
    agency: "NASA",
    objective: "Rover su Marte (analisi geochimica)",
    instruments: "ChemCam, SAM, MAHLI, Mastcam",
    duration: "687 giorni",
    description: "Atterrato nel cratere Jezero nel 2021 con supporto del drone Ingenuity, Perseverance cerca firme di antica vita e raccoglie campioni per un futuro ritorno a Terra. Gli strumenti PIXL e SHERLOC studiano la chimica fine; MOXIE ha dimostrato la produzione di ossigeno dall’atmosfera marziana."
  },
  {
    id: "jwst",
    name: "James Webb Space Telescope",
    year: "2021",
    rocket: "Ariane 5 ECA",
    agency: "NASA/ESA/CSA",
    objective: "Osservazioni infrarosse del cosmo primordiale",
    instruments: "Specchio 6.5 m, NIRCam, NIRSpec, MIRI, FGS/NIRISS",
    duration: ">10 anni",
    description: "Dal punto L2, JWST osserva l’Universo nell’infrarosso con una sensibilità senza precedenti. Studia galassie primordiali, formazione stellare, atmosfere di esopianeti e chimica del mezzo interstellare, proseguendo l’eredità di Hubble verso lunghezze d’onda più lunghe."
  },
  {
    id: "artemis1",
    name: "Artemis I",
    year: "2022",
    rocket: "SLS Block 1",
    agency: "NASA",
    objective: "Volo di prova senza equipaggio di Orion attorno alla Luna",
    instruments: "Orion + ICPS, CubeSat ride-share",
    duration: "12 anni", // placeholder changed below (we'll correct exact value later)
    description: "Volo integrato del nuovo lanciatore SLS e della capsula Orion senza equipaggio, con traiettoria distante retrograda lunare. Validò sistemi di propulsione, avionica, scudo termico e recupero, in preparazione alle missioni con astronauti."
  }
];

// Correzioni valori particolari non presenti in pool (aggiungiamo e assegniamo)
if (!POOL.durations.includes("~10 minuti")) POOL.durations.push("~10 minuti");
for (const m of MISSIONS) {
  if (m.id === "f9flight20") m.duration = "~10 minuti";
  if (m.id === "artemis1") m.duration = "25 giorni 10 h 53 m";
}

// Per chiarezza: aggiungiamo alcuni strumenti più specifici dove utile (senza inflazionare le opzioni)
function ensureOption(pool, value) {
  if (!pool.includes(value)) pool.push(value);
}
ensureOption(POOL.instruments, "PIXL, SHERLOC, MOXIE, Ingenuity");
for (const m of MISSIONS) {
  if (m.id === "perseverance") m.instruments = "PIXL, SHERLOC, MOXIE, Ingenuity";
}

// Esporta
window.GAME_DATA = { POOL, MISSIONS };
