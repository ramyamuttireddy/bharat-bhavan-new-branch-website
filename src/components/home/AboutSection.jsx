import { Link } from "react-router-dom";
import { ArrowRight, CookingPot, Flame, Soup, Drumstick } from "lucide-react";

const features = [
  {
    icon: CookingPot,
    title: "Biryani",
    subtitle: "Specials",
    description: "Authentic Dum Biryani",
  },
  {
    icon: Flame,
    title: "Tandoori",
    subtitle: "& Grill",
    description: "Freshly Grilled Delights",
  },
  {
    icon: Soup,
    title: "Rich",
    subtitle: "Curries",
    description: "Traditional Indian Flavors",
  },
  {
    icon: Drumstick,
    title: "Kebabs",
    subtitle: "& Starters",
    description: "Delicious Appetizers",
  },
];

export default function AboutSection() {
  return (
    <section
      className="relative isolate w-full overflow-hidden bg-[#F8F0DF]
      px-4 py-10
      min-[380px]:px-5 min-[380px]:py-12
      sm:px-8 sm:py-14
      md:px-10 md:py-16
      lg:px-12 lg:py-20
      xl:px-16 xl:py-24"
    >
      {/* BACKGROUND IMAGE */}

      <div
        className="pointer-events-none absolute inset-0 z-0 bg-cover bg-center bg-no-repeat opacity-30"
        style={{
          backgroundImage: "url('/assets/Images/HomePage/about-bg.png')",
        }}
      />

      {/* LIGHT OVERLAY */}

      <div className="pointer-events-none absolute inset-0 z-0 bg-[#F8F0DF]/20" />

      {/* FEATURES SECTION */}

      <div className="relative z-10 mx-auto w-full max-w-[1350px]">
        <div className="grid grid-cols-2 lg:grid-cols-4">
          {features.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className={`group relative flex min-w-0 flex-col items-center justify-center text-center
                  px-2 py-6
                  min-[380px]:px-3 min-[380px]:py-7
                  sm:px-5 sm:py-8
                  md:px-6 md:py-9
                  lg:px-4 lg:py-5
                  xl:px-6 xl:py-6
                  2xl:px-8 2xl:py-7
                  transition-all duration-500 hover:-translate-y-1

                  ${index < 2 ? "border-b border-[#DCCBAA] lg:border-b-0" : ""}

                  ${index % 2 === 0 ? "border-r border-[#DCCBAA]" : ""}

                  ${
                    index !== 3
                      ? "lg:border-r lg:border-[#DCCBAA]"
                      : "lg:border-r-0"
                  }`}
              >
                {/* ICON */}

                <div
                  className="mb-3 flex h-10 w-10 items-center justify-center rounded-full border border-[#C65319]/25 bg-[#F1E4CC]/90 transition-all duration-500 group-hover:border-[#C65319] group-hover:bg-[#C65319]
                  min-[380px]:h-11 min-[380px]:w-11
                  sm:mb-4 sm:h-12 sm:w-12
                  md:h-14 md:w-14
                  lg:mb-3 lg:h-12 lg:w-12
                  xl:mb-4 xl:h-14 xl:w-14
                  2xl:h-16 2xl:w-16"
                >
                  <Icon
                    size={27}
                    strokeWidth={1.5}
                    className="h-5 w-5 text-[#9A3A16] transition-colors duration-500 group-hover:text-white
                      sm:h-6 sm:w-6
                      2xl:h-7 2xl:w-7"
                  />
                </div>

                {/* TITLE */}

                <h3
                  className="font-hero text-[17px] font-semibold leading-[1.2] text-[#173B25]
                  min-[380px]:text-[19px]
                  sm:text-[21px]
                  md:text-[23px]
                  lg:text-[21px]
                  xl:text-[23px]
                  2xl:text-[25px]"
                >
                  {item.title}
                  <br />
                  {item.subtitle}
                </h3>

                {/* DESCRIPTION */}

                <p
                  className="mt-2 max-w-full font-nav text-[9px] font-medium leading-relaxed tracking-wide text-[#806B50]
                  min-[380px]:text-[10px]
                  sm:text-[11px]
                  md:text-[12px]
                  lg:text-[10px]
                  xl:text-[11px]
                  2xl:text-[12px]"
                >
                  {item.description}
                </p>

                {/* DECORATIVE LINE */}

                <span
                  className="mt-3 h-[2px] w-6 bg-[#C65319] transition-all duration-500 group-hover:w-12
                  sm:mt-4 sm:w-8
                  xl:group-hover:w-16"
                />
              </div>
            );
          })}
        </div>
      </div>

      {/* DIVIDER */}

      <div
        className="relative z-10 mx-auto mt-9 w-full max-w-[1350px] border-t border-[#DCCBAA]
        sm:mt-12
        md:mt-14
        lg:mt-16
        xl:mt-20"
      />

      {/* ABOUT CONTENT */}

      <div
        className="relative z-10 mx-auto mt-10 grid w-full max-w-[1350px] grid-cols-1 items-center gap-10
        sm:mt-12 sm:gap-12
        md:mt-14
        lg:mt-16 lg:grid-cols-2 lg:gap-12
        xl:mt-20 xl:gap-16
        2xl:gap-20"
      >
        {/* FOOD IMAGE */}

        <div className="relative mx-2 min-w-0 sm:mx-3 lg:mx-0">
          {/* IMAGE BACKGROUND FRAME */}

          <div
            className="absolute -bottom-2 -left-2 h-full w-full rounded-xl bg-[#174526]
            sm:-bottom-3 sm:-left-3 sm:rounded-2xl
            lg:-bottom-4 lg:-left-4
            xl:-bottom-5 xl:-left-5"
          />

          {/* MAIN IMAGE */}

          <img
            src="/assets/Images/HomePage/about_food.png"
            alt="Swach Ahaar signature Indian non-veg dish"
            loading="lazy"
            className="relative h-[230px] w-full rounded-xl object-cover shadow-xl
              min-[380px]:h-[260px]
              sm:h-[350px] sm:rounded-2xl
              md:h-[400px]
              lg:h-[360px]
              xl:h-[420px]
              2xl:h-[470px]"
          />

          {/* IMAGE LABEL */}

          <div
            className="absolute bottom-3 left-3 rounded-lg bg-[#062B18] px-3 py-2 text-[#FFF3DC] shadow-lg
            sm:bottom-5 sm:left-5 sm:px-5 sm:py-3"
          >
            <p
              className="font-hero text-base font-semibold
              sm:text-xl"
            >
              Swach Ahaar
            </p>

            <p
              className="mt-1 font-nav text-[8px] tracking-[1.5px] text-[#E7B94F]
              sm:text-[10px] sm:tracking-widest"
            >
              AUTHENTIC INDIAN FLAVOURS
            </p>
          </div>
        </div>

        {/* ABOUT TEXT */}

        <div className="relative z-10 min-w-0 pt-2 lg:pt-0">
          {/* SUB HEADING */}

          <p
            className="mb-3 font-nav text-[10px] font-bold uppercase tracking-[2px] text-[#A13D12]
            sm:mb-4 sm:text-xs sm:tracking-[3px]"
          >
            Discover Our Story
          </p>

          {/* MAIN HEADING */}

          <h2
            className="font-hero text-[32px] font-semibold leading-[1.12] tracking-tight text-[#17351F]
            min-[380px]:text-[36px]
            sm:text-[42px]
            md:text-[48px]
            lg:text-[43px]
            xl:text-[50px]
            2xl:text-[56px]"
          >
            A True Celebration
            <br />
            of Indian <span className="italic text-[#A13D12]">Non-Veg</span>
            <br />
            Cuisine
          </h2>

          {/* DECORATIVE LINE */}

          <div
            className="my-4 h-[2px] w-12 bg-[#C65319]
            sm:my-5 sm:w-16
            lg:my-6"
          />

          {/* DESCRIPTION 1 */}

          <p
            className="max-w-[540px] font-nav text-[13px] leading-[1.9] text-[#625747]
            sm:text-[14px] sm:leading-[2]
            xl:text-[15px]"
          >
            Welcome to Swach Ahaar, where authentic Indian flavours meet
            traditional cooking. We bring you a delicious selection of
            non-vegetarian dishes prepared with aromatic spices, quality
            ingredients and passion.
          </p>

          {/* DESCRIPTION 2 */}

          <p
            className="mt-3 max-w-[540px] font-nav text-[13px] leading-[1.9] text-[#625747]
            sm:mt-4 sm:text-[14px] sm:leading-[2]
            xl:text-[15px]"
          >
            From flavourful biryanis to smoky tandoori specials and rich
            traditional curries, every dish is crafted to make your dining
            experience memorable.
          </p>

          {/* ABOUT BUTTON */}

          <Link
            to="/about"
            className="mt-6 inline-flex min-h-[44px] items-center justify-center gap-3 rounded-full bg-[#A13D12] px-6 py-3 font-nav text-[12px] font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#062B18]
              sm:mt-7 sm:min-h-[48px] sm:px-7 sm:text-[13px]
              lg:mt-8
              xl:px-8 xl:text-sm"
          >
            About Us
            <ArrowRight size={17} />
          </Link>
        </div>
      </div>
    </section>
  );
}
