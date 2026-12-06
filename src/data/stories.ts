import type { CategoryId } from './categories';

export type StoryIconKey =
  | 'sparkles'
  | 'crown'
  | 'ribbon'
  | 'scissors'
  | 'wand'
  | 'gem'
  | 'layers'
  | 'droplets';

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
    id: 'story-ponytail',
    title: 'دم‌اسبی پیچی',
    icon: 'sparkles',
    badge: 'جدید',
    slides: [
      {
        id: 'st-1-1',
        headline: 'کش موی دم‌اسبی موج‌دار با بند مخفی',
        caption: 'الیاف مات بدون برق غیرطبیعی با نصب آسان در چند ثانیه برای استایل روزانه و مجلسی.',
        accentLabel: 'پرفروش‌ترین سری',
        targetProductId: 'lila-ponytail-wave',
        gradientClass: 'from-[#5d4785] via-[#765ca6] to-[#5d4785]',
      },
      {
        id: 'st-1-2',
        headline: 'انتخاب رنگ مو و قد ۵۵ یا ۶۵ سانتی‌متر',
        caption: 'مشاهده طیف رنگ‌های طبیعی مو و بررسی موجودی نمونه هر کد در صفحه محصول.',
        accentLabel: 'تنوع رنگ طبیعی',
        targetProductId: 'lila-ponytail-wave',
        gradientClass: 'from-[#684f96] via-[#866eb5] to-[#56417d]',
      },
    ],
  },
  {
    id: 'story-wig',
    title: 'کلاه‌مویی طبیعی',
    icon: 'crown',
    badge: 'ویژه',
    slides: [
      {
        id: 'st-2-1',
        headline: 'کلاه‌مویی لایه‌دار چتری‌دار الیاف ابریشمی',
        caption: 'کپ توری قابل تنظیم با گردش هوای مناسب برای تغییر استایل سریع و راحت.',
        accentLabel: 'کالکشن کلاه‌مویی',
        targetProductId: 'lila-wig-layered',
        gradientClass: 'from-[#5f488a] via-[#7c64a8] to-[#533e7a]',
      },
    ],
  },
  {
    id: 'story-braid',
    title: 'موی بافت آمبره',
    icon: 'ribbon',
    badge: 'پرطرفدار',
    slides: [
      {
        id: 'st-3-1',
        headline: 'موی بافت کانی‌کالون مخصوص بافت آفریقایی و مکزیکی',
        caption: 'وزن سبک، شانه‌پذیری روان و قابلیت فیکس شدن انتهای بافت با آب جوش یا حرارت ملایم.',
        accentLabel: 'ویژه متخصصان بافت',
        targetProductId: 'lila-kanekalon-braid',
        gradientClass: 'from-[#58427f] via-[#7860a4] to-[#5d4785]',
      },
    ],
  },
  {
    id: 'story-chignon',
    title: 'ست شینیون',
    icon: 'layers',
    slides: [
      {
        id: 'st-4-1',
        headline: 'پکیج کامل پروتز، تور نامرئی و سنجاق مویی',
        caption: 'ابزارهای ضروری شینیون‌کاران و هنرجویان برای اجرای شینیون‌های کلاسیک و خطی.',
        accentLabel: 'تجهیز میز شینیون',
        targetProductId: 'lila-chignon-kit',
        gradientClass: 'from-[#634c8f] via-[#8169ad] to-[#56417d]',
      },
    ],
  },
  {
    id: 'story-mannequin',
    title: 'کله مانکن',
    icon: 'scissors',
    badge: 'آموزشی',
    slides: [
      {
        id: 'st-5-1',
        headline: 'کله مانکن تمرین بافت و شینیون همراه پایه رومیزی',
        caption: 'مناسب آموزشگاه‌های آرایشگری، هنرجویان و تمرین تکنیک‌های براشینگ و بافت.',
        accentLabel: 'ابزار آموزشگاهی',
        targetProductId: 'lila-mannequin-stand',
        gradientClass: 'from-[#5d4785] via-[#7a61a6] to-[#4f3b73]',
      },
    ],
  },
  {
    id: 'story-clipin',
    title: 'اکستنشن کلیپسی',
    icon: 'wand',
    slides: [
      {
        id: 'st-6-1',
        headline: 'اکستنشن ۵ تکه کلیپسی با دوخت متراکم',
        caption: 'افزایش حجم و قد مو بدون نیاز به چسب یا رینگ، با گیره‌های ضدلغزش.',
        accentLabel: 'حجم‌دهی فوری',
        targetProductId: 'lila-clip-extensions',
        gradientClass: 'from-[#6a5299] via-[#8870b5] to-[#594382]',
      },
    ],
  },
  {
    id: 'story-cuffs',
    title: 'اکسسوری بافت',
    icon: 'gem',
    slides: [
      {
        id: 'st-7-1',
        headline: 'رینگ و گیره فلزی تزئینی بافت مو',
        caption: 'جعبه تفکیک‌شده طلایی و نقره‌ای برای تکمیل دیزاین بافت‌های سالنی.',
        accentLabel: 'دیزاین بافت',
        targetProductId: 'lila-braid-cuffs',
        gradientClass: 'from-[#5d4785] via-[#7e67ab] to-[#523d78]',
      },
    ],
  },
  {
    id: 'story-care',
    title: 'مراقبت الیاف',
    icon: 'droplets',
    slides: [
      {
        id: 'st-8-1',
        headline: 'اسپری گره‌بازکن و کلاه توری زیر کلاه‌مویی',
        caption: 'کمک به کاهش الکتریسیته ساکن و حفظ نرمی تارهای مو مصنوعی در استفاده مکرر.',
        accentLabel: 'نگهداری و دوام',
        targetProductId: 'lila-wig-care-set',
        gradientClass: 'from-[#5a4482] via-[#765ca6] to-[#4e3b73]',
      },
    ],
  },
];
