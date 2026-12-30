import { Link } from "react-router-dom";
import { ArrowRight, CalendarDays, UtensilsCrossed } from "lucide-react";

export default function CateringSection() {
  return (
    <section
      className="relative isolate w-full overflow-hidden bg-[#062B18]
      px-4 py-12
      min-[380px]:px-5 min-[380px]:py-14
      sm:px-8 sm:py-16
      md:px-10 md:py-18
      lg:px-12 lg:py-20
      xl:px-16 xl:py-24
      2xl:py-28"
    >
      {/* BACKGROUND GRADIENT */}

      <div className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-br from-[#0B3A23] via-[#062B18] to-[#041E11]" />

      {/* DECORATIVE BORDER */}

      <div
        className="pointer-events-none absolute inset-2 z-[2] border border-[#E7B94F]/30
        min-[380px]:inset-3
        sm:inset-4
        lg:inset-5
        xl:inset-6"
      />

      {/* MAIN CONTENT */}

      <div
        className="relative z-10 mx-auto grid w-full max-w-[1350px]
        grid-cols-1 items-center gap-9
        sm:gap-11
        md:gap-12
        lg:grid-cols-[1.15fr_0.85fr] lg:gap-10
        xl:grid-cols-[1.2fr_0.8fr] xl:gap-16
        2xl:gap-20"
      >
        {/* LEFT CONTENT */}

        <div className="min-w-0 text-center lg:text-left">
          {/* EYEBROW */}

          <div
            className="mb-4 inline-flex items-center gap-2
            sm:mb-5 sm:gap-3"
          >
            <span className="h-px w-6 bg-[#E7B94F] sm:w-9" />

            <p
              className="font-nav text-[9px] font-bold uppercase tracking-[2px] text-[#E7B94F]
              min-[380px]:text-[10px]
              sm:text-xs sm:tracking-[3px]"
            >
              Swach Ahaar Catering
            </p>

            <span className="h-px w-6 bg-[#E7B94F] sm:w-9 lg:hidden" />
          </div>

          {/* MAIN HEADING */}

          <h2
            className="font-hero text-[34px] font-semibold leading-[1.13] tracking-tight text-[#FFF3DC]
            min-[380px]:text-[38px]
            sm:text-[46px]
            md:text-[52px]
            lg:text-[43px]
            xl:text-[50px]
            2xl:text-[58px]"
          >
            Every Occasion
            <br />
            <span className="italic text-[#E7B94F]">Deserves a Feast.</span>
          </h2>

          {/* DESCRIPTION */}

          <p
            className="mx-auto mt-5 max-w-[540px] font-nav text-[13px] leading-[1.9] text-[#FFF3DC]/90
            sm:mt-6 sm:text-sm sm:leading-7
            md:text-base
            lg:mx-0 lg:max-w-[500px]
            xl:max-w-[540px]"
          >
            From family gatherings to grand celebrations, make every moment
            memorable with authentic Indian flavours and exceptional catering
            from Swach Ahaar.
          </p>

          {/* ACTION BUTTONS */}

          <div
            className="mt-7 flex flex-col items-center justify-center gap-4
            min-[420px]:flex-row min-[420px]:flex-wrap
            sm:mt-8
            lg:justify-start"
          >
            <Link
              to="/contact"
              className="group inline-flex min-h-[46px] w-full items-center justify-center gap-3 bg-[#C65319] px-6 py-3 font-nav text-[12px] font-bold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-[#E66A24]
              min-[420px]:w-auto
              sm:min-h-12 sm:px-7 sm:text-sm"
            >
              Explore Catering
              <ArrowRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>

            <span
              className="font-nav text-[10px] font-medium tracking-wide text-[#E7B94F]
              sm:text-xs"
            >
              Made with tradition & love
            </span>
          </div>
        </div>

        {/* RIGHT HIGHLIGHT CARD */}

        <div
          className="mx-auto w-full max-w-[390px]
          sm:max-w-[440px]
          lg:ml-auto lg:max-w-[390px]
          xl:max-w-[420px]
          2xl:max-w-[460px]"
        >
          <div
            className="border border-[#E7B94F]/50 bg-[#F8F0DF]/95 p-5 shadow-2xl backdrop-blur-sm
            min-[380px]:p-6
            sm:p-8
            lg:p-7
            xl:p-8
            2xl:p-10"
          >
            {/* CARD ICON */}

            <div
              className="mb-5 flex h-11 w-11 items-center justify-center rounded-full bg-[#062B18] text-[#E7B94F]
              sm:mb-6 sm:h-12 sm:w-12"
            >
              <UtensilsCrossed size={23} strokeWidth={1.6} />
            </div>

            {/* CARD SUBTITLE */}

            <p
              className="font-nav text-[9px] font-bold uppercase tracking-[2px] text-[#A13D12]
              sm:text-[10px] sm:tracking-[3px]"
            >
              Celebrate Together
            </p>

            {/* CARD HEADING */}

            <h3
              className="mt-3 font-hero text-[27px] font-semibold leading-[1.15] text-[#062B18]
              min-[380px]:text-[30px]
              sm:text-4xl
              lg:text-[32px]
              xl:text-[35px]
              2xl:text-[38px]"
            >
              Good Food.
              <br />
              Great Memories.
            </h3>

            {/* DIVIDER */}

            <div className="my-5 h-px w-full bg-[#062B18]/15 sm:my-6" />

            {/* EVENT INFORMATION */}

            <div className="flex items-start gap-3">
              <CalendarDays
                size={20}
                className="mt-1 shrink-0 text-[#A13D12]"
              />

              <div className="min-w-0">
                <p className="font-nav text-[13px] font-bold text-[#062B18] sm:text-sm">
                  Planning an Event?
                </p>

                <p
                  className="mt-1 font-nav text-[11px] leading-[1.8] text-[#062B18]/70
                  sm:text-xs sm:leading-6"
                >
                  Let us make your next celebration delicious and memorable.
                </p>
              </div>
            </div>

            {/* CONTACT LINK */}

            <Link
              to="/contact"
              className="group mt-6 flex w-full items-center justify-between gap-3 border-b-2 border-[#A13D12] pb-3 font-nav text-[12px] font-bold text-[#A13D12] transition-colors duration-300 hover:text-[#C65319]
              sm:mt-7 sm:text-sm"
            >
              Get in Touch
              <ArrowRight
                size={18}
                className="shrink-0 transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
