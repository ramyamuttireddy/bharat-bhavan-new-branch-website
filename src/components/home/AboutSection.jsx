
import { Link } from "react-router-dom";
import {
  ArrowRight,
  CookingPot,
  Flame,
  Soup,
  Drumstick,
} from "lucide-react";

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
    <section className="relative isolate overflow-hidden bg-[#F8F0DF] px-5 py-16 sm:px-10 lg:py-24">

      {/* BACKGROUND IMAGE */}
      <div
        className="pointer-events-none absolute inset-0 z-0 bg-cover bg-center bg-no-repeat opacity-30"
        style={{
          backgroundImage:
            "url('/assets/Images/HomePage/about-bg.png')",
        }}
      />

      {/* LIGHT OVERLAY - KEEP IMAGE VISIBLE */}
      <div className="pointer-events-none absolute inset-0 z-0 bg-[#F8F0DF]/15" />

      {/* FEATURES SECTION */}
      <div className="relative z-10 mx-auto max-w-[1450px]">
        <div className="grid grid-cols-2 lg:grid-cols-4">

          {features.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className={`group relative flex flex-col items-center justify-center px-3 py-7 text-center transition-all duration-500 hover:-translate-y-2 sm:px-6 lg:py-5 ${
                  index < 2
                    ? "border-b border-[#DCCBAA] lg:border-b-0"
                    : ""
                } ${
                  index % 2 === 0
                    ? "border-r border-[#DCCBAA]"
                    : ""
                } ${
                  index === 1 || index === 2
                    ? "lg:border-r lg:border-[#DCCBAA]"
                    : ""
                }`}
              >
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-[#C65319]/25 bg-[#F1E4CC]/90 transition-all duration-500 group-hover:border-[#C65319] group-hover:bg-[#C65319]">
                  <Icon
                    size={27}
                    strokeWidth={1.5}
                    className="text-[#9A3A16] transition-colors duration-500 group-hover:text-white"
                  />
                </div>

                <h3 className="font-hero text-[21px] font-semibold leading-tight text-[#173B25] sm:text-[24px]">
                  {item.title}
                  <br />
                  {item.subtitle}
                </h3>

                <p className="mt-2 font-nav text-[10px] font-medium tracking-wide text-[#806B50] sm:text-[11px]">
                  {item.description}
                </p>

                <span className="mt-4 h-[2px] w-8 bg-[#C65319] transition-all duration-500 group-hover:w-16" />
              </div>
            );
          })}

        </div>
      </div>

      {/* DIVIDER */}
      <div className="relative z-10 mx-auto mt-12 max-w-[1350px] border-t border-[#DCCBAA] lg:mt-16" />

      {/* ABOUT CONTENT */}
      <div className="relative z-10 mx-auto mt-14 grid max-w-[1350px] items-center gap-12 lg:mt-20 lg:grid-cols-2 lg:gap-20">

        {/* FOOD IMAGE */}
        <div className="relative">
          <div className="absolute -bottom-5 -left-5 h-full w-full rounded-2xl bg-[#174526]" />

          <img
            src="/assets/Images/HomePage/about_food.png"
            alt="Bharat Bhavan signature Indian non-veg dish"
            className="relative h-[350px] w-full rounded-2xl object-cover shadow-xl sm:h-[470px]"
          />

          <div className="absolute bottom-5 left-5 rounded-lg bg-[#062B18] px-5 py-3 text-[#FFF3DC]">
            <p className="font-hero text-xl font-semibold">
              Bharat Bhavan
            </p>

            <p className="font-nav text-[10px] tracking-widest text-[#E7B94F]">
              AUTHENTIC INDIAN FLAVOURS
            </p>
          </div>
        </div>

        {/* ABOUT TEXT */}
        <div className="relative z-10">
          <p className="mb-4 font-nav text-xs font-bold uppercase tracking-[3px] text-[#A13D12]">
            Discover Our Story
          </p>

          <h2 className="font-hero text-4xl font-semibold leading-tight text-[#17351F] sm:text-5xl lg:text-6xl">
            A True Celebration
            <br />
            of Indian{" "}
            <span className="italic text-[#A13D12]">
              Non-Veg
            </span>
            <br />
            Cuisine
          </h2>

          <div className="my-6 h-[2px] w-16 bg-[#C65319]" />

          <p className="max-w-[520px] font-nav text-[15px] leading-8 text-[#625747]">
            Welcome to Bharat Bhavan, where authentic Indian flavours
            meet traditional cooking. We bring you a delicious selection
            of non-vegetarian dishes prepared with aromatic spices,
            quality ingredients and passion.
          </p>

          <p className="mt-4 max-w-[520px] font-nav text-[15px] leading-8 text-[#625747]">
            From flavourful biryanis to smoky tandoori specials and
            rich traditional curries, every dish is crafted to make
            your dining experience memorable.
          </p>

          <Link
            to="/about"
            className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#A13D12] px-7 py-3.5 font-nav text-sm font-semibold text-white transition-colors duration-300 hover:bg-[#062B18]"
          >
            About Us
            <ArrowRight size={17} />
          </Link>
        </div>
      </div>

    </section>
  );
}
