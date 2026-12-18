import { useState } from "react";
import { Menu, X } from "lucide-react";
import { navigation, personalInfo } from "../../data/portfolio";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <nav className="floating-navbar" aria-label="Main navigation">
        <a
          href="#home"
          className="nav-brand"
          onClick={() => setMenuOpen(false)}
        >
          {personalInfo.firstName}
          <span>.</span>
        </a>

        <div className="desktop-navigation">
          {navigation.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </div>

        <a href="#contact" className="nav-contact-button">
          Let's Talk
        </a>

        <button
          type="button"
          className="mobile-menu-toggle"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {menuOpen && (
          <div
            id="mobile-navigation"
            className="mobile-navigation"
          >
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </div>
        )}
      </nav>
    </header>
  );
}