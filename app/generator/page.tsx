import Navigation from '@/components/Navigation'
import AIGeneratorHero from '@/components/AIGeneratorHero'
import Footer from '@/components/Footer'

export default function GeneratorPage() {
  return (
    <>
      <Navigation />
      <main className="min-h-screen pt-20">
        <AIGeneratorHero />
        <Footer />
      </main>
    </>
  )
}

