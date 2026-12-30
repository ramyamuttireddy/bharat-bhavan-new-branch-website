import AboutHero from "../components/About/AboutHero";
import AboutStory from "../components/About/AboutStory";
import AboutHighlights from "../components/About/AboutHighlights";
import Reveal from "../components/Animations/Reveal";

export default function About() {
  return (
    <main className="w-full overflow-hidden">
      <AboutHero />
      <Reveal><AboutStory /></Reveal>
      <Reveal direction="right"><AboutHighlights /></Reveal>
    </main>
  );
}
