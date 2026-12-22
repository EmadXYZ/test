// Centralised brand configuration for SahebiWeb.
// Contact details are intentionally empty: the owner has not supplied them yet,
// and the interface hides every channel that has no confirmed value.

export type ContactChannel = {
  email: string | null
  phone: string | null
  whatsapp: string | null
  linkedin: string | null
  telegram: string | null
  instagram: string | null
}

export const brand = {
  nameFa: 'صاحبی وب',
  nameEn: 'SahebiWeb',
  ownerFa: 'امیر عماد صاحبی',
  ownerEn: 'Amir Emad Sahebi',
  locationFa: 'مشهد، ایران',
  siteUrl: 'https://sahebiweb.ir/',
  experienceNameFa: 'گالری دیجیتال امیر عماد صاحبی',
  experienceNameEn: 'SAHEBIWEB — THE DIGITAL EXPERIENCE',
  taglineFa: 'طراح وب، متخصص وردپرس و بازطراحی سایت با هوش مصنوعی',
  introFa:
    'از طراحی رابط کاربری تا ساخت تجربه‌های دیجیتال؛ ترکیبی از طراحی، تکنولوژی، سئو و هوش مصنوعی.',
  positioningFa: [
    'طراح وب',
    'متخصص وردپرس و المنتور',
    'بازطراحی سایت',
    'سئو و بازاریابی دیجیتال',
    'طراحی وب با کمک هوش مصنوعی',
    'توسعه محصولات دیجیتال',
  ],
  identity: {
    logo: {
      src: 'https://sahebiweb.ir/wp-content/uploads/2026/12/sahebiweb-logo-final.webp',
      localFallback: '/assets/uploads/logo.webp',
      altFa: 'لوگوی رسمی صاحبی وب',
    },
    portrait: {
      src: 'https://sahebiweb.ir/wp-content/uploads/2026/12/amir-emad-sahebi-web-designer-personal-portrait.webp',
      localFallback: '/assets/uploads/portrait.webp',
      altFa: 'تصویر امیر عماد صاحبی، طراح وب',
    },
  },
  contact: {
    email: null,
    phone: null,
    whatsapp: null,
    linkedin: null,
    telegram: null,
    instagram: null,
  } as ContactChannel,
  colors: {
    primaryBlue: '#0756C7',
    deepNavy: '#0B1C3D',
    accentBlue: '#2563EB',
    lightBlue: '#5DB5FF',
    secondaryNavy: '#11264D',
    softBackground: '#F4F6FC',
    alternateBackground: '#F8FAFF',
    white: '#FFFFFF',
    text: '#333333',
    mutedText: '#5A6172',
    borders: '#DCE5F5',
  },
} as const

export const hasContactChannel = (channel: keyof ContactChannel): boolean =>
  Boolean(brand.contact[channel])
