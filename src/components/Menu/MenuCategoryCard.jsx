
import { ArrowRight } from "lucide-react";

export default function MenuCategoryCard({ item }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E9DDC7] bg-[#FFF9EF] shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
      <div className="relative h-48 overflow-hidden sm:h-52 lg:h-56">
        <img
          src={item.image}
          alt={item.title}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="mb-2 font-hero text-xl font-bold text-[#062B18] sm:text-2xl">
          {item.title}
        </h3>

        <p className="mb-5 flex-1 text-sm leading-6 text-[#68746A]">
          {item.description}
        </p>

        {item.link && (
          <a
            href={item.link}
            className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-[#A13D12] transition-all duration-300 hover:gap-3"
          >
            Explore More
            <ArrowRight size={17} />
          </a>
        )}
      </div>
    </article>
  );
}
