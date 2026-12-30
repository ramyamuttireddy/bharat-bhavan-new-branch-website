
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
    <section className="bg-[#F8F0DF] px-5 pb-5 pt-8 md:px-10">

      <div className="mx-auto max-w-[1300px]">

        <div className="flex gap-2 overflow-x-auto rounded-full border border-[#D8BE91]/50 bg-[#FFF8E9] p-3 shadow-md md:justify-between md:gap-3">

          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`shrink-0 rounded-full px-5 py-3 text-sm font-semibold transition-all duration-300 md:px-7 ${
                activeCategory === category
                  ? "bg-[#A13D12] text-white shadow-md"
                  : "text-[#062B18] hover:bg-[#EEDFC4] hover:text-[#A13D12]"
              }`}
            >
              {category}
            </button>
          ))}

        </div>

      </div>
    </section>
  );
}
