import { useMemo, useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import { getModeNote } from '../config';
import {
  ALL_FOOD_RECORDS,
  FOOD_IMAGES_BY_SLUG,
  isFoodPublished,
  normalizeTurkishSearch,
  PUBLISHED_FOODS,
  type FoodRecord,
} from '../data/foods';
import { Link } from '../router';
import { CtaButton } from '../components/CtaButton';

function FoodGuideRow({ food }: { food: FoodRecord }) {
  const img = FOOD_IMAGES_BY_SLUG[food.slug];
  const published = isFoodPublished(food);

  const content = (
    <div className="flex items-center justify-between gap-4 py-4">
      <div className="flex items-center gap-4 min-w-0">
        {img ? (
          <img
            src={img.src}
            alt={img.alt}
            width={64}
            height={48}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            className="w-16 h-12 rounded-[10px] object-cover bg-sand shrink-0"
          />
        ) : (
          <div className="w-16 h-12 rounded-[10px] bg-sand shrink-0" aria-hidden="true" />
        )}
        <div className="min-w-0">
          <p className="font-medium text-[16px] text-charcoal truncate">{food.ad}</p>
          <p className="text-[13px] text-muted tabular-nums">
            {food.porsiyon_etiketi}
            {published && food.kcal !== null ? ` · ${food.kcal} kcal` : ' · Değerler hazırlanıyor'}
          </p>
        </div>
      </div>

      {published ? (
        <span className="inline-flex items-center gap-1 text-[13px] font-medium text-terracotta shrink-0 whitespace-nowrap">
          <span>İncele</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </span>
      ) : (
        <span className="text-[12px] text-muted shrink-0 whitespace-nowrap">
          Yakında
        </span>
      )}
    </div>
  );

  if (published) {
    return (
      <li>
        <Link
          href={`/kalori/${food.slug}`}
          className="block -mx-3 px-3 rounded-[14px] hover:bg-card transition-colors"
        >
          {content}
        </Link>
      </li>
    );
  }

  return <li>{content}</li>;
}

export function CalorieGuidePage() {
  const [query, setQuery] = useState('');

  const { turkishFoods, worldFoods, hasAnyPublished } = useMemo(() => {
    const normalized = normalizeTurkishSearch(query);
    const matches = (food: FoodRecord) => {
      if (!normalized) return true;
      return (
        normalizeTurkishSearch(food.ad).includes(normalized) ||
        food.slug.includes(normalized)
      );
    };
    const filtered = ALL_FOOD_RECORDS.filter(matches);
    return {
      turkishFoods: filtered.filter((f) => f.kategori === 'turk'),
      worldFoods: filtered.filter((f) => f.kategori === 'dunya'),
      hasAnyPublished: PUBLISHED_FOODS.length > 0,
    };
  }, [query]);

  const totalResults = turkishFoods.length + worldFoods.length;

  return (
    <div className="max-w-[920px] mx-auto px-4 sm:px-6 pt-10 sm:pt-14 pb-10">
      <nav aria-label="Sayfa yolu" className="text-[13px] text-muted mb-6 flex items-center gap-2">
        <Link href="/" className="hover:text-charcoal transition-colors">
          Ana sayfa
        </Link>
        <span aria-hidden="true">/</span>
        <span className="text-charcoal">Kalori rehberi</span>
      </nav>

      <h1 className="font-display text-[34px] sm:text-[44px] leading-[1.1] tracking-[-0.02em] text-charcoal">
        Yemek kalori rehberi
      </h1>
      <p className="mt-4 text-[17px] text-muted leading-relaxed max-w-[60ch]">
        Türk mutfağından dünya mutfağına sık yediğimiz yemeklerin porsiyon, kalori ve
        makro değerlerini tek yerde topluyoruz. Arama kutusundan yemek adına göre
        filtreleyebilirsin.
      </p>

      {/* Arama kutusu */}
      <div className="mt-8 relative max-w-[460px]">
        <Search
          className="w-5 h-5 text-muted absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
          aria-hidden="true"
        />
        <label htmlFor="food-search" className="sr-only">
          Yemek ara
        </label>
        <input
          id="food-search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Yemek ara (ör. lahmacun, mantı, steak)"
          className="w-full min-h-[52px] pl-11 pr-4 rounded-xl bg-sand border border-line text-charcoal placeholder:text-muted/80 text-[16px] focus:outline-none focus:border-terracotta transition-colors"
        />
      </div>

      {!hasAnyPublished && (
        <div className="mt-8 rounded-[18px] bg-card border border-line p-5 text-[14px] text-muted leading-relaxed">
          Rehberdeki ilk yemeklerin besin değerleri doğrulanarak ekleniyor. Değerler
          tamamlandıkça her yemeğin kendi detay sayfası burada açılacak. Bu arada nasıl
          hesapladığımızı{' '}
          <Link
            href="/nasil-hesapliyoruz"
            className="text-charcoal underline underline-offset-2 hover:text-terracotta"
          >
            buradan okuyabilirsin
          </Link>
          .
        </div>
      )}

      {totalResults === 0 ? (
        <p className="mt-10 text-[15px] text-muted">
          &ldquo;{query}&rdquo; ile eşleşen bir yemek bulunamadı.
        </p>
      ) : (
        <div className="mt-12 space-y-12">
          {turkishFoods.length > 0 && (
            <section>
              <h2 className="font-display text-[26px] text-charcoal pb-3 border-b border-line">
                Türk mutfağı
              </h2>
              <ul className="divide-y divide-line">
                {turkishFoods.map((food) => (
                  <FoodGuideRow key={food.slug} food={food} />
                ))}
              </ul>
            </section>
          )}

          {worldFoods.length > 0 && (
            <section>
              <h2 className="font-display text-[26px] text-charcoal pb-3 border-b border-line">
                Dünya mutfağı
              </h2>
              <ul className="divide-y divide-line">
                {worldFoods.map((food) => (
                  <FoodGuideRow key={food.slug} food={food} />
                ))}
              </ul>
            </section>
          )}
        </div>
      )}

      <div className="mt-14 rounded-[22px] bg-card border border-line p-7 sm:p-9 text-center">
        <p className="font-display text-[24px] text-charcoal">
          Listede olmayan yemeğin fotoğrafını çek.
        </p>
        <div className="mt-5 flex flex-col items-center gap-2.5">
          <CtaButton location="kalori" size="md" />
          <p className="text-[13px] text-muted">{getModeNote()}</p>
        </div>
      </div>
    </div>
  );
}
