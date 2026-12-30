
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Flower2,
} from "lucide-react";

const slides = [
  {
    eyebrow: "Rich Flavors · Traditional Recipes",
    title: "Authentic",
    secondLine: "Indian",
    highlight: "Non-Veg",
    lastLine: "Dining",
    description:
      "Experience the rich taste of authentic Indian non-vegetarian cuisine, crafted with traditional spices and love.",
    image: "/assets/Images/HomePage/hero_bg.png",
  },
  {
    eyebrow: "Freshly Prepared · Traditional Taste",
    title: "Taste The",
    secondLine: "Royal",
    highlight: "Biryani",
    lastLine: "Experience",
    description:
      "Discover aromatic dum biryanis layered with fragrant basmati rice, authentic spices and perfectly cooked chicken.",
    image: "/assets/Images/HomePage/hero_biryani.png",
  },
  {
    eyebrow: "Smoky Flavors · Perfectly Grilled",
    title: "Flame",
    secondLine: "Grilled",
    highlight: "Tandoori",
    lastLine: "Delights",
    description:
      "Enjoy juicy tandoori chicken, marinated with signature Indian spices and grilled to perfection.",
    image: "/assets/Images/HomePage/hero_tandoori.png",
  },
  {
    eyebrow: "Traditional Spices · Unforgettable Taste",
    title: "A World Of",
    secondLine: "Rich",
    highlight: "Curries",
    lastLine: "Awaits",
    description:
      "Savor delicious Indian curries prepared with rich gravies, authentic masalas and carefully selected ingredients.",
    image: "/assets/Images/HomePage/hero_curry.png",
  },
];

export default function HeroSection() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const changeSlide = (index) => {
    setActiveSlide(index);
  };

  const nextSlide = () => {
    setActiveSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setActiveSlide(
      (prev) => (prev - 1 + slides.length) % slides.length
    );
  };

  // Slow automatic slider - every 9 seconds
  useEffect(() => {
    if (isPaused) return;

    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 9000);

    return () => clearInterval(timer);
  }, [isPaused]);

  const currentSlide = slides[activeSlide];

  return (
    <section
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative isolate min-h-[720px] w-full overflow-hidden bg-[#321407] sm:min-h-[780px] lg:min-h-[850px]"
    >
      {/* BACKGROUND IMAGE */}
      <div className="absolute inset-0 z-0">
        {slides.map((slide, index) => (
          <div
            key={slide.image}
            className={`hero-bg-image ${
              activeSlide === index ? "hero-bg-active" : ""
            }`}
            style={{
              backgroundImage: `url("${slide.image}")`,
            }}
          />
        ))}
      </div>

      {/* DARK OVERLAY */}
      <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-r from-[#321407]/85 via-[#4B1C09]/50 to-[#321407]/10" />

      <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-[#1C0B04]/50 via-transparent to-transparent" />

      {/* CONTENT */}
      <div className="relative z-20 mx-auto flex min-h-[720px] w-full max-w-[1450px] items-center px-7 py-20 sm:min-h-[780px] sm:px-10 lg:min-h-[850px] lg:px-12">
        <div
          key={activeSlide}
          className="hero-text-content w-full max-w-[680px] text-[#FFF3E2]"
        >
          {/* EYEBROW */}
          <p className="hero-fade-item hero-delay-1 mb-9 font-nav text-[12px] font-semibold uppercase leading-[2] tracking-[3px] text-[#F0C46B] sm:text-[13px] lg:text-[14px]">
            {currentSlide.eyebrow}
          </p>

          {/* HEADING */}
          <h1 className="hero-fade-item hero-delay-2 font-hero text-[58px] font-semibold leading-[1.02] tracking-[-1.5px] sm:text-[76px] lg:text-[96px] lg:leading-[0.98] lg:tracking-[-2px]">
            {currentSlide.title}
            <br />
            {currentSlide.secondLine}
            <br />

            <span className="text-[#F0BC4D]">
              {currentSlide.highlight}
            </span>

            <br />
            {currentSlide.lastLine}

            <Flower2
              className="ml-3 inline-block align-middle text-[#E8B84D]"
              size={38}
              strokeWidth={1.5}
            />
          </h1>

          {/* DESCRIPTION */}
          <p className="hero-fade-item hero-delay-3 mt-9 max-w-[480px] font-nav text-[14px] leading-[2] text-[#FFF0DC] sm:text-[15px] lg:text-[16px]">
            {currentSlide.description}
          </p>

          {/* BUTTONS */}
          <div className="hero-fade-item hero-delay-4 mt-11 flex flex-wrap items-center gap-5">
            <Link
              to="/menu"
              className="inline-flex items-center gap-3 rounded-full bg-[#C65319] px-9 py-4 font-nav text-[14px] font-semibold text-white shadow-lg transition-all duration-500 hover:-translate-y-1 hover:bg-[#E66A24] sm:text-[15px]"
            >
              View Menu
              <ArrowRight size={19} />
            </Link>

            <Link
              to="/contact"
              className="inline-flex items-center gap-3 rounded-full border border-[#FFF0DC] px-9 py-4 font-nav text-[14px] font-semibold text-white transition-all duration-500 hover:bg-[#FFF0DC] hover:text-[#8F2D0B]"
            >
              Reserve a Table
            </Link>
          </div>
        </div>
      </div>

      {/* PREVIOUS BUTTON */}
      <button
        type="button"
        onClick={prevSlide}
        aria-label="Previous slide"
        className="hero-arrow absolute left-4 top-1/2 z-30 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/40 bg-black/25 text-white backdrop-blur-sm sm:left-7"
      >
        <ChevronLeft size={24} />
      </button>

      {/* NEXT BUTTON */}
      <button
        type="button"
        onClick={nextSlide}
        aria-label="Next slide"
        className="hero-arrow absolute right-4 top-1/2 z-30 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/40 bg-black/25 text-white backdrop-blur-sm sm:right-7"
      >
        <ChevronRight size={24} />
      </button>

      {/* SLIDER DOTS */}
      <div className="absolute bottom-8 left-1/2 z-30 flex -translate-x-1/2 items-center gap-3">
        {slides.map((slide, index) => (
          <button
            key={slide.image}
            type="button"
            onClick={() => changeSlide(index)}
            aria-label={`Go to slide ${index + 1}`}
            aria-current={activeSlide === index ? "true" : undefined}
            className={`h-2.5 rounded-full border border-[#FFF1D8] transition-all duration-700 ${
              activeSlide === index
                ? "w-9 bg-[#FFF1D8]"
                : "w-2.5 bg-transparent hover:bg-white/60"
            }`}
          />
        ))}
      </div>

      {/* SLIDE NUMBER */}
      <div className="absolute bottom-7 right-8 z-30 hidden items-center gap-2 font-nav text-xs text-white/80 sm:flex">
        <span className="text-[#F0BC4D]">
          0{activeSlide + 1}
        </span>
        <span>/</span>
        <span>04</span>
      </div>

      {/* SLOW PROFESSIONAL ANIMATION */}
      <style>{`
        /* Background image smooth transition */

        .hero-bg-image {
          position: absolute;
          inset: 0;
          background-size: cover;
          background-position: center;
          background-repeat: no-repeat;

          opacity: 0;
          transform: scale(1.08);

          transition:
            opacity 3s cubic-bezier(0.22, 1, 0.36, 1),
            transform 9s cubic-bezier(0.22, 1, 0.36, 1);

          will-change: opacity, transform;
        }

        .hero-bg-active {
          opacity: 1;
          transform: scale(1);
        }

        /* Smooth text entrance */

        .hero-text-content {
          animation: heroContentFade 2s ease both;
        }

        .hero-fade-item {
          opacity: 0;
          animation: heroItemFade 1.8s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }

        .hero-delay-1 {
          animation-delay: 0.3s;
        }

        .hero-delay-2 {
          animation-delay: 0.6s;
        }

        .hero-delay-3 {
          animation-delay: 0.9s;
        }

        .hero-delay-4 {
          animation-delay: 1.2s;
        }

        @keyframes heroContentFade {
          from {
            opacity: 0.5;
          }

          to {
            opacity: 1;
          }
        }

        @keyframes heroItemFade {
          from {
            opacity: 0;
            transform: translateY(25px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* Navigation arrow hover */

        .hero-arrow {
          transition:
            background-color 0.5s ease,
            border-color 0.5s ease,
            transform 0.5s ease;
        }

        .hero-arrow:hover {
          background-color: #C65319;
          border-color: #E7B94F;
          transform: translateY(-50%) scale(1.06);
        }

        /* Accessibility */

        @media (prefers-reduced-motion: reduce) {
          .hero-bg-image,
          .hero-text-content,
          .hero-fade-item {
            animation: none !important;
            transition: none !important;
            opacity: 1;
            transform: none;
          }
        }
      `}</style>
    </section>
  );
}
