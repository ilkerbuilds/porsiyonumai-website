import { SUPPORT_EMAIL } from '../config';
import { Link } from '../router';

export function PrivacyPage() {
  return (
    <article className="max-w-[760px] mx-auto px-4 sm:px-6 pt-10 sm:pt-14 pb-10">
      <nav aria-label="Sayfa yolu" className="text-[13px] text-muted mb-6 flex items-center gap-2">
        <Link href="/" className="hover:text-charcoal transition-colors">
          Ana sayfa
        </Link>
        <span aria-hidden="true">/</span>
        <span className="text-charcoal">Gizlilik politikası</span>
      </nav>

      <h1 className="font-display text-[34px] sm:text-[44px] leading-[1.1] tracking-[-0.02em] text-charcoal">
        Gizlilik politikası
      </h1>
      <p className="mt-4 text-[16px] text-muted leading-relaxed">
        Bu sayfa yayın öncesinde hazırlanmış bir yer tutucudur. Nihai gizlilik
        politikası metni uygulama App Store&apos;a çıkmadan önce güncellenecektir.
      </p>

      <div className="mt-10 space-y-9 border-t border-line pt-8">
        <section>
          <h2 className="font-display text-[24px] text-charcoal">
            Uygulama ve fotoğraflar
          </h2>
          <p className="mt-3 text-[16px] text-muted leading-relaxed max-w-[65ch]">
            Fotoğrafın yalnızca yemeği tanımak için analiz edilir ve analiz bitince
            saklanmaz. Uygulamada sadece öğün bilgisi tutulur: yemeğin adı, gramı,
            kalorisi ve makroları.
          </p>
        </section>

        <section id="aydinlatma-metni" className="scroll-mt-24">
          <h2 className="font-display text-[24px] text-charcoal">
            Aydınlatma Metni
          </h2>
          <p className="mt-3 text-[16px] text-muted leading-relaxed max-w-[65ch]">
            Bekleme listesi formu aracılığıyla paylaştığın e-posta adresi ve isteğe
            bağlı tercih bilgisi, yalnızca Porsiyonum AI yayına girdiğinde sana haber
            vermek ve ürün geliştirmek amacıyla işlenecektir.
          </p>
          <p className="mt-3 text-[15px] text-muted leading-relaxed max-w-[65ch]">
            [Buraya veri sorumlusu unvanı, işleme amacı, hukuki sebep, saklama süresi ve
            başvuru haklarını içeren nihai KVKK Aydınlatma Metni eklenecektir.]
          </p>
        </section>

        <section>
          <h2 className="font-display text-[24px] text-charcoal">İletişim</h2>
          <p className="mt-3 text-[16px] text-muted leading-relaxed">
            Soruların ve veri taleplerin için{' '}
            <a
              href={`mailto:${SUPPORT_EMAIL}`}
              className="text-charcoal underline underline-offset-2 hover:text-terracotta"
            >
              {SUPPORT_EMAIL}
            </a>{' '}
            adresine yazabilirsin.
          </p>
        </section>

        <p className="text-[13px] text-muted pt-4 border-t border-line">
          Son güncelleme: 28 Aralık 2026
        </p>
      </div>
    </article>
  );
}
