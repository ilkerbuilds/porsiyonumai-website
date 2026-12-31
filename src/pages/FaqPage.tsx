import { getModeNote } from '../config';
import { ALL_FAQS } from '../data/faqs';
import { Link } from '../router';
import { CtaButton } from '../components/CtaButton';

export function FaqPage() {
  return (
    <article className="max-w-[780px] mx-auto px-5 sm:px-6 pt-10 sm:pt-14 pb-10 break-words">
      <nav aria-label="Sayfa yolu" className="text-[13px] text-muted mb-6 flex items-center gap-2">
        <Link href="/" className="hover:text-charcoal transition-colors">
          Ana sayfa
        </Link>
        <span aria-hidden="true">/</span>
        <span className="text-charcoal">Sıkça sorulan sorular</span>
      </nav>

      <h1 className="font-display text-[34px] sm:text-[44px] leading-[1.1] tracking-[-0.02em] text-charcoal">
        Sıkça sorulan sorular
      </h1>
      <p className="mt-4 text-[16px] text-muted leading-relaxed">
        Porsiyonum AI kalori takip uygulaması, kullanım hakları, fotoğraf gizliliği ve
        abonelik hakkında en çok merak edilenlerin kısa cevapları.
      </p>

      <div className="mt-10 divide-y divide-line border-t border-b border-line">
        {ALL_FAQS.map((item) => (
          <section key={item.id} className="py-7">
            <h2 className="font-display text-[22px] sm:text-[24px] leading-snug text-charcoal">
              {item.question}
            </h2>
            <p className="mt-2.5 text-[16px] text-muted leading-relaxed max-w-[65ch]">
              {item.answer}
              {item.link && (
                <Link
                  href={item.link.href}
                  className="text-charcoal underline underline-offset-2 hover:text-terracotta"
                >
                  {item.link.label}
                </Link>
              )}
              {item.answerAfterLink || ''}
            </p>
          </section>
        ))}
      </div>

      <div className="mt-12 rounded-[22px] bg-card border border-line p-7 sm:p-9 text-center">
        <p className="font-display text-[24px] text-charcoal">
          Hazır olduğunda tabağını çekmeye başla.
        </p>
        <div className="mt-5 flex flex-col items-center gap-2.5">
          <CtaButton location="sss" size="md" />
          <p className="text-[13px] text-muted">{getModeNote()}</p>
        </div>
      </div>
    </article>
  );
}
