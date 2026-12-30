
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function CateringSection() {
  return (
    <section className="relative isolate flex min-h-[330px] w-full items-center justify-center overflow-hidden border-y border-[#E7B94F]/50 bg-[#062B18] px-5 py-16 text-center sm:min-h-[360px] sm:px-10 lg:min-h-[390px] lg:py-20">

      {/* BACKGROUND IMAGE */}
      <div
        className="absolute inset-0 -z-20 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('/assets/Images/HomePage/cater-bg.png')",
        }}
      />

      {/* DARK GREEN OVERLAY */}
      <div className="absolute inset-0 -z-10 bg-[#062B18]/55" />

      {/* TOP AND BOTTOM BORDER */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-[#E7B94F]/60" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] bg-[#E7B94F]/60" />

      {/* CONTENT */}
      <div className="relative mx-auto w-full max-w-[850px]">

        <p className="mb-4 font-nav text-[11px] font-bold uppercase tracking-[4px] text-[#E7B94F] sm:text-xs">
          Special Moments · Special Flavours
        </p>

        <h2 className="font-hero text-4xl font-semibold leading-tight text-[#FFF3DC] sm:text-5xl lg:text-[58px]">
          Dine
          <span className="px-2 text-[#E7B94F]">·</span>
          Celebrate
          <span className="px-2 text-[#E7B94F]">·</span>
          Cater
        </h2>

        <p className="mx-auto mt-4 max-w-[580px] font-nav text-[13px] leading-7 text-[#E7DCC4] sm:text-[14px]">
          Make every occasion special with delicious food and
          memorable dining experiences at Bharat Bhavan.
        </p>

        <Link
          to="/contact"
          className="mt-7 inline-flex items-center gap-3 rounded-full bg-[#C65319] px-8 py-3.5 font-nav text-[13px] font-bold text-white shadow-lg transition-all duration-500 hover:-translate-y-1 hover:bg-[#E66A24] sm:text-sm"
        >
          Plan Your Event
          <ArrowRight
            size={18}
            className="transition-transform duration-300 group-hover:translate-x-1"
          />
        </Link>

      </div>
    </section>
  );
}
