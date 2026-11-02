import { useState } from "react";
import { Menu, Search } from "lucide-react";
import Logo from "./Logo";
import SearchDialog from "./SearchDialog";
import MobileMenu from "./MobileMenu";
import { siteConfig } from "../data/site";
import { useScrolled } from "../hooks/useScrolled";
import { useActiveSection } from "../hooks/useActiveSection";
import "./Navbar.css";

const sectionIds = siteConfig.nav.map((item) => item.id);

export default function Navbar() {
  const scrolled = useScrolled(32);
  const active = useActiveSection(sectionIds);
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header className={`navbar${scrolled ? " is-solid" : ""}`}>
        <div className="navbar__inner container">
          <Logo tone={scrolled ? "dark" : "light"} />

          <nav className="navbar__nav" aria-label="التنقل الرئيسي">
            <ul>
              {siteConfig.nav.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className={active === item.id ? "is-active" : undefined}
                    aria-current={active === item.id ? "true" : undefined}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="navbar__actions">
            <button
              type="button"
              className="navbar__icon"
              onClick={() => setSearchOpen(true)}
              aria-label="البحث في الموقع"
              aria-haspopup="dialog"
            >
              <Search size={19} strokeWidth={1.5} aria-hidden="true" />
            </button>

            <button
              type="button"
              className="navbar__icon navbar__menu-btn"
              onClick={() => setMenuOpen(true)}
              aria-label="فتح قائمة التنقل"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
            >
              <Menu size={22} strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <SearchDialog open={searchOpen} onClose={() => setSearchOpen(false)} />
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} active={active} />
    </>
  );
}
