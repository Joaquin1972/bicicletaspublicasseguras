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

  /* Carruseles de vídeos y de fotos. Sin JS la pista ya se desliza
     (scroll-snap); esto añade los botones y el contador, y pausa el vídeo que
     sale de la vista. Los botones se marcan con aria-disabled y no con
     disabled, para que el foco no se pierda al llegar al final. */
  function iniciarCarrusel(c) {
    var pista = c.querySelector('[data-carrusel-pista]');
    var anterior = c.querySelector('[data-carrusel-anterior]');
    var siguiente = c.querySelector('[data-carrusel-siguiente]');
    var posicion = c.querySelector('[data-carrusel-posicion]');
    var diapositivas = pista ? pista.children : [];
    if (!pista || !anterior || !siguiente || !posicion || diapositivas.length < 2) return;

    var reducir = window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var actual = -1;
    var pendiente = false;

    // Distancia entre dos diapositivas seguidas (ancho + hueco).
    function paso() {
      return diapositivas[1].offsetLeft - diapositivas[0].offsetLeft || pista.clientWidth;
    }

    function pintar() {
      pendiente = false;
      var i = Math.max(0, Math.min(diapositivas.length - 1, Math.round(pista.scrollLeft / paso())));
      if (i === actual) return;
      actual = i;
      Array.prototype.forEach.call(pista.querySelectorAll('video'), function (v) {
        if (!diapositivas[i].contains(v) && !v.paused) v.pause();
      });
      posicion.textContent = String(i + 1);
      anterior.setAttribute('aria-disabled', String(i === 0));
      siguiente.setAttribute('aria-disabled', String(i === diapositivas.length - 1));
    }

    function ir(i) {
      if (i < 0 || i >= diapositivas.length) return;
      pista.scrollTo({ left: i * paso(), behavior: reducir ? 'auto' : 'smooth' });
    }

    anterior.addEventListener('click', function () { ir(actual - 1); });
    siguiente.addEventListener('click', function () { ir(actual + 1); });
    pista.addEventListener('scroll', function () {
      if (pendiente) return;
      pendiente = true;
      window.requestAnimationFrame(pintar);
    }, { passive: true });

    pintar();
  }

  iniciarContador();
  Array.prototype.forEach.call(document.querySelectorAll('[data-carrusel]'), iniciarCarrusel);
})();
