const STORAGE_KEY = "neuroscreen_ai2_history";

const state = {
  step: 1,
  totalSteps: 5,
  data: {
    MMSE: 16.5,
    MemoryComplaints: 1,
    BehavioralProblems: 0,
    ADL: 4.2,
    FunctionalAssessment: 5.1,
    SleepQuality: 6.4,
    DietQuality: 4.8,
    PhysicalActivity: 4.2,
    AlcoholConsumption: 8.5,
    BMI: 27.5,
    DiastolicBP: 85,
    CholesterolTotal: 225,
    CholesterolLDL: 130,
    CholesterolTriglycerides: 215,
    CholesterolHDL: 52.4,
    TG_HDL_Index: 4.1,
  },
};

const LAB_PRESETS = {
  normal: { DiastolicBP: 76, CholesterolTotal: 188, CholesterolLDL: 98, CholesterolTriglycerides: 132, CholesterolHDL: 62.9, TG_HDL_Index: 2.1 },
  borderline: { DiastolicBP: 85, CholesterolTotal: 225, CholesterolLDL: 130, CholesterolTriglycerides: 215, CholesterolHDL: 52.4, TG_HDL_Index: 4.1 },
  high: { DiastolicBP: 94, CholesterolTotal: 248, CholesterolLDL: 152, CholesterolTriglycerides: 280, CholesterolHDL: 45.2, TG_HDL_Index: 6.2 },
};

const QUICK_PRESETS = {
  high: {
    label: "Simulasi Risiko Tinggi",
    MMSE: 9.5, ADL: 2.1, FunctionalAssessment: 2.4, MemoryComplaints: 1, BehavioralProblems: 1,
    DietQuality: 3.2, SleepQuality: 5.2, PhysicalActivity: 2.1, AlcoholConsumption: 11.5, BMI: 29.4,
    ...LAB_PRESETS.high,
  },
  borderline: {
    label: "Simulasi Perbatasan",
    MMSE: 16.5, ADL: 4.2, FunctionalAssessment: 5.1, MemoryComplaints: 1, BehavioralProblems: 0,
    DietQuality: 4.8, SleepQuality: 6.4, PhysicalActivity: 4.2, AlcoholConsumption: 8.5, BMI: 27.5,
    ...LAB_PRESETS.borderline,
  },
  low: {
    label: "Simulasi Risiko Rendah",
    MMSE: 26.8, ADL: 8.6, FunctionalAssessment: 8.2, MemoryComplaints: 0, BehavioralProblems: 0,
    DietQuality: 7.8, SleepQuality: 8.4, PhysicalActivity: 7.6, AlcoholConsumption: 3.0, BMI: 23.1,
    ...LAB_PRESETS.normal,
  },
};

// ==================== VIEW NAVIGATION ====================
function switchView(viewName) {
  document.querySelectorAll(".view").forEach((v) => v.classList.remove("active"));
  const target = document.getElementById(`view-${viewName}`);
  if (target) target.classList.add("active");

  document.querySelectorAll(".bnav-item").forEach((b) => {
    b.classList.toggle("active", b.dataset.goto === viewName);
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.querySelectorAll("[data-goto]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const dest = btn.dataset.goto;
    if (dest === "wizard") startWizard();
    else switchView(dest);
  });
});

document.getElementById("btn-start-screening").addEventListener("click", startWizard);
document.getElementById("btn-exit-wizard").addEventListener("click", () => switchView("home"));
document.getElementById("btn-new-check").addEventListener("click", startWizard);
document.getElementById("btn-back-home").addEventListener("click", () => switchView("home"));

// ==================== WIZARD LOGIC ====================
function startWizard() {
  state.step = 1;
  renderStep();
  switchView("wizard");
}

function renderStep() {
  document.querySelectorAll(".wizard-step").forEach((el) => {
    el.classList.toggle("active", Number(el.dataset.step) === state.step);
  });
  document.getElementById("step-counter").textContent = `Langkah ${state.step} dari ${state.totalSteps}`;
  document.getElementById("wizard-progress").style.width = `${(state.step / state.totalSteps) * 100}%`;

  document.querySelectorAll("#step-dots .dot").forEach((d, idx) => {
    d.classList.remove("active", "done");
    if (idx + 1 < state.step) d.classList.add("done");
    else if (idx + 1 === state.step) d.classList.add("active");
  });

  const backBtn = document.getElementById("btn-prev");
  const nextBtn = document.getElementById("btn-next");
  backBtn.classList.toggle("hidden", state.step === 1);
  nextBtn.textContent = state.step === state.totalSteps ? "Lihat Hasil Analisis ✨" : "Lanjut →";
  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.getElementById("btn-prev").addEventListener("click", () => {
  if (state.step > 1) {
    state.step -= 1;
    renderStep();
  }
});

document.getElementById("btn-next").addEventListener("click", () => {
  if (state.step < state.totalSteps) {
    state.step += 1;
    renderStep();
  } else {
    submitPrediction("Skrining Panduan");
  }
});

// ==================== STEP 1: MMSE PICKER ====================
const mmseRange = document.getElementById("input-MMSE");
const mmseLive = document.getElementById("mmse-live-val");

function setMMSE(val) {
  state.data.MMSE = parseFloat(val);
  mmseRange.value = state.data.MMSE;
  mmseLive.textContent = `${state.data.MMSE.toFixed(1)} / 30`;
}

document.querySelectorAll("#mmse-picker .intensity-card").forEach((card) => {
  card.addEventListener("click", () => {
    document.querySelectorAll("#mmse-picker .intensity-card").forEach((c) => c.classList.remove("selected"));
    card.classList.add("selected");
    setMMSE(card.dataset.mmse);
  });
});

mmseRange.addEventListener("input", (e) => setMMSE(e.target.value));

// ==================== STEP 2: SYMPTOM BUBBLES ====================
function updateSymptomState() {
  const active = Array.from(document.querySelectorAll("#symptom-grid .symptom-bubble.selected"));
  const hasMem = active.some((b) => b.dataset.maps === "MemoryComplaints");
  const hasBeh = active.some((b) => b.dataset.maps === "BehavioralProblems");
  state.data.MemoryComplaints = hasMem ? 1 : 0;
  state.data.BehavioralProblems = hasBeh ? 1 : 0;
  document.getElementById("symptom-summary").innerHTML =
    `Terdeteksi: <strong>Keluhan Memori (${hasMem ? "Ya" : "Tidak"})</strong> • <strong>Masalah Perilaku (${hasBeh ? "Ya" : "Tidak"})</strong>`;
}

document.querySelectorAll("#symptom-grid .symptom-bubble").forEach((btn) => {
  btn.addEventListener("click", () => {
    if (btn.dataset.maps === "clear") {
      document.querySelectorAll("#symptom-grid .symptom-bubble").forEach((b) => b.classList.remove("selected"));
      btn.classList.add("selected");
    } else {
      document.querySelector('#symptom-grid .symptom-bubble[data-maps="clear"]').classList.remove("selected");
      btn.classList.toggle("selected");
    }
    updateSymptomState();
  });
});

// ==================== STEP 3: ADL & FUNCTIONAL ASSESSMENT ====================
function bindTileSlider(pickerId, rangeId, liveId, key) {
  const rangeEl = document.getElementById(rangeId);
  const liveEl = document.getElementById(liveId);
  const update = (v) => {
    state.data[key] = parseFloat(v);
    rangeEl.value = state.data[key];
    liveEl.textContent = `${state.data[key].toFixed(1)} / 10`;
  };
  document.querySelectorAll(`#${pickerId} .choice-tile`).forEach((tile) => {
    tile.addEventListener("click", () => {
      document.querySelectorAll(`#${pickerId} .choice-tile`).forEach((t) => t.classList.remove("selected"));
      tile.classList.add("selected");
      update(tile.dataset.val);
    });
  });
  rangeEl.addEventListener("input", (e) => update(e.target.value));
}

bindTileSlider("adl-picker", "input-ADL", "adl-live-val", "ADL");
bindTileSlider("fa-picker", "input-FunctionalAssessment", "fa-live-val", "FunctionalAssessment");

// ==================== STEP 4: LIFESTYLE CHIPS ====================
document.querySelectorAll(".chip-picker").forEach((group) => {
  const target = group.dataset.target;
  group.querySelectorAll(".l-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      group.querySelectorAll(".l-chip").forEach((c) => c.classList.remove("selected"));
      chip.classList.add("selected");
      state.data[target] = parseFloat(chip.dataset.val);
    });
  });
});

// ==================== STEP 5: LAB PRESETS & EXACT INPUTS ====================
const labIds = ["DiastolicBP", "CholesterolTotal", "CholesterolLDL", "CholesterolTriglycerides", "CholesterolHDL", "TG_HDL_Index"];

function syncLabInputs(vals) {
  labIds.forEach((k) => {
    if (vals[k] !== undefined) {
      state.data[k] = parseFloat(vals[k]);
      const el = document.getElementById(`input-${k}`);
      if (el) el.value = vals[k];
    }
  });
}

document.querySelectorAll("#lab-preset-picker .lab-card").forEach((card) => {
  card.addEventListener("click", () => {
    document.querySelectorAll("#lab-preset-picker .lab-card").forEach((c) => c.classList.remove("selected"));
    card.classList.add("selected");
    syncLabInputs(LAB_PRESETS[card.dataset.lab]);
  });
});

document.getElementById("btn-toggle-lab").addEventListener("click", () => {
  const panel = document.getElementById("exact-lab-panel");
  const chev = document.getElementById("lab-chevron");
  panel.classList.toggle("hidden");
  chev.textContent = panel.classList.contains("hidden") ? "▾" : "▴";
});

labIds.forEach((k) => {
  const el = document.getElementById(`input-${k}`);
  el.addEventListener("input", () => {
    state.data[k] = parseFloat(el.value) || 0;
    if (k === "CholesterolTriglycerides" || k === "CholesterolHDL") {
      const tg = parseFloat(document.getElementById("input-CholesterolTriglycerides").value);
      const hdl = parseFloat(document.getElementById("input-CholesterolHDL").value);
      if (tg > 0 && hdl > 0) {
        const idx = +(tg / hdl).toFixed(2);
        state.data.TG_HDL_Index = idx;
        document.getElementById("input-TG_HDL_Index").value = idx;
      }
    }
  });
});

// ==================== QUICK PRESETS ON HOME ====================
document.querySelectorAll(".quick-card").forEach((btn) => {
  btn.addEventListener("click", () => {
    const p = QUICK_PRESETS[btn.dataset.preset];
    if (!p) return;
    Object.assign(state.data, p);
    submitPrediction(p.label);
  });
});

// ==================== API PREDICTION & RESULT RENDER ====================
async function submitPrediction(sourceLabel) {
  const nextBtn = document.getElementById("btn-next");
  nextBtn.disabled = true;
  nextBtn.textContent = "Menganalisis...";

  try {
    const res = await fetch("/api/predict", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(state.data),
    });
    const result = await res.json();
    if (!res.ok) {
      alert(result.error || "Terjadi kesalahan saat menganalisis.");
      return;
    }
    renderResult(result);
    saveToHistory(result, sourceLabel);
    switchView("result");
  } catch (err) {
    alert("Gagal terhubung ke server: " + err.message);
  } finally {
    nextBtn.disabled = false;
    nextBtn.textContent = "Lihat Hasil Analisis ✨";
  }
}

function renderResult(data) {
  const hero = document.getElementById("res-hero");
  hero.className = `result-hero level-${data.level}`;
  document.getElementById("res-title").textContent = data.title;
  document.getElementById("res-subtitle").textContent = data.subtitle;
  document.getElementById("res-avg").textContent = `${data.average_risk.toFixed(1)}%`;

  // Animate circular gauge
  const circumference = 314.16;
  const offset = circumference - (data.average_risk / 100) * circumference;
  const arc = document.getElementById("gauge-arc");
  arc.style.stroke = data.level === "high" ? "#ef4444" : data.level === "medium" ? "#f59e0b" : "#10b981";
  requestAnimationFrame(() => {
    arc.style.strokeDashoffset = offset;
  });

  // Models
  const knnBadge = document.getElementById("res-knn-label");
  knnBadge.textContent = data.knn.label;
  knnBadge.className = `mc-badge ${data.knn.prediction === 1 ? "pos" : "neg"}`;
  document.getElementById("res-knn-prob").textContent = `${data.knn.prob_alzheimer.toFixed(1)}%`;
  document.getElementById("res-knn-bar").style.width = `${data.knn.prob_alzheimer}%`;

  const gnbBadge = document.getElementById("res-gnb-label");
  gnbBadge.textContent = data.gnb.label;
  gnbBadge.className = `mc-badge ${data.gnb.prediction === 1 ? "pos" : "neg"}`;
  document.getElementById("res-gnb-prob").textContent = `${data.gnb.prob_alzheimer.toFixed(1)}%`;
  document.getElementById("res-gnb-bar").style.width = `${data.gnb.prob_alzheimer}%`;

  // Factors
  const fWrap = document.getElementById("res-factors");
  fWrap.innerHTML = "";
  data.factors.forEach((f) => {
    const span = document.createElement("span");
    span.className = `f-chip ${f.type}`;
    span.textContent = f.label;
    fWrap.appendChild(span);
  });

  // Steps
  const sWrap = document.getElementById("res-steps");
  sWrap.innerHTML = "";
  data.steps.forEach((txt) => {
    const li = document.createElement("li");
    li.textContent = txt;
    sWrap.appendChild(li);
  });
}

// ==================== LOCALSTORAGE HISTORY ====================
function loadHistory() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
  } catch {
    return [];
  }
}

function saveToHistory(result, sourceLabel) {
  const list = loadHistory();
  list.unshift({
    date: new Date().toLocaleString("id-ID", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" }),
    source: sourceLabel,
    level: result.level,
    title: result.title,
    avg: result.average_risk.toFixed(1),
    knn: result.knn.prob_alzheimer.toFixed(1),
    gnb: result.gnb.prob_alzheimer.toFixed(1),
  });
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list.slice(0, 20)));
  renderHistoryViews();
}

function renderHistoryViews() {
  const list = loadHistory();
  const homeEl = document.getElementById("home-recent-list");
  const fullEl = document.getElementById("full-history-list");

  if (!list.length) {
    homeEl.className = "recent-empty";
    homeEl.innerHTML = 'Belum ada riwayat skrining. Tekan <strong>Mulai Skrining Sekarang</strong> untuk memulai.';
    fullEl.innerHTML = '<div class="recent-empty">Belum ada catatan skrining tersimpan.</div>';
    return;
  }

  const cardHtml = (item) => `
    <div class="hist-card level-${item.level}">
      <div class="hist-top">
        <strong>${item.title}</strong>
        <span>${item.date}</span>
      </div>
      <div class="hist-sub">${item.source} • Rerata: <strong>${item.avg}%</strong> (K-NN ${item.knn}% • GNB ${item.gnb}%)</div>
    </div>
  `;

  homeEl.className = "history-stack";
  homeEl.innerHTML = list.slice(0, 2).map(cardHtml).join("");
  fullEl.innerHTML = list.map(cardHtml).join("");
}

document.getElementById("btn-clear-all-history").addEventListener("click", () => {
  localStorage.removeItem(STORAGE_KEY);
  renderHistoryViews();
});

renderHistoryViews();
