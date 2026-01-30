import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import InfoBar from '@/components/InfoBar';
import CenturyTrails from '@/components/CenturyTrails';

export default function Home() {
  return (
    <main className="relative">
      <Navbar />
      <Hero />
      <CenturyTrails />
      <InfoBar />
      {/* Add padding bottom to account for fixed info bar */}
      <div className="h-20 sm:h-24 md:h-28"></div>
    </main>
  );
}
