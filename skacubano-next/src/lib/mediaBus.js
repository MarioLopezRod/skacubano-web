// Coordina todo lo que suena en la web (fragmentos de la discografía y vídeos de YouTube)
// para que nunca suenen dos cosas a la vez: quien empieza a sonar avisa, y los demás se pausan.

const EVENT = "skacubano:media-play";

// Avisa de que "id" acaba de empezar a sonar
export function announcePlay(id) {
  window.dispatchEvent(new CustomEvent(EVENT, { detail: { id } }));
}

// Llama a "pause" cuando empieza a sonar otra cosa distinta de "id". Devuelve la función para dejar de escuchar.
export function onOtherMediaPlay(id, pause) {
  const handler = (e) => {
    if (e.detail?.id !== id) pause();
  };
  window.addEventListener(EVENT, handler);
  return () => window.removeEventListener(EVENT, handler);
}
