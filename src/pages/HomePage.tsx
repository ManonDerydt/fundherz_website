import Navbar from '../components/layout/Navbar';
import Hero from '../components/sections/Hero';
import TrustBar from '../components/sections/TrustBar';
import FundingTypes from '../components/sections/FundingTypes';
import AnimatedStats from '../components/sections/AnimatedStats';
import WhyUs from '../components/sections/WhyUs';
import DataViz from '../components/sections/DataViz';
import FundingSimulator from '../components/sections/FundingSimulator';
import ProcessTimeline from '../components/sections/ProcessTimeline';
import Testimonials from '../components/sections/Testimonials';
import FAQ from '../components/sections/FAQ';
import CTA from '../components/sections/CTA';
import Footer from '../components/layout/Footer';

export default function HomePage() {
  return (
    <main className="bg-fundherz-dark">
      <Navbar />
      <Hero />
      {/* <TrustBar /> */}
      {/* <AnimatedStats /> */}
      <FundingTypes />
      <WhyUs />
      <DataViz />
      <FundingSimulator />
      <ProcessTimeline />
      <Testimonials />
      <FAQ />
      <CTA />
      <Footer />
    </main>
  );
}
