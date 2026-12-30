import { useEffect, useState } from 'react';
import { getModeNote } from '../config';
import { CtaButton } from './CtaButton';

export function MobileStickyBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 380);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <div
      className="sticky-bar-enter md:hidden fixed bottom-0 inset-x-0 z-30 bg-cream/95 backdrop-blur-sm border-t border-line px-4 py-2.5 flex items-center justify-between gap-3"
      style={{ paddingBottom: 'max(0.625rem, env(safe-area-inset-bottom))' }}
    >
      <div className="min-w-0">
        <p className="text-[13px] font-medium text-charcoal truncate">
          Porsiyonum <span className="text-terracotta">AI</span>
        </p>
        <p className="text-[11px] text-muted truncate">{getModeNote()}</p>
      </div>
      <CtaButton
        location="sabit_bar"
        size="sm"
        className="min-h-[42px] px-4 text-[13px]"
      />
    </div>
  );
}
