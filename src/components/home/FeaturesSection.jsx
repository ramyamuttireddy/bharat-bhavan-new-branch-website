import { CookingPot, Flame, Soup, Drumstick } from "lucide-react";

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

export default function FeaturesSection() {
  return (
    <section
      className="relative w-full overflow-hidden bg-[#F8F0DF]
      py-7
      min-[380px]:py-9
      sm:py-10
      md:py-12
      lg:py-14
      xl:py-16
      2xl:py-[72px]"
    >
      <div
        className="mx-auto grid w-full max-w-[1350px] grid-cols-2 px-4
        min-[380px]:px-5
        sm:px-8
        md:px-10
        lg:grid-cols-4 lg:px-12
        xl:px-16
        2xl:max-w-[1450px] 2xl:px-20"
      >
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
                className="mb-3 flex h-10 w-10 items-center justify-center rounded-full border border-[#C65319]/25 bg-[#F1E4CC] transition-all duration-500 group-hover:border-[#C65319] group-hover:bg-[#C65319]
                min-[380px]:mb-4 min-[380px]:h-11 min-[380px]:w-11
                sm:h-12 sm:w-12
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
                    lg:h-6 lg:w-6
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
                className="mt-2 max-w-full font-nav text-[9px] font-medium leading-relaxed tracking-[0.2px] text-[#806B50]
                min-[380px]:text-[10px]
                sm:text-[11px]
                md:text-[12px]
                lg:text-[10px]
                xl:text-[11px]
                2xl:text-[12px]"
              >
                {item.description}
              </p>

              {/* BOTTOM DECORATION */}

              <span
                className="mt-3 h-[2px] w-6 bg-[#C65319] transition-all duration-500 group-hover:w-12
                sm:mt-4 sm:w-8 sm:group-hover:w-14
                lg:mt-3
                xl:mt-4 xl:group-hover:w-16"
              />
            </div>
          );
        })}
      </div>
    </section>
  );
}
