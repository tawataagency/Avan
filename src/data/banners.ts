import type { CategoryId } from './categories';

import heroBoutiqueImg from '../assets/images/hero_avan_party_dresses_1796563190179.jpg';
import blushTulleImg from '../assets/images/product_avan_blush_tulle_1796563191300.jpg';
import ivoryLaceImg from '../assets/images/product_avan_ivory_lace_1796563191790.jpg';
import emeraldVelvetImg from '../assets/images/product_avan_emerald_velvet_1796563191349.jpg';
import teenChampagneImg from '../assets/images/product_avan_teen_champagne_1796563192143.jpg';
import babyFloralImg from '../assets/images/product_avan_baby_romper_1796563191981.jpg';
import pearlHeadbandSvg from '../assets/images/accessory_pearl_headband.svg';

export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  targetProductId?: string;
  targetCategory?: CategoryId;
  image: string;
  gradientBg: string;
}

export interface PromoQuadCard {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
  surfaceGradient: string;
}

export interface PartnerBrand {
  id: string;
  name: string;
  subtitle: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-collection',
    eyebrow: 'کالکشن ویژه مجلسی و مهمانی آوان (۳ ماه تا ۱۵ سال)',
    title: 'شکوه و لطافت در هر جشن',
    subtitle:
      'انواع پیراهن‌های شیک، تور، گیپور و مخمل دخترانه برای جشن، تولد و مراسم خاص — خرید حضوری در اصفهان و ارسال به سراسر ایران',
    ctaLabel: 'مشاهده پیراهن رُز طلایی',
    targetProductId: 'avan-rose-tulle-princess',
    image: heroBoutiqueImg,
    gradientBg: 'from-[#8F2445] via-[#C24267] to-[#EA9AB2]',
  },
  {
    id: 'slide-teen',
    eyebrow: 'کلکسیون اختصاصی ۸ تا ۱۵ سال',
    title: 'استایل مجلسی و باوقار دختران نوجوان',
    subtitle:
      'پیراهن‌های حریر پلیسه و ساتن خوش‌فرم با برش مدرن برای مهمانی‌ها، عقد و دورهمی‌های خانوادگی',
    ctaLabel: 'مشاهده مدل‌های نوجوان',
    targetCategory: 'junior-teen',
    image: teenChampagneImg,
    gradientBg: 'from-[#9E2F50] via-[#D05478] to-[#F3B6C6]',
  },
  {
    id: 'slide-baby',
    eyebrow: 'جشن تولد و نوزادی ۳ تا ۲۴ ماه',
    title: 'لطافت کتان و تور برای فرشته‌های کوچک',
    subtitle:
      'ست‌های تولد و پیراهن‌های نوزادی با آستر ۱۰۰٪ نخ‌پنبه ضدحساسیت همراه با هدبند ست',
    ctaLabel: 'مشاهده ست‌های نوزادی',
    targetProductId: 'avan-baby-floral-birthday',
    image: babyFloralImg,
    gradientBg: 'from-[#A83456] via-[#D96587] to-[#F8D6DC]',
  },
];

export const QUAD_BANNERS: PromoQuadCard[] = [
  {
    id: 'quad-baby',
    tag: '۳ تا ۲۴ ماه',
    title: 'نوزادی و جشن تولد',
    subtitle: 'آستر نخی نرم و لطیف',
    categoryId: 'baby-party',
    image: babyFloralImg,
    surfaceGradient: 'from-[#B83B5E] via-[#D15578] to-[#E88CA5]',
  },
  {
    id: 'quad-toddler',
    tag: '۲ تا ۷ سال',
    title: 'پیراهن‌های تور و گیپور',
    subtitle: 'پرنسسی و خوش‌تن‌خور',
    categoryId: 'toddler-formal',
    image: blushTulleImg,
    surfaceGradient: 'from-[#9E2F50] via-[#C24267] to-[#DF7693]',
  },
  {
    id: 'quad-teen',
    tag: '۸ تا ۱۵ سال',
    title: 'مجلسی شیک نوجوان',
    subtitle: 'حریر پلیسه و ساتن',
    categoryId: 'junior-teen',
    image: teenChampagneImg,
    surfaceGradient: 'from-[#A83456] via-[#C84A6F] to-[#E58AA3]',
  },
  {
    id: 'quad-accessories',
    tag: 'تکمیل استایل',
    title: 'تل مروارید و پاپیون',
    subtitle: 'ست هماهنگ با پیراهن',
    categoryId: 'accessories',
    image: pearlHeadbandSvg,
    surfaceGradient: 'from-[#C24267] via-[#D96083] to-[#F0A6BA]',
  },
];

export const PARTNER_BRANDS_ROW_1: PartnerBrand[] = [
  { id: 'f-tulle', name: 'تور فرانسه چندلایه', subtitle: 'فرم پف‌دار سبک و مجلسی' },
  { id: 'f-cotton', name: 'آستر ۱۰۰٪ نخ‌پنبه', subtitle: 'لطیف و ضدحساسیت برای پوست کودک' },
  { id: 'f-guipure', name: 'گیپور و دانتل برجسته', subtitle: 'دوخت ظریف و ماندگار' },
  { id: 'f-velvet', name: 'مخمل لطیف مجلسی', subtitle: 'درخشش ملایم برای فصول خنک' },
  { id: 'f-chiffon', name: 'حریر کرپ پلیسه', subtitle: 'مناسب استایل دختران نوجوان' },
  { id: 'f-satin', name: 'ساتن مات ابریشمی', subtitle: 'ایستایی شیک در جشن‌های رسمی' },
];

export const PARTNER_BRANDS_ROW_2: PartnerBrand[] = [
  { id: 's-age-baby', name: 'سایزبندی ۳ تا ۲۴ ماه', subtitle: 'لباس نوزادی و تولد یک‌سالگی' },
  { id: 's-age-kids', name: 'سایزبندی ۲ تا ۷ سال', subtitle: 'پیراهن‌های پرنسسی و مهمانی' },
  { id: 's-age-teen', name: 'سایزبندی ۸ تا ۱۵ سال', subtitle: 'مدل‌های شیک و مدرن نوجوان' },
  { id: 's-isfahan', name: 'خرید حضوری در اصفهان', subtitle: 'چهارباغ بالا، مجتمع پارک، پلاک ۲۴۲' },
  { id: 's-iran', name: 'ارسال به سراسر ایران', subtitle: 'بسته‌بندی مرتب و ارسال مطمئن' },
  { id: 's-consult', name: 'مشاوره انتخاب سایز', subtitle: 'پاسخگویی سریع در ۰۹۱۳۶۶۰۱۸۸۸' },
];

export const CATEGORY_SPOTLIGHT_BANNERS: {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
}[] = [
  {
    id: 'spot-ivory',
    title: 'پیراهن‌های گیپور و ارگانزا کودک',
    subtitle: 'طراحی‌های کلاسیک و شیک برای ۲ تا ۷ سال',
    categoryId: 'toddler-formal',
    image: ivoryLaceImg,
  },
  {
    id: 'spot-birthday',
    title: 'ست‌های مخمل و ویژه جشن و تولد',
    subtitle: 'انتخاب‌های چشم‌نواز برای مراسم خانوادگی و عکاسی',
    categoryId: 'birthday-sets',
    image: emeraldVelvetImg,
  },
];
