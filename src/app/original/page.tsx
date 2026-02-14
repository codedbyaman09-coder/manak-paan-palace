import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroSection from '@/components/home/HeroSection';
import USPSection from '@/components/home/USPSection';
import FeaturedProducts from '@/components/home/FeaturedProducts';
import TestimonialsSection from '@/components/home/TestimonialsSection';
import LocationSection from '@/components/home/LocationSection';
import WhatsAppFloat from '@/components/WhatsAppFloat';

export default function OriginalHomePage() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <USPSection />
        <FeaturedProducts />
        <TestimonialsSection />
        <LocationSection />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}