
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Flower2, Menu, X } from "lucide-react";

const navItems = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Menu", path: "/menu" },
  { name: "Gallery", path: "/gallery" },
  { name: "Contact", path: "/contact" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <style>{`
        /* HEADER BASE */
        .swach-header {
          position: sticky;
          top: 0;
          z-index: 100;
          width: 100%;
          background: #062B18;
          box-shadow: 0 3px 12px rgba(0,0,0,0.16);
        }

        .swach-header-inner {
          width: 100%;
          max-width: 1450px;
          min-height: 72px;
          margin: auto;
          padding: 0 48px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 24px;
        }

        .swach-logo {
          display: flex;
          align-items: center;
          gap: 10px;
          flex-shrink: 0;
          text-decoration: none;
        }

        .swach-logo-icon {
          width: 34px;
          height: 34px;
          flex-shrink: 0;
          color: #E7B94F;
        }

        .swach-logo-title {
          font-family: "Playfair Display", serif;
          font-size: 25px;
          font-weight: 700;
          line-height: 1;
          color: #FFF3DC;
          white-space: nowrap;
        }

        .swach-logo-subtitle {
          margin-top: 6px;
          font-size: 7px;
          font-weight: 600;
          letter-spacing: 1.5px;
          color: #D9C9A7;
          white-space: nowrap;
        }

        .swach-desktop-nav {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 28px;
          flex-shrink: 1;
        }

        .swach-desktop-nav a {
          position: relative;
          padding: 10px 0;
          color: white;
          font-family: "DM Sans", sans-serif;
          font-size: 12px;
          font-weight: 500;
          letter-spacing: 0.3px;
          text-decoration: none;
          white-space: nowrap;
          transition: color 0.3s ease;
        }

        .swach-desktop-nav a::after {
          content: "";
          position: absolute;
          bottom: 3px;
          left: 0;
          width: 0;
          height: 1px;
          background: #E7B94F;
          transition: width 0.3s ease;
        }

        .swach-desktop-nav a:hover,
        .swach-desktop-nav a.active {
          color: #E7B94F;
        }

        .swach-desktop-nav a:hover::after,
        .swach-desktop-nav a.active::after {
          width: 100%;
        }

        .swach-reserve {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          padding: 11px 20px;
          border: 1px solid #E18B3F;
          border-radius: 50px;
          background: #C34B13;
          color: white;
          font-family: "DM Sans", sans-serif;
          font-size: 11px;
          font-weight: 600;
          text-decoration: none;
          white-space: nowrap;
          transition: all 0.3s ease;
        }

        .swach-reserve:hover {
          background: #E05D1C;
          transform: translateY(-2px);
        }

        .swach-mobile-toggle {
          display: none;
          align-items: center;
          justify-content: center;
          width: 42px;
          height: 42px;
          padding: 8px;
          border: none;
          border-radius: 8px;
          background: transparent;
          color: #E7B94F;
          cursor: pointer;
        }

        .swach-mobile-menu {
          display: none;
          position: absolute;
          top: 100%;
          left: 0;
          right: 0;
          z-index: 100;
          padding: 12px 20px 22px;
          background: #062B18;
          border-top: 1px solid rgba(255,255,255,0.12);
          box-shadow: 0 12px 20px rgba(0,0,0,0.2);
        }

        .swach-mobile-menu.open {
          display: block;
        }

        .swach-mobile-menu a {
          display: block;
          padding: 13px 12px;
          border-bottom: 1px solid rgba(255,255,255,0.1);
          color: white;
          font-family: "DM Sans", sans-serif;
          font-size: 14px;
          text-decoration: none;
          transition: color 0.3s ease;
        }

        .swach-mobile-menu a.active {
          color: #E7B94F;
          font-weight: 700;
        }

        .swach-mobile-menu .swach-mobile-reserve {
          margin-top: 16px;
          padding: 13px;
          border: none;
          border-radius: 50px;
          background: #C34B13;
          color: white;
          font-size: 13px;
          font-weight: 600;
          text-align: center;
        }

        /* LARGE DESKTOP 1920px+ */
        @media (min-width: 1920px) {
          .swach-header-inner {
            max-width: 1600px;
            min-height: 82px;
            padding: 0 55px;
          }

          .swach-logo-title {
            font-size: 29px;
          }

          .swach-logo-icon {
            width: 39px;
            height: 39px;
          }

          .swach-desktop-nav {
            gap: 38px;
          }

          .swach-desktop-nav a {
            font-size: 14px;
          }

          .swach-reserve {
            padding: 13px 25px;
            font-size: 13px;
          }
        }

        /* LAPTOP 1280px - 1439px */
        @media (min-width: 1280px) and (max-width: 1439px) {
          .swach-header-inner {
            padding: 0 32px;
            gap: 18px;
          }

          .swach-desktop-nav {
            gap: 22px;
          }
        }

        /* SMALL LAPTOP 1024px - 1279px */
        @media (min-width: 1024px) and (max-width: 1279px) {
          .swach-header-inner {
            padding: 0 20px;
            gap: 12px;
          }

          .swach-logo {
            gap: 7px;
          }

          .swach-logo-title {
            font-size: 21px;
          }

          .swach-logo-icon {
            width: 29px;
            height: 29px;
          }

          .swach-logo-subtitle {
            font-size: 6px;
            letter-spacing: 1px;
          }

          .swach-desktop-nav {
            gap: 16px;
          }

          .swach-desktop-nav a {
            font-size: 11px;
          }

          .swach-reserve {
            padding: 10px 12px;
            font-size: 10px;
          }
        }

        /* TABLET / MOBILE BELOW 1024px */
        @media (max-width: 1023px) {
          .swach-header-inner {
            min-height: 68px;
            padding: 0 28px;
          }

          .swach-desktop-nav,
          .swach-desktop-reserve {
            display: none;
          }

          .swach-mobile-toggle {
            display: inline-flex;
          }
        }

        /* TABLET 640px - 767px */
        @media (min-width: 640px) and (max-width: 767px) {
          .swach-header-inner {
            min-height: 66px;
            padding: 0 24px;
          }

          .swach-logo-title {
            font-size: 23px;
          }
        }

        /* MOBILE BELOW 640px */
        @media (max-width: 639px) {
          .swach-header-inner {
            min-height: 62px;
            padding: 0 16px;
            gap: 10px;
          }

          .swach-logo {
            gap: 8px;
          }

          .swach-logo-icon {
            width: 29px;
            height: 29px;
          }

          .swach-logo-title {
            font-size: 21px;
          }

          .swach-logo-subtitle {
            margin-top: 5px;
            font-size: 6px;
            letter-spacing: 1px;
          }

          .swach-mobile-toggle {
            width: 40px;
            height: 40px;
          }

          .swach-mobile-menu {
            padding: 10px 16px 20px;
          }
        }

        /* SMALL MOBILE BELOW 380px */
        @media (max-width: 380px) {
          .swach-header-inner {
            min-height: 58px;
            padding: 0 12px;
          }

          .swach-logo {
            gap: 6px;
          }

          .swach-logo-icon {
            width: 26px;
            height: 26px;
          }

          .swach-logo-title {
            font-size: 19px;
          }

          .swach-logo-subtitle {
            font-size: 5.5px;
            letter-spacing: 0.8px;
          }

          .swach-mobile-toggle {
            width: 36px;
            height: 36px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .swach-header *,
          .swach-header *::before,
          .swach-header *::after {
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>

      <header className="swach-header">

        <div className="swach-header-inner">

          {/* LOGO */}
          <Link
            to="/"
            onClick={() => setMenuOpen(false)}
            className="swach-logo"
          >
            <Flower2
              className="swach-logo-icon"
              strokeWidth={1.5}
            />

            <div>
              <h1 className="swach-logo-title">
                Swach Ahaar
              </h1>

              <p className="swach-logo-subtitle">
                INDIAN NON-VEG RESTAURANT
              </p>
            </div>
          </Link>

          {/* DESKTOP NAVIGATION */}
          <nav className="swach-desktop-nav">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/"}
                className={({ isActive }) =>
                  isActive ? "active" : ""
                }
              >
                {item.name}
              </NavLink>
            ))}
          </nav>

          {/* RESERVE BUTTON */}
          <Link
            to="/contact"
            className="swach-reserve swach-desktop-reserve"
          >
            Reserve a Table
          </Link>

          {/* MOBILE MENU BUTTON */}
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="swach-mobile-toggle"
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
            aria-controls="swach-mobile-navigation"
          >
            {menuOpen ? <X size={25} /> : <Menu size={25} />}
          </button>

        </div>

        {/* MOBILE NAVIGATION */}
        <nav
          id="swach-mobile-navigation"
          className={`swach-mobile-menu ${menuOpen ? "open" : ""}`}
          aria-hidden={!menuOpen}
        >
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              onClick={() => setMenuOpen(false)}
              tabIndex={menuOpen ? 0 : -1}
              className={({ isActive }) =>
                isActive ? "active" : ""
              }
            >
              {item.name}
            </NavLink>
          ))}

          <Link
            to="/contact"
            onClick={() => setMenuOpen(false)}
            tabIndex={menuOpen ? 0 : -1}
            className="swach-mobile-reserve"
          >
            Reserve a Table
          </Link>
        </nav>

      </header>
    </>
  );
}
