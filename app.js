
/* ===============================
   ORME NELLO SPAZIO — LOGICA DI GIOCO
   =============================== */

const state = {
  missionIndex: 0,
  checkpointIndex: 0,
  muted: false,
  voicesLoaded: false,
};

const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

function showScreen(id) {
  $$(".screen").forEach(s => s.classList.remove("visible"));
  $(id).classList.add("visible");
}

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Sintesi vocale semplice (Web Speech API)
function speak(text) {
  if (state.muted) return;
  const synth = window.speechSynthesis;
  if (!synth) return;

  const utter = new SpeechSynthesisUtterance(text);
  // Proviamo a selezionare una voce italiana se disponibile
  const voices = synth.getVoices();
  const itVoice = voices.find(v => v.lang && v.lang.toLowerCase().startsWith("it"));
  if (itVoice) utter.voice = itVoice;
  utter.rate = 1.0;
  utter.pitch = 1.0;
  synth.cancel();
  synth.speak(utter);
}

function stopSpeaking() {
  const synth = window.speechSynthesis;
  if (synth) synth.cancel();
}

// Costruzione UI missione
function renderMission() {
  stopSpeaking();

  const { MISSIONS, POOL } = window.GAME_DATA;
  const m = MISSIONS[state.missionIndex];
  $("#mission-title").textContent = `${state.missionIndex + 1}. ${m.name}`;

  $("#progress").textContent = `Missione ${state.missionIndex + 1} di ${MISSIONS.length}`;
  $("#mission-image").src = `assets/missions/${m.id}.png`;
  $("#checkpoint").textContent = `Checkpoint: ${Math.floor(state.missionIndex / 5) * 5}`;

  const fields = [
    { key: "rocket", label: "Vettore di lancio", pool: POOL.rockets },
    { key: "year", label: "Anno di lancio", pool: POOL.years },
    { key: "agency", label: "Agenzia spaziale", pool: POOL.agencies },
    { key: "objective", label: "Obiettivo missione", pool: POOL.objectives },
    { key: "instruments", label: "Strumenti a bordo", pool: POOL.instruments },
    { key: "duration", label: "Durata missione", pool: POOL.durations },
  ];

  const root = $("#indizi");
  root.innerHTML = "";

  fields.forEach(f => {
    // genera opzioni includendo la corretta + 5 distrattori
    const opts = new Set();
    opts.add(m[f.key]);
    const pool = f.pool.slice();
    while (opts.size < Math.min(6, pool.length)) {
      const pick = pool[Math.floor(Math.random() * pool.length)];
      if (pick !== m[f.key]) opts.add(pick);
    }
    const options = shuffle(Array.from(opts));

    const field = document.createElement("div");
    field.className = "field";
    const id = `sel-${f.key}`;
    field.innerHTML = `
      <label for="${id}">${f.label}</label>
      <select id="${id}">
        <option value="">— Seleziona —</option>
        ${options.map(o => `<option>${o}</option>`).join("")}
      </select>
    `;
    root.appendChild(field);
  });
}

function checkAnswers() {
  const { MISSIONS } = window.GAME_DATA;
  const m = MISSIONS[state.missionIndex];

  const answers = {
    rocket: $("#sel-rocket").value,
    year: $("#sel-year").value,
    agency: $("#sel-agency").value,
    objective: $("#sel-objective").value,
    instruments: $("#sel-instruments").value,
    duration: $("#sel-duration").value,
  };

  // verifica che tutto sia compilato
  if (Object.values(answers).some(v => !v)) {
    alert("Compila tutti gli indizi prima di confermare.");
    return;
  }

  const allCorrect =
    answers.rocket === m.rocket &&
    answers.year === m.year &&
    answers.agency === m.agency &&
    answers.objective === m.objective &&
    answers.instruments === m.instruments &&
    answers.duration === m.duration;

  if (allCorrect) {
    showOverlay(m);
    // aggiorna checkpoint ogni 5 missioni (alla 5,10,15...)
    if ((state.missionIndex + 1) % 5 === 0) {
      state.checkpointIndex = state.missionIndex;
    }
  } else {
    // se sbagli torni alla precedente, ma non oltre il checkpoint
    const prev = state.missionIndex - 1;
    const limit = Math.floor(state.missionIndex / 5) * 5;
    state.missionIndex = Math.max(prev, limit);
    renderMission();
  }
}

function showOverlay(m) {
  $("#overlay-title").textContent = m.name;
  $("#overlay-desc").textContent = m.description + "\n\n• Indizi corretti:\n" +
    `  – Vettore: ${m.rocket}\n  – Anno: ${m.year}\n  – Agenzia: ${m.agency}\n` +
    `  – Obiettivo: ${m.objective}\n  – Strumenti: ${m.instruments}\n  – Durata: ${m.duration}`;

  $("#overlay").classList.remove("hidden");
  $("#overlay").setAttribute("aria-hidden", "false");
  // narrazione automatica al completamento
  speak(m.description);
}

function hideOverlay() {
  $("#overlay").classList.add("hidden");
  $("#overlay").setAttribute("aria-hidden", "true");
}

function nextMission() {
  const { MISSIONS } = window.GAME_DATA;
  hideOverlay();
  if (state.missionIndex < MISSIONS.length - 1) {
    state.missionIndex += 1;
    renderMission();
  } else {
    alert("Hai completato tutte le missioni! 🎉");
  }
}

function init() {
  // schermate
  $("#btn-start").addEventListener("click", () => {
    showScreen("#screen-game");
    renderMission();
  });

  $("#btn-conferma").addEventListener("click", checkAnswers);
  $("#btn-salta").addEventListener("click", () => {
    const prev = state.missionIndex - 1;
    const limit = Math.floor(state.missionIndex / 5) * 5;
    state.missionIndex = Math.max(prev, limit);
    renderMission();
  });

  $("#btn-avanti").addEventListener("click", nextMission);
  $("#btn-riascolta").addEventListener("click", () => {
    const { MISSIONS } = window.GAME_DATA;
    speak(MISSIONS[state.missionIndex].description);
  });

  $("#btn-mute").addEventListener("click", (e) => {
    state.muted = !state.muted;
    e.currentTarget.textContent = state.muted ? "🔇 Voce OFF" : "🔈 Voce ON";
    e.currentTarget.setAttribute("aria-pressed", String(!state.muted));
    if (state.muted) stopSpeaking();
  });

  // workaround per caricare le voci
  if ("speechSynthesis" in window) {
    window.speechSynthesis.onvoiceschanged = () => {
      state.voicesLoaded = true;
    };
  }
}

document.addEventListener("DOMContentLoaded", init);
