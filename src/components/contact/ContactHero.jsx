
export default function ContactHero() {
  return (
    <section className="relative flex min-h-[380px] items-center overflow-hidden bg-[#70270D] sm:min-h-[440px] md:min-h-[500px] lg:min-h-[550px]">

      {/* Background Image */}
      <img
        src="/assets/Images/Gallery/restaurant-interior.jpg"
        alt="Bharat Bhavan restaurant interior"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#70270D]/95 via-[#70270D]/80 to-[#70270D]/25 md:via-[#70270D]/70 md:to-transparent" />

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-[1450px] px-5 py-16 sm:px-8 sm:py-20 md:px-12 lg:px-16 lg:py-24">

        <p className="mb-4 font-nav text-[10px] font-bold uppercase tracking-[0.25em] text-[#E7B94F] sm:mb-5 sm:text-xs sm:tracking-[0.4em]">
          We'd Love to Hear From You
        </p>

        <h1 className="font-hero text-4xl font-bold leading-tight text-[#FFF3DC] sm:text-5xl md:text-7xl lg:text-8xl">
          Contact Us
        </h1>

        <p className="mt-4 max-w-xl font-nav text-sm leading-7 text-white/90 sm:mt-5 sm:text-base sm:leading-8 md:text-xl">
          Have a question, planning a celebration, or need
          catering? We're always happy to help.
        </p>

        <div className="mt-6 h-[2px] w-16 bg-[#E7B94F] sm:mt-7 sm:w-20" />

      </div>
    </section>
  );
}
