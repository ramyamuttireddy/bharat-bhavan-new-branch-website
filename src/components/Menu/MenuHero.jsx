import { Link } from "react-router-dom";

export default function MenuHero() {
  return (
    <section className="relative flex h-[550px] items-center overflow-hidden bg-[#70270D]">

      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('/assets/Images/Menu/hero-bg.png')",
        }}
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#70270D]/95 via-[#70270D]/75 to-transparent" />

      <div className="relative z-10 mx-auto w-full max-w-[1450px] px-6 md:px-12 lg:px-16">

        <p className="mb-5 text-xs font-bold uppercase tracking-[0.4em] text-[#E7B94F]">
          Discover Our Specialities
        </p>

        <h1 className="font-hero text-6xl font-bold text-[#FFF3DC] md:text-8xl">
          Our Menu
        </h1>

        <p className="mt-5 max-w-lg font-hero text-xl leading-8 text-[#FFF3DC] md:text-2xl">
          A Curated Selection of Best-Selling
          <span className="block">
            Non-Veg Indian Delicacies
          </span>
        </p>

        <div className="mt-7 h-[2px] w-20 bg-[#E7B94F]" />

        <Link
          to="/menu/all"
          className="mt-8 inline-flex items-center gap-3 rounded-sm bg-[#C34B13] px-7 py-4 text-sm font-bold text-white transition hover:bg-[#E7B94F] hover:text-[#062B18]"
        >
          Explore Full Menu →
        </Link>

      </div>
    </section>
  );
}