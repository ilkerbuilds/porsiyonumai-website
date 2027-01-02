export const SITE_URL = 'https://porsiyonum.app';
export const SITE_NAME = 'Porsiyonum AI';

/**
 * Yayın modu ayarları:
 * LAUNCHED = false iken tüm CTA butonları bekleme listesi formunu açar.
 * LAUNCHED = true yapıp APP_STORE_URL girildiğinde tüm butonlar App Store'a yönlenir.
 */
export const LAUNCHED = false;
export const APP_STORE_URL = '';
export const WAITLIST_ENDPOINT =
  'https://script.google.com/macros/s/AKfycbxMxrWXfoEwExpo-xQV1tc7LWVOiUePIIrlICGs1dlcD5OFH2maiQ8CkvgrIxmtfr0O1Q/exec';
export const SUPPORT_EMAIL = 'support@porsiyonum.app';

export const SOCIAL_LINKS = {
  instagram: 'https://instagram.com/porsiyonum.ai',
  linkedin: 'https://www.linkedin.com/company/porsiyonum-ai',
};

export const ASSET_PATHS = {
  logoMark: '/assets/aistudio/porsiyonum-logo-mark_ad1d697d.png',
  favicon32: '/assets/aistudio/favicon-32_83686a81.png',
  favicon192: '/assets/aistudio/favicon-192_6bc8663a.png',
  favicon512: '/assets/aistudio/favicon-512_2d54d921.png',
  appleTouchIcon: '/assets/aistudio/apple-touch-icon_d62d2fd0.png',
  ogImage: `${SITE_URL}/og-image.png`,
};

export type CtaLocation =
  | 'hero'
  | 'mutfaklar'
  | 'dertler'
  | 'kapanis'
  | 'sabit_bar'
  | 'yemek_sayfasi'
  | 'menu'
  | 'sss'
  | 'nasil_hesapliyoruz'
  | 'kalori';

export function trackEvent(
  eventName: 'cta_click' | 'waitlist_submit',
  payload: Record<string, string | boolean | undefined>
): void {
  if (typeof window !== 'undefined') {
    console.log(`[Porsiyonum Analytics] ${eventName}`, payload);
  }
}

export function getModeNote(): string {
  return LAUNCHED
    ? 'Ücretsiz indir · iPhone'
    : "iPhone için · Yakında App Store'da";
}

export function getCtaLabel(): string {
  return LAUNCHED ? 'Ücretsiz indir' : 'Erken erişime katıl';
}
