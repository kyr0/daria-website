import type { Locale } from "./locale.ts";

export const fr: Locale = {
  lang: "fr",
  dir: "ltr",
  name: "Français",
  flag: "fr",
  openGraph: "fr_FR",
  title: "Daria Homberg | Professeure d’allemand indépendante à Munich",
  description:
    "Professeure d’allemand (DaF) agréée par le BAMF à Munich : alphabétisation, cours d’intégration jusqu’au B1, préparation aux examens. 9 ans d’expérience.",
  keywords: [
    "Daria Homberg",
    "professeure d’allemand Munich",
    "allemand langue étrangère",
    "cours d’intégration Munich",
    "cours d’allemand A1 A2 B1",
    "cours d’alphabétisation",
    "préparation aux examens d’allemand",
    "Integrationskurs München",
  ],
  role: "Professeure indépendante d’allemand langue étrangère (DaF)",
  gloss: "Daria Homberg est professeure indépendante d’allemand langue étrangère à Munich.",
  intro:
    "J’enseigne **l’allemand langue étrangère (DaF)**, de **l’alphabétisation** au **niveau B1**, en passant par les **cours d’intégration**. J’ai moi-même appris l’allemand comme langue étrangère et je peux donc très bien me mettre à la place de mes élèves.",
  ui: {
    skip: "Aller au contenu",
    navigation: "Navigation principale",
    legal: "Informations légales",
    language: "Langue",
    dark: "Mode sombre",
    greet: "Saluer dans une autre langue",
    years: "ans d’expérience",
    approval: "Agréée par le BAMF",
    request: "Demander un cours",
    career: "Voir mon parcours",
    imprint: "Mentions légales (Impressum)",
    privacy: "Confidentialité",
    rights: "Tous les contenus de ce site sont protégés par le droit d’auteur.",
    notFound: "Cette page n’existe pas.",
    home: "Aller à la page d’accueil",
  },
  sections: {
    unterricht: "Les cours",
    arbeitsweise: "Ma méthode",
    dozentin: "À propos de moi",
    werdegang: "Parcours",
    studium: "Formation",
    sprachen: "Langues",
    kontakt: "Contact",
  },
  cards: [
    {
      meaning: "cours d’intégration",
      service: "Cours d’intégration et cours d’allemand jusqu’au B1",
      text: "Dans mes cours d’intégration, j’accompagne les participants de la première phrase au niveau A1 jusqu’à l’utilisation autonome de la langue au niveau B1. J’ai donné de tels cours à l’institut de langues Alterlingua et au Kolping-Bildungswerk München und Oberbayern.",
    },
    {
      meaning: "alphabétisation",
      service: "Cours d’alphabétisation",
      text: "Dans un cours d’alphabétisation, les participants apprennent à lire et à écrire en partant de zéro. J’ai donné un tel cours à l’institut de langues Alterlingua.",
    },
    {
      meaning: "classe virtuelle",
      service: "Cours d’allemand en ligne",
      text: "En classe virtuelle, je travaille avec Zoom et des manuels numériques. Dès mon master, je me suis intéressée à l’utilisation des nouveaux médias dans l’enseignement.",
    },
  ],
  levelRange: (from, to) => `J’enseigne les niveaux de ${from} à ${to}`,
  children: {
    title: "Les enfants et le plurilinguisme",
    text: "J’ai aussi travaillé avec des enfants. À Tcherepovets (Russie), j’étais professeure d’allemand à l’école primaire et au collège. Ensuite, à l’université de Munich (LMU), j’ai travaillé avec des enfants qui grandissent avec l’allemand et le russe : pour le projet de recherche « SEDRik geht zur Schule » (« SEDRik va à l’école »), j’ai préparé des tests de développement du langage et je les ai fait passer sous ma propre responsabilité à des enfants de 3 à 6 ans.",
  },
  method: {
    lead: "Voici comment j’accompagne un groupe, de la préparation à l’examen.",
    steps: [
      {
        title: "Une bonne préparation",
        text: "J’attache chaque jour une grande importance à la **préparation des cours**. Pour chaque séance, je crée moi-même de **nombreux supports**.",
      },
      {
        title: "Des cours interactifs",
        text: "Les participants apprennent en étant **eux-mêmes actifs**. Pour cela, j’utilise des **outils multimédias modernes**. Je tiens volontiers compte des souhaits du groupe.",
      },
      {
        title: "Échanges et organisation modernes",
        text: "Chaque cours a son **groupe WhatsApp**. Les participants peuvent aussi y échanger avec moi **en dehors des cours**.",
      },
      {
        title: "Langue et culture",
        text: "Avec mes groupes, j’organise aussi des **excursions** et des activités autour d’**événements culturels** (fête de Pâques, repas de Noël, chants de Noël). J’initie également à **l’histoire de l’Allemagne** de façon interactive, par exemple en 2026 avec une visite du mémorial du camp de concentration de Dachau.",
      },
      {
        title: "Prêts pour l’examen",
        text: "Je prépare les participants aux **examens** de façon **particulièrement intensive**.",
      },
      {
        title: "Apprendre sur place",
        text: "Les participants apprennent **ensemble, en groupe**. Les cours ont lieu à **Munich**, dans un organisme **agréé par le BAMF** pour ses cours.",
      },
    ],
  },
  about: {
    title: "Der, die, das : j’ai d’abord dû les apprendre, moi aussi.",
    paragraphs: [
      "Ma langue maternelle est le russe, et le russe n’a pas d’articles. J’ai donc dû apprendre s’il faut dire der, die ou das, tout comme les personnes qui suivent mes cours. Je connais ainsi l’allemand des deux côtés : comme élève et comme professeure. Aujourd’hui, je le parle et je l’écris au niveau C2.",
      "En 2007, j’ai participé à un échange scolaire en Saxe-Anhalt. La même année, j’ai commencé des études de philologie à Tcherepovets (Russie), avec l’allemand et la traduction comme matières principales. Après mon diplôme, j’ai vécu un an à Munich comme jeune fille au pair, puis j’ai enseigné l’allemand à Tcherepovets pendant une année scolaire.",
      "En 2014, je suis revenue à Munich pour suivre le master international d’allemand langue étrangère à l’université Louis-et-Maximilien (LMU). Depuis que j’ai obtenu mon diplôme avec succès en 2017, je travaille comme professeure indépendante de DaF.",
    ],
    strengthsTitle: "Mes atouts :",
    strengths: [
      {
        title: "Des cours sur mesure",
        text: "Je ne déroule pas de programme standard. J’adapte chaque cours individuellement au groupe.",
      },
      {
        title: "Une attention pour chacun",
        text: "Je tiens particulièrement compte de tous les participants et du niveau de chacun.",
      },
      {
        title: "Des supports adaptés à la séance",
        text: "Je crée moi-même les fiches de travail et les supports en ligne, en fonction de ce que nous abordons en cours.",
      },
      {
        title: "Agrément du BAMF et master de DaF",
        text: "Ma méthode est issue du master international de DaF à la LMU de Munich et de mes longues années d’expérience dans les cours d’intégration et d’alphabétisation.",
      },
      {
        title: "Une collaboration fiable",
        text: "Je suis bien organisée, je communique clairement et j’assume la responsabilité de mes cours.",
      },
    ],
  },
  drawings: {
    tscherepowez: "Tcherepovets",
    moskau: "Moscou",
    muenchen: "Munich",
    ukraine: "Ukraine",
    russland: "Russie",
    mapAlt:
      "Carte de l’Europe centrale à la Russie : une épingle marque Tcherepovets, au nord de Moscou. Une ligne en pointillé mène à Munich.",
    childrenAlt:
      "Deux enfants sont assis sur un livre d’allemand et un livre de russe. L’un dit Привет, l’autre dit Hallo.",
  },
  months: "janvier février mars avril mai juin juillet août septembre octobre novembre décembre",
  until: " – ",
  now: "Actuellement",
  birth: "Naissance",
  places: {
    muenchen: "Munich",
    neufahrn: "Neufahrn bei Freising",
    tscherepowez: "Tcherepovets, Russie",
  },
  grade: ", mention : bien",
  translated: "en français",
  entries: {
    unterricht: {
      title: "Professeure d’allemand indépendante",
      at: "Cours d’allemand de l’alphabétisation au B1, avec mes propres supports, des excursions et une préparation intensive aux examens",
    },
    kursgruppe: {
      title: "Professeure d’allemand indépendante",
      at: "Kolping-Bildungswerk München und Oberbayern e. V.",
      points: ["Cours d’intégration de A1 à B1"],
    },
    alphabet: {
      title: "Professeure d’allemand indépendante",
      at: "Institut de langues Alterlingua",
      points: ["Cours d’intégration de A1 à B1", "Cours d’alphabétisation"],
    },
    sprachtest: {
      title: "Assistante de recherche",
      at: "Université Louis-et-Maximilien de Munich, département d’études germaniques, de littérature comparée, d’études nordiques et d’allemand langue étrangère",
      points: [
        "Projet de recherche « SEDRik geht zur Schule », direction du projet : PD Dr. Katrin Lindner",
        "Préparation de tests de développement du langage et passation sous ma propre responsabilité auprès d’enfants bilingues",
      ],
    },
    tafel: {
      title: "Professeure d’allemand",
      at: "École d’enseignement général n° 3",
      points: [
        "Cours d’allemand à l’école primaire et au collège, y compris interdisciplinaires",
        "Préparation et suivi des cours, organisation",
      ],
    },
    frauenkirche: { title: "Jeune fille au pair", at: "Expérience avec les enfants" },
    herkunft: {
      title: "L’allemand, une affaire de famille",
      at: "Ma mère était déjà professeure d’allemand. Ma famille vient d’Ukraine du côté paternel et de Russie du côté maternel.",
    },
    lmu: {
      title: "Master international d’allemand langue étrangère",
      at: "Université Louis-et-Maximilien de Munich",
      points: [
        "Recherche sur le plurilinguisme et le contact des langues",
        "Recherche sur l’enseignement et l’apprentissage des langues",
        "L’allemand, langue scientifique",
        "Nouveaux médias et enseignement",
        "Philologie interculturelle, littérature et migration",
      ],
      thesis: {
        kind: "Mémoire de master",
        translation:
          "Problèmes de la traduction des métaphores : l’exemple du roman de Boulgakov « Le Maître et Marguerite »",
      },
    },
    buch: {
      title: "Philologie, traductologie et traduction en théorie et en pratique",
      at: "Université d’État de Tcherepovets",
      points: [
        "Allemand, études littéraires et linguistique générale",
        "Enseignement des langues étrangères, à l’oral et à l’écrit",
        "Traduction et interprétation",
        "Stage de traduction scientifique et technique dans l’entreprise métallurgique Severstal",
      ],
      thesis: {
        kind: "Mémoire de fin d’études",
        translation: "Caractéristiques des noms de métiers désignant des personnes en allemand",
      },
    },
    ranzen: {
      title: "Scolarité (Gymnasium)",
      at: "Établissement pour filles à orientation littéraire",
      points: ["2007 : échange scolaire à Prosigk, Fernsdorf (Saxe-Anhalt)"],
    },
  },
  skill: "Compétence",
  skills: [
    "Écouter",
    "Lire",
    "Prendre part à une conversation",
    "S’exprimer oralement en continu",
    "Écrire",
  ],
  languages: {
    ru: { name: "Russe", summary: "Langue maternelle" },
    de: { name: "Allemand", summary: "C2 dans toutes les compétences" },
    uk: { name: "Ukrainien", summary: "C1 dans toutes les compétences" },
    en: { name: "Anglais", summary: "B2 en compréhension, B1 en expression orale et écrite" },
  },
  languagesCaption:
    "Mes connaissances linguistiques selon le Cadre européen commun de référence. L’échelle va de A1 (élémentaire) à C2 (expérimenté).",
  contact: {
    title: "Vous prévoyez un cours d’allemand ?",
    text: "Indiquez-moi en quelques mots quel cours et quel niveau il vous faut, et quand et où le cours doit avoir lieu. Vous pouvez écrire en allemand, en russe ou en anglais.",
    goodbye: "À bientôt !",
    subject: "Kursanfrage",
    body: `Guten Tag Frau Homberg,

wir suchen eine Dozentin für folgenden Kurs:

Kurs und Niveau (cours et niveau) :
Zeitraum und Uhrzeiten (dates et horaires) :
Ort oder online (lieu ou en ligne) :
Einrichtung (établissement) :

Mit freundlichen Grüßen`,
  },
  legal: {
    country: "Allemagne",
    imprint: ({ address, mail, phone, german }) => `<h1>Mentions légales</h1>
      <p>Ceci est une traduction. Seule la ${german("version allemande (Impressum)")} fait foi.</p>
      <h2>Informations conformément au § 5 de la loi allemande sur les services numériques (DDG)</h2>
      ${address}
      <p>Professeure indépendante d’allemand langue étrangère</p>
      <h2>Contact</h2>
      <p>E-mail : ${mail}<br>Téléphone : ${phone}</p>`,
    privacy: ({
      address,
      mail,
      date,
      github,
      authority,
      german,
    }) => `<h1>Politique de confidentialité</h1>
      <p>Ceci est une traduction. Seule la ${german("version allemande (Datenschutzerklärung)")} fait foi.</p>
      <p>Ce site n’utilise ni cookies, ni outils d’analyse, ni publicité, ni contenus intégrés d’autres fournisseurs. Les polices et les images se trouvent sur le même serveur que la page.</p>
      <h2>Responsable du traitement</h2>
      ${address}
      <p>E-mail : ${mail}</p>
      <h2>Consultation du site</h2>
      <p>Le site est hébergé par GitHub Pages, un service de GitHub, Inc., 88 Colin P. Kelly Jr. St., San Francisco, CA 94107, États-Unis, et de GitHub B.V., Prins Bernhardplein 200, 1097 JB Amsterdam, Pays-Bas. Lorsque vous ouvrez le site, votre navigateur transmet des données techniquement nécessaires, dont votre adresse IP. GitHub indique enregistrer et conserver l’adresse IP pour des raisons de sécurité. Je n’ai moi-même pas accès à ces enregistrements.</p>
      <p>La base juridique est l’art. 6, par. 1, point f) du RGPD. Mon intérêt légitime est de fournir ce site de manière sûre et fiable. GitHub est certifié au titre du cadre de protection des données UE-États-Unis (EU-U.S. Data Privacy Framework). Les transferts vers les États-Unis sont donc couverts par la décision d’adéquation de la Commission européenne (art. 45 du RGPD). Vous trouverez plus d’informations, notamment sur la durée de conservation, dans la ${github("déclaration de confidentialité de GitHub")}.</p>
      <h2>Contact par e-mail ou par téléphone</h2>
      <p>Si vous m’écrivez ou m’appelez, je traite vos données pour répondre à votre demande. S’il s’agit d’un cours ou d’un contrat, la base juridique est l’art. 6, par. 1, point b) du RGPD ; sinon, c’est l’art. 6, par. 1, point f) du RGPD, mon intérêt légitime étant de répondre aux demandes. Je supprime ces données dès qu’elles ne sont plus nécessaires et qu’aucune obligation légale de conservation ne s’applique.</p>
      <p>Ma messagerie est hébergée par Gmail, un service de Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irlande.</p>
      <h2>Mode d’affichage enregistré</h2>
      <p>Lorsque vous passez du mode clair au mode sombre ou inversement, votre navigateur enregistre ce choix dans son stockage local. Cette entrée reste sur votre appareil jusqu’à ce que vous la supprimiez et n’est pas transmise. Elle est nécessaire à la fonction que vous avez demandée (§ 25, par. 2, n° 2 TDDDG).</p>
      <h2>Vos droits</h2>
      <p>Vous disposez d’un droit d’accès (art. 15 du RGPD), de rectification (art. 16), d’effacement (art. 17), de limitation du traitement (art. 18) et à la portabilité des données (art. 20).</p>
      <p><strong>Droit d’opposition :</strong> vous pouvez à tout moment, pour des raisons tenant à votre situation particulière, vous opposer à un traitement fondé sur l’art. 6, par. 1, point f) du RGPD (art. 21 du RGPD). Un e-mail suffit.</p>
      <p>Vous pouvez également introduire une réclamation auprès d’une autorité de contrôle de la protection des données (art. 77 du RGPD). En Bavière, il s’agit du ${authority("Bayerisches Landesamt für Datenschutzaufsicht")}, Promenade 18, 91522 Ansbach.</p>
      <p>Dernière mise à jour : ${date}</p>`,
  },
};
