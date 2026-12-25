import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import About from '../components/About'
import Products from '../components/Products'
import Brands from '../components/Brands'
import WhyChooseUs from '../components/WhyChooseUs'
import Gallery from '../components/Gallery'
import MapSection from '../components/MapSection'
import Contact from '../components/Contact'
import Footer from '../components/Footer'
import WhatsAppButton from '../components/WhatsAppButton'
export default function Home() {
  return (<>
    <Navbar /><main><Hero /><About /><Products /><Brands /><WhyChooseUs /><Gallery /><MapSection /><Contact /></main>
    <Footer /><WhatsAppButton />
  </>)
}
