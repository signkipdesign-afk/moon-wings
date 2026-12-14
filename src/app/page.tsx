import Navbar from "@/components/Navbar";
import HeroScrollCanvas from "@/components/HeroScrollCanvas";
import HomeSections from "@/components/HomeSections";
import SiteFooter from "@/components/SiteFooter";

export default function HomePage() {
  return (
    <main className="min-h-screen w-full overflow-x-hidden">
      <Navbar />
      <HeroScrollCanvas />
      <HomeSections />
      <SiteFooter />
    </main>
  );
}
