import { SUPPORT_EMAIL } from '../config';
import { Link } from '../router';

export function TermsPage() {
  return (
    <article className="max-w-[760px] mx-auto px-4 sm:px-6 pt-10 sm:pt-14 pb-10">
      <nav aria-label="Sayfa yolu" className="text-[13px] text-muted mb-6 flex items-center gap-2">
        <Link href="/" className="hover:text-charcoal transition-colors">
          Ana sayfa
        </Link>
        <span aria-hidden="true">/</span>
        <span className="text-charcoal">Kullanım koşulları</span>
      </nav>

      <h1 className="font-display text-[34px] sm:text-[44px] leading-[1.1] tracking-[-0.02em] text-charcoal">
        Kullanım koşulları
      </h1>
      <p className="mt-4 text-[16px] text-muted leading-relaxed">
        Bu sayfa yayın öncesinde hazırlanmış bir yer tutucudur. Nihai kullanım
        koşulları metni uygulama yayına girmeden önce bu alana eklenecektir.
      </p>

      <div className="mt-10 space-y-8 border-t border-line pt-8">
        <section>
          <h2 className="font-display text-[24px] text-charcoal">Genel bilgiler</h2>
          <p className="mt-3 text-[16px] text-muted leading-relaxed max-w-[65ch]">
            Porsiyonum AI&apos;da sunulan kalori ve makro değerleri bilgilendirme
            amaçlı yaklaşık tahminlerdir; tıbbi tavsiye, teşhis veya tedavi yerine
            geçmez.
          </p>
          <p className="mt-3 text-[15px] text-muted leading-relaxed max-w-[65ch]">
            [Buraya hizmet kapsamı, abonelik koşulları, sorumluluk sınırları ve
            yürürlükteki mevzuata ilişkin nihai kullanım koşulları metni eklenecektir.]
          </p>
        </section>

        <section>
          <h2 className="font-display text-[24px] text-charcoal">İletişim</h2>
          <p className="mt-3 text-[16px] text-muted leading-relaxed">
            Soruların için{' '}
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
