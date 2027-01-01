# CLAUDE.md: Landing page MMercedesEnglish

Repo de GitHub Pages de MMercedesEnglish. Sitio estático: no hay build, no hay backend. Lo que está en la raíz del repo es lo que se publica.

URL publicada: https://mmercedesenglish.com/
Última revisión de este archivo contra el repo y la página en vivo: 28 dic 2026.

Las microclases (`microclase-*.html`, `.pptx`, `audio/`, `tools/`) se rigen por `AGENTS.md`. Este archivo cubre la landing (`index.html`) y sus recursos.

## Cómo trabajar

- Respuestas breves y directas. Sin adulación. Si algo está mal o es una mala decisión, dilo.
- Antes de editar, lee el archivo actual del repo. Nunca partas de una copia antigua ni de memoria.
- Trabaja en una rama nueva por cambio. Muestra el `git diff` antes de cada commit y espera aprobación.
- No abras pull request salvo que Mercedes lo pida. Ella fusiona.
- Cambia solo lo pedido. Después de editar, verifica con diff que nada más se movió.
- No generes contenido, imágenes ni secciones nuevas si no se pidieron. Espera parámetros.
- Revisa el resultado antes de entregarlo: abre la página en local y comprueba enlaces, anclas y vista móvil.
- Si Mercedes corrige algo y da su razonamiento, aplica la corrección. No le expliques de vuelta su propio argumento.
- Prueba en local con `python3 -m http.server` desde la raíz del repo. En `localhost` y `127.0.0.1`, `app.js` intenta cargar `diagnostics.js`, que no está en el repo: ese error 404 en la consola es esperado.
- `index.html`, `styles.css`, `app.js` y este archivo usan saltos de línea CRLF. Consérvalos al editar.

## Estructura del repo

- `index.html`: página principal (unos 34 KB), sin CSS ni JS integrados.
- `styles.css`: estilos de la landing.
- `app.js`: menú móvil, mini práctica, asistente de consulta por WhatsApp, scrollytelling del método y carga de la escena 3D.
- `contador.js`: contador de visitas y clics. Cada página contada lo carga con una línea antes de `</body>`.
- `assets/`: `scene.js` (resaltador 3D, Three.js, 536 KB), `highlighter.svg` (resaltador fijo de respaldo), `fonts/`, `tabla-tiempos.png`, `social-preview.png` y `favicon.svg`.
- `tips/`: lecciones web de los reels. `tips/index.html`, `lecciones.json` y una carpeta por lección. Enlazada desde Recursos y el pie de la portada.
- `guia-inicio-clases.html`: guía de inicio de clases, con `noindex`. No va en el sitemap.
- `mapa-16-tiempos-verbales.png`: tabla de tiempos verbales.
- `flashcards_gramatica_ingles_v3.html`: tarjetas interactivas, enlazadas desde Recursos.
- `microclase-*.html`, `microclase-*.pptx`, `microclase-marca-mm.webp`, `audio/`, `tools/`: microclases. Ver `AGENTS.md`.
- `CNAME`: dominio propio. No borrar ni editar: sin él, la página deja de responder en `mmercedesenglish.com`.
- `sitemap.xml`: portada, Tips y cada lección. Al publicar una lección nueva en `tips/`, agrega su URL aquí.
- `404.html`, `robots.txt`.
- `recursos/` y `microclases/`: enlaces cortos para redes (`mmercedesenglish.com/recursos/` y `/microclases/`). Redirigen a `/#recursos` y `/#microclases`. Úsalos en Instagram y TikTok: algunos navegadores de apps pierden el `#` del enlace. `app.js` además vuelve a llevar a la sección del ancla al terminar de cargar. Nunca borrarlos mientras estén en las bios.
- `AGENTS.md`: instrucciones para Codex y otros agentes, centradas en las microclases.
- `README.md`: contiene una versión antigua de la landing. La clave de Brevo que aparece ahí está desactivada (confirmado).

Confirma con `ls` si hay más archivos antes de asumir que esta lista está completa.

## Estado de la página (revisión del 28 dic 2026)

Diseño vigente desde el 21 oct 2026 (PR #23). Las secciones no llevan número visible. En orden, con su ancla:

1. Inicio (`#inicio`): "Aprende a comunicarte en inglés.", tarjeta "Good morning." y resaltador 3D.
2. La forma MMercedesEnglish (`#metodo`): 4 pasos, con scrollytelling.
3. Una pequeña práctica (`#prueba`): mini práctica interactiva de saludos.
4. Microclases gratis (`#microclases`): cuatro tarjetas que enlazan `microclase-*.html`. Sin duración visible.
5. Clases para tus objetivos (`#programa`).
6. Para seguir practicando (`#recursos`).
7. Primeros Pasos en Inglés (`#guia`): formulario de Brevo.
8. Detrás de MMercedesEnglish (`#mercedes`): texto en primera persona con la formación de Mercedes (PR #25). Foto real aprobada por Mercedes el 1 ene 2027 (`mercedes-about.webp`, 4:5, blusa navy de cuello en V, sonriendo, de frente, recortada de la cabeza a un poco debajo de los hombros; solo ajuste de luz y color, sin retoque de rostro ni volteo) sobre la firma "Mercedes.".
9. Voces de la comunidad (`#testimonios`).
10. Antes de empezar (`#faq`).
11. Hablemos de tu inglés (`#contacto`): asistente de 3 pasos que arma un mensaje de WhatsApp en el navegador.

Además, Privacidad (`#privacidad`), que se despliega.

Contenido vigente:

- Clases individuales: USD 40 al mes, 8 clases de 40 minutos y material digital. Se puede pagar en dos cuotas quincenales de USD 20.
- Clases grupales: USD 25 al mes por persona, grupos de 3 a 4. Se puede pagar en dos cuotas quincenales de USD 12,5.
- Inglés temático: precio a convenir.
- Evaluación diagnóstica independiente: USD 10, informe en 48 horas.
- Pagos en divisas o en bolívares al cambio del BCV, coordinados por WhatsApp. Pago Móvil para Venezuela, Zelle para otros países.
- Recursos sin registro: tabla de tiempos verbales, tarjetas de gramática y Tips de inglés. Los Cimientos del Inglés (Módulo 1) se entrega en la bienvenida del canal de WhatsApp.
- Testimonios anonimizados ("Mamá de una estudiante", "Estudiante").

El formulario de Brevo se probó de punta a punta en octubre de 2026 y funcionaba.

## Movimiento y efectos

- Inicio: resaltador 3D animado (`assets/scene.js`), cargado desde `app.js`. No se carga con movimiento reducido del sistema, ahorro de datos, `?movimiento=reducido` ni `?sin3d`; en esos casos queda la ilustración fija.
- Scrollytelling en `#metodo` (10 dic 2026, PR #32): el paso del centro de la pantalla se resalta, los demás se atenúan y una línea amarilla avanza junto a los pasos. Código: último bloque de `app.js` y reglas `.method-steps.story` al final de `styles.css`. No se activa con movimiento reducido. Al imprimir se ve completo.
- Decisión de Mercedes (10 dic 2026): no agregar más parallax ni efectos 3D. Reemplazada el 1 ene 2027: Mercedes pidió y aprobó más movimiento.
- Movimiento 3D al hacer scroll (1 ene 2027, rama `feat/mas-movimiento`): títulos, tarjetas de microclases, planes, recursos, práctica, foto, testimonios y FAQ entran girando desde distintos lados y quedan con una leve inclinación. El giro sigue al scroll con retraso suave. Planes y testimonios pasaron a tarjetas con fondo y sombra (clase `.m3d`). Código: bloque «Movimiento 3D» al final de `app.js` y reglas `.m3d` en `styles.css`. No se activa con movimiento reducido; con «Pausar movimiento» todo queda en su posición final.

## Reglas que no se rompen

- Seguridad: nunca claves API ni tokens en el JavaScript del cliente. Una versión anterior expuso una clave de Brevo. Ya está desactivada. Antes de cada commit, busca con grep patrones como `api-key`, `xkeysib` y `Bearer`.
- Formulario de Brevo: no modificar su código ni los IDs. Está apuntado a la lista ID 2 ("Suscriptores Ebook Gratis"). No crear otro formulario ni otra lista.
- Privacidad: no mostrar nombres ni usuarios de quienes dan testimonios.
- Pagos: se coordinan directamente con Mercedes, fuera de cualquier plataforma. No agregar pasarelas ni botones de pago a la página.
- Peso: no incrustar imágenes en base64 dentro del HTML. Usar archivos relativos. Una imagen de 2.4MB incrustada ya frenó la carga en el pasado.
- Enlaces: relativos o con hash. Nunca rutas locales de la computadora.
- Español: neutro latinoamericano, con "tú". Sin voseo.

## Sistema visual

- Paleta: navy `#0D1B3E`, amarillo `#FFD23F`, crema `#FFFBF0`. El dorado `#BE9100` no es color principal de marca; en la landing se usa solo en detalles finos (contorno de foco y dos bordes) y se conserva así por decisión de Mercedes. El verde solo indica algo correcto.
- Tipografía: BigShoulders Bold (títulos), WorkSans (texto) y Lora Italic (frases en itálica), servidas desde `assets/fonts/`.
- Tagline fijo: "Tiny Tips, Big Progress".
- Mercedes aparece solo en foto real o en video grabado en persona (regla del 11 dic 2026). Ningún avatar generado con IA, ni ilustrado ni animado. El archivo del avatar ilustrado se retiró del repo el 28 dic 2026.
- En fotos: suéter negro de cuello en V o azul marino, jeans oscuros, lentes rectangulares color vino o negros y aros dorados pequeños o medianos. Un solo prop por pieza.
- No modificar las fotos ni inventar variantes. Si hace falta una imagen con Mercedes, pide la foto.

## Integraciones externas

- Dominio: `mmercedesenglish.com`, comprado en Namecheap el 13 dic 2026 y conectado a GitHub Pages con HTTPS. La dirección `marraiz2024-lgtm.github.io` redirige. Usa siempre el dominio propio en enlaces públicos.
- Visitas: GoatCounter (28 dic 2026), sin cookies. Panel en `mmercedesenglish.goatcounter.com`, con la cuenta de Mercedes. Cuenta la portada, Tips y las lecciones, además de los clics en WhatsApp, canal, redes y recursos y los envíos del formulario de la guía. Toda lección nueva en `tips/` lleva `<script src="../../contador.js" defer></script>` antes de `</body>`. `assets/goatcounter-count.js` es una copia del script oficial (licencia ISC). Nunca enviar al contador nombres, correos ni respuestas.
- Brevo: workflow con un disparador (contacto agregado a la lista 2). Envía la plantilla "Welcome Email on List Addition" con el enlace a Primeros Pasos en Inglés (Nivel 0).
- ManyChat (plan gratuito): dos flujos en Instagram ligados a publicaciones concretas. PRIMERO entrega Primeros Pasos. CIMIENTOS entrega El Inglés del Presente.
- WhatsApp: número y canal ya enlazados en la página. Los textos prellenados van codificados en la URL. Conservar la codificación al editar.
- Google Drive: los recursos descargables deben seguir con permiso público. Verifica el enlace antes de publicar cambios que lo toquen.

## Pendientes

Bloqueante:

- Dirección física para correos salientes (requisito CAN-SPAM). Pospuesto. Opciones: apartado postal USPS o buzón privado. Hasta resolverlo, el envío masivo no está completo.

Marca:

- Foto de "Detrás de MMercedesEnglish": resuelta el 1 ene 2027 con una foto en blusa navy y sonriendo, elegida por Mercedes. Los lentes son rosados, no color vino: es su par real.
