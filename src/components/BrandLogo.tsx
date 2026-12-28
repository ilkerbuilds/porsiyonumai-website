import { ASSET_PATHS } from '../config';

interface BrandLogoProps {
  size?: 'sm' | 'md';
  className?: string;
}

export function BrandLogo({ size = 'md', className = '' }: BrandLogoProps) {
  const imgSize = size === 'sm' ? 'h-[26px] w-[26px]' : 'h-[28px] w-[28px]';
  const textSize = size === 'sm' ? 'text-[19px]' : 'text-[21px]';

  return (
    <span className={`inline-flex items-center gap-2 whitespace-nowrap shrink-0 ${className}`}>
      <img
        src={ASSET_PATHS.logoMark}
        alt="Porsiyonum AI logosu"
        width={28}
        height={28}
        className={`${imgSize} object-contain shrink-0`}
        decoding="async"
      />
      <span className={`font-display font-semibold tracking-[-0.02em] leading-none ${textSize}`}>
        <span className="text-charcoal">Porsiyonum</span>{' '}
        <span className="text-terracotta">AI</span>
      </span>
    </span>
  );
}
