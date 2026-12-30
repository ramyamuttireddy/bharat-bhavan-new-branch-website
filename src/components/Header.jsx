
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
    <header className="sticky top-0 z-50 w-full bg-[#062B18] shadow-md">

      <div className="mx-auto flex min-h-[68px] w-full max-w-[1450px] items-center justify-between px-5 sm:px-8 lg:min-h-[72px] lg:px-12">

        {/* LOGO */}
        <Link
          to="/"
          onClick={() => setMenuOpen(false)}
          className="flex shrink-0 items-center gap-2.5"
        >
          <Flower2
            size={34}
            strokeWidth={1.5}
            className="shrink-0 text-[#E7B94F]"
          />

          <div>
            <h1 className="font-hero text-[25px] font-bold leading-none tracking-tight text-[#FFF3DC]">
              Swach Ahaar
            </h1>

            <p className="mt-1.5 whitespace-nowrap font-nav text-[7px] font-semibold tracking-[1.5px] text-[#D9C9A7]">
              INDIAN NON-VEG RESTAURANT
            </p>
          </div>
        </Link>

        {/* DESKTOP NAVIGATION */}
        <nav className="hidden items-center gap-7 lg:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                `relative inline-block py-2 font-nav text-[12px] font-medium tracking-wide transition-colors duration-300
                after:absolute after:bottom-0 after:left-0 after:h-[1px]
                after:bg-[#E7B94F] after:transition-all after:duration-300
                ${
                  isActive
                    ? "text-[#E7B94F] after:w-full"
                    : "text-white after:w-0 hover:text-[#E7B94F] hover:after:w-full"
                }`
              }
            >
              {item.name}
            </NavLink>
          ))}
        </nav>

        {/* RESERVE BUTTON */}
        <Link
          to="/contact"
          className="hidden shrink-0 rounded-full border border-[#E18B3F] bg-[#C34B13] px-5 py-2.5 font-nav text-[11px] font-semibold text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#E05D1C] lg:inline-flex"
        >
          Reserve a Table
        </Link>

        {/* MOBILE MENU BUTTON */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="rounded-md p-2 text-[#E7B94F] transition hover:bg-white/10 lg:hidden"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
      </div>

      {/* MOBILE NAVIGATION */}
      {menuOpen && (
        <nav className="absolute left-0 right-0 top-full z-50 border-t border-white/10 bg-[#062B18] px-5 pb-5 pt-3 shadow-xl lg:hidden">

          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                `block border-b border-white/10 px-3 py-3 font-nav text-[13px] transition-colors
                ${
                  isActive
                    ? "font-semibold text-[#E7B94F]"
                    : "text-white hover:text-[#E7B94F]"
                }`
              }
            >
              {item.name}
            </NavLink>
          ))}

          <Link
            to="/contact"
            onClick={() => setMenuOpen(false)}
            className="mt-4 block rounded-full bg-[#C34B13] px-5 py-3 text-center font-nav text-[12px] font-semibold text-white transition hover:bg-[#E05D1C]"
          >
            Reserve a Table
          </Link>
        </nav>
      )}
    </header>
  );
}
