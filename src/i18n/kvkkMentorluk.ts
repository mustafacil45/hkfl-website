/**
 * Kariyer Mentörlüğü Programı — KVKK Aydınlatma Metni ve Açık Rıza Beyanı.
 * Hukuki metin olduğu için yalnızca Türkçe tutulur ve her iki dilde de bu
 * hâliyle gösterilir. Kaynak: HKMED_KVKK_Kariyer_Mentorlugu_Aydinlatma_Metni_ve_Acik_Riza_3.pdf (son hâli)
 * Metinde değişiklik yalnızca dernek onayıyla yapılmalıdır.
 */

export interface KvkkSection {
  title?: string;
  paragraphs?: string[];
  /** `term` verilirse madde başında kalın yazılır (ör. "Kimlik bilgisi:"). */
  list?: { term?: string; text: string }[];
  /** Listeden sonra gelen paragraflar. */
  after?: string[];
}

export const kvkkAydinlatma = {
  heading: [
    'HALİL KALE FEN LİSESİ MEZUNLAR DERNEĞİ',
    'KARİYER MENTÖRLÜĞÜ PROGRAMI',
    'KİŞİSEL VERİLERİN KORUNMASI AYDINLATMA METNİ',
    '(“Aydınlatma Metni”)',
  ],
  intro:
    'Halil Kale Fen Lisesi Mezunlar Derneği (“Dernek”) olarak, veri sorumlusu sıfatıyla, kişisel verilerinizin güvenliğine önem veriyoruz. 6698 sayılı Kişisel Verilerin Korunması Kanunu (“KVKK”) uyarınca, Dernek tarafından yürütülen Kariyer Mentörlüğü Programı (“Program”) kapsamında mentör veya menti olarak katılım sağlayan kişilerin kişisel verilerinin hangi amaçlarla işlendiğine, kimlere aktarılabileceğine ve kişisel verilerinize ilişkin haklarınıza dair açıklamaları işbu Aydınlatma Metni’nde bulabilirsiniz.',
  sections: [
    {
      title: '1. İşlenen Kişisel Veriler ve Toplanma Yöntemi',
      paragraphs: [
        'Program kapsamında yalnızca aşağıdaki kişisel verileriniz işlenmektedir. Kişisel verileriniz, Program başvuru formu aracılığıyla, fiziki ve/veya elektronik ortamda tarafınızca doğrudan sunulması suretiyle elde edilmektedir.',
      ],
      list: [
        { term: 'Kimlik bilgisi:', text: 'Ad soyad.' },
        { term: 'İletişim bilgileri:', text: 'Telefon numarası, e-posta adresi, yaşanılan şehir bilgisi.' },
        { term: 'Eğitim bilgileri:', text: 'Öğrenim görülen veya mezun olunan üniversite ve bölüm bilgisi; menti olarak başvuranlar için ayrıca sınıf bilgisi (hazırlık, 1, 2, 3, 4, 5, 6. sınıf veya mezun).' },
        { term: 'Mesleki bilgi:', text: 'Mentör olarak başvuranlar için çalışılan sektör bilgisi.' },
        { term: 'Profil bilgisi:', text: 'Mentör olarak başvuranlar için, isteğe bağlı olarak, LinkedIn profil adresi.' },
      ],
      after: [
        'LinkedIn profil adresinin paylaşılması isteğe bağlıdır; paylaşılmaması başvurunuzun değerlendirilmesini etkilemez. Program kapsamında yukarıda sayılanlar dışında herhangi bir kişisel veri ve özel nitelikli kişisel veri talep edilmemektedir.',
      ],
    },
    {
      title: '2. Kişisel Verilerin İşlenme Amaçları',
      paragraphs: ['Kişisel verileriniz Dernek tarafından aşağıdaki amaçlarla işlenmektedir:'],
      list: [
        { text: 'Program’a katılım başvurunuzun alınması ve değerlendirilmesi,' },
        { text: 'Üniversite, bölüm, sınıf, sektör ve yaşanılan şehir bilgileriniz dikkate alınarak mentör ve menti eşleştirmesinin yapılması,' },
        { text: 'Eşleştirilen mentör ve menti arasındaki iletişimin sağlanması,' },
        { text: 'Program kapsamındaki görüşme, toplantı ve etkinliklerin planlanması ve organizasyonu,' },
        { text: 'Program’a ilişkin bilgilendirme ve duyuruların yapılması,' },
        { text: 'Program’ın yürütülmesi, takibi ve geliştirilmesi,' },
        { text: 'Hukuken yetkili kurum ve kuruluşlara bilgi verilmesi, hukuk işlerinin takibi ve gereken durumlarda savunma hakkımızın kullanılması.' },
      ],
    },
    {
      title: '3. Hukuki Sebep',
      paragraphs: [
        'Yukarıda belirtilen kişisel verileriniz, yukarıda belirtilen amaçlarla KVKK m. 5/2 kapsamında “bir sözleşmenin kurulması veya ifasıyla doğrudan doğruya ilgili olması kaydıyla, sözleşmenin taraflarına ait kişisel verilerin işlenmesinin gerekli olması”, “hukuki yükümlülüğümüzün yerine getirilmesi” ve “ilgili kişinin temel hak ve özgürlüklerine zarar vermemek kaydıyla meşru menfaatimiz için veri işlenmesinin zorunlu olması” hukuki sebeplerine dayanılarak işlenmekte; aynı hukuki sebeplerin yanı sıra “bir hakkın tesisi, kullanılması veya korunması” hukuki sebebine dayanılarak KVKK m. 8 kapsamında aktarılabilmektedir.',
      ],
    },
    {
      title: '4. Kişisel Verilerin Aktarılması',
      paragraphs: [
        'Yukarıda belirtilen kişisel verileriniz, mentör ve menti eşleştirmesinin yapılması ve eşleştirilen taraflar arasındaki iletişimin sağlanması amacıyla, Program kapsamında eşleştirildiğiniz mentör veya menti ile paylaşılabilmektedir.',
        'Yukarıda belirtilen kişisel verileriniz, faaliyetlerin yürürlükteki mevzuata uygun yürütülmesi, hukuken yetkili kurum ve kuruluşlara bilgi verilmesi, hukuk işlerinin takibi ve gereken durumlarda savunma hakkımızın kullanılması amaçlarıyla mahkemeler ve icra daireleri dahil hukuken yetkili kamu kurum ve kuruluşlarına ve hukuken yetkili özel kişilere aktarılabilmektedir.',
        'Yukarıda belirtilen kişisel verileriniz, Program’ın yürütülebilmesi için saklama faaliyetlerinin yürütülmesi ve teknik altyapı hizmeti alınması amaçlarıyla bu alanlarda faaliyet gösteren altyapı sağlayıcısı tedarikçilerimize aktarılabilmektedir. Program başvuru formu, Google LLC tarafından sunulan Google Forms hizmeti üzerinden toplanmakta olup başvuru verileriniz bu hizmetin yurt dışında bulunan sunucularında saklanmaktadır. Bu aktarım, KVKK m. 9’da öngörülen uygun güvenceler sağlanarak gerçekleştirilmektedir.',
      ],
    },
    {
      title: '5. İlgili Kişi Olarak Haklarınız (KVKK madde 11)',
      paragraphs: ['KVKK’nın “ilgili kişinin haklarını düzenleyen” 11’inci maddesi kapsamında, ilgili kişiler:'],
      list: [
        { text: 'Kişisel veri işlenip işlenmediğini öğrenme,' },
        { text: 'Kişisel verileri işlenmişse buna ilişkin bilgi talep etme,' },
        { text: 'Kişisel verilerin işlenme amacını ve bunların amacına uygun kullanılıp kullanılmadığını öğrenme,' },
        { text: 'Yurt içinde veya yurt dışında kişisel verilerin aktarıldığı üçüncü kişileri bilme,' },
        { text: 'Kişisel verilerin eksik veya yanlış işlenmiş olması hâlinde bunların düzeltilmesini isteme ve bu kapsamda yapılan işlemin kişisel verilerin aktarıldığı üçüncü kişilere bildirilmesini isteme,' },
        { text: 'Kanun ve ilgili diğer kanun hükümlerine uygun olarak işlenmiş olmasına rağmen, işlenmesini gerektiren sebeplerin ortadan kalkması hâlinde kişisel verilerin silinmesini veya yok edilmesini isteme ve bu kapsamda yapılan işlemin kişisel verilerin aktarıldığı üçüncü kişilere bildirilmesini isteme,' },
        { text: 'İşlenen verilerin münhasıran otomatik sistemler vasıtasıyla analiz edilmesi suretiyle kişinin kendisi aleyhine bir sonucun ortaya çıkmasına itiraz etme,' },
        { text: 'Kişisel verilerin Kanun’a aykırı olarak işlenmesi sebebiyle zarara uğraması hâlinde zararın giderilmesini talep etme,' },
      ],
      after: [
        'haklarına sahiptir. Bu kapsamdaki taleplerinizi, Veri Sorumlusuna Başvuru Usul ve Esasları Hakkında Tebliğ’e göre Dernek’e daha önce bildirmiş ve kayıtlarımızda bulunan e-posta adresinizi kullanmak suretiyle veya güvenli elektronik imza veya mobil imzanızı kullanarak iletisim@hkmed.org e-posta adresi üzerinden veya fiziki olarak; şahsen ya da noter vasıtasıyla Dernek adresine tebligat göndererek iletebilirsiniz.',
      ],
    },
  ] as KvkkSection[],
  signature: 'Halil Kale Fen Lisesi Mezunlar Derneği',
  contact: [
    { term: 'Adres:', text: 'Avşar Mah. Avşar Cad. No: 1382/1 Turgutlu / Manisa' },
    { term: 'UETS adresi:', text: '25878-44563-74728' },
  ],
};

export const kvkkAcikRiza = {
  heading: 'AÇIK RIZA BEYANI',
  paragraphs: [
    'Halil Kale Fen Lisesi Mezunlar Derneği tarafından tarafıma sunulan Kariyer Mentörlüğü Programı Kişisel Verilerin Korunması Aydınlatma Metni’ni okudum ve anladım.',
    'Bu kapsamda; ad soyad, telefon numarası, e-posta adresi, yaşadığım şehir, üniversite, bölüm ve (menti olarak katılıyorsam) sınıf bilgilerimin; mentör olarak katılıyorsam ayrıca çalıştığım sektör ve paylaşmışsam LinkedIn profil adresimin, mentör ve menti eşleştirmesinin yapılması ve eşleştirilen taraflar arasındaki iletişimin sağlanması amacıyla Program kapsamında eşleştirildiğim mentör veya menti ile paylaşılmasına ve Program’a ilişkin bilgilendirme ve duyuruların telefon ve e-posta yoluyla tarafıma iletilmesine, herhangi bir baskı altında kalmaksızın özgür irademle açık rıza veriyorum.',
    'Açık rızamı dilediğim zaman, Aydınlatma Metni’nde belirtilen başvuru yöntemleriyle geri alabileceğimi; geri almanın, geri alma tarihinden önce gerçekleştirilen işlemleri etkilemeyeceğini biliyorum.',
  ],
};
