/* =========================================================
   CARTA.JS  (guárdalo como js/carta.js)
   Lee los platos desde data/carta.json y los dibuja en la página.
   Para cambiar la carta de un cliente NO hay que tocar este archivo:
   basta con editar data/carta.json (nombres, descripciones, precios, fotos).
   ========================================================= */

// Todo va dentro de una función que se ejecuta sola (IIFE),
// para que las variables no choquen con las de otros archivos JS.
(function () {

  const RUTA_DATOS = "data/carta.json";

  const zonaBotones = document.getElementById("carta-tabs");
  const zonaPlatos = document.getElementById("carta-grilla");
  if (!zonaBotones || !zonaPlatos) return;   // si la página no tiene carta, no se hace nada

  // Convierte 11900 en "$11.900" (formato de pesos chilenos)
  const formatoPrecio = new Intl.NumberFormat("es-CL", {
    style: "currency",
    currency: "CLP",
    maximumFractionDigits: 0,
  });


  function crear(etiqueta, clase, texto) {
    const el = document.createElement(etiqueta);
    if (clase) el.className = clase;
    if (texto) el.textContent = texto;
    return el;
  }

  // Muestra las tarjetas de UNA categoría
  function mostrarCategoria(categoria) {
    zonaPlatos.replaceChildren();   // vacía la grilla antes de dibujar

    categoria.platos.forEach((plato, i) => {
      // --- Tarjeta ---
      const tarjeta = crear("article", "plato");
      tarjeta.setAttribute("data-reveal", "");                 
      // Retraso escalonado: la primera espera .25s y cada una aparece .18s después de la anterior.
      // Para que aparezcan más rápido o más lento, se cambian estos dos numeros.
      tarjeta.style.setProperty("--retraso", 0.25 + i * 0.18 + "s");

      // --- Foto ---
      const figura = crear("figure", "plato-foto");
      const img = document.createElement("img");
      img.src = plato.imagen;
      img.alt = plato.nombre;
      img.loading = "lazy";           
      img.addEventListener("error", () => {
        img.remove();
        figura.classList.add("sin-foto");
      });
      figura.appendChild(img);

      // --- Texto: nombre, precio y descripción ---
      const info = crear("div", "plato-info");
      const cabecera = crear("div", "plato-cabecera");
      cabecera.appendChild(crear("h3", "", plato.nombre));
      cabecera.appendChild(crear("span", "plato-precio", formatoPrecio.format(plato.precio)));
      info.appendChild(cabecera);
      info.appendChild(crear("p", "plato-descripcion", plato.descripcion));

      tarjeta.append(figura, info);
      zonaPlatos.appendChild(tarjeta);
    });

    const nuevas = zonaPlatos.querySelectorAll("[data-reveal]");
    if (window.revelar) {
      window.revelar(nuevas);
    } else {
      nuevas.forEach((el) => el.classList.add("visible"));
    }
  }
  function crearBotones(categorias) {
    categorias.forEach((categoria, i) => {
      const boton = crear("button", "carta-tab", categoria.nombre);
      boton.type = "button";
      boton.setAttribute("aria-pressed", i === 0 ? "true" : "false");  

      boton.addEventListener("click", () => {
        zonaBotones.querySelectorAll(".carta-tab").forEach((b) => b.setAttribute("aria-pressed", "false"));
        boton.setAttribute("aria-pressed", "true");
        mostrarCategoria(categoria);
      });

      zonaBotones.appendChild(boton);
    });
  }

  fetch(RUTA_DATOS)
    .then((respuesta) => {
      if (!respuesta.ok) throw new Error("No se encontró " + RUTA_DATOS);
      return respuesta.json();
    })
    .then((datos) => {
      crearBotones(datos.categorias);
      mostrarCategoria(datos.categorias[0]);  
    })
    .catch(() => {
      zonaPlatos.replaceChildren(
        crear("p", "carta-error", "No pudimos cargar la carta")
      );
    });
})();