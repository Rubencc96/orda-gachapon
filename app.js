'use strict';


/* =========================================================
   LECTURA DE PARÁMETROS DE URL
   ========================================================= */

const urlParams = new URLSearchParams(window.location.search);
const IS_KINDER = urlParams.get('kinder') === '1';

const DIALOGUES_DEFAULT = {
    START: [
      'Hmmmmm gambling, como a mi me gusta.',
      'CHIKAWAAA',
      'Están raros hoy los gachas de la orda, por qué están a 16-bits???',
    ],
    COIN_LOCKED_NORMAL: [
      'Una monedita más jiji',
      'No estoy muy segura de que esta sea la mejor manera de gastar mi dinero...',
      'Venga va, ya casi está, una monedita más',
      'Todavía no cede la bicha.',
    ],
    COIN_LOCKED_EXPENSIVE: [
      'Desde cuándo los gachas de la orda tienen precio dinámico, qué es esto TICKETMASTER????.',
      'POR QUÉ QUIERES MÁS DINERO, SI YA HE ECHADO {coins}€.',
      'UFFFFF, que ya he echado {coins}€, me estoy chinando.',
      'TIO, YA VAN {coins}€, I am gonna kill my frog.',
    ],
    UNLOCK_BARGAIN: [
      'De auténticos locardos, solo 3€',
      'Ya puedo girar la ruleta?? Pero si eran 4 pavos. Bueno, por el culo.',
      'Solo 3€??? Entra como pito en culo la verdad.',
    ],
    UNLOCK_FAIR: [
      'A por mi muñequito.',
      'MOMONGA VOY A POR TIIIII.',
      'Espero que no sea Hachiware.',
    ],
    UNLOCK_EXPENSIVE: [
      'Tío, {coins}€?? Ya puede salir Hachiware a limpiarme la casa después de esto.',
      'Mira macho, si después de echar {coins}€ no me sale Chikawa me pego un tiro.',
      'Al fin, cojones. Que han sido {coins} pavazos.',
      'Joder como traga dinero esta jodida, si va a ser mejor intentar jugar al Fortnite para el token pirata.'
    ],
    DISPENSING: [
      'Ven a mi MOMONGA',
      'A ver dónde está la bolita',
      'En estas gasto mi dinero... PERO QUIERO MIS FIGURITAS DE PONPONPURIN... ah no eso era otra...',
    ],
    VICTORY: [
      'VAMOS, AL FIN LA FIGURITA QUE QUERÍA.',
      'Piensa rápido',
      'Va va va, estaba calentita la máquina. Qué figurita será?.',
      'No es el token pirata, pero al menos solo he gastado {coins}€ y no toda mi salud mental jugando Fortnite.',
    ],
  }

const DIALOGUES_KINDER = {
    START: [
      'Hmmmmm gambling, como a mi me gusta.',
      'CHIKAWAAA',
      'Están raros hoy los gachas de la orda, por qué están a 16-bits???',
    ],
    COIN_LOCKED_NORMAL: [
      'Una monedita más jiji',
      'No estoy muy segura de que esta sea la mejor manera de gastar mi dinero...',
      'Venga va, ya casi está, una monedita más',
      'Todavía no cede la bicha.',
      'Me tocará Buggy? Espera, eso no era en los kinder Joy??'
    ],
    COIN_LOCKED_EXPENSIVE: [
      'Desde cuándo los gachas de la orda tienen precio dinámico, qué es esto TICKETMASTER????.',
      'POR QUÉ QUIERES MÁS DINERO, SI YA HE ECHADO {coins}€.',
      'UFFFFF, que ya he echado {coins}€, me estoy chinando.',
      'TIO, YA VAN {coins}€, I am gonna kill my frog.',
      'Tío, por {coins}€ espero que al menos me de algo de chocolate también.'
    ],
    UNLOCK_BARGAIN: [
      'De auténticos locardos, solo 3€',
      'Ya puedo girar la ruleta?? Pero si eran 4 pavos. Bueno, por el culo.',
      'Solo 3€??? Entra como pito en culo la verdad.',
      'Ojo 3€, vale como un Ussop.'
    ],
    UNLOCK_FAIR: [
      'A por mi muñequito.',
      'MOMONGA VOY A POR TIIIII.',
      'Espero que no sea Hachiware.',
      'Luffymosis?'
    ],
    UNLOCK_EXPENSIVE: [
      'Tío, {coins}€?? Ya puede salir Hachiware a limpiarme la casa después de esto.',
      'Mira macho, si después de echar {coins}€ no me sale Chikawa me pego un tiro.',
      'Al fin, cojones. Que han sido {coins} pavazos.',
      'Joder como traga dinero esta jodida, si va a ser mejor intentar jugar al Fortnite para el token pirata.'
    ],
    DISPENSING: [
      'Ven a mi MOMONGA',
      'A ver dónde está la bolita',
      'En estas gasto mi dinero... PERO QUIERO MIS FIGURITAS DE PONPONPURIN... ah no eso era otra...',
      'Se que la máquina es de Chikawa... Pero estaría guapa una figurincha de One Piece para qué metir.'
    ],
    VICTORY: [
      'VAMOS, SERÁ LA FIGURITA QUE QUERÍA??',
      'Piensa rápido.',
      'Va va va, estaba calentita la máquina. Qué figurita será?.',
      'No es el token pirata, pero al menos solo he gastado {coins}€ y no toda mi salud mental jugando Fortnite.',
      'Ciertamente {coins}€ por un Kinder Joy me parece un poco excesivo.',
      'Dulce dulce victoria. Espera, un Kinder Joy?'
    ],
  }
/* =========================================================
   CONFIGURACIÓN FÁCIL (AJUSTABLE SIN TOCAR LA LÓGICA)
   ========================================================= */

const CONFIG = {
  MIN_COINS: 3,
  MAX_COINS: 8,
  COIN_DIALOGUE_CHANCE: 0.45, // Probabilidad (0 a 1) de comentario en monedas intermedias

  // FPS del vídeo para interpretar timecodes 'SS:FF' (también acepta segundos decimales, ej: 1.8)
  VIDEO_FPS: 30,
  COIN_CLIP: { start: '00:00', end: '01:24' }, // 0.00s -> 1.80s
  TURN_CLIP: { start: '02:00', end: '05:00' }, // 2.00s -> 5.00s
  DROP_CLIP: { start: '05:00', end: '09:10' }, // 5.00s -> 9.33s

  TURN_DEGREES_NEEDED: 1440, // cuatro vueltas completas (1440°)
  TYPEWRITER_SPEED_MS: 25,  // Velocidad del texto letra a letra (~25ms)

  AUDIO: {
    COIN: './assets/moneda.wav',
    TURN: './assets/rueda.wav',
    DROP: './assets/bola.wav',
  },

  // Si se pone a true, suma además un pitido de moneda 8-bit sobre moneda.wav
  ENABLE_SYNTH_COIN_SFX: false,

  DIALOGUES: IS_KINDER ? DIALOGUES_KINDER : DIALOGUES_DEFAULT,
};

/* =========================================================
   UTILIDADES DE TIEMPO Y ESTADOS
   ========================================================= */

const STATES = Object.freeze({
  INSERT_COINS: 'INSERT_COINS',
  READY_TO_TURN: 'READY_TO_TURN',
  DISPENSING: 'DISPENSING',
  VICTORY: 'VICTORY',
});

/**
 * Convierte un número en segundos o un string 'SS:FF' (segundos:frames) a segundos.
 */
function parseClipTime(value) {
  if (typeof value === 'number') return value;
  if (typeof value === 'string' && value.includes(':')) {
    const parts = value.split(':').map(Number);
    if (parts.length === 2 && !Number.isNaN(parts[0]) && !Number.isNaN(parts[1])) {
      return parts[0] + parts[1] / CONFIG.VIDEO_FPS;
    }
  }
  return Number(value) || 0;
}

const CLIPS = {
  COIN: {
    start: parseClipTime(CONFIG.COIN_CLIP.start),
    end: parseClipTime(CONFIG.COIN_CLIP.end),
  },
  TURN: {
    start: parseClipTime(CONFIG.TURN_CLIP.start),
    end: parseClipTime(CONFIG.TURN_CLIP.end),
  },
  DROP: {
    start: parseClipTime(CONFIG.DROP_CLIP.start),
    end: parseClipTime(CONFIG.DROP_CLIP.end),
  },
};

/* =========================================================
   REFERENCIAS AL DOM
   ========================================================= */

const dom = {
  stage: document.getElementById('game-stage'),
  video: document.getElementById('gacha-video'),
  startImage: document.getElementById('start-image'),
  coinCounter: document.getElementById('coin-counter'),
  dialogueBox: document.getElementById('dialogue-box'),
  dialogueText: document.getElementById('dialogue-text'),
  dialZone: document.getElementById('dial-zone'),
  insertCoinBtn: document.getElementById('insert-coin-btn'),
  turnHud: document.getElementById('turn-hud'),
  turnProgressBar: document.getElementById('turn-progressbar'),
  turnProgressFill: document.getElementById('turn-progress-fill'),
  turnProgressLabel: document.getElementById('turn-progress-label'),
  confettiCanvas: document.getElementById('confetti-canvas'),
  victoryModal: document.getElementById('victory-modal'),
  victorySubtitle: document.getElementById('victory-subtitle'),
  replayBtn: document.getElementById('replay-btn'),
};

/* =========================================================
   ESTADO GLOBAL DEL JUEGO
   ========================================================= */

let currentState = STATES.INSERT_COINS;
let targetCoins = 3;
let insertedCoins = 0;
let isCoinAnimating = false;

// Seguimiento de frases para no repetir consecutivamente en la misma categoría
const lastDialogueIndex = {};

// Typewriter
let typewriterTimer = null;
let fullDialogueText = '';
let isTyping = false;

// Reproducción de vídeo
let clipRafId = null;
let clipSafetyTimeout = null;
let turnLoopRafId = null;

// Control táctil de giro
let activePointerId = null;
let isPointerDown = false;
let lastAngle = 0;
let accumulatedDegrees = 0;
let lastVibrateStep = 0;
let isActivelyTurning = false;
let turnInactivityTimer = null;

// Confeti pixelado
let confettiRafId = null;
let confettiParticles = [];

/* =========================================================
   SISTEMA DE AUDIO (WAV REALES + WEB AUDIO API RETRO)
   ========================================================= */

let audioCtx = null;
let htmlAudioUnlocked = false;

const coinAudio = new Audio(CONFIG.AUDIO.COIN);
coinAudio.preload = 'auto';

const turnAudio = new Audio(CONFIG.AUDIO.TURN);
turnAudio.preload = 'auto';
turnAudio.loop = true;

const dropAudio = new Audio(CONFIG.AUDIO.DROP);
dropAudio.preload = 'auto';

function getAudioContext() {
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return null;
  if (!audioCtx) {
    audioCtx = new AudioCtx();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

/**
 * Desbloquea Web Audio API y prepara los HTMLAudio en el primer gesto del usuario
 * (imprescindible para iOS Safari).
 */
function unlockAudio() {
  getAudioContext();

  if (!htmlAudioUnlocked) {
    htmlAudioUnlocked = true;
    [turnAudio, dropAudio].forEach((audioEl) => {
      audioEl.muted = true;
      const playPromise = audioEl.play();
      if (playPromise && typeof playPromise.then === 'function') {
        playPromise
          .then(() => {
            if (!audioEl._activePlayback) {
              audioEl.pause();
              audioEl.currentTime = 0;
            }
            audioEl.muted = false;
          })
          .catch(() => {
            audioEl.muted = false;
          });
      } else {
        if (!audioEl._activePlayback) {
          audioEl.pause();
          audioEl.currentTime = 0;
        }
        audioEl.muted = false;
      }
    });
  }
}

function playTone(freq, startOffset, duration, type = 'square', volume = 0.06) {
  const ctx = getAudioContext();
  if (!ctx || ctx.state !== 'running') return;

  const now = ctx.currentTime + startOffset;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(volume, now + 0.006);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + duration + 0.01);
}

function playTypewriterBlip() {
  // Leve blip retro con ligera variación de tono para que suene vivo
  const pitch = 540 + Math.random() * 80;
  playTone(pitch, 0, 0.028, 'square', 0.025);
}

function playCoinSynthSfx() {
  // Clásico sonido de moneda 8-bit (B5 -> E6)
  playTone(987.77, 0.0, 0.075, 'square', 0.07);
  playTone(1318.51, 0.075, 0.22, 'square', 0.07);
}

function playCoinSound() {
  try {
    coinAudio.pause();
    coinAudio.currentTime = 0;
    const promise = coinAudio.play();
    if (promise && typeof promise.catch === 'function') {
      promise.catch(() => {
        playCoinSynthSfx();
      });
    }
  } catch (_) {
    playCoinSynthSfx();
  }

  if (CONFIG.ENABLE_SYNTH_COIN_SFX) {
    playCoinSynthSfx();
  }
}

function playUnlockJingle() {
  // Arpegio retro 16-bit de desbloqueo
  const notes = [523.25, 659.25, 783.99, 1046.5];
  notes.forEach((freq, i) => {
    playTone(freq, i * 0.07, 0.14, 'square', 0.07);
  });
}

function playVictoryFanfare() {
  // Fanfarria corta estilo JRPG de 16 bits
  const melody = [
    { f: 523.25, t: 0.0, d: 0.11 },  // C5
    { f: 523.25, t: 0.12, d: 0.11 }, // C5
    { f: 523.25, t: 0.24, d: 0.11 }, // C5
    { f: 659.25, t: 0.36, d: 0.24 }, // E5
    { f: 587.33, t: 0.62, d: 0.22 }, // D5
    { f: 783.99, t: 0.86, d: 0.45 }, // G5
  ];
  melody.forEach((n) => {
    playTone(n.f, n.t, n.d, 'square', 0.075);
    playTone(n.f / 2, n.t, n.d, 'triangle', 0.07);
  });
}

/* =========================================================
   CAJA DE DIÁLOGO ESTILO POKÉMON / JRPG
   ========================================================= */

function pickRandomPhrase(category) {
  const list = CONFIG.DIALOGUES[category];
  if (!Array.isArray(list) || list.length === 0) return '';

  let index = Math.floor(Math.random() * list.length);
  if (list.length > 1 && lastDialogueIndex[category] === index) {
    index = (index + 1 + Math.floor(Math.random() * (list.length - 1))) % list.length;
  }
  lastDialogueIndex[category] = index;

  return list[index].replace(/\{coins\}/g, String(insertedCoins));
}

function stopTypewriter() {
  if (typewriterTimer !== null) {
    clearTimeout(typewriterTimer);
    typewriterTimer = null;
  }
  isTyping = false;
  dom.dialogueBox.classList.remove('is-typing');
}

function finishTypewriterImmediately() {
  if (!isTyping) return;
  stopTypewriter();
  dom.dialogueText.textContent = fullDialogueText;
}

function showRandomDialogue(category) {
  const text = pickRandomPhrase(category);
  if (!text) return;

  stopTypewriter();
  fullDialogueText = text;
  dom.dialogueText.textContent = '';
  dom.dialogueBox.classList.remove('is-hidden');
  dom.dialogueBox.classList.add('is-typing');
  isTyping = true;

  let charIndex = 0;

  function typeNextChar() {
    if (!isTyping) return;

    charIndex += 1;
    dom.dialogueText.textContent = fullDialogueText.slice(0, charIndex);

    const currentChar = fullDialogueText[charIndex - 1];
    if (currentChar && !/\s/.test(currentChar) && charIndex % 2 === 1) {
      playTypewriterBlip();
    }

    if (charIndex < fullDialogueText.length) {
      typewriterTimer = setTimeout(typeNextChar, CONFIG.TYPEWRITER_SPEED_MS);
    } else {
      stopTypewriter();
    }
  }

  typewriterTimer = setTimeout(typeNextChar, CONFIG.TYPEWRITER_SPEED_MS);
}

function hideDialogue() {
  stopTypewriter();
  dom.dialogueBox.classList.add('is-hidden');
}

// Al tocar la caja mientras escribe, completa el texto al instante
dom.dialogueBox.addEventListener('pointerdown', () => {
  unlockAudio();
  finishTypewriterImmediately();
});

/* =========================================================
   CONTROL DE VÍDEO POR TRAMOS
   ========================================================= */

function stopClipMonitors() {
  if (clipRafId !== null) {
    cancelAnimationFrame(clipRafId);
    clipRafId = null;
  }
  if (clipSafetyTimeout !== null) {
    clearTimeout(clipSafetyTimeout);
    clipSafetyTimeout = null;
  }
  if (turnLoopRafId !== null) {
    cancelAnimationFrame(turnLoopRafId);
    turnLoopRafId = null;
  }
}

function revealVideoLayer() {
  dom.video.classList.remove('is-hidden');
  dom.startImage.classList.add('is-hidden');
}

function showStartImageLayer() {
  dom.video.pause();
  dom.startImage.classList.remove('is-hidden');
  dom.video.classList.add('is-hidden');
}

function safeSeek(timeSec) {
  const v = dom.video;
  const maxDur = Number.isFinite(v.duration) && v.duration > 0 ? v.duration : timeSec;
  const clamped = Math.max(0, Math.min(timeSec, maxDur));
  try {
    v.currentTime = clamped;
  } catch (_) {
    // El vídeo aún no ha cargado metadatos; se reintentará al reproducir
  }
}

function playClipOnce(startSec, endSec, onComplete) {
  stopClipMonitors();
  const v = dom.video;
  let completed = false;
  let hasStarted = false;

  const finish = () => {
    if (completed) return;
    completed = true;
    stopClipMonitors();
    v.pause();
    safeSeek(endSec);
    if (typeof onComplete === 'function') {
      onComplete();
    }
  };

  const beginMonitoring = () => {
    if (completed) return;
    const playPromise = v.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise
        .then(() => {
          revealVideoLayer();
        })
        .catch(() => {
          revealVideoLayer();
        });
    } else {
      revealVideoLayer();
    }

    const monitor = () => {
      if (completed) return;

      if (!v.seeking && v.currentTime < endSec - 0.05) {
        hasStarted = true;
      }

      if (hasStarted && !v.seeking && (v.currentTime >= endSec - 0.025 || v.ended)) {
        finish();
        return;
      }
      clipRafId = requestAnimationFrame(monitor);
    };
    clipRafId = requestAnimationFrame(monitor);
  };

  safeSeek(startSec);

  if (v.seeking) {
    let seekHandled = false;
    const onSeeked = () => {
      if (seekHandled) return;
      seekHandled = true;
      v.removeEventListener('seeked', onSeeked);
      hasStarted = true;
      beginMonitoring();
    };
    v.addEventListener('seeked', onSeeked, { once: true });
    // Respaldo breve por si el navegador omite el evento seeked
    setTimeout(onSeeked, 250);
  } else {
    hasStarted = true;
    beginMonitoring();
  }

  // Red de seguridad para evitar bloqueos si el navegador pausa rAF en segundo plano
  const expectedMs = Math.max(400, (endSec - startSec) * 1000) + 1800;
  clipSafetyTimeout = setTimeout(finish, expectedMs);
}

/* =========================================================
   ACTUALIZACIÓN DE HUD
   ========================================================= */

function updateCoinCounter(animate = true) {
  dom.coinCounter.textContent = `${insertedCoins} €`;
  if (animate) {
    dom.coinCounter.classList.remove('is-pop');
    // Force reflow para reiniciar la animación
    void dom.coinCounter.offsetWidth;
    dom.coinCounter.classList.add('is-pop');
    setTimeout(() => {
      dom.coinCounter.classList.remove('is-pop');
    }, 180);
  }
}

function updateTurnProgressUI(percent) {
  const clamped = Math.max(0, Math.min(100, percent));
  const rounded = Math.round(clamped);
  dom.turnProgressFill.style.width = `${clamped.toFixed(1)}%`;
  dom.turnProgressLabel.textContent = `${rounded}%`;
  dom.turnProgressBar.setAttribute('aria-valuenow', String(rounded));
}

/* =========================================================
   MÁQUINA DE ESTADOS
   ========================================================= */

function rollTargetCoins() {
  return (
    Math.floor(Math.random() * (CONFIG.MAX_COINS - CONFIG.MIN_COINS + 1)) +
    CONFIG.MIN_COINS
  );
}

function enterInsertCoinsState() {
  currentState = STATES.INSERT_COINS;
  isCoinAnimating = false;
  targetCoins = rollTargetCoins();
  insertedCoins = 0;

  stopClipMonitors();
  pauseTurningPlayback();
  stopConfetti();

  dropAudio._activePlayback = false;
  dropAudio.pause();
  dropAudio.currentTime = 0;
  turnAudio._activePlayback = false;
  turnAudio.pause();
  turnAudio.currentTime = 0;

  showStartImageLayer();
  safeSeek(CLIPS.COIN.start);

  updateCoinCounter(false);

  // Bloqueo estricto: desactivar y ocultar zona de giro y modal
  dom.dialZone.classList.add('is-disabled');
  dom.dialZone.setAttribute('aria-hidden', 'true');
  dom.turnHud.classList.add('is-hidden');
  dom.victoryModal.classList.add('is-hidden');
  dom.victoryModal.setAttribute('aria-hidden', 'true');

  // Mostrar y activar botón "ECHAR 1€"
  dom.insertCoinBtn.classList.remove('is-hidden');
  dom.insertCoinBtn.disabled = false;

  showRandomDialogue('START');
}

function handleInsertCoinClick() {
  if (currentState !== STATES.INSERT_COINS || isCoinAnimating) return;

  isCoinAnimating = true;
  dom.insertCoinBtn.disabled = true;

  unlockAudio();
  playCoinSound();

  insertedCoins += 1;
  updateCoinCounter(true);

  playClipOnce(CLIPS.COIN.start, CLIPS.COIN.end, () => {
    isCoinAnimating = false;

    if (insertedCoins < targetCoins) {
      if (Math.random() < CONFIG.COIN_DIALOGUE_CHANCE) {
        const category =
          insertedCoins <= 4 ? 'COIN_LOCKED_NORMAL' : 'COIN_LOCKED_EXPENSIVE';
        showRandomDialogue(category);
      } else {
        hideDialogue();
      }
      dom.insertCoinBtn.disabled = false;
    } else {
      let unlockCategory = 'UNLOCK_EXPENSIVE';
      if (insertedCoins === 3) {
        unlockCategory = 'UNLOCK_BARGAIN';
      } else if (insertedCoins <= 5) {
        unlockCategory = 'UNLOCK_FAIR';
      }

      showRandomDialogue(unlockCategory);
      playUnlockJingle();
      enterReadyToTurnState();
    }
  });
}

function enterReadyToTurnState() {
  currentState = STATES.READY_TO_TURN;

  // Ocultar y desactivar botón "ECHAR 1€"
  dom.insertCoinBtn.disabled = true;
  dom.insertCoinBtn.classList.add('is-hidden');

  // Mostrar HUD de giro
  accumulatedDegrees = 0;
  lastVibrateStep = 0;
  updateTurnProgressUI(0);
  dom.turnHud.classList.remove('is-hidden');

  // Activar zona interactiva sobre la tuerca
  dom.dialZone.classList.remove('is-disabled');
  dom.dialZone.setAttribute('aria-hidden', 'false');

  // Posicionar el vídeo al inicio del giro (pausado) y preparar audio en bucle
  stopClipMonitors();
  revealVideoLayer();
  dom.video.pause();
  safeSeek(CLIPS.TURN.start);

  turnAudio.loop = true;
  turnAudio.pause();
  turnAudio.currentTime = 0;
}

function startTurningPlayback() {
  if (currentState !== STATES.READY_TO_TURN) return;

  if (!isActivelyTurning) {
    isActivelyTurning = true;
    dom.dialZone.classList.add('is-turning');

    if (
      dom.video.currentTime < CLIPS.TURN.start ||
      dom.video.currentTime >= CLIPS.TURN.end - 0.04
    ) {
      safeSeek(CLIPS.TURN.start);
    }

    const vp = dom.video.play();
    if (vp && typeof vp.catch === 'function') vp.catch(() => {});

    turnAudio._activePlayback = true;
    turnAudio.muted = false;
    if (turnAudio.paused) {
      const ap = turnAudio.play();
      if (ap && typeof ap.catch === 'function') ap.catch(() => {});
    }

    const loopTurnVideo = () => {
      if (!isActivelyTurning || currentState !== STATES.READY_TO_TURN) return;
      if (!dom.video.seeking && dom.video.currentTime >= CLIPS.TURN.end - 0.03) {
        safeSeek(CLIPS.TURN.start);
        if (dom.video.paused) {
          const p = dom.video.play();
          if (p && typeof p.catch === 'function') p.catch(() => {});
        }
      }
      turnLoopRafId = requestAnimationFrame(loopTurnVideo);
    };
    turnLoopRafId = requestAnimationFrame(loopTurnVideo);
  }

  // Si el dedo o ratón se detiene aunque siga pulsado, pausamos de inmediato
  if (turnInactivityTimer !== null) {
    clearTimeout(turnInactivityTimer);
  }
  turnInactivityTimer = setTimeout(() => {
    pauseTurningPlayback();
  }, 95);
}

function pauseTurningPlayback() {
  isActivelyTurning = false;
  dom.dialZone.classList.remove('is-turning');

  if (turnInactivityTimer !== null) {
    clearTimeout(turnInactivityTimer);
    turnInactivityTimer = null;
  }

  if (turnLoopRafId !== null) {
    cancelAnimationFrame(turnLoopRafId);
    turnLoopRafId = null;
  }

  if (currentState === STATES.READY_TO_TURN) {
    dom.video.pause();
  }

  turnAudio._activePlayback = false;
  if (!turnAudio.paused) {
    turnAudio.pause();
  }
}

function enterDispensingState() {
  currentState = STATES.DISPENSING;

  // Limpiar y ocultar controles de giro
  isPointerDown = false;
  activePointerId = null;
  pauseTurningPlayback();
  turnAudio.currentTime = 0;

  dom.dialZone.classList.add('is-disabled');
  dom.dialZone.setAttribute('aria-hidden', 'true');
  dom.turnHud.classList.add('is-hidden');

  showRandomDialogue('DISPENSING');

  // Disparar sonido de caída una única vez
  try {
    dropAudio._activePlayback = true;
    dropAudio.muted = false;
    dropAudio.pause();
    dropAudio.currentTime = 0;
    const dp = dropAudio.play();
    if (dp && typeof dp.catch === 'function') dp.catch(() => {});
  } catch (_) {}

  playClipOnce(CLIPS.DROP.start, CLIPS.DROP.end, () => {
    enterVictoryState();
  });
}

function enterVictoryState() {
  currentState = STATES.VICTORY;

  hideDialogue();

  const victoryPhrase = pickRandomPhrase('VICTORY');
  dom.victorySubtitle.textContent = victoryPhrase;

  dom.victoryModal.classList.remove('is-hidden');
  dom.victoryModal.setAttribute('aria-hidden', 'false');

  playVictoryFanfare();
  startConfetti();
}

/* =========================================================
   DETECCIÓN DE GIRO EN SENTIDO HORARIO (POINTER EVENTS)
   ========================================================= */

function getDialCenter() {
  const rect = dom.dialZone.getBoundingClientRect();
  return {
    x: rect.left + rect.width / 2,
    y: rect.top + rect.height / 2,
  };
}

function handleDialPointerDown(e) {
  if (currentState !== STATES.READY_TO_TURN) return;
  if (activePointerId !== null) return;

  e.preventDefault();
  unlockAudio();

  activePointerId = e.pointerId;
  isPointerDown = true;

  try {
    dom.dialZone.setPointerCapture(e.pointerId);
  } catch (_) {}

  const center = getDialCenter();
  lastAngle = Math.atan2(e.clientY - center.y, e.clientX - center.x);
}

function handleDialPointerMove(e) {
  if (currentState !== STATES.READY_TO_TURN) return;
  if (!isPointerDown || e.pointerId !== activePointerId) return;

  e.preventDefault();

  const center = getDialCenter();
  const dx = e.clientX - center.x;
  const dy = e.clientY - center.y;

  // Zona muerta mínima en el mismo centro para evitar saltos bruscos de atan2
  if (Math.hypot(dx, dy) < 8) {
    pauseTurningPlayback();
    return;
  }

  const currentAngle = Math.atan2(dy, dx);
  let delta = currentAngle - lastAngle;

  // Gestión del salto angular entre -PI y +PI
  if (delta > Math.PI) delta -= Math.PI * 2;
  if (delta < -Math.PI) delta += Math.PI * 2;

  lastAngle = currentAngle;

  const deltaDegrees = (delta * 180) / Math.PI;

  // Descartar saltos anómalos extremos en un solo frame
  if (Math.abs(deltaDegrees) > 100) return;

  if (deltaDegrees > 0.35) {
    // Movimiento horario válido
    accumulatedDegrees = Math.min(
      CONFIG.TURN_DEGREES_NEEDED,
      accumulatedDegrees + deltaDegrees
    );

    const progressPercent =
      (accumulatedDegrees / CONFIG.TURN_DEGREES_NEEDED) * 100;
    updateTurnProgressUI(progressPercent);

    // Microvibración háptica cada 45 grados girados
    const currentStep = Math.floor(accumulatedDegrees / 45);
    if (currentStep > lastVibrateStep) {
      lastVibrateStep = currentStep;
      if (typeof navigator.vibrate === 'function') {
        navigator.vibrate(12);
      }
    }

    if (accumulatedDegrees >= CONFIG.TURN_DEGREES_NEEDED) {
      try {
        dom.dialZone.releasePointerCapture(e.pointerId);
      } catch (_) {}
      enterDispensingState();
      return;
    }

    startTurningPlayback();
  } else if (deltaDegrees < -0.5) {
    // Giro en sentido antihorario: pausar inmediatamente
    pauseTurningPlayback();
  }
}

function handleDialPointerEnd(e) {
  if (e.pointerId !== activePointerId) return;

  isPointerDown = false;
  activePointerId = null;
  pauseTurningPlayback();
}

dom.dialZone.addEventListener('pointerdown', handleDialPointerDown);
dom.dialZone.addEventListener('pointermove', handleDialPointerMove);
dom.dialZone.addEventListener('pointerup', handleDialPointerEnd);
dom.dialZone.addEventListener('pointercancel', handleDialPointerEnd);
dom.dialZone.addEventListener('lostpointercapture', handleDialPointerEnd);

/* =========================================================
   CONFETI PIXELADO 16-BIT (SIN DEPENDENCIAS EXTERNAS)
   ========================================================= */

function resizeConfettiCanvas() {
  const rect = dom.stage.getBoundingClientRect();
  dom.confettiCanvas.width = Math.max(1, Math.floor(rect.width));
  dom.confettiCanvas.height = Math.max(1, Math.floor(rect.height));
}

function startConfetti() {
  stopConfetti();
  resizeConfettiCanvas();

  const width = dom.confettiCanvas.width;
  const height = dom.confettiCanvas.height;
  const colors = ['#ffdd44', '#ff5964', '#38e578', '#5ce1e6', '#ffffff', '#ff85d8'];

  confettiParticles = [];
  const count = 85;

  for (let i = 0; i < count; i++) {
    const size = Math.random() < 0.5 ? 6 : 8;
    confettiParticles.push({
      x: Math.random() * width,
      y: -20 - Math.random() * height * 0.6,
      vx: (Math.random() - 0.5) * 3.2,
      vy: 2.2 + Math.random() * 3.6,
      size,
      color: colors[i % colors.length],
      wobblePhase: Math.random() * Math.PI * 2,
      wobbleSpeed: 0.08 + Math.random() * 0.08,
    });
  }

  const ctx = dom.confettiCanvas.getContext('2d');
  if (!ctx) return;

  function render() {
    ctx.clearRect(0, 0, width, height);

    let activeCount = 0;
    for (let i = 0; i < confettiParticles.length; i++) {
      const p = confettiParticles[i];
      p.wobblePhase += p.wobbleSpeed;
      p.x += p.vx + Math.sin(p.wobblePhase) * 0.9;
      p.y += p.vy;

      // Reciclar confeti suavemente mientras dure la pantalla de victoria
      if (p.y > height + 16) {
        p.y = -12;
        p.x = Math.random() * width;
      }

      ctx.fillStyle = p.color;
      ctx.fillRect(Math.round(p.x), Math.round(p.y), p.size, p.size);
      activeCount += 1;
    }

    if (activeCount > 0 && currentState === STATES.VICTORY) {
      confettiRafId = requestAnimationFrame(render);
    }
  }

  confettiRafId = requestAnimationFrame(render);
}

function stopConfetti() {
  if (confettiRafId !== null) {
    cancelAnimationFrame(confettiRafId);
    confettiRafId = null;
  }
  confettiParticles = [];
  const ctx = dom.confettiCanvas.getContext('2d');
  if (ctx) {
    ctx.clearRect(0, 0, dom.confettiCanvas.width, dom.confettiCanvas.height);
  }
}

window.addEventListener('resize', () => {
  if (currentState === STATES.VICTORY) {
    resizeConfettiCanvas();
  }
});

/* =========================================================
   EVENTOS PRINCIPALES E INICIALIZACIÓN
   ========================================================= */

dom.insertCoinBtn.addEventListener('click', handleInsertCoinClick);

dom.replayBtn.addEventListener('click', () => {
  unlockAudio();
  playTone(783.99, 0, 0.08, 'square', 0.06);
  enterInsertCoinsState();
});

// Arrancar el juego al cargar
enterInsertCoinsState();
