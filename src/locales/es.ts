import type { Locale } from "./locale.ts";

export const es: Locale = {
  lang: "es",
  dir: "ltr",
  name: "Español",
  flag: "es",
  openGraph: "es_ES",
  title: "Daria Homberg | Profesora autónoma de alemán en Múnich",
  description:
    "Profesora de alemán (DaF) acreditada por el BAMF en Múnich: alfabetización, cursos de integración hasta B1, preparación de exámenes. 9 años de experiencia.",
  keywords: [
    "Daria Homberg",
    "profesora de alemán Múnich",
    "alemán como lengua extranjera",
    "curso de integración Múnich",
    "cursos de alemán A1 A2 B1",
    "curso de alfabetización",
    "preparación de exámenes de alemán",
    "Integrationskurs München",
  ],
  role: "Profesora autónoma de alemán como lengua extranjera (DaF)",
  gloss: "Daria Homberg es profesora autónoma de alemán como lengua extranjera en Múnich.",
  intro:
    "Enseño **alemán como lengua extranjera (DaF)**, desde la **alfabetización** hasta el **nivel B1**, pasando por los **cursos de integración**. Yo misma aprendí el alemán como lengua extranjera y por eso puedo ponerme muy bien en el lugar de quienes lo aprenden.",
  ui: {
    skip: "Ir al contenido",
    navigation: "Navegación principal",
    legal: "Información legal",
    language: "Idioma",
    dark: "Modo oscuro",
    greet: "Saludar en otro idioma",
    years: "años de experiencia",
    approval: "Acreditada por el BAMF",
    request: "Preguntar por un curso",
    career: "Ver mi trayectoria",
    imprint: "Aviso legal (Impressum)",
    privacy: "Privacidad",
    rights: "Todos los contenidos de este sitio web están protegidos por derechos de autor.",
    notFound: "Esta página no existe.",
    home: "Ir a la página de inicio",
  },
  sections: {
    unterricht: "Clases",
    arbeitsweise: "Cómo trabajo",
    dozentin: "Sobre mí",
    werdegang: "Trayectoria",
    studium: "Formación",
    sprachen: "Idiomas",
    kontakt: "Contacto",
  },
  cards: [
    {
      meaning: "curso de integración",
      service: "Cursos de integración y cursos de alemán hasta B1",
      text: "En mis cursos de integración acompaño a los participantes desde la primera frase en el nivel A1 hasta el uso independiente de la lengua en el nivel B1. He impartido cursos de este tipo en el instituto de idiomas Alterlingua y en el Kolping-Bildungswerk München und Oberbayern.",
    },
    {
      meaning: "alfabetización",
      service: "Cursos de alfabetización",
      text: "En un curso de alfabetización, los participantes aprenden a leer y a escribir desde cero. He impartido un curso de este tipo en el instituto de idiomas Alterlingua.",
    },
    {
      meaning: "aula virtual",
      service: "Clases de alemán en línea",
      text: "En el aula virtual trabajo con Zoom y con manuales digitales. Ya durante el máster estudié el uso de los nuevos medios en clase.",
    },
  ],
  levelRange: (from, to) => `Enseño los niveles de ${from} a ${to}`,
  children: {
    title: "Niños y plurilingüismo",
    text: "También he trabajado con niños. En Cherepovets (Rusia) fui profesora de alemán en primaria y en los primeros cursos de secundaria. Después, en la Universidad de Múnich (LMU), trabajé con niños que crecen con el alemán y el ruso: para el proyecto de investigación «SEDRik geht zur Schule» («SEDRik va a la escuela») preparé pruebas de desarrollo del lenguaje y las realicé de forma autónoma con niños de 3 a 6 años.",
  },
  method: {
    lead: "Así acompaño a un grupo, desde la preparación hasta el examen.",
    steps: [
      {
        title: "Una buena preparación",
        text: "Cada día doy especial importancia a la **preparación de las clases**. Para cada clase elaboro yo misma **abundante material**.",
      },
      {
        title: "Clases interactivas",
        text: "Los participantes aprenden de **forma activa**. Para ello utilizo **recursos multimedia modernos**. Con gusto tengo en cuenta los deseos del grupo.",
      },
      {
        title: "Comunicación y organización modernas",
        text: "Cada curso tiene su **grupo de WhatsApp**. Allí los participantes pueden comunicarse conmigo también **fuera de clase**.",
      },
      {
        title: "Lengua y cultura",
        text: "Con mis grupos organizo además **excursiones** y actividades en torno a **eventos culturales** (fiesta de Pascua, cena de Navidad, canto de villancicos). También introduzco la **historia de Alemania** de forma interactiva, por ejemplo en 2026 con una visita al memorial del campo de concentración de Dachau.",
      },
      {
        title: "Listos para el examen",
        text: "Preparo a los participantes para los **exámenes** de forma **especialmente intensiva**.",
      },
      {
        title: "Aprender de forma presencial",
        text: "Los participantes aprenden **juntos, en grupo**. Los cursos tienen lugar en **Múnich**, en un centro **autorizado por el BAMF** para impartir sus cursos.",
      },
    ],
  },
  about: {
    title: "Der, die, das: yo también tuve que aprenderlos primero.",
    paragraphs: [
      "Mi lengua materna es el ruso, y el ruso no tiene artículos. Por eso tuve que aprender si se dice der, die o das, igual que las personas de mis cursos. Así que conozco el alemán desde los dos lados: como alumna y como profesora. Hoy lo hablo y lo escribo con un nivel C2.",
      "En 2007 estuve en Sajonia-Anhalt como alumna de intercambio. Ese mismo año empecé la carrera de Filología en Cherepovets (Rusia), centrada en el alemán y la traducción. Después de graduarme viví un año en Múnich como au pair y luego enseñé alemán en Cherepovets durante un curso escolar.",
      "En 2014 volví a Múnich para cursar el máster internacional de Alemán como Lengua Extranjera en la Universidad Ludwig-Maximilian (LMU). Desde que lo terminé con éxito en 2017 trabajo como profesora autónoma de DaF.",
    ],
    strengthsTitle: "Mis puntos fuertes:",
    strengths: [
      {
        title: "Clases a medida",
        text: "Conmigo no hay un programa estándar. Adapto cada curso de forma individual al grupo.",
      },
      {
        title: "Atención a todos",
        text: "Tengo especialmente en cuenta a todos los participantes y el nivel de cada uno.",
      },
      {
        title: "Material adecuado a cada clase",
        text: "Elaboro yo misma las hojas de ejercicios y el material en línea, en función de lo que estamos viendo en clase.",
      },
      {
        title: "Acreditación del BAMF y máster en DaF",
        text: "Mi metodología procede del máster internacional en DaF de la LMU de Múnich y de mis muchos años de experiencia en cursos de integración y alfabetización.",
      },
      {
        title: "Fiabilidad en la colaboración",
        text: "Soy organizada, me comunico con claridad y asumo la responsabilidad de mis cursos.",
      },
    ],
  },
  drawings: {
    tscherepowez: "Cherepovets",
    moskau: "Moscú",
    muenchen: "Múnich",
    ukraine: "Ucrania",
    russland: "Rusia",
    mapAlt:
      "Mapa desde Europa Central hasta Rusia: un alfiler marca Cherepovets, al norte de Moscú. Una línea discontinua lleva a Múnich.",
    childrenAlt:
      "Dos niños están sentados sobre un libro de alemán y un libro de ruso. Uno dice Привет y el otro dice Hallo.",
  },
  months:
    "enero febrero marzo abril mayo junio julio agosto septiembre octubre noviembre diciembre",
  until: " – ",
  now: "Actualmente",
  birth: "Nacimiento",
  places: {
    muenchen: "Múnich",
    neufahrn: "Neufahrn bei Freising",
    tscherepowez: "Cherepovets, Rusia",
  },
  grade: ", nota final: buena",
  translated: "en español",
  entries: {
    unterricht: {
      title: "Profesora autónoma de alemán",
      at: "Cursos de alemán desde la alfabetización hasta B1, con materiales propios, excursiones y preparación intensiva de exámenes",
    },
    kursgruppe: {
      title: "Profesora autónoma de alemán",
      at: "Kolping-Bildungswerk München und Oberbayern e. V.",
      points: ["Curso de integración de A1 a B1"],
    },
    alphabet: {
      title: "Profesora autónoma de alemán",
      at: "Instituto de idiomas Alterlingua",
      points: ["Cursos de integración de A1 a B1", "Curso de alfabetización"],
    },
    sprachtest: {
      title: "Asistente de investigación",
      at: "Universidad Ludwig-Maximilian de Múnich, Departamento de Germanística, Literatura Comparada, Estudios Nórdicos y Alemán como Lengua Extranjera",
      points: [
        "Proyecto de investigación «SEDRik geht zur Schule», dirección del proyecto: PD Dr. Katrin Lindner",
        "Preparación y realización autónoma de pruebas de desarrollo del lenguaje con niños bilingües",
      ],
    },
    tafel: {
      title: "Profesora de alemán",
      at: "Escuela de enseñanza general n.º 3",
      points: [
        "Clases de alemán en primaria y en los primeros cursos de secundaria, también interdisciplinarias",
        "Preparación y seguimiento de las clases, organización",
      ],
    },
    frauenkirche: { title: "Au pair", at: "Experiencia en el trato con niños" },
    herkunft: {
      title: "El alemán me viene de familia",
      at: "Mi madre ya era profesora de alemán. Mi familia es de Ucrania por parte de padre y de Rusia por parte de madre.",
    },
    lmu: {
      title: "Máster internacional de Alemán como Lengua Extranjera",
      at: "Universidad Ludwig-Maximilian de Múnich",
      points: [
        "Investigación sobre plurilingüismo y contacto de lenguas",
        "Investigación sobre la enseñanza y el aprendizaje de lenguas",
        "El alemán como lengua científica",
        "Nuevos medios y enseñanza",
        "Filología intercultural, literatura y migración",
      ],
      thesis: {
        kind: "Trabajo de fin de máster",
        translation:
          "Problemas de la traducción de metáforas: el ejemplo de la novela de Bulgákov «El maestro y Margarita»",
      },
    },
    buch: {
      title: "Filología, traductología y traducción en la teoría y en la práctica",
      at: "Universidad Estatal de Cherepovets",
      points: [
        "Alemán, estudios literarios y lingüística general",
        "Enseñanza de lenguas extranjeras, oral y escrita",
        "Traducción e interpretación",
        "Prácticas de traducción científica y técnica en la empresa metalúrgica Severstal",
      ],
      thesis: {
        kind: "Trabajo de fin de carrera",
        translation: "Características de los nombres de profesión referidos a personas en alemán",
      },
    },
    ranzen: {
      title: "Formación escolar (Gymnasium)",
      at: "Centro escolar femenino de orientación humanística",
      points: ["2007: intercambio escolar en Prosigk, Fernsdorf (Sajonia-Anhalt)"],
    },
  },
  skill: "Destreza",
  skills: [
    "Comprensión auditiva",
    "Comprensión lectora",
    "Interacción oral",
    "Expresión oral",
    "Expresión escrita",
  ],
  languages: {
    ru: { name: "Ruso", summary: "Lengua materna" },
    de: { name: "Alemán", summary: "C2 en todas las destrezas" },
    uk: { name: "Ucraniano", summary: "C1 en todas las destrezas" },
    en: { name: "Inglés", summary: "B2 en comprensión, B1 en expresión oral y escrita" },
  },
  languagesCaption:
    "Mis conocimientos de idiomas según el Marco común europeo de referencia. La escala va de A1 (básico) a C2 (competente).",
  contact: {
    title: "¿Está planeando un curso de alemán?",
    text: "Indíqueme brevemente qué curso y qué nivel necesita, y cuándo y dónde tendrá lugar. Puede escribir en alemán, ruso o inglés.",
    goodbye: "¡Hasta pronto!",
    subject: "Kursanfrage",
    body: `Guten Tag Frau Homberg,

wir suchen eine Dozentin für folgenden Kurs:

Kurs und Niveau (curso y nivel):
Zeitraum und Uhrzeiten (fechas y horarios):
Ort oder online (lugar o en línea):
Einrichtung (institución):

Mit freundlichen Grüßen`,
  },
  legal: {
    country: "Alemania",
    imprint: ({ address, mail, phone, german }) => `<h1>Aviso legal</h1>
      <p>Esto es una traducción. La versión vinculante es la ${german("versión alemana (Impressum)")}.</p>
      <h2>Información según el § 5 de la Ley alemana de Servicios Digitales (DDG)</h2>
      ${address}
      <p>Profesora autónoma de alemán como lengua extranjera</p>
      <h2>Contacto</h2>
      <p>Correo electrónico: ${mail}<br>Teléfono: ${phone}</p>`,
    privacy: ({
      address,
      mail,
      date,
      github,
      authority,
      german,
    }) => `<h1>Política de privacidad</h1>
      <p>Esto es una traducción. La versión vinculante es la ${german("versión alemana (Datenschutzerklärung)")}.</p>
      <p>Este sitio web no utiliza cookies, herramientas de análisis, publicidad ni contenidos incrustados de otros proveedores. Las fuentes y las imágenes están en el mismo servidor que la página.</p>
      <h2>Responsable del tratamiento</h2>
      ${address}
      <p>Correo electrónico: ${mail}</p>
      <h2>Visita del sitio web</h2>
      <p>El sitio web está alojado en GitHub Pages, un servicio de GitHub, Inc., 88 Colin P. Kelly Jr. St., San Francisco, CA 94107, EE. UU., y de GitHub B.V., Prins Bernhardplein 200, 1097 JB Amsterdam, Países Bajos. Al abrirlo, su navegador transmite datos técnicamente necesarios, entre ellos su dirección IP. GitHub indica que registra y almacena la dirección IP por motivos de seguridad. Yo no tengo acceso a esos registros.</p>
      <p>La base jurídica es el art. 6, apdo. 1, letra f) del RGPD. Mi interés legítimo es ofrecer el sitio web de forma segura y fiable. GitHub está certificado según el EU-U.S. Data Privacy Framework. Por ello, las transferencias a EE. UU. están amparadas por la decisión de adecuación de la Comisión Europea (art. 45 del RGPD). Encontrará más información, también sobre el plazo de conservación, en la ${github("declaración de privacidad de GitHub")}.</p>
      <h2>Contacto por correo electrónico o teléfono</h2>
      <p>Si me escribe o me llama, trato sus datos para responder a su consulta. Si se trata de un curso o de un contrato, la base jurídica es el art. 6, apdo. 1, letra b) del RGPD; en los demás casos, el art. 6, apdo. 1, letra f) del RGPD, siendo mi interés legítimo responder a las consultas. Elimino los datos en cuanto dejan de ser necesarios y no existe ninguna obligación legal de conservarlos.</p>
      <p>Mi buzón de correo está en Gmail, un servicio de Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irlanda.</p>
      <h2>Modo de visualización guardado</h2>
      <p>Cuando cambia entre el modo claro y el modo oscuro, su navegador guarda esa elección en su almacenamiento local. El dato permanece en su dispositivo hasta que usted lo elimine y no se transmite. Es necesario para la función que usted ha solicitado (§ 25, apdo. 2, n.º 2 TDDDG).</p>
      <h2>Sus derechos</h2>
      <p>Usted tiene derecho de acceso (art. 15 del RGPD), rectificación (art. 16), supresión (art. 17), limitación del tratamiento (art. 18) y portabilidad de los datos (art. 20).</p>
      <p><strong>Derecho de oposición:</strong> por motivos relacionados con su situación particular, puede oponerse en cualquier momento a un tratamiento basado en el art. 6, apdo. 1, letra f) del RGPD (art. 21 del RGPD). Basta con enviarme un correo electrónico.</p>
      <p>También puede presentar una reclamación ante una autoridad de control de protección de datos (art. 77 del RGPD). En Baviera es el ${authority("Bayerisches Landesamt für Datenschutzaufsicht")}, Promenade 18, 91522 Ansbach.</p>
      <p>Última actualización: ${date}</p>`,
  },
};
