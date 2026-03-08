import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TextReveal from './components/TextReveal';
import Simplicity from './components/Simplicity';
import Vision from './components/Vision';
import Proximity from './components/Proximity';
import UnderlineText from './components/UnderlineText';
import Performance from './components/Performance';
import Offer from './components/Offer';
import Approach from './components/Approach';
import Process from './components/Process';
import Community from './components/Community';
import Team from './components/Team';
import Stats from './components/Stats';
import Pricing from './components/Pricing';
import CTA from './components/CTA';
import Footer from './components/Footer';
import FlowingBackground from './components/FlowingBackground';
import OrganicStroke from './components/OrganicStroke';

function App() {
  return (
    <div className="bg-white relative overflow-x-hidden">
      <FlowingBackground />
      <OrganicStroke />

      <div className="relative" style={{ zIndex: 10 }}>
        <Navbar />
        <Hero />
        <Offer />
        <TextReveal />
        <Simplicity />
        <Vision />
        <Proximity />
        <UnderlineText />
        <Performance />
        <Stats />
        <Approach />
        <Process />
        <Community />
        <Team />
        <Pricing />
        <CTA />
        <Footer />
      </div>
    </div>
  );
}

export default App;
