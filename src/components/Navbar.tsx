import { useState } from "react";
import { Menu, User, X } from "lucide-react";
import { Button } from "./Button";

export interface NavItem {
  label: string;
  href: string;
}

interface NavbarProps {
  logoSrc: string;
  logoAlt?: string;
  brandName?: string;
  navItems?: NavItem[];
  onRegisterClick?: () => void;
  onUserClick?: () => void;
}

const DEFAULT_NAV_ITEMS: NavItem[] = [
  { label: "Inicio", href: "#inicio" },
  { label: "¿Quiénes somos?", href: "#quienes-somos" },
  { label: "Actividades", href: "#actividades" },
  { label: "Participa", href: "#participa" },
];

export function Navbar({
  logoSrc,
  logoAlt = "Logo Manos a la Obra",
  brandName = "Manos a la Obra",
  navItems = DEFAULT_NAV_ITEMS,
  onRegisterClick,
  onUserClick,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="w-full rounded-b-3xl bg-linear-to-r from-[#0a29d6] via-[#071f9e] to-[#04104d] text-white shadow-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <a
          href="#inicio"
          className="flex shrink-0 items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-lg"
        >
          <img
            src={logoSrc}
            alt={logoAlt}
            className="h-14 w-auto object-contain filter-[drop-shadow(0.8px_0_0_#fff)_drop-shadow(-0.8px_0_0_#fff)_drop-shadow(0_0.8px_0_#fff)_drop-shadow(0_-0.8px_0_#fff)]"
          />
          <span className="text-base font-bold tracking-tight text-white sm:text-xl whitespace-nowrap">
            {brandName}
          </span>
        </a>

        <div className="hidden lg:flex items-center gap-8">
          <nav
            aria-label="Navegación principal"
            className="flex items-center gap-7"
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-white/95 transition hover:text-white hover:underline underline-offset-4 whitespace-nowrap"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Button
              variant="solid-white"
              onClick={onRegisterClick}
              className="px-6 py-2.5 text-sm"
            >
              Regístrate
            </Button>

            <Button
              variant="outline-white"
              onClick={onUserClick}
              leftIcon={<User className="h-4 w-4" />}
              className="px-5 py-2.5 text-sm"
            >
              Usuario
            </Button>
          </div>
        </div>

        <button
          type="button"
          aria-label={mobileMenuOpen ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={mobileMenuOpen}
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-lg p-2 text-white hover:bg-white/10 lg:hidden cursor-pointer"
        >
          {mobileMenuOpen ? (
            <X className="h-6 w-6" />
          ) : (
            <Menu className="h-6 w-6" />
          )}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="border-t border-white/15 px-4 pb-5 pt-3 lg:hidden">
          <nav aria-label="Navegación móvil" className="flex flex-col gap-3">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg px-2 py-1.5 text-sm font-medium text-white/95 hover:bg-white/10"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="mt-4 flex flex-col gap-2.5 sm:flex-row">
            <Button
              variant="solid-white"
              fullWidth
              onClick={() => {
                setMobileMenuOpen(false);
                onRegisterClick?.();
              }}
              className="py-2.5 text-sm"
            >
              Regístrate
            </Button>

            <Button
              variant="outline-white"
              fullWidth
              leftIcon={<User className="h-4 w-4" />}
              onClick={() => {
                setMobileMenuOpen(false);
                onUserClick?.();
              }}
              className="py-2.5 text-sm"
            >
              Usuario
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
