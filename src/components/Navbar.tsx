import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Phone, ChevronDown } from "lucide-react";
import logo from "@/assets/logo-gf-new.svg";

const serviceItems = [
  { label: "Dératisation", path: "/deratisation" },
  { label: "Guêpes & Frelons", path: "/guepes-frelons" },
  { label: "Cafards & Blattes", path: "/cafards-blattes" },
  { label: "Désinsectisation", path: "/desinsectisation" },
  { label: "Punaises de lit", path: "/punaises-de-lit" },
  { label: "Chenilles processionnaires", path: "/chenilles-processionnaires" },
  { label: "Taupes", path: "/taupes" },
  { label: "Dépigeonnage", path: "/depigeonnage" },
];

const navItems = [
  { label: "Accueil", path: "/" },
  { label: "Professionnels", path: "/deratisation-professionnels" },
  { label: "À propos", path: "/a-propos" },
  { label: "Contact", path: "/contact" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    setServicesOpen(false);
    setMobileServicesOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [location.pathname]);

  const servicePaths = serviceItems.map((s) => s.path);
  const isServiceActive = servicePaths.includes(location.pathname);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-primary shadow-lg" : "bg-primary/95"
      }`}
    >
      <div className="flex w-full items-center justify-between px-6 py-1">
        {/* Logo — flush left, tall */}
        <Link to="/" className="flex-shrink-0">
          <img
            src={logo}
            alt="GF Nuisibles"
            className="h-20 w-auto"
          />
        </Link>

        {/* Desktop nav — centered */}
        <div className="hidden flex-1 items-center justify-center gap-6 xl:flex">
          <Link
            to="/"
            className={`font-heading text-[1.1rem] font-medium transition-colors hover:text-accent ${
              location.pathname === "/" ? "text-accent" : "text-primary-foreground/80"
            }`}
          >
            Accueil
          </Link>

          {/* Services dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button
              onClick={() => setServicesOpen(!servicesOpen)}
              aria-expanded={servicesOpen}
              aria-haspopup="true"
              className={`flex items-center gap-1 font-heading text-[1.1rem] font-medium transition-colors hover:text-accent ${
                isServiceActive || servicesOpen ? "text-accent" : "text-primary-foreground/80"
              }`}
            >
              Nos services
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${
                  servicesOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {/* Always in the HTML so crawlers read these links; hidden with CSS when closed. */}
            <div className={`absolute left-1/2 top-full z-50 w-60 -translate-x-1/2 pt-2 ${servicesOpen ? "" : "hidden"}`}>
              <div className="overflow-hidden rounded-lg border border-primary-foreground/10 bg-primary shadow-xl">
                {serviceItems.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`block px-5 py-3 font-heading text-sm font-medium transition-colors hover:bg-primary-foreground/10 hover:text-accent ${
                      location.pathname === item.path
                        ? "bg-primary-foreground/10 text-accent"
                        : "text-primary-foreground/80"
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {navItems
            .filter((item) => item.path !== "/")
            .map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`font-heading text-[1.1rem] font-medium transition-colors hover:text-accent ${
                  location.pathname === item.path
                    ? "text-accent"
                    : "text-primary-foreground/80"
                }`}
              >
                {item.label}
              </Link>
            ))}
        </div>

        {/* Phone CTA — flush right */}
        <a
          href="tel:0765256792"
          className="hidden flex-shrink-0 items-center gap-2 rounded-lg bg-accent px-5 py-2.5 font-heading text-base font-bold text-accent-foreground transition-colors hover:bg-orange-hover md:flex"
        >
          <Phone className="h-5 w-5" />
          07 65 25 67 92
        </a>

        {/* Mobile toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Fermer le menu" : "Ouvrir le menu"}
          className="text-primary-foreground xl:hidden"
        >
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="border-t border-primary-foreground/10 bg-primary xl:hidden">
          <div className="flex flex-col gap-1 px-4 py-4">
            <Link
              to="/"
              className={`rounded-md px-3 py-2 font-heading text-sm font-medium transition-colors ${
                location.pathname === "/"
                  ? "bg-accent text-accent-foreground"
                  : "text-primary-foreground/80 hover:bg-primary-foreground/10"
              }`}
            >
              Accueil
            </Link>

            {/* Mobile services group */}
            <button
              onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
              aria-expanded={mobileServicesOpen}
              className={`flex items-center justify-between rounded-md px-3 py-2 font-heading text-sm font-medium transition-colors ${
                isServiceActive
                  ? "bg-accent text-accent-foreground"
                  : "text-primary-foreground/80 hover:bg-primary-foreground/10"
              }`}
            >
              Nos services
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${
                  mobileServicesOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            {mobileServicesOpen && (
              <div className="ml-4 flex flex-col gap-1 border-l border-primary-foreground/15 pl-3">
                {serviceItems.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`rounded-md px-3 py-2 text-sm transition-colors ${
                      location.pathname === item.path
                        ? "bg-accent text-accent-foreground"
                        : "text-primary-foreground/80 hover:bg-primary-foreground/10"
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            )}

            {navItems
              .filter((item) => item.path !== "/")
              .map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`rounded-md px-3 py-2 font-heading text-sm font-medium transition-colors ${
                    location.pathname === item.path
                      ? "bg-accent text-accent-foreground"
                      : "text-primary-foreground/80 hover:bg-primary-foreground/10"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            <a
              href="tel:0765256792"
              className="mt-2 flex items-center justify-center gap-2 rounded-lg bg-accent px-4 py-3 font-heading text-sm font-bold text-accent-foreground"
            >
              <Phone className="h-4 w-4" />
              07 65 25 67 92
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
