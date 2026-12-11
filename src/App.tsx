import { AppPreviewSection } from './components/AppPreviewSection';
import { CliSection } from './components/CliSection';
import { FeaturesSection } from './components/FeaturesSection';
import { Hero } from './components/Hero';
import { HeroBackdrop } from './components/HeroBackdrop';
import { Navbar } from './components/Navbar';
import { ReverseEngineeringSection } from './components/ReverseEngineeringSection';
import { RoadmapFooter } from './components/RoadmapFooter';
import { SignalChainPlayground } from './components/SignalChainPlayground';
import { TechWordmarkSection } from './components/TechWordmarkSection';

export function App() {
  return (
    <div className="relative min-h-screen overflow-clip bg-[#09090b] text-[#f4f4f5]">
      <HeroBackdrop />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <TechWordmarkSection />
        <AppPreviewSection />
        <SignalChainPlayground />
        <FeaturesSection />
        <ReverseEngineeringSection />
        <CliSection />
        <RoadmapFooter />
      </main>
    </div>
  );
}

export default App;
