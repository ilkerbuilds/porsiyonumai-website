export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  link?: {
    href: string;
    label: string;
  };
  answerAfterLink?: string;
}

export const HOME_FAQS: FaqItem[] = [
  {
    id: 'ucretsiz-mi',
    question: 'Uygulama ücretsiz mi?',
    answer:
      "İndirmesi ücretsiz. Ücretsiz planda her gün 1 fotoğraf, 1 yazılı ve 1 sesli analiz hakkın var. Premium'da günde 5 fotoğraf ve sınırsız yazılı ve sesli analiz; yıllık planda ilk 1 hafta ücretsiz.",
  },
  {
    id: 'dogruluk',
    question: 'Kalori değerleri ne kadar doğru?',
    answer:
      'Değerler Türk yemekleri verisi ve USDA FoodData Central kaynaklarına dayanır. Fotoğraftan yapılan tahminler yaklaşıktır; sonucu tek dokunuşla düzeltebilirsin.',
  },
  {
    id: 'sadece-turk-mu',
    question: 'Sadece Türk yemeklerini mi tanıyor?',
    answer:
      'Hayır. Türk mutfağının yanında steak, sushi, pizza gibi dünya mutfağından yemekleri de tanır.',
  },
  {
    id: 'ne-zaman-cikiyor',
    question: 'Ne zaman çıkıyor?',
    answer:
      "Çok yakında App Store'da. Erken erişim listesine katılırsan yayına girdiği gün haber veririz.",
  },
  {
    id: 'android',
    question: "Android'de var mı?",
    answer: 'Şimdilik sadece iPhone için.',
  },
];

export const ALL_FAQS: FaqItem[] = [
  ...HOME_FAQS,
  {
    id: 'fotograflar-saklaniyor-mu',
    question: 'Fotoğraflarım saklanıyor mu?',
    answer:
      'Hayır. Fotoğrafın sadece yemeği tanımak için analiz edilir ve analiz bitince saklanmaz. Uygulamaya yalnızca öğün bilgisi kaydedilir: yemeğin adı, gramı, kalorisi ve makroları.',
  },
  {
    id: 'veriler-guvende-mi',
    question: 'Verilerim güvende mi?',
    answer: 'Kişisel verilerin sadece uygulamanın çalışması için kullanılır. Ayrıntılar ',
    link: {
      href: '/gizlilik',
      label: 'gizlilik politikasında',
    },
    answerAfterLink: '.',
  },
  {
    id: 'yanlis-sonuc',
    question: 'Yanlış sonucu nasıl düzeltirim?',
    answer:
      'Sonuç ekranında yemeği ya da porsiyonu değiştirebilirsin; günlük toplamın otomatik güncellenir.',
  },
  {
    id: 'ucretsiz-deneme',
    question: 'Ücretsiz deneme nasıl çalışıyor?',
    answer:
      'Yıllık planı seçersen ilk 1 hafta ücretsiz. Deneme bitmeden iptal edersen ücret alınmaz.',
  },
  {
    id: 'abonelik-iptal',
    question: 'Aboneliği nasıl iptal ederim?',
    answer:
      'iPhone Ayarlar > Apple Kimliği > Abonelikler bölümünden istediğin zaman iptal edebilirsin.',
  },
  {
    id: 'internetsiz',
    question: 'İnternetsiz çalışır mı?',
    answer: 'Hayır, analiz için internet bağlantısı gerekir.',
  },
  {
    id: 'iletisim',
    question: 'Nasıl ulaşırım?',
    answer: 'support@porsiyonum.app adresine yazabilirsin.',
  },
];

export const WAITLIST_FOCUS_OPTIONS = [
  'Tatlı krizleri',
  'Gece atıştırmaları',
  'Porsiyon kontrolü',
  'Daha çok protein',
  'Dışarıda yemek',
] as const;

export const PAIN_POINTS = [
  {
    title: 'Tatlı krizleri',
    description: 'Gün içinde ne kadar şeker aldığını gör.',
  },
  {
    title: 'Gece atıştırmaları',
    description: 'Günün toplamını yatmadan önce kontrol et.',
  },
  {
    title: 'Porsiyon kontrolü',
    description: 'Aynı yemeğin yarım ve tam porsiyonu arasındaki farkı gör.',
  },
  {
    title: 'Daha çok protein',
    description: 'Her öğünün protein değerini takip et.',
  },
  {
    title: 'Dışarıda yemek',
    description: 'Restoranda söylediğin yemeğin kalorisini önceden öğren.',
  },
] as const;
