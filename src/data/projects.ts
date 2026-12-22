// Single source of truth for every portfolio project.
// The `imageUrl` values are the owner-supplied originals and must never be
// altered. `localFallback` lets the owner drop the same file into
// `public/assets/uploads/` if the remote host is unreachable.

export type ProjectType = 'company' | 'independent' | 'practice'

export interface Project {
  id: string
  slug: string
  titleFa: string
  categoryFa: string
  projectType: ProjectType
  typeLabelFa: string
  descriptionFa: string
  imageUrl: string
  localFallback: string
  websiteUrl: string
  altFa: string
  featured: boolean
  displayOrder: number
  roleFa: string
  technologies?: string[]
  highlights?: string[]
  noteFa?: string
}

export const projectTypeLabels: Record<ProjectType | 'all', string> = {
  all: 'همه پروژه‌ها',
  company: 'پروژه‌های شرکتی',
  independent: 'بازطراحی مستقل',
  practice: 'نمونه‌کارهای تمرینی',
}

const upload = (file: string) => `https://sahebiweb.ir/wp-content/uploads/2026/12/${file}`

export const projects: Project[] = [
  {
    id: 'abrotech',
    slug: 'abrotech',
    titleFa: 'ابروتک',
    categoryFa: 'وب‌سایت شرکتی',
    projectType: 'company',
    typeLabelFa: 'پروژه شرکتی',
    descriptionFa: 'وب‌سایت اصلی شرکت و اکوسیستم محصولات',
    imageUrl: upload('abrotech-corporate-website-design-full-homepage-screenshot-scaled.webp'),
    localFallback: '/assets/uploads/abrotech.webp',
    websiteUrl: 'https://abrotech.ir/',
    altFa: 'تصویر کامل صفحه اصلی وب‌سایت ابروتک، طراحی‌شده توسط امیر عماد صاحبی',
    featured: true,
    displayOrder: 1,
    roleFa: 'طراحی و پیاده‌سازی وب‌سایت محصول',
    highlights: ['وب‌سایت اصلی شرکت', 'معرفی اکوسیستم محصولات'],
  },
  {
    id: 'abrofile',
    slug: 'abrofile',
    titleFa: 'ابروفایل',
    categoryFa: 'سرویس ابری',
    projectType: 'company',
    typeLabelFa: 'پروژه شرکتی',
    descriptionFa: 'فضای ذخیره‌سازی ابری',
    imageUrl: upload('abrofile-cloud-storage-website-design-full-homepage-screenshot-scaled.webp'),
    localFallback: '/assets/uploads/abrofile.webp',
    websiteUrl: 'https://abrofile.ir/',
    altFa: 'تصویر کامل صفحه اصلی وب‌سایت ابروفایل، سرویس ذخیره‌سازی ابری',
    featured: false,
    displayOrder: 2,
    roleFa: 'طراحی و پیاده‌سازی وب‌سایت محصول',
    highlights: ['معرفی سرویس ذخیره‌سازی', 'صفحات محصول'],
  },
  {
    id: 'abroup',
    slug: 'abroup',
    titleFa: 'ابروآپ',
    categoryFa: 'پلتفرم محتوا',
    projectType: 'company',
    typeLabelFa: 'پروژه شرکتی',
    descriptionFa: 'پلتفرم تولید و انتشار خودکار محتوا',
    imageUrl: upload('abroup-content-automation-website-design-full-homepage-screenshot-scaled.webp'),
    localFallback: '/assets/uploads/abroup.webp',
    websiteUrl: 'https://abroup.com/',
    altFa: 'تصویر کامل صفحه اصلی وب‌سایت ابروآپ، پلتفرم تولید و انتشار خودکار محتوا',
    featured: false,
    displayOrder: 3,
    roleFa: 'طراحی و پیاده‌سازی وب‌سایت محصول',
    highlights: ['معرفی پلتفرم محتوا', 'معماری صفحات محصول'],
  },
  {
    id: 'abrodoc',
    slug: 'abrodoc',
    titleFa: 'ابروداک',
    categoryFa: 'سرویس طراحی',
    projectType: 'company',
    typeLabelFa: 'پروژه شرکتی',
    descriptionFa: 'سرویس طراحی سربرگ و پاورقی',
    imageUrl: upload('abrodoc-letterhead-design-website-full-homepage-screenshot-scaled.webp'),
    localFallback: '/assets/uploads/abrodoc.webp',
    websiteUrl: 'https://abrodoc.ir/',
    altFa: 'تصویر کامل صفحه اصلی وب‌سایت ابروداک، سرویس طراحی سربرگ و پاورقی',
    featured: false,
    displayOrder: 4,
    roleFa: 'طراحی و پیاده‌سازی وب‌سایت محصول',
    highlights: ['ارائه سرویس طراحی', 'صفحات معرفی و سفارش'],
  },
  {
    id: 'abrofax',
    slug: 'abrofax',
    titleFa: 'ابروفکس',
    categoryFa: 'سرویس آنلاین',
    projectType: 'company',
    typeLabelFa: 'پروژه شرکتی',
    descriptionFa: 'سرویس فکس اینترنتی',
    imageUrl: upload('abrofax-online-fax-website-design-full-homepage-screenshot-scaled.webp'),
    localFallback: '/assets/uploads/abrofax.webp',
    websiteUrl: 'https://abrofax.ir/',
    altFa: 'تصویر کامل صفحه اصلی وب‌سایت ابروفکس، سرویس فکس اینترنتی',
    featured: false,
    displayOrder: 5,
    roleFa: 'طراحی و پیاده‌سازی وب‌سایت محصول',
    highlights: ['معرفی سرویس فکس', 'مسیر ثبت درخواست'],
  },
  {
    id: 'radikar',
    slug: 'radikar',
    titleFa: 'رادیکار',
    categoryFa: 'پلتفرم هوش مصنوعی',
    projectType: 'company',
    typeLabelFa: 'پروژه شرکتی',
    descriptionFa: 'ساخت رزومه با کمک هوش مصنوعی',
    imageUrl: upload('radikar-ai-resume-website-design-full-homepage-screenshot-scaled.webp'),
    localFallback: '/assets/uploads/radikar.webp',
    websiteUrl: 'https://radikar.ir/',
    altFa: 'تصویر کامل صفحه اصلی وب‌سایت رادیکار، ساخت رزومه با کمک هوش مصنوعی',
    featured: true,
    displayOrder: 6,
    roleFa: 'طراحی و پیاده‌سازی وب‌سایت محصول',
    highlights: ['محصول مبتنی بر هوش مصنوعی', 'تجربه ساخت رزومه'],
  },
  {
    id: 'abroai',
    slug: 'abroai',
    titleFa: 'ابروهوش',
    categoryFa: 'پلتفرم هوش مصنوعی',
    projectType: 'company',
    typeLabelFa: 'پروژه شرکتی',
    descriptionFa: 'پلتفرم ایجنت‌های هوشمند',
    imageUrl: upload('abroai-ai-agent-website-design-full-homepage-screenshot-scaled.webp'),
    localFallback: '/assets/uploads/abroai.webp',
    websiteUrl: 'https://abroai.ir/',
    altFa: 'تصویر کامل صفحه اصلی وب‌سایت ابروهوش، پلتفرم ایجنت‌های هوشمند',
    featured: false,
    displayOrder: 7,
    roleFa: 'طراحی و پیاده‌سازی وب‌سایت محصول',
    highlights: ['معرفی ایجنت‌های هوشمند', 'صفحات محصول'],
  },
  {
    id: 'shahabgostar',
    slug: 'shahabgostar',
    titleFa: 'شهاب گستر',
    categoryFa: 'بازطراحی چندزبانه',
    projectType: 'independent',
    typeLabelFa: 'بازطراحی مستقل',
    descriptionFa:
      'بازطراحی وب‌سایت شهاب گستر با کمک هوش مصنوعی، با تمرکز بر تجربه بصری، انیمیشن و ارائه چندزبانه.',
    imageUrl: upload('shahabgostar-multilingual-website-redesign-full-homepage-screenshot-scaled.webp'),
    localFallback: '/assets/uploads/shahabgostar.webp',
    websiteUrl: 'https://shahabgostar.com/',
    altFa: 'تصویر کامل صفحه اصلی وب‌سایت شهاب گستر پس از بازطراحی چندزبانه',
    featured: true,
    displayOrder: 8,
    roleFa: 'بازطراحی و توسعه چندزبانه',
    highlights: [
      'پشتیبانی از شش زبان: فارسی، English، Русский، Қазақша، Türkmençe، Azərbaycanca',
      'بازطراحی با کمک هوش مصنوعی',
      'تمرکز بر تجربه بصری و انیمیشن',
    ],
  },
  {
    id: 'easystore',
    slug: 'easystore',
    titleFa: 'ایزی استور',
    categoryFa: 'فروشگاه اینترنتی',
    projectType: 'practice',
    typeLabelFa: 'نمونه‌کار تمرینی',
    descriptionFa: 'فروشگاه اینترنتی وردپرسی',
    imageUrl: upload('easystore-wordpress-store-design-full-homepage-screenshot-scaled.webp'),
    localFallback: '/assets/uploads/easystore.webp',
    websiteUrl: 'https://easystore.sahebiweb.ir/',
    altFa: 'تصویر کامل صفحه اصلی نمونه‌کار تمرینی فروشگاه اینترنتی ایزی استور',
    featured: false,
    displayOrder: 9,
    roleFa: 'طراحی و توسعه تمرینی',
    technologies: ['WordPress'],
    noteFa: 'این پروژه یک نمونه‌کار تمرینی شخصی است و سفارش‌کار واقعی نبوده است.',
  },
  {
    id: 'iranmobile',
    slug: 'iranmobile',
    titleFa: 'ایران موبایل',
    categoryFa: 'فروشگاه اینترنتی',
    projectType: 'practice',
    typeLabelFa: 'نمونه‌کار تمرینی',
    descriptionFa: 'فروشگاه اینترنتی وردپرسی',
    imageUrl: upload('iranmobile-wordpress-store-design-full-homepage-screenshot-scaled.webp'),
    localFallback: '/assets/uploads/iranmobile.webp',
    websiteUrl: 'https://iranmobile.sahebiweb.ir/',
    altFa: 'تصویر کامل صفحه اصلی نمونه‌کار تمرینی فروشگاه اینترنتی ایران موبایل',
    featured: false,
    displayOrder: 10,
    roleFa: 'طراحی و توسعه تمرینی',
    technologies: ['WordPress'],
    noteFa: 'این پروژه یک نمونه‌کار تمرینی شخصی است و سفارش‌کار واقعی نبوده است.',
  },
  {
    id: 'ariamelk',
    slug: 'ariamelk',
    titleFa: 'آریا ملک',
    categoryFa: 'املاک',
    projectType: 'practice',
    typeLabelFa: 'نمونه‌کار تمرینی',
    descriptionFa: 'وب‌سایت املاک',
    imageUrl: upload('ariamelk-wordpress-real-estate-design-full-homepage-screenshot-scaled.webp'),
    localFallback: '/assets/uploads/ariamelk.webp',
    websiteUrl: 'https://ariamelk.sahebiweb.ir/',
    altFa: 'تصویر کامل صفحه اصلی نمونه‌کار تمرینی وب‌سایت املاک آریا ملک',
    featured: false,
    displayOrder: 11,
    roleFa: 'طراحی و توسعه تمرینی',
    technologies: ['WordPress'],
    noteFa: 'این پروژه یک نمونه‌کار تمرینی شخصی است و سفارش‌کار واقعی نبوده است.',
  },
  {
    id: 'taxi',
    slug: 'taxi',
    titleFa: 'تاکسی',
    categoryFa: 'خدمات حمل‌ونقل',
    projectType: 'practice',
    typeLabelFa: 'نمونه‌کار تمرینی',
    descriptionFa: 'نمونه طراحی سایت خدمات تاکسی',
    imageUrl: upload('taxi-wordpress-taxi-website-design-full-homepage-screenshot-scaled.webp'),
    localFallback: '/assets/uploads/taxi.webp',
    websiteUrl: 'https://taxi.sahebiweb.ir/',
    altFa: 'تصویر کامل صفحه اصلی نمونه طراحی سایت خدمات تاکسی',
    featured: false,
    displayOrder: 12,
    roleFa: 'طراحی و توسعه تمرینی',
    technologies: ['WordPress'],
    noteFa:
      'این پروژه یک طراحی تمرینی شخصی با الهام از وب‌سایت‌های موجود است و سفارش‌کار هیچ شرکتی نبوده است.',
  },
  {
    id: 'mshsms',
    slug: 'mshsms',
    titleFa: 'مشهد اس‌ام‌اس',
    categoryFa: 'خدمات پیامکی',
    projectType: 'practice',
    typeLabelFa: 'نمونه‌کار تمرینی',
    descriptionFa: 'نمونه طراحی سایت خدمات پیامک',
    imageUrl: upload('mshsms-wordpress-sms-website-design-full-homepage-screenshot-scaled.webp'),
    localFallback: '/assets/uploads/mshsms.webp',
    websiteUrl: 'https://mshsms.sahebiweb.ir/',
    altFa: 'تصویر کامل صفحه اصلی نمونه طراحی سایت خدمات پیامک مشهد اس‌ام‌اس',
    featured: false,
    displayOrder: 13,
    roleFa: 'طراحی و توسعه تمرینی',
    technologies: ['WordPress'],
    noteFa:
      'این پروژه یک طراحی تمرینی شخصی با الهام از وب‌سایت‌های موجود است و سفارش‌کار هیچ شرکتی نبوده است.',
  },
  {
    id: 'hadis',
    slug: 'hadis',
    titleFa: 'حدیث عشق',
    categoryFa: 'خیریه',
    projectType: 'practice',
    typeLabelFa: 'نمونه‌کار تمرینی',
    descriptionFa: 'وب‌سایت خیریه',
    imageUrl: upload('hadis-wordpress-charity-website-design-full-homepage-screenshot-scaled.webp'),
    localFallback: '/assets/uploads/hadis.webp',
    websiteUrl: 'https://hadis.sahebiweb.ir/',
    altFa: 'تصویر کامل صفحه اصلی نمونه‌کار تمرینی وب‌سایت خیریه حدیث عشق',
    featured: false,
    displayOrder: 14,
    roleFa: 'طراحی و توسعه تمرینی',
    technologies: ['WordPress'],
    noteFa: 'این پروژه یک نمونه‌کار تمرینی شخصی است و سفارش‌کار واقعی نبوده است.',
  },
  {
    id: 'onelearn',
    slug: 'onelearn',
    titleFa: 'وان لرن',
    categoryFa: 'آموزش آنلاین',
    projectType: 'practice',
    typeLabelFa: 'نمونه‌کار تمرینی',
    descriptionFa: 'وب‌سایت فروش دوره آموزشی',
    imageUrl: upload('onelearn-wordpress-course-website-design-full-homepage-screenshot-scaled.webp'),
    localFallback: '/assets/uploads/onelearn.webp',
    websiteUrl: 'https://onelearn.sahebiweb.ir/',
    altFa: 'تصویر کامل صفحه اصلی نمونه‌کار تمرینی وب‌سایت فروش دوره آموزشی وان لرن',
    featured: false,
    displayOrder: 15,
    roleFa: 'طراحی و توسعه تمرینی',
    technologies: ['WordPress'],
    noteFa: 'این پروژه یک نمونه‌کار تمرینی شخصی است و سفارش‌کار واقعی نبوده است.',
  },
  {
    id: 'oneplus',
    slug: 'oneplus',
    titleFa: 'وان پلاس',
    categoryFa: 'وب‌سایت وردپرسی',
    projectType: 'practice',
    typeLabelFa: 'نمونه‌کار تمرینی',
    descriptionFa: 'نمونه طراحی سایت وردپرسی',
    imageUrl: upload('oneplus-wordpress-website-design-full-homepage-screenshot-scaled.webp'),
    localFallback: '/assets/uploads/oneplus.webp',
    websiteUrl: 'https://oneplus.sahebiweb.ir/',
    altFa: 'تصویر کامل صفحه اصلی نمونه طراحی سایت وردپرسی وان پلاس',
    featured: false,
    displayOrder: 16,
    roleFa: 'طراحی و توسعه تمرینی',
    technologies: ['WordPress'],
    noteFa: 'این پروژه یک نمونه‌کار تمرینی شخصی است و سفارش‌کار واقعی نبوده است.',
  },
  {
    id: 'php1',
    slug: 'php1',
    titleFa: 'پروژه PHP',
    categoryFa: 'پروژه تمرینی PHP',
    projectType: 'practice',
    typeLabelFa: 'نمونه‌کار تمرینی',
    descriptionFa: 'پروژه تمرینی مدیریت رکوردها با PHP',
    imageUrl: upload('php1-php-crud-project-full-project-page-screenshot.webp'),
    localFallback: '/assets/uploads/php1.webp',
    websiteUrl: 'https://php1.sahebiweb.ir/',
    altFa: 'تصویر کامل صفحه پروژه تمرینی مدیریت رکوردها با PHP',
    featured: false,
    displayOrder: 17,
    roleFa: 'توسعه تمرینی',
    technologies: ['PHP'],
    noteFa: 'این پروژه یک تمرین شخصی برای مدیریت رکوردها با PHP است.',
  },
]

export const projectsByOrder = [...projects].sort((a, b) => a.displayOrder - b.displayOrder)

export const companyProjects = projectsByOrder.filter((p) => p.projectType === 'company')
export const practiceProjects = projectsByOrder.filter((p) => p.projectType === 'practice')
export const featuredProject = projectsByOrder.find((p) => p.slug === 'shahabgostar')!

export const getProjectBySlug = (slug: string): Project | undefined =>
  projects.find((project) => project.slug === slug)

export const getProjectNeighbours = (slug: string): { previous: Project; next: Project } => {
  const index = projectsByOrder.findIndex((project) => project.slug === slug)
  const safeIndex = index === -1 ? 0 : index
  const total = projectsByOrder.length
  return {
    previous: projectsByOrder[(safeIndex - 1 + total) % total],
    next: projectsByOrder[(safeIndex + 1) % total],
  }
}

export const projectCounts = {
  total: projects.length,
  company: companyProjects.length,
  independent: projects.filter((p) => p.projectType === 'independent').length,
  practice: practiceProjects.length,
}
