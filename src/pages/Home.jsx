import HeroSection from "../components/home/HeroSection";
import AboutSection from "../components/home/AboutSection";
import SignatureDishes from "../components/home/SignatureDishes";
import CateringSection from "../components/home/CateringSection";
import Reveal from "../components/Animations/Reveal";

export default function Home() {
  return (
    <main className="w-full overflow-hidden">
      <HeroSection />
      <Reveal><AboutSection /></Reveal>
      <Reveal direction="right"><CateringSection /></Reveal>
      <Reveal><SignatureDishes /></Reveal>
    </main>
  );
}
