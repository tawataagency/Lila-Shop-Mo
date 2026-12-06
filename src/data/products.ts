import type { CategoryId } from './categories';

import ponytailWaveImg from '../assets/images/product_ponytail_wave_1796559805351.jpg';
import wigLayeredBobImg from '../assets/images/product_wig_layered_bob_1796559805618.jpg';
import kanekalonBraidImg from '../assets/images/product_kanekalon_braid_1796559806025.jpg';
import chignonKitImg from '../assets/images/product_chignon_kit_1796559805947.jpg';
import mannequinStandImg from '../assets/images/product_mannequin_stand_1796559807379.jpg';
import ponytailCurlySvg from '../assets/images/product_ponytail_curly.svg';
import clipExtensionsSvg from '../assets/images/product_clip_extensions.svg';
import braidRingsCuffsSvg from '../assets/images/product_braid_rings_cuffs.svg';
import chignonCombsSvg from '../assets/images/product_chignon_combs.svg';
import hairCrimperIronSvg from '../assets/images/product_hair_crimper_iron.svg';
import wigCapSpraySvg from '../assets/images/product_wig_cap_spray.svg';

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
  colorSelectorLabel?: string;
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
    id: 'lila-ponytail-wave',
    title: 'کش موی دم‌اسبی موج‌دار ابریشمی لیلا شاپ مو مدل بندپیچ',
    englishModel: 'Lila Silk Wave Wrap Ponytail',
    brandName: 'Lila Shop Mo',
    categoryId: 'ponytail',
    categoryLabel: 'کش مو و دم‌اسبی',
    image: ponytailWaveImg,
    gallery: [ponytailWaveImg, wigCapSpraySvg],
    hasVariants: true,
    colorSelectorLabel: 'انتخاب رنگ مو',
    isSpecialOffer: true,
    specialBadge: 'پرفروش نمونه',
    bestSellerRank: 1,
    shortDescription:
      'دم‌اسبی موج‌دار سبک با الیاف مات طبیعی‌نما، شانه داخلی و نوار پیچ برای پوشاندن کامل کش.',
    fullDescription:
      'این مدل نمونه برای نمایش تنوع رنگ و قد کش موی دم‌اسبی در فروشگاه لیلا شاپ مو طراحی شده است. الیاف مات ابریشمی بدون برق مصنوعی روی مو می‌نشیند و با شانه گیره‌دار و بند پیچ مخفی، ثبات مناسبی در طول روز و مراسم ایجاد می‌کند.',
    variants: [
      {
        id: 'pt-wave-choco-55',
        label: 'قهوه‌ای شکلاتی · ۵۵ سانتی‌متر',
        colorName: 'قهوه‌ای شکلاتی',
        colorHex: '#3f2618',
        optionGroupLabel: 'قد و تراکم مو',
        optionValue: '۵۵ سانتی‌متر · تراکم استاندارد',
        price: 495000,
        originalPrice: 560000,
        stock: 14,
        image: ponytailWaveImg,
      },
      {
        id: 'pt-wave-black-55',
        label: 'مشکی طبیعی · ۵۵ سانتی‌متر',
        colorName: 'مشکی طبیعی',
        colorHex: '#18181b',
        optionGroupLabel: 'قد و تراکم مو',
        optionValue: '۵۵ سانتی‌متر · تراکم استاندارد',
        price: 495000,
        originalPrice: 560000,
        stock: 9,
        image: ponytailWaveImg,
      },
      {
        id: 'pt-wave-honey-65',
        label: 'بلوند عسلی · ۶۵ سانتی‌متر',
        colorName: 'بلوند عسلی',
        colorHex: '#c69353',
        optionGroupLabel: 'قد و تراکم مو',
        optionValue: '۶۵ سانتی‌متر · پرحجم',
        price: 585000,
        stock: 6,
        image: ponytailWaveImg,
      },
      {
        id: 'pt-wave-espresso-65',
        label: 'قهوه‌ای اسپرسو · ۶۵ سانتی‌متر',
        colorName: 'قهوه‌ای اسپرسو',
        colorHex: '#2b1b12',
        optionGroupLabel: 'قد و تراکم مو',
        optionValue: '۶۵ سانتی‌متر · پرحجم',
        price: 585000,
        stock: 0,
        image: ponytailWaveImg,
      },
    ],
    specs: [
      { label: 'جنس الیاف', value: 'الیاف مصنوعی مات ابریشمی (حس نزدیک به موی طبیعی)' },
      { label: 'بافت مو', value: 'موج‌دار نرم (Soft Wave)' },
      { label: 'نحوه نصب', value: 'شانه داخلی + چسب نواری و بند پیچی هم‌رنگ' },
      { label: 'وزن تقریبی نمونه', value: '۱۲۰ تا ۱۵۰ گرم بسته به قد انتخابی' },
      { label: 'مناسب برای', value: 'استفاده روزمره، مهمانی و استایل سریع سالنی' },
    ],
    faqs: [
      {
        question: 'آیا بند پیچی روی دم‌اسبی کش مو را کامل می‌پوشاند؟',
        answer: 'بله، یک لایه از همین الیاف هم‌رنگ برای پیچیدن دور پایه دم‌اسبی طراحی شده تا محل اتصال دیده نشود.',
      },
      {
        question: 'چگونه از گره‌خوردن ساقه دم‌اسبی جلوگیری کنیم؟',
        answer: 'پس از استفاده، از نوک به سمت بالا با برس دندانه‌درشت شانه بزنید و به‌صورت آویزان یا در کاور نگهداری کنید.',
      },
    ],
  },
  {
    id: 'lila-wig-layered',
    title: 'کلاه‌مویی چتری‌دار لایه‌دار الیاف مات مدل استودیویی',
    englishModel: 'Lila Natural Layered Wig',
    brandName: 'Lila Shop Mo',
    categoryId: 'wigs',
    categoryLabel: 'کلاه‌مویی و اکستنشن',
    image: wigLayeredBobImg,
    gallery: [wigLayeredBobImg, wigCapSpraySvg],
    hasVariants: true,
    colorSelectorLabel: 'انتخاب رنگ مو',
    isSpecialOffer: true,
    specialBadge: 'مدل شاخص',
    bestSellerRank: 2,
    shortDescription:
      'کلاه‌مویی قد سرشانه با چتری نرم و لایه‌بندی طبیعی، کپ توری تنفس‌پذیر و بند رگلاژ سایز.',
    fullDescription:
      'این کلاه‌مویی نمونه با کوتاهی لایه‌دار و فرق متعادل، برای تغییر سریع استایل بدون رنگ یا کوتاه کردن موی اصلی طراحی شده است. بندهای تنظیم پشت سر امکان فیکس شدن روی سایزهای مختلف سر را فراهم می‌کنند.',
    variants: [
      {
        id: 'wig-chestnut-std',
        label: 'فندقی گرم · سایز استاندارد قابل تنظیم',
        colorName: 'فندقی گرم',
        colorHex: '#734427',
        optionGroupLabel: 'مدل و قد مو',
        optionValue: 'مدل لایه‌دار ۴۵ سانتی‌متر · چتری‌دار',
        price: 1680000,
        originalPrice: 1890000,
        stock: 7,
        image: wigLayeredBobImg,
      },
      {
        id: 'wig-jet-std',
        label: 'مشکی پرکلاغی · سایز استاندارد قابل تنظیم',
        colorName: 'مشکی پرکلاغی',
        colorHex: '#141417',
        optionGroupLabel: 'مدل و قد مو',
        optionValue: 'مدل لایه‌دار ۴۵ سانتی‌متر · چتری‌دار',
        price: 1620000,
        stock: 5,
        image: wigLayeredBobImg,
      },
      {
        id: 'wig-ash-long',
        label: 'قهوه‌ای دودی · قد ۵۵ سانتی‌متر',
        colorName: 'قهوه‌ای دودی',
        colorHex: '#5c4e46',
        optionGroupLabel: 'مدل و قد مو',
        optionValue: 'مدل بلند ۵۵ سانتی‌متر · چتری‌دار',
        price: 1940000,
        stock: 4,
        image: wigLayeredBobImg,
      },
    ],
    specs: [
      { label: 'نوع الیاف', value: 'الیاف مصنوعی مات ضددرخشش' },
      { label: 'ساختار کپ', value: 'توری سبک تنفس‌پذیر با دو بند تنظیم سایز' },
      { label: 'فرم جلوی سر', value: 'چتری نرم لایه‌دار قابل حالت‌دهی با سشوار ملایم' },
      { label: 'اقلام نمونه همراه', value: 'یک عدد کلاه توری کشی زیر کلاه‌مویی' },
    ],
    faqs: [
      {
        question: 'آیا سایز کلاه‌مویی برای اندازه‌های مختلف سر قابل تنظیم است؟',
        answer: 'بله، در بخش داخلی پشت کپ قلاب‌های تنظیم سایز برای فیکس شدن راحت تعبیه شده است.',
      },
    ],
  },
  {
    id: 'lila-kanekalon-braid',
    title: 'موی بافت کانی‌کالون تک‌رنگ و آمبره بسته سالنی',
    englishModel: 'Lila Kanekalon Braid Fiber',
    brandName: 'Lila Shop Mo',
    categoryId: 'braiding',
    categoryLabel: 'موی بافت و اکسسوری بافت',
    image: kanekalonBraidImg,
    gallery: [kanekalonBraidImg, braidRingsCuffsSvg],
    hasVariants: true,
    colorSelectorLabel: 'انتخاب رنگ بافت',
    isSpecialOffer: true,
    bestSellerRank: 3,
    shortDescription:
      'الیاف سبک کانی‌کالون بدون گره اولیه مناسب بافت آفریقایی، مکزیکی، هلندی و باکس برید.',
    fullDescription:
      'الیاف بافت کانی‌کالون در بسته‌بندی تفکیک‌شده برای سرعت کار متخصصان بافت و هنرجویان. رنگ‌های طبیعی و آمبره بدون تغییر رنگ ساقه موی مشتری، جلوه یکدست و سبکی روی سر ایجاد می‌کنند.',
    variants: [
      {
        id: 'braid-black-100',
        label: 'مشکی پرکلاغی · ۶۰ سانتی‌متر',
        colorName: 'مشکی پرکلاغی',
        colorHex: '#151518',
        optionGroupLabel: 'طول و وزن بسته',
        optionValue: '۶۰ سانتی‌متر (دولا ۱۲۰) · ۱۰۰ گرم',
        price: 215000,
        originalPrice: 245000,
        stock: 35,
        image: kanekalonBraidImg,
      },
      {
        id: 'braid-espresso-100',
        label: 'قهوه‌ای تیره · ۶۰ سانتی‌متر',
        colorName: 'قهوه‌ای تیره',
        colorHex: '#3b2417',
        optionGroupLabel: 'طول و وزن بسته',
        optionValue: '۶۰ سانتی‌متر (دولا ۱۲۰) · ۱۰۰ گرم',
        price: 215000,
        stock: 28,
        image: kanekalonBraidImg,
      },
      {
        id: 'braid-ombre-165',
        label: 'آمبره مشکی به بلوند عسلی · ۸۰ سانتی‌متر',
        colorName: 'آمبره مشکی‌عسلی',
        colorHex: '#c89b54',
        optionGroupLabel: 'طول و وزن بسته',
        optionValue: '۸۰ سانتی‌متر · ۱۶۵ گرم پرحجم',
        price: 295000,
        originalPrice: 330000,
        stock: 18,
        image: kanekalonBraidImg,
      },
    ],
    specs: [
      { label: 'نوع الیاف', value: 'کانی‌کالون مات کم‌وزن مناسب بافت دست' },
      { label: 'تثبیت انتهای بافت', value: 'قابل فیکس شدن با آب داغ' },
      { label: 'کاربرد رایج', value: 'بافت هلندی، آفریقایی، کف‌سر و باکس برید' },
      { label: 'تعداد بسته پیشنهادی نمونه', value: '۳ تا ۵ بسته برای بافت کامل سر بسته به تراکم' },
    ],
    faqs: [
      {
        question: 'برای یک بافت کامل چند بسته موی کانی‌کالون لازم است؟',
        answer: 'برای بافت دوطرفه هلندی معمولاً ۱ تا ۲ بسته و برای بافت آفریقایی کامل ۳ تا ۵ بسته بسته به حجم دلخواه استفاده می‌شود.',
      },
    ],
  },
  {
    id: 'lila-chignon-kit',
    title: 'ست کامل پروتز، تور نامرئی و سنجاق شینیون حرفه‌ای',
    englishModel: 'Lila Pro Chignon Kit',
    brandName: 'Lila Shop Mo',
    categoryId: 'chignon',
    categoryLabel: 'لوازم شینیون و تور مو',
    image: chignonKitImg,
    gallery: [chignonKitImg, chignonCombsSvg],
    hasVariants: true,
    colorSelectorLabel: 'انتخاب رنگ پروتز',
    isSpecialOffer: true,
    bestSellerRank: 4,
    shortDescription:
      'پکیج شامل پروتز دوناتی دو سایز، تور موی نامرئی و بسته‌بندی سنجاق مویی و سنجاق U شکل.',
    fullDescription:
      'ست آماده برای شینیون‌کاران و هنرجویان دوره‌های شینیون. پروتزهای مشبک سبک به سرعت سنجاق را نگه می‌دارند و تورهای کشی ظریف به مرتب نگه داشتن لایه‌های مو کمک می‌کنند.',
    variants: [
      {
        id: 'chig-brown-kit',
        label: 'طیف قهوه‌ای · ست ۸ تکه',
        colorName: 'قهوه‌ای تیره',
        colorHex: '#4f3321',
        optionGroupLabel: 'ترکیب و سایز بسته',
        optionValue: '۲ پروتز + ۲ تور + ۴۰ سنجاق',
        price: 340000,
        originalPrice: 390000,
        stock: 22,
        image: chignonKitImg,
      },
      {
        id: 'chig-blonde-kit',
        label: 'طیف بلوند · ست ۸ تکه',
        colorName: 'بلوند روشن',
        colorHex: '#e2c98d',
        optionGroupLabel: 'ترکیب و سایز بسته',
        optionValue: '۲ پروتز + ۲ تور + ۴۰ سنجاق',
        price: 340000,
        stock: 15,
        image: chignonKitImg,
      },
      {
        id: 'chig-salon-mix',
        label: 'پکیج ترکیبی سالنی · ۲ رنگ پروتز',
        colorName: 'ترکیبی قهوه‌ای و بلوند',
        colorHex: '#8d6e4c',
        optionGroupLabel: 'ترکیب و سایز بسته',
        optionValue: '۴ پروتز + ۴ تور + ۱۰۰ سنجاق',
        price: 590000,
        stock: 10,
        image: chignonKitImg,
      },
    ],
    specs: [
      { label: 'اجزای بسته', value: 'پروتز ابری دوناتی، تور شینیون، سنجاق تخت و U شکل' },
      { label: 'سایز پروتزها', value: 'قطر ۷ و ۹ سانتی‌متر (مناسب شینیون متوسط و پرحجم)' },
      { label: 'جنس سنجاق‌ها', value: 'فلزی با پوشش رنگ کوره‌ای ضدلغزش و سر گرد' },
    ],
    faqs: [
      {
        question: 'آیا سر سنجاق‌ها دارای محافظ برای جلوگیری از کشیدگی پوست سر هستند؟',
        answer: 'بله، تمام سنجاق‌های تخت و مویی داخل این بسته نمونه دارای نوک گرد محافظ‌دار هستند.',
      },
    ],
  },
  {
    id: 'lila-mannequin-stand',
    title: 'کله مانکن آموزشی بافت و شینیون همراه پایه رومیزی فلزی',
    englishModel: 'Lila Salon Training Head',
    brandName: 'Lila Shop Mo',
    categoryId: 'tools',
    categoryLabel: 'تجهیزات سالن و آرایش مو',
    image: mannequinStandImg,
    gallery: [mannequinStandImg, chignonCombsSvg],
    hasVariants: true,
    colorSelectorLabel: 'انتخاب رنگ موی مانکن',
    isSpecialOffer: true,
    bestSellerRank: 5,
    shortDescription:
      'مانکن تمرین با تراکم استاندارد موی بلند، قابلیت چرخش روی پایه گیره رومیزی محکم.',
    fullDescription:
      'انتخابی کاربردی برای آموزشگاه‌های آرایشگری، هنرجویان و تمرین مدل‌های جدید شینیون و بافت. موهای یکدست با خط رویش منظم و پایه رومیزی پیچی با چرخش ۳۶۰ درجه کار تمرین را آسان می‌کند.',
    variants: [
      {
        id: 'man-chestnut-clamp',
        label: 'فندقی شاه‌بلوطی · با پایه گیره رومیزی',
        colorName: 'فندقی شاه‌بلوطی',
        colorHex: '#6c3f25',
        optionGroupLabel: 'نوع پایه و قد مو',
        optionValue: 'قد مو ۶۵ سانتی‌متر · پایه گیره رومیزی',
        price: 2350000,
        originalPrice: 2650000,
        stock: 8,
        image: mannequinStandImg,
      },
      {
        id: 'man-blonde-tripod',
        label: 'بلوند عسلی · پایه رومیزی + مفصل چرخان',
        colorName: 'بلوند عسلی',
        colorHex: '#c69a5b',
        optionGroupLabel: 'نوع پایه و قد مو',
        optionValue: 'قد مو ۷۰ سانتی‌متر · پایه مفصلی',
        price: 2690000,
        stock: 4,
        image: mannequinStandImg,
      },
    ],
    specs: [
      { label: 'نوع الیاف', value: 'الیاف ترکیبی مقاوم در برابر حرارت ملایم تمرین' },
      { label: 'کاربری اصلی', value: 'تمرین بافت، شینیون، تقسیم‌بندی و براشینگ' },
      { label: 'پایه همراه', value: 'گیره رومیزی با پیچ تنظیم برای ضخامت‌های مختلف میز' },
      { label: 'پیشنهاد نگهداری', value: 'باز کردن گره از پایین به بالا با شانه دندانه‌درشت' },
    ],
    faqs: [
      {
        question: 'آیا پایه رومیزی روی میزهای آرایش سالنی به‌راحتی بسته می‌شود؟',
        answer: 'بله، دهانه گیره رومیزی تا ضخامت حدود ۵ سانتی‌متر قابل تنظیم است.',
      },
    ],
  },
  {
    id: 'lila-ponytail-curly',
    title: 'کش موی دم‌اسبی فر درشت کلیپسی سبک',
    englishModel: 'Lila Curly Claw Ponytail',
    brandName: 'Lila Shop Mo',
    categoryId: 'ponytail',
    categoryLabel: 'کش مو و دم‌اسبی',
    image: ponytailCurlySvg,
    gallery: [ponytailCurlySvg, ponytailWaveImg],
    hasVariants: true,
    colorSelectorLabel: 'انتخاب رنگ مو',
    bestSellerRank: 6,
    shortDescription:
      'دم‌اسبی فر درشت با کلیپس مخفی چنگکی برای نصب تک‌حرکتی و حجم‌دهی سریع پشت سر.',
    fullDescription:
      'این مدل کلیپسی برای افرادی طراحی شده که می‌خواهند در چند ثانیه و بدون نیاز به پیچیدن بند، حجم و حالت فر منظم روی موهای جمع‌شده خود ایجاد کنند.',
    variants: [
      {
        id: 'pt-curl-choco-45',
        label: 'قهوه‌ای فندقی · ۴۵ سانتی‌متر',
        colorName: 'قهوه‌ای فندقی',
        colorHex: '#5e3822',
        optionGroupLabel: 'قد و نوع اتصال',
        optionValue: '۴۵ سانتی‌متر · کلیپس چنگکی',
        price: 440000,
        originalPrice: 490000,
        stock: 11,
        image: ponytailCurlySvg,
      },
      {
        id: 'pt-curl-black-55',
        label: 'مشکی تیره · ۵۵ سانتی‌متر',
        colorName: 'مشکی تیره',
        colorHex: '#18181b',
        optionGroupLabel: 'قد و نوع اتصال',
        optionValue: '۵۵ سانتی‌متر · کلیپس چنگکی',
        price: 485000,
        stock: 7,
        image: ponytailCurlySvg,
      },
    ],
    specs: [
      { label: 'حالت فر', value: 'فر درشت مرتب با حالت ارتجاعی' },
      { label: 'گیره اتصال', value: 'کلیپس چنگکی داخلی سبک با فنر مقاوم' },
      { label: 'وزن نمونه', value: 'حدود ۱۱۵ گرم' },
    ],
    faqs: [
      {
        question: 'آیا کلیپس روی موهای کم‌پشت هم ثابت می‌ماند؟',
        answer: 'بله، پس از بستن مو با کش محکم، دندانه‌های کلیپس دور پایه کش قرار گرفته و ثابت می‌ماند.',
      },
    ],
  },
  {
    id: 'lila-clip-extensions',
    title: 'اکستنشن موی کلیپسی ۵ تکه پرحجم الیاف مات',
    englishModel: 'Lila 5-Piece Clip-In Weft',
    brandName: 'Lila Shop Mo',
    categoryId: 'wigs',
    categoryLabel: 'کلاه‌مویی و اکستنشن',
    image: clipExtensionsSvg,
    gallery: [clipExtensionsSvg, wigLayeredBobImg],
    hasVariants: true,
    colorSelectorLabel: 'انتخاب رنگ مو',
    bestSellerRank: 7,
    shortDescription:
      'ست ۵ تکه لخت ابریشمی با گیره‌های سیلیکونی ضدلغزش برای افزایش قد و پرپشتی مو.',
    fullDescription:
      'مجموعه ۵ تکه شامل یک تکه پهن پشت سر و چهار تکه میانی و کناری است که به‌صورت لایه‌ای بین موهای طبیعی نصب می‌شوند و با گیره‌های نوار سیلیکونی لیز نمی‌خورند.',
    variants: [
      {
        id: 'ext-caramel-50',
        label: 'کاراملی عسلی · ۵۰ سانتی‌متر',
        colorName: 'کاراملی عسلی',
        colorHex: '#a97442',
        optionGroupLabel: 'تعداد تکه و قد',
        optionValue: 'ست ۵ تکه · قد ۵۰ سانتی‌متر',
        price: 780000,
        originalPrice: 880000,
        stock: 12,
        image: clipExtensionsSvg,
      },
      {
        id: 'ext-espresso-60',
        label: 'قهوه‌ای سوخته · ۶۰ سانتی‌متر',
        colorName: 'قهوه‌ای سوخته',
        colorHex: '#2f1d14',
        optionGroupLabel: 'تعداد تکه و قد',
        optionValue: 'ست ۵ تکه · قد ۶۰ سانتی‌متر',
        price: 890000,
        stock: 9,
        image: clipExtensionsSvg,
      },
    ],
    specs: [
      { label: 'تعداد قطعات', value: '۵ تکه با عرض‌های متناسب پشت و کنار سر' },
      { label: 'نوع گیره', value: 'کلیپس تیک‌تاکی دارای نوار سیلیکونی محافظ مو' },
      { label: 'بافت', value: 'لخت ابریشمی مات' },
    ],
    faqs: [
      {
        question: 'آیا گیره‌های اکستنشن به موی طبیعی آسیب می‌زنند؟',
        answer: 'وجود لایه سیلیکونی داخل گیره از سر خوردن و کشیدگی مستقیم تار مو جلوگیری می‌کند.',
      },
    ],
  },
  {
    id: 'lila-braid-cuffs',
    title: 'پک سالنی رینگ، حلقه و اکسسوری فلزی بافت مو',
    englishModel: 'Lila Braid Cuffs Organizer',
    brandName: 'Lila Shop Mo',
    categoryId: 'braiding',
    categoryLabel: 'موی بافت و اکسسوری بافت',
    image: braidRingsCuffsSvg,
    gallery: [braidRingsCuffsSvg, kanekalonBraidImg],
    hasVariants: true,
    colorSelectorLabel: 'انتخاب رنگ پک',
    bestSellerRank: 8,
    shortDescription:
      'جعبه تفکیک‌شده شامل رینگ حلقه‌ای، گیره مشبک و آویزهای سبک مخصوص تزیین انواع بافت مو.',
    fullDescription:
      'مجموعه منظم درون جعبه تقسیم‌بندی‌شده ویژه متخصصان بافت و فروشگاه‌های لوازم آرایشی تا در هنگام کار به‌راحتی مدل و سایز مناسب را انتخاب کنند.',
    variants: [
      {
        id: 'cuff-gold-120',
        label: 'طلایی مات · ۱۲۰ قطعه در باکس',
        colorName: 'طلایی',
        colorHex: '#d4a648',
        optionGroupLabel: 'تعداد و نوع باکس',
        optionValue: 'باکس ۱۲۰ عددی تفکیک‌شده',
        price: 265000,
        stock: 24,
        image: braidRingsCuffsSvg,
      },
      {
        id: 'cuff-mix-120',
        label: 'ترکیب طلایی و نقره‌ای · ۱۲۰ قطعه',
        colorName: 'طلایی و نقره‌ای',
        colorHex: '#9c98ab',
        optionGroupLabel: 'تعداد و نوع باکس',
        optionValue: 'باکس ۱۲۰ عددی دو رنگ',
        price: 280000,
        stock: 19,
        image: braidRingsCuffsSvg,
      },
    ],
    specs: [
      { label: 'تنوع مدل', value: 'رینگ ساده، کاپ مشبک، حلقه ستاره‌ای و گیره لوله' },
      { label: 'وزن قطعات', value: 'آلیاژ سبک جهت جلوگیری از سنگینی روی بافت' },
      { label: 'بسته‌بندی', value: 'باکس نظم‌دهنده چندخانه شفاف' },
    ],
    faqs: [],
  },
  {
    id: 'lila-comb-clips-set',
    title: 'ست شانه دم‌باریک فلزی، شانه پوش و کلیپس تقسیم مو',
    englishModel: 'Lila Chignon Comb & Clips Set',
    brandName: 'Lila Shop Mo',
    categoryId: 'chignon',
    categoryLabel: 'لوازم شینیون و تور مو',
    image: chignonCombsSvg,
    gallery: [chignonCombsSvg, chignonKitImg],
    hasVariants: false,
    colorSelectorLabel: 'رنگ ست',
    bestSellerRank: 9,
    shortDescription:
      'مجموعه کاربردی شانه پوش ۳ ردیفه، شانه دم‌باریک آنتی‌استاتیک و کلیپس تقسیم منقاری.',
    fullDescription:
      'ابزار پایه برای جداسازی تمیز لایه‌های مو، پوش‌دهی یکنواخت و خط‌اندازی دقیق در شینیون و بافت. جنس کربنی مقاوم در برابر الکتریسیته ساکن.',
    variants: [
      {
        id: 'combs-std-pack',
        label: 'ست ۴ عددی سالنی',
        colorName: 'یاسی و مشکی',
        colorHex: '#6d4fc2',
        optionGroupLabel: 'محتویات پک',
        optionValue: '۲ شانه تخصصی + ۴ گیره تقسیم',
        price: 290000,
        stock: 30,
        image: chignonCombsSvg,
      },
    ],
    specs: [
      { label: 'جنس شانه‌ها', value: 'پلیمر کربنی مقاوم با دنباله استیل ضدزنگ' },
      { label: 'تعداد گیره تقسیم', value: '۴ عدد کلیپس منقاری بدون ایجاد خط روی مو' },
      { label: 'کاربرد', value: 'تقسیم‌بندی، پوش‌دهی و اجرای بافت‌های ردیفی' },
    ],
    faqs: [],
  },
  {
    id: 'lila-wave-styler',
    title: 'دستگاه ویو سه‌لوله سرامیکی سالنی با تنظیم دما',
    englishModel: 'Lila Triple Wave Styler',
    brandName: 'Lila Shop Mo',
    categoryId: 'tools',
    categoryLabel: 'تجهیزات سالن و آرایش مو',
    image: hairCrimperIronSvg,
    gallery: [hairCrimperIronSvg],
    hasVariants: true,
    colorSelectorLabel: 'انتخاب رنگ بدنه',
    isSpecialOffer: true,
    shortDescription:
      'حالت‌دهنده سه‌لوله با پوشش سرامیک تورمالین، سر خنک ایمن و صفحه نمایش تنظیم حرارت.',
    fullDescription:
      'ابزار سالنی برای ایجاد موج‌های عمیق و یکدست در زمان کوتاه. پوشش سرامیکی به پخش یکنواخت حرارت کمک کرده و قابلیت تنظیم دما امکان استفاده در درجه‌های مختلف را فراهم می‌سازد.',
    variants: [
      {
        id: 'wave-25mm-plum',
        label: 'بادمجانی تیره · سایز لوله ۲۵ میلی‌متر',
        colorName: 'بادمجانی تیره',
        colorHex: '#352654',
        optionGroupLabel: 'سایز لوله و مدل',
        optionValue: 'لوله ۲۵ میلی‌متر · موج کلاسیک',
        price: 1850000,
        originalPrice: 2100000,
        stock: 10,
        image: hairCrimperIronSvg,
      },
      {
        id: 'wave-32mm-lilac',
        label: 'یاسی و مشکی · سایز لوله ۳۲ میلی‌متر',
        colorName: 'یاسی و مشکی',
        colorHex: '#6d4fc2',
        optionGroupLabel: 'سایز لوله و مدل',
        optionValue: 'لوله ۳۲ میلی‌متر · موج درشت',
        price: 1980000,
        stock: 6,
        image: hairCrimperIronSvg,
      },
    ],
    specs: [
      { label: 'جنس صفحات', value: 'پوشش سرامیکی با پخش یکنواخت حرارت' },
      { label: 'بازه دمای نمونه', value: '۱۴۰ تا ۲۱۰ درجه سانتی‌گراد قابل تنظیم' },
      { label: 'طراحی ایمنی', value: 'نوک عایق حرارت + پایه فلزی استراحت روی میز' },
      { label: 'کابل برق', value: 'کابل گردان ۳۶۰ درجه با طول سالنی' },
    ],
    faqs: [
      {
        question: 'آیا می‌توان از این دستگاه روی هر نوع موی مصنوعی استفاده کرد؟',
        answer: 'خیر؛ دستگاه‌های حرارتی فقط روی موی طبیعی یا الیاف صراحتاً مقاوم به حرارت در دمای پایین و با تست قبلی قابل استفاده‌اند.',
      },
    ],
  },
  {
    id: 'lila-wig-care-set',
    title: 'اسپری گره‌بازکن مو مصنوعی همراه ۲ عدد کلاه توری زیر کلاه‌مویی',
    englishModel: 'Lila Fiber Care & Cap Kit',
    brandName: 'Lila Shop Mo',
    categoryId: 'wigs',
    categoryLabel: 'کلاه‌مویی و اکستنشن',
    image: wigCapSpraySvg,
    gallery: [wigCapSpraySvg, wigLayeredBobImg],
    hasVariants: false,
    colorSelectorLabel: 'رنگ کلاه توری',
    shortDescription:
      'محلول نرم‌کننده بدون نیاز به آبکشی برای کاهش گره و الکتریسیته ساکن همراه ۲ کلاه توری.',
    fullDescription:
      'این پک مراقبتی برای افزایش طول عمر و خوش‌حالتی کلاه‌مویی، اکستنشن و کش موهای مصنوعی طراحی شده است و همراه با دو کلاه توری رنگ پوست ارائه می‌شود.',
    variants: [
      {
        id: 'care-kit-std',
        label: 'پک ۲۵۰ میلی‌لیتری + ۲ کلاه توری',
        colorName: 'بژ طبیعی',
        colorHex: '#d8be9e',
        optionGroupLabel: 'حجم و اقلام',
        optionValue: 'اسپری ۲۵۰ میلی‌لیتر + ۲ عدد کلاه توری',
        price: 320000,
        stock: 20,
        image: wigCapSpraySvg,
      },
    ],
    specs: [
      { label: 'حجم بطری اسپری', value: '۲۵۰ میلی‌لیتر' },
      { label: 'اقلام همراه', value: '۲ عدد کلاه توری کشی هم‌رنگ پوست (Wig Cap)' },
      { label: 'نحوه مصرف', value: 'پاشش ملایم روی ساقه مو پیش از شانه‌کشی با شانه دندانه‌درشت' },
    ],
    faqs: [],
  },
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}
