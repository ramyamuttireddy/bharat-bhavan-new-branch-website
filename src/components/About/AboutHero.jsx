export default function AboutHero() {
  return (
    <section className="relative flex h-[550px] items-center overflow-hidden bg-[#A13D12]">

      <img
        src="/assets/Images/aboutpage/hero_bg.png"
        alt="Bharat Bhavan restaurant"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />

      <div className="absolute inset-0 bg-gradient-to-r from-[#321307]/95 via-[#54200D]/75 to-transparent" />

      <div className="relative z-10 mx-auto w-full max-w-[1450px] px-6 md:px-12 lg:px-16">

        <p className="mb-5 text-xs font-bold uppercase tracking-[0.4em] text-[#E7B94F]">
          Discover Bharat Bhavan
        </p>

        <h1 className="max-w-2xl font-hero text-5xl font-bold leading-tight text-[#FFF3DC] md:text-7xl">
          Our Story,
          <span className="block text-[#E7B94F]">
            Our Passion
          </span>
        </h1>

        <p className="mt-6 max-w-xl text-base leading-8 text-white/85 md:text-lg">
          A celebration of authentic Indian flavours, timeless recipes
          and the joy of bringing people together.
        </p>

        <a
          href="#our-story"
          className="mt-9 inline-flex items-center gap-3 rounded-sm bg-[#E7B94F] px-7 py-4 text-sm font-bold text-[#062B18] transition hover:bg-[#FFF3DC]"
        >
          Discover Our Story →
        </a>

      </div>
    </section>
  );
}