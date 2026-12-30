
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
    <section className="bg-[#F8F0DF] px-5 py-16 sm:px-10 lg:py-24">
      <div className="mx-auto max-w-[1350px]">

        {/* SECTION HEADING */}
        <div className="mb-12 text-center">
          <p className="mb-3 font-nav text-xs font-bold uppercase tracking-[3px] text-[#A13D12]">
            Handpicked Favourites
          </p>

          <h2 className="font-hero text-4xl font-semibold text-[#17351F] sm:text-5xl">
            Our Signatures
          </h2>

          <div className="mx-auto mt-5 h-[2px] w-16 bg-[#C65319]" />

          <p className="mx-auto mt-5 max-w-xl font-nav text-sm leading-7 text-[#746957]">
            Discover our most loved dishes, prepared with authentic
            spices and unforgettable flavours.
          </p>
        </div>

        {/* DISH CARDS */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {dishes.map((dish) => (
            <Link
              to="/menu"
              key={dish.name}
              className="group overflow-hidden rounded-xl border border-[#E5D8C0] bg-[#FFF9EC] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="h-[230px] overflow-hidden">
                <img
                  src={dish.image}
                  alt={dish.name}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              <div className="flex items-center justify-between gap-2 px-4 py-4">
                <div>
                  <p className="mb-1 font-nav text-[10px] font-semibold uppercase tracking-wider text-[#A13D12]">
                    {dish.category}
                  </p>

                  <h3 className="font-hero text-lg font-semibold text-[#17351F]">
                    {dish.name}
                  </h3>
                </div>

                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#A13D12] text-white transition-colors duration-300 group-hover:bg-[#062B18]">
                  <ArrowRight size={17} />
                </span>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            to="/menu"
            className="inline-flex items-center gap-3 rounded-full border border-[#A13D12] px-8 py-3.5 font-nav text-sm font-semibold text-[#A13D12] transition-colors duration-300 hover:bg-[#A13D12] hover:text-white"
          >
            Explore Full Menu <ArrowRight size={17} />
          </Link>
        </div>
      </div>
    </section>
  );
}
