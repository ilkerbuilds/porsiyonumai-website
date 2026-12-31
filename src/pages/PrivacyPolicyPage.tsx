import { SUPPORT_EMAIL } from '../config';
import { Link } from '../router';

export function PrivacyPolicyPage() {
  return (
    <article className="max-w-[680px] mx-auto px-5 sm:px-6 pt-12 sm:pt-16 pb-16 text-[#332D29] break-words">
      <header className="pb-8 border-b border-line">
        <Link
          href="/"
          className="inline-block text-[14px] font-medium text-[#CA6C43] hover:underline underline-offset-4 mb-6"
        >
          ← Porsiyonum AI
        </Link>
        <h1 className="font-display font-semibold text-[34px] sm:text-[42px] leading-[1.12] tracking-[-0.02em] text-[#332D29]">
          Gizlilik politikası
        </h1>
        <p className="mt-3 text-[15px] text-[#665E57]">
          Son güncelleme: 28 Aralık 2026
        </p>
      </header>

      <div className="mt-10 space-y-10 text-[16px] leading-[1.75] text-[#665E57]">
        <section className="space-y-4">
          <h2 className="font-display font-semibold text-[23px] sm:text-[25px] leading-[1.25] text-[#332D29]">
            1. Uygulamada hangi verileri tutuyoruz?
          </h2>
          <p>
            Girdiysen hedefin, boyun, kilon, yaşın ve cinsiyetin; kaydettiğin öğünler ve
            kilo kayıtların; verdiğin geri bildirimler, anket cevapların ve sorun
            bildirimlerin.
          </p>
          <p>
            Uygulamayı nasıl kullandığına dair temel olaylar: uygulamanın açılması, bir
            sonucun gösterilmesi ya da düzeltilmesi, ödeme ekranının görülmesi gibi.
            Bunları uygulamayı geliştirmek için kullanırız.
          </p>
          <p>
            Hesap açmadan kullandığında telefonuna özel bir misafir hesabı oluşturulur
            ve e-posta adresini istemeyiz. Sana nasıl hitap edeceğimizi sorarız;
            yazdıysan adını tutarız.
          </p>
          <p>
            Google ile giriş yapmayı seçersen Google&apos;ın bize ilettiği e-posta
            adresin ve adın hesabına bağlanır; misafirken tuttuğun kayıtlar bu hesaba
            taşınır.
          </p>
          <p>
            Apple ile giriş yapmayı seçersen Apple&apos;ın bize ilettiği adın ve e-posta
            adresin (veya tercih ettiysen Apple&apos;ın gizli e-posta yönlendirme adresi)
            hesabına bağlanır; misafirken tuttuğun kayıtlar bu hesaba taşınır.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="font-display font-semibold text-[23px] sm:text-[25px] leading-[1.25] text-[#332D29]">
            2. Fotoğrafların ve ses kayıtların
          </h2>
          <p>
            Çektiğin ya da galeriden seçtiğin fotoğraf yalnızca yemeği ve porsiyonu
            tanımak için bir yapay zeka modeline (Google Gemini) gönderilir. Fotoğrafı
            saklamayız.
          </p>
          <p>
            Yalnızca bir sonucu yanlış bulup &quot;Fotoğrafı da gönder&quot; seçeneğini
            kendin işaretlersen o fotoğraf, tanımayı geliştirmek için saklanır.
          </p>
          <p>
            Sesle giriş yaptığında ses kaydın yazıya çevrilmek üzere bir yapay zeka
            modeline (OpenAI) gönderilir. Ses kaydını saklamayız; yalnızca yazıya
            çevrilen öğün listesi kaydedilir.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="font-display font-semibold text-[23px] sm:text-[25px] leading-[1.25] text-[#332D29]">
            3. Abonelik ve ödeme
          </h2>
          <p>
            Ödemeler Apple üzerinden alınır; kart bilgilerini görmeyiz. Apple bize
            aboneliğinin durumunu (deneme, yenileme, iptal, iade) ve tutarını bildirir;
            bunları hesabınla birlikte tutarız.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="font-display font-semibold text-[23px] sm:text-[25px] leading-[1.25] text-[#332D29]">
            4. Reklam ve takip
          </h2>
          <p>
            Uygulamada reklam yok. Verilerini reklam amacıyla kimseyle paylaşmayız ve
            seni başka uygulamalarda ya da sitelerde takip etmeyiz.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="font-display font-semibold text-[23px] sm:text-[25px] leading-[1.25] text-[#332D29]">
            5. Bu sitede neler kaydedilir?
          </h2>
          <p>
            Bu site, yalnızca temel çalışma gereksinimleri için gerekli çerezleri ve
            anonim ziyaret istatistiklerini kullanabilir. Reklam veya üçüncü taraf takip
            çerezi kullanılmaz.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="font-display font-semibold text-[23px] sm:text-[25px] leading-[1.25] text-[#332D29]">
            6. Verilerini silme
          </h2>
          <p>
            Uygulamada Profil &gt; Hesabı sil ile hesabın, öğünlerin, kilo kayıtların,
            geri bildirimlerin ve saklanmasına izin verdiğin fotoğraflar kalıcı olarak
            silinir. Apple ile giriş yaptıysan hesap silme sırasında Apple bağlantısının
            da kaldırılması sağlanır.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="font-display font-semibold text-[23px] sm:text-[25px] leading-[1.25] text-[#332D29]">
            7. Sağlık uyarısı
          </h2>
          <p>
            Kalori ve makro değerleri tahmindir; tıbbi tavsiye yerine geçmez. Bir sağlık
            sorunun varsa diyetisyenine ya da doktoruna danış.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="font-display font-semibold text-[23px] sm:text-[25px] leading-[1.25] text-[#332D29]">
            8. Bize ulaş
          </h2>
          <p>
            Sorularını ve taleplerini{' '}
            <a
              href={`mailto:${SUPPORT_EMAIL}`}
              className="text-[#CA6C43] underline underline-offset-4 hover:text-terracotta-dark transition-colors"
            >
              {SUPPORT_EMAIL}
            </a>{' '}
            adresine yazabilir ya da uygulamada Profil &gt; Sorun bildir / öneri gönder
            üzerinden iletebilirsin.
          </p>
        </section>
      </div>
    </article>
  );
}
