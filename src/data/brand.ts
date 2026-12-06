export interface BrandPalette {
  primary: string;
  primaryHover: string;
  primarySoft: string;
  secondary: string;
  blush: string;
  blushBorder: string;
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  muted: string;
  border: string;
  dark: string;
  darkElevated: string;
}

export interface BrandConfig {
  id: string;
  persianName: string;
  latinName: string;
  latinTagline: string;
  domainTitle: string;
  slogan: string;
  description: string;
  previewNotice: string;
  address: string;
  phone: string;
  phoneHref: string;
  shippingScope: string;
  ageRangeLabel: string;
  logoUrl?: string;
  palette: BrandPalette;
  searchKeywords: string[];
}

export const BRAND: BrandConfig = {
  id: 'avan',
  persianName: 'آوان',
  latinName: 'Avan',
  latinTagline: 'Girls clothes',
  domainTitle: 'فروشگاه لباس مهمانی و مجلسی دخترانه',
  slogan: 'شکوه و لطافت در هر جشن',
  description:
    'فروشگاه تخصصی آوان — عرضه انواع لباس مهمانی و مجلسی دخترانه، پیراهن‌های شیک و لباس‌های مناسب جشن، تولد و مراسم خاص از ۳ ماه تا ۱۵ سال، با امکان خرید حضوری در اصفهان و ارسال به سراسر ایران.',
  previewNotice:
    'پیش‌نمایش طراحی فروشگاه آوان؛ محصولات، قیمت‌ها و موجودی درج‌شده نمونه هستند.',
  address: 'اصفهان، چهارباغ بالا، مجتمع تجاری پارک، طبقه منفی دو، پلاک ۲۴۲',
  phone: '۰۹۱۳۶۶۰۱۸۸۸',
  phoneHref: 'tel:09136601888',
  shippingScope: 'ارسال به سراسر ایران و امکان خرید حضوری',
  ageRangeLabel: 'سایزبندی ۳ ماه تا ۱۵ سال',
  logoUrl: `${import.meta.env.BASE_URL}assets/aistudio/photo_5811900671110877809_x_c456b0f2.jpg`,
  palette: {
    primary: '#c24267',
    primaryHover: '#a83456',
    primarySoft: 'rgba(217, 79, 118, 0.13)',
    secondary: '#d94f76',
    blush: '#f8d6dc',
    blushBorder: '#efaec0',
    background: '#fff4f7',
    surface: '#fffafc',
    surfaceAlt: '#fce3e9',
    text: '#4a1828',
    muted: '#8a4f62',
    border: '#f5cad6',
    dark: '#9e2f50',
    darkElevated: '#b83b5e',
  },
  searchKeywords: [
    'پیراهن مجلسی',
    'لباس تولد نوزاد',
    'پیراهن تور و گیپور',
    'لباس نوجوان',
    'مخمل مجلسی',
    'تل و پاپیون',
  ],
};

export function getBrandStorageKey(key: string): string {
  return `${BRAND.id}_${key}`;
}

export function applyBrandCssVariables(palette: BrandPalette = BRAND.palette): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.style.setProperty('--brand-primary', palette.primary);
  root.style.setProperty('--brand-primary-hover', palette.primaryHover);
  root.style.setProperty('--brand-primary-soft', palette.primarySoft);
  root.style.setProperty('--brand-secondary', palette.secondary);
  root.style.setProperty('--brand-blush', palette.blush);
  root.style.setProperty('--brand-blush-border', palette.blushBorder);
  root.style.setProperty('--brand-background', palette.background);
  root.style.setProperty('--brand-surface', palette.surface);
  root.style.setProperty('--brand-surface-alt', palette.surfaceAlt);
  root.style.setProperty('--brand-text', palette.text);
  root.style.setProperty('--brand-muted', palette.muted);
  root.style.setProperty('--brand-border', palette.border);
  root.style.setProperty('--brand-dark', palette.dark);
  root.style.setProperty('--brand-dark-elevated', palette.darkElevated);
}
