import QuietGrid from '@/components/directions/QuietGrid'
import { getCardsHomeBio } from '@/lib/cards-portfolio'
import { getAllProjects, getArchivedProjects } from '@/lib/projects'
import { siteConfig } from '@/lib/site'
import { getStaticPageMetadata } from '@/lib/site-metadata'

const bio = getCardsHomeBio()

export const metadata = getStaticPageMetadata({
  description: `${bio.body} ${bio.hire}`,
  path: '/directions/grid',
  robots: { index: false, follow: false },
  siteName: siteConfig.personName,
  title: 'Quiet grid',
})

export default function QuietGridPage() {
  const projects = [...getAllProjects(), ...getArchivedProjects()]
  return <QuietGrid projects={projects} />
}
