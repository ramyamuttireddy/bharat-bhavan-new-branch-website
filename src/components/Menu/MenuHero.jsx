
import { Link } from "react-router-dom";

export default function MenuHero() {
  return (
    <section className="relative isolate flex h-[420px] w-full items-center overflow-hidden bg-[#70270D] sm:h-[480px] md:h-[520px] lg:h-[550px]">

      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('/assets/Images/Menu/hero-bg.png')",
        }}
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#70270D]/95 via-[#70270D]/80 to-[#70270D]/20" />

      {/* Hero Content */}
      <div className="relative z-10 mx-auto w-full max-w-[1450px] px-5 sm:px-8 md:px-10 lg:px-14 xl:px-16 2xl:px-20">

        <div className="max-w-[750px]">

          <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.25em] text-[#E7B94F] min-[400px]:text-xs sm:mb-5 sm:tracking-[0.35em] md:text-sm">
            Discover Our Specialities
          </p>

          <h1 className="font-hero text-[44px] font-bold leading-[1.1] text-[#FFF3DC] min-[400px]:text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-[88px] 2xl:text-[96px]">
            Our Menu
          </h1>

          <p className="mt-4 max-w-[600px] font-hero text-base leading-7 text-[#FFF3DC] min-[400px]:text-lg sm:mt-5 sm:text-xl sm:leading-8 md:text-2xl">
            A Curated Selection of Best-Selling
            <span className="block">
              Non-Veg Indian Delicacies
            </span>
          </p>

          {/* Decorative Line */}
          <div className="mt-5 h-[2px] w-16 bg-[#E7B94F] sm:mt-6 sm:w-20" />

          {/* Explore Button */}
          <Link
            to="/menu/all"
            className="mt-7 inline-flex items-center gap-2 rounded-sm bg-[#C34B13] px-5 py-3 text-xs font-bold text-white transition-all duration-300 hover:bg-[#E7B94F] hover:text-[#062B18] sm:mt-8 sm:gap-3 sm:px-7 sm:py-4 sm:text-sm"
          >
            Explore Full Menu
            <span aria-hidden="true">→</span>
          </Link>

        </div>

      </div>
    </section>
  );
}
