
import {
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

export default function FeaturesSection() {
  return (
    <section className="relative w-full overflow-hidden bg-[#F8F0DF] py-12 sm:py-14 lg:py-16">
      <div className="mx-auto grid max-w-[1450px] grid-cols-2 px-5 sm:px-8 lg:grid-cols-4 lg:px-12">

        {features.map((item, index) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className={`group relative flex flex-col items-center justify-center px-3 py-7 text-center transition-all duration-500 hover:-translate-y-2 sm:px-6 lg:py-5 ${
                index < 2 ? "border-b border-[#DCCBAA] lg:border-b-0" : ""
              } ${
                index % 2 === 0
                  ? "border-r border-[#DCCBAA] lg:border-r"
                  : "lg:border-r lg:border-[#DCCBAA]"
              } ${index === 3 ? "lg:border-r-0" : ""}`}
            >
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-[#C65319]/25 bg-[#F1E4CC] transition-all duration-500 group-hover:border-[#C65319] group-hover:bg-[#C65319]">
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
    </section>
  );
}
