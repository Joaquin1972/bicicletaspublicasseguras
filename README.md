# Plataforma por unas Bicicletas Públicas Seguras en Zaragoza

Web del colectivo ciudadano de personas usuarias de Bizi Zaragoza que han sufrido
caídas: datos con su fuente, lo que pedimos y qué hacer si te has caído.

**Versión de prueba:** https://joaquin1972.github.io/bicicletaspublicasseguras/

> Esta web no está vinculada al Ayuntamiento de Zaragoza, a Bizi Zaragoza ni a la
> UTE Serveo-PBSC.

## Contacto y enlaces

- Cuestionario de caídas: https://forms.gle/cZX9AiVcX9LEc5qS9
- Correo: bicicletaspublicasseguras@gmail.com
- Instagram: [@bicicletaspublicasseguras](https://www.instagram.com/bicicletaspublicasseguras/)
- X: [@cerocaidasbizi](https://x.com/cerocaidasbizi)
- Micromecenazgo del informe técnico: https://donio.es/historia/603

## Cómo está hecha

HTML, CSS y JavaScript, sin frameworks ni paso de compilación: lo que hay en el
repositorio es exactamente lo que se publica. La única dependencia externa es la
tipografía Archivo, que se carga desde jsDelivr. Sin cookies ni herramientas de
seguimiento.

```
index.html        la página
css/styles.css    estilos, pensados primero para el móvil
js/main.js        contador de días sin respuesta
assets/           logo y fotografías
```

## Verla en tu ordenador

Abre `index.html` en el navegador, o sirve la carpeta con:

```
python -m http.server 8000
```

y entra en http://localhost:8000.

## Criterios

- Cada cifra lleva su fuente.
- Las cifras oficiales y las del cuestionario de la Plataforma van en secciones
  separadas.
- Los datos del cuestionario se publican solo agregados y anónimos. Nada de
  respuestas individuales ni testimonios sin permiso escrito de la persona.
- Las caídas se registran en el cuestionario de Google, que se enlaza: la web no
  recoge datos.
- Debe verse sin desbordes de 320 a 1440 px de ancho, con foco de teclado visible
  y contraste suficiente.

## Antes de publicar en el dominio definitivo

- Quitar de `index.html` la línea `<meta name="robots" content="noindex, nofollow">`.
- Añadir `canonical`, `og:url` y `og:image`.
