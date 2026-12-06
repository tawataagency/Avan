import type { CategoryId } from './categories';

import blushTulleImg from '../assets/images/product_avan_blush_tulle_1796563191300.jpg';
import ivoryLaceImg from '../assets/images/product_avan_ivory_lace_1796563191790.jpg';
import emeraldVelvetImg from '../assets/images/product_avan_emerald_velvet_1796563191349.jpg';
import teenChampagneImg from '../assets/images/product_avan_teen_champagne_1796563192143.jpg';
import babyFloralImg from '../assets/images/product_avan_baby_romper_1796563191981.jpg';
import navySatinSvg from '../assets/images/dress_navy_satin.svg';
import lilacOrganzaSvg from '../assets/images/dress_lilac_organza.svg';
import crimsonBirthdaySvg from '../assets/images/dress_crimson_birthday.svg';
import babyCreamSetSvg from '../assets/images/dress_baby_cream_knit.svg';
import pearlHeadbandSvg from '../assets/images/accessory_pearl_headband.svg';

export interface ProductVariant {
  id: string;
  label: string;
  colorName: string;
  colorHex: string;
  optionGroupLabel: string;
  optionValue: string;
  price: number;
  originalPrice?: number;
  stock: number;
  image: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  title: string;
  englishModel: string;
  brandName: string;
  categoryId: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  image: string;
  gallery: string[];
  hasVariants: boolean;
  variants: ProductVariant[];
  shortDescription: string;
  fullDescription: string;
  specs: ProductSpec[];
  faqs: ProductFaq[];
  isSpecialOffer?: boolean;
  specialBadge?: string;
  bestSellerRank?: number;
}

export const PRODUCTS: Product[] = [
  {
    id: 'avan-rose-tulle-princess',
    title: 'پیراهن مجلسی دخترانه آوان مدل رُز طلایی (تور چندلایه)',
    englishModel: 'Avan Rose Gold Tulle Gown',
    brandName: 'Avan',
    categoryId: 'toddler-formal',
    categoryLabel: 'کودک (۲ تا ۷ سال)',
    image: blushTulleImg,
    gallery: [blushTulleImg, pearlHeadbandSvg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'پیشنهاد آوان',
    bestSellerRank: 1,
    shortDescription:
      'پیراهن مجلسی با بالاتنه گلدوزی طلایی، کمربند ساتن پاپیونی و دامن تور پف‌دار همراه آستر نخی.',
    fullDescription:
      'پیراهن مجلسی رُز طلایی یکی از مدل‌های شاخص کالکشن آوان برای جشن تولد، عروسی و مهمانی‌های خانوادگی است. لایه داخلی تماماً از نخ‌پنبه لطیف و تنفس‌پذیر دوخته شده تا کودک در طول مراسم احساس راحتی کامل داشته باشد.',
    variants: [
      {
        id: 'rose-blush-2-4y',
        label: 'صورتی پودری · ۲ تا ۴ سال',
        colorName: 'صورتی پودری',
        colorHex: '#E8B8C1',
        optionGroupLabel: 'رده سنی و سایز',
        optionValue: '۲ تا ۴ سال (قد ۶۰ تا ۶۵)',
        price: 2450000,
        originalPrice: 2790000,
        stock: 7,
        image: blushTulleImg,
      },
      {
        id: 'rose-blush-5-7y',
        label: 'صورتی پودری · ۵ تا ۷ سال',
        colorName: 'صورتی پودری',
        colorHex: '#E8B8C1',
        optionGroupLabel: 'رده سنی و سایز',
        optionValue: '۵ تا ۷ سال (قد ۷۰ تا ۷۸)',
        price: 2680000,
        originalPrice: 2980000,
        stock: 5,
        image: blushTulleImg,
      },
      {
        id: 'rose-champagne-5-7y',
        label: 'شامپاینی طلایی · ۵ تا ۷ سال',
        colorName: 'شامپاینی طلایی',
        colorHex: '#D8BD8A',
        optionGroupLabel: 'رده سنی و سایز',
        optionValue: '۵ تا ۷ سال (قد ۷۰ تا ۷۸)',
        price: 2680000,
        stock: 0,
        image: blushTulleImg,
      },
    ],
    specs: [
      { label: 'جنس رویه', value: 'تور فرانسه نرم با گلدوزی نخ ابریشم و پولک ظریف' },
      { label: 'جنس آستر', value: 'نخ‌پنبه ضدحساسیت برای تماس مستقیم با پوست کودک' },
      { label: 'رده سنی (نمونه)', value: '۲ تا ۷ سال (سایر مدل‌های آوان تا ۱۵ سال موجود است)' },
      { label: 'بسته‌شدن', value: 'زیپ مخفی پشت کمر همراه با پاپیون قابل تنظیم' },
      { label: 'شست‌وشو و نگهداری', value: 'شست‌وشوی ملایم دستی با آب سرد و خشک‌کردن روی چوب‌لباسی' },
    ],
    faqs: [
      {
        question: 'آیا تور دامن باعث خارش یا حساسیت پوست کودک می‌شود؟',
        answer: 'خیر؛ زیر لایه‌های تور یک آستر کامل نخ‌پنبه دوخته شده تا تماس مستقیمی با پوست ایجاد نشود.',
      },
      {
        question: 'چطور سایز دقیق کودک را برای سفارش غیرحضوری انتخاب کنم؟',
        answer: 'پس از ثبت سفارش یا تماس با شماره ۰۹۱۳۶۶۰۱۸۸۸، راهنمای اندازه‌گیری قد لباس و دور سینه در اختیار شما قرار می‌گیرد.',
      },
    ],
  },
  {
    id: 'avan-ivory-guipure-lace',
    title: 'پیراهن مجلسی دخترانه مدل مروارید عاجی (گیپور و ارگانزا)',
    englishModel: 'Avan Ivory Guipure Dress',
    brandName: 'Avan',
    categoryId: 'toddler-formal',
    categoryLabel: 'کودک (۲ تا ۷ سال)',
    image: ivoryLaceImg,
    gallery: [ivoryLaceImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 2,
    shortDescription:
      'پیراهن آستین‌پفی با بالاتنه گیپور برجسته، یقه گرد ساتن و دامن ارگانزای سبک و خوش‌فرم.',
    fullDescription:
      'مدل مروارید عاجی با الهام از طراحی‌های کلاسیک کودکانه، انتخابی شیک برای جشن‌های رسمی، عقد، عروسی و عکاسی استودیویی است.',
    variants: [
      {
        id: 'ivory-3-4y',
        label: 'شیری عاجی · ۳ تا ۴ سال',
        colorName: 'شیری عاجی',
        colorHex: '#F3ECE0',
        optionGroupLabel: 'رده سنی و سایز',
        optionValue: '۳ تا ۴ سال (سایز ۴۰)',
        price: 2290000,
        originalPrice: 2550000,
        stock: 6,
        image: ivoryLaceImg,
      },
      {
        id: 'ivory-5-7y',
        label: 'شیری عاجی · ۵ تا ۷ سال',
        colorName: 'شیری عاجی',
        colorHex: '#F3ECE0',
        optionGroupLabel: 'رده سنی و سایز',
        optionValue: '۵ تا ۷ سال (سایز ۴۵)',
        price: 2490000,
        stock: 4,
        image: ivoryLaceImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه', value: 'گیپور برجسته، ساتن مات و دامن ارگانزا' },
      { label: 'یقه و آستین', value: 'یقه گرد کلاسیک با آستین پفی کش‌دوزی‌شده راحت' },
      { label: 'رده سنی (نمونه)', value: '۳ تا ۷ سال' },
      { label: 'مناسب برای', value: 'مهمانی‌های رسمی، جشن عروسی و عکاسی' },
    ],
    faqs: [
      {
        question: 'آیا امکان پرو و خرید حضوری این مدل در اصفهان وجود دارد؟',
        answer: 'بله، شعبه حضوری آوان در اصفهان، چهارباغ بالا، مجتمع تجاری پارک، طبقه منفی دو، پلاک ۲۴۲ پذیرای شماست.',
      },
    ],
  },
  {
    id: 'avan-emerald-velvet-collar',
    title: 'پیراهن مخمل مجلسی دخترانه مدل زمرد یقه دانتل',
    englishModel: 'Avan Emerald Velvet Party',
    brandName: 'Avan',
    categoryId: 'birthday-sets',
    categoryLabel: 'ست تولد و مراسم خاص',
    image: emeraldVelvetImg,
    gallery: [emeraldVelvetImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 3,
    shortDescription:
      'پیراهن مخمل کبریتی لطیف با یقه دانتل کرم، کمر برش‌دار و دامن پیلی‌دار مناسب مهمانی‌های پاییز و زمستان.',
    fullDescription:
      'مخمل سبز زمردی در کنار یقه دانتل دست‌دوز جلوه‌ای اشرافی و گرم به استایل مهمانی دختران می‌دهد و برای جشن‌های فصول خنک و دورهمی‌های شبانه بسیار محبوب است.',
    variants: [
      {
        id: 'emerald-4-6y',
        label: 'سبز زمردی · ۴ تا ۶ سال',
        colorName: 'سبز زمردی',
        colorHex: '#0F5132',
        optionGroupLabel: 'رده سنی و سایز',
        optionValue: '۴ تا ۶ سال',
        price: 2150000,
        originalPrice: 2420000,
        stock: 8,
        image: emeraldVelvetImg,
      },
      {
        id: 'emerald-7-10y',
        label: 'سبز زمردی · ۷ تا ۱۰ سال',
        colorName: 'سبز زمردی',
        colorHex: '#0F5132',
        optionGroupLabel: 'رده سنی و سایز',
        optionValue: '۷ تا ۱۰ سال',
        price: 2380000,
        stock: 5,
        image: emeraldVelvetImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه', value: 'مخمل نرم لطیف با یقه دانتل کرم و آستر کتان' },
      { label: 'فرم دامن', value: 'فون پیلی‌دار با ایستایی مرتب' },
      { label: 'رده سنی (نمونه)', value: '۴ تا ۱۰ سال' },
      { label: 'فصل مناسب', value: 'پاییز، زمستان و اوایل بهار' },
    ],
    faqs: [
      {
        question: 'آیا یقه دانتل قابل جدا شدن است؟',
        answer: 'در این مدل نمونه یقه روی سرشانه دوخته شده تا هنگام بازی و حرکت کودک جابه‌جا نشود.',
      },
    ],
  },
  {
    id: 'avan-teen-champagne-pleated',
    title: 'پیراهن مجلسی نوجوان آوان مدل حریر پلیسه شامپاینی',
    englishModel: 'Avan Junior Champagne Pleated',
    brandName: 'Avan',
    categoryId: 'junior-teen',
    categoryLabel: 'نوجوان (۸ تا ۱۵ سال)',
    image: teenChampagneImg,
    gallery: [teenChampagneImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 4,
    shortDescription:
      'پیراهن میدی حریر پلیسه با آستین کلوش، کمربند باریک پاپیونی و تن‌خور ظریف ویژه دختران ۸ تا ۱۵ سال.',
    fullDescription:
      'این مدل اختصاصاً برای دختران نوجوان طراحی شده تا بدون شلوغی اضافه، وقار و ظرافت یک لباس مجلسی مدرن را در جشن‌ها و مهمانی‌ها ارائه دهد.',
    variants: [
      {
        id: 'champagne-8-11y',
        label: 'شامپاینی · ۸ تا ۱۱ سال',
        colorName: 'شامپاینی',
        colorHex: '#E6CFAF',
        optionGroupLabel: 'رده سنی نوجوان',
        optionValue: '۸ تا ۱۱ سال (سایز ۵۵)',
        price: 2890000,
        originalPrice: 3250000,
        stock: 6,
        image: teenChampagneImg,
      },
      {
        id: 'champagne-12-15y',
        label: 'شامپاینی · ۱۲ تا ۱۵ سال',
        colorName: 'شامپاینی',
        colorHex: '#E6CFAF',
        optionGroupLabel: 'رده سنی نوجوان',
        optionValue: '۱۲ تا ۱۵ سال (سایز ۶۵)',
        price: 3150000,
        stock: 4,
        image: teenChampagneImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه', value: 'حریر کرپ پلیسه ریزبافت با آستر تمام‌قد ساتن مات' },
      { label: 'قد لباس', value: 'میدی (زیر زانو تا ساق پا بسته به قد نوجوان)' },
      { label: 'رده سنی (نمونه)', value: '۸ تا ۱۵ سال' },
      { label: 'جزئیات', value: 'آستین پروانه‌ای سبک و بند کمر قابل تنظیم' },
    ],
    faqs: [
      {
        question: 'آیا این مدل بدن‌نما است؟',
        answer: 'خیر، آستر کرپ ساتن هم‌رنگ زیر لایه حریر پلیسه قرار دارد و کاملاً پوشش‌دهنده است.',
      },
    ],
  },
  {
    id: 'avan-baby-floral-birthday',
    title: 'ست پیراهن تولد نوزادی آوان گل‌دوزی‌شده به همراه هدبند',
    englishModel: 'Avan Baby Floral Birthday Set',
    brandName: 'Avan',
    categoryId: 'baby-party',
    categoryLabel: 'نوزادی و نوپا (۳ تا ۲۴ ماه)',
    image: babyFloralImg,
    gallery: [babyFloralImg, pearlHeadbandSvg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 5,
    shortDescription:
      'پیراهن لطیف نوزادی با بالاتنه کتان گلدوزی و دامن تور ظریف به همراه هدبند کشی نرم برای ۳ تا ۲۴ ماه.',
    fullDescription:
      'ست دو تکه نوزادی آوان برای جشن تولد یک‌سالگی، جشن اسم و عکاسی خانوادگی طراحی شده و با دکمه‌های مخفی پشت گردن به‌راحتی بر تن نوزاد قرار می‌گیرد.',
    variants: [
      {
        id: 'baby-rose-3-9m',
        label: 'کالباسی روشن · ۳ تا ۹ ماه',
        colorName: 'کالباسی روشن',
        colorHex: '#CFA0A8',
        optionGroupLabel: 'سایز نوزادی',
        optionValue: '۳ تا ۹ ماه',
        price: 1580000,
        originalPrice: 1790000,
        stock: 9,
        image: babyFloralImg,
      },
      {
        id: 'baby-rose-12-24m',
        label: 'کالباسی روشن · ۱۲ تا ۲۴ ماه',
        colorName: 'کالباسی روشن',
        colorHex: '#CFA0A8',
        optionGroupLabel: 'سایز نوزادی',
        optionValue: '۱۲ تا ۲۴ ماه',
        price: 1690000,
        stock: 6,
        image: babyFloralImg,
      },
    ],
    specs: [
      { label: 'اقلام ست', value: 'پیراهن مجلسی نوزادی + هدبند پاپیونی کشی نرم' },
      { label: 'جنس الیاف', value: 'کتان نخی ارگانیک + تور لطیف گلدوزی‌شده' },
      { label: 'رده سنی (نمونه)', value: '۳ تا ۲۴ ماه' },
      { label: 'جزئیات راحتی', value: 'یقه نرم بدون برچسب زبر و آستر ۱۰۰٪ نخ' },
    ],
    faqs: [
      {
        question: 'آیا هدبند همراه لباس به سر نوزاد فشار می‌آورد؟',
        answer: 'خیر، کش هدبند از جنس نایلون بسیار لطیف و منعطف انتخاب شده تا برای سر نوزادان ۳ تا ۲۴ ماه راحت باشد.',
      },
    ],
  },
  {
    id: 'avan-navy-satin-teen',
    title: 'پیراهن ساتن مجلسی نوجوان آوان مدل شب‌نم سرمه‌ای',
    englishModel: 'Avan Navy Satin Junior',
    brandName: 'Avan',
    categoryId: 'junior-teen',
    categoryLabel: 'نوجوان (۸ تا ۱۵ سال)',
    image: navySatinSvg,
    gallery: [navySatinSvg],
    hasVariants: true,
    bestSellerRank: 6,
    shortDescription:
      'پیراهن ساتن مات سرمه‌ای با کمربند پاپیون طلایی و دامن پیلی کلوش، مناسب دختران ۹ تا ۱۵ سال.',
    fullDescription:
      'ترکیب سرمه‌ای عمیق با کمربند شامپاینی طلایی در مدل شب‌نم، انتخابی باوقار برای مهمانی‌های رسمی و جشن‌های پایان سال نوجوانان است.',
    variants: [
      {
        id: 'navy-9-11y',
        label: 'سرمه‌ای کلاسیک · ۹ تا ۱۱ سال',
        colorName: 'سرمه‌ای کلاسیک',
        colorHex: '#1E3A5F',
        optionGroupLabel: 'رده سنی نوجوان',
        optionValue: '۹ تا ۱۱ سال',
        price: 2740000,
        originalPrice: 3050000,
        stock: 5,
        image: navySatinSvg,
      },
      {
        id: 'navy-12-15y',
        label: 'سرمه‌ای کلاسیک · ۱۲ تا ۱۵ سال',
        colorName: 'سرمه‌ای کلاسیک',
        colorHex: '#1E3A5F',
        optionGroupLabel: 'رده سنی نوجوان',
        optionValue: '۱۲ تا ۱۵ سال',
        price: 2950000,
        stock: 3,
        image: navySatinSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه', value: 'ساتن آمریکایی نیمه‌مات با آستر کتان' },
      { label: 'کمربند', value: 'نواری ساتن شامپاینی با پاپیون قابل تنظیم' },
      { label: 'رده سنی (نمونه)', value: '۹ تا ۱۵ سال' },
    ],
    faqs: [
      {
        question: 'آیا ارسال این مدل به شهرهای دیگر غیر از اصفهان امکان‌پذیر است؟',
        answer: 'بله، فروشگاه آوان ارسال مطمئن و بسته‌بندی‌شده به سراسر ایران دارد.',
      },
    ],
  },
  {
    id: 'avan-lilac-organza-dream',
    title: 'پیراهن مهمانی ارگانزا چین‌دار مدل یاسی پاستلی',
    englishModel: 'Avan Lilac Organza Party',
    brandName: 'Avan',
    categoryId: 'toddler-formal',
    categoryLabel: 'کودک (۲ تا ۷ سال)',
    image: lilacOrganzaSvg,
    gallery: [lilacOrganzaSvg],
    hasVariants: false,
    isSpecialOffer: true,
    bestSellerRank: 7,
    shortDescription:
      'پیراهن دوطبقه ارگانزا با سرشانه والان‌دار و تزیین مروارید ظریف روی بالاتنه.',
    fullDescription:
      'رنگ یاسی پاستلی و چین‌های سبک ارگانزا در این مدل برای جشن‌های بهاری و تم‌های تولد دخترانه جلوه‌ای رویایی ایجاد می‌کند.',
    variants: [
      {
        id: 'lilac-3-6y',
        label: 'یاسی پاستلی · ۳ تا ۶ سال',
        colorName: 'یاسی پاستلی',
        colorHex: '#B99AD8',
        optionGroupLabel: 'رده سنی',
        optionValue: '۳ تا ۶ سال',
        price: 2180000,
        originalPrice: 2450000,
        stock: 7,
        image: lilacOrganzaSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه', value: 'ارگانزای ابریشمی سبک و آستر پنبه‌ای' },
      { label: 'تزیینات', value: 'مروارید دوزی‌شده با بست محکم' },
      { label: 'رده سنی (نمونه)', value: '۳ تا ۶ سال' },
    ],
    faqs: [
      {
        question: 'چطور چین‌های ارگانزا را بعد از شست‌وشو مرتب نگه داریم؟',
        answer: 'اتوبخار با فاصله و دمای ملایم روی لایه ارگانزا فرم پف و لطافت دامن را کاملاً حفظ می‌کند.',
      },
    ],
  },
  {
    id: 'avan-crimson-bow-birthday',
    title: 'پیراهن جشن و تولد پاپیون‌دار مدل یاقوت اناری',
    englishModel: 'Avan Ruby Birthday Bow',
    brandName: 'Avan',
    categoryId: 'birthday-sets',
    categoryLabel: 'ست تولد و مراسم خاص',
    image: crimsonBirthdaySvg,
    gallery: [crimsonBirthdaySvg],
    hasVariants: true,
    bestSellerRank: 8,
    shortDescription:
      'پیراهن مجلسی زرشکی با یقه توری عاجی و کمربند پاپیون طلایی مناسب شب یلدا، عید و جشن تولد.',
    fullDescription:
      'رنگ گرم اناری در کنار یقه سفید گیپور و پاپیون طلایی، مدل یاقوت را به گزینه‌ای عالی برای جشن‌های سنتی و تولدهای خانوادگی تبدیل کرده است.',
    variants: [
      {
        id: 'crimson-1-3y',
        label: 'زرشکی اناری · ۱ تا ۳ سال',
        colorName: 'زرشکی اناری',
        colorHex: '#9A2641',
        optionGroupLabel: 'رده سنی',
        optionValue: '۱ تا ۳ سال',
        price: 1890000,
        stock: 6,
        image: crimsonBirthdaySvg,
      },
      {
        id: 'crimson-4-6y',
        label: 'زرشکی اناری · ۴ تا ۶ سال',
        colorName: 'زرشکی اناری',
        colorHex: '#9A2641',
        optionGroupLabel: 'رده سنی',
        optionValue: '۴ تا ۶ سال',
        price: 2090000,
        stock: 4,
        image: crimsonBirthdaySvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه', value: 'کرپ مازراتی لطیف و دامن کلوش آستردار' },
      { label: 'یقه', value: 'دانتل عاجی ضدحساسیت' },
      { label: 'رده سنی (نمونه)', value: '۱ تا ۶ سال' },
    ],
    faqs: [],
  },
  {
    id: 'avan-baby-cream-smocked',
    title: 'پیراهن کتان و شورتک نوزادی مدل شکوفه کرم (۳ تا ۱۸ ماه)',
    englishModel: 'Avan Baby Cream Bloomer Set',
    brandName: 'Avan',
    categoryId: 'baby-party',
    categoryLabel: 'نوزادی و نوپا (۳ تا ۲۴ ماه)',
    image: babyCreamSetSvg,
    gallery: [babyCreamSetSvg],
    hasVariants: false,
    bestSellerRank: 9,
    shortDescription:
      'ست پیراهن سموک‌دوزی نخی با یقه والان صورتی و شورتک هماهنگ ویژه نوزادان ۳ تا ۱۸ ماه.',
    fullDescription:
      'این ست دو تکه با پارچه کتان تنفس‌پذیر و دوخت ظریف، راحتی نوزاد را در مهمانی‌ها و عیددیدنی‌های طولانی تضمین می‌کند.',
    variants: [
      {
        id: 'baby-cream-3-18m',
        label: 'کرم و صورتی · ۳ تا ۱۸ ماه',
        colorName: 'کرم و صورتی',
        colorHex: '#F3DFD6',
        optionGroupLabel: 'سایز نوزادی',
        optionValue: '۳ تا ۱۸ ماه (کد ۸۰)',
        price: 1420000,
        originalPrice: 1620000,
        stock: 10,
        image: babyCreamSetSvg,
      },
    ],
    specs: [
      { label: 'اقلام ست', value: 'پیراهن یقه والان‌دار + شورتک نخی هماهنگ' },
      { label: 'جنس پارچه', value: '۱۰۰٪ کتان نخ لطیف مناسب پوست حساس نوزاد' },
      { label: 'رده سنی (نمونه)', value: '۳ تا ۱۸ ماه' },
    ],
    faqs: [],
  },
  {
    id: 'avan-pearl-headband-set',
    title: 'ست اکسسوری تل مرواریدی و پاپیون ساتن مجلسی آوان',
    englishModel: 'Avan Pearl & Satin Bow Set',
    brandName: 'Avan',
    categoryId: 'accessories',
    categoryLabel: 'اکسسوری و تل سر',
    image: pearlHeadbandSvg,
    gallery: [pearlHeadbandSvg],
    hasVariants: true,
    shortDescription:
      'تل سر روکش‌دار با ردیف مروارید و گیره پاپیون ساتن در جعبه‌ هدیه اختصاصی آوان.',
    fullDescription:
      'تکمیل‌کننده استایل پیراهن‌های مجلسی؛ بدنه منعطف تل سر به پشت گوش فشار نمی‌آورد و گیره پاپیون به‌صورت جداگانه نیز قابل استفاده است.',
    variants: [
      {
        id: 'acc-rose-gold',
        label: 'صورتی رزگلد',
        colorName: 'صورتی رزگلد',
        colorHex: '#C96D88',
        optionGroupLabel: 'ست اکسسوری',
        optionValue: 'تل مروارید + گیره پاپیون',
        price: 490000,
        stock: 14,
        image: pearlHeadbandSvg,
      },
      {
        id: 'acc-ivory-gold',
        label: 'شیری طلایی',
        colorName: 'شیری طلایی',
        colorHex: '#E5CFA3',
        optionGroupLabel: 'ست اکسسوری',
        optionValue: 'تل مروارید + گیره پاپیون',
        price: 490000,
        stock: 11,
        image: pearlHeadbandSvg,
      },
    ],
    specs: [
      { label: 'اقلام داخل بسته', value: '۱ عدد تل مرواریدی + ۱ عدد گیره پاپیون ساتن' },
      { label: 'رده سنی قابل استفاده', value: 'کودک و نوجوان (۱ تا ۱۵ سال)' },
      { label: 'بسته‌بندی', value: 'جعبه هدیه آماده تقدیم' },
    ],
    faqs: [],
  },
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}
