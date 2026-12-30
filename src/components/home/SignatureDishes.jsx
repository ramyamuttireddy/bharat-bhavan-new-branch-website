import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const dishes = [
  {
    name: "Chicken Biryani",
    image: "/assets/Images/HomePage/chicken_biryani.png",
    category: "Biryani Specials",
  },
  {
    name: "Tandoori Chicken",
    image: "/assets/Images/HomePage/tandoori_chicken.png",
    category: "Tandoor & Grill",
  },
  {
    name: "Mutton Curry",
    image: "/assets/Images/HomePage/mutton_curry.png",
    category: "Traditional Curries",
  },
  {
    name: "Chicken Kebab",
    image: "/assets/Images/HomePage/chicken_kebab.png",
    category: "Chef's Specials",
  },
];

export default function SignatureDishes() {
  return (
    <section
      className="w-full overflow-hidden bg-[#F8F0DF]
      px-4 py-12
      min-[380px]:px-5 min-[380px]:py-14
      sm:px-8 sm:py-16
      md:px-10 md:py-18
      lg:px-12 lg:py-20
      xl:px-16 xl:py-24
      2xl:py-28"
    >
      <div className="mx-auto w-full max-w-[1350px]">
        {/* SECTION HEADING */}

        <div
          className="mb-9 text-center
          sm:mb-10
          md:mb-12
          xl:mb-14"
        >
          <p
            className="mb-3 font-nav text-[10px] font-bold uppercase tracking-[2px] text-[#A13D12]
            sm:text-xs sm:tracking-[3px]"
          >
            Handpicked Favourites
          </p>

          <h2
            className="font-hero text-[32px] font-semibold leading-tight text-[#17351F]
            min-[380px]:text-[36px]
            sm:text-4xl
            md:text-5xl
            lg:text-[46px]
            xl:text-[50px]"
          >
            Our Signatures
          </h2>

          <div
            className="mx-auto mt-4 h-[2px] w-12 bg-[#C65319]
            sm:mt-5 sm:w-16"
          />

          <p
            className="mx-auto mt-4 max-w-[520px] font-nav text-[12px] leading-7 text-[#746957]
            sm:mt-5 sm:text-sm"
          >
            Discover our most loved dishes, prepared with authentic spices and
            unforgettable flavours.
          </p>
        </div>

        {/* DISH CARDS */}

        <div
          className="grid grid-cols-1 gap-5
          min-[480px]:grid-cols-2
          sm:gap-6
          lg:grid-cols-4
          lg:gap-5
          xl:gap-6
          2xl:gap-7"
        >
          {dishes.map((dish) => (
            <Link
              to="/menu"
              key={dish.name}
              className="group flex min-w-0 flex-col overflow-hidden rounded-xl border border-[#E5D8C0] bg-[#FFF9EC] shadow-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-xl
              focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A13D12]"
            >
              {/* FOOD IMAGE */}

              <div
                className="relative h-[210px] w-full overflow-hidden
                min-[480px]:h-[190px]
                sm:h-[220px]
                md:h-[240px]
                lg:h-[190px]
                xl:h-[215px]
                2xl:h-[240px]"
              >
                <img
                  src={dish.image}
                  alt={dish.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />

                {/* IMAGE OVERLAY */}

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1C0B04]/20 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              </div>

              {/* CARD CONTENT */}

              <div
                className="flex min-h-[86px] items-center justify-between gap-2 px-3 py-4
                sm:px-4
                xl:min-h-[94px]"
              >
                <div className="min-w-0">
                  <p
                    className="mb-1 font-nav text-[8px] font-semibold uppercase tracking-[1px] text-[#A13D12]
                    sm:text-[9px]
                    xl:text-[10px]"
                  >
                    {dish.category}
                  </p>

                  <h3
                    className="font-hero text-[15px] font-semibold leading-tight text-[#17351F]
                    sm:text-base
                    xl:text-lg"
                  >
                    {dish.name}
                  </h3>
                </div>

                {/* ARROW */}

                <span
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#A13D12] text-white transition-all duration-300 group-hover:bg-[#062B18]
                  sm:h-9 sm:w-9"
                >
                  <ArrowRight size={17} />
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* EXPLORE MENU BUTTON */}

        <div
          className="mt-9 text-center
          sm:mt-10
          md:mt-12"
        >
          <Link
            to="/menu"
            className="inline-flex min-h-[44px] items-center justify-center gap-3 rounded-full border border-[#A13D12] px-6 py-3 font-nav text-[12px] font-semibold text-[#A13D12] transition-all duration-300 hover:-translate-y-1 hover:bg-[#A13D12] hover:text-white
            sm:min-h-12 sm:px-8 sm:text-sm"
          >
            Explore Full Menu
            <ArrowRight size={17} />
          </Link>
        </div>
      </div>
    </section>
  );
}
