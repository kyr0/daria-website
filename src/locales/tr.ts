import type { Locale } from "./locale.ts";

export const tr: Locale = {
  lang: "tr",
  dir: "ltr",
  name: "Türkçe",
  flag: "tr",
  openGraph: "tr_TR",
  title: "Daria Homberg | Münih’te Serbest Almanca Öğretmeni",
  description:
    "Münih’te yabancı dil olarak Almanca öğreten serbest öğretmen: okuma yazma, entegrasyon kursları, B1’e kadar Almanca, sınava hazırlık. Bana yazın.",
  keywords: [
    "Daria Homberg",
    "Münih Almanca öğretmeni",
    "yabancı dil olarak Almanca",
    "Münih entegrasyon kursu",
    "Almanca kursu A1 A2 B1",
    "okuma yazma kursu",
    "Almanca sınavına hazırlık",
    "Integrationskurs München",
  ],
  role: "Yabancı Dil Olarak Almanca (DaF) Dersi Veren Serbest Öğretmen",
  gloss: "Daria Homberg, Münih’te yabancı dil olarak Almanca dersi veren serbest bir öğretmendir.",
  intro:
    "**Okuma yazma kurslarından** **entegrasyon kurslarına** ve **B1 düzeyine** kadar **yabancı dil olarak Almanca (DaF)** öğretiyorum. Almancayı ben de yabancı dil olarak öğrendim, bu yüzden Almanca öğrenenlerin yerine kendimi çok iyi koyabiliyorum.",
  ui: {
    skip: "İçeriğe geç",
    navigation: "Ana menü",
    legal: "Yasal bilgiler",
    language: "Dil",
    dark: "Koyu görünüm",
    greet: "Başka bir dilde selam ver",
    years: "yıllık deneyim",
    approval: "BAMF onaylı",
    request: "Kurs hakkında bilgi al",
    career: "Özgeçmişime bak",
    imprint: "Künye (Impressum)",
    privacy: "Gizlilik",
    rights: "Bu web sitesindeki tüm içerikler telif hakkıyla korunmaktadır.",
    notFound: "Böyle bir sayfa yok.",
    home: "Ana sayfaya git",
  },
  sections: {
    unterricht: "Dersler",
    arbeitsweise: "Nasıl çalışıyorum",
    dozentin: "Hakkımda",
    werdegang: "Mesleki geçmiş",
    studium: "Eğitim",
    sprachen: "Diller",
    kontakt: "İletişim",
  },
  cards: [
    {
      meaning: "entegrasyon kursu",
      service: "Entegrasyon kursları ve B1’e kadar Almanca kursları",
      text: "Entegrasyon kurslarımı A1 düzeyindeki ilk cümleden B1 düzeyinde dilin bağımsız kullanımına kadar yürütüyorum. Bu tür kursları Alterlingua dil enstitüsünde ve Kolping-Bildungswerk München und Oberbayern’de verdim.",
    },
    {
      meaning: "okuma yazma eğitimi",
      service: "Okuma yazma kursları",
      text: "Okuma yazma kursunda katılımcılar okumayı ve yazmayı en baştan öğrenir. Böyle bir kursu Alterlingua dil enstitüsünde verdim.",
    },
    {
      meaning: "sanal sınıf",
      service: "Çevrim içi Almanca dersleri",
      text: "Sanal sınıfta Zoom ve dijital ders kitaplarıyla çalışıyorum. Derslerde yeni medya kullanımıyla henüz yüksek lisans öğrencisiyken ilgilendim.",
    },
  ],
  levelRange: (from, to) => `Ders verdiğim düzeyler: ${from} – ${to}`,
  children: {
    title: "Çocuklar ve çok dillilik",
    text: "Çocuklarla da çalıştım. Çerepovets’te (Rusya) ilkokul ve ortaokul sınıflarında Almanca öğretmeniydim. Daha sonra Münih Üniversitesi’nde (LMU) Almanca ve Rusça ile büyüyen çocuklarla çalıştım: “SEDRik geht zur Schule” (“SEDRik okula gidiyor”) adlı araştırma projesi için 3–6 yaş arası çocuklarla yapılan dil gelişimi testlerini hazırladım ve bağımsız olarak uyguladım.",
  },
  method: {
    lead: "Bir gruba hazırlıktan sınava kadar böyle eşlik ediyorum.",
    steps: [
      {
        title: "İyi hazırlık",
        text: "**Ders hazırlığına** her gün özellikle büyük önem veriyorum. Her ders için **kapsamlı materyalleri** kendim hazırlıyorum.",
      },
      {
        title: "Etkileşimli dersler",
        text: "Katılımcılar derse kendileri **etkin olarak katılarak** öğrenir. Bunun için **modern multimedya araçlarından** yararlanıyorum. Grubun isteklerini memnuniyetle dikkate alıyorum.",
      },
      {
        title: "Modern iletişim ve organizasyon",
        text: "Her kursun bir **WhatsApp grubu** var. Katılımcılar **ders dışında** da oradan benimle iletişim kurabiliyor.",
      },
      {
        title: "Dil ve kültür",
        text: "Gruplarımla ayrıca **geziler** ve **kültürel günlere** özel etkinlikler düzenliyorum (Paskalya kutlaması, Noel yemeği, Noel şarkıları). **Almanya tarihini** de etkileşimli olarak tanıtıyorum, örneğin 2026’da Dachau Toplama Kampı Anıt Alanı’na bir geziyle.",
      },
      {
        title: "Sınava hazır",
        text: "Katılımcıları **sınavlara** **özellikle yoğun** bir şekilde hazırlıyorum.",
      },
      {
        title: "Yüz yüze dersler",
        text: "Katılımcılar **grup içinde birlikte** öğreniyor. Kurslar **Münih’te**, BAMF kursları için **BAMF onayı olan** bir kurumda yapılıyor.",
      },
    ],
  },
  about: {
    title: "Der, die, das: Bunları önce ben de öğrenmek zorunda kaldım.",
    paragraphs: [
      "Ana dilim Rusça ve Rusçada artikel yoktur. Bu yüzden bir kelimenin der mi, die mi, das mı aldığını tıpkı kurslarımdaki insanlar gibi öğrenmem gerekti. Yani Almancayı iki taraftan da tanıyorum: hem öğrenen hem öğreten olarak. Bugün Almancayı C2 düzeyinde konuşuyor ve yazıyorum.",
      "2007’de değişim öğrencisi olarak Saksonya-Anhalt’taydım. Aynı yıl Çerepovets’te (Rusya) ağırlığı Almanca ve çeviri olan filoloji öğrenimime başladım. Mezun olduktan sonra bir yıl Münih’te au pair olarak yaşadım, ardından Çerepovets’te bir öğretim yılı boyunca Almanca öğrettim.",
      "2014’te, Ludwig Maximilian Üniversitesi’nde (LMU) uluslararası Yabancı Dil Olarak Almanca yüksek lisans programını okumak için Münih’e döndüm. 2017’de başarıyla mezun olduğumdan beri serbest DaF öğretmeni olarak çalışıyorum.",
    ],
    strengthsTitle: "Güçlü yönlerim:",
    strengths: [
      {
        title: "Gruba özel dersler",
        text: "Standart bir program uygulamıyorum. Her kursu gruba göre ayrı ayrı uyarlıyorum.",
      },
      {
        title: "Herkesi gözeterek",
        text: "Tüm katılımcıları ve her birinin düzeyini özellikle göz önünde bulunduruyorum.",
      },
      {
        title: "Derse uygun materyaller",
        text: "Çalışma kâğıtlarını ve çevrim içi materyalleri, derste o sırada işlediğimiz konuya uygun olarak kendim hazırlıyorum.",
      },
      {
        title: "BAMF onayı ve DaF yüksek lisansı",
        text: "Yöntemlerim, Münih’teki LMU’da tamamladığım uluslararası DaF yüksek lisansına ve entegrasyon ile okuma yazma kurslarındaki uzun yıllara dayanan deneyimime dayanıyor.",
      },
      {
        title: "Güvenilir iş birliği",
        text: "Düzenli çalışır, açık iletişim kurar ve kurslarımın sorumluluğunu üstlenirim.",
      },
    ],
  },
  drawings: {
    tscherepowez: "Çerepovets",
    moskau: "Moskova",
    muenchen: "Münih",
    ukraine: "Ukrayna",
    russland: "Rusya",
    mapAlt:
      "Orta Avrupa’dan Rusya’ya uzanan harita: Bir raptiye Moskova’nın kuzeyindeki Çerepovets’i gösteriyor. Kesik bir çizgi Münih’e uzanıyor.",
    childrenAlt:
      "İki çocuk bir Almanca kitabının ve bir Rusça kitabının üzerinde oturuyor. Biri Привет, diğeri Hallo diyor.",
  },
  months: "Ocak Şubat Mart Nisan Mayıs Haziran Temmuz Ağustos Eylül Ekim Kasım Aralık",
  until: " – ",
  now: "Şu anda",
  birth: "Doğum",
  places: {
    muenchen: "Münih",
    neufahrn: "Neufahrn bei Freising",
    tscherepowez: "Çerepovets, Rusya",
  },
  grade: ", mezuniyet notu: iyi",
  translated: "Türkçesi",
  entries: {
    unterricht: {
      title: "Serbest Almanca öğretmeni",
      at: "Okuma yazmadan B1’e kadar Almanca kursları: kendi hazırladığım materyaller, geziler ve yoğun sınav hazırlığıyla",
    },
    kursgruppe: {
      title: "Serbest Almanca öğretmeni",
      at: "Kolping-Bildungswerk München und Oberbayern e. V.",
      points: ["A1’den B1’e entegrasyon kursu"],
    },
    alphabet: {
      title: "Serbest Almanca öğretmeni",
      at: "Alterlingua dil enstitüsü",
      points: ["A1’den B1’e entegrasyon kursları", "Okuma yazma kursu"],
    },
    sprachtest: {
      title: "Bilimsel araştırma asistanı",
      at: "Münih Ludwig Maximilian Üniversitesi, Alman Dili ve Edebiyatı, Karşılaştırmalı Edebiyat, İskandinav Araştırmaları ve Yabancı Dil Olarak Almanca Bölümü",
      points: [
        "“SEDRik geht zur Schule” araştırma projesi, proje yönetimi: PD Dr. Katrin Lindner",
        "İki dilli çocuklar için dil gelişimi testlerinin hazırlanması ve bağımsız olarak uygulanması",
      ],
    },
    tafel: {
      title: "Almanca öğretmeni",
      at: "3 Numaralı Genel Eğitim Okulu",
      points: [
        "İlkokul ve ortaokul sınıflarında Almanca dersleri, disiplinler arası dersler de dahil",
        "Derslerin hazırlığı ve değerlendirilmesi, organizasyon",
      ],
    },
    frauenkirche: { title: "Au pair", at: "Çocuklarla ilgilenme deneyimi" },
    herkunft: {
      title: "Almanca bizde aile geleneği",
      at: "Annem de Almanca öğretmeniydi. Ailem baba tarafından Ukrayna’dan, anne tarafından Rusya’dan geliyor.",
    },
    lmu: {
      title: "Uluslararası Yabancı Dil Olarak Almanca yüksek lisansı",
      at: "Münih Ludwig Maximilian Üniversitesi",
      points: [
        "Çok dillilik ve dil teması araştırmaları",
        "Dil öğretimi ve dil öğrenimi araştırmaları",
        "Bilim dili olarak Almanca",
        "Yeni medya ve öğretim",
        "Kültürlerarası filoloji, edebiyat ve göç",
      ],
      thesis: {
        kind: "Yüksek lisans tezi",
        translation:
          "Bulgakov’un “Usta ile Margarita” romanı örneğinde metafor çevirisinin sorunları",
      },
    },
    buch: {
      title: "Filoloji, çeviribilim, kuram ve uygulamada çeviri",
      at: "Çerepovets Devlet Üniversitesi",
      points: [
        "Almanca, edebiyat bilimi ve genel dilbilim",
        "Yabancı dil öğretimi, sözlü ve yazılı",
        "Yazılı ve sözlü çeviri",
        "Metalurji şirketi Severstal’de bilimsel ve teknik çeviri stajı",
      ],
      thesis: {
        kind: "Bitirme tezi",
        translation: "Almancada kişileri mesleklerine göre adlandıran sözcüklerin özellikleri",
      },
    },
    ranzen: {
      title: "Okul eğitimi (Gymnasium)",
      at: "Beşeri bilimler ağırlıklı kız okulu",
      points: ["2007: öğrenci değişimi, Prosigk, Fernsdorf (Saksonya-Anhalt)"],
    },
  },
  skill: "Beceri",
  skills: ["Dinleme", "Okuma", "Karşılıklı konuşma", "Sözlü anlatım", "Yazma"],
  languages: {
    ru: { name: "Rusça", summary: "Ana dili" },
    de: { name: "Almanca", summary: "Tüm becerilerde C2" },
    uk: { name: "Ukraynaca", summary: "Tüm becerilerde C1" },
    en: { name: "İngilizce", summary: "Anlamada B2, konuşma ve yazmada B1" },
  },
  languagesCaption:
    "Avrupa Dilleri Ortak Çerçeve Metni’ne göre dil bilgim. Ölçek A1’den (temel) C2’ye (yetkin) kadar uzanır.",
  contact: {
    title: "Bir Almanca kursu mu planlıyorsunuz?",
    text: "Bana hangi kursa ve düzeye ihtiyacınız olduğunu, kursun ne zaman ve nerede yapılacağını kısaca yazın. Almanca, Rusça veya İngilizce yazabilirsiniz.",
    goodbye: "Görüşmek üzere!",
    subject: "Kursanfrage",
    body: `Guten Tag Frau Homberg,

wir suchen eine Dozentin für folgenden Kurs:

Kurs und Niveau (kurs ve düzey):
Zeitraum und Uhrzeiten (tarih ve saatler):
Ort oder online (yer ya da çevrim içi):
Einrichtung (kurum):

Mit freundlichen Grüßen`,
  },
  legal: {
    country: "Almanya",
    imprint: ({ address, mail, phone, german }) => `<h1>Künye</h1>
      <p>Bu bir çeviridir. Bağlayıcı olan ${german("Almanca metindir (Impressum)")}.</p>
      <h2>Almanya Dijital Hizmetler Yasası’nın (DDG) 5. maddesi uyarınca bilgiler</h2>
      ${address}
      <p>Yabancı dil olarak Almanca dersi veren serbest öğretmen</p>
      <h2>İletişim</h2>
      <p>E-posta: ${mail}<br>Telefon: ${phone}</p>`,
    privacy: ({ address, mail, date, github, authority, german }) => `<h1>Gizlilik bildirimi</h1>
      <p>Bu bir çeviridir. Bağlayıcı olan ${german("Almanca metindir (Datenschutzerklärung)")}.</p>
      <p>Bu web sitesi çerez, analiz aracı, reklam ve başka sağlayıcılara ait gömülü içerik kullanmaz. Yazı tipleri ve görseller sayfayla aynı sunucuda bulunur.</p>
      <h2>Veri sorumlusu</h2>
      ${address}
      <p>E-posta: ${mail}</p>
      <h2>Web sitesinin ziyaret edilmesi</h2>
      <p>Web sitesi GitHub Pages’te barındırılır. Bu hizmeti GitHub, Inc., 88 Colin P. Kelly Jr. St., San Francisco, CA 94107, ABD ve GitHub B.V., Prins Bernhardplein 200, 1097 JB Amsterdam, Hollanda sunar. Sayfayı açtığınızda tarayıcınız, IP adresiniz dahil teknik olarak gerekli verileri iletir. GitHub, kendi açıklamasına göre IP adresini güvenlik nedeniyle kaydeder ve saklar. Benim bu kayıtlara erişimim yoktur.</p>
      <p>Hukuki dayanak GDPR madde 6 (1) (f)’dir. Meşru menfaatim, web sitesini güvenli ve güvenilir biçimde sunmaktır. GitHub, EU-U.S. Data Privacy Framework kapsamında sertifikalıdır. Bu nedenle ABD’ye yapılan aktarımlar için Avrupa Komisyonu’nun yeterlilik kararı geçerlidir (GDPR madde 45). Saklama süresi dahil ayrıntılı bilgi ${github("GitHub’ın gizlilik bildiriminde")} yer alır.</p>
      <h2>E-posta veya telefonla iletişim</h2>
      <p>Bana yazdığınızda veya beni aradığınızda bilgilerinizi talebinizi yanıtlamak için işlerim. Konu bir kurs veya sözleşmeyse hukuki dayanak GDPR madde 6 (1) (b), diğer durumlarda talepleri yanıtlama menfaatim nedeniyle GDPR madde 6 (1) (f)’dir. Bilgilere artık ihtiyaç kalmadığında ve yasal bir saklama yükümlülüğü yoksa onları silerim.</p>
      <p>E-posta kutum Gmail’dedir. Bu hizmeti Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, İrlanda sunar.</p>
      <h2>Kaydedilen görünüm</h2>
      <p>Açık ve koyu görünüm arasında geçiş yaptığınızda tarayıcınız bu seçimi yerel depolama alanında saklar. Kayıt, siz silene kadar cihazınızda kalır ve hiçbir yere iletilmez. İstediğiniz işlev için gereklidir (TDDDG § 25 (2) no. 2).</p>
      <h2>Haklarınız</h2>
      <p>Verilerinize erişme (GDPR madde 15), verilerinizi düzelttirme (madde 16), sildirme (madde 17), verilerinizin işlenmesini kısıtlatma (madde 18) ve verilerinizi taşıma (madde 20) hakkına sahipsiniz.</p>
      <p><strong>İtiraz hakkı:</strong> GDPR madde 6 (1) (f)’ye dayanan bir işlemeye, özel durumunuzdan kaynaklanan nedenlerle her zaman itiraz edebilirsiniz (GDPR madde 21). Bana bir e-posta göndermeniz yeterlidir.</p>
      <p>Ayrıca bir veri koruma denetim makamına şikâyette bulunabilirsiniz (GDPR madde 77). Bavyera’da bu makam ${authority("Bayerisches Landesamt für Datenschutzaufsicht")}, Promenade 18, 91522 Ansbach’tır.</p>
      <p>Son güncelleme: ${date}</p>`,
  },
};
