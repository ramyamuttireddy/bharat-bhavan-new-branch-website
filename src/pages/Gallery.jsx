
import { useState } from "react";
import GalleryHero from "../components/Gallery/GalleryHero";

const galleryItems = [
  {
    image: "/assets/Images/Gallery/chicken-biryani.jpg",
    title: "Chicken Dum Biryani",
    category: "Food",
    size: "large",
  },
  {
    image: "/assets/Images/Gallery/tandoori-chicken.jpg",
    title: "Tandoori Chicken",
    category: "Food",
    size: "normal",
  },
  {
    image: "/assets/Images/Gallery/chicken-curry.jpg",
    title: "Indian Curries",
    category: "Food",
    size: "normal",
  },
  {
    image: "/assets/Images/Gallery/kebab.jpg",
    title: "Signature Kebabs",
    category: "Food",
    size: "normal",
  },
  {
    image: "/assets/Images/Gallery/naan.jpg",
    title: "Fresh Indian Breads",
    category: "Food",
    size: "normal",
  },
  {
    image: "/assets/Images/Gallery/restaurant-interior.jpg",
    title: "Restaurant Interior",
    category: "Ambience",
    size: "large",
  },
  {
    image: "/assets/Images/Gallery/dining-area.jpg",
    title: "Elegant Dining",
    category: "Ambience",
    size: "normal",
  },
  {
    image: "/assets/Images/Gallery/family-dining.jpg",
    title: "Family Dining",
    category: "Ambience",
    size: "normal",
  },
  {
    image: "/assets/Images/Gallery/food-platter.jpg",
    title: "Special Food Platter",
    category: "Specials",
    size: "normal",
  },
  {
    image: "/assets/Images/Gallery/grill-special.jpg",
    title: "Grill Special",
    category: "Specials",
    size: "large",
  },
  {
    image: "/assets/Images/Gallery/celebration.jpg",
    title: "Special Celebrations",
    category: "Events",
    size: "normal",
  },
  {
    image: "/assets/Images/Gallery/dessert.jpg",
    title: "Indian Desserts",
    category: "Specials",
    size: "normal",
  },
];

const categories = ["All", "Food", "Ambience", "Events", "Specials"];

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredItems =
    activeCategory === "All"
      ? galleryItems
      : galleryItems.filter(
          (item) => item.category === activeCategory
        );

  return (
    <main className="min-h-screen bg-[#F8F0DF]">

      <GalleryHero />

      <section
        className="relative overflow-hidden bg-[#F8F0DF] px-5 py-20 md:px-10 lg:py-24"
        style={{
          backgroundImage:
            "url('/assets/Images/Gallery/gallery-bg.png')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="pointer-events-none absolute inset-0 bg-[#FFF9ED]/75" />

        <div className="relative z-10 mx-auto max-w-[1350px]">

          {/* Heading */}
          <div className="mb-12 text-center">
            <p className="mb-4 text-[11px] font-bold uppercase tracking-[0.4em] text-[#A13D12]">
              A Taste of Bharat Bhavan
            </p>

            <h2 className="font-hero text-4xl font-bold text-[#062B18] md:text-6xl">
              Moments Worth
              <span className="block text-[#A13D12]">
                Remembering
              </span>
            </h2>

            <div className="mx-auto mt-6 h-[2px] w-20 bg-[#E7B94F]" />

            <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-[#062B18]/70">
              From our signature flavours to the warmth of our
              dining spaces, explore the Bharat Bhavan experience.
            </p>
          </div>

          {/* Category Filters */}
          <div className="mb-14 flex flex-wrap items-center justify-center gap-3">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`min-w-[90px] rounded-full border px-6 py-3 text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                  activeCategory === category
                    ? "border-[#A13D12] bg-[#A13D12] text-white shadow-lg"
                    : "border-[#A13D12]/20 bg-[#FFF9ED] text-[#062B18] hover:border-[#A13D12] hover:bg-[#E7B94F]"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Masonry Style Gallery */}
          <div className="columns-1 gap-5 sm:columns-2 lg:columns-3">
            {filteredItems.map((item, index) => (
              <div
                key={item.title}
                className="group relative mb-5 break-inside-avoid overflow-hidden rounded-xl border border-[#A13D12]/10 bg-[#FFF9ED] shadow-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-xl"
              >
                <div
                  className={`relative overflow-hidden ${
                    item.size === "large"
                      ? "h-[360px] sm:h-[400px]"
                      : "h-[260px] sm:h-[290px]"
                  }`}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#062B18]/90 via-transparent to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-100" />

                  <div className="absolute bottom-0 left-0 w-full p-5">
                    <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.25em] text-[#E7B94F]">
                      {item.category}
                    </p>

                    <h3 className="font-hero text-xl font-bold text-white md:text-2xl">
                      {item.title}
                    </h3>

                    <div className="mt-3 h-[2px] w-10 bg-[#E7B94F] transition-all duration-500 group-hover:w-20" />
                  </div>

                  <span className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/50 bg-[#062B18]/50 text-sm text-white backdrop-blur-sm">
                    ↗
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Section */}
          <div className="mt-20 border-y border-[#A13D12]/15 py-12 text-center">
            <p className="text-[11px] font-bold uppercase tracking-[0.4em] text-[#A13D12]">
              The Bharat Bhavan Experience
            </p>

            <h2 className="mt-4 font-hero text-3xl font-bold text-[#062B18] md:text-5xl">
              Good Food. Great Moments.
            </h2>

            <div className="mx-auto mt-6 h-[2px] w-16 bg-[#E7B94F]" />
          </div>

        </div>
      </section>
    </main>
  );
}
