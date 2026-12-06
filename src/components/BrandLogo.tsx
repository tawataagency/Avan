import { BRAND } from '../data/brand';

interface BrandLogoProps {
  tone?: 'light' | 'dark';
  compact?: boolean;
}

export function BrandLogo({ tone = 'dark', compact = false }: BrandLogoProps) {
  const isLightText = tone === 'light';

  if (BRAND.logoUrl) {
    return (
      <span className="inline-flex items-center gap-2.5 shrink-0 select-none">
        {/* Preserve original logo form, 1:1 circular emblem ratio, and authentic colors */}
        <span
          className={`inline-flex items-center justify-center rounded-full overflow-hidden aspect-square shrink-0 bg-[#F8D6DC] border ${
            compact ? 'w-9 h-9' : 'w-11 h-11'
          } ${isLightText ? 'border-white/35' : 'border-[var(--brand-primary)]/40 shadow-xs'}`}
        >
          <img
            src={BRAND.logoUrl}
            alt={`${BRAND.persianName} - ${BRAND.latinName}`}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </span>

        <span className="flex flex-col leading-none text-right">
          <span
            className={`font-extrabold tracking-tight ${
              compact ? 'text-base' : 'text-lg'
            } ${isLightText ? 'text-white' : 'text-[var(--brand-text)]'}`}
          >
            {BRAND.persianName}
          </span>
          {!compact && (
            <span
              dir="ltr"
              className={`text-[10px] font-semibold tracking-[0.12em] mt-1 ${
                isLightText ? 'text-[#FADAE0]' : 'text-[var(--brand-primary)]'
              }`}
            >
              {BRAND.latinName} · {BRAND.latinTagline}
            </span>
          )}
        </span>
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-2.5 shrink-0 select-none">
      <span
        className={`inline-flex items-center justify-center rounded-full shrink-0 font-extrabold ${
          compact ? 'w-9 h-9 text-sm' : 'w-10 h-10 text-base'
        } ${
          isLightText
            ? 'bg-[#F8D6DC] text-[#85682D]'
            : 'bg-[var(--brand-primary)] text-white'
        }`}
        aria-hidden="true"
      >
        آ
      </span>

      <span className="flex flex-col leading-none text-right">
        <span
          className={`font-extrabold tracking-tight ${
            compact ? 'text-base' : 'text-lg'
          } ${isLightText ? 'text-white' : 'text-[var(--brand-text)]'}`}
        >
          {BRAND.persianName}
        </span>
        {!compact && (
          <span
            dir="ltr"
            className={`text-[10px] font-semibold tracking-[0.14em] mt-1 ${
              isLightText ? 'text-[#FADAE0]' : 'text-[var(--brand-primary)]'
            }`}
          >
            {BRAND.latinName}
          </span>
        )}
      </span>
    </span>
  );
}
