import type { Locale } from "./locale.ts";

export const it: Locale = {
  lang: "it",
  dir: "ltr",
  name: "Italiano",
  flag: "it",
  openGraph: "it_IT",
  title: "Daria Homberg | Insegnante di tedesco a Monaco di Baviera",
  description:
    "Insegnante di tedesco abilitata dal BAMF a Monaco di Baviera: alfabetizzazione, corsi di integrazione fino al B1, preparazione esami. 9 anni di esperienza.",
  keywords: [
    "Daria Homberg",
    "insegnante di tedesco Monaco di Baviera",
    "tedesco come lingua straniera",
    "corso di integrazione Monaco",
    "corsi di tedesco A1 A2 B1",
    "corso di alfabetizzazione",
    "preparazione agli esami di tedesco",
    "Integrationskurs München",
  ],
  role: "Insegnante freelance di tedesco come lingua straniera (DaF)",
  gloss:
    "Daria Homberg è un’insegnante freelance di tedesco come lingua straniera a Monaco di Baviera.",
  intro:
    "Insegno **tedesco come lingua straniera (DaF)**, dall’**alfabetizzazione** al **livello B1**, passando per i **corsi di integrazione**. Io stessa ho imparato il tedesco come lingua straniera e per questo riesco a mettermi molto bene nei panni di chi lo impara.",
  ui: {
    skip: "Vai al contenuto",
    navigation: "Navigazione principale",
    legal: "Informazioni legali",
    language: "Lingua",
    dark: "Modalità scura",
    greet: "Saluta in un’altra lingua",
    years: "anni di esperienza",
    approval: "Abilitata dal BAMF",
    request: "Richieda un corso",
    career: "Il mio percorso",
    imprint: "Note legali (Impressum)",
    privacy: "Privacy",
    rights: "Tutti i contenuti di questo sito sono protetti dal diritto d’autore.",
    notFound: "Questa pagina non esiste.",
    home: "Vai alla pagina iniziale",
  },
  sections: {
    unterricht: "Lezioni",
    arbeitsweise: "Come lavoro",
    dozentin: "Chi sono",
    werdegang: "Percorso professionale",
    studium: "Formazione",
    sprachen: "Lingue",
    kontakt: "Contatti",
  },
  cards: [
    {
      meaning: "corso di integrazione",
      service: "Corsi di integrazione e corsi di tedesco fino al B1",
      text: "Nei miei corsi di integrazione accompagno i partecipanti dalla prima frase al livello A1 fino all’uso autonomo della lingua al livello B1. Ho tenuto corsi di questo tipo presso l’istituto linguistico Alterlingua e presso il Kolping-Bildungswerk München und Oberbayern.",
    },
    {
      meaning: "alfabetizzazione",
      service: "Corsi di alfabetizzazione",
      text: "In un corso di alfabetizzazione i partecipanti imparano a leggere e a scrivere da zero. Ho tenuto un corso di questo tipo presso l’istituto linguistico Alterlingua.",
    },
    {
      meaning: "aula virtuale",
      service: "Lezioni di tedesco online",
      text: "Nell’aula virtuale lavoro con Zoom e con libri di testo digitali. Dell’uso dei nuovi media nella didattica mi sono occupata già durante il master.",
    },
  ],
  levelRange: (from, to) => `Insegno i livelli da ${from} a ${to}`,
  children: {
    title: "Bambini e plurilinguismo",
    text: "Ho lavorato anche con i bambini. A Čerepovec (Russia) ho insegnato tedesco nella scuola primaria e media. In seguito, all’Università di Monaco (LMU), ho lavorato con bambini che crescono con il tedesco e il russo: per il progetto di ricerca «SEDRik geht zur Schule» («SEDRik va a scuola») ho preparato test sullo sviluppo del linguaggio e li ho somministrati in autonomia a bambini dai 3 ai 6 anni.",
  },
  method: {
    lead: "Ecco come accompagno un gruppo, dalla preparazione fino all’esame.",
    steps: [
      {
        title: "Una buona preparazione",
        text: "Ogni giorno do particolare importanza alla **preparazione delle lezioni**. Per ogni lezione creo io stessa **numerosi materiali**.",
      },
      {
        title: "Lezioni interattive",
        text: "I partecipanti imparano in **modo attivo**. Per questo uso **strumenti multimediali moderni**. Tengo volentieri conto dei desideri del gruppo.",
      },
      {
        title: "Comunicazione e organizzazione moderne",
        text: "Ogni corso ha il suo **gruppo WhatsApp**. Lì i partecipanti possono confrontarsi con me anche **fuori dalle lezioni**.",
      },
      {
        title: "Lingua e cultura",
        text: "Con i miei gruppi organizzo inoltre **uscite didattiche** e attività legate a **eventi culturali** (festa di Pasqua, cena di Natale, canti natalizi). Anche alla **storia della Germania** introduco in modo interattivo, per esempio nel 2026 con una visita al memoriale del campo di concentramento di Dachau.",
      },
      {
        title: "Pronti per l’esame",
        text: "Preparo i partecipanti agli **esami** in modo **particolarmente intensivo**.",
      },
      {
        title: "Imparare in presenza",
        text: "I partecipanti imparano **insieme, in gruppo**. I corsi si svolgono a **Monaco di Baviera**, presso un ente **abilitato dal BAMF** a tenere i suoi corsi.",
      },
    ],
  },
  about: {
    title: "Der, die, das: anch’io ho dovuto prima impararli.",
    paragraphs: [
      "La mia lingua madre è il russo, e il russo non ha articoli. Per questo ho dovuto imparare se si dice der, die o das, proprio come le persone nei miei corsi. Conosco quindi il tedesco da entrambi i punti di vista: come allieva e come insegnante. Oggi lo parlo e lo scrivo al livello C2.",
      "Nel 2007 sono stata in Sassonia-Anhalt con uno scambio scolastico. Nello stesso anno ho iniziato gli studi di filologia a Čerepovec (Russia), incentrati sul tedesco e sulla traduzione. Dopo la laurea ho vissuto un anno a Monaco come ragazza alla pari e poi ho insegnato tedesco a Čerepovec per un anno scolastico.",
      "Nel 2014 sono tornata a Monaco per frequentare il master internazionale in Tedesco come lingua straniera all’Università Ludwig Maximilian (LMU). Da quando l’ho concluso con successo, nel 2017, lavoro come insegnante freelance di DaF.",
    ],
    strengthsTitle: "I miei punti di forza:",
    strengths: [
      {
        title: "Lezioni su misura",
        text: "Da me non c’è un programma standard. Adatto ogni corso individualmente al gruppo.",
      },
      {
        title: "Attenzione per tutti",
        text: "Tengo conto in modo particolare di tutti i partecipanti e del livello di ciascuno.",
      },
      {
        title: "Materiali adatti alla lezione",
        text: "Creo io stessa schede di lavoro e materiali online, in base a ciò che stiamo affrontando a lezione.",
      },
      {
        title: "Abilitazione BAMF e master in DaF",
        text: "Il mio metodo nasce dal master internazionale in DaF alla LMU di Monaco e dalla mia lunga esperienza nei corsi di integrazione e di alfabetizzazione.",
      },
      {
        title: "Affidabile nella collaborazione",
        text: "Sono ben organizzata, comunico con chiarezza e mi assumo la responsabilità dei miei corsi.",
      },
    ],
  },
  drawings: {
    tscherepowez: "Čerepovec",
    moskau: "Mosca",
    muenchen: "Monaco",
    ukraine: "Ucraina",
    russland: "Russia",
    mapAlt:
      "Carta dall’Europa centrale alla Russia: uno spillo indica Čerepovec, a nord di Mosca. Una linea tratteggiata porta a Monaco di Baviera.",
    childrenAlt:
      "Due bambini sono seduti su un libro di tedesco e uno di russo. Uno dice Привет, l’altro dice Hallo.",
  },
  months:
    "gennaio febbraio marzo aprile maggio giugno luglio agosto settembre ottobre novembre dicembre",
  until: " – ",
  now: "Oggi",
  birth: "Nascita",
  places: {
    muenchen: "Monaco di Baviera",
    neufahrn: "Neufahrn bei Freising",
    tscherepowez: "Čerepovec, Russia",
  },
  grade: ", voto finale: buono",
  translated: "in italiano",
  entries: {
    unterricht: {
      title: "Insegnante freelance di tedesco",
      at: "Corsi di tedesco dall’alfabetizzazione al B1, con materiali creati da me, uscite didattiche e preparazione intensiva agli esami",
    },
    kursgruppe: {
      title: "Insegnante freelance di tedesco",
      at: "Kolping-Bildungswerk München und Oberbayern e. V.",
      points: ["Corso di integrazione da A1 a B1"],
    },
    alphabet: {
      title: "Insegnante freelance di tedesco",
      at: "Istituto linguistico Alterlingua",
      points: ["Corsi di integrazione da A1 a B1", "Corso di alfabetizzazione"],
    },
    sprachtest: {
      title: "Assistente di ricerca",
      at: "Università Ludwig Maximilian di Monaco, Dipartimento di Germanistica, Letterature comparate, Nordistica e Tedesco come lingua straniera",
      points: [
        "Progetto di ricerca «SEDRik geht zur Schule», direzione del progetto: PD Dr. Katrin Lindner",
        "Preparazione e somministrazione autonoma di test sullo sviluppo del linguaggio a bambini bilingui",
      ],
    },
    tafel: {
      title: "Insegnante di tedesco",
      at: "Scuola di istruzione generale n. 3",
      points: [
        "Lezioni di tedesco nella scuola primaria e media, anche interdisciplinari",
        "Preparazione e revisione delle lezioni, organizzazione",
      ],
    },
    frauenkirche: { title: "Ragazza alla pari", at: "Esperienza con i bambini" },
    herkunft: {
      title: "Il tedesco è di famiglia",
      at: "Già mia madre insegnava tedesco. La mia famiglia viene dall’Ucraina da parte di padre e dalla Russia da parte di madre.",
    },
    lmu: {
      title: "Master internazionale in Tedesco come lingua straniera",
      at: "Università Ludwig Maximilian di Monaco",
      points: [
        "Ricerca sul plurilinguismo e sul contatto linguistico",
        "Ricerca sull’insegnamento e sull’apprendimento delle lingue",
        "Il tedesco come lingua della scienza",
        "Nuovi media e didattica",
        "Filologia interculturale, letteratura e migrazione",
      ],
      thesis: {
        kind: "Tesi di master",
        translation:
          "Problemi della traduzione delle metafore: l’esempio del romanzo di Bulgakov «Il maestro e Margherita»",
      },
    },
    buch: {
      title: "Filologia, traduttologia e traduzione in teoria e in pratica",
      at: "Università statale di Čerepovec",
      points: [
        "Tedesco, studi letterari e linguistica generale",
        "Insegnamento delle lingue straniere, orale e scritto",
        "Traduzione e interpretazione",
        "Tirocinio di traduzione tecnico-scientifica presso l’azienda metallurgica Severstal",
      ],
      thesis: {
        kind: "Tesi di laurea",
        translation: "Caratteristiche dei nomi di professione riferiti a persone in tedesco",
      },
    },
    ranzen: {
      title: "Formazione scolastica (Gymnasium)",
      at: "Scuola femminile a indirizzo umanistico",
      points: ["2007: scambio scolastico a Prosigk, Fernsdorf (Sassonia-Anhalt)"],
    },
  },
  skill: "Abilità",
  skills: ["Ascolto", "Lettura", "Interazione orale", "Produzione orale", "Scrittura"],
  languages: {
    ru: { name: "Russo", summary: "Lingua madre" },
    de: { name: "Tedesco", summary: "C2 in tutte le abilità" },
    uk: { name: "Ucraino", summary: "C1 in tutte le abilità" },
    en: { name: "Inglese", summary: "B2 nella comprensione, B1 nel parlato e nello scritto" },
  },
  languagesCaption:
    "Le mie conoscenze linguistiche secondo il Quadro comune europeo di riferimento. La scala va da A1 (base) a C2 (padronanza).",
  contact: {
    title: "Sta organizzando un corso di tedesco?",
    text: "Mi scriva in breve quale corso e quale livello Le servono, e quando e dove si terrà. Può scrivere in tedesco, russo o inglese.",
    goodbye: "A presto!",
    subject: "Kursanfrage",
    body: `Guten Tag Frau Homberg,

wir suchen eine Dozentin für folgenden Kurs:

Kurs und Niveau (corso e livello):
Zeitraum und Uhrzeiten (date e orari):
Ort oder online (luogo oppure online):
Einrichtung (ente):

Mit freundlichen Grüßen`,
  },
  legal: {
    country: "Germania",
    imprint: ({ address, mail, phone, german }) => `<h1>Note legali</h1>
      <p>Questa è una traduzione. Fa fede la ${german("versione tedesca (Impressum)")}.</p>
      <h2>Informazioni ai sensi del § 5 della legge tedesca sui servizi digitali (DDG)</h2>
      ${address}
      <p>Insegnante freelance di tedesco come lingua straniera</p>
      <h2>Contatti</h2>
      <p>E-mail: ${mail}<br>Telefono: ${phone}</p>`,
    privacy: ({
      address,
      mail,
      date,
      github,
      authority,
      german,
    }) => `<h1>Informativa sulla privacy</h1>
      <p>Questa è una traduzione. Fa fede la ${german("versione tedesca (Datenschutzerklärung)")}.</p>
      <p>Questo sito non utilizza cookie, strumenti di analisi, pubblicità né contenuti incorporati di altri fornitori. I caratteri e le immagini si trovano sullo stesso server della pagina.</p>
      <h2>Titolare del trattamento</h2>
      ${address}
      <p>E-mail: ${mail}</p>
      <h2>Visita del sito</h2>
      <p>Il sito è ospitato da GitHub Pages, un servizio di GitHub, Inc., 88 Colin P. Kelly Jr. St., San Francisco, CA 94107, USA, e di GitHub B.V., Prins Bernhardplein 200, 1097 JB Amsterdam, Paesi Bassi. Quando lo apre, il Suo browser trasmette dati tecnicamente necessari, tra cui il Suo indirizzo IP. GitHub dichiara di registrare e conservare l’indirizzo IP per motivi di sicurezza. Io non ho accesso a questi registri.</p>
      <p>La base giuridica è l’art. 6, par. 1, lett. f) del GDPR. Il mio interesse legittimo è mettere a disposizione il sito in modo sicuro e affidabile. GitHub è certificata secondo l’EU-U.S. Data Privacy Framework. Per i trasferimenti verso gli USA vale quindi la decisione di adeguatezza della Commissione europea (art. 45 del GDPR). Maggiori informazioni, anche sulla durata della conservazione, si trovano nell’${github("informativa sulla privacy di GitHub")}.</p>
      <h2>Contatto via e-mail o telefono</h2>
      <p>Se mi scrive o mi telefona, tratto i Suoi dati per rispondere alla Sua richiesta. Se si tratta di un corso o di un contratto, la base giuridica è l’art. 6, par. 1, lett. b) del GDPR; negli altri casi è l’art. 6, par. 1, lett. f) del GDPR, sulla base del mio legittimo interesse a rispondere alle richieste. Cancello i dati non appena non sono più necessari e non sussiste alcun obbligo di conservazione previsto dalla legge.</p>
      <p>La mia casella di posta si trova presso Gmail, un servizio di Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irlanda.</p>
      <h2>Modalità di visualizzazione salvata</h2>
      <p>Quando passa dalla modalità chiara a quella scura o viceversa, il Suo browser memorizza la scelta nella sua memoria locale. Il dato rimane sul Suo dispositivo finché non lo cancella e non viene trasmesso. È necessario per la funzione da Lei richiesta (§ 25, par. 2, n. 2 TDDDG).</p>
      <h2>I Suoi diritti</h2>
      <p>Lei ha il diritto di accesso (art. 15 del GDPR), di rettifica (art. 16), di cancellazione (art. 17), di limitazione del trattamento (art. 18) e alla portabilità dei dati (art. 20).</p>
      <p><strong>Diritto di opposizione:</strong> per motivi connessi alla Sua situazione particolare può opporsi in qualsiasi momento a un trattamento basato sull’art. 6, par. 1, lett. f) del GDPR (art. 21 del GDPR). Basta un’e-mail.</p>
      <p>Può inoltre presentare reclamo a un’autorità di controllo per la protezione dei dati (art. 77 del GDPR). In Baviera è il ${authority("Bayerisches Landesamt für Datenschutzaufsicht")}, Promenade 18, 91522 Ansbach.</p>
      <p>Ultimo aggiornamento: ${date}</p>`,
  },
};
