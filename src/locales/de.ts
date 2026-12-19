import type { Locale } from "./locale.ts";

export const de: Locale = {
  lang: "de",
  dir: "ltr",
  name: "Deutsch",
  flag: "de",
  openGraph: "de_DE",
  title: "Daria Homberg | Freiberufliche DaF-Dozentin in München",
  description:
    "Freiberufliche Dozentin für Deutsch als Fremdsprache in München: Alphabetisierung, Integrationskurse, Deutsch bis B1, Prüfungsvorbereitung. Kurs anfragen.",
  keywords: [
    "Daria Homberg",
    "DaF-Dozentin München",
    "Dozentin für Deutsch als Fremdsprache",
    "freiberufliche DaF-Dozentin",
    "Deutschlehrerin München",
    "Integrationskurs München",
    "Integrationskurs A1 A2 B1",
    "Alphabetisierungskurs",
    "Prüfungsvorbereitung Deutsch",
    "Deutsch als Fremdsprache",
  ],
  role: "Freiberufliche Dozentin für Deutsch als Fremdsprache (DaF)",
  intro:
    "Ich unterrichte **Deutsch als Fremdsprache (DaF)** von der **Alphabetisierung** über **Integrationskurse** bis zum **Niveau B1**. Deutsch habe ich selbst als Fremdsprache gelernt und kann mich darum besonders gut in die Situation der Lernenden hineinversetzen.",
  ui: {
    skip: "Zum Inhalt",
    navigation: "Hauptnavigation",
    legal: "Rechtliches",
    language: "Sprache",
    dark: "Dunkle Ansicht",
    greet: "In einer anderen Sprache grüßen",
    years: "Jahre Erfahrung",
    approval: "Mit BAMF-Zulassung",
    request: "Kurs anfragen",
    career: "Werdegang ansehen",
    imprint: "Impressum",
    privacy: "Datenschutz",
    rights: "Alle Inhalte dieser Website sind urheberrechtlich geschützt.",
    notFound: "Diese Seite gibt es nicht.",
    home: "Zur Startseite",
  },
  sections: {
    unterricht: "Unterricht",
    arbeitsweise: "Arbeitsweise",
    dozentin: "Dozentin",
    werdegang: "Werdegang",
    studium: "Studium",
    sprachen: "Sprachen",
    kontakt: "Kontakt",
  },
  cards: [
    {
      service: "Integrationskurse und Deutschkurse bis B1",
      text: "Integrationskurse führe ich vom ersten Satz auf A1-Niveau bis zur selbstständigen Sprachverwendung auf B1-Niveau. Solche Kurse habe ich am Sprachinstitut Alterlingua und beim Kolping-Bildungswerk München und Oberbayern durchgeführt.",
    },
    {
      service: "Alphabetisierungskurse",
      text: "In der Alphabetisierung lernen die Teilnehmenden Lesen und Schreiben von Grund auf. Einen solchen Kurs habe ich am Sprachinstitut Alterlingua durchgeführt.",
    },
    {
      service: "Digitaler Deutschunterricht",
      text: "Im virtuellen Klassenzimmer arbeite ich mit Zoom und mit digitalen Lehrwerken. Mit neuen Medien im Unterricht habe ich mich schon im Masterstudium beschäftigt.",
    },
  ],
  levelRange: (from, to) => `Ich unterrichte im Niveauspektrum von ${from} bis ${to}`,
  children: {
    title: "Kinder und Mehrsprachigkeit",
    text: "Auch mit Kindern habe ich gearbeitet. In Tscherepowez (Russland) war ich Deutschlehrerin in der Grundschule und in der Mittelstufe. An der LMU München ging es dann um Kinder, die mit Deutsch und Russisch aufwachsen: Für das Forschungsprojekt „SEDRik geht zur Schule“ habe ich Tests zur Sprachentwicklung mit Kindern von 3 bis 6 Jahren vorbereitet und eigenverantwortlich durchgeführt.",
  },
  method: {
    lead: "So begleite ich eine Gruppe, von der Vorbereitung bis zur Prüfung.",
    steps: [
      {
        title: "Gut vorbereitet",
        text: "Auf die **Unterrichtsvorbereitung** lege ich jeden Tag besonders großen Wert. Für jede Unterrichtsstunde erstelle ich selbst **umfangreiche Materialien**.",
      },
      {
        title: "Interaktiv im Kurs",
        text: "Die Teilnehmenden lernen, indem sie **selbst aktiv** werden. Dafür setze ich **moderne multimediale Mittel** ein. Auf Wünsche der Gruppe gehe ich gern ein.",
      },
      {
        title: "Moderner Austausch & Organisation",
        text: "Jeden Kurs begleitet eine **WhatsApp-Gruppe**. Dort können sich die Teilnehmenden auch **außerhalb des Unterrichts** mit mir austauschen.",
      },
      {
        title: "Sprache und Kultur",
        text: "Mit meinen Lerngruppen führe ich außerdem **Exkursionen** und zu **kulturellen Ereignissen** Aktionen (Osterfeier, Weihnachtsessen, Weihnachtssingen) durch. Auch in die **Historie Deutschlands** führe ich interaktiv ein, 2026 zum Beispiel mit einem Ausflug zur KZ-Gedenkstätte in Dachau.",
      },
      {
        title: "Bereit für die Prüfung",
        text: "Auf die **Prüfungen** bereite ich die Teilnehmenden **besonders intensiv** vor.",
      },
      {
        title: "Lernen vor Ort",
        text: "Die Teilnehmenden lernen **gemeinsam in der Gruppe**. Die Kurse finden in **München** statt, bei einem **vom BAMF zugelassenen Anbieter** von BAMF-Kursen.",
      },
    ],
  },
  about: {
    title: "Der, die, das musste ich selbst auch erst lernen.",
    paragraphs: [
      "Meine Muttersprache ist Russisch, und das Russische kennt keine Artikel. Ob es der, die oder das heißt, musste ich mir deshalb genauso erarbeiten wie die Menschen in meinen Kursen. Ich kenne das Deutsche also von beiden Seiten: als Lernende und als Lehrende. Heute spreche und schreibe ich es auf dem Niveau C2.",
      "2007 war ich als Austauschschülerin in Sachsen-Anhalt. Im selben Jahr begann ich in Tscherepowez (Russland) ein Philologiestudium mit den Schwerpunkten Deutsch und Übersetzen. Nach dem Abschluss habe ich ein Jahr als Au-pair in München gelebt und anschließend in Tscherepowez ein Schuljahr lang Deutsch unterrichtet.",
      "2014 bin ich nach München zurückgekehrt, um an der Ludwig-Maximilians-Universität (LMU) den Internationalen DaF-Master zu absolvieren. Seit meinem erfolgreichen Abschluss 2017 arbeite ich freiberuflich als DaF-Dozentin.",
    ],
    strengthsTitle: "Das bringe ich mit:",
    strengths: [
      {
        title: "Unterricht nach Maß",
        text: "Bei mir läuft kein Standardprogramm. Ich passe jeden Kurs individuell an die Gruppe an.",
      },
      {
        title: "Alle im Blick",
        text: "Ich nehme besondere Rücksicht auf alle Teilnehmenden und ihr jeweiliges Niveau.",
      },
      {
        title: "Material, das zur Stunde passt",
        text: "Arbeitsblätter und Online-Material erstelle ich selbst, passend zu dem, was im Unterricht gerade dran ist.",
      },
      {
        title: "BAMF-Zulassung und DaF-Master",
        text: "Meine Methodik stammt aus dem Internationalen DaF-Master an der LMU München und meiner jahrelangen Erfahrung in Integrations- und Alphabetisierungskursen.",
      },
      {
        title: "Verlässlich in der Zusammenarbeit",
        text: "Ich bin gut organisiert, kommuniziere klar und übernehme Verantwortung für meine Kurse.",
      },
    ],
  },
  drawings: {
    tscherepowez: "Tscherepowez",
    moskau: "Moskau",
    muenchen: "München",
    ukraine: "Ukraine",
    russland: "Russland",
    mapAlt:
      "Landkarte von Mitteleuropa bis Russland: Eine Stecknadel steckt in Tscherepowez, nördlich von Moskau. Eine gestrichelte Linie führt nach München.",
    childrenAlt:
      "Zwei Kinder sitzen auf einem Deutschbuch und einem Russischbuch. Das eine sagt Привет, das andere Hallo.",
  },
  months: "Januar Februar März April Mai Juni Juli August September Oktober November Dezember",
  until: " bis ",
  now: "Aktuell",
  birth: "Geburt",
  places: {
    muenchen: "München",
    neufahrn: "Neufahrn bei Freising",
    tscherepowez: "Tscherepowez, Russland",
  },
  grade: ", Abschlussnote: gut",
  translated: "auf Deutsch",
  entries: {
    unterricht: {
      title: "Freiberufliche DaF-Dozentin",
      at: "Deutschkurse von der Alphabetisierung bis B1, mit eigenen Materialien, Exkursionen und intensiver Prüfungsvorbereitung",
    },
    kursgruppe: {
      title: "Freiberufliche DaF-Dozentin",
      at: "Kolping-Bildungswerk München und Oberbayern e. V.",
      points: ["Integrationskurs von A1 bis B1"],
    },
    alphabet: {
      title: "Freiberufliche DaF-Dozentin",
      at: "Sprachinstitut Alterlingua",
      points: ["Integrationskurse von A1 bis B1", "Alphabetisierungskurs"],
    },
    sprachtest: {
      title: "Wissenschaftliche Hilfskraft",
      at: "Ludwig-Maximilians-Universität München, Department für Germanistik, Komparatistik, Nordistik und Deutsch als Fremdsprache",
      points: [
        "Forschungsprojekt „SEDRik geht zur Schule“, Projektleitung: PD Dr. Katrin Lindner",
        "Tests zur Sprachentwicklung bilingualer Kinder vorbereitet und eigenverantwortlich durchgeführt",
      ],
    },
    tafel: {
      title: "Deutschlehrerin",
      at: "Allgemeinbildende Schule Nr. 3",
      points: [
        "Deutschunterricht in Grundschule und Mittelstufe, auch fächerübergreifend",
        "Vor- und Nachbereitung des Unterrichts, Organisation",
      ],
    },
    frauenkirche: { title: "Au-pair", at: "Erfahrung im Umgang mit Kindern" },
    herkunft: {
      title: "Deutsch liegt in der Familie",
      at: "Schon meine Mutter war Deutschlehrerin. Väterlicherseits kommt meine Familie aus der Ukraine, mütterlicherseits aus Russland.",
    },
    lmu: {
      title: "Internationaler DaF-Master",
      at: "Ludwig-Maximilians-Universität München",
      points: [
        "Mehrsprachigkeits- und Sprachkontaktforschung",
        "Sprachlehr- und Sprachlernforschung",
        "Deutsch als Wissenschaftssprache",
        "Neue Medien und Unterricht",
        "Interkulturelle Philologie, Literatur und Migration",
      ],
      thesis: { kind: "Masterarbeit" },
    },
    buch: {
      title: "Philologie, Übersetzungswissenschaft und Übersetzen in Theorie und Praxis",
      at: "Staatliche Universität Tscherepowez",
      points: [
        "Deutsch, Literaturwissenschaft und allgemeine Sprachwissenschaft",
        "Vermittlung von Fremdsprachen, mündlich und schriftlich",
        "Übersetzen und Dolmetschen",
        "Praktikum im wissenschaftlich-technischen Übersetzen beim Metallurgieunternehmen Severstal",
      ],
      thesis: {
        kind: "Abschlussarbeit",
        translation: "Charakteristik der Berufsbezeichnungen von Personen in der deutschen Sprache",
      },
    },
    ranzen: {
      title: "Gymnasiale Bildung",
      at: "Geisteswissenschaftliches Mädchengymnasium",
      points: ["2007 Schüleraustausch in Prosigk, Fernsdorf (Sachsen-Anhalt)"],
    },
  },
  skill: "Fertigkeit",
  skills: ["Hören", "Lesen", "An Gesprächen teilnehmen", "Zusammenhängendes Sprechen", "Schreiben"],
  languages: {
    ru: { name: "Russisch", summary: "Muttersprache" },
    de: { name: "Deutsch", summary: "C2 in allen Fertigkeiten" },
    uk: { name: "Ukrainisch", summary: "C1 in allen Fertigkeiten" },
    en: { name: "Englisch", summary: "B2 beim Verstehen, B1 beim Sprechen und Schreiben" },
  },
  languagesCaption:
    "Meine Sprachkenntnisse nach dem Gemeinsamen Europäischen Referenzrahmen. Die Skala reicht von A1 (elementar) bis C2 (kompetent).",
  contact: {
    title: "Sie planen einen Deutschkurs?",
    text: "Schreiben Sie mir kurz, um welchen Kurs und welches Niveau es geht und wann und wo er stattfinden soll.",
    goodbye: "Bis bald!",
    subject: "Kursanfrage",
    body: `Guten Tag Frau Homberg,

wir suchen eine Dozentin für folgenden Kurs:

Kurs und Niveau:
Zeitraum und Uhrzeiten:
Ort oder online:
Einrichtung:

Mit freundlichen Grüßen`,
  },
  legal: {
    country: "Deutschland",
    // VERIFIED: § 5 Abs. 1 Nr. 1 and 2 DDG (gesetze-im-internet.de/ddg/__5.html) require name, postal address and details
    // for fast electronic and direct contact including an email address.
    imprint: ({ address, mail, phone }) => `<h1>Impressum</h1>
      <h2>Angaben gemäß § 5 DDG</h2>
      ${address}
      <p>Freiberufliche Dozentin für Deutsch als Fremdsprache</p>
      <h2>Kontakt</h2>
      <p>E-Mail: ${mail}<br>Telefon: ${phone}</p>`,
    // VERIFIED: GitHub logs visitor IP addresses for security (docs.github.com, "What is GitHub Pages?"); the addresses
    // and the Data Privacy Framework certification stand in GitHub's privacy statement of 27 April 2026.
    privacy: ({ address, mail, date, github, authority }) => `<h1>Datenschutzerklärung</h1>
      <p>Diese Website kommt ohne Cookies, Analysewerkzeuge, Werbung und eingebettete Inhalte anderer Anbieter aus. Schriften und Bilder liegen auf demselben Server wie die Seite.</p>
      <h2>Verantwortliche</h2>
      ${address}
      <p>E-Mail: ${mail}</p>
      <h2>Aufruf der Website</h2>
      <p>Die Website liegt bei GitHub Pages, einem Dienst der GitHub, Inc., 88 Colin P. Kelly Jr. St., San Francisco, CA 94107, USA, und der GitHub B.V., Prins Bernhardplein 200, 1097 JB Amsterdam, Niederlande. Beim Aufruf überträgt Ihr Browser technisch notwendige Daten, darunter Ihre IP-Adresse. GitHub protokolliert und speichert die IP-Adresse nach eigenen Angaben aus Sicherheitsgründen. Ich selbst habe keinen Zugriff auf diese Protokolle.</p>
      <p>Rechtsgrundlage ist Art. 6 Abs. 1 Buchst. f DSGVO. Mein berechtigtes Interesse ist es, die Website sicher und zuverlässig bereitzustellen. GitHub ist nach dem EU-U.S. Data Privacy Framework zertifiziert. Für Übermittlungen in die USA gilt damit der Angemessenheitsbeschluss der Europäischen Kommission (Art. 45 DSGVO). Mehr dazu, auch zur Speicherdauer, steht in der ${github("Datenschutzerklärung von GitHub")}.</p>
      <h2>Kontakt per E-Mail oder Telefon</h2>
      <p>Wenn Sie mir schreiben oder mich anrufen, verarbeite ich Ihre Angaben, um Ihre Anfrage zu beantworten. Geht es um einen Kurs oder Auftrag, ist Art. 6 Abs. 1 Buchst. b DSGVO die Rechtsgrundlage, sonst Art. 6 Abs. 1 Buchst. f DSGVO mit meinem Interesse, Anfragen zu beantworten. Ich lösche die Angaben, sobald sie nicht mehr gebraucht werden und keine gesetzliche Aufbewahrungspflicht besteht.</p>
      <p>Mein Postfach liegt bei Gmail, einem Dienst der Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irland.</p>
      <h2>Gespeicherte Ansicht</h2>
      <p>Wenn Sie zwischen heller und dunkler Ansicht wechseln, merkt sich Ihr Browser diese Wahl in seinem lokalen Speicher. Der Eintrag bleibt auf Ihrem Gerät, bis Sie ihn löschen, und wird nicht übertragen. Er ist für die von Ihnen gewünschte Funktion erforderlich (§ 25 Abs. 2 Nr. 2 TDDDG).</p>
      <h2>Ihre Rechte</h2>
      <p>Sie haben das Recht auf Auskunft (Art. 15 DSGVO), Berichtigung (Art. 16), Löschung (Art. 17), Einschränkung der Verarbeitung (Art. 18) und Datenübertragbarkeit (Art. 20).</p>
      <p><strong>Widerspruchsrecht:</strong> Einer Verarbeitung auf Grundlage von Art. 6 Abs. 1 Buchst. f DSGVO können Sie aus Gründen, die sich aus Ihrer besonderen Situation ergeben, jederzeit widersprechen (Art. 21 DSGVO). Eine E-Mail an mich genügt.</p>
      <p>Sie können sich außerdem bei einer Datenschutzaufsichtsbehörde beschweren (Art. 77 DSGVO). In Bayern ist das ${authority("Bayerische Landesamt für Datenschutzaufsicht")}, Promenade 18, 91522 Ansbach.</p>
      <p>Stand: ${date}</p>`,
  },
};
