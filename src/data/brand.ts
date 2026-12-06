export interface BrandPalette {
  primary: string;
  primaryHover: string;
  primarySoft: string;
  secondary: string;
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  muted: string;
  border: string;
  dark: string;
  darkElevated: string;
  lilac: string;
  cream: string;
}

export interface BrandConfig {
  id: string;
  persianName: string;
  latinName: string;
  domainTitle: string;
  slogan: string;
  description: string;
  previewNotice: string;
  logoUrl: string;
  palette: BrandPalette;
  searchKeywords: string[];
}

export const BRAND: BrandConfig = {
  id: 'lila-shop-mo',
  persianName: 'لیلا شاپ مو',
  latinName: 'Lila Shop Mo',
  domainTitle: 'تولید و پخش انواع مو مصنوعی، کش مو، کلاه‌مویی و لوازم بافت و شینیون',
  slogan: 'تغییر استایل مو با الیاف طبیعی‌نما و ابزار حرفه‌ای',
  description:
    'پیش‌نمایش فروشگاه اینترنتی لیلا شاپ مو برای نمایش انواع مو مصنوعی، کش موی دم‌اسبی، کلاه‌مویی، لوازم بافت و شینیون مو و تجهیزات سالنی ویژه آرایشگران، شینیون‌کاران، هنرجویان و علاقه‌مندان زیبایی مو.',
  previewNotice: 'پیشنمایش طراحی؛ محصولات، قیمت‌ها، موجودی و مشخصات درج‌شده نمونه هستند.',
  logoUrl: `${import.meta.env.BASE_URL}assets/aistudio/799084696_18431701798196477_3594493590887182598_n_8b5cbdd6.jpg`,
  palette: {
    primary: '#765ca6',
    primaryHover: '#5f468f',
    primarySoft: 'rgba(195, 177, 219, 0.28)',
    secondary: '#1f7a68',
    background: '#faf9fc',
    surface: '#ffffff',
    surfaceAlt: '#f3effa',
    text: '#241b35',
    muted: '#5e5178',
    border: '#e5dcf2',
    dark: '#5d4785',
    darkElevated: '#765ca6',
    lilac: '#c3b1db',
    cream: '#f8f0d0',
  },
  searchKeywords: [
    'کش موی دم‌اسبی',
    'کلاه‌مویی چتری‌دار',
    'موی بافت کانی‌کالون',
    'ست شینیون مو',
    'کله مانکن آموزشی',
    'اکستنشن کلیپسی',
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
  root.style.setProperty('--brand-background', palette.background);
  root.style.setProperty('--brand-surface', palette.surface);
  root.style.setProperty('--brand-surface-alt', palette.surfaceAlt);
  root.style.setProperty('--brand-text', palette.text);
  root.style.setProperty('--brand-muted', palette.muted);
  root.style.setProperty('--brand-border', palette.border);
  root.style.setProperty('--brand-dark', palette.dark);
  root.style.setProperty('--brand-dark-elevated', palette.darkElevated);
  root.style.setProperty('--brand-lilac', palette.lilac);
  root.style.setProperty('--brand-cream', palette.cream);
}
