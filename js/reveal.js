/* =========================================================
   REVEAL.JS  
   Hace que los elementos con el atributo data-reveal aparezcan
   suavemente cuando entran en la pantalla al ir bajando.

   Usa IntersectionObserver: una función del navegador que avisa
   cuándo un elemento se vuelve visible. Es mucho más liviana que
   escuchar el evento "scroll" a cada pixel.
   ========================================================= */

// Avisa al HTML que este archivo cargó y no tiene errores.
// Si el aviso no llega, la red de seguridad del <head> muestra todo sin animación.
window.revealListo = true;

// Todos los elementos que marcamos en el HTML con data-reveal
const elementos = document.querySelectorAll("[data-reveal]");

// Si la persona prefiere sin animaciones, o el navegador es muy antiguo,
// mostramos todo de inmediato y terminamos aquí.
const sinAnimaciones = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const sinSoporte = !("IntersectionObserver" in window);

if (sinAnimaciones || sinSoporte) {
  elementos.forEach((el) => el.classList.add("visible"));
} else {
  // El observador revisa cada elemento y ejecuta esta función cuando cambia su visibilidad
  const observador = new IntersectionObserver(
    (entradas) => {
      entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
          // El elemento entró en pantalla: le ponemos la clase que lo muestra
          entrada.target.classList.add("visible");
          // Dejamos de observarlo: la animación ocurre una sola vez
          observador.unobserve(entrada.target);
        }
      });
    },
    {
      threshold: 0.15,                    // se activa cuando se ve al menos el 15% del elemento
      rootMargin: "0px 0px -60px 0px",    // y espera a que suba 60px desde el borde inferior
    }
  );

  // Le pedimos al observador que vigile cada elemento marcado
  elementos.forEach((el) => observador.observe(el));
}