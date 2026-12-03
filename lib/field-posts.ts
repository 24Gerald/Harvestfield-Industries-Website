import type { MediaPost } from '@/lib/media'
import { basePath } from '@/lib/site-data'

/**
 * Field photos supplied by the company, shown as Event posts on the Media page alongside the posts
 * added through the admin panel. They ship with the site, so they also show on the GitHub Pages copy.
 * The date only orders them; the card shows the place (dateLabel) because the photos are undated.
 */
const photo = (name: string) => `${basePath}/media/field/${name}.jpg`

type FieldPhoto = { slug: string; title: string; place: string; image: string; caption: string }

const fieldPhotos: FieldPhoto[] = [
  {
    slug: 'farmer-training-ilora-oyo',
    title: 'Training farmers on product usage and good agricultural practices',
    place: 'Ilora, Oyo State',
    image: photo('ilora-farmer-training'),
    caption: 'Harvestfield Industries Limited (HIL) training farmers on product usage and good agricultural practices at Ilora, Oyo State.',
  },
  {
    slug: 'ncga-weed-control-ala-ondo',
    title: 'Kick-starting the NCGA weed control project',
    place: 'Ala, Ondo State',
    image: photo('ala-ondo-ncga-weed-control'),
    caption: 'Kick-starting the Nigeria Cassava Growers Association (NCGA) weed control project at Ala, Ondo State.',
  },
  {
    slug: 'cocoa-farmer-training-alum-boki',
    title: 'Training Tulip cocoa farmers',
    place: 'Alum, Boki, Cross River State',
    image: photo('alum-boki-cocoa-training'),
    caption: 'Harvestfield Industries Limited (HIL) training Tulip cocoa farmers at Alum, Boki, Cross River State.',
  },
  {
    slug: 'clean-spray-cp15-ppe',
    title: 'Clean spraying with HIL protective equipment and the CP15 sprayer',
    place: 'In the field',
    image: photo('cp15-clean-spray-ppe'),
    caption: 'Clean spray by an SSP kitted with the HIL brand of personal protective equipment (PPE) and the CP15 sprayer.',
  },
  {
    slug: 'ncga-weed-control-ipao-ekiti',
    title: 'NCGA weed control project handled by HIL',
    place: 'Ipao, Ekiti State',
    image: photo('ipao-ekiti-ncga-weed-control'),
    caption: 'Nigeria Cassava Growers Association (NCGA) weed control project handled by Harvestfield Industries Limited (HIL) at Ipao, Ekiti State.',
  },
  {
    slug: 'staff-training-retreat-lagos',
    title: 'Staff training session at the HIL staff retreat',
    place: 'Lagos',
    image: photo('lagos-staff-retreat-training'),
    caption: 'Staff training session at the Harvestfield Industries Limited (HIL) staff retreat in Lagos.',
  },
]

const ADDED = '2026-12-03'

export const fieldPosts: MediaPost[] = fieldPhotos.map(({ slug, title, place, image, caption }, index) => ({
  id: `field-${slug}`,
  slug,
  title,
  tag: 'Event',
  date: ADDED,
  dateLabel: place,
  cover: image,
  excerpt: caption,
  // The story page already shows the cover photo and the caption (as the excerpt), so there is no extra body
  blocks: [],
  published: true,
  // Keeps them in the order listed above
  updatedAt: `${ADDED}T12:00:${String(59 - index).padStart(2, '0')}Z`,
}))
