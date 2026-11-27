// ==========================================
// 1. VARIABLES DE ESTADO DEL PARTIDO
// ==========================================
// Sugerencia: usa números (0, 1, 2, 3...) para los puntos y tradúcelos al mostrar
let puntosJ1 = 0;
let puntosJ2 = 0;

let juegosJ1 = 0;
let juegosJ2 = 0;

let setsJ1 = 0;
let setsJ2 = 0;

// Tie break
let enTieBreak = false;

// Útiles para manejar Deuce, ventaja o bloqueo al terminar el partido
let enDeuce = false;
let ventajaJugador = null; // null, 1 o 2
let partidoTerminado = false;


// ==========================================
// 2. REFERENCIAS AL DOM
// ==========================================
const inputNombreJ1 = document.getElementById("input-nombre-j1");
const inputNombreJ2 = document.getElementById("input-nombre-j2");
const btnAplicarNombres = document.getElementById("btn-aplicar-nombres");

const nombreJ1El = document.getElementById("nombre-j1");
const nombreJ2El = document.getElementById("nombre-j2");

const setsJ1El = document.getElementById("sets-j1");
const setsJ2El = document.getElementById("sets-j2");

const juegosJ1El = document.getElementById("juegos-j1");
const juegosJ2El = document.getElementById("juegos-j2");

const puntosJ1El = document.getElementById("puntos-j1");
const puntosJ2El = document.getElementById("puntos-j2");

const estadoPartidoEl = document.getElementById("estado-partido");

const btnPuntoJ1 = document.getElementById("btn-punto-j1");
const btnPuntoJ2 = document.getElementById("btn-punto-j2");
const btnReiniciar = document.getElementById("btn-reiniciar");


// ==========================================
// 3. FUNCIONES DE LÓGICA Y PANTALLA
// ==========================================

// Cambia los textos de los jugadores usando los inputs (si están vacíos, deja el nombre actual o por defecto)
function actualizarNombres() {
    const nuevoNombreJ1 = inputNombreJ1.value.trim();
    const nuevoNombreJ2 = inputNombreJ2.value.trim();

    if (nuevoNombreJ1 !== "") {
        nombreJ1El.textContent = nuevoNombreJ1;
    }

    if (nuevoNombreJ2 !== "") {
        nombreJ2El.textContent = nuevoNombreJ2;
    }
}

// Convierte un contador numérico (0, 1, 2, 3...) al texto de tenis ("0", "15", "30", "40", "AD")
function formatearPuntos(puntos, jugador) {
    if (enTieBreak) {
        return String(puntos);
    }

    const escalaPuntos = ["0", "15", "30", "40"];

    if (enDeuce && ventajaJugador === jugador) {
        return "AD";
    }

    return escalaPuntos[puntos] ?? "40";
}

// Se ejecuta cuando anota el jugador 1 o el jugador 2
function anotarPunto(jugador) {
    if (partidoTerminado) return;

    // Si estamos en tie-break, sumamos puntos numéricos directos y revisamos el set
    if (enTieBreak) {
        if (jugador === 1) {
            puntosJ1++;
        } else {
            puntosJ2++;
        }

        verificarSet();
        actualizarPantalla();
        return;
    }

    // Evaluamos primero el caso normal (cuando aún no estamos en Deuce)
    if (!enDeuce) {
        // Sumamos 1 punto al jugador correspondiente según el parámetro recibido (1 o 2)
        if (jugador === 1) {
            puntosJ1++;
        } else {
            puntosJ2++;
        }

        // Si ambos tienen al menos 3 puntos (40 o más) y están empatados, entramos en Deuce
        if (puntosJ1 >= 3 && puntosJ2 >= 3 && puntosJ1 === puntosJ2) {
            enDeuce = true;
            ventajaJugador = null; // Nadie tiene ventaja al iniciar el Deuce
        // Si anotó el Jugador 1, superó los 3 puntos y lleva al menos 2 puntos de diferencia, gana el juego
        } else if (jugador === 1 && puntosJ1 > 3 && puntosJ1 - puntosJ2 >= 2) {
            ganarJuego(1);
        // Si anotó el Jugador 2, superó los 3 puntos y lleva al menos 2 puntos de diferencia, gana el juego
        } else if (jugador === 2 && puntosJ2 > 3 && puntosJ2 - puntosJ1 >= 2) {
            ganarJuego(2);
        }
    // Si ya estamos en Deuce, aplicamos las reglas de ventaja
    } else {
        // Si nadie tenía ventaja, el jugador que anota pasa a tener ventaja
        if (ventajaJugador === null) {
            ventajaJugador = jugador;
        // Si el jugador que anotó ya tenía ventaja, gana el juego
        } else if (ventajaJugador === jugador) {
            ganarJuego(jugador);
        // Si el rival tenía ventaja y anota el jugador actual, se vuelve a igualar (sin ventaja)
        } else {
            ventajaJugador = null;
        }
    }

    // Refrescamos los textos y marcadores en el HTML con el nuevo estado
    actualizarPantalla();
}

// Resuelve qué pasa cuando un jugador gana el juego actual
function ganarJuego(jugador) {
    // Suma 1 juego al marcador del jugador que ganó
    if (jugador === 1) {
        juegosJ1++;
    } else {
        juegosJ2++;
    }

    // Reinicia los puntos de ambos jugadores para el siguiente juego
    puntosJ1 = 0;
    puntosJ2 = 0;

    // Limpia el estado de Deuce y ventaja
    enDeuce = false;
    ventajaJugador = null;

    // Revisa si algún jugador ya completó un set
    verificarSet();
}

// Revisa si algún jugador ganó el set actual
function verificarSet() {
    // 1. Si ya estamos en tie-break, evaluamos si alguien lo ganó (>= 7 pts y diferencia >= 2)
    if (enTieBreak) {
        let ganadorTieBreak = null;

        if (puntosJ1 >= 7 && puntosJ1 - puntosJ2 >= 2) {
            ganadorTieBreak = 1;
        } else if (puntosJ2 >= 7 && puntosJ2 - puntosJ1 >= 2) {
            ganadorTieBreak = 2;
        }

        // Si aún nadie gana el tie-break, salimos sin cambiar sets
        if (ganadorTieBreak === null) return;

        // Sumamos 1 set al ganador del tie-break
        if (ganadorTieBreak === 1) {
            setsJ1++;
        } else {
            setsJ2++;
        }

        // Cerramos el tie-break y reiniciamos los contadores del set
        enTieBreak = false;
        puntosJ1 = 0;
        puntosJ2 = 0;
        juegosJ1 = 0;
        juegosJ2 = 0;

        // Verificamos si alcanzó los 2 sets para ganar el partido
        if (setsJ1 === 2 || setsJ2 === 2) {
            partidoTerminado = true;
        }
        return;
    }

    // 2. Si llegan a 6-6 en juegos, activamos el tie-break y salimos
    if (juegosJ1 === 6 && juegosJ2 === 6) {
        enTieBreak = true;
        return;
    }

    // 3. Regla normal de set: ganar con >= 6 juegos y al menos 2 de ventaja
    let ganadorSet = null;

    if (juegosJ1 >= 6 && juegosJ1 - juegosJ2 >= 2) {
        ganadorSet = 1;
    } else if (juegosJ2 >= 6 && juegosJ2 - juegosJ1 >= 2) {
        ganadorSet = 2;
    }

    // Si nadie ganó el set todavía, salimos
    if (ganadorSet === null) return;

    // Sumamos 1 set al ganador del set
    if (ganadorSet === 1) {
        setsJ1++;
    } else {
        setsJ2++;
    }

    // Reiniciamos los juegos del set para iniciar el siguiente set en 0 - 0
    juegosJ1 = 0;
    juegosJ2 = 0;

    // Al mejor de 3 sets, quien llega a 2 sets gana el partido
    if (setsJ1 === 2 || setsJ2 === 2) {
        partidoTerminado = true;
    }
}

// Escribe los valores actuales de las variables en los elementos del HTML
function actualizarPantalla() {
    // Puntos formateados ("0", "15", "30", "40", "AD" o números en tie-break)
    puntosJ1El.textContent = formatearPuntos(puntosJ1, 1);
    puntosJ2El.textContent = formatearPuntos(puntosJ2, 2);

    // Juegos y sets actuales
    juegosJ1El.textContent = juegosJ1;
    juegosJ2El.textContent = juegosJ2;
    setsJ1El.textContent = setsJ1;
    setsJ2El.textContent = setsJ2;

    // Mensaje de estado o ganador del partido
    if (partidoTerminado) {
        const ganador = setsJ1 === 2 ? nombreJ1El.textContent : nombreJ2El.textContent;
        estadoPartidoEl.textContent = "Partido terminado — Ganador: " + ganador;
    } else if (enTieBreak) {
        estadoPartidoEl.textContent = "Tie-break en curso";
    } else {
        estadoPartidoEl.textContent = "Partido en curso";
    }
}

// Devuelve todo a su estado inicial
function reiniciarPartido() {
    puntosJ1 = 0;
    puntosJ2 = 0;
    juegosJ1 = 0;
    juegosJ2 = 0;
    setsJ1 = 0;
    setsJ2 = 0;

    enTieBreak = false;
    enDeuce = false;
    ventajaJugador = null;
    partidoTerminado = false;

    actualizarPantalla();
}


// ==========================================
// 4. EVENTOS (ESCUCHAR CLICS)
// ==========================================
btnAplicarNombres.addEventListener("click", actualizarNombres);

btnPuntoJ1.addEventListener("click", () => {
    anotarPunto(1);
});

btnPuntoJ2.addEventListener("click", () => {
    anotarPunto(2);
});

btnReiniciar.addEventListener("click", reiniciarPartido);

// Render inicial al cargar la página
actualizarPantalla();