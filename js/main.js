/*
 * Plataforma por unas Bicicletas Públicas Seguras en Zaragoza
 * JavaScript mínimo. La web funciona sin JS salvo el contador del hero.
 */
(function () {
  'use strict';

  var DIA = 86400000;

  /* Días naturales completos entre data-desde (AAAA-MM-DD) y hoy, en la fecha
     local de quien visita. Se comparan medianoches UTC para que el cambio de
     hora no reste ni sume un día. */
  function diasDesde(iso) {
    var p = iso.split('-');
    var inicio = Date.UTC(+p[0], +p[1] - 1, +p[2]);
    var ahora = new Date();
    var hoy = Date.UTC(ahora.getFullYear(), ahora.getMonth(), ahora.getDate());
    return Math.max(0, Math.floor((hoy - inicio) / DIA));
  }

  /* Contador de días sin respuesta. Es la ÚNICA animación de la página
     (CLAUDE.md §4) y no se anima con prefers-reduced-motion. */
  function iniciarContador() {
    var el = document.querySelector('[data-desde]');
    if (!el) return;

    var total = diasDesde(el.getAttribute('data-desde'));
    var cifras = String(total).length;

    // Reserva el ancho final (cifras tabulares) para que nada salte al contar.
    el.style.minWidth = cifras + 'ch';

    var reducir = window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reducir || !window.requestAnimationFrame) {
      el.textContent = String(total);
      return;
    }

    var duracion = 1200;
    var t0 = null;

    function paso(t) {
      if (t0 === null) t0 = t;
      var k = Math.min(1, (t - t0) / duracion);
      var suave = 1 - Math.pow(1 - k, 3); // ease-out cúbico
      el.textContent = String(Math.round(total * suave));
      if (k < 1) window.requestAnimationFrame(paso);
    }

    window.requestAnimationFrame(paso);
  }

  iniciarContador();
})();
