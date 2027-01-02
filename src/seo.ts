import {
  APP_STORE_URL,
  ASSET_PATHS,
  LAUNCHED,
  SITE_NAME,
  SITE_URL,
  SOCIAL_LINKS,
  SUPPORT_EMAIL,
} from './config';
import { ALL_FAQS, HOME_FAQS, type FaqItem } from './data/faqs';
import {
  FOOD_IMAGES_BY_SLUG,
  getPublishedFoodBySlug,
  PUBLISHED_FOODS,
  type FoodRecord,
} from './data/foods';

export interface RouteMeta {
  title: string;
  description: string;
  canonical: string;
  ogType: 'website' | 'article';
  ogImage: string;
  jsonLd: Record<string, unknown>[];
  noindex?: boolean;
}

function buildFaqText(item: FaqItem): string {
  if (item.link) {
    return `${item.answer}${item.link.label}${item.answerAfterLink || ''}`;
  }
  return item.answer;
}

function breadcrumbSchema(items: Array<{ name: string; path: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${SITE_URL}${item.path === '/' ? '/' : item.path}`,
    })),
  };
}

function faqSchema(items: FaqItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: buildFaqText(item),
      },
    })),
  };
}

function foodFaqItems(food: FoodRecord): FaqItem[] {
  const lower = food.ad.toLocaleLowerCase('tr-TR');
  return [
    {
      id: `${food.slug}-kac-kalori`,
      question: `${food.porsiyon_etiketi} ${lower} kaç kalori?`,
      answer: `${food.porsiyon_etiketi} (${food.porsiyon_g} g) ${lower} yaklaşık ${food.kcal} kaloridir.`,
    },
    {
      id: `${food.slug}-diyet`,
      question: `${food.ad} diyette yenir mi?`,
      answer: `Dengeli bir günlük beslenme düzeninde porsiyon kontrolüyle yer alabilir. Kişisel hedefin için bir uzmana danışman en doğrusu.`,
    },
    {
      id: `${food.slug}-protein`,
      question: `${food.ad} ne kadar protein içerir?`,
      answer: `${food.porsiyon_etiketi} ${lower} yaklaşık ${food.protein_g} g protein, ${food.karbonhidrat_g} g karbonhidrat ve ${food.yag_g} g yağ içerir.`,
    },
  ];
}

export function getFoodFaqs(food: FoodRecord): FaqItem[] {
  return foodFaqItems(food);
}

export function getStaticRoutes(): string[] {
  const baseRoutes = [
    '/',
    '/sss',
    '/nasil-hesapliyoruz',
    '/kalori',
    '/abonelik',
    '/privacy',
    '/gizlilik',
    '/kosullar',
  ];
  const foodRoutes = PUBLISHED_FOODS.map((food) => `/kalori/${food.slug}`);
  return [...baseRoutes, ...foodRoutes];
}

export function getRouteMeta(pathname: string): RouteMeta {
  const clean = pathname === '/' ? '/' : pathname.replace(/\/$/, '');

  if (clean === '/') {
    const mobileApp: Record<string, unknown> = {
      '@context': 'https://schema.org',
      '@type': 'MobileApplication',
      name: SITE_NAME,
      operatingSystem: 'iOS',
      applicationCategory: 'HealthApplication',
      inLanguage: 'tr',
      url: `${SITE_URL}/`,
      description:
        "Yemeğinin fotoğrafını çek, kalori, protein, karbonhidrat ve yağını saniyeler içinde öğren. Mercimek çorbasından dallas steak'e, Türk ve dünya mutfağını tanır.",
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'TRY',
      },
    };
    if (LAUNCHED && APP_STORE_URL) {
      mobileApp.downloadUrl = APP_STORE_URL;
      mobileApp.installUrl = APP_STORE_URL;
    }

    return {
      title: 'Porsiyonum AI | Fotoğraftan Kalori Hesaplama Uygulaması',
      description:
        "Yemeğinin fotoğrafını çek, kalori, protein, karbonhidrat ve yağını saniyeler içinde öğren. Mercimek çorbasından dallas steak'e, Türk ve dünya mutfağını tanır.",
      canonical: `${SITE_URL}/`,
      ogType: 'website',
      ogImage: ASSET_PATHS.ogImage,
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'Organization',
          name: SITE_NAME,
          url: `${SITE_URL}/`,
          logo: `${SITE_URL}${ASSET_PATHS.favicon512}`,
          email: SUPPORT_EMAIL,
          sameAs: [SOCIAL_LINKS.instagram, SOCIAL_LINKS.linkedin],
        },
        mobileApp,
        faqSchema(HOME_FAQS),
        breadcrumbSchema([{ name: 'Ana sayfa', path: '/' }]),
      ],
    };
  }

  if (clean === '/sss') {
    return {
      title: 'Sıkça Sorulan Sorular | Porsiyonum AI',
      description:
        'Porsiyonum AI hakkında sıkça sorulan sorular: ücretsiz kullanım, fotoğraf gizliliği, kalori hesaplama doğruluğu, deneme süresi ve abonelik iptali.',
      canonical: `${SITE_URL}/sss`,
      ogType: 'website',
      ogImage: ASSET_PATHS.ogImage,
      jsonLd: [
        faqSchema(ALL_FAQS),
        breadcrumbSchema([
          { name: 'Ana sayfa', path: '/' },
          { name: 'Sıkça sorulan sorular', path: '/sss' },
        ]),
      ],
    };
  }

  if (clean === '/nasil-hesapliyoruz') {
    return {
      title: 'Kaloriyi Nasıl Hesaplıyoruz? | Porsiyonum AI',
      description:
        'Porsiyonum AI fotoğraftan yemeği ve porsiyonu nasıl tahmin eder? Türk yemekleri verisi, USDA FoodData Central kaynakları ve gizlilik ilkeleri.',
      canonical: `${SITE_URL}/nasil-hesapliyoruz`,
      ogType: 'article',
      ogImage: ASSET_PATHS.ogImage,
      jsonLd: [
        breadcrumbSchema([
          { name: 'Ana sayfa', path: '/' },
          { name: 'Nasıl hesaplıyoruz?', path: '/nasil-hesapliyoruz' },
        ]),
      ],
    };
  }

  if (clean === '/kalori') {
    return {
      title: 'Yemek Kalori Rehberi: Türk ve Dünya Mutfağı | Porsiyonum AI',
      description:
        'Mercimek çorbasından lahmacuna, dallas steak’ten sushiye Türk ve dünya mutfağı yemeklerinin porsiyon ve kalori rehberi.',
      canonical: `${SITE_URL}/kalori`,
      ogType: 'website',
      ogImage: ASSET_PATHS.ogImage,
      jsonLd: [
        breadcrumbSchema([
          { name: 'Ana sayfa', path: '/' },
          { name: 'Kalori rehberi', path: '/kalori' },
        ]),
      ],
    };
  }

  if (clean.startsWith('/kalori/')) {
    const slug = clean.replace('/kalori/', '');
    const food = getPublishedFoodBySlug(slug);
    if (food) {
      const lower = food.ad.toLocaleLowerCase('tr-TR');
      const img = FOOD_IMAGES_BY_SLUG[food.slug];
      const description = `${food.porsiyon_etiketi} ${lower} yaklaşık ${food.kcal} kalori. Protein, karbonhidrat ve yağ değerleri, 100 gramdaki kalori ve kaloriyi etkileyen faktörler.`;
      return {
        title: `${food.ad} Kaç Kalori? Porsiyon ve Besin Değerleri | Porsiyonum AI`,
        description,
        canonical: `${SITE_URL}/kalori/${food.slug}`,
        ogType: 'article',
        ogImage: img ? `${SITE_URL}${img.src}` : ASSET_PATHS.ogImage,
        jsonLd: [
          {
            '@context': 'https://schema.org',
            '@type': 'NutritionInformation',
            name: `${food.ad} besin değerleri`,
            servingSize: `${food.porsiyon_etiketi} (${food.porsiyon_g} g)`,
            calories: `${food.kcal} calories`,
            proteinContent: `${food.protein_g} g`,
            carbohydrateContent: `${food.karbonhidrat_g} g`,
            fatContent: `${food.yag_g} g`,
          },
          faqSchema(foodFaqItems(food)),
          breadcrumbSchema([
            { name: 'Ana sayfa', path: '/' },
            { name: 'Kalori rehberi', path: '/kalori' },
            { name: food.ad, path: `/kalori/${food.slug}` },
          ]),
        ],
      };
    }

    return {
      title: 'Yemek Sayfası Bulunamadı | Porsiyonum AI',
      description: 'Bu yemeğin besin değerleri henüz yayında değil. Kalori rehberine göz atabilirsin.',
      canonical: `${SITE_URL}/kalori`,
      ogType: 'website',
      ogImage: ASSET_PATHS.ogImage,
      noindex: true,
      jsonLd: [
        breadcrumbSchema([
          { name: 'Ana sayfa', path: '/' },
          { name: 'Kalori rehberi', path: '/kalori' },
        ]),
      ],
    };
  }

  if (clean === '/abonelik') {
    return {
      title: 'Aboneliğini Yönet | Porsiyonum AI',
      description:
        'Porsiyonum AI aboneliğini iPhone Ayarlar bölümünden nasıl yönetebileceğin ve ücretsiz deneme iptali hakkında bilgiler.',
      canonical: `${SITE_URL}/abonelik`,
      ogType: 'website',
      ogImage: ASSET_PATHS.ogImage,
      jsonLd: [
        breadcrumbSchema([
          { name: 'Ana sayfa', path: '/' },
          { name: 'Abonelik', path: '/abonelik' },
        ]),
      ],
    };
  }

  if (clean === '/privacy') {
    return {
      title: 'Gizlilik politikası · Porsiyonum AI',
      description:
        'Porsiyonum AI uygulamasında hangi verilerin tutulduğu, fotoğrafların ve ses kayıtlarının nasıl işlendiği, abonelik, reklam ve hesap silme bilgileri.',
      canonical: `${SITE_URL}/privacy`,
      ogType: 'article',
      ogImage: ASSET_PATHS.ogImage,
      jsonLd: [
        breadcrumbSchema([
          { name: 'Ana sayfa', path: '/' },
          { name: 'Gizlilik politikası', path: '/privacy' },
        ]),
      ],
    };
  }

  if (clean === '/gizlilik') {
    return {
      title: 'KVKK Aydınlatma Metni | Porsiyonum AI',
      description:
        'Porsiyonum AI web sitesi ve bekleme listesi kapsamında işlenen kişisel verilere ilişkin KVKK Aydınlatma Metni.',
      canonical: `${SITE_URL}/gizlilik`,
      ogType: 'article',
      ogImage: ASSET_PATHS.ogImage,
      jsonLd: [
        breadcrumbSchema([
          { name: 'Ana sayfa', path: '/' },
          { name: 'KVKK Aydınlatma Metni', path: '/gizlilik' },
        ]),
      ],
    };
  }

  if (clean === '/kosullar') {
    return {
      title: 'Kullanım Koşulları | Porsiyonum AI',
      description: 'Porsiyonum AI web sitesi ve iPhone uygulaması kullanım koşulları.',
      canonical: `${SITE_URL}/kosullar`,
      ogType: 'website',
      ogImage: ASSET_PATHS.ogImage,
      jsonLd: [
        breadcrumbSchema([
          { name: 'Ana sayfa', path: '/' },
          { name: 'Kullanım koşulları', path: '/kosullar' },
        ]),
      ],
    };
  }

  return {
    title: 'Sayfa Bulunamadı | Porsiyonum AI',
    description: 'Aradığın sayfa bulunamadı. Porsiyonum AI ana sayfasına dönebilirsin.',
    canonical: `${SITE_URL}/`,
    ogType: 'website',
    ogImage: ASSET_PATHS.ogImage,
    noindex: true,
    jsonLd: [breadcrumbSchema([{ name: 'Ana sayfa', path: '/' }])],
  };
}

function escapeAttr(val: string): string {
  return val
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export function renderHeadTags(meta: RouteMeta): string {
  const tags: string[] = [
    `<title>${escapeAttr(meta.title)}</title>`,
    `<meta name="description" content="${escapeAttr(meta.description)}" />`,
    `<link rel="canonical" href="${escapeAttr(meta.canonical)}" />`,
    meta.noindex
      ? `<meta name="robots" content="noindex, follow" />`
      : `<meta name="robots" content="index, follow" />`,
    `<meta property="og:type" content="${meta.ogType}" />`,
    `<meta property="og:site_name" content="${escapeAttr(SITE_NAME)}" />`,
    `<meta property="og:locale" content="tr_TR" />`,
    `<meta property="og:title" content="${escapeAttr(meta.title)}" />`,
    `<meta property="og:description" content="${escapeAttr(meta.description)}" />`,
    `<meta property="og:url" content="${escapeAttr(meta.canonical)}" />`,
    `<meta property="og:image" content="${escapeAttr(meta.ogImage)}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeAttr(meta.title)}" />`,
    `<meta name="twitter:description" content="${escapeAttr(meta.description)}" />`,
    `<meta name="twitter:image" content="${escapeAttr(meta.ogImage)}" />`,
  ];

  for (const schema of meta.jsonLd) {
    tags.push(
      `<script type="application/ld+json" data-seo-ld="true">${JSON.stringify(schema)}</script>`
    );
  }

  return tags.join('\n    ');
}

export function applyHeadMetaClient(pathname: string): void {
  if (typeof document === 'undefined') return;
  const meta = getRouteMeta(pathname);
  document.title = meta.title;

  const setMeta = (selector: string, attrs: Record<string, string>) => {
    let el = document.head.querySelector(selector);
    if (!el) {
      el = document.createElement('meta');
      document.head.appendChild(el);
    }
    Object.entries(attrs).forEach(([k, v]) => el!.setAttribute(k, v));
  };

  setMeta('meta[name="description"]', { name: 'description', content: meta.description });
  setMeta('meta[name="robots"]', {
    name: 'robots',
    content: meta.noindex ? 'noindex, follow' : 'index, follow',
  });
  setMeta('meta[property="og:type"]', { property: 'og:type', content: meta.ogType });
  setMeta('meta[property="og:title"]', { property: 'og:title', content: meta.title });
  setMeta('meta[property="og:description"]', {
    property: 'og:description',
    content: meta.description,
  });
  setMeta('meta[property="og:url"]', { property: 'og:url', content: meta.canonical });
  setMeta('meta[property="og:image"]', { property: 'og:image', content: meta.ogImage });
  setMeta('meta[name="twitter:title"]', { name: 'twitter:title', content: meta.title });
  setMeta('meta[name="twitter:description"]', {
    name: 'twitter:description',
    content: meta.description,
  });
  setMeta('meta[name="twitter:image"]', { name: 'twitter:image', content: meta.ogImage });

  let canonical = document.head.querySelector('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.setAttribute('rel', 'canonical');
    document.head.appendChild(canonical);
  }
  canonical.setAttribute('href', meta.canonical);

  document.head.querySelectorAll('script[data-seo-ld="true"]').forEach((node) => node.remove());
  for (const schema of meta.jsonLd) {
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.setAttribute('data-seo-ld', 'true');
    script.textContent = JSON.stringify(schema);
    document.head.appendChild(script);
  }
}
