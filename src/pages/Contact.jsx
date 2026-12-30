import ContactHero from "../components/contact/ContactHero";
import ContactDetails from "../components/contact/ContactDetails";
import Reveal from "../components/Animations/Reveal";

export default function Contact() {
  return (
    <main className="w-full overflow-hidden">
      <ContactHero />
      <Reveal><ContactDetails /></Reveal>
    </main>
  );
}
