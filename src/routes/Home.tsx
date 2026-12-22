import { GalleryExperience } from '../components/gallery/GalleryExperience'
import { useSeo } from '../lib/useSeo'
import { brand } from '../data/brand'

export default function Home() {
  useSeo({
    title: 'صاحبی وب | امیر عماد صاحبی — گالری دیجیتال طراحی وب',
    description:
      'گالری دیجیتال امیر عماد صاحبی؛ طراح وب، متخصص وردپرس و المنتور و بازطراحی سایت با هوش مصنوعی. نمونه‌کارهای واقعی، خدمات طراحی و بازطراحی سایت.',
    path: '/',
    image: brand.identity.portrait.src,
    type: 'profile',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'ProfilePage',
      mainEntity: {
        '@type': 'Person',
        name: brand.ownerFa,
        jobTitle: brand.taglineFa,
        url: brand.siteUrl,
        image: brand.identity.portrait.src,
      },
    },
  })

  return <GalleryExperience />
}
