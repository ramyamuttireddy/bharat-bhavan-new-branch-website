
import { useState } from "react";
import Reveal from "../components/Animations/Reveal";

import MenuHero from "../components/Menu/MenuHero";
import MenuCategoryTabs from "../components/Menu/MenuCategoryTabs";
import MenuCategoryCard from "../components/Menu/MenuCategoryCard";

import menuData from "../data/menuData";

const categoryContent = {
  All: {
    eyebrow: "Explore Our Delicacies",
    first: "Our",
    highlight: "Specialities",
    description:
      "Discover our carefully crafted selection of authentic Indian specialities and signature dishes.",
  },

  Starters: {
    eyebrow: "A Perfect Beginning",
    first: "Our",
    highlight: "Starters",
    description:
      "Discover our delicious starters, freshly prepared with authentic Indian flavours.",
  },

  "Tandoor & Grill": {
    eyebrow: "Fresh From Our Tandoor",
    first: "Tandoor &",
    highlight: "Grill",
    description:
      "Explore our delicious tandoori and grilled specialities, prepared with authentic Indian spices.",
  },

  Curries: {
    eyebrow: "Rich & Flavourful",
    first: "Our",
    highlight: "Curries",
    description:
      "Enjoy our selection of traditional Indian curries with rich gravies and aromatic spices.",
  },

  Biryani: {
    eyebrow: "Aromatic & Delicious",
    first: "Signature",
    highlight: "Biryanis",
    description:
      "Experience the authentic taste of aromatic biryanis prepared with fragrant rice and spices.",
  },

  Breads: {
    eyebrow: "Freshly Prepared",
    first: "Indian",
    highlight: "Breads",
    description:
      "Enjoy freshly prepared Indian breads, perfect to complement your favourite dishes.",
  },

  Rice: {
    eyebrow: "Rice Specialities",
    first: "Our",
    highlight: "Rice Dishes",
    description:
      "Discover our delicious selection of flavourful and aromatic rice specialities.",
  },

  Combos: {
    eyebrow: "A Complete Meal",
    first: "Special",
    highlight: "Combos",
    description:
      "Enjoy our specially curated meal combinations for a satisfying dining experience.",
  },
};

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState("All");

  const currentContent =
    categoryContent[activeCategory] || categoryContent.All;

  const filteredCards =
    activeCategory === "All"
      ? menuData
      : menuData.filter(
          (item) => item.category === activeCategory
        );

  return (
    <main className="min-h-screen bg-[#F8F0DF]">

      {/* MENU HERO SECTION */}
      <MenuHero />

      {/* MENU CATEGORY TABS */}
      <MenuCategoryTabs
        activeCategory={activeCategory}
        setActiveCategory={setActiveCategory}
      />

      {/* MENU SPECIALITIES SECTION */}
      <section
        className="relative isolate overflow-hidden bg-[#F8F0DF] bg-cover bg-center px-5 pb-24 pt-16 md:px-10 md:pb-28 md:pt-20"
        style={{
          backgroundImage:
            "url('/assets/Images/Menu/menu-section-bg.png')",
        }}
      >

        {/* Light Overlay */}
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[#FFFDF8]/30" />

        {/* Decorative Shapes */}
        <div className="pointer-events-none absolute -left-28 top-40 -z-10 h-72 w-72 rounded-full border border-[#A13D12]/10" />

        <div className="pointer-events-none absolute -right-28 bottom-20 -z-10 h-80 w-80 rounded-full border border-[#A13D12]/10" />

        <div className="relative z-10 mx-auto max-w-[1300px]">

          {/* DYNAMIC SECTION HEADING */}
          <div
            key={activeCategory}
            className="mb-14 text-center animate-[fadeIn_0.4s_ease-in-out]"
          >

            <p className="mb-4 text-[11px] font-bold uppercase tracking-[0.4em] text-[#A13D12] md:text-xs">
              {currentContent.eyebrow}
            </p>

            <h2 className="font-hero text-4xl font-bold leading-tight text-[#062B18] md:text-5xl lg:text-6xl">
              {currentContent.first}{" "}
              <span className="text-[#A13D12]">
                {currentContent.highlight}
              </span>
            </h2>

            <div className="mx-auto mt-6 flex items-center justify-center gap-3">
              <span className="h-[1px] w-12 bg-[#D4A94E]" />
              <span className="text-xl text-[#A13D12]">✦</span>
              <span className="h-[1px] w-12 bg-[#D4A94E]" />
            </div>

            <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#062B18]/75 md:text-base">
              {currentContent.description}
            </p>

          </div>

          {/* MENU CATEGORY CARDS */}
          {filteredCards.length > 0 ? (
            <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">

              {filteredCards.map((item, index) => (
                <Reveal key={item.id || item.title} delay={Math.min(index * 0.06, 0.24)}>
                  <MenuCategoryCard item={item} />
                </Reveal>
              ))}

            </div>
          ) : (
            /* EMPTY STATE */
            <div className="py-16 text-center">
              <p className="font-hero text-2xl text-[#062B18]">
                No dishes available in this category.
              </p>
            </div>
          )}

        </div>
      </section>

    </main>
  );
}
