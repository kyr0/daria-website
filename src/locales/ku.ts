import type { Locale } from "./locale.ts";

/** Kurmanji in Latin script, the Kurdish variety that most Kurdish speakers in Germany use. */
export const ku: Locale = {
  lang: "ku",
  dir: "ltr",
  name: "Kurdî",
  flag: "kurdistan",
  openGraph: "ku_TR",
  title: "Daria Homberg | Mamosteya serbest a almanî li Munîhê",
  description:
    "Mamosteya serbest a almanî li Munîhê: kursên xwendin û nivîsandinê, kursên entegrasyonê, almanî heta B1, amadekariya ezmûnan. Ji min re binivîsin.",
  keywords: [
    "Daria Homberg",
    "mamosteya almanî Munîh",
    "almanî wekî zimanê biyanî",
    "kursa entegrasyonê Munîh",
    "kursên almanî A1 A2 B1",
    "kursa xwendin û nivîsandinê",
    "amadekariya ezmûna almanî",
    "Integrationskurs München",
  ],
  role: "Mamosteya serbest a almanî wekî zimanê biyanî (DaF)",
  gloss: "Daria Homberg li Munîhê mamosteyeke serbest a almanî wekî zimanê biyanî ye.",
  intro:
    "Ez dersa **almanî wekî zimanê biyanî (DaF)** didim: ji **kursên xwendin û nivîsandinê** û **kursên entegrasyonê** heta **asta B1**. Ez bi xwe jî wekî zimanekî biyanî hînî almanî bûme, loma ez dikarim pir baş xwe têxim şûna kesên ku hîn dibin.",
  ui: {
    skip: "Here naverokê",
    navigation: "Menuya sereke",
    legal: "Agahiyên hiqûqî",
    language: "Ziman",
    dark: "Xuyanga tarî",
    greet: "Bi zimanekî din silav bide",
    years: "sal tecrube",
    approval: "Bi destûra BAMF",
    request: "Li ser kursekê bipirse",
    career: "Jiyana min a pîşeyî",
    imprint: "Agahiyên weşanê (Impressum)",
    privacy: "Parastina daneyan",
    rights: "Hemû naveroka vê malperê bi mafê telîfê parastî ye.",
    notFound: "Rûpeleke wisa tune ye.",
    home: "Here rûpela sereke",
  },
  sections: {
    unterricht: "Ders",
    arbeitsweise: "Ez çawa dixebitim",
    dozentin: "Derbarê min de",
    werdegang: "Jiyana pîşeyî",
    studium: "Xwendin",
    sprachen: "Ziman",
    kontakt: "Têkilî",
  },
  cards: [
    {
      meaning: "kursa entegrasyonê",
      service: "Kursên entegrasyonê û kursên almanî heta B1",
      text: "Ez kursên xwe yên entegrasyonê ji hevoka yekem a di asta A1 de heta bikaranîna serbixwe ya zimên di asta B1 de dimeşînim. Min kursên wisa li enstîtuya zimanan Alterlingua û li Kolping-Bildungswerk München und Oberbayern dan.",
    },
    {
      meaning: "hînbûna xwendin û nivîsandinê",
      service: "Kursên xwendin û nivîsandinê",
      text: "Di vê kursê de beşdar ji sifirê ve hînî xwendin û nivîsandinê dibin. Min kurseke wisa li enstîtuya zimanan Alterlingua da.",
    },
    {
      meaning: "sinifa virtual",
      service: "Dersên almanî yên onlayn",
      text: "Di sinifa virtual de ez bi Zoom û bi pirtûkên dersê yên dîjîtal dixebitim. Min hê di dema masterê de li ser bikaranîna medyaya nû di dersê de kar kir.",
    },
  ],
  levelRange: (from, to) => `Astên ku ez hîn dikim: ${from} heta ${to}`,
  children: {
    title: "Zarok û pirzimanî",
    text: "Ez bi zarokan re jî xebitîm. Li Çerepovetsê (Rûsya) ez di polên seretayî û navîn de mamosteya almanî bûm. Paşê, li Zanîngeha Munîhê (LMU), ez bi zarokên ku bi almanî û rûsî mezin dibin re xebitîm: ji bo projeya lêkolînê “SEDRik geht zur Schule” (“SEDRik diçe dibistanê”) min testên pêşketina zimên amade kirin û bi awayekî serbixwe bi zarokên 3 heta 6 salî re pêk anîn.",
  },
  method: {
    lead: "Ez bi vî awayî bi komekê re me, ji amadekariyê heta ezmûnê.",
    steps: [
      {
        title: "Amadekariyeke baş",
        text: "**Amadekirina dersan** her roj ji bo min bi taybetî girîng e. Ji bo her dersê ez bi xwe **gelek materyalan** amade dikim.",
      },
      {
        title: "Dersên înteraktîf",
        text: "Beşdar dema ku **bi xwe çalak** dibin, hîn dibin. Ji bo vê yekê ez **amûrên multîmedyayê yên nûjen** bi kar tînim. Ez bi kêfxweşî daxwazên komê li ber çavan digirim.",
      },
      {
        title: "Têkilî û rêxistina nûjen",
        text: "Her kursê **komeke xwe ya WhatsAppê** heye. Li wir beşdar dikarin **li derveyî dersê** jî bi min re bipeyivin.",
      },
      {
        title: "Ziman û çand",
        text: "Ji bilî vê, ez bi komên xwe re **geryanan** û ji bo **bûyerên çandî** çalakiyan li dar dixim (cejna Paskalyayê, xwarina Noelê, stranên Noelê). Ez **dîroka Almanyayê** jî bi awayekî înteraktîf didim nasîn, wek nimûne di sala 2026an de bi serdana Cihê Bîranînê yê Kampa Komkirinê ya Dachauyê.",
      },
      {
        title: "Ji bo ezmûnê amade",
        text: "Ez beşdaran bi taybetî **bi awayekî zexm** ji bo **ezmûnan** amade dikim.",
      },
      {
        title: "Hînbûna rû bi rû",
        text: "Beşdar **di komê de bi hev re** hîn dibin. Kurs li **Munîhê** têne dayîn, li cem saziyeke ku ji bo kursên BAMF **destûra wê ya BAMF** heye.",
      },
    ],
  },
  about: {
    title: "Der, die, das: diviyabû pêşî ez bi xwe jî hînî wan bibim.",
    paragraphs: [
      "Zimanê min ê dayikê rûsî ye, û di rûsî de artikel tune ne. Loma diviyabû ez jî, wek kesên di kursên min de, hîn bibim ka kengî der, kengî die û kengî das tê gotin. Ango ez almanî ji her du aliyan ve nas dikim: wek kesa ku hîn dibe û wek kesa ku hîn dike. Îro ez di asta C2 de bi almanî diaxivim û dinivîsim.",
      "Di sala 2007an de ez wek xwendekara danûstandinê li Saksonya-Anhaltê bûm. Di heman salê de min li Çerepovetsê (Rûsya) dest bi xwendina fîlolojiyê kir, bi giranî li ser almanî û wergerê. Piştî qedandina xwendinê ez salekê wek au pair li Munîhê jiyam, û paşê min li Çerepovetsê saleke xwendinê dersa almanî da.",
      "Di sala 2014an de ez vegeriyam Munîhê, da ku li Zanîngeha Ludwig Maximilian (LMU) mastera navneteweyî ya almanî wekî zimanê biyanî bixwînim. Ji qedandina wê ya bi serkeftî di sala 2017an de û vir ve ez wek mamosteyeke serbest a DaF dixebitim.",
    ],
    strengthsTitle: "Aliyên min ên xurt:",
    strengths: [
      {
        title: "Ders li gorî komê",
        text: "Bernameyeke standard li cem min tune ye. Ez her kursê bi taybetî li gorî komê amade dikim.",
      },
      {
        title: "Her kes li ber çavan e",
        text: "Ez bi taybetî hemû beşdaran û asta her yekî ji wan li ber çavan digirim.",
      },
      {
        title: "Materyalên li gorî dersê",
        text: "Ez pelên xebatê û materyalên onlayn bi xwe amade dikim, li gorî mijara ku em wê gavê di dersê de dixebitin.",
      },
      {
        title: "Destûra BAMF û mastera DaF",
        text: "Rêbaza min ji mastera navneteweyî ya DaF li LMU ya Munîhê û ji tecrubeya min a bi salan di kursên entegrasyonê û yên xwendin û nivîsandinê de tê.",
      },
      {
        title: "Di hevkariyê de pêbawer",
        text: "Ez bi rêkûpêk dixebitim, bi zelalî diaxivim û berpirsiyariya kursên xwe hildigirim.",
      },
    ],
  },
  drawings: {
    tscherepowez: "Çerepovets",
    moskau: "Moskow",
    muenchen: "Munîh",
    ukraine: "Ûkrayna",
    russland: "Rûsya",
    mapAlt:
      "Nexşeya ji Ewropaya Navîn heta Rûsyayê: derziyek Çerepovetsê, li bakurê Moskowê, nîşan dide. Xeteke qutqutî heta Munîhê diçe.",
    childrenAlt:
      "Du zarok li ser pirtûkeke almanî û pirtûkeke rûsî rûniştî ne. Yek dibêje Привет, yê din dibêje Hallo.",
  },
  months: "Rêbendan Sibat Adar Nîsan Gulan Hezîran Tîrmeh Tebax Îlon Cotmeh Mijdar Berfanbar",
  until: " – ",
  now: "Niha",
  birth: "Jidayikbûn",
  places: {
    muenchen: "Munîh",
    neufahrn: "Neufahrn bei Freising",
    tscherepowez: "Çerepovets, Rûsya",
  },
  grade: ", nota dawî: baş",
  translated: "bi kurdî",
  entries: {
    unterricht: {
      title: "Mamosteya serbest a almanî",
      at: "Kursên almanî ji xwendin û nivîsandinê heta B1, bi materyalên xwe, bi geryanan û bi amadekariya zexm a ezmûnan",
    },
    kursgruppe: {
      title: "Mamosteya serbest a almanî",
      at: "Kolping-Bildungswerk München und Oberbayern e. V.",
      points: ["Kursa entegrasyonê ji A1 heta B1"],
    },
    alphabet: {
      title: "Mamosteya serbest a almanî",
      at: "Enstîtuya zimanan Alterlingua",
      points: ["Kursên entegrasyonê ji A1 heta B1", "Kursa xwendin û nivîsandinê"],
    },
    sprachtest: {
      title: "Alîkara lêkolînê",
      at: "Zanîngeha Ludwig Maximilian a Munîhê, Beşa Germanîstîk, Wêjeya Berawirdî, Lêkolînên Skandînavî û Almanî wekî Zimanê Biyanî",
      points: [
        "Projeya lêkolînê “SEDRik geht zur Schule”, rêvebiriya projeyê: PD Dr. Katrin Lindner",
        "Amadekirin û pêkanîna serbixwe ya testên pêşketina zimên bi zarokên duzimanî re",
      ],
    },
    tafel: {
      title: "Mamosteya almanî",
      at: "Dibistana Perwerdeya Giştî ya Hejmar 3",
      points: [
        "Dersên almanî di polên seretayî û navîn de, dersên navdîsîplînî jî tê de",
        "Amadekirin û nirxandina dersan, birêxistinkirin",
      ],
    },
    frauenkirche: { title: "Au pair", at: "Tecrubeya xebata bi zarokan re" },
    herkunft: {
      title: "Almanî di malbata me de kevneşopî ye",
      at: "Diya min jî mamosteya almanî bû. Malbata min ji aliyê bavê ve ji Ûkraynayê, ji aliyê dayikê ve ji Rûsyayê ye.",
    },
    lmu: {
      title: "Mastera navneteweyî ya almanî wekî zimanê biyanî",
      at: "Zanîngeha Ludwig Maximilian a Munîhê",
      points: [
        "Lêkolîna pirzimanî û têkiliya zimanan",
        "Lêkolîna hînkirin û hînbûna zimanan",
        "Almanî wek zimanê zanistê",
        "Medyaya nû û ders",
        "Fîlolojiya navçandî, wêje û koçberî",
      ],
      thesis: {
        kind: "Teza masterê",
        translation:
          "Pirsgirêkên wergerandina metaforan li ser mînaka romana Bulgakov “Mamoste û Margarîta”",
      },
    },
    buch: {
      title: "Fîlolojî, zanista wergerê û werger di teorî û pratîkê de",
      at: "Zanîngeha Dewletê ya Çerepovetsê",
      points: [
        "Almanî, zanista wêjeyê û zimannasiya giştî",
        "Hînkirina zimanên biyanî, bi devkî û bi nivîskî",
        "Wergera nivîskî û devkî",
        "Staja wergera zanistî û teknîkî li pargîdaniya metalurjiyê Severstal",
      ],
      thesis: {
        kind: "Teza qedandinê",
        translation: "Taybetmendiyên navên pîşeyan ên ji bo kesan di zimanê almanî de",
      },
    },
    ranzen: {
      title: "Perwerdeya dibistanê (Gymnasium)",
      at: "Dibistana keçan a zanistên mirovî",
      points: ["2007: danûstandina xwendekaran, Prosigk, Fernsdorf (Saksonya-Anhalt)"],
    },
  },
  skill: "Jêhatîbûn",
  skills: ["Guhdarîkirin", "Xwendin", "Axaftina bi hev re", "Axaftina bi serê xwe", "Nivîsandin"],
  languages: {
    ru: { name: "Rûsî", summary: "Zimanê dayikê" },
    de: { name: "Almanî", summary: "C2 di hemû jêhatîbûnan de" },
    uk: { name: "Ûkraynî", summary: "C1 di hemû jêhatîbûnan de" },
    en: { name: "Îngilîzî", summary: "B2 di têgihiştinê de, B1 di axaftin û nivîsandinê de" },
  },
  languagesCaption:
    "Asta zanîna min a zimanan li gorî Çarçoveya Referansê ya Hevpar a Ewropayê. Pîvan ji A1 (bingehîn) heta C2 (pispor) diçe.",
  contact: {
    title: "Hûn kurseke almanî plan dikin?",
    text: "Bi kurtî ji min re binivîsin ka kîjan kurs û kîjan ast ji we re lazim e, û ka kurs dê kengî û li ku be. Hûn dikarin bi almanî, rûsî an îngilîzî binivîsin.",
    goodbye: "Bi hêviya hevdîtinê!",
    subject: "Kursanfrage",
    body: `Guten Tag Frau Homberg,

wir suchen eine Dozentin für folgenden Kurs:

Kurs und Niveau (kurs û ast):
Zeitraum und Uhrzeiten (dem û saet):
Ort oder online (cih an onlayn):
Einrichtung (sazî):

Mit freundlichen Grüßen`,
  },
  legal: {
    country: "Almanya",
    imprint: ({ address, mail, phone, german }) => `<h1>Agahiyên weşanê</h1>
      <p>Ev werger e. Ya ku ji aliyê hiqûqî ve derbasdar e, ${german("guhertoya almanî ye (Impressum)")}.</p>
      <h2>Agahî li gorî § 5 ya Qanûna Xizmetên Dîjîtal a Almanyayê (DDG)</h2>
      ${address}
      <p>Mamosteya serbest a almanî wekî zimanê biyanî</p>
      <h2>Têkilî</h2>
      <p>E-name: ${mail}<br>Telefon: ${phone}</p>`,
    privacy: ({ address, mail, date, github, authority, german }) => `<h1>Parastina daneyan</h1>
      <p>Ev werger e. Ya ku ji aliyê hiqûqî ve derbasdar e, ${german("guhertoya almanî ye (Datenschutzerklärung)")}.</p>
      <p>Ev malper çerezan (cookies), amûrên analîzê, reklaman û naveroka bicîkirî ya pêşkêşkerên din bi kar nayîne. Font û wêne li ser heman serverê ne ku rûpel jî li ser e.</p>
      <h2>Berpirsiyara daneyan</h2>
      ${address}
      <p>E-name: ${mail}</p>
      <h2>Serdana malperê</h2>
      <p>Malper li ser GitHub Pages e. Ev xizmeta GitHub, Inc., 88 Colin P. Kelly Jr. St., San Francisco, CA 94107, DYA, û GitHub B.V., Prins Bernhardplein 200, 1097 JB Amsterdam, Holanda ye. Dema ku hûn malperê vedikin, geroka we daneyên teknîkî yên pêwîst dişîne, navnîşana we ya IP jî tê de. Li gorî daxuyaniya GitHubê, ew navnîşana IP ji ber sedemên ewlehiyê tomar dike û hiltîne. Ez nikarim xwe bigihînim van tomaran.</p>
      <p>Bingeha hiqûqî xala 6 (1) (f) ya GDPR ye. Berjewendiya min a rewa ew e ku malper bi ewlehî û bi pêbawerî bixebite. GitHub li gorî EU-U.S. Data Privacy Framework xwedî sertîfîka ye. Loma ji bo şandina daneyan bo DYAyê biryara Komîsyona Ewropayê ya li ser asta têrker a parastina daneyan derbasdar e (xala 45 ya GDPR). Agahiyên zêdetir, li ser dema hilanînê jî, di ${github("daxuyaniya nepenîtiyê ya GitHubê")} de ne.</p>
      <h2>Têkilî bi e-name an telefonê</h2>
      <p>Dema ku hûn ji min re dinivîsin an telefonî min dikin, ez agahiyên we ji bo bersivdana daxwaza we bi kar tînim. Heke mijar kursek an peymanek be, bingeha hiqûqî xala 6 (1) (b) ya GDPR ye; wekî din xala 6 (1) (f) ya GDPR ye, ji ber berjewendiya min a bersivdana daxwazan. Dema ku êdî hewcedarî bi agahiyan nemîne û mecbûriyeteke qanûnî ya hilanînê tune be, ez wan jê dibim.</p>
      <p>Qutiya min a e-nameyê li cem Gmailê ye, xizmeteke Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Îrlanda.</p>
      <h2>Xuyanga tomarkirî</h2>
      <p>Dema ku hûn ji xuyanga ronî derbasî xuyanga tarî dibin an jî berevajî vê, geroka we vê hilbijartinê di bîra xwe ya herêmî de hiltîne. Ev tomar li ser cîhaza we dimîne heta ku hûn wê jê bibin, û nayê şandin. Ew ji bo fonksiyona ku we xwestiye pêwîst e (§ 25 (2) no. 2 TDDDG).</p>
      <h2>Mafên we</h2>
      <p>Mafê we heye ku hûn daneyên xwe bibînin (xala 15 ya GDPR), rast bikin (xala 16), jê bibin (xala 17), karanîna wan sînordar bikin (xala 18) û wan veguhezînin (xala 20).</p>
      <p><strong>Mafê îtirazê:</strong> ji ber sedemên ku ji rewşa we ya taybet tên, hûn dikarin her dem li dijî karanîna daneyan a li gorî xala 6 (1) (f) ya GDPR îtiraz bikin (xala 21 ya GDPR). E-nameyek ji min re bes e.</p>
      <p>Herwiha hûn dikarin li cem saziyeke çavdêriya parastina daneyan gilî bikin (xala 77 ya GDPR). Li Bavyerayê ev ${authority("Bayerisches Landesamt für Datenschutzaufsicht")}, Promenade 18, 91522 Ansbach e.</p>
      <p>Rojanekirina dawî: ${date}</p>`,
  },
};
