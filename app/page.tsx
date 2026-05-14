import TopNav from '@/components/TopNav'
import HeroSection from '@/components/HeroSection'
import LegacySection from '@/components/LegacySection'
import CollectionsSection from '@/components/CollectionsSection'
import FeaturedProducts from '@/components/FeaturedProducts'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <>
      <TopNav />
      <main className="flex-grow">
        <HeroSection />
        <LegacySection />
        <CollectionsSection />
        <FeaturedProducts />
      </main>
      <Footer />
    </>
  )
}
