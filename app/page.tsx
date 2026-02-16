import Header from '@/components/Header'
import Hero from '@/components/Hero'
import Promos from '@/components/Promos'
import Menu from '@/components/Menu'
import Location from '@/components/Location'
import Footer from '@/components/Footer'
import WhatsAppButton from '@/components/WhatsAppButton'

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <Promos />
      <Menu />
      <Location />
      <Footer />
      <WhatsAppButton />
    </main>
  )
}

