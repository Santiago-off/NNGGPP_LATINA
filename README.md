# Web de Nuevas Generaciones del PP — Distrito de Latina

Sitio web estático en **HTML5** para NNGG PP Latina: noticias, foro de
participación (lectura pública / publicación privada), eventos, mesas
informativas con mapa, enlaces a redes sociales y formularios para unirse
o visitar la sede del distrito.

No necesita servidor para funcionar: son archivos estáticos. Puedes abrirlo
en cualquier hosting (GitHub Pages, Netlify, Vercel, un hosting clásico…).

---

## 🗂️ Estructura

```
NNGGPP_LATINA/
├── index.html          Portada
├── noticias.html       Noticias (con filtros y vista de artículo)
├── foro.html           Foro de participación
├── eventos.html        Agenda de eventos (con inscripción)
├── mesas.html          Mesas informativas + mapa interactivo
├── unete.html          Inscripción online + datos de la sede
├── contacto.html       Formulario de contacto
└── assets/
    ├── css/estilos.css        Diseño (colores PP/NNGG)
    └── js/
        ├── datos.js           ⭐ TODO EL CONTENIDO SE EDITA AQUÍ
        ├── main.js            Cabecera, pie y utilidades comunes
        ├── formularios.js     Envío de formularios
        ├── foro.js            Lógica del foro
        └── mapa.js            Mapa de mesas (Leaflet)
```

---

## ✏️ Cómo actualizar el contenido

Casi todo se edita en **`assets/js/datos.js`**, sin tocar el HTML:

- **Datos de la sede, email, teléfono, WhatsApp** → objeto `CONFIG`.
- **Redes sociales** → lista `CONFIG.redes` (pon vuestras URLs reales).
- **Noticias** → lista `NOTICIAS`.
- **Eventos** → lista `EVENTOS`.
- **Mesas y ubicaciones del mapa** → lista `MESAS` (con `lat`/`lng`).
- **Hilos de ejemplo del foro** → lista `HILOS_FORO`.

Los valores marcados con `⚠️ REVISAR` son de ejemplo. **Sustitúyelos por los
reales antes de publicar** (dirección de la sede, teléfono, redes, etc.).

---

## 📨 Recibir los formularios por correo (sin backend)

Por defecto los formularios funcionan en **modo demostración** (validan pero
no envían). Para recibir de verdad las inscripciones y mensajes:

1. Crea una cuenta gratuita en [Formspree](https://formspree.io) (u otro
   servicio similar) y genera un formulario.
2. Copia tu *endpoint* (algo como `https://formspree.io/f/xxxxxxx`).
3. Pégalo en `datos.js` → `CONFIG.formEndpoint`.

A partir de ahí, las solicitudes de "Únete", contacto e inscripción a
eventos llegarán a vuestro correo.

---

## 💬 Sobre el foro (lectura pública / publicación privada)

El foro **permite leer a cualquiera** y **reserva la publicación a miembros**.
En esta versión estática funciona como **demostración**: la identificación y
los mensajes nuevos se guardan sólo en el navegador de cada persona
(`localStorage`), no en un servidor compartido.

**Para un foro real** necesitas un backend que:

1. Autentique a los miembros (login de verdad).
2. Guarde los hilos en una base de datos compartida.
3. Permita moderar antes de publicar.

Opciones recomendadas (de menor a mayor esfuerzo):

- **Discourse** alojado e incrustado en `foro.html` (lo más rápido y robusto).
- **Supabase** o **Firebase** (auth + base de datos) con poco código.
- Un backend propio (Node, PHP, etc.).

El diseño y la interfaz ya están listos; sólo habría que conectar los datos.

---

## 🗺️ Mapa

Usa **Leaflet** con mapas de **OpenStreetMap** (gratis, sin clave de API).
Edita las ubicaciones y las coordenadas de las mesas en `MESAS` (`datos.js`).
Ajusta también `CONFIG.sede.lat` / `CONFIG.sede.lng` a la sede real.

---

## 🚀 Publicar la web

**Opción rápida — GitHub Pages:**
1. Sube el repositorio a GitHub.
2. *Settings → Pages → Deploy from a branch →* elige la rama y `/root`.
3. En unos minutos tendrás una URL pública.

**Otras opciones:** Netlify o Vercel (arrastrar la carpeta), o cualquier
hosting subiendo los archivos por FTP.

---

## ⚖️ Pendiente antes de publicar

- [ ] Rellenar datos reales en `datos.js` (sede, teléfono, email, redes).
- [ ] Redactar los textos legales: **Aviso legal**, **Privacidad** y **Cookies**
      (enlaces en el pie), obligatorios por el RGPD al recoger datos.
- [ ] Configurar `CONFIG.formEndpoint` para recibir los formularios.
- [ ] Sustituir el logotipo "NG" por vuestra imagen de marca si la tenéis.
- [ ] Revisar las coordenadas del mapa.

---

Hecho con HTML5, CSS y JavaScript (sin dependencias de build). Leaflet y las
tipografías se cargan por CDN.
