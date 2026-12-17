/* =========================================================
   HORARIOS.JS
   Resalta en dorado la fila del día de hoy en la tabla de horarios.
   Guárdalo como js/horarios.js
   ========================================================= */


// new Date().getDay() devuelve un número: 0 = domingo, 1 = lunes ... 6 = sábado  
const hoy = new Date().getDay(); 

// Busca todas las filas que tengan el atributo data-dias (las del HTML)
const filas = document.querySelectorAll('tr[data-dias]');

filas.forEach((fila) => {
    // data-dias="1 2 3 4" -> se pasa a lista ["1","2","3","4"]
    const dias = fila.dataset.dias.split(' ');

    // Si el número de hoy está en esa lista, la fila es la de hoy
    if (dias.includes(String(hoy))){
        fila.classList.add('hoy');  // Añade la clase CSS que resalta la fila
    }


});