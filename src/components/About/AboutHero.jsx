
export default function AboutHero() {
  return (
    <section className="relative isolate flex h-[420px] w-full items-center overflow-hidden bg-[#A13D12] sm:h-[500px] md:h-[550px] lg:h-[550px]">

      {/* Background Image */}
      <img
        src="/assets/Images/aboutpage/hero_bg.png"
        alt="Swach Ahaar restaurant"
        className="absolute -inset-0 h-full w-full object-cover object-[center_65%]"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#321307]/95 via-[#54200D]/75 to-transparent" />

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-[1450px] px-5 sm:px-8 md:px-10 lg:px-14 xl:px-16 2xl:px-20">

        <div className="max-w-[680px]">

          <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.25em] text-[#E7B94F] sm:mb-5 sm:text-xs sm:tracking-[0.35em] md:text-sm">
            Discover Swach Ahaar
          </p>

          <h1 className="font-hero text-[38px] font-bold leading-[1.12] text-[#FFF3DC] min-[400px]:text-[44px] sm:text-5xl md:text-6xl lg:text-7xl xl:text-[76px] 2xl:text-[82px]">
            Our Story,
            <span className="block text-[#E7B94F]">
              Our Passion
            </span>
          </h1>

          <p className="mt-5 max-w-[520px] text-sm leading-7 text-white/85 sm:mt-6 sm:text-base sm:leading-8 md:text-lg">
            A celebration of authentic Indian flavours, timeless recipes
            and the joy of bringing people together.
          </p>

          <a
            href="#our-story"
            className="mt-7 inline-flex items-center gap-2 rounded-sm bg-[#E7B94F] px-5 py-3 text-xs font-bold text-[#062B18] transition duration-300 hover:bg-[#FFF3DC] sm:mt-8 sm:gap-3 sm:px-7 sm:py-4 sm:text-sm"
          >
            Discover Our Story →
          </a>

        </div>
      </div>
    </section>
  );
}
