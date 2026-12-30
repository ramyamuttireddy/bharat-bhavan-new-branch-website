
export default function GalleryHero() {
  return (
    <section className="relative flex min-h-[360px] items-center overflow-hidden bg-[#70270D] sm:min-h-[430px] lg:min-h-[550px]">

      <img
        src="/assets/Images/Gallery/gallery-hero.jpg"
        alt="Swach Ahaar restaurant"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />

      <div className="absolute inset-0 bg-gradient-to-r from-[#70270D]/95 via-[#70270D]/75 to-[#70270D]/20" />

      <div className="relative z-10 mx-auto w-full max-w-[1450px] px-5 py-16 sm:px-8 md:px-12 lg:px-16">

        <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.3em] text-[#E7B94F] sm:mb-5 sm:text-xs sm:tracking-[0.4em]">
          Our Gallery
        </p>

        <h1 className="max-w-4xl font-hero text-4xl font-bold leading-tight text-[#FFF3DC] sm:text-5xl md:text-7xl lg:text-8xl">
          A Visual Feast
        </h1>

        <p className="mt-4 max-w-xl text-sm leading-7 text-white/90 sm:mt-5 sm:text-base sm:leading-8 md:text-xl">
          Take a glimpse into our food, ambience and the
          Swach Ahaar experience.
        </p>

        <div className="mt-6 h-[2px] w-16 bg-[#E7B94F] sm:mt-7 sm:w-20" />

      </div>
    </section>
  );
}
