"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform, useMotionValueEvent } from "framer-motion";
import { useLanguage } from "../context/LanguageContext";
import { LOGO_HANDOFF_SCROLL, LOGO_FADE_START, logoAutoProgress, logoProgress } from "../lib/logoScroll";

const handleSmoothScroll = (e, href, callback = null) => {
  if (href === "/") {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
    // Vuelve al inicio sin salir de la versión de idioma actual (/ o /es)
    window.history.pushState(null, "", window.location.pathname);
  } else if (href.includes("#")) {
    const targetId = href.replace(/.*\#/, "");
    const elem = document.getElementById(targetId);

    if (elem) {
      e.preventDefault();
      const offset = 80;
      const elementPosition = elem.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });

      window.history.pushState(null, "", href);
    }
  }

  if (callback) {
    callback();
  }
};

function InstrumentDeco({ visible = true }) {
  return (
    <div
      className={`absolute inset-0 pointer-events-none select-none overflow-hidden transition-opacity duration-500 ${
        visible ? "opacity-[0.04]" : "opacity-0"
      }`}
    >
      <svg width="100%" height="100%">
        <defs>
          <pattern id="orquesta-nav" x="0" y="0" width="300" height="76" patternUnits="userSpaceOnUse">
            
            {/* Trompeta */}
            <g transform="translate(15, 50) rotate(-15) scale(0.65)" fill="none" stroke="#facc15" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 12 H24 L32 4 V20 L24 12" />
              <line x1="12" y1="6" x2="12" y2="12" />
              <line x1="16" y1="6" x2="16" y2="12" />
              <line x1="20" y1="6" x2="20" y2="12" />
            </g>
            
            {/* Conga */}
            <g transform="translate(85, 15) rotate(12) scale(0.55)" fill="none" stroke="#facc15" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <ellipse cx="20" cy="10" rx="14" ry="5" />
              <path d="M6 10 C6 30 12 36 12 44 H28 C28 36 34 30 34 10" />
              <line x1="14" y1="15" x2="20" y2="44" />
              <line x1="26" y1="15" x2="20" y2="44" />
            </g>

            {/* Saxofón */}
            <g transform="translate(155, 45) rotate(22) scale(0.6)" fill="none" stroke="#facc15" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 28 C16 36 28 36 32 28 L22 18 C16 12 16 12 12 28 Z" />
              <path d="M12 28 C10 42 16 52 28 50 C40 48 42 42 40 10 Q40 4 34 4 H28" />
              <path d="M28 4 C26 2 20 2 18 4" />
              <circle cx="40" cy="18" r="2.5" fill="none" stroke="#facc15"/>
              <circle cx="40" cy="28" r="2.5" fill="none" stroke="#facc15"/>
              <circle cx="40" cy="38" r="2.5" fill="none" stroke="#facc15"/>
            </g>
            
            {/* Piano */}
            <g transform="translate(225, 20) rotate(-8) scale(0.45)" fill="none" stroke="#facc15" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <rect x="0" y="0" width="110" height="30" rx="3" />
              <line x1="11" y1="12" x2="11" y2="30" />
              <line x1="22" y1="12" x2="22" y2="30" />
              <line x1="33" y1="12" x2="33" y2="30" />
              <line x1="44" y1="12" x2="44" y2="30" />
              <line x1="55" y1="12" x2="55" y2="30" />
              <line x1="66" y1="12" x2="66" y2="30" />
              <line x1="77" y1="12" x2="77" y2="30" />
              <line x1="88" y1="12" x2="88" y2="30" />
              <line x1="99" y1="12" x2="99" y2="30" />
              <rect x="8.5" y="4" width="5" height="18" rx="1" fill="#facc15" stroke="none" />
              <rect x="19.5" y="4" width="5" height="18" rx="1" fill="#facc15" stroke="none" />
              <rect x="41.5" y="4" width="5" height="18" rx="1" fill="#facc15" stroke="none" />
              <rect x="52.5" y="4" width="5" height="18" rx="1" fill="#facc15" stroke="none" />
              <rect x="63.5" y="4" width="5" height="18" rx="1" fill="#facc15" stroke="none" />
              <rect x="85.5" y="4" width="5" height="18" rx="1" fill="#facc15" stroke="none" />
              <rect x="96.5" y="4" width="5" height="18" rx="1" fill="#facc15" stroke="none" />
            </g>

            {/* Estrella decorativa */}
            <text x="285" y="65" fontSize="18" fill="#16a34a" fontFamily="system-ui" transform="rotate(-15 285 65)">★</text>
          </pattern>
        </defs>

        <rect width="100%" height="100%" fill="url(#orquesta-nav)" />
      </svg>
    </div>
  );
}

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { lang, toggleLanguage, t } = useLanguage();

  // El logo del navbar aparece justo cuando llega el logo grande del Hero (ver Hero.jsx),
  // ya sea por el viaje automático o por el scroll
  const { scrollY } = useScroll();
  const navLogoProgress = useTransform([scrollY, logoAutoProgress], ([y, auto]) => logoProgress(y, auto));
  const navLogoOpacity = useTransform(navLogoProgress, [LOGO_FADE_START, 1], [0, 1]);
  // Logo clicable solo cuando ya ha llegado
  const [logoArrived, setLogoArrived] = useState(false);
  useMotionValueEvent(navLogoProgress, "change", (p) => setLogoArrived(p >= 1));
  useEffect(() => {
    setLogoArrived(navLogoProgress.get() >= 1);
  }, [navLogoProgress]);

  useEffect(() => {
    const onScroll = () => {
      // Fondo sólido al bajar de la portada (arriba se deja transparente para ver bien las fotos)
      setScrolled(window.scrollY > LOGO_HANDOFF_SCROLL);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { label: t.nav.music, href: "#music" },
    { label: t.nav.shows, href: "#shows" },
    { label: t.nav.gallery, href: "#gallery" },
    { label: t.nav.history, href: "#history" },
    { label: t.nav.contact, href: "#contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 w-full transition-all duration-500 px-4 sm:px-8 py-2.5 ${
        scrolled || menuOpen
          ? "bg-[#0d0906] border-b border-yellow-500/15 shadow-[0_4px_25px_rgba(0,0,0,0.85)]"
          : "bg-transparent border-b border-transparent shadow-none"
      }`}
    >
      <InstrumentDeco visible={scrolled || menuOpen} />
      <div className="relative z-10 max-w-7xl mx-auto w-full px-3 sm:px-6 lg:px-8">
        
        {/* DESKTOP / TABLET NAV GRID (3 columnas: 1fr | auto (centrado exacto) | 1fr) */}
        <div className="hidden md:grid grid-cols-[1fr_auto_1fr] items-center w-full">
          
          {/* COLUMNA 1 (IZQUIERDA): Logo desktop con alta visibilidad y contraste */}
          <div className="flex items-center justify-start">
            <motion.div style={{ opacity: navLogoOpacity }} className={logoArrived ? "" : "pointer-events-none"}>
            <Link
              href="/"
              onClick={(e) => handleSmoothScroll(e, "/")}
              title={t.nav.home}
              aria-label={t.nav.home}
              tabIndex={logoArrived ? 0 : -1}
              className="flex items-center gap-3 group cursor-pointer"
            >
              {/* Insignia Circular del Logo con fondo claro de alto contraste */}
              <div className="relative w-11 h-11 md:w-12 md:h-12 lg:w-14 lg:h-14 rounded-full bg-[#faf6ee] border-2 border-yellow-400 p-1 flex items-center justify-center shadow-[0_0_15px_rgba(245,158,11,0.4)] group-hover:shadow-[0_0_22px_rgba(211,84,0,0.7)] group-hover:border-yellow-300 group-hover:scale-105 transition-all duration-300 shrink-0">
                <img
                  data-nav-logo
                  src="/images/logos/logoSkaCubano_vectorizado.svg"
                  alt="Ska Cubano Logo"
                  className="w-full h-full object-contain"
                />
              </div>

              {/* Marca en Texto Retro (Ska Cubano) */}
              <div className="hidden xl:flex flex-col justify-center leading-none">
                <span className="font-bowlorama text-base lg:text-lg text-yellow-400 tracking-wide uppercase drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)] group-hover:text-yellow-300 transition-colors">
                  SKA CUBANO
                </span>
                <span className="text-[8px] font-mono text-amber-200/80 tracking-[0.25em] uppercase font-bold mt-0.5">
                  OFFICIAL SITE
                </span>
              </div>
            </Link>
            </motion.div>
          </div>

          {/* COLUMNA 2 (CENTRO EXACTO MATEMÁTICO): Menú de navegación tradicional */}
          <nav className="flex items-center justify-center gap-3 lg:gap-6 xl:gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={(e) => handleSmoothScroll(e, link.href)}
                className="relative py-1 text-[11px] md:text-xs lg:text-sm font-mono font-bold uppercase tracking-[0.1em] lg:tracking-[0.18em] xl:tracking-[0.2em] text-amber-100/90 hover:text-yellow-400 transition-colors duration-200 group drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] whitespace-nowrap"
              >
                {link.label}
                <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#d35400] scale-x-0 group-hover:scale-x-100 transition-transform duration-200 rounded-full" />
              </Link>
            ))}
          </nav>

          {/* COLUMNA 3 (DERECHA): Selector de Idioma & Redes Sociales */}
          <div className="flex items-center justify-end gap-2 lg:gap-4">
            {/* Botón de Idioma */}
            <button
              onClick={toggleLanguage}
              title={lang === "en" ? "Cambiar a Español" : "Switch to English"}
              className="flex items-center gap-1.5 px-2.5 py-1 rounded-sm border border-yellow-500/40 bg-[#1a120b] hover:bg-[#d35400] hover:text-black text-amber-200 transition-all duration-200 text-xs font-mono font-bold uppercase tracking-wider shadow-md cursor-pointer hover:scale-105 shrink-0"
            >
              <span className={`fi ${lang === "en" ? "fi-gb" : "fi-es"} rounded-xs shadow-sm`}></span>
              <span>{lang === "en" ? "EN" : "ES"}</span>
            </button>

            <div className="w-px h-4 bg-yellow-500/20 hidden lg:block" />

            {/* Redes Sociales */}
            <div className="hidden lg:flex items-center gap-2 shrink-0">
              <a
                href="https://facebook.com/skacubano"
                target="_blank"
                rel="noopener noreferrer"
                className="w-7 h-7 rounded-full border border-yellow-500/30 flex items-center justify-center text-amber-200/80 hover:text-yellow-400 hover:border-yellow-400 hover:bg-[#d35400]/20 transition-all duration-200 shadow-sm"
                aria-label="Facebook"
              >
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
              <a
                href="https://instagram.com/skacubano"
                target="_blank"
                rel="noopener noreferrer"
                className="w-7 h-7 rounded-full border border-yellow-500/30 flex items-center justify-center text-amber-200/80 hover:text-yellow-400 hover:border-yellow-400 hover:bg-[#d35400]/20 transition-all duration-200 shadow-sm"
                aria-label="Instagram"
              >
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>
              <a
                href="https://x.com/skcubano"
                target="_blank"
                rel="noopener noreferrer"
                className="w-7 h-7 rounded-full border border-yellow-500/30 flex items-center justify-center text-amber-200/80 hover:text-yellow-400 hover:border-yellow-400 hover:bg-[#d35400]/20 transition-all duration-200 shadow-sm"
                aria-label="X (Twitter)"
              >
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.748l7.73-8.835L2.25 2.25h6.918l4.254 5.622L18.244 2.25Zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
            </div>
          </div>

        </div>

        {/* CONTROLES MOBILE */}
        <div className="flex md:hidden items-center justify-between w-full">
          {/* Logo mobile circular animado de alto contraste */}
          <motion.div style={{ opacity: navLogoOpacity }} className={logoArrived ? "" : "pointer-events-none"}>
          <Link
            href="/"
            onClick={(e) => handleSmoothScroll(e, "/")}
            title={t.nav.home}
            tabIndex={logoArrived ? 0 : -1}
            className="flex items-center gap-2.5"
          >
            <div className="w-10 h-10 rounded-full bg-[#faf6ee] border-2 border-yellow-400 p-0.5 flex items-center justify-center shadow-[0_0_12px_rgba(245,158,11,0.4)] shrink-0">
              <img
                data-nav-logo
                src="/images/logos/logoSkaCubano_vectorizado.svg"
                alt="Ska Cubano Logo"
                className="w-full h-full object-contain"
              />
            </div>
            <span className="font-bowlorama text-sm text-yellow-400 tracking-wider uppercase drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]">
              SKA CUBANO
            </span>
          </Link>
          </motion.div>

          <div className="flex items-center gap-3 ml-auto">
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-1.5 px-2.5 py-1 rounded-sm border border-yellow-500/40 bg-[#1a120b] text-xs font-mono font-bold text-yellow-400"
            >
              <span className={`fi ${lang === "en" ? "fi-gb" : "fi-es"} rounded-xs shadow-sm`}></span>
              <span>{lang === "en" ? "EN" : "ES"}</span>
            </button>

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="p-1.5 text-yellow-400 hover:bg-yellow-500/10 rounded-sm focus:outline-none"
              aria-label={t.nav.toggleMenu}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                {menuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

      </div>

      {/* Menú desplegable mobile */}
      {menuOpen && (
        <div className="md:hidden relative overflow-hidden border-t border-yellow-900/30 bg-[#0d0906] px-6 py-6 shadow-2xl mt-3 rounded-b-lg">
          <InstrumentDeco visible={true} />
          <div className="relative z-10 flex flex-col gap-3">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={(e) => handleSmoothScroll(e, link.href, () => setMenuOpen(false))}
                className="px-4 py-2.5 text-sm font-mono font-bold uppercase tracking-wider text-amber-100 hover:text-yellow-400 hover:bg-[#d35400]/20 rounded-sm transition-all"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
