Quiero crear una aplicación web estática orientada a móvil (portrait) que simule sacar un gachapon en primera persona con estética de videojuego arcade / JRPG de 16 bits. La web se alojará en GitHub Pages, por lo que debe usar exclusivamente HTML5, CSS3 y JavaScript Vanilla (sin bundlers complejos) y rutas estrictamente relativas (`./assets/...`).

### 1. Estructura de archivos del proyecto
Asume que ya tengo estos archivos dentro de `./assets/` (ajusta las extensiones si uso `.png` o `.wav`):
- `./assets/inicio.jpg` (frame estático inicial de la máquina parada)
- `./assets/gacha.mp4` (vídeo vertical editado sin audio con los 3 clips seguidos)
- `./assets/giro.mp3` (sonido real extraído del giro de la tuerca)
- `./assets/bola.mp3` (sonido real extraído de la caída de la bola)

Crea los archivos `index.html`, `style.css` y `app.js` en la raíz del proyecto.

### 2. Objeto de configuración fácil (`CONFIG` al inicio de `app.js`)
Define al principio de `app.js` una constante `CONFIG` para ajustar tiempos, monedas, probabilidad de diálogo y listas de frases fácilmente:
- `MIN_COINS`: 3
- `MAX_COINS`: 8
- `COIN_DIALOGUE_CHANCE`: 0.45 (probabilidad de 0 a 1 de que salte un comentario al echar una moneda intermedia; los momentos clave como inicio, desbloqueo, caída y victoria siempre muestran diálogo)
- `COIN_CLIP`: `{ start: [SEGUNDO_INICIO_MONEDA], end: [SEGUNDO_FIN_MONEDA] }`
- `TURN_CLIP`: `{ start: [SEGUNDO_INICIO_GIRO], end: [SEGUNDO_FIN_GIRO] }`
- `DROP_CLIP`: `{ start: [SEGUNDO_INICIO_BOLA], end: [SEGUNDO_FIN_BOLA] }`
- `TURN_DEGREES_NEEDED`: 720 (dos vueltas completas de dedo para completar el giro)
- `DIALOGUES`: Objeto donde **cada clave es un array de strings** para poder añadir más frases fácilmente. Incluye soporte para el placeholder `{coins}` (sustituido por el número actual de monedas echadas) y añade 3-4 frases variadas de ejemplo en cada lista:
  - `START` (al iniciar en `0€`):
    - `"Una máquina de gachapon salvaje... ¿Cuánto costará?"`
    - `"Parece que hay premio dentro. ¡Echa monedas!"`
    - `"¿Será tu día de suerte o te va a dejar sin blanca?"`
  - `COIN_LOCKED_NORMAL` (monedas 1 a 4 cuando aún sigue bloqueada y salta diálogo):
    - `"*Clink*... La ruleta sigue atascada."`
    - `"Nada. Parece que hoy tiene hambre."`
    - `"Llevas {coins}€ y ni se inmuta... ¡Echa otra!"`
    - `"Todavía no cede. ¡Sigue probando!"`
  - `COIN_LOCKED_EXPENSIVE` (monedas 5 a 7 cuando aún sigue bloqueada y salta diálogo):
    - `"Ostras, qué caro... Van {coins}€ y sigue dura."`
    - `"¿{coins}€ ya? ¿Pero qué lleva dentro, oro macizo?"`
    - `"Esto empieza a doler en la cartera... ¡Una más!"`
    - `"¡Me está atracando! Ya van {coins}€..."`
  - `UNLOCK_BARGAIN` (cuando se desbloquea justo en la moneda 3):
    - `"¡Qué ganga! Solo 3€. ¡Gira la ruleta!"`
    - `"¡Oferta flash por 3€! Dale vueltas antes de que se arrepienta."`
    - `"¡A la tercera! Hoy estás de suerte. ¡Gira!"`
  - `UNLOCK_FAIR` (cuando se desbloquea en la moneda 4 o 5):
    - `"¡Precio justo ({coins}€)! Ya puedes girar la ruleta."`
    - `"¡Clic! Con {coins}€ es suficiente. ¡Gira en sentido horario!"`
    - `"¡Desbloqueada por {coins}€! Dale caña a la tuerca."`
  - `UNLOCK_EXPENSIVE` (cuando se desbloquea en la moneda 6, 7 u 8):
    - `"¡{coins}€! ¡POR FIN! Gira la ruleta con cuidado."`
    - `"¡Al fin cede tras {coins}€! Más vale que toque el bueno."`
    - `"¡Milagro! Tras dejarte {coins}€, ya puedes girar."`
  - `DISPENSING` (al completar el giro y caer la bola):
    - `"¡Ahí viene la cápsula!"`
    - `"¡Cae algo! ¿Qué habrá tocado?"`
    - `"¡Bingo! Bajando por la trampilla..."`
  - `VICTORY` (subtítulo aleatorio dentro de la pantalla final):
    - `"¡Una cápsula brillante ha caído en tus manos!"`
    - `"¡Has derrotado a la máquina tras gastar {coins}€!"`
    - `"¡Botín asegurado! Coste total: {coins}€."`

### 3. Selector aleatorio y caja de diálogo estilo Pokémon / JRPG
- Implementa `showRandomDialogue(category)` que escoja una frase al azar del array `CONFIG.DIALOGUES[category]` (evitando repetir la última frase mostrada de esa misma categoría si el array tiene más de un elemento), reemplace `{coins}` por el valor actual y haga visible la caja de diálogo.
- Implementa `hideDialogue()` para ocultar suavemente la caja cuando toque una moneda sin comentario, dejando la pantalla despejada.
- Coloca la caja de diálogo en el tercio superior (debajo del contador de dinero, sin tapar nunca la zona central de la tuerca).
- **Estilo:** Fondo blanco o azul marino oscuro, borde doble pixelado grueso, tipografía pixelada, efecto de escritura letra a letra (*typewriter* a ~25ms por carácter) con un leve sonido "blip" retro sintetizado con Web Audio API (si el usuario toca la caja mientras escribe, completa el texto al instante), y un triángulo parpadeante (`▼`) en la esquina inferior derecha.

### 4. Máquina de estados y bloqueo estricto de controles
Al iniciar la web y al pulsar "Volver a jugar", calcula un objetivo aleatorio oculto: `targetCoins = Math.floor(Math.random() * (CONFIG.MAX_COINS - CONFIG.MIN_COINS + 1)) + CONFIG.MIN_COINS`.

1. **Estado `INSERT_COINS` (`insertedCoins < targetCoins`):**
   - Muestra `./assets/inicio.jpg` ocupando la pantalla (`object-fit: cover`) mientras `gacha.mp4` se precarga (`<video muted playsinline preload="auto">`).
   - Muestra inicialmente un diálogo aleatorio de `START`.
   - HUD superior con el dinero gastado sin revelar el total necesario (`GASTADO: 0 €`).
   - La zona táctil de giro sobre la tuerca permanece **completamente desactivada y oculta** (`pointer-events: none`).
   - Botón inferior grande estilo arcade: **"ECHAR 1€"**.
   - Al pulsarlo:
     - Desactiva temporalmente el botón mientras se reproduce el tramo `COIN_CLIP` para evitar clics dobles accidentales.
     - Desbloquea `AudioContext`, reproduce un sonido de moneda de 8 bits sintetizado y suma `1` a `insertedCoins`.
     - Reproduce `gacha.mp4` desde `COIN_CLIP.start` hasta `COIN_CLIP.end` y lo pausa ahí.
     - **Si `insertedCoins < targetCoins`:** evalúa `Math.random() < CONFIG.COIN_DIALOGUE_CHANCE`. Si se cumple, muestra un diálogo aleatorio de `COIN_LOCKED_NORMAL` (si `insertedCoins <= 4`) o `COIN_LOCKED_EXPENSIVE` (si `insertedCoins >= 5`); si no se cumple, llama a `hideDialogue()`. Reactiva el botón **"ECHAR 1€"**.
     - **Si `insertedCoins === targetCoins`:** muestra siempre un diálogo aleatorio de `UNLOCK_BARGAIN` (`3€`), `UNLOCK_FAIR` (`4€-5€`) o `UNLOCK_EXPENSIVE` (`6€-8€`), reproduce un sonido retro de desbloqueo y pasa inmediatamente al estado `READY_TO_TURN`.

2. **Estado `READY_TO_TURN` (Giro interactivo):**
   - **Desactiva y oculta el botón "ECHAR 1€"**, sustituyéndolo en la zona inferior por una barra de progreso de giro (`0%` a `100%`) y el aviso parpadeante **"¡GIRA LA RULETA! ↻"**.
   - **Activa la zona interactiva sobre la tuerca** con un aro guía luminoso y una flecha circular animada en sentido horario.
   - Posiciona `gacha.mp4` en `TURN_CLIP.start` (pausado) y prepara `giro.mp3` en bucle (`loop = true`).
   - **Detección del gesto (compatible con ratón en PC y dedo en móvil):**
     - Usa `Pointer Events` (`pointerdown`, `pointermove`, `pointerup`, `pointercancel`) con `setPointerCapture` y `touch-action: none` en CSS para evitar scroll o *pull-to-refresh*.
     - Calcula el ángulo respecto al centro de la tuerca con `Math.atan2(y - centerY, x - centerX)`, gestionando el salto de `-PI` a `+PI` para que no falle al dar vueltas completas.
     - **Mientras haya movimiento angular positivo (sentido horario):**
       - Acumula grados y actualiza la barra de progreso (`gradosAcumulados / TURN_DEGREES_NEEDED`).
       - Reproduce `gacha.mp4` en bucle dentro del rango `[TURN_CLIP.start, TURN_CLIP.end]` y reproduce `giro.mp3`.
       - Lanza microvibraciones (`navigator.vibrate(12)`) cada 45 grados girados si el navegador lo soporta.
     - **En cuanto el puntero se detiene, se levanta o gira en sentido antihorario:**
       - Pausa inmediatamente `gacha.mp4` y `giro.mp3`.
   - Cuando `gradosAcumulados >= TURN_DEGREES_NEEDED`, detiene `giro.mp3` y pasa al estado `DISPENSING`.

3. **Estado `DISPENSING` (Caída de la bola):**
   - Oculta los controles y guías de giro.
   - Muestra siempre un diálogo aleatorio de `DISPENSING`.
   - Salta `gacha.mp4` a `DROP_CLIP.start`, lo reproduce hasta `DROP_CLIP.end` y dispara una única vez `bola.mp3`.
   - Al llegar a `DROP_CLIP.end`, pausa el vídeo y pasa al estado `VICTORY`.

4. **Estado `VICTORY` (Pantalla final):**
   - Oculta la caja de diálogo superior y muestra una ventana modal estilo JRPG de 16 bits sobre el último frame con:
     - Título: **"¡HAS CONSEGUIDO UNA CÁPSULA!"** y debajo una frase aleatoria de `VICTORY`.
     - Efecto de confeti pixelado (`canvas-confetti` vía CDN o partículas CSS) y fanfarria corta sintetizada con Web Audio API.
     - Botón **"VOLVER A JUGAR"** que sortea un nuevo `targetCoins` aleatorio entre 3 y 8, reinicia el contador a `0 €`, vuelve a mostrar `./assets/inicio.jpg`, lanza un nuevo diálogo aleatorio de `START` y resetea todos los estados.

### 5. Estética visual (16-bit Arcade / JRPG CRT)
- Contenedor principal centrado con altura `100dvh` y fondo negro (en monitores de escritorio anchos, encuadra la vista vertical con un marco arcade sutil para mantener la proporción móvil).
- Aplica `image-rendering: pixelated` al vídeo y a la imagen inicial.
- Añade una capa `.crt-overlay` (`position: fixed`, `inset: 0`, `pointer-events: none`) con scanlines horizontales sutiles (`repeating-linear-gradient`) y una viñeta oscura en los bordes (`radial-gradient`).
- Usa la fuente `'Press Start 2P'` de Google Fonts para todos los textos, cajas de diálogo, botones y contadores.
