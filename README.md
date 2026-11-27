# Marcador de tenis

Aplicación web sencilla para llevar el marcador de un partido de tenis entre dos jugadores. Permite cambiar los nombres, registrar cada punto y reiniciar el partido.

## Cómo usarlo

1. Abre `index.html` en un navegador.
2. Si quieres, escribe los nombres de los jugadores y selecciona **Actualizar nombres**. Si un campo queda vacío, se conserva el nombre que ya aparece.
3. Pulsa el botón **+ Punto** del jugador que ganó cada punto.
4. Observa el marcador de puntos, juegos y sets, además del estado del partido.
5. Para comenzar de nuevo, pulsa **Reiniciar partido**.

## Cómo se construyó, paso a paso

1. **Se definió el estado del partido.** En `js/app.js` se guardan los puntos, juegos y sets de cada jugador. También se registran si el juego está en deuce, quién tiene la ventaja, si hay tie-break y si el partido ya terminó.
2. **Se conectó la lógica con la página.** El script busca los campos de nombres, las celdas del marcador, el mensaje de estado y los botones definidos en `index.html`.
3. **Se agregó el cambio de nombres.** `actualizarNombres()` lee los campos, elimina espacios al inicio y al final y actualiza los nombres visibles cuando no están vacíos.
4. **Se adaptó la puntuación al tenis.** `formatearPuntos()` presenta los puntos normales como 0, 15, 30 y 40; muestra AD cuando un jugador tiene ventaja en deuce, y muestra números durante el tie-break.
5. **Se programó el registro de puntos.** `anotarPunto(jugador)` aumenta el punto correspondiente y aplica las reglas del juego. Al llegar a 40–40 activa el deuce; desde allí gestiona ventaja, igualdad y victoria del juego.
6. **Se programó el cierre de juegos.** `ganarJuego(jugador)` suma un juego al jugador que ganó, restablece los puntos y el estado de ventaja, y revisa si terminó el set.
7. **Se programaron las reglas de sets y tie-break.** `verificarSet()` activa el tie-break cuando el marcador de juegos llega a 6–6. El tie-break se gana con al menos 7 puntos y una diferencia de 2. Fuera del tie-break, un jugador gana el set al llegar a 6 juegos con 2 de ventaja. El partido termina cuando un jugador obtiene 2 sets.
8. **Se actualizó el marcador en pantalla.** `actualizarPantalla()` refleja puntos, juegos y sets, y muestra si el partido sigue en curso, está en tie-break o terminó. Al finalizar, indica el nombre del ganador.
9. **Se agregó el reinicio.** `reiniciarPartido()` devuelve contadores y estados a cero y refresca la pantalla. Los nombres de jugadores se conservan.
10. **Se conectaron los botones.** Los eventos de clic permiten actualizar nombres, registrar puntos para cada jugador y reiniciar el partido. Al cargar la página se dibuja el marcador inicial.

## Estructura de archivos

- `index.html`: estructura de la interfaz y controles.
- `css/styles.css`: estilos visuales del marcador.
- `js/app.js`: estado, reglas del partido y eventos de interacción.

## Reglas contempladas

- Puntuación tradicional: 0, 15, 30, 40 y ventaja.
- Deuce cuando ambos jugadores alcanzan al menos 40 y están igualados.
- Para ganar un juego desde deuce se requiere ventaja y luego otro punto; si el rival anota, el marcador vuelve a igualdad.
- Set ganado con al menos 6 juegos y 2 juegos de diferencia.
- Tie-break a 6–6, ganado con al menos 7 puntos y 2 puntos de diferencia.
- Partido al mejor de tres sets: gana quien llega primero a 2 sets.
- Los botones de punto no cambian el resultado una vez terminado el partido.

## Tecnologías

HTML, CSS y JavaScript sin dependencias de JavaScript. La página carga las fuentes Montserrat y Open Sans desde Google Fonts, por lo que se requiere conexión para descargarlas; el resto de la aplicación se ejecuta localmente en el navegador.
