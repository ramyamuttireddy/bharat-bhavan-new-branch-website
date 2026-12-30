
import { useState } from "react";
import { motion } from "framer-motion";
import Reveal from "../components/Animations/Reveal";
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

const categories = [
  "All",
  "Food",
  "Ambience",
  "Events",
  "Specials",
];

// Only heading changes when category is selected
const categoryTitles = {
  All: "Moments Worth Remembering",
  Food: "Our Food Stories",
  Ambience: "Our Dining Experience",
  Events: "Special Moments",
  Specials: "Our Special Creations",
};

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState("All");

  // Filter gallery images
  const filteredItems =
    activeCategory === "All"
      ? galleryItems
      : galleryItems.filter(
          (item) => item.category === activeCategory
        );

  // Dynamic heading
  const currentTitle =
    categoryTitles[activeCategory] || categoryTitles.All;

  return (
    <main className="min-h-screen bg-[#F8F0DF]">

      {/* GALLERY HERO */}
      <GalleryHero />

      {/* GALLERY SECTION */}
      <section
        className="relative overflow-hidden bg-[#F8F0DF] px-4 py-14 sm:px-6 sm:py-16 md:px-10 lg:px-12 lg:py-24"
        style={{
          backgroundImage:
            "url('/assets/Images/Gallery/gallery-bg.png')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* Background Overlay */}
        <div className="pointer-events-none absolute inset-0 bg-[#FFF9ED]/75" />

        <div className="relative z-10 mx-auto max-w-[1350px]">

          {/* SECTION HEADING */}
          <div className="mb-10 px-2 text-center sm:mb-12 lg:mb-14">

            <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.3em] text-[#A13D12] sm:mb-4 sm:text-[11px] sm:tracking-[0.4em]">
              A Taste of Swach Ahaar
            </p>

            {/* Only this heading changes */}
            <h2
              key={activeCategory}
              className="font-hero text-3xl font-bold leading-tight text-[#062B18] sm:text-4xl md:text-5xl lg:text-6xl"
            >
              {currentTitle}
            </h2>

            <div className="mx-auto mt-5 h-[2px] w-16 bg-[#E7B94F] sm:mt-6 sm:w-20" />

            <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#062B18]/70 sm:mt-6 sm:text-base">
              From our signature flavours to the warmth of our
              dining spaces, explore the Swach Ahaar experience.
            </p>

          </div>

          {/* CATEGORY FILTERS */}
          <div className="mb-10 sm:mb-12 lg:mb-14">
            <div className="flex items-center justify-start gap-2 overflow-x-auto px-1 py-2 sm:flex-wrap sm:justify-center sm:gap-3">

              {categories.map((category) => {
                const isActive = activeCategory === category;

                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveCategory(category)}
                    aria-pressed={isActive}
                    className={`shrink-0 rounded-full border px-5 py-2.5 text-[10px] font-bold uppercase tracking-wider transition-all duration-300 sm:min-w-[100px] sm:px-6 sm:py-3 sm:text-xs ${
                      isActive
                        ? "border-[#A13D12] bg-[#A13D12] text-white shadow-lg"
                        : "border-[#A13D12]/20 bg-[#FFF9ED] text-[#062B18] hover:border-[#A13D12] hover:bg-[#E7B94F] hover:text-[#062B18]"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}

            </div>
          </div>

          {/* GALLERY GRID */}
          {filteredItems.length > 0 ? (
            <div
              key={activeCategory}
              className="columns-1 gap-4 sm:columns-2 sm:gap-5 lg:columns-3"
            >
              {filteredItems.map((item) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{ duration: 0.45, ease: "easeOut" }}
                  className="group relative mb-4 break-inside-avoid overflow-hidden rounded-xl border border-[#A13D12]/10 bg-[#FFF9ED] shadow-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-xl sm:mb-5"
                >
                  <div
                    className={`relative overflow-hidden ${
                      item.size === "large"
                        ? "h-[300px] sm:h-[350px] lg:h-[400px]"
                        : "h-[240px] sm:h-[270px] lg:h-[290px]"
                    }`}
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />

                    {/* Image Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#062B18]/90 via-transparent to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-100" />

                    {/* Image Content */}
                    <div className="absolute bottom-0 left-0 w-full p-4 sm:p-5">

                      <p className="mb-2 text-[9px] font-bold uppercase tracking-[0.2em] text-[#E7B94F] sm:text-[10px] sm:tracking-[0.25em]">
                        {item.category}
                      </p>

                      <h3 className="font-hero text-lg font-bold text-white sm:text-xl md:text-2xl">
                        {item.title}
                      </h3>

                      <div className="mt-3 h-[2px] w-10 bg-[#E7B94F] transition-all duration-500 group-hover:w-20" />

                    </div>

                    {/* Arrow */}
                    <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full border border-white/50 bg-[#062B18]/50 text-sm text-white backdrop-blur-sm sm:right-4 sm:top-4 sm:h-9 sm:w-9">
                      ↗
                    </span>

                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="py-14 text-center sm:py-16">

              <p className="font-hero text-xl font-bold text-[#062B18] sm:text-2xl">
                No gallery images found.
              </p>

              <button
                type="button"
                onClick={() => setActiveCategory("All")}
                className="mt-5 rounded-full bg-[#A13D12] px-6 py-3 text-xs font-bold text-white transition hover:bg-[#70270D]"
              >
                View All Images
              </button>

            </div>
          )}

          {/* BOTTOM SECTION */}
          <div className="mt-14 border-y border-[#A13D12]/15 py-10 text-center sm:mt-16 sm:py-12 lg:mt-20">

            <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#A13D12] sm:text-[11px] sm:tracking-[0.4em]">
              The Swach Ahaar Experience
            </p>

            <h2 className="mt-4 font-hero text-2xl font-bold leading-tight text-[#062B18] sm:text-3xl md:text-4xl lg:text-5xl">
              Good Food. Great Moments.
            </h2>

            <div className="mx-auto mt-5 h-[2px] w-16 bg-[#E7B94F] sm:mt-6" />

          </div>

        </div>
      </section>
    </main>
  );
}
