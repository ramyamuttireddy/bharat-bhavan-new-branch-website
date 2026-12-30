
export default function GalleryHero() {
  return (
    <section className="relative flex h-[550px] items-center overflow-hidden bg-[#70270D]">

      <img
        src="/assets/Images/Gallery/gallery-hero.jpg"
        alt="Bharat Bhavan restaurant"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />

      <div className="absolute inset-0 bg-gradient-to-r from-[#70270D]/95 via-[#70270D]/75 to-transparent" />

      <div className="relative z-10 mx-auto w-full max-w-[1450px] px-6 md:px-12 lg:px-16">

        <p className="mb-5 text-xs font-bold uppercase tracking-[0.4em] text-[#E7B94F]">
          Our Gallery
        </p>

        <h1 className="font-hero text-6xl font-bold text-[#FFF3DC] md:text-8xl">
          A Visual Feast
        </h1>

        <p className="mt-5 max-w-xl text-base leading-8 text-white/90 md:text-xl">
          Take a glimpse into our food, ambience and the
          Bharat Bhavan experience.
        </p>

        <div className="mt-7 h-[2px] w-20 bg-[#E7B94F]" />

      </div>
    </section>
  );
}
