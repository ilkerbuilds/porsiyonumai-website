import { ArrowRight } from 'lucide-react';
import { getModeNote } from '../config';
import {
  FOOD_IMAGES_BY_SLUG,
  getPer100g,
  getPublishedFoodBySlug,
  PUBLISHED_FOODS,
} from '../data/foods';
import { getFoodFaqs } from '../seo';
import { Link } from '../router';
import { CtaButton } from '../components/CtaButton';
import { FaqAccordion } from '../components/FaqAccordion';

function formatNumberTr(value: number): string {
  return value.toLocaleString('tr-TR', { maximumFractionDigits: 1 });
}

export function FoodDetailPage({ slug }: { slug: string }) {
  const food = getPublishedFoodBySlug(slug);

  if (
    !food ||
    food.porsiyon_g === null ||
    food.kcal === null ||
    food.protein_g === null ||
    food.karbonhidrat_g === null ||
    food.yag_g === null
  ) {
    return (
      <div className="max-w-[680px] mx-auto px-4 sm:px-6 pt-16 pb-16 text-center">
        <h1 className="font-display text-[32px] sm:text-[40px] text-charcoal">
          Bu yemek sayfası henüz yayında değil
        </h1>
        <p className="mt-4 text-[16px] text-muted leading-relaxed">
          Besin değerleri doğrulandıktan sonra bu sayfa otomatik olarak yayınlanacak.
          Şimdi kalori rehberine dönebilirsin.
        </p>
        <div className="mt-8">
          <Link
            href="/kalori"
            className="inline-flex items-center gap-2 min-h-[52px] px-7 rounded-full bg-sand text-charcoal font-medium hover:bg-line transition-colors"
          >
            <span>Kalori rehberine dön</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    );
  }

  const lower = food.ad.toLocaleLowerCase('tr-TR');
  const img = FOOD_IMAGES_BY_SLUG[food.slug];
  const faqs = getFoodFaqs(food);
  const similarFoods = PUBLISHED_FOODS.filter(
    (item) => item.slug !== food.slug
  ).slice(0, 4);

  const per100 = {
    kcal: getPer100g(food.kcal, food.porsiyon_g),
    protein: getPer100g(food.protein_g, food.porsiyon_g),
    carb: getPer100g(food.karbonhidrat_g, food.porsiyon_g),
    fat: getPer100g(food.yag_g, food.porsiyon_g),
  };

  return (
    <article className="max-w-[820px] mx-auto px-4 sm:px-6 pt-10 sm:pt-14 pb-10">
      <nav aria-label="Sayfa yolu" className="text-[13px] text-muted mb-6 flex items-center gap-2 flex-wrap">
        <Link href="/" className="hover:text-charcoal transition-colors">
          Ana sayfa
        </Link>
        <span aria-hidden="true">/</span>
        <Link href="/kalori" className="hover:text-charcoal transition-colors">
          Kalori rehberi
        </Link>
        <span aria-hidden="true">/</span>
        <span className="text-charcoal">{food.ad}</span>
      </nav>

      <h1 className="font-display text-[34px] sm:text-[44px] leading-[1.1] tracking-[-0.02em] text-charcoal">
        {food.ad} Kaç Kalori?
      </h1>

      {/* AI arama araçları için ilk paragraf net cevap */}
      <p className="mt-4 text-[18px] text-charcoal leading-relaxed">
        1 {food.porsiyon_etiketi} ({formatNumberTr(food.porsiyon_g)} g) {lower} yaklaşık{' '}
        <strong className="font-semibold tabular-nums">{formatNumberTr(food.kcal)}</strong>{' '}
        kaloridir.
      </p>

      {img && (
        <div className="mt-7 overflow-hidden rounded-[22px] bg-sand border border-line aspect-[16/10]">
          <img
            src={img.src}
            alt={img.alt}
            width={800}
            height={500}
            decoding="async"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>
      )}

      {/* Besin değerleri tablosu */}
      <section className="mt-10">
        <h2 className="font-display text-[24px] text-charcoal mb-4">
          Porsiyon ve besin değerleri
        </h2>
        <div className="rounded-[20px] bg-card border border-line overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-[15px] border-collapse">
              <thead>
                <tr className="border-b border-line text-[13px] text-muted">
                  <th className="text-left font-medium py-3.5 px-5">Besin değeri</th>
                  <th className="text-right font-medium py-3.5 px-5 tabular-nums whitespace-nowrap">
                    {food.porsiyon_etiketi} ({formatNumberTr(food.porsiyon_g)} g)
                  </th>
                  <th className="text-right font-medium py-3.5 px-5 tabular-nums whitespace-nowrap">
                    100 g için
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line tabular-nums">
                <tr>
                  <td className="py-3.5 px-5 font-medium text-charcoal">Kalori</td>
                  <td className="py-3.5 px-5 text-right font-semibold text-charcoal">
                    {formatNumberTr(food.kcal)} kcal
                  </td>
                  <td className="py-3.5 px-5 text-right text-muted">
                    {formatNumberTr(per100.kcal)} kcal
                  </td>
                </tr>
                <tr>
                  <td className="py-3.5 px-5 font-medium text-terracotta">Protein</td>
                  <td className="py-3.5 px-5 text-right font-medium text-charcoal">
                    {formatNumberTr(food.protein_g)} g
                  </td>
                  <td className="py-3.5 px-5 text-right text-muted">
                    {formatNumberTr(per100.protein)} g
                  </td>
                </tr>
                <tr>
                  <td className="py-3.5 px-5 font-medium text-[#9f7024]">
                    Karbonhidrat
                  </td>
                  <td className="py-3.5 px-5 text-right font-medium text-charcoal">
                    {formatNumberTr(food.karbonhidrat_g)} g
                  </td>
                  <td className="py-3.5 px-5 text-right text-muted">
                    {formatNumberTr(per100.carb)} g
                  </td>
                </tr>
                <tr>
                  <td className="py-3.5 px-5 font-medium text-slate-blue">Yağ</td>
                  <td className="py-3.5 px-5 text-right font-medium text-charcoal">
                    {formatNumberTr(food.yag_g)} g
                  </td>
                  <td className="py-3.5 px-5 text-right text-muted">
                    {formatNumberTr(per100.fat)} g
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Kaloriyi ne etkiler? */}
      <section className="mt-10">
        <h2 className="font-display text-[24px] text-charcoal">
          Kaloriyi ne etkiler?
        </h2>
        <p className="mt-3 text-[16px] text-muted leading-relaxed max-w-[65ch]">
          Aynı yemeğin gerçek kalori değeri mutfağa ve tarife göre değişebilir. En çok
          fark yaratan üç etken şunlardır:
        </p>
        <ul className="mt-3 space-y-2 text-[16px] text-muted leading-relaxed list-disc pl-5">
          <li>
            <strong className="font-medium text-charcoal">Yağ ve sos miktarı:</strong>{' '}
            Üzerine gezdirilen tereyağı, zeytinyağı ya da soslar toplam enerjiyi hızlıca
            yükseltebilir.
          </li>
          <li>
            <strong className="font-medium text-charcoal">Porsiyon büyüklüğü:</strong>{' '}
            Ev tabağıyla restoran porsiyonu arasında ciddi gramaj farkı olabilir.
          </li>
          <li>
            <strong className="font-medium text-charcoal">Pişirme şekli:</strong>{' '}
            Fırın, ızgara veya tava yöntemleri ile kullanılan malzeme oranları makroları
            değiştirir.
          </li>
        </ul>
      </section>

      {/* 3 kısa SSS */}
      <section className="mt-10">
        <h2 className="font-display text-[24px] text-charcoal mb-4">
          {food.ad} hakkında kısa sorular
        </h2>
        <FaqAccordion items={faqs} />
      </section>

      {/* Benzer yemekler */}
      {similarFoods.length > 0 && (
        <section className="mt-10">
          <h2 className="font-display text-[24px] text-charcoal mb-4">
            Benzer yemekler
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {similarFoods.map((item) => (
              <Link
                key={item.slug}
                href={`/kalori/${item.slug}`}
                className="rounded-[16px] bg-card border border-line px-5 py-4 flex items-center justify-between gap-3 hover:border-terracotta/50 transition-colors"
              >
                <span className="font-medium text-[15px] text-charcoal">{item.ad}</span>
                <span className="text-[13px] text-muted tabular-nums whitespace-nowrap">
                  {item.porsiyon_etiketi}
                  {item.kcal !== null ? ` · ${formatNumberTr(item.kcal)} kcal` : ''}
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Çağrı kutusu */}
      <div className="mt-12 rounded-[22px] bg-card border border-line p-7 sm:p-9 text-center">
        <p className="font-display text-[24px] text-charcoal">
          Kendi tabağını fotoğrafla hesapla
        </p>
        <p className="mt-2 text-[15px] text-muted">
          Porsiyonum AI, yemeğinin porsiyonunu ve makrolarını saniyeler içinde tahmin
          eder.
        </p>
        <div className="mt-5 flex flex-col items-center gap-2.5">
          <CtaButton
            location="yemek_sayfasi"
            size="md"
            labelOverride="Kendi tabağını fotoğrafla hesapla"
          />
          <p className="text-[13px] text-muted">{getModeNote()}</p>
        </div>
      </div>

      {/* Kaynak ve tarih */}
      <div className="mt-8 pt-4 border-t border-line text-[13px] text-muted flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <p>
          Kaynak: {food.kaynak || 'Türk yemekleri verisi ve USDA FoodData Central'}
        </p>
        {food.guncelleme_tarihi && <p>Son güncelleme: {food.guncelleme_tarihi}</p>}
      </div>
    </article>
  );
}
