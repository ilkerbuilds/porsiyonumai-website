import { SUPPORT_EMAIL } from '../config';
import { Link } from '../router';

export function TermsPage() {
  return (
    <article className="max-w-[760px] mx-auto px-5 sm:px-6 pt-10 sm:pt-14 pb-10 break-words">
      <nav aria-label="Sayfa yolu" className="text-[13px] text-muted mb-6 flex items-center gap-2">
        <Link href="/" className="hover:text-charcoal transition-colors">
          Ana sayfa
        </Link>
        <span aria-hidden="true">/</span>
        <span className="text-charcoal">Kullanım Koşulları</span>
      </nav>

      <h1 className="font-display text-[34px] sm:text-[44px] leading-[1.1] tracking-[-0.02em] text-charcoal">
        Kullanım Koşulları
      </h1>

      <div className="mt-10 space-y-9 border-t border-line pt-8">
        <section>
          <h2 className="font-display text-[24px] text-charcoal">
            1. Hizmetin kapsamı
          </h2>
          <p className="mt-3 text-[16px] text-muted leading-relaxed max-w-[65ch]">
            Porsiyonum AI, yemek fotoğrafları, yazılı açıklamalar veya sesli girişler
            üzerinden yaklaşık kalori ve makro (protein, karbonhidrat, yağ) değerleri
            hesaplayan ve beslenme takibini kolaylaştıran bir mobil uygulamadır. Uygulama
            şu an iOS (App Store) için sunulmaktadır.
          </p>
        </section>

        <section>
          <h2 className="font-display text-[24px] text-charcoal">
            2. Sağlık uyarısı (tıbbi tavsiye değildir)
          </h2>
          <p className="mt-3 text-[16px] text-muted leading-relaxed max-w-[65ch]">
            Porsiyonum AI&apos;da sunulan kalori, makro ve hedef değerleri bilgilendirme
            amaçlı yaklaşık tahminlerdir; tıbbi tavsiye, teşhis veya tedavi yerine
            geçmez. Özel bir sağlık durumun, alerjin veya beslenme kısıtlaman varsa
            doktoruna ya da diyetisyenine danış.
          </p>
        </section>

        <section>
          <h2 className="font-display text-[24px] text-charcoal">
            3. Hesap ve kullanım
          </h2>
          <ul className="mt-3 space-y-2.5 text-[16px] text-muted leading-relaxed max-w-[65ch] list-disc pl-5">
            <li>
              Uygulamayı giriş yapmadan misafir olarak kullanmaya başlayabilirsin.
              Misafir kayıtları cihazındaki oturuma bağlıdır; uygulamayı silip yeniden
              kurarsan bu kayıtlar geri getirilemeyebilir.
            </li>
            <li>
              İlerlemeni korumak ve kayıtlarını hesabına bağlamak için Apple ile Giriş
              veya Google ile Giriş kullanabilirsin.
            </li>
            <li>
              Hesabını ve tüm verilerini istediğin zaman uygulama içinde Profil &gt;
              Hesabı sil adımından kalıcı olarak silebilirsin.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="font-display text-[24px] text-charcoal">
            4. Ücretsiz kullanım ve Premium abonelik
          </h2>
          <ul className="mt-3 space-y-2.5 text-[16px] text-muted leading-relaxed max-w-[65ch] list-disc pl-5">
            <li>
              Ücretsiz kullanım: Günde 1 fotoğraf analizi, 1 yazılı analiz ve 1 sesli
              analiz hakkı içerir (her biri ayrı sayılır). Tekrar öğün ekleme, ilerleme
              ve seri takibi ücretsizdir.
            </li>
            <li>
              Porsiyonum AI Premium: Aylık 199,99 TL veya yıllık 899,99 TL olarak
              sunulur. Yıllık planda 7 gün ücretsiz deneme süresi bulunur; aylık planda
              ücretsiz deneme yoktur.
            </li>
            <li>
              Adil kullanım sınırı: Premium planlarda (aylık ve yıllık aynı) günde en
              fazla 5 fotoğraf analizi yapılabilir; yazılı ve sesli analizler
              sınırsızdır. Fotoğraf analizi için &quot;sınırsız&quot; kullanım sunulmaz.
            </li>
            <li>
              Ödeme ve yenileme: Tüm ödemeler Apple uygulama içi satın alma (App Store)
              üzerinden alınır. Abonelik, mevcut dönemin bitiminden en az 24 saat önce
              iptal edilmedikçe aynı fiyattan otomatik olarak yenilenir.
            </li>
            <li>
              İptal ve geri yükleme: Aboneliğini iPhone&apos;unda Ayarlar &gt; Apple
              Hesabı &gt; Abonelikler bölümünden yönetebilir veya iptal edebilirsin.
              İade talepleri Apple&apos;ın kendi kurallarına tabidir. Cihaz
              değiştirdiğinde uygulama içindeki &quot;Satın alımları geri yükle&quot;
              seçeneğini kullanabilirsin.
            </li>
            <li>
              Fiyatlar Apple tarafından bölgenize göre güncellenebilir; satın alma
              onayında gösterilen tutar geçerlidir.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="font-display text-[24px] text-charcoal">
            5. Fotoğraflar ve kullanıcı içerikleri
          </h2>
          <p className="mt-3 text-[16px] text-muted leading-relaxed max-w-[65ch]">
            Yüklediğin öğün fotoğrafları yalnızca kalori ve makro analizi için işlenir
            ve varsayılan olarak saklanmaz. Yalnızca bir sonucu hatalı bildirip
            &quot;Fotoğrafı da gönder&quot; seçeneğini işaretlersen, tanıma kalitesini
            geliştirmek amacıyla saklanabilir. Yalnızca sana ait veya paylaşmaya
            yetkili olduğun görselleri yüklemelisin.
          </p>
        </section>

        <section>
          <h2 className="font-display text-[24px] text-charcoal">
            6. Kabul edilebilir kullanım
          </h2>
          <p className="mt-3 text-[16px] text-muted leading-relaxed max-w-[65ch]">
            Uygulamayı yasalara aykırı amaçlarla kullanmamayı, hizmetin güvenliğini veya
            altyapısını bozmaya çalışmamayı, otomatik araçlarla sistemi aşırı
            yüklememeyi ve kullanım sınırlarını aşmaya yönelik girişimlerde bulunmamayı
            kabul edersin.
          </p>
        </section>

        <section>
          <h2 className="font-display text-[24px] text-charcoal">
            7. Fikri mülkiyet
          </h2>
          <p className="mt-3 text-[16px] text-muted leading-relaxed max-w-[65ch]">
            Porsiyonum AI adı, logosu, arayüz tasarımı, metinleri ve yazılımı Porsiyonum
            AI&apos;a aittir; izinsiz kopyalanamaz, dağıtılamaz veya ticari amaçla
            kullanılamaz.
          </p>
        </section>

        <section>
          <h2 className="font-display text-[24px] text-charcoal">
            8. Hizmetin sürekliliği ve değişiklikler
          </h2>
          <p className="mt-3 text-[16px] text-muted leading-relaxed max-w-[65ch]">
            Uygulamayı ve bu koşulları zaman zaman güncelleyebiliriz. Önemli
            değişiklikler uygulamada veya{' '}
            <Link
              href="/"
              className="text-charcoal underline underline-offset-2 hover:text-terracotta"
            >
              porsiyonum.app
            </Link>{' '}
            üzerinde duyurulur. Üçüncü taraf servislerden kaynaklanan kesintilerden veya
            yapay zeka analizlerindeki yaklaşık tahmin farklarından dolayı doğabilecek
            doğrudan ya da dolaylı zararlardan mevzuatın izin verdiği ölçüde sorumlu
            değiliz.
          </p>
        </section>

        <section>
          <h2 className="font-display text-[24px] text-charcoal">
            9. Uygulanacak hukuk
          </h2>
          <p className="mt-3 text-[16px] text-muted leading-relaxed max-w-[65ch]">
            Bu koşullar Türkiye Cumhuriyeti kanunlarına tabidir. Uyuşmazlıklarda
            tüketici mevzuatından doğan hakların saklıdır.
          </p>
        </section>

        <section>
          <h2 className="font-display text-[24px] text-charcoal">
            10. İletişim
          </h2>
          <p className="mt-3 text-[16px] text-muted leading-relaxed max-w-[65ch]">
            Kullanım koşullarıyla ilgili soruların için{' '}
            <a
              href={`mailto:${SUPPORT_EMAIL}`}
              className="text-charcoal underline underline-offset-2 hover:text-terracotta"
            >
              {SUPPORT_EMAIL}
            </a>{' '}
            adresine yazabilir veya uygulama içindeki Profil &gt; Sorun bildir bölümünü
            kullanabilirsin.
          </p>
        </section>

        <p className="text-[13px] text-muted pt-4 border-t border-line">
          Son güncelleme: 30 Aralık 2026
        </p>
      </div>
    </article>
  );
}
