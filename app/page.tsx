import Header from "./_components/Header";
import Hero from "./_components/Hero";
import ValueTiles from "./_components/ValueTiles";
import SkillsShelf from "./_components/SkillsShelf";
import ProjectsShelf from "./_components/ProjectsShelf";
import SpiritSection from "./_components/SpiritSection";
import ExperienceTimeline from "./_components/ExperienceTimeline";
import Footer from "./_components/Footer";
import MotionProvider from "./_components/MotionProvider";
import { CartProvider } from "./_components/CartContext";

export default function Home() {
  return (
    <MotionProvider>
      <CartProvider>
        <div className="flex min-h-screen flex-col bg-white">
          <Header />
          <main className="flex-1">
            <Hero />
            <ValueTiles />
            <SkillsShelf />
            <ProjectsShelf />
            <SpiritSection />
            <ExperienceTimeline />
          </main>
          <Footer />
        </div>
      </CartProvider>
    </MotionProvider>
  );
}
