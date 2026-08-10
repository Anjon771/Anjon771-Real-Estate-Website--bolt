import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { FeaturedProperties } from '@/components/FeaturedProperties';
import { WhyChooseUs } from '@/components/WhyChooseUs';
import { Categories } from '@/components/Categories';
import { About } from '@/components/About';
import { Agents } from '@/components/Agents';
import { LatestListings } from '@/components/LatestListings';
import { Testimonials } from '@/components/Testimonials';
import { Statistics } from '@/components/Statistics';
import { MortgageCalculator } from '@/components/MortgageCalculator';
import { Blog } from '@/components/Blog';
import { Faq } from '@/components/Faq';
import { CtaBanner } from '@/components/CtaBanner';
import { Contact } from '@/components/Contact';
import { Footer } from '@/components/Footer';
import { ScrollTop } from '@/components/ScrollTop';

export default function App() {
  return (
    <div className="relative min-h-screen bg-cream-50">
      <ScrollTop />
      <Navbar />
      <main>
        <Hero />
        <FeaturedProperties />
        <WhyChooseUs />
        <Categories />
        <About />
        <Agents />
        <LatestListings />
        <Testimonials />
        <Statistics />
        <MortgageCalculator />
        <Blog />
        <Faq />
        <CtaBanner />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
