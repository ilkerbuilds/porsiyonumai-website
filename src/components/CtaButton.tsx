import React from 'react';
import {
  APP_STORE_URL,
  getCtaLabel,
  LAUNCHED,
  trackEvent,
  type CtaLocation,
} from '../config';
import { useWaitlist } from './WaitlistContext';

interface CtaButtonProps {
  location: CtaLocation;
  size?: 'sm' | 'md' | 'lg';
  labelOverride?: string;
  className?: string;
  fullWidth?: boolean;
}

function AppleIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
    </svg>
  );
}

export function CtaButton({
  location,
  size = 'lg',
  labelOverride,
  className = '',
  fullWidth = false,
}: CtaButtonProps) {
  const { openWaitlist } = useWaitlist();
  const label = !LAUNCHED && labelOverride ? labelOverride : getCtaLabel();

  const sizeClasses =
    size === 'sm'
      ? 'min-h-[42px] px-4 sm:px-5 py-2 text-[13px] sm:text-sm'
      : size === 'md'
        ? 'min-h-[52px] px-7 py-3 text-[15px]'
        : 'min-h-[56px] px-8 py-3.5 text-base';

  const baseClasses = `btn-press inline-flex items-center justify-center gap-2.5 rounded-full font-medium whitespace-nowrap shrink-0 cursor-pointer ${
    fullWidth ? 'w-full' : ''
  } ${sizeClasses} ${className}`;

  if (LAUNCHED) {
    return (
      <a
        href={APP_STORE_URL || '#'}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() =>
          trackEvent('cta_click', { konum: location, mod: 'yayin' })
        }
        className={`${baseClasses} bg-charcoal text-cream hover:bg-charcoal/90`}
      >
        <AppleIcon className="w-[18px] h-[18px] shrink-0" />
        <span>{label}</span>
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={() => {
        trackEvent('cta_click', { konum: location, mod: 'bekleme' });
        openWaitlist(location);
      }}
      className={`${baseClasses} bg-terracotta text-cream hover:bg-terracotta-dark active:bg-terracotta-dark`}
    >
      <span>{label}</span>
    </button>
  );
}
