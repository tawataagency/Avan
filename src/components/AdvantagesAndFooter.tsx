import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ChevronUp,
  ChevronDown,
  Crown,
  MapPin,
  Truck,
  Sparkles,
  Phone,
  HeartHandshake,
} from 'lucide-react';
import { BRAND } from '../data/brand';
import { CATEGORIES, type CategoryId } from '../data/categories';
import { useStore } from '../context/StoreContext';
import { BrandLogo } from './BrandLogo';

const HIGHLIGHTS = [
  {
    id: 'h-1',
    title: 'سایز ۳ ماه تا ۱۵ سال',
    desc: 'نوزادی، کودک و نوجوان دختر',
    icon: Crown,
  },
  {
    id: 'h-2',
    title: 'خرید حضوری اصفهان',
    desc: 'مجتمع تجاری پارک، پلاک ۲۴۲',
    icon: MapPin,
  },
  {
    id: 'h-3',
    title: 'ارسال به سراسر ایران',
    desc: 'بسته‌بندی مرتب و ایمن',
    icon: Truck,
  },
  {
    id: 'h-4',
    title: 'آستر نخی ضدحساسیت',
    desc: 'الیاف لطیف و راحت در جشن',
    icon: HeartHandshake,
  },
  {
    id: 'h-5',
    title: 'انتخاب شفاف سایز و رنگ',
    desc: 'بررسی تنوع قبل از سفارش',
    icon: Sparkles,
  },
  {
    id: 'h-6',
    title: 'مشاوره تماس مستقیم',
    desc: `پاسخگویی: ${BRAND.phone}`,
    icon: Phone,
  },
];

interface FooterAccordionGroup {
  id: string;
  title: string;
  links: { label: string; category?: CategoryId; productId?: string; action?: 'info' | 'mag' }[];
}

const FOOTER_GROUPS: FooterAccordionGroup[] = [
  {
    id: 'fg-categories',
    title: 'دسته‌بندی لباس‌ها',
    links: CATEGORIES.filter((c) => c.id !== 'all').map((c) => ({
      label: c.title,
      category: c.id,
    })),
  },
  {
    id: 'fg-featured',
    title: 'مدل‌های منتخب آوان',
    links: [
      { label: 'پیراهن مجلسی رُز طلایی', productId: 'avan-rose-tulle-princess' },
      { label: 'پیراهن گیپور مروارید عاجی', productId: 'avan-ivory-guipure-lace' },
      { label: 'پیراهن حریر پلیسه نوجوان', productId: 'avan-teen-champagne-pleated' },
      { label: 'ست تولد نوزادی گل‌دوزی‌شده', productId: 'avan-baby-floral-birthday' },
    ],
  },
  {
    id: 'fg-guide',
    title: 'راهنما و شعبه حضوری',
    links: [
      { label: 'مجله و راهنمای سایز آوان', action: 'mag' },
      { label: 'آدرس شعبه اصفهان و تماس', action: 'info' },
      { label: 'شرایط ارسال سراسری', action: 'info' },
    ],
  },
];

export function AdvantagesAndFooter() {
  const navigate = useNavigate();
  const { setActiveCategory, setIsPreviewInfoOpen } = useStore();
  const [openAccordion, setOpenAccordion] = useState<string | null>('fg-categories');

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLinkClick = (
    item: FooterAccordionGroup['links'][number]
  ) => {
    if (item.productId) {
      navigate(`/product/${item.productId}`);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (item.category) {
      setActiveCategory(item.category);
      navigate('/');
      window.setTimeout(() => {
        document.getElementById('catalog-section')?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else if (item.action === 'mag') {
      navigate('/');
      window.setTimeout(() => {
        document.getElementById('magazine-section')?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      setIsPreviewInfoOpen(true);
    }
  };

  return (
    <>
      {/* Storefront Highlights Strip */}
      <section className="py-8 sm:py-10">
        <div className="max-w-[1340px] mx-auto px-3 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 mb-6">
            <div className="flex-1 h-px bg-[var(--brand-border)]" aria-hidden="true" />
            <h2 className="text-base sm:text-xl font-extrabold text-[var(--brand-text)] whitespace-nowrap">
              ویژگی‌های خرید از فروشگاه {BRAND.persianName}
            </h2>
            <div className="flex-1 h-px bg-[var(--brand-border)]" aria-hidden="true" />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 sm:gap-4">
            {HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.id}
                  className="bg-[var(--brand-surface)] rounded-2xl border border-[var(--brand-border)] p-3.5 sm:p-5 flex flex-col items-center text-center shadow-xs"
                >
                  <div className="w-11 h-11 rounded-2xl bg-[var(--brand-primary-soft)] text-[var(--brand-primary)] flex items-center justify-center mb-3">
                    <Icon className="w-5 h-5" strokeWidth={1.7} />
                  </div>
                  <h3 className="text-xs sm:text-sm font-bold text-[var(--brand-text)]">
                    {item.title}
                  </h3>
                  <p className="text-[11px] text-[var(--brand-muted)] mt-1 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Blush Pink Curved-Notch Footer Matching Avan Logo */}
      <footer className="relative bg-[var(--brand-blush)] text-[var(--brand-text)] mt-4 pt-6 pb-24 md:pb-8 border-t border-[var(--brand-blush-border)]">
        {/* Desktop Curved Light Notch for "بازگشت به بالا" */}
        <div className="hidden md:flex justify-center -mt-6 mb-6">
          <button
            type="button"
            onClick={scrollToTop}
            className="bg-[var(--brand-background)] text-[var(--brand-text)] hover:text-[var(--brand-primary)] rounded-b-2xl px-6 py-2.5 inline-flex items-center gap-2 text-xs font-bold shadow-sm transition-colors cursor-pointer"
          >
            <span>بازگشت به بالا</span>
            <ChevronUp className="w-4 h-4" />
          </button>
        </div>

        <div className="max-w-[1340px] mx-auto px-4 sm:px-6 lg:px-8">
          {/* Top Brand Bar + Mobile Back-to-Top */}
          <div className="flex items-center justify-between gap-4 pb-6 border-b border-[var(--brand-blush-border)]">
            <Link to="/" onClick={scrollToTop}>
              <BrandLogo tone="dark" />
            </Link>

            <button
              type="button"
              onClick={scrollToTop}
              className="md:hidden inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/70 hover:bg-white text-xs font-semibold text-[var(--brand-text)] border border-[var(--brand-blush-border)] cursor-pointer"
            >
              <span>برگشت به بالا</span>
              <ChevronUp className="w-4 h-4 text-[var(--brand-primary)]" />
            </button>
          </div>

          {/* Desktop Columns vs Mobile Accordions */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 py-7">
            <div className="md:col-span-5 space-y-3">
              <h3 className="text-sm font-bold text-[var(--brand-text)]">
                فروشگاه {BRAND.persianName} ({BRAND.latinName}) — {BRAND.domainTitle}
              </h3>
              <p className="text-xs sm:text-sm text-[var(--brand-text)]/85 leading-relaxed max-w-md">
                {BRAND.description}
              </p>

              <div className="pt-1 space-y-1.5 text-xs text-[var(--brand-text)]/90">
                <p className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-[var(--brand-primary)] shrink-0 mt-0.5" />
                  <span>{BRAND.address}</span>
                </p>
                <p className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-[var(--brand-primary)] shrink-0" />
                  <span>تلفن تماس:</span>
                  <a
                    href={BRAND.phoneHref}
                    dir="ltr"
                    className="font-bold text-[var(--brand-primary)] hover:underline tabular-nums"
                  >
                    {BRAND.phone}
                  </a>
                </p>
                <p className="flex items-center gap-2">
                  <Truck className="w-4 h-4 text-[var(--brand-primary)] shrink-0" />
                  <span>{BRAND.shippingScope}</span>
                </p>
              </div>
            </div>

            {/* Desktop Link Columns */}
            <div className="hidden md:grid md:col-span-7 grid-cols-3 gap-6">
              {FOOTER_GROUPS.map((group) => (
                <div key={group.id}>
                  <h4 className="text-sm font-bold text-[var(--brand-text)] mb-3">{group.title}</h4>
                  <ul className="space-y-2">
                    {group.links.map((lnk) => (
                      <li key={lnk.label}>
                        <button
                          type="button"
                          onClick={() => handleLinkClick(lnk)}
                          className="text-xs text-[var(--brand-text)]/85 hover:text-[var(--brand-primary)] transition-colors inline-flex items-center gap-2 cursor-pointer text-right font-medium"
                        >
                          <span
                            className="w-1.5 h-1.5 rounded-full bg-[var(--brand-primary)] shrink-0"
                            aria-hidden="true"
                          />
                          <span>{lnk.label}</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Mobile Accordion Link Groups */}
            <div className="md:hidden space-y-2.5">
              {FOOTER_GROUPS.map((group) => {
                const isOpen = openAccordion === group.id;
                return (
                  <div
                    key={group.id}
                    className="rounded-2xl bg-white/65 overflow-hidden border border-[var(--brand-blush-border)]"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenAccordion(isOpen ? null : group.id)}
                      aria-expanded={isOpen}
                      className="w-full px-4 py-3 flex items-center justify-between text-xs font-bold text-[var(--brand-text)] cursor-pointer"
                    >
                      <span>{group.title}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-[var(--brand-primary)] transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <ul className="px-4 pb-3 space-y-2 border-t border-[var(--brand-blush-border)] pt-2.5">
                        {group.links.map((lnk) => (
                          <li key={lnk.label}>
                            <button
                              type="button"
                              onClick={() => handleLinkClick(lnk)}
                              className="text-xs text-[var(--brand-text)]/85 hover:text-[var(--brand-primary)] w-full text-right py-1 cursor-pointer font-medium"
                            >
                              {lnk.label}
                            </button>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Required Small Design Preview Disclaimer */}
          <div className="pt-4 border-t border-[var(--brand-blush-border)] flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-[var(--brand-muted)]">
            <p>{BRAND.previewNotice}</p>
            <p dir="ltr" className="font-semibold text-[var(--brand-primary)]">
              {BRAND.latinName} · {BRAND.latinTagline}
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
