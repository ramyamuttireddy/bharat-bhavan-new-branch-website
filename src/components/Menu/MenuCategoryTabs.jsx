
const categories = [
  "All",
  "Starters",
  "Tandoor & Grill",
  "Curries",
  "Biryani",
  "Breads",
  "Rice",
  "Combos",
];

export default function MenuCategoryTabs({
  activeCategory,
  setActiveCategory,
}) {
  return (
    <section className="w-full bg-[#F8F0DF] px-3 py-6 sm:px-6 sm:py-7 lg:py-8">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-center gap-2 overflow-x-auto rounded-full border border-[#E8DCC3] bg-[#FFF9EB] p-2 shadow-md sm:justify-between sm:gap-3">
          {categories.map((category) => {
            const isActive = activeCategory === category;

            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`shrink-0 rounded-full px-5 py-3 text-xs font-medium transition-all duration-300 sm:px-6 sm:text-sm lg:px-7 ${
                  isActive
                    ? "bg-[#A13D12] text-[#FFF8E9] shadow-md"
                    : "bg-transparent text-[#062B18] hover:bg-[#EEDFC4] hover:text-[#A13D12]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
