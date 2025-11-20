import Hero from '@/components/Hero'
import Features from '@/components/Features'
import ConversionProof from '@/components/ConversionProof'
import DropoffVisualization from '@/components/DropoffVisualization'
import QRPreview from '@/components/QRPreview'
import TemplatesGallery from '@/components/TemplatesGallery'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <Features />
      <ConversionProof />
      <DropoffVisualization />
      <QRPreview />
      <TemplatesGallery />
      <Footer />
    </main>
  )
}

