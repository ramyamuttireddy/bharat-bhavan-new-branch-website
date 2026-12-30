
import { Link } from "react-router-dom";
import {
  ArrowRight,
  CalendarDays,
  UtensilsCrossed,
} from "lucide-react";

export default function CateringSection() {
  return (
    <section className="relative isolate w-full overflow-hidden bg-[#062B18] px-5 py-16 sm:px-8 md:py-20 lg:px-14 xl:py-24">

      {/* Decorative Background */}
      <div className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-br from-[#0B3A23] via-[#062B18] to-[#041E11]" />

      {/* Decorative Border */}
      <div className="pointer-events-none absolute inset-3 z-[2] border border-[#E7B94F]/30 sm:inset-5" />

      {/* Main Content */}
      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">

        {/* Left Content */}
        <div className="text-center lg:text-left">

          <div className="mb-5 inline-flex items-center gap-3">
            <span className="h-px w-9 bg-[#E7B94F]" />

            <p className="font-nav text-[10px] font-bold uppercase tracking-[3px] text-[#E7B94F] sm:text-xs">
              Bharat Bhavan Catering
            </p>

            <span className="h-px w-9 bg-[#E7B94F] lg:hidden" />
          </div>

          <h2 className="font-hero text-4xl font-semibold leading-tight text-[#FFF3DC] sm:text-5xl md:text-6xl lg:text-7xl">
            Every Occasion
            <br />
            <span className="italic text-[#E7B94F]">
              Deserves a Feast.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-xl font-nav text-sm leading-7 text-[#FFF3DC]/90 sm:text-base lg:mx-0">
            From family gatherings to grand celebrations, make
            every moment memorable with authentic Indian flavours
            and exceptional catering from Bharat Bhavan.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4 lg:justify-start">

            <Link
              to="/contact"
              className="group inline-flex min-h-12 items-center justify-center gap-3 bg-[#C65319] px-7 py-3.5 font-nav text-sm font-bold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-[#E66A24]"
            >
              Explore Catering

              <ArrowRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>

            <span className="font-nav text-xs font-medium tracking-wide text-[#E7B94F]">
              Made with tradition & love
            </span>

          </div>
        </div>

        {/* Right Highlight Card */}
        <div className="mx-auto w-full max-w-md lg:ml-auto">

          <div className="border border-[#E7B94F]/50 bg-[#F8F0DF]/95 p-7 shadow-2xl backdrop-blur-sm sm:p-9">

            <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-full bg-[#062B18] text-[#E7B94F]">
              <UtensilsCrossed size={23} />
            </div>

            <p className="font-nav text-[10px] font-bold uppercase tracking-[3px] text-[#A13D12]">
              Celebrate Together
            </p>

            <h3 className="mt-3 font-hero text-3xl font-semibold leading-tight text-[#062B18] sm:text-4xl">
              Good Food.
              <br />
              Great Memories.
            </h3>

            <div className="my-6 h-px w-full bg-[#062B18]/15" />

            <div className="flex items-start gap-3">

              <CalendarDays
                size={20}
                className="mt-1 shrink-0 text-[#A13D12]"
              />

              <div>
                <p className="font-nav text-sm font-bold text-[#062B18]">
                  Planning an Event?
                </p>

                <p className="mt-1 font-nav text-xs leading-6 text-[#062B18]/70">
                  Let us make your next celebration delicious and memorable.
                </p>
              </div>

            </div>

            <Link
              to="/contact"
              className="group mt-7 flex w-full items-center justify-between border-b-2 border-[#A13D12] pb-3 font-nav text-sm font-bold text-[#A13D12] transition-colors duration-300 hover:text-[#C65319]"
            >
              Get in Touch

              <ArrowRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>

          </div>
        </div>

      </div>
    </section>
  );
}
