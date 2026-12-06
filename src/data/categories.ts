export type CategoryId =
  | 'all'
  | 'baby-party'
  | 'toddler-formal'
  | 'junior-teen'
  | 'birthday-sets'
  | 'accessories';

export interface CategoryItem {
  id: CategoryId;
  title: string;
  shortTitle: string;
  description: string;
}

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'all',
    title: 'همه مدل‌ها',
    shortTitle: 'همه',
    description: 'نمایش تمام پیراهن‌های مهمانی و مجلسی دخترانه در فروشگاه آوان (۳ ماه تا ۱۵ سال)',
  },
  {
    id: 'baby-party',
    title: 'نوزادی و نوپا (۳ تا ۲۴ ماه)',
    shortTitle: 'نوزادی',
    description: 'پیراهن‌های لطیف کتان و تور با آستر نرم ویژه جشن و تولد نوزادان دختر',
  },
  {
    id: 'toddler-formal',
    title: 'کودک (۲ تا ۷ سال)',
    shortTitle: 'کودک',
    description: 'پیراهن‌های تور چندلایه، گیپور و ارگانزا برای مهمانی‌ها و مراسم ویژه',
  },
  {
    id: 'junior-teen',
    title: 'نوجوان (۸ تا ۱۵ سال)',
    shortTitle: 'نوجوان',
    description: 'مدل‌های شیک، خوش‌فرم و مجلسی دخترانه متناسب با سلیقه نوجوانان',
  },
  {
    id: 'birthday-sets',
    title: 'ست تولد و مراسم خاص',
    shortTitle: 'جشن و تولد',
    description: 'پیراهن‌های مخمل، پاپیونی و خاص برای جشن تولد، عید و عکاسی',
  },
  {
    id: 'accessories',
    title: 'اکسسوری و تل سر',
    shortTitle: 'اکسسوری',
    description: 'تل‌های مرواریدی، پاپیون‌های ساتن و اکسسوری‌های ست با پیراهن مجلسی',
  },
];
