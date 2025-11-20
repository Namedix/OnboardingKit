import Navigation from '@/components/Navigation'
import Hero from '@/components/Hero'
import Features from '@/components/Features'
import BuildYourWay from '@/components/BuildYourWay'
import ConversionProof from '@/components/ConversionProof'
import DropoffVisualization from '@/components/DropoffVisualization'
import QRPreview from '@/components/QRPreview'
import TemplatesGallery from '@/components/TemplatesGallery'
import FinalCTA from '@/components/FinalCTA'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <>
      <Navigation />
      <main className="min-h-screen">
        <Hero />
        <div id="features">
          <Features />
        </div>
        <div id="builder">
          <BuildYourWay />
        </div>
        <ConversionProof />
        <div id="analytics">
          <DropoffVisualization />
        </div>
        <div id="preview">
          <QRPreview />
        </div>
        <div id="templates">
          <TemplatesGallery />
        </div>
        <FinalCTA />
        <Footer />
      </main>
    </>
  )
}

