import type { CategoryId } from './categories';

import heroHairShowcaseImg from '../assets/images/hero_lila_hair_showcase_1796559805169.jpg';
import ponytailWaveImg from '../assets/images/product_ponytail_wave_1796559805351.jpg';
import wigLayeredBobImg from '../assets/images/product_wig_layered_bob_1796559805618.jpg';
import kanekalonBraidImg from '../assets/images/product_kanekalon_braid_1796559806025.jpg';
import chignonKitImg from '../assets/images/product_chignon_kit_1796559805947.jpg';
import mannequinStandImg from '../assets/images/product_mannequin_stand_1796559807379.jpg';
import clipExtensionsSvg from '../assets/images/product_clip_extensions.svg';
import hairCrimperSvg from '../assets/images/product_hair_crimper_iron.svg';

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
    id: 'slide-lila-collection',
    eyebrow: 'تولید و پخش تخصصی لیلا شاپ مو',
    title: 'زیبایی مو، از سالن تا استایل روزانه',
    subtitle:
      'انواع مو مصنوعی مات ابریشمی، کش موی دم‌اسبی، کلاه‌مویی و لوازم کامل بافت و شینیون برای آرایشگران و مصرف‌کنندگان',
    ctaLabel: 'مشاهده دم‌اسبی موج‌دار',
    targetProductId: 'lila-ponytail-wave',
    image: heroHairShowcaseImg,
    gradientBg: 'from-[#6f579d] via-[#8b74b8] to-[#c3b1db]',
  },
  {
    id: 'slide-wigs-extensions',
    eyebrow: 'الیاف طبیعی‌نما و سبک',
    title: 'کلاه‌مویی و اکستنشن‌های کلیپسی',
    subtitle:
      'دوخت دقیق، طیف رنگ طبیعی و تغییر حجم و قد مو در کمترین زمان بدون آسیب به موی اصلی',
    ctaLabel: 'بررسی کلاه‌مویی‌ها',
    targetProductId: 'lila-wig-layered',
    image: wigLayeredBobImg,
    gradientBg: 'from-[#5d4785] via-[#7f67aa] to-[#b59fd6]',
  },
  {
    id: 'slide-salon-braid',
    eyebrow: 'ویژه متخصصان بافت و شینیون',
    title: 'موی بافت کانی‌کالون و ابزار شینیون',
    subtitle:
      'بسته‌های تک‌رنگ و آمبره، پروتز شینیون، سنجاق تخصصی و کله مانکن آموزشی برای سالن‌ها و هنرجویان',
    ctaLabel: 'مشاهده محصولات بافت',
    targetCategory: 'braiding',
    image: kanekalonBraidImg,
    gradientBg: 'from-[#684f96] via-[#8a72b5] to-[#c3b1db]',
  },
];

export const QUAD_BANNERS: PromoQuadCard[] = [
  {
    id: 'quad-ponytail',
    tag: 'تغییر استایل فوری',
    title: 'کش موی دم‌اسبی',
    subtitle: 'مدل‌های موج‌دار، فر و پیچی',
    categoryId: 'ponytail',
    image: ponytailWaveImg,
    surfaceGradient: 'from-[#6e569b] via-[#8a73b5] to-[#b39ed4]',
  },
  {
    id: 'quad-wigs',
    tag: 'الیاف مات ابریشمی',
    title: 'کلاه‌مویی و اکستنشن',
    subtitle: 'کپ توری و گیره‌های سبک',
    categoryId: 'wigs',
    image: clipExtensionsSvg,
    surfaceGradient: 'from-[#5f488a] via-[#7c64a8] to-[#a994cc]',
  },
  {
    id: 'quad-chignon',
    tag: 'ابزار سالنی',
    title: 'لوازم شینیون و تور مو',
    subtitle: 'پروتز، سنجاق و شانه تقسیم',
    categoryId: 'chignon',
    image: chignonKitImg,
    surfaceGradient: 'from-[#664f91] via-[#836bb0] to-[#b09bd2]',
  },
  {
    id: 'quad-tools',
    tag: 'آموزش و اجرا',
    title: 'مانکن و تجهیزات مو',
    subtitle: 'کله مانکن، پایه و ویو سرامیکی',
    categoryId: 'tools',
    image: hairCrimperSvg,
    surfaceGradient: 'from-[#5a4482] via-[#765fa3] to-[#a28cc6]',
  },
];

export const PARTNER_BRANDS_ROW_1: PartnerBrand[] = [
  { id: 'line-ponytail', name: 'Silky Ponytail', subtitle: 'دم‌اسبی پیچی و کلیپسی' },
  { id: 'line-kanekalon', name: 'Kanekalon Pro', subtitle: 'الیاف استاندارد بافت مو' },
  { id: 'line-chignon', name: 'Chignon Studio', subtitle: 'پروتز و سنجاق شینیون' },
  { id: 'line-lacewig', name: 'Natural Cap Wig', subtitle: 'کلاه‌مویی الیاف مات' },
  { id: 'line-mannequin', name: 'Academy Head', subtitle: 'کله مانکن تمرین سالنی' },
  { id: 'line-clipin', name: 'Clip-In Weft', subtitle: 'اکستنشن چندتکه حجم‌دهنده' },
];

export const PARTNER_BRANDS_ROW_2: PartnerBrand[] = [
  { id: 'aud-stylists', name: 'شینیون‌کاران', subtitle: 'ابزار و پروتزهای کاربردی' },
  { id: 'aud-braiders', name: 'متخصصان بافت', subtitle: 'طیف کامل رنگ تک و آمبره' },
  { id: 'aud-salons', name: 'سالن‌های زیبایی', subtitle: 'تأمین منظم تجهیزات و مو' },
  { id: 'aud-students', name: 'هنرجویان آرایشگری', subtitle: 'پکیج‌های آموزشی و تمرین' },
  { id: 'aud-stores', name: 'فروشگاه‌های آرایشی', subtitle: 'پخش عمده و دسته‌بندی‌شده' },
  { id: 'aud-daily', name: 'استفاده روزانه', subtitle: 'تغییر استایل سریع و سبک' },
];

export const CATEGORY_SPOTLIGHT_BANNERS: {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
}[] = [
  {
    id: 'spot-chignon-tools',
    title: 'ست‌های تخصصی شینیون و تور مو',
    subtitle: 'پروتز ابری، سنجاق مویی، شانه پوش و گیره تقسیم سالنی',
    categoryId: 'chignon',
    image: chignonKitImg,
  },
  {
    id: 'spot-mannequin-equipment',
    title: 'تجهیزات آموزشی و سالنی آرایش مو',
    subtitle: 'کله مانکن مو بلند با پایه رومیزی و ویو سه‌لوله سرامیکی',
    categoryId: 'tools',
    image: mannequinStandImg,
  },
];
