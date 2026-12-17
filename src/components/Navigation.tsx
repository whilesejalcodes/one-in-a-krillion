import { useEffect, useState } from "react";
import {
  Menu,
  X,
  ArrowUp,
  User,
  Code2,
  Grid2X2,
  Trophy,
  Compass,
  Camera,
  Mail,
} from "lucide-react";

const navigationItems = [
  { label: "Surface", id: "surface", icon: ArrowUp },
  { label: "About Me", id: "about", icon: User },
  { label: "Skills", id: "skills", icon: Code2 },
  { label: "Projects", id: "projects", icon: Grid2X2 },
  { label: "Experience", id: "experience", icon: Trophy },
  { label: "Cinema", id: "cinema", icon: Compass },
  { label: "Snapshots", id: "snapshots", icon: Camera },
  { label: "Contact", id: "contact", icon: Mail },
];

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  function navigateTo(id: string) {
    setIsOpen(false);

    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
    });
  }

  useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  return (
    <>
      {/* Hamburger button */}
      <button
        className="menu-trigger"
        onClick={() => setIsOpen(true)}
        aria-label="Open navigation menu"
        aria-expanded={isOpen}
      >
        <Menu size={24} />
      </button>

      {/* Menu overlay */}
      {isOpen && (
        <div className="navigation-overlay" onClick={() => setIsOpen(false)}>
          <nav
            className="navigation-panel"
            aria-label="Portfolio navigation"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="navigation-header">
              <div>
                <p className="navigation-brand">ONE IN A KRILLION</p>

                <h2 className="navigation-title glitch-text">MENU</h2>
              </div>

              <button
                className="menu-close"
                onClick={() => setIsOpen(false)}
                aria-label="Close navigation menu"
                autoFocus
              >
                <X size={22} />
              </button>
            </div>

            <div className="navigation-divider">EXPLORE</div>

            <div className="navigation-grid">
              {navigationItems.map((item) => {
                const Icon = item.icon;

                return (
                  <button
                    key={item.id}
                    className="navigation-tile"
                    onClick={() => navigateTo(item.id)}
                  >
                    <Icon size={26} strokeWidth={1.8} />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="navigation-footer">
              SEJAL THAKUR · ONE IN A KRILLION
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
