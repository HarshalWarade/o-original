import { useState, useEffect } from "react";
// import useTheme from "../hooks/useTheme";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Work", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("#home");

  // const { theme, toggleTheme, isDark } = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);

    window.addEventListener("scroll", onScroll);

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (href: string) => {
    setActive(href);
    setMenuOpen(false);

    document.querySelector(href)?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=Outfit:wght@400;500;600;700&display=swap');

        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes menuFade {
          from {
            opacity: 0;
            transform: translateY(-8px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .nav-enter {
          animation: slideDown 0.5s cubic-bezier(0.23, 1, 0.32, 1) both;
        }

        .menu-enter {
          animation: menuFade 0.3s cubic-bezier(0.23, 1, 0.32, 1) both;
        }
      `}</style>

      <header
        className={`nav-enter fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-white/90 backdrop-blur-[20px] border-b border-gray-200 shadow-sm"
            : "bg-white/70 backdrop-blur-md border-b border-transparent"
        }`}
      >
        <div className="w-full mx-auto px-5 sm:px-8 lg:px-40 xl:px-30 2xl:px-60 flex items-center justify-between h-16 md:h-18">
          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNav("#home");
            }}
            className="flex items-center gap-2.5 group"
          >
            <span className="text-base xl:text-xs 2xl:text-2xl font-bold space-font text-[#282828]">
              <span>Octalytic</span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNav(link.href);
                }}
                className="relative px-4 py-2 rounded-lg text-sm xl:text-xs 2xl:text-sm font-medium transition-all duration-200"
                style={{
                  color:
                    active === link.href ? "#2563eb" : "rgba(17,24,39,0.75)",
                }}
              >
                {active === link.href && (
                  <span
                    className="absolute inset-0 rounded-lg"
                    style={{
                      background: "rgba(37,99,235,0.10)",
                    }}
                  />
                )}

                <span className="relative z-10">{link.label}</span>
              </a>
            ))}
          </nav>

          {/* CTA + Hamburger */}
          <div className="flex items-center gap-3">
            {/* CTA Button */}
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleNav("#contact");
              }}
              className="hidden sm:flex items-center gap-1.5 px-5 py-2 rounded-md text-sm xl:text-xs 2xl:text-sm font-semibold transition-all duration-300 bg-blue-600 text-white hover:bg-blue-700 shadow-sm"
            >
              Contact Us
            </a>

            {/* Mobile Hamburger */}
            <button
              className="md:hidden flex flex-col justify-center items-center w-9 h-9 gap-1.5 rounded-lg transition-colors"
              style={{
                background: "rgba(0,0,0,0)",
              }}
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  className="block h-0.5 rounded-full transition-all duration-300"
                  style={{
                    background: "#111827",
                    width: i === 1 ? (menuOpen ? "16px" : "20px") : "24px",
                    opacity: i === 1 ? (menuOpen ? 0 : 1) : 1,
                    transform: menuOpen
                      ? i === 0
                        ? "rotate(45deg) translate(4px, 4px)"
                        : i === 2
                          ? "rotate(-45deg) translate(4px, -4px)"
                          : ""
                      : "",
                  }}
                />
              ))}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div
            className="menu-enter md:hidden px-5 pb-5 pt-2 flex flex-col gap-1 bg-white border-t border-gray-200 shadow-md"
            style={{
              backdropFilter: "blur(20px)",
            }}
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNav(link.href);
                }}
                className="px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200"
                style={{
                  fontFamily: "'Outfit', sans-serif",
                  color:
                    active === link.href ? "#2563eb" : "rgba(17,24,39,0.75)",
                  background:
                    active === link.href
                      ? "rgba(37,99,235,0.10)"
                      : "transparent",
                }}
              >
                {link.label}
              </a>
            ))}

            {/* Mobile CTA */}
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleNav("#contact");
              }}
              className="mt-2 text-center px-5 py-3 rounded-xl text-sm font-semibold bg-blue-600 text-white hover:bg-blue-700 transition-all duration-300"
            >
              Contact Us
            </a>
          </div>
        )}
      </header>
    </>
  );
}
