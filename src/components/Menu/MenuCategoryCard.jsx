
import { ArrowRight } from "lucide-react";

export default function MenuCategoryCard({ item }) {
  return (
    <a
      href={item.link}
      className="group overflow-hidden rounded-2xl border border-[#A13D12]/20 bg-[#FFF8E9] shadow-sm transition-all duration-500 hover:-translate-y-2 hover:border-[#A13D12]/50 hover:shadow-xl"
    >

      {/* Image */}
      <div className="relative h-[220px] overflow-hidden md:h-[240px]">

        <img
          src={item.image}
          alt={item.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-[#062B18]/30 to-transparent opacity-0 transition duration-500 group-hover:opacity-100" />

      </div>

      {/* Content */}
      <div className="flex items-center justify-between gap-3 px-6 py-5">

        <div>
          <h3 className="font-hero text-2xl font-bold text-[#062B18] transition-colors duration-300 group-hover:text-[#A13D12]">
            {item.title}
          </h3>

          <p className="mt-1 text-xs text-[#062B18]/60">
            {item.description}
          </p>
        </div>

        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#A13D12] text-white transition-all duration-300 group-hover:translate-x-1 group-hover:bg-[#062B18]">
          <ArrowRight size={19} />
        </span>

      </div>
    </a>
  );
}
