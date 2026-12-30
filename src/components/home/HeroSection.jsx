import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronLeft, ChevronRight, Flower2 } from "lucide-react";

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

  const nextSlide = () => {
    setActiveSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setActiveSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const changeSlide = (index) => {
    setActiveSlide(index);
  };

  // Automatic slider - every 9 seconds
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
      className="relative isolate min-h-[650px] w-full overflow-hidden bg-[#321407]
      min-[381px]:min-h-[680px]
      sm:min-h-[620px]
      md:min-h-[650px]
      lg:min-h-[670px]
      xl:min-h-[700px]
      2xl:min-h-[760px]"
    >
      {/* BACKGROUND IMAGES */}

      <div className="absolute inset-0 z-0">
        {slides.map((slide, index) => (
          <div
            key={slide.image}
            className={`absolute inset-0 bg-cover bg-center bg-no-repeat
              transition-[opacity,transform] duration-[3000ms] ease-out
              ${
                activeSlide === index
                  ? "scale-100 opacity-100"
                  : "scale-110 opacity-0"
              }`}
            style={{
              backgroundImage: `url("${slide.image}")`,
              backgroundPosition: "center center",
            }}
          />
        ))}
      </div>

      {/* DARK OVERLAY */}

      <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-r from-[#321407]/90 via-[#4B1C09]/65 to-[#321407]/15" />

      <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-[#1C0B04]/60 via-transparent to-transparent" />

      {/* HERO CONTENT CONTAINER */}

      <div
        className="relative z-20 mx-auto flex min-h-[650px] w-full max-w-[1350px] items-center px-6 py-16
        min-[381px]:min-h-[680px] min-[381px]:px-7
        sm:min-h-[620px] sm:px-10
        md:min-h-[650px] md:px-14
        lg:min-h-[670px] lg:px-16
        xl:min-h-[700px] xl:px-20
        2xl:min-h-[760px] 2xl:max-w-[1450px] 2xl:px-24"
      >
        <div
          key={activeSlide}
          className="hero-text-content w-full max-w-[680px] text-[#FFF3E2] 2xl:max-w-[720px]"
        >
          {/* EYEBROW */}

          <p
            className="hero-fade-item mb-5 font-nav text-[9px] font-semibold uppercase leading-[1.8] tracking-[1.3px] text-[#F0C46B]
            min-[381px]:mb-6 min-[381px]:text-[10px]
            sm:mb-6 sm:text-[11px] sm:tracking-[2px]
            md:text-[12px]
            lg:mb-6 lg:text-[12px] lg:tracking-[2.5px]
            xl:mb-7 xl:text-[13px]
            2xl:mb-8 2xl:text-[14px]"
          >
            {currentSlide.eyebrow}
          </p>

          {/* MAIN HEADING */}

          <h1
            className="hero-fade-item font-hero text-[42px] font-semibold leading-[1.08] tracking-[-0.8px]
            min-[381px]:text-[48px]
            sm:text-[55px] sm:leading-[1.02] sm:tracking-[-1.5px]
            md:text-[62px]
            lg:text-[68px] lg:leading-[1]
            xl:text-[74px] xl:tracking-[-1.5px]
            2xl:text-[82px] 2xl:leading-[1.02]"
          >
            {currentSlide.title}
            <br />

            {currentSlide.secondLine}
            <br />

            <span className="text-[#F0BC4D]">{currentSlide.highlight}</span>

            <br />

            {currentSlide.lastLine}

            <Flower2
              className="ml-1 inline-block h-[21px] w-[21px] align-middle text-[#E8B84D]
                min-[381px]:h-[25px] min-[381px]:w-[25px]
                sm:ml-2 sm:h-[28px] sm:w-[28px]
                md:h-[32px] md:w-[32px]
                lg:h-[34px] lg:w-[34px]
                xl:h-[36px] xl:w-[36px]
                2xl:h-[40px] 2xl:w-[40px]"
              strokeWidth={1.5}
            />
          </h1>

          {/* DESCRIPTION */}

          <p
            className="hero-fade-item mt-5 max-w-[410px] font-nav text-[12px] leading-[1.8] text-[#FFF0DC]
            min-[381px]:mt-6 min-[381px]:text-[13px]
            sm:mt-6 sm:max-w-[400px] sm:text-[13px]
            md:max-w-[420px] md:text-[14px]
            lg:mt-6 lg:max-w-[440px]
            xl:mt-7 xl:max-w-[460px] xl:text-[15px] xl:leading-[1.9]
            2xl:max-w-[490px] 2xl:text-[16px]"
          >
            {currentSlide.description}
          </p>

          {/* ACTION BUTTONS */}

          <div
            className="hero-fade-item mt-6 flex flex-col items-start gap-3
            min-[381px]:mt-7
            sm:mt-7 sm:gap-3
            md:flex-row md:flex-wrap md:items-center
            lg:mt-7
            xl:mt-8 xl:gap-4
            2xl:mt-9 2xl:gap-5"
          >
            <Link
              to="/menu"
              className="inline-flex min-h-[44px] items-center justify-center gap-3 rounded-full bg-[#C65319] px-5 py-3 font-nav text-[12px] font-semibold text-white shadow-lg transition-all duration-500 hover:-translate-y-1 hover:bg-[#E66A24]
                sm:min-h-[46px] sm:px-6
                md:text-[13px]
                lg:px-7
                xl:min-h-[50px] xl:px-8 xl:text-[14px]
                2xl:min-h-[54px] 2xl:px-9"
            >
              View Menu
              <ArrowRight size={19} />
            </Link>

            <Link
              to="/contact"
              className="inline-flex min-h-[44px] items-center justify-center gap-3 rounded-full border border-[#FFF0DC] px-5 py-3 font-nav text-[12px] font-semibold text-white transition-all duration-500 hover:bg-[#FFF0DC] hover:text-[#8F2D0B]
                sm:min-h-[46px] sm:px-6
                md:text-[13px]
                lg:px-7
                xl:min-h-[50px] xl:px-8 xl:text-[14px]
                2xl:min-h-[54px] 2xl:px-9"
            >
              Reserve a Table
            </Link>
          </div>
        </div>
      </div>

      {/* PREVIOUS SLIDE */}

      <button
        type="button"
        onClick={prevSlide}
        aria-label="Previous slide"
        className="absolute bottom-5 left-5 z-30 flex h-8 w-8 items-center justify-center rounded-full border border-white/40 bg-black/25 text-white backdrop-blur-sm transition-all duration-300 hover:border-[#E7B94F] hover:bg-[#C65319]
          sm:bottom-auto sm:left-3 sm:top-1/2 sm:h-9 sm:w-9 sm:-translate-y-1/2
          lg:left-3 lg:h-10 lg:w-10
          xl:left-5 xl:h-11 xl:w-11
          2xl:left-7 2xl:h-12 2xl:w-12"
      >
        <ChevronLeft size={23} />
      </button>

      {/* NEXT SLIDE */}

      <button
        type="button"
        onClick={nextSlide}
        aria-label="Next slide"
        className="absolute bottom-5 right-5 z-30 flex h-8 w-8 items-center justify-center rounded-full border border-white/40 bg-black/25 text-white backdrop-blur-sm transition-all duration-300 hover:border-[#E7B94F] hover:bg-[#C65319]
          sm:bottom-auto sm:right-3 sm:top-1/2 sm:h-9 sm:w-9 sm:-translate-y-1/2
          lg:right-3 lg:h-10 lg:w-10
          xl:right-5 xl:h-11 xl:w-11
          2xl:right-7 2xl:h-12 2xl:w-12"
      >
        <ChevronRight size={23} />
      </button>

      {/* SLIDER DOTS */}

      <div className="absolute bottom-8 left-1/2 z-30 flex -translate-x-1/2 items-center gap-2 sm:gap-3">
        {slides.map((slide, index) => (
          <button
            key={slide.image}
            type="button"
            onClick={() => changeSlide(index)}
            aria-label={`Go to slide ${index + 1}`}
            aria-current={activeSlide === index ? "true" : undefined}
            className={`h-2 rounded-full border border-[#FFF1D8] transition-all duration-500
              ${
                activeSlide === index
                  ? "w-7 bg-[#FFF1D8] sm:w-9"
                  : "w-2 bg-transparent hover:bg-white/60"
              }`}
          />
        ))}
      </div>

      {/* SLIDE COUNTER */}

      <div className="absolute bottom-7 right-8 z-30 hidden items-center gap-2 font-nav text-xs text-white/80 sm:flex">
        <span className="text-[#F0BC4D]">0{activeSlide + 1}</span>
        <span>/</span>
        <span>04</span>
      </div>
    </section>
  );
}
