import { useState } from 'react';
import {
  ArrowRight,
  Camera,
  Check,
  Clock,
  Mic,
  PenLine,
  Plus,
  RotateCcw,
  ShieldCheck,
  SlidersHorizontal,
  UtensilsCrossed,
} from 'lucide-react';
import { ASSET_PATHS, getModeNote } from '../config';
import { HOME_FAQS, PAIN_POINTS } from '../data/faqs';
import {
  ADDITIONAL_TURKISH_DISHES,
  ADDITIONAL_WORLD_DISHES,
  getPublishedFoodBySlug,
  PHOTO_SHOWCASE_DISHES,
  type ShowcaseDish,
} from '../data/foods';
import { Link } from '../router';
import { CtaButton } from '../components/CtaButton';
import { FaqAccordion } from '../components/FaqAccordion';

type FeatureKey = 'foto' | 'mutfak' | 'ses' | 'tekrar';

const FEATURE_ITEMS: Array<{
  key: FeatureKey;
  title: string;
  description: string;
}> = [
  {
    key: 'foto',
    title: 'Tek fotoğrafla öğününü tanı',
    description:
      'Tabağının fotoğrafını çek. Yemek adı, porsiyon tahmini, kalori ve makrolar saniyeler içinde karşına gelsin.',
  },
  {
    key: 'mutfak',
    title: 'Türk ve dünya mutfağını birlikte anla',
    description:
      'Mercimek çorbası, mantı ve lahmacun gibi ev yemeklerini de dallas steak, sushi ve pizza gibi dünya yemeklerini de tanır.',
  },
  {
    key: 'ses',
    title: 'Sesle ya da yazarak hızlıca ekle',
    description:
      'Fotoğraf çekemediğin anlarda ne yediğini söyle veya kısa bir not yaz. Öğünün birkaç saniyede gününe eklensin.',
  },
  {
    key: 'tekrar',
    title: 'Son öğünleri tek dokunuşla tekrarla',
    description:
      'Sık yediğin kahvaltı ve akşam yemeklerini yeniden aratmadan ya da fotoğraf çekmeden tek dokunuşla kaydet.',
  },
];

function FeaturePhoneScreen({ active }: { active: FeatureKey }) {
  if (active === 'foto') {
    return (
      <div className="flex flex-col h-full bg-cream">
        <div className="px-4 pt-2 pb-3 flex items-center justify-between text-[12px] text-muted">
          <span className="font-medium text-charcoal">Analiz sonucu</span>
          <span>Öğle</span>
        </div>
        <div className="px-3.5">
          <div className="aspect-[4/3] w-full overflow-hidden rounded-[20px] bg-sand">
            <img
              src="/images/dallas-steak.webp"
              alt="Ahşap tahtada dilimlenmiş dallas steak"
              width={400}
              height={300}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
        <div className="p-3.5 flex-1 flex flex-col justify-between gap-3">
          <div className="rounded-[18px] bg-card border border-line p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <p className="font-display text-[20px] text-charcoal leading-tight">
                Dallas steak
              </p>
              <span className="text-[12px] text-muted px-2.5 py-1 rounded-full bg-sand">
                300 g
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2 pt-2 border-t border-line">
              <div>
                <p className="text-[11px] font-medium text-terracotta">Protein</p>
                <div className="mt-1.5 h-1.5 rounded-full bg-sand overflow-hidden">
                  <div className="h-full w-[78%] rounded-full bg-terracotta" />
                </div>
              </div>
              <div>
                <p className="text-[11px] font-medium text-[#9f7024]">Karb</p>
                <div className="mt-1.5 h-1.5 rounded-full bg-sand overflow-hidden">
                  <div className="h-full w-[12%] rounded-full bg-mustard" />
                </div>
              </div>
              <div>
                <p className="text-[11px] font-medium text-slate-blue">Yağ</p>
                <div className="mt-1.5 h-1.5 rounded-full bg-sand overflow-hidden">
                  <div className="h-full w-[58%] rounded-full bg-slate-blue" />
                </div>
              </div>
            </div>
            <p className="text-[12px] text-muted leading-relaxed">
              Porsiyonu ya da yemeği tek dokunuşla değiştirebilirsin.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="min-h-[42px] rounded-full bg-sand text-charcoal text-[13px] font-medium flex items-center justify-center">
              Düzelt
            </div>
            <div className="min-h-[42px] rounded-full bg-terracotta text-cream text-[13px] font-medium flex items-center justify-center">
              Kaydet
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (active === 'mutfak') {
    const items = [
      {
        name: 'Mercimek çorbası',
        group: 'Türk mutfağı',
        img: '/images/mercimek-corbasi.webp',
        alt: 'Bir kase mercimek çorbası',
      },
      {
        name: 'Mantı',
        group: 'Türk mutfağı',
        img: '/images/manti.webp',
        alt: 'Bir tabak mantı',
      },
      {
        name: 'Dallas steak',
        group: 'Dünya mutfağı',
        img: '/images/dallas-steak.webp',
        alt: 'Dilimlenmiş dallas steak',
      },
      {
        name: 'Sushi',
        group: 'Dünya mutfağı',
        img: '/images/sushi.webp',
        alt: 'Somonlu sushi tabağı',
      },
    ];
    return (
      <div className="flex flex-col h-full bg-cream px-4 pt-2 pb-4">
        <div className="pb-3 flex items-center justify-between">
          <span className="font-display text-[19px] text-charcoal">Tanınan mutfaklar</span>
        </div>
        <div className="grid grid-cols-2 gap-3 flex-1 content-start">
          {items.map((item) => (
            <div
              key={item.name}
              className="rounded-[16px] bg-card border border-line p-2 flex flex-col"
            >
              <div className="aspect-[4/3] w-full overflow-hidden rounded-[11px] bg-sand">
                <img
                  src={item.img}
                  alt={item.alt}
                  width={200}
                  height={150}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="mt-2 text-[13px] font-medium text-charcoal leading-tight">
                {item.name}
              </p>
              <p className="mt-0.5 text-[11px] text-muted">{item.group}</p>
            </div>
          ))}
        </div>
        <p className="mt-3 text-[12px] text-muted text-center">
          Ev yemeğinden restorana aynı doğrulukla tanıma hedefi.
        </p>
      </div>
    );
  }

  if (active === 'ses') {
    return (
      <div className="flex flex-col h-full bg-cream px-4 pt-2 pb-4 justify-between">
        <div>
          <p className="font-display text-[19px] text-charcoal mb-4">
            Sesle veya yazarak ekle
          </p>
          <div className="rounded-[18px] bg-card border border-line p-4">
            <div className="flex items-center gap-2 text-[12px] text-terracotta font-medium mb-2">
              <Mic className="w-4 h-4" aria-hidden="true" />
              <span>Sesli not</span>
            </div>
            <p className="text-[15px] text-charcoal leading-relaxed">
              &ldquo;Öğlen bir kase mercimek çorbası ve yarım tabak mantı yedim.&rdquo;
            </p>
          </div>

          <div className="mt-3 rounded-[18px] bg-card border border-line p-4">
            <div className="flex items-center gap-2 text-[12px] text-muted font-medium mb-2">
              <PenLine className="w-4 h-4" aria-hidden="true" />
              <span>Yazılı giriş</span>
            </div>
            <p className="text-[14px] text-muted leading-relaxed">
              Menemen, 1 porsiyon · 1 dilim ekmek
            </p>
          </div>
        </div>

        <div className="pt-4">
          <div className="rounded-full bg-terracotta text-cream min-h-[48px] px-5 flex items-center justify-center gap-2 text-[14px] font-medium">
            <Mic className="w-4 h-4" aria-hidden="true" />
            <span>Dokun ve söyle</span>
          </div>
          <p className="mt-2.5 text-[11px] text-muted text-center">
            Yazılı ve sesli analizler Premium&apos;da sınırsız
          </p>
        </div>
      </div>
    );
  }

  // active === 'tekrar'
  const recents = [
    {
      name: 'Menemen',
      sub: 'Kahvaltı · 1 porsiyon',
      img: '/images/menemen.webp',
      alt: 'Bakır tavada menemen',
    },
    {
      name: 'Mercimek çorbası',
      sub: 'Öğle · 1 kase',
      img: '/images/mercimek-corbasi.webp',
      alt: 'Bir kase mercimek çorbası',
    },
    {
      name: 'Lahmacun',
      sub: 'Akşam · 1 adet',
      img: '/images/lahmacun.webp',
      alt: 'Bir tabak lahmacun',
    },
  ];
  return (
    <div className="flex flex-col h-full bg-cream px-4 pt-2 pb-4">
      <div className="pb-3 flex items-center justify-between">
        <span className="font-display text-[19px] text-charcoal">Son öğünlerin</span>
        <RotateCcw className="w-4 h-4 text-muted" aria-hidden="true" />
      </div>
      <div className="space-y-2.5 flex-1">
        {recents.map((item) => (
          <div
            key={item.name}
            className="rounded-[16px] bg-card border border-line p-2.5 flex items-center justify-between gap-3"
          >
            <div className="flex items-center gap-3 min-w-0">
              <img
                src={item.img}
                alt={item.alt}
                width={52}
                height={52}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className="w-12 h-12 rounded-[11px] object-cover bg-sand shrink-0"
              />
              <div className="min-w-0">
                <p className="text-[14px] font-medium text-charcoal truncate">
                  {item.name}
                </p>
                <p className="text-[12px] text-muted truncate">{item.sub}</p>
              </div>
            </div>
            <span
              className="w-8 h-8 rounded-full bg-sand text-charcoal inline-flex items-center justify-center shrink-0"
              aria-hidden="true"
            >
              <Plus className="w-4 h-4" />
            </span>
          </div>
        ))}
      </div>
      <p className="mt-3 text-[12px] text-muted text-center">
        Sık yediklerini tek dokunuşla gününe geri ekle.
      </p>
    </div>
  );
}

function DishPhotoCard({ dish }: { dish: ShowcaseDish }) {
  const published = getPublishedFoodBySlug(dish.slug);
  const inner = (
    <>
      <div className="aspect-[4/3] w-full overflow-hidden rounded-[16px] bg-sand">
        <img
          src={dish.image}
          alt={dish.alt}
          width={400}
          height={300}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </div>
      <div className="pt-3 px-0.5 flex items-baseline justify-between gap-2">
        <span className="font-medium text-[15px] text-charcoal leading-snug">
          {dish.ad}
        </span>
        <span className="text-[12px] text-muted whitespace-nowrap shrink-0 tabular-nums">
          {dish.porsiyon}
        </span>
      </div>
    </>
  );

  const cardClass =
    'group w-[235px] sm:w-auto shrink-0 snap-start rounded-[20px] bg-card border border-line p-2.5 transition-colors hover:border-terracotta/50';

  if (published) {
    return (
      <Link href={`/kalori/${dish.slug}`} className={`block ${cardClass}`}>
        {inner}
      </Link>
    );
  }

  return <article className={cardClass}>{inner}</article>;
}

export function HomePage() {
  const [activeFeature, setActiveFeature] = useState<FeatureKey>('foto');

  return (
    <div>
      {/* 1. Hero — çift iPhone + el çizimi ok akışı */}
      <section className="max-w-[1160px] mx-auto px-4 sm:px-6 pt-10 sm:pt-14 lg:pt-16 pb-16 sm:pb-24 overflow-x-clip">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          <div className="lg:col-span-5 max-w-[500px]">
            <h1 className="font-display font-semibold text-charcoal tracking-[-0.03em] leading-[1.06] text-[clamp(2.5rem,5vw,4.1rem)]">
              Fotoğrafını çek, kalorisini öğren.
            </h1>
            <p className="mt-5 text-[17px] sm:text-[18px] text-muted leading-[1.6] max-w-[40ch]">
              Mercimek çorbasından dallas steak&apos;e, tabağındaki her şeyi saniyeler
              içinde hesaplar.
            </p>
            <div className="mt-8 flex flex-col items-start gap-3">
              <CtaButton location="hero" size="lg" />
              <p className="text-[13px] text-muted pl-1">{getModeNote()}</p>
            </div>
          </div>

          {/* Sağda iki telefon: solda kamera/tarama, ortada ok, sağda sonuç */}
          <div className="lg:col-span-7 flex items-center justify-center lg:justify-end">
            <div className="relative flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-2 lg:gap-3 w-full max-w-[660px]">
              {/* Telefon 1: Kamera / Tarama */}
              <div
                className="w-full max-w-[248px] sm:max-w-[238px] lg:max-w-[258px] shrink-0 rounded-[40px] bg-charcoal p-[9px] shadow-[0_24px_56px_-28px_rgba(51,45,41,0.42)] sm:-rotate-[2.5deg] sm:translate-y-4"
                aria-label="Porsiyonum AI kamera tarama ekranı örneği"
              >
                <div className="relative rounded-[32px] overflow-hidden bg-charcoal aspect-[9/19]">
                  <img
                    src="/images/lahmacun.webp"
                    alt="Bir tabak lahmacun"
                    width={400}
                    height={300}
                    decoding="async"
                    fetchPriority="high"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  {/* Hafif koyu üst/alt geçiş okunabilirlik için */}
                  <div className="absolute inset-0 bg-gradient-to-b from-charcoal/55 via-transparent to-charcoal/70" />

                  {/* Üst çentik & başlık */}
                  <div className="absolute top-0 inset-x-0 pt-3 px-4 flex flex-col items-center gap-2.5">
                    <div className="h-[19px] w-[72px] rounded-full bg-charcoal" />
                    <span className="text-[13px] font-medium text-cream tracking-tight">
                      Tara
                    </span>
                  </div>

                  {/* Vizör köşe çizgileri */}
                  <div className="absolute inset-x-7 top-[27%] bottom-[29%] pointer-events-none">
                    <span className="absolute top-0 left-0 w-7 h-7 border-t-[2.5px] border-l-[2.5px] border-cream/90 rounded-tl-xl" />
                    <span className="absolute top-0 right-0 w-7 h-7 border-t-[2.5px] border-r-[2.5px] border-cream/90 rounded-tr-xl" />
                    <span className="absolute bottom-0 left-0 w-7 h-7 border-b-[2.5px] border-l-[2.5px] border-cream/90 rounded-bl-xl" />
                    <span className="absolute bottom-0 right-0 w-7 h-7 border-b-[2.5px] border-r-[2.5px] border-cream/90 rounded-br-xl" />
                  </div>

                  {/* Alt modlar ve deklanşör */}
                  <div className="absolute bottom-0 inset-x-0 pb-4 px-4 flex flex-col items-center gap-3">
                    <div className="flex items-center gap-1.5 bg-charcoal/55 backdrop-blur-sm rounded-full p-1">
                      <span className="px-2.5 py-1 rounded-full bg-cream text-charcoal text-[10px] font-medium inline-flex items-center gap-1">
                        <Camera className="w-3 h-3" aria-hidden="true" />
                        Fotoğraf
                      </span>
                      <span className="px-2 py-1 text-cream/90 text-[10px] inline-flex items-center">
                        <Mic className="w-3 h-3" aria-hidden="true" />
                      </span>
                      <span className="px-2 py-1 text-cream/90 text-[10px] inline-flex items-center">
                        <PenLine className="w-3 h-3" aria-hidden="true" />
                      </span>
                    </div>
                    <div className="w-12 h-12 rounded-full border-[3px] border-cream p-0.5">
                      <div className="w-full h-full rounded-full bg-cream" />
                    </div>
                  </div>
                </div>
              </div>

              {/* İki telefon arası kıvrımlı ok */}
              <svg
                viewBox="0 0 64 52"
                className="hidden sm:block w-11 lg:w-14 h-auto text-charcoal/75 shrink-0 -mx-1 z-10"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M4 34C18 39 36 28 33 14C30 4 19 10 22 22C25 35 44 38 58 29"
                  stroke="currentColor"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                />
                <path
                  d="M50 24L59 28.5L53 37"
                  stroke="currentColor"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>

              {/* Telefon 2: Analiz Sonucu */}
              <div
                className="w-full max-w-[262px] sm:max-w-[254px] lg:max-w-[274px] shrink-0 rounded-[40px] bg-charcoal p-[9px] shadow-[0_24px_56px_-28px_rgba(51,45,41,0.42)] sm:rotate-[2deg] sm:-translate-y-4"
                aria-label="Porsiyonum AI analiz sonuç ekranı örneği"
              >
                <div className="rounded-[32px] bg-cream overflow-hidden flex flex-col aspect-[9/19]">
                  {/* Üst çentik */}
                  <div className="pt-2.5 pb-1.5 flex items-center justify-center shrink-0">
                    <div className="h-[19px] w-[72px] rounded-full bg-charcoal" />
                  </div>

                  {/* Yemek fotoğrafı + sade malzeme etiketleri */}
                  <div className="relative px-2.5 shrink-0">
                    <div className="aspect-[4/3.1] w-full overflow-hidden rounded-[20px] bg-sand">
                      <img
                        src="/images/lahmacun.webp"
                        alt="Maydanoz, soğan ve limonlu bir tabak lahmacun"
                        width={400}
                        height={310}
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <span className="absolute top-3 left-5 rounded-lg bg-cream/95 border border-line px-2 py-0.5 text-[10px] font-medium text-charcoal shadow-sm">
                      Maydanoz
                    </span>
                    <span className="absolute bottom-3 right-4 rounded-lg bg-cream/95 border border-line px-2 py-0.5 text-[10px] font-medium text-charcoal shadow-sm">
                      Limon
                    </span>
                  </div>

                  {/* Sonuç içeriği */}
                  <div className="p-3 flex-1 flex flex-col justify-between">
                    <div className="space-y-2.5">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="text-[10px] text-muted">Öğle öğünü</p>
                          <p className="font-display text-[19px] text-charcoal leading-tight">
                            Lahmacun
                          </p>
                        </div>
                        <div className="rounded-full bg-sand border border-line px-2.5 py-0.5 text-[11px] font-medium text-charcoal tabular-nums whitespace-nowrap">
                          1 adet
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-1.5 tabular-nums">
                        <div className="rounded-xl bg-card border border-line px-2.5 py-2">
                          <p className="text-[10px] text-muted">Kalori</p>
                          <p className="text-[16px] font-semibold text-charcoal leading-tight mt-0.5">
                            306 kcal
                          </p>
                        </div>
                        <div className="rounded-xl bg-card border border-line px-2.5 py-2">
                          <p className="text-[10px] text-terracotta font-medium">
                            Protein
                          </p>
                          <p className="text-[16px] font-semibold text-charcoal leading-tight mt-0.5">
                            13 g
                          </p>
                        </div>
                        <div className="rounded-xl bg-card border border-line px-2.5 py-2">
                          <p className="text-[10px] text-[#9f7024] font-medium">
                            Karbonhidrat
                          </p>
                          <p className="text-[16px] font-semibold text-charcoal leading-tight mt-0.5">
                            39 g
                          </p>
                        </div>
                        <div className="rounded-xl bg-card border border-line px-2.5 py-2">
                          <p className="text-[10px] text-slate-blue font-medium">
                            Yağ
                          </p>
                          <p className="text-[16px] font-semibold text-charcoal leading-tight mt-0.5">
                            11 g
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-1.5 pt-2">
                      <div className="h-[36px] rounded-full bg-sand border border-line text-[11px] font-medium text-charcoal flex items-center justify-center">
                        Düzelt
                      </div>
                      <div className="h-[36px] rounded-full bg-charcoal text-[11px] font-medium text-cream flex items-center justify-center">
                        Kaydet
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Porsiyonum AI neler sunuyor? (Cal AI etkileşimli telefon + kart akışı) */}
      <section className="border-t border-line py-16 sm:py-24">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
          <div className="text-center max-w-[640px] mx-auto mb-12 sm:mb-14">
            <h2 className="font-display text-[32px] sm:text-[42px] leading-[1.12] tracking-[-0.025em] text-charcoal">
              Porsiyonum AI neler sunuyor?
            </h2>
            <p className="mt-3 text-[16px] text-muted">
              Günlük öğünlerini zahmetsizce kaydetmen için ihtiyacın olan her şey tek
              ekranda.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Sol: seçili özelliğe göre değişen telefon ekranı */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="w-full max-w-[290px] sm:max-w-[312px] rounded-[44px] bg-charcoal p-[10px] shadow-[0_24px_60px_-30px_rgba(51,45,41,0.38)]">
                <div className="rounded-[34px] bg-cream overflow-hidden flex flex-col h-[535px]">
                  <div className="pt-3 pb-1 flex items-center justify-center shrink-0">
                    <div className="h-[21px] w-[82px] rounded-full bg-charcoal" />
                  </div>
                  <div className="flex-1 min-h-0">
                    <div key={activeFeature} className="h-full panel-enter">
                      <FeaturePhoneScreen active={activeFeature} />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Sağ: tıklanabilir özellik kartları */}
            <div className="lg:col-span-7 space-y-4">
              {FEATURE_ITEMS.map((item) => {
                const isSelected = activeFeature === item.key;
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => setActiveFeature(item.key)}
                    aria-pressed={isSelected}
                    className={`btn-press w-full text-left rounded-[22px] p-6 sm:p-7 cursor-pointer border ${
                      isSelected
                        ? 'bg-card border-charcoal'
                        : 'bg-card/70 border-line hover:border-charcoal/35'
                    }`}
                  >
                    <h3 className="font-display text-[21px] sm:text-[23px] text-charcoal leading-snug">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-[15px] text-muted leading-relaxed max-w-[54ch]">
                      {item.description}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Neden Porsiyonum AI? (3'lü değer önerisi kartları) */}
      <section className="border-t border-line py-16 sm:py-24">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
          <div className="text-center max-w-[600px] mx-auto mb-12">
            <h2 className="font-display text-[32px] sm:text-[42px] leading-[1.12] tracking-[-0.025em] text-charcoal">
              Neden Porsiyonum AI?
            </h2>
            <p className="mt-3 text-[16px] text-muted">
              Türk yemeklerini de dünya mutfağı kadar iyi bilen kalori takip uygulaması.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-[24px] bg-card border border-line p-8">
              <div className="w-12 h-12 rounded-[14px] bg-sand text-terracotta flex items-center justify-center mb-6">
                <Clock className="w-6 h-6" aria-hidden="true" />
              </div>
              <h3 className="font-display text-[23px] text-charcoal leading-snug">
                Zamanını geri kazan
              </h3>
              <p className="mt-3 text-[15px] text-muted leading-relaxed">
                Her malzemeyi tek tek aratmak zorunda kalma. Fotoğraf çek, sesle söyle
                ya da yaz; kalori ve makroların anında hesaplansın.
              </p>
            </div>

            <div className="rounded-[24px] bg-card border border-line p-8">
              <div className="w-12 h-12 rounded-[14px] bg-sand text-terracotta flex items-center justify-center mb-6">
                <UtensilsCrossed className="w-6 h-6" aria-hidden="true" />
              </div>
              <h3 className="font-display text-[23px] text-charcoal leading-snug">
                Ev yemeğinden restorana
              </h3>
              <p className="mt-3 text-[15px] text-muted leading-relaxed">
                Evde yediğin mercimek çorbasını ve mantıyı da dışarıda sipariş ettiğin
                dallas steak ya da sushi&apos;yi de aynı rahatlıkla kaydet.
              </p>
            </div>

            <div className="rounded-[24px] bg-card border border-line p-8">
              <div className="w-12 h-12 rounded-[14px] bg-sand text-terracotta flex items-center justify-center mb-6">
                <SlidersHorizontal className="w-6 h-6" aria-hidden="true" />
              </div>
              <h3 className="font-display text-[23px] text-charcoal leading-snug">
                Kontrol hep sende
              </h3>
              <p className="mt-3 text-[15px] text-muted leading-relaxed">
                Fotoğraftan yapılan tahminler yaklaşıktır. Sonucu tek dokunuşla düzelt,
                porsiyonu değiştir; günlük toplamın otomatik güncellensin.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Sade Spotlight (Referanstaki geniş ekran vurgusunun açık tema & Porsiyonum uyarlaması) */}
      <section className="border-t border-line py-16 sm:py-24 overflow-x-clip">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            <div className="lg:col-span-6">
              <p className="text-[13px] font-medium text-terracotta mb-3">
                Sade ve gizliliğe saygılı
              </p>
              <h2 className="font-display text-[32px] sm:text-[42px] leading-[1.12] tracking-[-0.025em] text-charcoal">
                Günlük toplamın tek bakışta elinde.
              </h2>
              <p className="mt-4 text-[16px] text-muted leading-relaxed max-w-[48ch]">
                Karmaşık grafikler yerine kalan kalorini, protein, karbonhidrat ve yağ
                dengeni net biçimde gösteren sıcak bir ekran.
              </p>

              <ul className="mt-7 space-y-3 text-[15px] text-charcoal">
                <li className="flex items-start gap-3">
                  <ShieldCheck className="w-5 h-5 text-olive mt-0.5 shrink-0" aria-hidden="true" />
                  <span>
                    Fotoğrafın yalnızca analiz için kullanılır ve analiz bitince saklanmaz.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-olive mt-0.5 shrink-0" aria-hidden="true" />
                  <span>
                    Google ve Apple ile yeni şifre oluşturmadan hızlıca giriş yaparsın.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-olive mt-0.5 shrink-0" aria-hidden="true" />
                  <span>
                    İstersen sonuç ekranında porsiyonu değiştirip gününü anında güncellersin.
                  </span>
                </li>
              </ul>

              <div className="mt-8">
                <CtaButton location="dertler" size="md" />
              </div>
            </div>

            {/* Sağda büyük kırpılmış sıcak ekran örneği */}
            <div className="lg:col-span-6 flex justify-center lg:justify-end">
              <div className="w-full max-w-[310px] sm:max-w-[340px] rounded-[46px] bg-charcoal p-[11px] shadow-[0_28px_64px_-28px_rgba(51,45,41,0.38)] lg:rotate-[2deg]">
                <div className="rounded-[35px] bg-cream overflow-hidden p-4 pb-6">
                  <div className="flex justify-center pb-4">
                    <div className="h-[22px] w-[86px] rounded-full bg-charcoal" />
                  </div>

                  <div className="flex items-center justify-between mb-4">
                    <span className="font-display text-[20px] text-charcoal">
                      Bugün
                    </span>
                    <span className="text-[12px] text-muted">Örnek görünüm</span>
                  </div>

                  {/* Günlük özet kartı */}
                  <div className="rounded-[20px] bg-card border border-line p-4 flex items-center justify-between gap-4">
                    <div>
                      <p className="text-[12px] text-muted">Günlük takip</p>
                      <p className="font-display text-[26px] text-charcoal leading-tight mt-0.5 tabular-nums">
                        Dengeli
                      </p>
                      <p className="text-[12px] text-muted mt-1">
                        Öğünlerin tek akışta toplanır
                      </p>
                    </div>
                    <svg viewBox="0 0 64 64" className="w-16 h-16 shrink-0" aria-hidden="true">
                      <circle
                        cx="32"
                        cy="32"
                        r="25"
                        fill="none"
                        stroke="#efe6d6"
                        strokeWidth="6"
                      />
                      <circle
                        cx="32"
                        cy="32"
                        r="25"
                        fill="none"
                        stroke="#ca6c43"
                        strokeWidth="6"
                        strokeLinecap="round"
                        strokeDasharray="112 157"
                        transform="rotate(-90 32 32)"
                      />
                    </svg>
                  </div>

                  {/* Makro renk şeridi */}
                  <div className="mt-3 grid grid-cols-3 gap-2">
                    <div className="rounded-[16px] bg-card border border-line p-3 text-center">
                      <p className="text-[11px] font-medium text-terracotta">Protein</p>
                      <div className="mt-2 h-1.5 rounded-full bg-sand overflow-hidden">
                        <div className="h-full w-[72%] rounded-full bg-terracotta" />
                      </div>
                    </div>
                    <div className="rounded-[16px] bg-card border border-line p-3 text-center">
                      <p className="text-[11px] font-medium text-[#9f7024]">Karb</p>
                      <div className="mt-2 h-1.5 rounded-full bg-sand overflow-hidden">
                        <div className="h-full w-[58%] rounded-full bg-mustard" />
                      </div>
                    </div>
                    <div className="rounded-[16px] bg-card border border-line p-3 text-center">
                      <p className="text-[11px] font-medium text-slate-blue">Yağ</p>
                      <div className="mt-2 h-1.5 rounded-full bg-sand overflow-hidden">
                        <div className="h-full w-[48%] rounded-full bg-slate-blue" />
                      </div>
                    </div>
                  </div>

                  {/* Son eklenen öğünler - sadece gerçek fotoğraflar */}
                  <p className="mt-5 mb-2.5 text-[13px] font-medium text-charcoal">
                    Son eklenenler
                  </p>
                  <div className="space-y-2">
                    <div className="rounded-[14px] bg-card border border-line p-2 flex items-center gap-3">
                      <img
                        src="/images/menemen.webp"
                        alt="Bakır tavada menemen"
                        width={48}
                        height={48}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="w-11 h-11 rounded-[10px] object-cover shrink-0 bg-sand"
                      />
                      <div className="min-w-0">
                        <p className="text-[13px] font-medium text-charcoal truncate">
                          Menemen
                        </p>
                        <p className="text-[11px] text-muted">Kahvaltı · 1 porsiyon</p>
                      </div>
                    </div>
                    <div className="rounded-[14px] bg-card border border-line p-2 flex items-center gap-3">
                      <img
                        src="/images/manti.webp"
                        alt="Bir tabak mantı"
                        width={48}
                        height={48}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="w-11 h-11 rounded-[10px] object-cover shrink-0 bg-sand"
                      />
                      <div className="min-w-0">
                        <p className="text-[13px] font-medium text-charcoal truncate">
                          Mantı
                        </p>
                        <p className="text-[11px] text-muted">Öğle · 1 porsiyon</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Evdeki tabaktan restorandaki menüye (sadece gerçek fotoğraflar, çizim kutucuğu yok) */}
      <section className="border-t border-line py-16 sm:py-24 overflow-x-clip">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-[600px]">
              <h2 className="font-display text-[32px] sm:text-[40px] leading-[1.14] tracking-[-0.02em] text-charcoal">
                Evdeki tabaktan restorandaki menüye
              </h2>
              <p className="mt-3 text-[16px] text-muted leading-relaxed">
                Hem günlük ev yemeklerini hem de dünya mutfağını aynı özenle tanır.
              </p>
            </div>
            <Link
              href="/kalori"
              className="inline-flex items-center gap-1.5 text-[15px] font-medium text-charcoal hover:text-terracotta transition-colors whitespace-nowrap shrink-0"
            >
              <span>Tüm kalori rehberini gör</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="flex sm:grid sm:grid-cols-2 lg:grid-cols-3 gap-5 overflow-x-auto sm:overflow-visible no-scrollbar snap-x snap-mandatory pb-2 sm:pb-0 max-w-full overscroll-x-contain">
            {PHOTO_SHOWCASE_DISHES.map((dish) => (
              <DishPhotoCard key={dish.slug} dish={dish} />
            ))}
          </div>

          <div className="mt-9 pt-7 border-t border-line grid grid-cols-1 md:grid-cols-2 gap-6 text-[14px] text-muted leading-relaxed">
            <p>
              <strong className="font-medium text-charcoal">
                Türk mutfağından daha fazlası:{' '}
              </strong>
              {ADDITIONAL_TURKISH_DISHES.join(' · ')}
            </p>
            <p>
              <strong className="font-medium text-charcoal">
                Dünya mutfağından daha fazlası:{' '}
              </strong>
              {ADDITIONAL_WORLD_DISHES.join(' · ')}
            </p>
          </div>

          <div className="mt-8">
            <CtaButton location="mutfaklar" size="md" />
          </div>
        </div>
      </section>

      {/* 6. Hangi derdin var? + Planlar */}
      <section className="border-t border-line py-16 sm:py-24">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 space-y-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-5">
              <h2 className="font-display text-[30px] sm:text-[38px] leading-[1.15] tracking-[-0.02em] text-charcoal">
                Hangi derdin var?
              </h2>
              <p className="mt-3 text-[16px] text-muted leading-relaxed max-w-[40ch]">
                Karmaşık diyet listeleri yok. Sadece günlük alışkanlıklarını daha net
                görmene yarayan sade bir makro takibi.
              </p>
            </div>
            <div className="lg:col-span-7 divide-y divide-line border-t border-b border-line">
              {PAIN_POINTS.map((item) => (
                <div
                  key={item.title}
                  className="py-4.5 sm:grid sm:grid-cols-12 sm:gap-4 items-baseline"
                >
                  <h3 className="sm:col-span-5 font-display text-[20px] text-charcoal">
                    {item.title}
                  </h3>
                  <p className="sm:col-span-7 mt-1 sm:mt-0 text-[15px] text-muted leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="border-t border-line pt-16">
            <div className="text-center max-w-[540px] mx-auto mb-10">
              <h2 className="font-display text-[30px] sm:text-[38px] leading-[1.15] tracking-[-0.02em] text-charcoal">
                Planlar
              </h2>
              <p className="mt-2 text-[15px] text-muted">
                İndirmesi ücretsiz. Yıllık planda ayda bir fincan kahve fiyatına (~75 TL)
                öğünlerini zahmetsizce takip et.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-[1040px] mx-auto">
              <div className="rounded-[24px] bg-card border border-line p-7 flex flex-col">
                <h3 className="font-display text-[25px] text-charcoal">Ücretsiz</h3>
                <p className="mt-3 text-[28px] font-semibold text-charcoal tabular-nums leading-tight">
                  0 TL
                </p>
                <p className="mt-1 text-[13px] text-muted">
                  Her gün ücretsiz haklarla başla
                </p>
                <ul className="mt-6 space-y-2.5 text-[14px] text-charcoal flex-1">
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-olive mt-0.5 shrink-0" aria-hidden="true" />
                    <span>Günde 1 fotoğraf analizi</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-olive mt-0.5 shrink-0" aria-hidden="true" />
                    <span>Tekrar öğün ekleme ve ilerleme takibi ücretsiz</span>
                  </li>
                </ul>
              </div>

              <div className="rounded-[24px] bg-card border border-line p-7 flex flex-col">
                <h3 className="font-display text-[25px] text-charcoal">
                  Premium Aylık
                </h3>
                <p className="mt-3 text-[28px] font-semibold text-charcoal tabular-nums leading-tight">
                  199,99 TL{' '}
                  <span className="text-[15px] font-normal text-muted">/ ay</span>
                </p>
                <p className="mt-1 text-[13px] text-muted">Deneme süresi yok</p>
                <ul className="mt-6 space-y-2.5 text-[14px] text-charcoal flex-1">
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-terracotta mt-0.5 shrink-0" aria-hidden="true" />
                    <span>Günde 5 fotoğraf analizi (adil kullanım sınırı)</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-terracotta mt-0.5 shrink-0" aria-hidden="true" />
                    <span>Sınırsız yazılı ve sesli analiz</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-terracotta mt-0.5 shrink-0" aria-hidden="true" />
                    <span>İstediğin zaman iptal edebilirsin</span>
                  </li>
                </ul>
              </div>

              <div className="relative rounded-[24px] bg-card border-2 border-terracotta p-7 flex flex-col">
                <span className="absolute -top-3 left-7 rounded-full bg-terracotta text-cream text-[11px] font-medium px-3 py-1">
                  Önerilen · 7 gün ücretsiz deneme
                </span>
                <h3 className="font-display text-[25px] text-charcoal">
                  Premium Yıllık
                </h3>
                <p className="mt-3 text-[28px] font-semibold text-charcoal tabular-nums leading-tight">
                  899,99 TL{' '}
                  <span className="text-[15px] font-normal text-muted">/ yıl</span>
                </p>
                <p className="mt-1 text-[13px] text-muted tabular-nums">
                  Ayda yaklaşık 75 TL — bir fincan kahve fiyatına · 7 gün ücretsiz deneme
                </p>
                <ul className="mt-6 space-y-2.5 text-[14px] text-charcoal flex-1">
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-terracotta mt-0.5 shrink-0" aria-hidden="true" />
                    <span>Günde 5 fotoğraf analizi (adil kullanım sınırı)</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-terracotta mt-0.5 shrink-0" aria-hidden="true" />
                    <span>Sınırsız yazılı ve sesli analiz</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-terracotta mt-0.5 shrink-0" aria-hidden="true" />
                    <span>7 gün ücretsiz deneme dahil</span>
                  </li>
                </ul>
              </div>
            </div>

            <p className="mt-5 text-center text-[12px] text-muted max-w-[680px] mx-auto leading-relaxed">
              Tüm ödemeler Apple App Store üzerinden alınır. Abonelik mevcut dönemin
              bitiminden en az 24 saat önce iptal edilmedikçe otomatik yenilenir.
            </p>
          </div>
        </div>
      </section>

      {/* 7. Sıkça sorulan sorular (Referanstaki ortalanmış yuvarlak kart akordeon) */}
      <section className="border-t border-line py-16 sm:py-24">
        <div className="max-w-[780px] mx-auto px-4 sm:px-6">
          <div className="text-center mb-10">
            <h2 className="font-display text-[32px] sm:text-[42px] leading-[1.12] tracking-[-0.025em] text-charcoal">
              Sıkça sorulan sorular
            </h2>
            <p className="mt-3 text-[16px] text-muted">
              Erken erişim, doğruluk ve kullanım hakkında en çok sorulanlar.
            </p>
          </div>

          <FaqAccordion items={HOME_FAQS} />

          <div className="mt-8 text-center">
            <Link
              href="/sss"
              className="inline-flex items-center gap-1.5 text-[15px] font-medium text-charcoal hover:text-terracotta transition-colors"
            >
              <span>Tüm soruları gör</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 8. Kapanış — sakin ortalanmış çağrı (uydurma puan/yıldız yok) */}
      <section className="border-t border-line pt-16 sm:pt-24 pb-8">
        <div className="max-w-[720px] mx-auto px-4 sm:px-6 text-center">
          <img
            src={ASSET_PATHS.logoMark}
            alt="Porsiyonum AI logosu"
            width={56}
            height={56}
            loading="lazy"
            decoding="async"
            className="w-14 h-14 object-contain mx-auto mb-6"
          />
          <h2 className="font-display text-[32px] sm:text-[46px] leading-[1.1] tracking-[-0.025em] text-charcoal">
            Bugünkü öğünün kaç kalori? Öğrenmesi 3 saniye.
          </h2>
          <p className="mt-4 text-[16px] text-muted max-w-[44ch] mx-auto leading-relaxed">
            Yemeğini saniyeler içinde kaydet, günlük dengeni kolayca koru.
          </p>
          <p className="mt-2 text-[14px] text-muted">{getModeNote()}</p>
          <div className="mt-8 flex justify-center">
            <CtaButton location="kapanis" size="lg" />
          </div>
        </div>
      </section>
    </div>
  );
}
