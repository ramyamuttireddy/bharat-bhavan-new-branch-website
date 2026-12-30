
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
    <section className="relative isolate overflow-hidden bg-[#EFE2C8] px-6 py-20 md:px-12 md:py-24">

      {/* Background Image */}
      <div
        className="absolute inset-0 -z-20 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('/assets/Images/aboutpage/about-bg.png')",
        }}
      />

      {/* Background Overlay */}
      <div className="absolute inset-0 -z-10 bg-[#FFF8E9]/65" />

      {/* Decorative Circles */}
      <div className="pointer-events-none absolute -left-32 top-10 -z-10 h-72 w-72 rounded-full border border-[#A13D12]/10" />

      <div className="pointer-events-none absolute -right-32 bottom-0 -z-10 h-80 w-80 rounded-full border border-[#A13D12]/10" />

      <div className="relative z-10 mx-auto max-w-[1250px]">

        {/* Section Heading */}
        <div className="mb-14 text-center">

          <p className="mb-4 text-xs font-bold uppercase tracking-[0.4em] text-[#A13D12]">
            The Bharat Bhavan Experience
          </p>

          <h2 className="font-hero text-4xl font-bold text-[#062B18] md:text-5xl">
            What Makes Us Special?
          </h2>

          <div className="mx-auto mt-6 h-[2px] w-20 bg-[#A13D12]" />

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-[#062B18]/80">
            Great food, genuine hospitality and a passion for
            bringing authentic Indian cuisine to your table.
          </p>

        </div>

        {/* Highlight Cards */}
        <div className="grid gap-6 md:grid-cols-3">

          {highlights.map((item) => (
            <div
              key={item.number}
              className="group border border-[#A13D12]/20 bg-[#FFF9ED]/95 p-9 shadow-md backdrop-blur-sm transition-all duration-500 hover:-translate-y-2 hover:border-[#A13D12]/50 hover:shadow-xl"
            >

              {/* Number & Icon */}
              <div className="flex items-center justify-between">

                <span className="font-hero text-5xl text-[#A13D12]/30">
                  {item.number}
                </span>

                <span className="flex h-14 w-14 items-center justify-center rounded-full border border-[#A13D12]/30 bg-[#F8F0DF] text-2xl text-[#A13D12] transition-all duration-500 group-hover:border-[#A13D12] group-hover:bg-[#A13D12] group-hover:text-[#FFF3DC]">
                  {item.icon}
                </span>

              </div>

              {/* Card Content */}
              <h3 className="mt-8 font-hero text-2xl font-bold text-[#A13D12]">
                {item.title}
              </h3>

              <p className="mt-4 text-sm leading-7 text-[#062B18]/75">
                {item.description}
              </p>

              {/* Bottom Line */}
              <div className="mt-7 h-[2px] w-12 bg-[#E7B94F] transition-all duration-500 group-hover:w-full" />

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}
