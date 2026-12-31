import React, { useEffect, useRef, useState } from 'react';
import { Check, X } from 'lucide-react';
import { trackEvent, WAITLIST_ENDPOINT } from '../config';
import { WAITLIST_FOCUS_OPTIONS } from '../data/faqs';
import { Link } from '../router';
import { useWaitlist } from './WaitlistContext';

type SubmitState =
  | { status: 'idle' }
  | { status: 'submitting' }
  | { status: 'success'; alreadyExists: boolean }
  | { status: 'error'; message: string };

export function WaitlistModal() {
  const { isOpen, sourceLocation, closeWaitlist } = useWaitlist();
  const [email, setEmail] = useState('');
  const [focus, setFocus] = useState('');
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState('');
  const [validationError, setValidationError] = useState('');
  const [submitState, setSubmitState] = useState<SubmitState>({ status: 'idle' });
  const emailInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const shouldAutoFocus =
      typeof window !== 'undefined' &&
      window.matchMedia('(pointer: fine)').matches;
    const timer = shouldAutoFocus
      ? window.setTimeout(() => {
          emailInputRef.current?.focus();
        }, 80)
      : undefined;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeWaitlist();
    };
    window.addEventListener('keydown', handleKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      if (timer !== undefined) window.clearTimeout(timer);
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, closeWaitlist]);

  useEffect(() => {
    if (!isOpen) {
      const resetTimer = window.setTimeout(() => {
        setValidationError('');
        if (submitState.status === 'success' || submitState.status === 'error') {
          setSubmitState({ status: 'idle' });
        }
      }, 200);
      return () => window.clearTimeout(resetTimer);
    }
  }, [isOpen, submitState.status]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError('');

    const trimmedEmail = email.trim();
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setValidationError('Lütfen geçerli bir e-posta adresi gir.');
      emailInputRef.current?.focus();
      return;
    }

    if (!consent) {
      setValidationError('Devam etmek için e-posta onay kutusunu işaretlemelisin.');
      return;
    }

    if (!WAITLIST_ENDPOINT) {
      console.error('Form henüz bağlı değil');
      setSubmitState({
        status: 'error',
        message: 'Bir sorun oldu, tekrar dener misin?',
      });
      return;
    }

    const urlParams = new URLSearchParams(window.location.search);
    const body = new URLSearchParams();
    body.append('email', trimmedEmail);
    body.append('odak', focus);
    body.append('kaynak_sayfa', window.location.pathname);
    body.append('utm_source', urlParams.get('utm_source') || '');
    body.append('utm_medium', urlParams.get('utm_medium') || '');
    body.append('utm_campaign', urlParams.get('utm_campaign') || '');
    body.append('onay', 'true');
    body.append('website', website);

    setSubmitState({ status: 'submitting' });

    try {
      // Content-Type başlığı bilerek ayarlanmıyor; URLSearchParams Apps Script CORS sorununu önler.
      const response = await fetch(WAITLIST_ENDPOINT, {
        method: 'POST',
        body,
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const data = (await response.json()) as {
        ok?: boolean;
        zatenVar?: boolean;
        hata?: string;
      };

      if (data && data.ok === true) {
        const alreadyExists = data.zatenVar === true;
        trackEvent('waitlist_submit', {
          konum: sourceLocation,
          odak: focus || 'secilmedi',
          zatenVar: alreadyExists,
          sonuc: 'basarili',
        });
        setSubmitState({ status: 'success', alreadyExists });
        if (!alreadyExists) {
          setEmail('');
          setFocus('');
          setConsent(false);
        }
      } else {
        trackEvent('waitlist_submit', {
          konum: sourceLocation,
          sonuc: 'hata',
          hata: data?.hata || 'yanit_ok_false',
        });
        setSubmitState({
          status: 'error',
          message: 'Bir sorun oldu, tekrar dener misin?',
        });
      }
    } catch {
      trackEvent('waitlist_submit', {
        konum: sourceLocation,
        sonuc: 'baglanti_hatasi',
      });
      setSubmitState({
        status: 'error',
        message: 'Bir sorun oldu, tekrar dener misin?',
      });
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="waitlist-modal-title"
    >
      <div
        className="modal-backdrop-enter absolute inset-0 bg-charcoal/45 backdrop-blur-[2px]"
        onClick={closeWaitlist}
        aria-hidden="true"
      />

      <div className="modal-sheet-enter relative z-10 w-full max-w-[460px] rounded-t-[24px] sm:rounded-[24px] bg-card border border-line p-6 sm:p-8 max-h-[92vh] overflow-y-auto">
        <div className="flex items-start justify-between gap-4 mb-5">
          <div>
            <h2
              id="waitlist-modal-title"
              className="font-display text-[26px] leading-[1.2] text-charcoal"
            >
              Erken erişime katıl
            </h2>
            <p className="mt-1.5 text-sm text-muted leading-relaxed">
              Porsiyonum AI App Store&apos;a çıktığı gün sana haber verelim.
            </p>
          </div>
          <button
            type="button"
            onClick={closeWaitlist}
            aria-label="Formu kapat"
            className="btn-press min-w-[40px] min-h-[40px] -mr-2 -mt-1 inline-flex items-center justify-center rounded-full text-muted hover:text-charcoal hover:bg-sand cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {submitState.status === 'success' ? (
          <div className="py-4">
            <div className="w-11 h-11 rounded-full bg-olive/15 text-olive flex items-center justify-center mb-4">
              <Check className="w-6 h-6" strokeWidth={2.5} />
            </div>
            <p className="text-base font-medium text-olive leading-relaxed">
              {submitState.alreadyExists
                ? 'Bu e-posta zaten listede. Yayına girince haber vereceğiz.'
                : 'Listedesin! Porsiyonum AI yayına girdiği gün ilk sen haber alacaksın.'}
            </p>
            <button
              type="button"
              onClick={closeWaitlist}
              className="btn-press mt-6 w-full min-h-[52px] rounded-full bg-sand text-charcoal font-medium text-[15px] hover:bg-line cursor-pointer"
            >
              Siteye dön
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div>
              <label
                htmlFor="waitlist-email"
                className="block text-sm font-medium text-charcoal mb-1.5"
              >
                E-posta adresin <span className="text-terracotta">*</span>
              </label>
              <input
                ref={emailInputRef}
                id="waitlist-email"
                name="email"
                type="email"
                required
                autoComplete="email"
                placeholder="ornek@eposta.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full min-h-[52px] px-4 rounded-xl bg-sand border border-line text-charcoal placeholder:text-muted/70 text-[16px] focus:outline-none focus:border-terracotta transition-colors"
              />
            </div>

            <div>
              <label
                htmlFor="waitlist-focus"
                className="block text-sm font-medium text-charcoal mb-1.5"
              >
                Seni en çok ne zorluyor?{' '}
                <span className="text-muted font-normal">(isteğe bağlı)</span>
              </label>
              <select
                id="waitlist-focus"
                name="odak"
                value={focus}
                onChange={(e) => setFocus(e.target.value)}
                className="w-full min-h-[52px] px-4 rounded-xl bg-sand border border-line text-charcoal text-[16px] focus:outline-none focus:border-terracotta transition-colors"
              >
                <option value="">Seçmek istemiyorum</option>
                {WAITLIST_FOCUS_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>

            {/* Spam botları için görünmez tuzak alanı */}
            <div className="hp-field" aria-hidden="true">
              <label htmlFor="waitlist-website">Website</label>
              <input
                id="waitlist-website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
              />
            </div>

            <label className="flex items-start gap-3 cursor-pointer pt-1">
              <input
                type="checkbox"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                required
                className="mt-1 h-[18px] w-[18px] shrink-0 accent-[#ca6c43] cursor-pointer rounded"
              />
              <span className="text-[13px] text-muted leading-relaxed">
                Uygulama yayına girdiğinde e-posta ile haber almak istiyorum. Kişisel
                verilerimin{' '}
                <Link
                  href="/gizlilik#aydinlatma-metni"
                  onClick={closeWaitlist}
                  className="text-charcoal underline underline-offset-2 hover:text-terracotta"
                >
                  Aydınlatma Metni
                </Link>
                &apos;nde anlatıldığı şekilde işlenmesini kabul ediyorum.
              </span>
            </label>

            {validationError && (
              <p role="alert" className="text-sm text-error font-medium">
                {validationError}
              </p>
            )}

            {submitState.status === 'error' && (
              <p role="alert" className="text-sm text-error font-medium">
                {submitState.message}
              </p>
            )}

            <button
              type="submit"
              disabled={submitState.status === 'submitting'}
              className="btn-press w-full min-h-[52px] px-6 rounded-full bg-terracotta text-cream font-medium text-[15px] hover:bg-terracotta-dark disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer"
            >
              {submitState.status === 'submitting'
                ? 'Gönderiliyor…'
                : 'Bekleme listesine katıl'}
            </button>

            <p className="text-center text-xs text-muted pt-1">
              iPhone için · İstediğin zaman tek tıkla çıkabilirsin.
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
