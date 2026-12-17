/* =========================================================
   VIDEO.JS  (guárdalo como js/video.js)
   Descarga y reproduce el video de la portada SOLO cuando conviene.
   No lo hace si la persona:
     - tiene activada la opción "reducir movimiento" en su dispositivo, o
     - tiene activado el ahorro de datos.
   En esos casos se queda la foto de respaldo (poster), sin gastar datos.
   ========================================================= */

// Todo va dentro de una función que se ejecuta sola (IIFE).
// Así las variables no chocan con las de otros archivos JS de la página.
(function () {

  // AJUSTE: pon false si NO quieres cargar el video en celulares (ahorra datos)
  const MOSTRAR_EN_CELULAR = true;

  const video = document.querySelector(".portada-video");
  if (!video) return;   // si la página no tiene video, no hacemos nada

  // Preguntas al navegador sobre las preferencias de la persona
  const reducirMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const ahorroDeDatos = navigator.connection && navigator.connection.saveData;
  const esCelular = window.matchMedia("(max-width: 640px)").matches;

  const debeReproducir = !reducirMovimiento && !ahorroDeDatos && (MOSTRAR_EN_CELULAR || !esCelular);

  if (debeReproducir) {
    // Recién ahora le damos al <source> su ruta real: eso inicia la descarga
    const fuente = video.querySelector("source[data-src]");
    fuente.src = fuente.dataset.src;
    video.load();

    // play() devuelve una promesa; si el navegador bloquea el autoplay,
    // el error se ignora y queda la foto de respaldo.
    video.play().catch(() => {});
  }
})();