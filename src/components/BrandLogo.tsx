import { BRAND } from '../data/brand';

interface BrandLogoProps {
  tone?: 'light' | 'dark' | 'lilac';
  compact?: boolean;
}

export function BrandLogo({ tone = 'lilac', compact = false }: BrandLogoProps) {
  const isLightText = tone === 'light';

  return (
    <span className="inline-flex items-center gap-2.5 shrink-0 select-none">
      {/* Attached brand logo preserved at original 1:1 ratio, form, and colors */}
      <span className="inline-flex items-center justify-center rounded-lg overflow-hidden shrink-0 border border-[#241b35]/15 bg-[#c3b1db]">
        <img
          src={BRAND.logoUrl}
          alt={BRAND.persianName}
          className={compact ? 'w-8 h-8 object-contain' : 'w-10 h-10 object-contain'}
          referrerPolicy="no-referrer"
        />
      </span>

      <span className="flex flex-col leading-none text-right">
        <span
          className={`font-extrabold tracking-tight whitespace-nowrap ${
            compact ? 'text-sm sm:text-base' : 'text-base sm:text-lg'
          } ${isLightText ? 'text-white' : 'text-[var(--brand-text)]'}`}
        >
          {BRAND.persianName}
        </span>
        {!compact && (
          <span
            dir="ltr"
            className={`text-[10px] font-semibold tracking-[0.14em] mt-1 whitespace-nowrap ${
              isLightText
                ? 'text-[#f8f0d0]'
                : tone === 'lilac'
                  ? 'text-[#3b2d54]'
                  : 'text-[var(--brand-muted)]'
            }`}
          >
            {BRAND.latinName}
          </span>
        )}
      </span>
    </span>
  );
}
