export type CategoryId =
  | 'all'
  | 'ponytail'
  | 'wigs'
  | 'braiding'
  | 'chignon'
  | 'tools';

export interface CategoryItem {
  id: CategoryId;
  title: string;
  shortTitle: string;
  description: string;
}

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'all',
    title: 'همه محصولات',
    shortTitle: 'همه',
    description: 'نمایش تمام محصولات مو مصنوعی، لوازم بافت، شینیون و تجهیزات در لیلا شاپ مو',
  },
  {
    id: 'ponytail',
    title: 'کش مو و دم‌اسبی',
    shortTitle: 'دم‌اسبی',
    description: 'کش موی دم‌اسبی موج‌دار، فر درشت و صاف با نصب پیچی و کلیپسی',
  },
  {
    id: 'wigs',
    title: 'کلاه‌مویی و اکستنشن',
    shortTitle: 'کلاه‌مویی',
    description: 'کلاه‌مویی چتری‌دار، مدل باب، اکستنشن کلیپسی و ملزومات نگهداری الیاف',
  },
  {
    id: 'braiding',
    title: 'موی بافت و اکسسوری بافت',
    shortTitle: 'موی بافت',
    description: 'موی بافت کانی‌کالون تک‌رنگ و آمبره همراه با رینگ و گیره تزئینی بافت',
  },
  {
    id: 'chignon',
    title: 'لوازم شینیون و تور مو',
    shortTitle: 'شینیون',
    description: 'پروتز ابری، تور شینیون نامرئی، سنجاق مویی و شانه‌های تقسیم شینیون',
  },
  {
    id: 'tools',
    title: 'تجهیزات سالن و آرایش مو',
    shortTitle: 'تجهیزات',
    description: 'کله مانکن آموزشی بافت و شینیون، پایه رومیزی و دستگاه‌های حالت‌دهنده مو',
  },
];
