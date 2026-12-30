
const highlights = [
  {
    number: "01",
    icon: "✦",
    title: "Authentic Recipes",
    description:
      "Traditional Indian recipes prepared with rich flavours and carefully selected spices.",
  },
  {
    number: "02",
    icon: "❖",
    title: "Quality Ingredients",
    description:
      "Fresh ingredients and thoughtful preparation in every dish we serve.",
  },
  {
    number: "03",
    icon: "♡",
    title: "Warm Hospitality",
    description:
      "A welcoming atmosphere where families and friends can enjoy memorable moments.",
  },
];

export default function AboutHighlights() {
  return (
    <section className="relative isolate overflow-hidden bg-[#EFE2C8] px-4 py-14 min-[400px]:px-5 sm:px-8 sm:py-16 md:px-10 md:py-20 lg:px-12 lg:py-24 xl:px-16">

      {/* Background Image */}
      <div
        className="pointer-events-none absolute inset-0 -z-20 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('/assets/Images/aboutpage/about-bg.png')",
        }}
      />

      {/* Background Overlay */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[#FFF8E9]/75 sm:bg-[#FFF8E9]/65" />

      {/* Decorative Circles */}
      <div className="pointer-events-none absolute -left-24 top-8 -z-10 h-40 w-40 rounded-full border border-[#A13D12]/10 sm:-left-32 sm:h-60 sm:w-60 lg:h-72 lg:w-72" />

      <div className="pointer-events-none absolute -right-24 bottom-0 -z-10 h-48 w-48 rounded-full border border-[#A13D12]/10 sm:-right-32 sm:h-64 sm:w-64 lg:h-80 lg:w-80" />

      <div className="relative z-10 mx-auto w-full max-w-[1250px]">

        {/* Section Heading */}
        <div className="mb-9 text-center sm:mb-11 md:mb-14">

          <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.22em] text-[#A13D12] min-[400px]:text-[11px] sm:mb-4 sm:text-xs sm:tracking-[0.35em] md:text-sm">
            The Swach Ahaar Experience
          </p>

          <h2 className="font-hero text-[30px] font-bold leading-tight text-[#062B18] min-[400px]:text-3xl sm:text-4xl md:text-5xl lg:text-[52px]">
            What Makes Us Special?
          </h2>

          <div className="mx-auto mt-4 h-[2px] w-14 bg-[#A13D12] sm:mt-5 sm:w-16 md:mt-6 md:w-20" />

          <p className="mx-auto mt-4 max-w-[620px] px-2 text-sm leading-7 text-[#062B18]/80 sm:mt-5 sm:text-base md:mt-6 md:text-[17px]">
            Great food, genuine hospitality and a passion for
            bringing authentic Indian cuisine to your table.
          </p>

        </div>

        {/* Highlight Cards */}
        <div className="grid grid-cols-1 gap-5 min-[600px]:grid-cols-2 min-[600px]:gap-6 lg:grid-cols-3 lg:gap-7 xl:gap-8">

          {highlights.map((item) => (
            <div
              key={item.number}
              className="group flex h-full flex-col border border-[#A13D12]/20 bg-[#FFF9ED]/95 p-6 shadow-md backdrop-blur-sm transition-all duration-500 hover:-translate-y-2 hover:border-[#A13D12]/50 hover:shadow-xl sm:p-7 md:p-8 lg:p-7 xl:p-9"
            >

              {/* Number & Icon */}
              <div className="flex items-center justify-between">

                <span className="font-hero text-4xl text-[#A13D12]/30 sm:text-5xl">
                  {item.number}
                </span>

                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#A13D12]/30 bg-[#F8F0DF] text-xl text-[#A13D12] transition-all duration-500 group-hover:border-[#A13D12] group-hover:bg-[#A13D12] group-hover:text-[#FFF3DC] sm:h-12 sm:w-12 sm:text-2xl md:h-14 md:w-14">
                  {item.icon}
                </span>

              </div>

              {/* Card Content */}
              <h3 className="mt-6 font-hero text-xl font-bold leading-snug text-[#A13D12] sm:mt-7 sm:text-2xl">
                {item.title}
              </h3>

              <p className="mt-3 flex-grow text-sm leading-7 text-[#062B18]/75 sm:mt-4 sm:text-[15px]">
                {item.description}
              </p>

              {/* Bottom Line */}
              <div className="mt-6 h-[2px] w-12 bg-[#E7B94F] transition-all duration-500 group-hover:w-full sm:mt-7" />

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}
