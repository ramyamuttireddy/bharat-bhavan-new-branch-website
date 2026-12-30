
export default function AboutStory() {
  return (
    <section
      id="our-story"
      className="overflow-hidden bg-[#F8F0DF] py-20 md:py-28"
    >
      <div className="mx-auto grid max-w-[1350px] items-center gap-14 px-6 md:px-12 lg:grid-cols-2 lg:gap-20">

        {/* FOOD IMAGE */}
        <div className="relative">
          <div className="absolute -left-4 -top-4 h-full w-full border border-[#A13D12]/30 md:-left-6 md:-top-6" />

          <img
            src="/assets/Images/aboutpage/about.png"
            alt="Traditional Indian food served at Bharat Bhavan"
            className="relative h-[400px] w-full object-cover md:h-[540px]"
          />

          <div className="absolute -bottom-5 -right-4 bg-[#A13D12] px-7 py-5 text-center text-[#FFF3DC] shadow-xl md:-right-8">
            <p className="font-hero text-3xl font-bold">100%</p>
            <p className="mt-1 text-xs uppercase tracking-widest">
              Indian Flavours
            </p>
          </div>
        </div>

        {/* STORY CONTENT */}
        <div className="pt-5 lg:pt-0">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.35em] text-[#A13D12]">
            About Bharat Bhavan
          </p>

          <h2 className="font-hero text-4xl font-bold leading-tight text-[#062B18] md:text-5xl">
            Tradition, Flavor
            <span className="block text-[#A13D12]">
              & Hospitality
            </span>
          </h2>

          <div className="my-7 h-[2px] w-20 bg-[#E7B94F]" />

          <p className="text-base leading-8 text-[#4D5148]">
            Bharat Bhavan is a celebration of India's rich
            culinary heritage. We bring together traditional
            recipes, authentic spices and the wonderful flavours
            of Indian cuisine.
          </p>

          <p className="mt-5 text-base leading-8 text-[#4D5148]">
            From aromatic biryanis and flavourful curries to
            delicious tandoori specialities, every dish is
            prepared with care and passion. Our goal is to
            create memorable dining experiences for families,
            friends and every food lover.
          </p>

          <a
            href="/menu"
            className="mt-9 inline-flex items-center gap-3 border-b-2 border-[#A13D12] pb-2 text-sm font-bold uppercase tracking-wider text-[#A13D12] transition hover:gap-5"
          >
            Explore Our Menu <span>→</span>
          </a>
        </div>

      </div>
    </section>
  );
}
