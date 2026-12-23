/**
 * Türkçe metinler — tüm sayfaların tek doğru kaynağı.
 * `en.ts` bu nesnenin tipini (`Dict`) izler; yeni bir metin eklendiğinde
 * TypeScript İngilizce karşılığının da eklenmesini zorunlu kılar.
 */

import type { RouteKey } from './routes';

export interface FaqItem {
  q: string;
  a: string;
  /** Cevabın altında gösterilecek isteğe bağlı bağlantı: dış adres (`href`) ya da site içi sayfa (`route`). */
  link?: { label: string; href?: string; route?: RouteKey };
}

/** Duyurular sayfasındaki tek bir duyuru. Yalnızca dolu alanlar gösterilir. */
export interface Announcement {
  /** Bağlantı çapası (/duyurular#id); iki dilde aynı kalmalı. */
  id: string;
  /**
   * Yayın tarihi, YYYY-AA-GG. Sayfada yeniden eskiye sıralanır; aynı tarihte
   * listeye en son eklenen üstte görünür. Yeni duyuruyu listenin sonuna ekleyin.
   */
  published: string;
  tag: string;
  title: string;
  /** Toplantı/etkinlik bilgileri (tarih, saat, adres). */
  /** mapQuery verilmezse "Yol tarifi" bağlantısı gösterilmez (ör. mekan henüz açıklanmadıysa). */
  details?: { date: string; time: string; venue?: string; address: string; mapQuery?: string };
  note?: string;
  agenda?: string[];
  paragraphs?: string[];
  /** Kapanış satırları: davet cümlesi, "Saygılarımızla," ve imza. */
  closing?: string[];
  /** Seçim sonuçları gibi isim–görev listeleri; her kurul ayrı başlıkla gösterilir. */
  boards?: { title: string; members: { name: string; role: string }[] }[];
  poster?: Poster;
  /** Birden fazla afiş varsa; poster ile birlikte verilirse poster önce gösterilir. */
  posters?: Poster[];
}

export interface Poster {
  src: string;
  alt: string;
  width: number;
  height: number;
}

const GOOGLE_FORM_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSdUXscqyML17OXnwAQktTBO6M0wHADs3okxPQWW-Wm9P602YA/viewform';

export const tr = {
  brand: {
    short: 'HKMED',
    full: 'Halil Kale Fen Lisesi Mezunlar Derneği',
    school: 'Halil Kale Fen Lisesi',
  },

  nav: {
    home: 'Ana Sayfa',
    about: 'Hakkımızda',
    announcements: 'Duyurular',
    map: 'Mezun Haritası',
    contact: 'İletişim',
    join: 'Katıl',
    menuToggle: 'Menüyü aç/kapat',
    language: 'Dil',
  },

  footer: {
    tagline: 'Geçmişimizin gücüyle geleceği birlikte inşa ediyoruz. Mezunlarımız dünyayı değiştiriyor.',
    pages: 'Sayfalar',
    contact: 'İletişim',
    faq: 'Sıkça Sorulan Sorular',
    bylaws: 'Dernek Tüzüğü',
    privacy: 'Gizlilik Politikası',
    rights: '© 2026 Halil Kale Fen Lisesi Mezunlar Derneği. Tüm hakları saklıdır.',
    address: ['Subaşı, Seyfi Demirsoy Sk. No:45,', '45400 Turgutlu/Manisa'],
  },

  faq: {
    anchor: 'sss',
    label: 'SSS',
    title: 'Sıkça Sorulan Sorular',
    subtitle: 'Derneğimiz ve üyelik hakkında en çok merak edilenler.',
    items: [
      {
        q: 'Derneğe kimler üye olabilir?',
        a: "Halil Kale Fen Lisesi mezunları ile okulumuzda en az bir eğitim-öğretim yılı okumuş olanlar derneğimize üye olabilir. Ayrıca Halil Kale Fen Lisesi'nde görev yapmış öğretmenlerimiz ve emekçilerimiz onursal üye olabilirler.",
      },
      {
        q: 'Üyelik başvurusu nasıl yapılır?',
        a: 'Üyelik sayfamızdan başvuru formunu indirip doldurduktan ve imzaladıktan sonra iletisim@hkmed.org adresine gönderebilirsiniz.',
        link: { label: 'Üyelik Sayfası', route: 'membership' },
      },
      {
        q: "Mezun Haritası'nda nasıl yer alabilirim?",
        a: 'Haritada yalnızca mezun bilgi formumuzu dolduran mezunlarımız gösterilmektedir. Formu doldurarak siz de haritada yerinizi alabilirsiniz.',
        link: { label: 'Mezun Bilgi Formu', href: GOOGLE_FORM_URL },
      },
      {
        q: 'Kişisel bilgilerim haritada görünür mü?',
        a: 'Hayır. KVKK kapsamında isim ve bireysel kurum bilgileri gösterilmez; yalnızca şehir bazlı istatistiksel dağılım paylaşılır.',
      },
      {
        q: 'Dernekle nasıl iletişime geçebilirim?',
        a: 'İletişim sayfamızdaki formu kullanabilir, iletisim@hkmed.org adresine e-posta gönderebilir ya da telefonla bize ulaşabilirsiniz.',
        link: { label: 'İletişim Sayfası', route: 'contact' },
      },
      {
        q: 'Etkinlik ve duyurulardan nasıl haberdar olabilirim?',
        a: 'Resmî duyurularımızı Duyurular sayfamızda yayımlıyoruz. Instagram ve LinkedIn hesaplarımızı takip ederek etkinlik ve duyurularımızı ilk siz öğrenebilirsiniz.',
        link: { label: 'Duyurular', route: 'announcements' },
      },
    ] as FaqItem[],
  },

  home: {
    hero: {
      imageAlt: 'Halil Kale Fen Lisesi',
      title: ['Halil Kale', 'Fen Lisesi', 'Mezunlar Derneği'],
      subtitle: 'Geçmişimizin gücüyle geleceği birlikte inşa ediyoruz.',
      ctaAbout: 'Hakkımızda',
      ctaContact: 'Bize Ulaşın',
    },
    stats: {
      alumni: 'Mezun',
      tradition: 'Yıllık Gelenek',
      countries: 'Ülkede Mezun',
    },
    mission: {
      label: 'Misyonumuz',
      title: 'Geleceğimizi hep birlikte inşa ediyoruz.',
      text: 'Halil Kale Fen Lisesi Mezunlar Derneği olarak misyonumuz; mezunlarımıza ne kadar büyük bir ailenin parçası olduklarını hatırlatmak ve kurumumuzun geleceğini hep birlikte inşa etmek.',
      features: ['Aidiyet', 'Güçlü Mezun Ağı', 'Kariyer Fırsatları', 'Mentörlük'],
    },
    cta: {
      title: 'Bize Katıl',
      text: 'Geleceğimizi hep birlikte inşa edelim.',
    },
  },

  about: {
    hero: {
      label: 'Hakkımızda',
      title: ['Halil Kale Fen Lisesi', 'Mezunlar Derneği'],
      cardLabel: "1996'dan Bugüne",
      cardTitle: '30 Yıllık Başarı ve Bağ',
      cardText: "Manisa'nın ilk Fen Lisesi olarak kurulan okulumuzun değerli mezunları olarak, aramızdaki bağı güçlendirmek ve geleceğe birlikte yürümek için bir aradayız.",
      statAlumni: '1500+ Mezun',
      statCountries: '20+ Ülke',
    },
    mission: {
      title: 'Misyonumuz',
      text: 'Halil Kale Fen Lisesi mezunlarına ne kadar büyük bir ailenin parçası olduklarını hatırlatmak ve kurumumuzun geleceğini hep birlikte inşa etmek.',
    },
    vision: {
      title: 'Vizyonumuz',
      text: 'Halil Kale Fen Liselilerin kariyer ve kişisel gelişimine katkı sağlayan, toplum için değer üreten geniş ve dayanışmacı bir mezun ağı oluşturmak.',
    },
    history: {
      label: 'Tarihçemiz',
      titlePre: 'Halil Kale ',
      titleHighlight: 'Fen Lisesi',
      text: 'İlçe bazında ilk Fen Lisesi olma özelliğini taşıyan Halil Kale Fen Lisesi, Turgutlulu hayırsever Halil Kale tarafından yaptırılarak Millî Eğitim Bakanlığına bağışlanmış ve 1996–1997 eğitim-öğretim yılında hizmete açılmıştır.',
    },
    campus: {
      title: 'Okul Kampüsü ve Sosyal Yaşam',
      p1: 'Kurumumuzun eğitim anlayışını yansıtan okul kampüsü; bir pansiyon binası, bir idare binası ve bir konferans salonu binası olmak üzere toplam üç yapıdan oluşmaktadır.',
      p2: 'Temiz, güvenli ve düzenli yaşam alanlarının yanı sıra; fizik, kimya ve biyoloji dersleri için donatılmış laboratuvarlar, okulumuzun eğitim kalitesini destekleyen önemli imkânlar arasında yer almaktadır. Ayrıca okul bahçesinde bulunan bir basketbol, bir voleybol ve bir halı saha, öğrencilerin ders dışı zamanlarını verimli ve sosyal bir şekilde değerlendirebilmelerine olanak sağlamaktadır.',
    },
    photos: [
      { alt: 'Halil Kale Fen Lisesi ana binasının ön cephesi' },
      { alt: 'Ana bina ve okul girişinin yakın plan görünümü' },
      { alt: 'Okul binasının giriş merdivenleri, bahçe yolu ve bayrak direği' },
      { alt: 'Halı sahanın arkasında yer alan erkek öğrenci pansiyonu binası' },
      { alt: 'Okul bahçesindeki halı saha' },
      { alt: 'Okul bahçesi, basketbol potası ve bayrak direği' },
    ],
    board: {
      title: 'Yönetim Kurulu',
      linkedin: 'LinkedIn',
      roles: {
        president: 'Başkan',
        vicePresident: 'Başkan Vekili',
        secretary: 'Genel Sekreter',
        boardMember: 'Yönetim Kurulu Üyesi',
      },
    },
  },

  map: {
    hero: {
      titlePre: 'Mezun ',
      titleHighlight: 'Haritası',
      text: 'Halil Kale Fen Lisesi mezunlarının dünya genelindeki şehir bazlı dağılımı ve çalıştıkları sektörler.',
    },
    searchPlaceholder: 'Ülke veya şehir ara...',
    cityCount: (n: number) => `${n} şehir`,
    alumniCount: (n: number) => `${n} mezun`,
    alumni: 'Mezun',
    sectors: 'Sektörler',
    kvkk1: 'KVKK kapsamında mezunlarımızın isim ve bireysel kurum bilgileri gösterilmeden yalnızca istatistiksel dağılım paylaşılmaktadır.',
    kvkk2: 'Haritada yalnızca mezun bilgi formumuzu dolduran mezunlarımız gösterilmektedir.',
    // Veri dosyasındaki Türkçe adlar anahtar; bu dilde gösterilecek ad değer.
    countryNames: {} as Record<string, string>,
    sectorNames: {} as Record<string, string>,
  },

  contact: {
    hero: {
      label: 'İletişim',
      title: 'Bize Ulaşın',
      text: 'Üyelik ve sponsorluk ile ilgili tüm sorularınız için buradayız. Formu doldurun veya doğrudan e-posta ve telefonla iletişime geçin.',
    },
    info: {
      label: 'İletişim Bilgileri',
      titlePre: 'Bize ',
      titleHighlight: 'Ulaşın',
      text: 'Aşağıdaki iletişim bilgilerinden veya formu doldurarak bizimle iletişime geçebilirsiniz.',
      address: 'Adres',
      addressLines: ['Subaşı, Seyfi Demirsoy Sk. No:45', '45400 Turgutlu/Manisa'],
      phone: 'Telefon',
      email: 'E-posta',
      mapTitle: 'Halil Kale Fen Lisesi Konum',
    },
    form: {
      title: 'Mesaj Gönder',
      subtitle: 'Tüm alanları doldurun, en kısa sürede dönüş yapacağız.',
      name: 'Ad Soyad',
      namePlaceholder: 'Adınız Soyadınız',
      email: 'E-posta',
      emailPlaceholder: 'ornek@email.com',
      subject: 'Konu',
      subjectPlaceholder: 'Bir konu seçin...',
      subjects: ['Etkinlik Hakkında Bilgi', 'Üyelik Başvurusu', 'Sponsorluk Teklifi', 'Mezun Kaydı', 'Basın & Medya', 'Diğer'],
      message: 'Mesaj',
      messagePlaceholder: 'Mesajınızı buraya yazın...',
      error: 'Bir hata oluştu. Lütfen tekrar deneyin.',
      sending: 'Gönderiliyor...',
      submit: 'Mesajı Gönder',
      successTitle: 'Mesajınız İletildi!',
      successText: 'En kısa sürede sizinle iletişime geçeceğiz.',
    },
  },

  announcements: {
    hero: {
      title: 'Duyurular',
      text: 'Derneğimize ilişkin güncel duyurular, toplantı çağrıları ve etkinlikler.',
    },
    labels: {
      date: 'Tarih',
      time: 'Saat',
      address: 'Adres',
      agenda: 'Gündem',
      published: 'Yayın tarihi',
      directions: 'Yol tarifi',
      posterOpen: 'Afişi tam boyutta aç',
    },
    empty: 'Şu anda yayımlanmış bir duyuru bulunmuyor.',
    items: [
      {
        id: 'genel-kurul-2026',
        published: '2026-11-11',
        tag: 'Genel Kurul',
        title: '1. Olağan Genel Kurul Toplantısı',
        details: {
          date: '28.11.2026 Cumartesi',
          time: '17.00',
          address: 'Cihannüma, Barbaros Bulvarı No.55A Beşiktaş/İstanbul',
          mapQuery: 'Cihannüma, Barbaros Bulvarı No:55A, Beşiktaş, İstanbul',
        },
        note: '*Çoğunluk sağlanamaması halinde ikinci toplantı 05.12.2026 tarihinde aynı yer, saat ve gündemle toplanacaktır.',
        agenda: [
          'Açılış ve Yoklama',
          'Divan Başkanlığı Seçimi',
          'Dernek Organlarının Seçimi',
          'Dilek ve Temenniler',
          'Kapanış',
        ],
        closing: ['Tüm üyelerimiz davetlidir.', 'Saygılarımızla,', 'Halil Kale Fen Lisesi Mezunlar Derneği'],
        poster: {
          src: '/images/duyurular/genel-kurul-2026.jpg',
          alt: '1. Olağan Genel Kurul afişi: 28 Kasım 2026 Cumartesi, saat 17.00, Beşiktaş/İstanbul',
          width: 1122,
          height: 1402,
        },
      },
      {
        id: 'istanbul-bulusma-2026',
        published: '2026-11-11',
        tag: 'Buluşma',
        title: "İstanbul'da Buluşuyoruz",
        details: {
          date: '28.11.2026 Cumartesi',
          time: '19.00',
          venue: 'MissisiPi Pub Beşiktaş',
          address: 'Cihannüma, Barbaros Bulvarı No.55A Beşiktaş/İstanbul',
          mapQuery: 'MissisiPi Pub, Barbaros Bulvarı No:55A, Beşiktaş, İstanbul',
        },
        paragraphs: [
          "28 Kasım'da MissisiPi Pub'da buluşuyoruz.",
          'Müsait olan bütün mezunlarımızı buluşmamıza bekliyoruz.',
        ],
        poster: {
          src: '/images/duyurular/istanbul-bulusma-2026.jpg',
          alt: "İstanbul'da Buluşuyoruz afişi: 28 Kasım 2026 Cumartesi, saat 19.00, MissisiPi Pub Beşiktaş",
          width: 1280,
          height: 1600,
        },
      },
      {
        id: 'secim-sonuclari-2026',
        published: '2026-11-28',
        tag: 'Genel Kurul',
        title: 'Dernek Organlarımız Seçildi',
        paragraphs: [
          '28.11.2026 tarihinde gerçekleştirilen 1. Olağan Genel Kurulumuzda dernek organlarımızın seçimi yapılmıştır.',
          'Seçilen üyelerimize yeni dönemde başarılar dileriz.',
        ],
        boards: [
          {
            title: 'Yönetim Kurulu',
            members: [
              { name: 'M. Haktan Badalı', role: 'Başkan' },
              { name: 'Arif Burhan Kahya', role: 'Başkan Vekili' },
              { name: 'Oğuzhan Yazar', role: 'Başkan Vekili' },
              { name: 'Mustafa Sayar', role: 'Genel Sekreter' },
              { name: 'Mustafa Çil', role: 'Yönetim Kurulu Üyesi' },
            ],
          },
          {
            title: 'Denetim Kurulu',
            members: [
              { name: 'Fatih Atila', role: 'Denetim Kurulu Başkanı' },
              { name: 'Kılıç Ali Kalenderoğlu', role: 'Denetim Kurulu Üyesi' },
              { name: 'Burak Atlı', role: 'Denetim Kurulu Üyesi' },
            ],
          },
        ],
        posters: [
          {
            src: '/images/duyurular/yonetim-kurulu-2026.jpg',
            alt: 'Yönetim Kurulumuz afişi: M. Haktan Badalı (Başkan), Arif Burhan Kahya ve Oğuzhan Yazar (Başkan Vekili), Mustafa Sayar (Genel Sekreter), Mustafa Çil (Yönetim Kurulu Üyesi)',
            width: 1280,
            height: 1600,
          },
          {
            src: '/images/duyurular/denetim-kurulu-2026.jpg',
            alt: 'Denetim Kurulumuz afişi: Fatih Atila (Denetim Kurulu Başkanı), Kılıç Ali Kalenderoğlu ve Burak Atlı (Denetim Kurulu Üyesi)',
            width: 1280,
            height: 1600,
          },
        ],
      },
      {
        id: 'izmir-bulusma-2026',
        published: '2026-12-07',
        tag: 'Buluşma',
        title: "İzmir'de Buluşuyoruz",
        details: {
          date: '12.12.2026 Cumartesi',
          time: '19.00',
          address: 'İzmir',
        },
        paragraphs: [
          "12 Aralık Cumartesi günü saat 19.00'da İzmir'de keyifli bir mezun buluşmasında bir araya geliyoruz.",
          'Müsait olan tüm mezunlarımızı aramızda görmek isteriz.',
        ],
        note: '*Mekan bilgisi WhatsApp gruplarımızdan paylaşılacaktır.',
        poster: {
          src: '/images/duyurular/izmir-bulusma-2026.jpg',
          alt: "İzmir'de Buluşuyoruz afişi: 12 Aralık 2026 Cumartesi, saat 19.00, İzmir",
          width: 1638,
          height: 2048,
        },
      },
    ] as Announcement[],
  },

  membership: {
    hero: {
      label: 'Üyelik',
      title: 'Üye Ol',
      text: 'Derneğimize üye olmak için aşağıdaki adımları izleyin.',
    },
    download: 'Üyelik Formunu İndir',
    // E-posta adresi iki parçanın arasına bağlantı olarak yerleştirilir.
    sendPre: 'Üyelik formunu doldurup imzaladıktan sonra ',
    sendPost: ' adresine gönderebilirsiniz.',
    notes: [
      'Ekteki aydınlatma metnini göndermenize gerek yok, ıslak imzalı üyelik formu yeterli olacaktır.',
      'İmzalı belgenin aslını saklamanızı rica ederiz.',
    ],
  },

  join: {
    hero: {
      label: 'Katıl',
      title: 'Bize Katıl',
      text: 'Derneğimize üye olabilir ya da Kariyer Mentörlüğü Programımıza mentör veya menti olarak başvurabilirsiniz.',
    },
    options: {
      membership: {
        title: 'Üye Ol',
        text: 'Derneğimize üye olarak mezun ağımızın bir parçası olun.',
        button: 'Üyelik Sayfasına Git',
      },
      mentor: {
        title: 'Mentör Ol',
        text: 'Deneyimlerinizi paylaşın, genç mezunlarımızın kariyer yolculuğuna rehberlik edin.',
        button: 'Mentör Başvurusu',
      },
      mentee: {
        title: 'Menti Ol',
        text: 'Alanında deneyimli mezunlarımızdan kariyerinizle ilgili destek alın.',
        button: 'Menti Başvurusu',
      },
    },
    program: {
      title: 'Kariyer Mentörlüğü Programı',
      items: [
        {
          q: 'Kariyer Mentörlüğü Programı nedir?',
          a: [
            'Kariyer Mentörlüğü Programı, Halil Kale Fen Lisesi mezunlarını mentör ve menti olarak bir araya getiren, ücretsiz ve gönüllülük esasına dayalı bir programdır. Program, mezunlar arasındaki iletişimi güçlendirmeyi, farklı dönemlerden mezunların etkileşimini artırmayı ve kalıcı bir dayanışma ağı oluşturmayı amaçlar.',
            'Eşleştirmede mentinin çalışmak istediği alan ile mentörün çalıştığı sektör esas alınır. Böylece her menti, hedeflediği alanda deneyim kazanmış bir mezunla tanışır.',
            'Görüşmelerde bölüm ve uzmanlık seçimi, staj, ilk iş, yüksek lisans ve kariyer planlaması gibi konularda deneyim paylaşılır.',
          ],
        },
        {
          q: 'Kurallar',
          a: [
            'Program yalnızca Halil Kale Fen Lisesi mezunlarına açıktır.',
            'Program 1 yıllık dönemler hâlinde yürür. Katılımcılar bu süre boyunca en az 5 görüşme yapmayı kabul eder.',
            'Katılım ücretsizdir ve gönüllülük esasına dayanır. Mentör hiçbir karşılık talep etmez.',
            'İlk görüşme, eşleşmeden sonraki 1 ay içinde yapılır. Bu görüşmede taraflar hedefi, görüşme sıklığını ve iletişim kanalını birlikte belirler.',
            'Programdan ayrılma veya mentör/menti değişikliği gibi talepleriniz için bize ulaşabilirsiniz.',
          ],
        },
      ],
    },
    form: {
      titles: { mentor: 'Mentör Başvuru Formu', mentee: 'Menti Başvuru Formu' },
      subtitle: 'Kariyer Mentörlüğü Programı',
      firstName: 'Ad',
      lastName: 'Soyad',
      phone: 'Telefon',
      phonePlaceholder: '05XX XXX XX XX',
      phoneInvalid: 'Lütfen geçerli bir telefon numarası girin.',
      email: 'E-posta',
      emailPlaceholder: 'ornek@eposta.com',
      gradYear: 'HKFL Mezuniyet Yılı',
      gradYearPlaceholder: 'Seçiniz',
      university: 'Üniversite',
      universityPlaceholder: 'Üniversiteniz',
      department: 'Bölüm',
      departmentPlaceholder: 'Bölümünüz',
      city: 'Yaşadığınız Şehir',
      cityPlaceholder: 'Örn. İzmir',
      classYear: 'Sınıf',
      classYearPlaceholder: 'Seçiniz',
      /** Sıra KatilClient'taki CLASS_YEARS ile aynı olmalı. */
      classYearOptions: ['Hazırlık', '1. Sınıf', '2. Sınıf', '3. Sınıf', '4. Sınıf', '5. Sınıf', '6. Sınıf', 'Mezun'],
      sector: 'Çalıştığınız Sektör',
      sectorPlaceholder: 'Örn. Yazılım, Sağlık, Finans',
      linkedin: 'LinkedIn Profil Adresi',
      optional: '(isteğe bağlı)',
      linkedinPlaceholder: 'linkedin.com/in/kullaniciadi',
      linkedinInvalid: 'Lütfen geçerli bir LinkedIn profil adresi girin.',
      lastQuestion: {
        mentor: 'Eşleştiğiniz mentiye neler katabilirsiniz?',
        mentee: 'Programdan beklentileriniz nelerdir?',
      },
      lastQuestionPlaceholder: {
        mentor: 'Deneyimleriniz, uzmanlık alanlarınız ve sunabileceğiniz destek…',
        mentee: 'Hangi konularda destek almak istediğinizi kısaca anlatın…',
      },
      kvkkTitle: 'Kişisel Verilerin Korunması',
      kvkkHint: 'Başvurmadan önce lütfen Aydınlatma Metni ve Açık Rıza Beyanını okuyun.',
      kvkkShow: 'Aydınlatma Metni ve Açık Rıza Beyanını Görüntüle',
      kvkkHide: 'Metni Gizle',
      consent: 'Kariyer Mentörlüğü Programı Aydınlatma Metni’ni ve Açık Rıza Beyanı’nı okudum ve anladım; kişisel verilerimin beyanda belirtilen kapsamda işlenmesine ve paylaşılmasına açık rıza veriyorum.',
      required: 'Zorunlu alan',
      submit: 'Gönder',
      sending: 'Gönderiliyor...',
      successTitle: 'Başvurunuz alındı!',
      successText: 'İlginiz için teşekkür ederiz. Eşleştirme süreci hakkında sizinle iletişime geçeceğiz.',
      newApplication: 'Yeni Başvuru',
      error: 'Başvurunuz gönderilemedi. Lütfen daha sonra tekrar deneyin.',
      langNote: '',
    },
  },

  privacy: {
    label: 'Gizlilik ve Politikalar',
    title: 'Gizlilik Politikası',
    text: 'Halil Kale Fen Lisesi Mezunlar Derneği olarak ziyaretçilerimizin gizliliğine önem veriyoruz.',
    sections: [
      {
        title: 'Bilgilendirme ve Trafik Verileri',
        paragraphs: [
          'Bu internet sitesi yalnızca bilgilendirme ve tanıtım amacıyla kullanılmaktadır. İnternet sitesini ziyaret etmeniz sırasında kullanılan teknik sistemler nedeniyle oluşabilecek standart sunucu kayıtları ve trafik verileri, sitenin güvenliğinin sağlanması ve teknik sorunların giderilmesi amacıyla işlenebilir.',
          'Bu veriler üçüncü kişilerle paylaşılmaz ve yalnızca yasal yükümlülüklerin gerektirdiği hâllerde yetkili mercilere açıklanabilir.',
        ],
      },
      {
        title: 'Fikri Mülkiyet ve İçerik Kullanımı',
        paragraphs: [
          "İnternet sitesinde yer alan metinler, görseller, logo ve diğer içerikler Halil Kale Fen Lisesi Mezunlar Derneği'ne aittir veya kullanım hakkı alınmıştır. Bu içeriklerin izinsiz kullanılması, çoğaltılması veya dağıtılması hukuki sorumluluk doğurabilir.",
        ],
      },
      {
        title: 'Politika Güncellemeleri',
        paragraphs: [
          "Derneğimiz, gerekli gördüğü hâllerde bu Gizlilik Politikası'nda değişiklik yapma hakkını saklı tutar. Güncel politika metni internet sitesi üzerinden yayımlanır.",
        ],
      },
    ],
  },

  notFound: {
    title: 'Sayfa Bulunamadı',
    text: 'Aradığınız sayfa mevcut değil veya taşınmış olabilir.',
    home: 'Ana Sayfa',
    back: 'Geri Dön',
  },
};

export type Dict = typeof tr;
