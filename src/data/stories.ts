import type { CategoryId } from './categories';

export type StoryIconKey =
  | 'crown'
  | 'sparkles'
  | 'baby'
  | 'gift'
  | 'gem'
  | 'heart'
  | 'ribbon'
  | 'mapPin';

export interface StorySlide {
  id: string;
  headline: string;
  caption: string;
  accentLabel: string;
  targetProductId: string;
  targetCategory?: CategoryId;
  gradientClass: string;
}

export interface StoryItem {
  id: string;
  title: string;
  icon: StoryIconKey;
  badge?: string;
  slides: StorySlide[];
}

export const STORIES: StoryItem[] = [
  {
    id: 'story-rose-tulle',
    title: 'کالکشن رُز طلایی',
    icon: 'crown',
    badge: 'جدید',
    slides: [
      {
        id: 'st-1-1',
        headline: 'پیراهن مجلسی رُز طلایی با تور چندلایه',
        caption: 'گلدوزی طلایی روی بالاتنه و کمربند ساتن پاپیونی با آستر تمام‌نخ برای راحتی کودک.',
        accentLabel: 'کالکشن ویژه کودک',
        targetProductId: 'avan-rose-tulle-princess',
        gradientClass: 'from-[#9E2F50] via-[#C24267] to-[#EA9AB2]',
      },
      {
        id: 'st-1-2',
        headline: 'تنوع رنگ و سایزبندی ۲ تا ۷ سال',
        caption: 'در صفحه محصول می‌توانید رنگ، رده سنی و موجودی هر سایز را قبل از ثبت بررسی کنید.',
        accentLabel: 'انتخاب سایز و رنگ',
        targetProductId: 'avan-rose-tulle-princess',
        gradientClass: 'from-[#B83B5E] via-[#D95C80] to-[#F3B6C6]',
      },
    ],
  },
  {
    id: 'story-baby-birthday',
    title: 'تولد نوزاد',
    icon: 'baby',
    badge: 'ویژه',
    slides: [
      {
        id: 'st-2-1',
        headline: 'ست تولد ۳ تا ۲۴ ماه همراه با هدبند',
        caption: 'پیراهن کالباسی گل‌دوزی‌شده با الیاف لطیف کتان و تور نرم برای اولین جشن‌های دخترانه.',
        accentLabel: 'نوزادی و نوپا',
        targetProductId: 'avan-baby-floral-birthday',
        gradientClass: 'from-[#A83456] via-[#D15578] to-[#F2B5C6]',
      },
    ],
  },
  {
    id: 'story-teen-chic',
    title: 'مجلسی نوجوان',
    icon: 'sparkles',
    badge: 'جدید',
    slides: [
      {
        id: 'st-3-1',
        headline: 'استایل شیک دختران ۸ تا ۱۵ سال',
        caption: 'پیراهن حریر پلیسه شامپاینی با آستین پروانه‌ای و تن‌خور ظریف برای مراسم رسمی.',
        accentLabel: 'کلکسیون نوجوان',
        targetProductId: 'avan-teen-champagne-pleated',
        gradientClass: 'from-[#8F2445] via-[#C24267] to-[#E688A3]',
      },
    ],
  },
  {
    id: 'story-ivory-lace',
    title: 'گیپور عاجی',
    icon: 'gem',
    slides: [
      {
        id: 'st-4-1',
        headline: 'ظرافت گیپور و ارگانزا در مدل مروارید',
        caption: 'انتخابی محبوب برای عروسی، جشن نامزدی و عکس‌های یادگاری خانوادگی.',
        accentLabel: 'مدل کلاسیک',
        targetProductId: 'avan-ivory-guipure-lace',
        gradientClass: 'from-[#B03559] via-[#D45E80] to-[#F0A6BA]',
      },
    ],
  },
  {
    id: 'story-velvet',
    title: 'مخمل زمردی',
    icon: 'heart',
    slides: [
      {
        id: 'st-5-1',
        headline: 'پیراهن مخمل با یقه دانتل کرم',
        caption: 'گزینه‌ای گرم و باشکوه برای مهمانی‌های عصر و جشن‌های فصول خنک.',
        accentLabel: 'جشن و مراسم',
        targetProductId: 'avan-emerald-velvet-collar',
        gradientClass: 'from-[#9E2F50] via-[#C84A6F] to-[#E58AA3]',
      },
    ],
  },
  {
    id: 'story-navy-satin',
    title: 'ساتن سرمه‌ای',
    icon: 'gift',
    slides: [
      {
        id: 'st-6-1',
        headline: 'پیراهن ساتن سرمه‌ای با پاپیون طلایی',
        caption: 'سایزبندی ۹ تا ۱۵ سال با ایستایی مرتب دامن کلوش برای مجالس خاص.',
        accentLabel: 'نوجوان آوان',
        targetProductId: 'avan-navy-satin-teen',
        gradientClass: 'from-[#8C2142] via-[#B83B5E] to-[#DF7693]',
      },
    ],
  },
  {
    id: 'story-accessories',
    title: 'تل و پاپیون',
    icon: 'ribbon',
    slides: [
      {
        id: 'st-7-1',
        headline: 'ست تل مرواریدی و گیره پاپیون ساتن',
        caption: 'ست هماهنگ برای تکمیل استایل پیراهن‌های مجلسی در جعبه‌ هدیه آوان.',
        accentLabel: 'اکسسوری دخترانه',
        targetProductId: 'avan-pearl-headband-set',
        gradientClass: 'from-[#C24267] via-[#DE6A8C] to-[#F5C2CF]',
      },
    ],
  },
  {
    id: 'story-visit-isfahan',
    title: 'شعبه اصفهان',
    icon: 'mapPin',
    slides: [
      {
        id: 'st-8-1',
        headline: 'خرید حضوری در اصفهان و ارسال به سراسر ایران',
        caption: 'چهارباغ بالا، مجتمع تجاری پارک، طبقه منفی دو، پلاک ۲۴۲ — تماس: ۰۹۱۳۶۶۰۱۸۸۸',
        accentLabel: 'آدرس و سفارش',
        targetProductId: 'avan-rose-tulle-princess',
        gradientClass: 'from-[#9E2F50] via-[#C24267] to-[#E88CA5]',
      },
    ],
  },
];
