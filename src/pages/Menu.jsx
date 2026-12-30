
import { useState } from "react";

import MenuHero from "../components/Menu/MenuHero";
import MenuCategoryTabs from "../components/Menu/MenuCategoryTabs";
import MenuCategoryCard from "../components/Menu/MenuCategoryCard";

import menuData from "../data/menuData";

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredCards =
    activeCategory === "All"
      ? menuData
      : menuData.filter(
          (item) => item.category === activeCategory
        );

  return (
    <main className="min-h-screen bg-[#F8F0DF]">

      {/* =================================
          MENU HERO SECTION
      ================================= */}
      <MenuHero />

      {/* =================================
          MENU CATEGORY TABS
      ================================= */}
      <MenuCategoryTabs
        activeCategory={activeCategory}
        setActiveCategory={setActiveCategory}
      />

      {/* =================================
          MENU SPECIALITIES SECTION
      ================================= */}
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

          {/* SECTION HEADING */}
          <div className="mb-14 text-center">

            <p className="mb-4 text-[11px] font-bold uppercase tracking-[0.4em] text-[#A13D12] md:text-xs">
              Explore Our Delicacies
            </p>

            <h2 className="font-hero text-4xl font-bold leading-tight text-[#062B18] md:text-5xl lg:text-6xl">
              Our{" "}
              <span className="text-[#A13D12]">
                Specialities
              </span>
            </h2>

            <div className="mx-auto mt-6 flex items-center justify-center gap-3">
              <span className="h-[1px] w-12 bg-[#D4A94E]" />
              <span className="text-xl text-[#A13D12]">✦</span>
              <span className="h-[1px] w-12 bg-[#D4A94E]" />
            </div>

            <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#062B18]/75 md:text-base">
              Discover our carefully crafted selection of
              authentic Indian specialities and signature dishes.
            </p>

          </div>

          {/* MENU CATEGORY CARDS */}
          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">

            {filteredCards.map((item) => (
              <MenuCategoryCard
                key={item.title}
                item={item}
              />
            ))}

          </div>

          {/* EMPTY STATE */}
          {filteredCards.length === 0 && (
            <div className="py-16 text-center">
              <p className="font-hero text-2xl text-[#062B18]">
                No categories found.
              </p>
            </div>
          )}

        </div>
      </section>

    </main>
  );
}
