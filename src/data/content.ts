// Editorial content: the seven exhibition spaces, skills, journey, services.
// Only information supplied by the owner is used here; nothing is invented.

export type SpaceId = 'entrance' | 'about' | 'company' | 'redesign' | 'lab' | 'skills' | 'contact'

export interface Space {
  id: SpaceId
  index: number
  navFa: string
  titleFa: string
  subtitleFa?: string
  hintFa: string
}

export const spaces: Space[] = [
  {
    id: 'entrance',
    index: 0,
    navFa: 'ورودی',
    titleFa: 'به دنیای دیجیتال من خوش آمدید',
    subtitleFa: 'گالری دیجیتال امیر عماد صاحبی',
    hintFa: 'برای حرکت در گالری اسکرول کنید.',
  },
  {
    id: 'about',
    index: 1,
    navFa: 'درباره من',
    titleFa: 'پشت طراحی‌ها',
    subtitleFa: 'مسیر حرفه‌ای، تجربه و رویکرد',
    hintFa: 'مسیر حرفه‌ای من روی دیوارهای این فضا روایت می‌شود.',
  },
  {
    id: 'company',
    index: 2,
    navFa: 'نمونه‌کارها',
    titleFa: 'از ایده تا محصول دیجیتال',
    subtitleFa: 'پروژه‌های طراحی‌شده در شرکت ابر و ارتباط آینده',
    hintFa: 'هر نمایشگر یک محصول واقعی است؛ برای جزئیات روی آن کلیک کنید.',
  },
  {
    id: 'redesign',
    index: 3,
    navFa: 'بازطراحی',
    titleFa: 'بازطراحی، فراتر از ظاهر',
    subtitleFa: 'پروژه شهاب گستر — بازطراحی مستقل خارج از شرکت',
    hintFa: 'نمایشگر مرکزی این فضا به پروژه شهاب گستر اختصاص دارد.',
  },
  {
    id: 'lab',
    index: 4,
    navFa: 'آزمایشگاه',
    titleFa: 'آزمایشگاه طراحی',
    subtitleFa: 'نمونه‌کارهای شخصی، تمرین و توسعه مهارت',
    hintFa: 'این پروژه‌ها تمرینی هستند و سفارش‌کار واقعی نبوده‌اند.',
  },
  {
    id: 'skills',
    index: 5,
    navFa: 'مهارت‌ها',
    titleFa: 'ابزارهای خلق تجربه دیجیتال',
    subtitleFa: 'چهار حوزه تخصصی',
    hintFa: 'هر پنل یک حوزه از مهارت‌های من را نشان می‌دهد.',
  },
  {
    id: 'contact',
    index: 6,
    navFa: 'خدمات و تماس',
    titleFa: 'بیایید یک تجربه دیجیتال بهتر بسازیم',
    subtitleFa: 'خدمات و شروع همکاری',
    hintFa: 'فرم درخواست همکاری در انتهای این فضا قرار دارد.',
  },
]

export const spaceById = (id: SpaceId) => spaces.find((space) => space.id === id)!

export const primaryNav = [
  { labelFa: 'ورودی', to: '/', space: 'entrance' as SpaceId },
  { labelFa: 'درباره من', to: '/about/', space: 'about' as SpaceId },
  { labelFa: 'نمونه‌کارها', to: '/portfolio/', space: 'company' as SpaceId },
  { labelFa: 'مهارت‌ها', to: '/#space-skills', space: 'skills' as SpaceId },
  { labelFa: 'خدمات', to: '/services/', space: 'contact' as SpaceId },
  { labelFa: 'تماس با من', to: '/contact/', space: 'contact' as SpaceId },
]

export const aboutParagraphs = [
  'من امیر عماد صاحبی هستم؛ طراح وب و علاقه‌مند به ساخت تجربه‌ها و محصولات دیجیتال. مسیر حرفه‌ای من از HTML و CSS آغاز شد و با ورود به دنیای وردپرس، المنتور، سئو و هوش مصنوعی ادامه پیدا کرد.',
  'تمرکز من بر طراحی و بازطراحی وب‌سایت‌هایی است که علاوه بر ظاهر حرفه‌ای، تجربه کاربری، عملکرد و اهداف کسب‌وکار را نیز در نظر می‌گیرند.',
]

export interface JourneyStep {
  titleFa: string
  detailFa: string
}

export const journey: JourneyStep[] = [
  { titleFa: 'شروع یادگیری HTML و CSS', detailFa: 'نخستین گام‌ها در ساختار و ظاهر وب' },
  { titleFa: 'طراحی سایت با WordPress و Elementor', detailFa: 'ورود به دنیای سایت‌های مدیریت‌پذیر' },
  { titleFa: 'ساخت نمونه‌کارهای شخصی', detailFa: 'تمرین مستمر روی پروژه‌های واقعی‌نما' },
  { titleFa: 'همکاری با شرکت ابر و ارتباط آینده', detailFa: 'طراحی وب‌سایت محصولات و هماهنگی فنی' },
  { titleFa: 'طراحی و توسعه وب‌سایت‌های محصولات دیجیتال', detailFa: 'از صفحه فرود تا اکوسیستم محصول' },
  { titleFa: 'فعالیت در سئو و تحلیل وب', detailFa: 'سئوی داخلی و بیرونی، تحلیل رفتار کاربر' },
  { titleFa: 'بازطراحی سایت با کمک هوش مصنوعی', detailFa: 'ترکیب طراحی و ابزارهای هوشمند' },
  { titleFa: 'توسعه مسیر فریلنسری و برند شخصی', detailFa: 'ساخت برند صاحبی وب و همکاری مستقل' },
]

export const experience = {
  companyFa: 'ابر و ارتباط آینده',
  periodFa: '۱۷ خرداد ۱۴۰۵ تا ۲۰ آذر ۱۴۰۵',
  labelFa: 'همکاری حرفه‌ای',
  responsibilitiesFa: [
    'طراحی و پیاده‌سازی وب‌سایت محصولات',
    'مدیریت و بهینه‌سازی سایت',
    'فعالیت‌های سئو',
    'اتصال ابزارهای تحلیل و رهگیری',
    'هماهنگی فنی با برنامه‌نویس',
  ],
}

export type SkillLevel = 'professional' | 'developing'

export const skillLevelLabels: Record<SkillLevel, string> = {
  professional: 'تجربه حرفه‌ای',
  developing: 'در حال توسعه',
}

export interface SkillArea {
  id: string
  titleFa: string
  captionFa: string
  skills: { name: string; level: SkillLevel }[]
}

export const skillAreas: SkillArea[] = [
  {
    id: 'design',
    titleFa: 'طراحی و توسعه وب',
    captionFa: 'ساخت ساختار، ظاهر و رفتار سایت',
    skills: [
      { name: 'WordPress', level: 'professional' },
      { name: 'Elementor', level: 'professional' },
      { name: 'HTML', level: 'professional' },
      { name: 'CSS', level: 'professional' },
      { name: 'JavaScript', level: 'developing' },
      { name: 'Responsive Web Design', level: 'professional' },
      { name: 'Website Redesign', level: 'professional' },
      { name: 'Multilingual Websites', level: 'professional' },
    ],
  },
  {
    id: 'seo',
    titleFa: 'سئو و تحلیل داده',
    captionFa: 'دیده‌شدن و اندازه‌گیری نتیجه',
    skills: [
      { name: 'On-Page SEO', level: 'professional' },
      { name: 'Off-Page SEO', level: 'developing' },
      { name: 'Google Search Console', level: 'professional' },
      { name: 'Google Analytics', level: 'professional' },
      { name: 'Google Tag Manager', level: 'professional' },
      { name: 'Microsoft Clarity', level: 'professional' },
      { name: 'Event Tracking', level: 'professional' },
      { name: 'Conversion Tracking', level: 'developing' },
    ],
  },
  {
    id: 'ai',
    titleFa: 'هوش مصنوعی',
    captionFa: 'ابزارهای هوشمند در خدمت طراحی',
    skills: [
      { name: 'AI-Assisted Web Design', level: 'professional' },
      { name: 'AI Website Redesign', level: 'professional' },
      { name: 'AI Image Generation', level: 'professional' },
      { name: 'AI Video Generation', level: 'developing' },
      { name: 'AI Workflow Development', level: 'developing' },
      { name: 'Claude', level: 'developing' },
      { name: 'ChatGPT', level: 'developing' },
      { name: 'Google Flow', level: 'developing' },
    ],
  },
  {
    id: 'digital',
    titleFa: 'طراحی و مدیریت دیجیتال',
    captionFa: 'از فایل طراحی تا رشد محصول',
    skills: [
      { name: 'Photoshop', level: 'professional' },
      { name: 'Website Management', level: 'professional' },
      { name: 'Digital Marketing', level: 'developing' },
      { name: 'Digital Product Development', level: 'developing' },
    ],
  },
]

export const services = [
  {
    id: 'wordpress-site',
    titleFa: 'طراحی سایت وردپرسی',
    detailFa: 'ساخت سایت کامل با وردپرس، متناسب با نیاز کسب‌وکار.',
  },
  {
    id: 'redesign',
    titleFa: 'بازطراحی سایت',
    detailFa: 'بازطراحی ظاهر و تجربه سایت موجود بدون از دست دادن محتوا.',
  },
  {
    id: 'elementor',
    titleFa: 'طراحی سایت با المنتور',
    detailFa: 'پیاده‌سازی دقیق طراحی با المنتور و صفحات واکنش‌گرا.',
  },
  {
    id: 'ai-redesign',
    titleFa: 'بازطراحی با کمک هوش مصنوعی',
    detailFa: 'ترکیب قضاوت طراحی و ابزارهای هوشمند برای نتیجه سریع‌تر.',
  },
  {
    id: 'ux',
    titleFa: 'بهینه‌سازی تجربه کاربری',
    detailFa: 'بازبینی مسیر کاربر، خوانایی و انسجام بصری صفحات.',
  },
  {
    id: 'seo',
    titleFa: 'سئو و بهینه‌سازی سایت',
    detailFa: 'سئوی داخلی، ساختار محتوا و بهبود سرعت و دسترس‌پذیری.',
  },
  {
    id: 'analytics',
    titleFa: 'اتصال ابزارهای تحلیل و رهگیری',
    detailFa: 'راه‌اندازی Search Console، Analytics، Tag Manager و Clarity.',
  },
]

export const serviceOptions = [...services.map((service) => service.titleFa), 'مشاوره و موارد دیگر']

/** Resolves a stable service id (or a legacy title) to the form option title. */
export const resolveServiceTitle = (value: string): string => {
  const byId = services.find((service) => service.id === value)
  if (byId) return byId.titleFa
  return serviceOptions.includes(value) ? value : ''
}

export const processSteps = [
  { titleFa: 'گفت‌وگو و شناخت', detailFa: 'درک هدف کسب‌وکار، مخاطب و محدودیت‌ها.' },
  { titleFa: 'ساختار و محتوا', detailFa: 'معماری اطلاعات، مسیر کاربر و اولویت محتوا.' },
  { titleFa: 'طراحی و پیاده‌سازی', detailFa: 'طراحی بصری و ساخت واقعی صفحات.' },
  { titleFa: 'سئو و اندازه‌گیری', detailFa: 'اتصال ابزارهای تحلیل و بهینه‌سازی نهایی.' },
]
