
export default function AboutStory() {
  return (
    <section
      id="our-story"
      className="overflow-hidden bg-[#F8F0DF] px-4 py-14 min-[400px]:px-5 sm:px-8 sm:py-16 md:px-10 md:py-20 lg:px-12 lg:py-24 xl:px-16 2xl:py-28"
    >
      <div className="mx-auto grid w-full max-w-[1350px] grid-cols-1 items-center gap-12 sm:gap-14 lg:grid-cols-2 lg:gap-12 xl:gap-16 2xl:gap-20">

        {/* FOOD IMAGE */}
        <div className="relative mx-2 mb-5 sm:mx-3 sm:mb-6 lg:mx-0 lg:mb-0">

          {/* Decorative Border */}
          <div className="absolute -left-2 -top-2 h-full w-full border border-[#A13D12]/30 sm:-left-4 sm:-top-4 md:-left-5 md:-top-5 lg:-left-6 lg:-top-6" />

          {/* Main Image */}
          <img
            src="/assets/Images/aboutpage/about.png"
            alt="Traditional Indian food served at Swach Ahaar"
            className="relative h-[260px] w-full object-cover object-center min-[400px]:h-[290px] sm:h-[360px] md:h-[420px] lg:h-[440px] xl:h-[500px] 2xl:h-[540px]"
          />

          {/* Image Badge */}
          <div className="absolute -bottom-5 -right-2 bg-[#A13D12] px-5 py-3 text-center text-[#FFF3DC] shadow-xl min-[400px]:-right-3 sm:-bottom-6 sm:-right-5 sm:px-6 sm:py-4 md:-right-6 md:px-7 md:py-5 lg:-right-5 xl:-right-7">

            <p className="font-hero text-2xl font-bold sm:text-3xl">
              100%
            </p>

            <p className="mt-1 text-[9px] uppercase tracking-[0.15em] sm:text-xs sm:tracking-widest">
              Indian Flavours
            </p>

          </div>
        </div>

        {/* STORY CONTENT */}
        <div className="pt-4 sm:pt-5 lg:pt-0">

          <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.25em] text-[#A13D12] sm:mb-4 sm:text-xs sm:tracking-[0.35em] md:text-sm">
            About Swach Ahaar
          </p>

          <h2 className="font-hero text-[32px] font-bold leading-[1.15] text-[#062B18] min-[400px]:text-4xl sm:text-5xl lg:text-[42px] xl:text-5xl 2xl:text-[54px]">
            Tradition, Flavor
            <span className="block text-[#A13D12]">
              &amp; Hospitality
            </span>
          </h2>

          <div className="my-5 h-[2px] w-16 bg-[#E7B94F] sm:my-6 sm:w-20 md:my-7" />

          <p className="text-sm leading-7 text-[#4D5148] sm:text-base sm:leading-8">
            Swach Ahaar is a celebration of India's rich
            culinary heritage. We bring together traditional
            recipes, authentic spices and the wonderful flavours
            of Indian cuisine.
          </p>

          <p className="mt-4 text-sm leading-7 text-[#4D5148] sm:mt-5 sm:text-base sm:leading-8">
            From aromatic biryanis and flavourful curries to
            delicious tandoori specialities, every dish is
            prepared with care and passion. Our goal is to
            create memorable dining experiences for families,
            friends and every food lover.
          </p>

          <a
            href="/menu"
            className="mt-7 inline-flex items-center gap-2 border-b-2 border-[#A13D12] pb-2 text-xs font-bold uppercase tracking-wider text-[#A13D12] transition-all duration-300 hover:gap-4 sm:mt-9 sm:gap-3 sm:text-sm"
          >
            Explore Our Menu
            <span aria-hidden="true">→</span>
          </a>

        </div>

      </div>
    </section>
  );
}
