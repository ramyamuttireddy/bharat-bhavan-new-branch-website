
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
    <>
      <style>{`

        /* =================================
           FOOTER BASE
        ================================= */

        .swach-footer {
          position: relative;
          isolation: isolate;
          width: 100%;
          overflow: hidden;
          background-color: #062B18;
          background-image: url('/assets/Images/HomePage/footer-bg.png');
          background-size: cover;
          background-position: center center;
          background-repeat: no-repeat;
          color: #F8F0DF;
        }

        .swach-footer-overlay {
          position: absolute;
          inset: 0;
          z-index: 0;
          background: rgba(6, 43, 24, 0.76);
          pointer-events: none;
        }

        .swach-footer-top-border {
          position: relative;
          z-index: 2;
          width: 100%;
          height: 4px;
          background: linear-gradient(
            to right,
            #A13D12,
            #E7B94F,
            #A13D12
          );
        }

        .swach-footer-container {
          position: relative;
          z-index: 2;
          width: 100%;
          max-width: 1450px;
          margin: 0 auto;
          padding: 64px 48px 30px;
        }

        .swach-footer-grid {
          display: grid;
          grid-template-columns: 1.25fr 0.8fr 0.8fr 1fr;
          gap: 42px;
          align-items: start;
        }

        /* =================================
           BRAND SECTION
        ================================= */

        .swach-footer-brand-title {
          display: inline-block;
          font-family: "Playfair Display", serif;
          font-size: 32px;
          font-weight: 700;
          line-height: 1.2;
          color: #E7B94F;
          text-decoration: none;
          transition: color 0.3s ease;
        }

        .swach-footer-brand-title:hover {
          color: #F8F0DF;
        }

        .swach-footer-description {
          max-width: 330px;
          margin-top: 18px;
          font-size: 14px;
          line-height: 1.9;
          color: rgba(248,240,223,0.9);
        }

        /* =================================
           SOCIAL LINKS
        ================================= */

        .swach-footer-socials {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 12px;
          margin-top: 25px;
        }

        .swach-footer-socials a {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 40px;
          flex-shrink: 0;
          border: 1px solid rgba(231,185,79,0.6);
          border-radius: 50%;
          color: #E7B94F;
          font-size: 12px;
          font-weight: 700;
          text-decoration: none;
          transition: all 0.3s ease;
        }

        .swach-footer-socials a:hover {
          transform: translateY(-4px);
          background: #E7B94F;
          color: #062B18;
        }

        /* =================================
           FOOTER HEADINGS
        ================================= */

        .swach-footer-heading {
          margin-bottom: 25px;
          font-family: "Playfair Display", serif;
          font-size: 21px;
          font-weight: 600;
          line-height: 1.3;
          color: #E7B94F;
        }

        /* =================================
           FOOTER LINKS
        ================================= */

        .swach-footer-links {
          display: flex;
          flex-direction: column;
          gap: 17px;
          padding: 0;
          margin: 0;
          list-style: none;
        }

        .swach-footer-links a {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          width: fit-content;
          max-width: 100%;
          color: rgba(248,240,223,0.9);
          font-size: 14px;
          line-height: 1.6;
          text-decoration: none;
          transition: all 0.3s ease;
        }

        .swach-footer-links a:hover {
          transform: translateX(5px);
          color: #E7B94F;
        }

        .swach-footer-dot {
          width: 6px;
          height: 6px;
          flex-shrink: 0;
          border-radius: 50%;
          background: #E7B94F;
        }

        /* =================================
           CONTACT INFORMATION
        ================================= */

        .swach-footer-contact {
          display: flex;
          flex-direction: column;
          gap: 19px;
        }

        .swach-footer-contact-item {
          display: flex;
          align-items: flex-start;
          gap: 12px;
          min-width: 0;
        }

        .swach-footer-contact-icon {
          width: 22px;
          flex-shrink: 0;
          color: #E7B94F;
          font-size: 19px;
          line-height: 1.4;
        }

        .swach-footer-contact-item p,
        .swach-footer-contact-item a {
          min-width: 0;
          margin: 0;
          color: rgba(248,240,223,0.9);
          font-size: 14px;
          line-height: 1.7;
          overflow-wrap: anywhere;
          text-decoration: none;
          transition: color 0.3s ease;
        }

        .swach-footer-contact-item a:hover {
          color: #E7B94F;
        }

        /* =================================
           GET IN TOUCH
        ================================= */

        .swach-footer-cta {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          margin-top: 25px;
          padding-bottom: 5px;
          border-bottom: 1px solid #E7B94F;
          color: #E7B94F;
          font-size: 14px;
          font-weight: 600;
          text-decoration: none;
          transition: gap 0.3s ease;
        }

        .swach-footer-cta:hover {
          gap: 17px;
        }

        /* =================================
           COPYRIGHT
        ================================= */

        .swach-footer-bottom {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          margin-top: 55px;
          padding-top: 25px;
          border-top: 1px solid rgba(231,185,79,0.3);
        }

        .swach-footer-bottom p {
          margin: 0;
          color: rgba(248,240,223,0.8);
          font-size: 12px;
          line-height: 1.7;
          text-align: center;
        }

        /* =================================
           LARGE DESKTOP 1920px+
        ================================= */

        @media (min-width: 1920px) {
          .swach-footer-container {
            max-width: 1600px;
            padding: 85px 65px 35px;
          }

          .swach-footer-grid {
            gap: 65px;
          }

          .swach-footer-brand-title {
            font-size: 38px;
          }

          .swach-footer-description {
            max-width: 370px;
            font-size: 16px;
          }

          .swach-footer-heading {
            font-size: 24px;
          }

          .swach-footer-links a,
          .swach-footer-contact-item p,
          .swach-footer-contact-item a {
            font-size: 15px;
          }

          .swach-footer-bottom {
            margin-top: 70px;
          }
        }

        /* =================================
           DESKTOP 1280px - 1439px
        ================================= */

        @media (min-width: 1280px) and (max-width: 1439px) {
          .swach-footer-container {
            padding: 60px 38px 28px;
          }

          .swach-footer-grid {
            gap: 30px;
          }
        }

        /* =================================
           SMALL LAPTOP 1024px - 1279px
        ================================= */

        @media (min-width: 1024px) and (max-width: 1279px) {
          .swach-footer-container {
            padding: 55px 28px 28px;
          }

          .swach-footer-grid {
            grid-template-columns: 1.2fr 0.8fr 0.8fr 1fr;
            gap: 22px;
          }

          .swach-footer-brand-title {
            font-size: 27px;
          }

          .swach-footer-description {
            font-size: 13px;
          }

          .swach-footer-heading {
            font-size: 19px;
          }

          .swach-footer-links a,
          .swach-footer-contact-item p,
          .swach-footer-contact-item a {
            font-size: 13px;
          }
        }

        /* =================================
           TABLET 768px - 1023px
        ================================= */

        @media (min-width: 768px) and (max-width: 1023px) {
          .swach-footer-container {
            padding: 55px 35px 28px;
          }

          .swach-footer-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            column-gap: 55px;
            row-gap: 45px;
          }

          .swach-footer-description {
            max-width: 360px;
          }

          .swach-footer-bottom {
            margin-top: 45px;
          }
        }

        /* =================================
           LARGE MOBILE 640px - 767px
        ================================= */

        @media (min-width: 640px) and (max-width: 767px) {
          .swach-footer-container {
            padding: 48px 28px 25px;
          }

          .swach-footer-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 38px 28px;
          }

          .swach-footer-brand-title {
            font-size: 29px;
          }

          .swach-footer-heading {
            font-size: 20px;
            margin-bottom: 20px;
          }

          .swach-footer-description,
          .swach-footer-links a,
          .swach-footer-contact-item p,
          .swach-footer-contact-item a {
            font-size: 13px;
          }

          .swach-footer-bottom {
            flex-direction: column;
            gap: 10px;
            margin-top: 40px;
          }
        }

        /* =================================
           MOBILE BELOW 639px
        ================================= */

        @media (max-width: 639px) {
          .swach-footer {
            background-position: center center;
          }

          .swach-footer-overlay {
            background: rgba(6,43,24,0.82);
          }

          .swach-footer-container {
            padding: 42px 22px 22px;
          }

          .swach-footer-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 35px 20px;
          }

          .swach-footer-brand {
            grid-column: 1 / -1;
          }

          .swach-footer-brand-title {
            font-size: 29px;
          }

          .swach-footer-description {
            max-width: 100%;
            margin-top: 13px;
            font-size: 13px;
            line-height: 1.8;
          }

          .swach-footer-socials {
            margin-top: 20px;
          }

          .swach-footer-socials a {
            width: 36px;
            height: 36px;
          }

          .swach-footer-heading {
            margin-bottom: 18px;
            font-size: 19px;
          }

          .swach-footer-links {
            gap: 14px;
          }

          .swach-footer-links a {
            gap: 8px;
            font-size: 12px;
          }

          .swach-footer-contact {
            gap: 15px;
          }

          .swach-footer-contact-item {
            gap: 8px;
          }

          .swach-footer-contact-icon {
            width: 18px;
            font-size: 16px;
          }

          .swach-footer-contact-item p,
          .swach-footer-contact-item a {
            font-size: 12px;
            line-height: 1.6;
          }

          .swach-footer-cta {
            margin-top: 19px;
            font-size: 12px;
          }

          .swach-footer-bottom {
            flex-direction: column;
            justify-content: center;
            gap: 10px;
            margin-top: 35px;
            padding-top: 20px;
          }

          .swach-footer-bottom p {
            font-size: 11px;
          }
        }

        /* =================================
           SMALL MOBILE BELOW 380px
        ================================= */

        @media (max-width: 380px) {
          .swach-footer-container {
            padding: 35px 16px 20px;
          }

          .swach-footer-grid {
            column-gap: 14px;
            row-gap: 30px;
          }

          .swach-footer-brand-title {
            font-size: 26px;
          }

          .swach-footer-heading {
            font-size: 17px;
          }

          .swach-footer-links a {
            font-size: 11px;
            gap: 6px;
          }

          .swach-footer-contact-item p,
          .swach-footer-contact-item a {
            font-size: 11px;
          }

          .swach-footer-description {
            font-size: 12px;
          }
        }

        /* =================================
           VERY SMALL SCREEN
        ================================= */

        @media (max-width: 340px) {
          .swach-footer-container {
            padding-left: 13px;
            padding-right: 13px;
          }

          .swach-footer-grid {
            column-gap: 10px;
          }

          .swach-footer-heading {
            font-size: 16px;
          }

          .swach-footer-links a {
            font-size: 10px;
          }
        }

        /* ACCESSIBILITY */
        @media (prefers-reduced-motion: reduce) {
          .swach-footer *,
          .swach-footer *::before,
          .swach-footer *::after {
            transition-duration: 0.01ms !important;
          }
        }

      `}</style>

      <footer className="swach-footer">

        {/* BACKGROUND OVERLAY */}
        <div className="swach-footer-overlay" />

        {/* TOP BORDER */}
        <div className="swach-footer-top-border" />

        {/* FOOTER CONTENT */}
        <div className="swach-footer-container">

          <div className="swach-footer-grid">

            {/* BRAND SECTION */}
            <div className="swach-footer-brand">

              <a
                href="/"
                className="swach-footer-brand-title"
              >
                Swach Ahaar
              </a>

              <p className="swach-footer-description">
                Bringing the authentic taste of India to your table.
                Enjoy delicious food, traditional flavours and
                memorable dining experiences with us.
              </p>

              {/* SOCIAL MEDIA */}
              <div className="swach-footer-socials">

                <a
                  href="https://www.instagram.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                >
                  IG
                </a>

                <a
                  href="https://www.facebook.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                >
                  FB
                </a>

                <a
                  href="https://www.youtube.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube"
                >
                  YT
                </a>

              </div>
            </div>

            {/* QUICK LINKS */}
            <div>
              <h3 className="swach-footer-heading">
                Quick Links
              </h3>

              <ul className="swach-footer-links">
                {quickLinks.map((link) => (
                  <li key={link.name}>
                    <a href={link.path}>
                      <span className="swach-footer-dot" />
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* EXPLORE MORE */}
            <div>
              <h3 className="swach-footer-heading">
                Explore More
              </h3>

              <ul className="swach-footer-links">
                {exploreLinks.map((link) => (
                  <li key={link.name}>
                    <a href={link.path}>
                      <span className="swach-footer-dot" />
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* CONTACT INFORMATION */}
            <div>
              <h3 className="swach-footer-heading">
                Visit Us
              </h3>

              <div className="swach-footer-contact">

                <div className="swach-footer-contact-item">
                  <span className="swach-footer-contact-icon">
                    ⌖
                  </span>

                  <p>
                    Frisco, Texas, USA
                  </p>
                </div>

                <div className="swach-footer-contact-item">
                  <span className="swach-footer-contact-icon">
                    ☎
                  </span>

                  <a href="tel:+19725550199">
                    +1 (972) 555-0199
                  </a>
                </div>

                <div className="swach-footer-contact-item">
                  <span className="swach-footer-contact-icon">
                    @
                  </span>

                  <a href="mailto:info@swachahaar.com">
                    info@swachahaar.com
                  </a>
                </div>

              </div>

              <a
                href="/contact"
                className="swach-footer-cta"
              >
                Get In Touch
                <span>↗</span>
              </a>
            </div>

          </div>

          {/* COPYRIGHT SECTION */}
          <div className="swach-footer-bottom">

            <p>
              © {new Date().getFullYear()} Swach Ahaar.
              All Rights Reserved.
            </p>

            <p>
              Crafted with love for authentic Indian flavours.
            </p>

          </div>

        </div>

      </footer>
    </>
  );
}
