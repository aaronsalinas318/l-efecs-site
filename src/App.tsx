import { CliSection } from './components/CliSection';
import { FeaturesSection } from './components/FeaturesSection';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ReverseEngineeringSection } from './components/ReverseEngineeringSection';
import { RoadmapFooter } from './components/RoadmapFooter';
import { SignalChainPlayground } from './components/SignalChainPlayground';

export function App() {
  return (
    <div className="min-h-screen bg-[#09090b] text-[#f4f4f5]">
      <Navbar />
      <main>
        <Hero />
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
