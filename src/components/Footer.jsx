
const quickLinks = [
  { name: "Home", path: "/" },
  { name: "About Us", path: "/about" },
  { name: "Our Menu", path: "/menu" },
];

const exploreLinks = [
  { name: "Gallery", path: "/gallery" },
  { name: "Catering", path: "/catering" },
  { name: "Contact Us", path: "/contact" },
];

export default function Footer() {
  return (
    <footer
      className="relative isolate overflow-hidden bg-[#062B18] bg-cover bg-center bg-no-repeat text-[#F8F0DF]"
      style={{
        backgroundImage:
          "url('/assets/Images/HomePage/footer-bg.png')",
      }}
    >
      {/* DARK GREEN BACKGROUND OVERLAY */}
      <div className="absolute inset-0 z-0 bg-[#062B18]/45" />

      {/* TOP BORDER */}
      <div className="relative z-10 h-1 w-full bg-gradient-to-r from-[#A13D12] via-[#E7B94F] to-[#A13D12]" />

      {/* FOOTER CONTENT */}
      <div className="relative z-10 mx-auto max-w-[1450px] px-6 py-16 md:px-10 lg:px-16">

        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">

          {/* BRAND SECTION */}
          <div>
            <a
              href="/"
              className="inline-block font-hero text-3xl font-bold text-[#E7B94F] transition hover:text-[#F8F0DF]"
            >
              Bharat Bhavan
            </a>

            <p className="mt-5 max-w-xs text-sm leading-7 text-[#F8F0DF]/90">
              Bringing the authentic taste of India to your table.
              Enjoy delicious food, traditional flavours and
              memorable dining experiences with us.
            </p>

            {/* SOCIAL MEDIA */}
            <div className="mt-7 flex gap-3">

              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E7B94F]/60 text-sm font-bold text-[#E7B94F] transition-all duration-300 hover:-translate-y-1 hover:bg-[#E7B94F] hover:text-[#062B18]"
              >
                IG
              </a>

              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E7B94F]/60 text-sm font-bold text-[#E7B94F] transition-all duration-300 hover:-translate-y-1 hover:bg-[#E7B94F] hover:text-[#062B18]"
              >
                FB
              </a>

              <a
                href="https://www.youtube.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E7B94F]/60 text-sm font-bold text-[#E7B94F] transition-all duration-300 hover:-translate-y-1 hover:bg-[#E7B94F] hover:text-[#062B18]"
              >
                YT
              </a>

            </div>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h3 className="mb-7 font-hero text-xl font-semibold text-[#E7B94F]">
              Quick Links
            </h3>

            <ul className="space-y-4">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.path}
                    className="group inline-flex items-center gap-2 text-sm text-[#F8F0DF]/90 transition-all duration-300 hover:translate-x-1 hover:text-[#E7B94F]"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#E7B94F]" />
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* EXPLORE MORE */}
          <div>
            <h3 className="mb-7 font-hero text-xl font-semibold text-[#E7B94F]">
              Explore More
            </h3>

            <ul className="space-y-4">
              {exploreLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.path}
                    className="group inline-flex items-center gap-2 text-sm text-[#F8F0DF]/90 transition-all duration-300 hover:translate-x-1 hover:text-[#E7B94F]"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#E7B94F]" />
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* CONTACT INFORMATION */}
          <div>
            <h3 className="mb-7 font-hero text-xl font-semibold text-[#E7B94F]">
              Visit Us
            </h3>

            <div className="space-y-5">

              <div className="flex items-start gap-3">
                <span className="mt-0.5 text-xl text-[#E7B94F]">
                  ⌖
                </span>

                <p className="text-sm leading-6 text-[#F8F0DF]/90">
                  Frisco, Texas, USA
                </p>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-lg text-[#E7B94F]">
                  ☎
                </span>

                <a
                  href="tel:+19725550199"
                  className="text-sm text-[#F8F0DF]/90 transition hover:text-[#E7B94F]"
                >
                  +1 (972) 555-0199
                </a>
              </div>

              <div className="flex items-start gap-3">
                <span className="mt-0.5 text-lg text-[#E7B94F]">
                  @
                </span>

                <a
                  href="mailto:info@bharatbhavan.com"
                  className="break-all text-sm text-[#F8F0DF]/90 transition hover:text-[#E7B94F]"
                >
                  info@bharatbhavan.com
                </a>
              </div>

            </div>

            <a
              href="/contact"
              className="mt-7 inline-flex items-center gap-2 border-b border-[#E7B94F] pb-1 text-sm font-semibold text-[#E7B94F] transition-all duration-300 hover:gap-4"
            >
              Get In Touch
              <span>↗</span>
            </a>
          </div>

        </div>

        {/* COPYRIGHT SECTION */}
        <div className="mt-14 border-t border-[#E7B94F]/30 pt-7">
          <div className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row">

            <p className="text-xs text-[#F8F0DF]/80">
              © {new Date().getFullYear()} Bharat Bhavan.
              All Rights Reserved.
            </p>

            <p className="text-xs text-[#F8F0DF]/80">
              Crafted with love for authentic Indian flavours.
            </p>

          </div>
        </div>

      </div>
    </footer>
  );
}
