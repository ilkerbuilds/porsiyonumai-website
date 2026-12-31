import { getModeNote } from '../config';
import { Link } from '../router';
import { CtaButton } from '../components/CtaButton';

export function HowWeCalculatePage() {
  return (
    <article className="max-w-[780px] mx-auto px-5 sm:px-6 pt-10 sm:pt-14 pb-10 break-words">
      <nav aria-label="Sayfa yolu" className="text-[13px] text-muted mb-6 flex items-center gap-2">
        <Link href="/" className="hover:text-charcoal transition-colors">
          Ana sayfa
        </Link>
        <span aria-hidden="true">/</span>
        <span className="text-charcoal">Nasıl hesaplıyoruz?</span>
      </nav>

      <h1 className="font-display text-[34px] sm:text-[44px] leading-[1.1] tracking-[-0.02em] text-charcoal">
        Kaloriyi nasıl hesaplıyoruz?
      </h1>
      <p className="mt-4 text-[17px] text-muted leading-relaxed">
        Porsiyonum AI, fotoğrafındaki yemeği ve yaklaşık porsiyonunu belirleyip bunu
        besin değeri tablolarıyla eşleştirerek tahmini kalori ve makro değerlerini
        hesaplar.
      </p>

      <div className="mt-10 space-y-10 border-t border-line pt-8">
        <section>
          <h2 className="font-display text-[24px] text-charcoal">
            Fotoğraftan yemeği ve porsiyonu nasıl tahmin ediyoruz?
          </h2>
          <p className="mt-3 text-[16px] text-muted leading-relaxed max-w-[65ch]">
            Tabağının fotoğrafını çektiğinde önce görüntüdeki yiyecekler tek tek
            belirlenir. Ardından tabağın boyutuna, çorba kasesine ya da porsiyonun
            görünür doluluğuna bakarak yaklaşık gramaj tahmin edilir. Aynı yöntem yazılı
            veya sesli öğün eklediğinde de çalışır: ne yediğini ve ne kadar yediğini
            anlayıp uygun besin değerini getirir.
          </p>
        </section>

        <section>
          <h2 className="font-display text-[24px] text-charcoal">
            Besin değerlerinin kaynakları
          </h2>
          <p className="mt-3 text-[16px] text-muted leading-relaxed max-w-[65ch]">
            Kalori, protein, karbonhidrat ve yağ hesaplamalarında iki temel kaynaktan
            yararlanırız:
          </p>
          <ul className="mt-3 space-y-2 text-[16px] text-muted leading-relaxed list-disc pl-5">
            <li>
              <strong className="font-medium text-charcoal">Türk yemekleri verisi:</strong>{' '}
              Mercimek çorbası, lahmacun, mantı, kuru fasulye ve ev yemekleri gibi
              mutfağımıza özgü tariflerin porsiyon karşılıkları için kullanılır.
            </li>
            <li>
              <strong className="font-medium text-charcoal">USDA FoodData Central:</strong>{' '}
              Temel malzemeler ve steak, sushi, makarna, pancake gibi dünya mutfağı
              yemeklerinin referans değerleri için kullanılır.
            </li>
          </ul>
          <p className="mt-3 text-[15px] text-muted">
            Yemek bazlı porsiyon ve değerleri{' '}
            <Link
              href="/kalori"
              className="text-charcoal underline underline-offset-2 hover:text-terracotta"
            >
              kalori rehberinde
            </Link>{' '}
            inceleyebilirsin.
          </p>
        </section>

        <section>
          <h2 className="font-display text-[24px] text-charcoal">
            Tahminin sınırları
          </h2>
          <p className="mt-3 text-[16px] text-muted leading-relaxed max-w-[65ch]">
            Fotoğraftan yapılan kalori hesaplama her zaman yaklaşıktır; mutfak tartısı
            yerine geçmez. Özellikle yemek içindeki gizli yağ miktarı, soslar,
            kullanılan peynir ya da hamur kalınlığı ve tabak derinliği gibi fotoğraftan
            tam seçilemeyen ayrıntılar sonucu etkileyebilir. Aynı yemeğin evde ve
            restoranda hazırlanışı arasında belirgin farklar olabilir.
          </p>
        </section>

        <section>
          <h2 className="font-display text-[24px] text-charcoal">
            Sonucu nasıl düzeltirsin?
          </h2>
          <p className="mt-3 text-[16px] text-muted leading-relaxed max-w-[65ch]">
            Gelen tahmin sana farklı gelirse sonuç ekranında yemeğin adını ya da
            porsiyon miktarını tek dokunuşla değiştirebilirsin. Günlük kalori ve makro
            toplamın o anda otomatik olarak güncellenir.
          </p>
        </section>

        <section>
          <h2 className="font-display text-[24px] text-charcoal">
            Fotoğrafın ne olur?
          </h2>
          <p className="mt-3 text-[16px] text-muted leading-relaxed max-w-[65ch]">
            Fotoğrafın yalnızca yemeği tanımak için analiz edilir ve analiz tamamlandıktan
            sonra saklanmaz. Uygulama içinde yalnızca öğün kaydın tutulur: yemeğin adı,
            gramajı, kalorisi ve makro değerleri. Detaylar için{' '}
            <Link
              href="/gizlilik"
              className="text-charcoal underline underline-offset-2 hover:text-terracotta"
            >
              gizlilik politikasına
            </Link>{' '}
            bakabilirsin.
          </p>
        </section>

        <p className="text-[13px] text-muted pt-4 border-t border-line">
          Son güncelleme: 28 Aralık 2026
        </p>
      </div>

      <div className="mt-10 rounded-[22px] bg-card border border-line p-7 sm:p-9 text-center">
        <p className="font-display text-[24px] text-charcoal">
          Kendi tabağını saniyeler içinde gör.
        </p>
        <div className="mt-5 flex flex-col items-center gap-2.5">
          <CtaButton location="nasil_hesapliyoruz" size="md" />
          <p className="text-[13px] text-muted">{getModeNote()}</p>
        </div>
      </div>
    </article>
  );
}
