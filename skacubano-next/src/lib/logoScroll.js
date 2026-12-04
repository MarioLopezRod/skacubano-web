import { motionValue } from "framer-motion";

// Scroll (px) en el que el logo grande del Hero termina de subir y encogerse hasta el navbar.
// A partir de aquí el navbar muestra su fondo sólido.
export const LOGO_HANDOFF_SCROLL = 220;

// Último tramo del recorrido (0..1) en el que el logo del Hero se funde con el del navbar
export const LOGO_FADE_START = 0.8;

// El logo se queda en el centro este tiempo (s) para que se vea, y luego sube solo al navbar
// sin que haga falta hacer scroll. Si el visitante hace scroll antes, el scroll manda.
export const LOGO_AUTO_DELAY = 1.4;
export const LOGO_AUTO_DURATION = 1.1;

// Progreso (0..1) del viaje automático del logo. Lo anima el Hero y lo lee el Navbar,
// por eso es un valor compartido a nivel de módulo y no estado de React.
export const logoAutoProgress = motionValue(0);

// Progreso real del viaje: el mayor entre el automático y el que marca el scroll
export const logoProgress = (scrollY, auto) =>
  Math.max(auto, Math.min(Math.max(scrollY / LOGO_HANDOFF_SCROLL, 0), 1));
