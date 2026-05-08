const rites = {
  "night-fire": {
    name: "Night Fire Ritual",
    promise: "Light a small night fire for a restless mind, bad dreams, or someone you love.",
    entry: "The night is not empty. Begin with a small fire.",
    startLabel: "Light the Night Fire",
    recipients: ["Myself", "My child", "My partner", "My parent", "Someone far away"],
    situationQuestion: "What brings you to the fire?",
    situations: {
      "Restless thoughts": "scattered",
      "Bad dreams": "fearful",
      "Worry for someone": "thin",
      "Heavy heart": "heavy",
      "I cannot let the day go": "blocked",
    },
    guardians: ["Hearth fire", "Night lamp", "Home circle", "Quiet mask"],
    guardianCopy:
      "Call the hearth fire. It does not chase the night. It keeps a center inside it.",
    actionType: "ember",
    actionCopy: "Hold the ember until the fire wakes.",
    intentionPrompt: "Place one thought beside the fire.",
    intentionPlaceholder: "Tonight, I ask for...",
    ctas: ["Save Night Charm", "Unlock Deeper Sleep Rite - $2.99", "Join Waitlist"],
  },
  "mountain-charm": {
    name: "Mountain Protection Charm",
    promise:
      "Create a symbolic protection charm before a difficult day, journey, conflict, or for someone you love.",
    entry: "Before the road begins, mark the boundary.",
    startLabel: "Create a Charm",
    recipients: ["Myself", "My child", "My partner", "My parent", "Someone traveling"],
    situationQuestion: "What is ahead?",
    situations: {
      "A difficult day": "thin",
      "A journey": "fearful",
      "An exam or interview": "scattered",
      "A conflict": "noisy",
      "A period of uncertainty": "blocked",
    },
    guardians: ["Mountain", "Threshold gate", "Red thread", "Drum"],
    guardianCopy: "Choose what will stand at the edge.",
    actionType: "seal",
    actionCopy: "Seal the four corners. Let the charm know its boundary.",
    intentionPrompt: "Name the protection.",
    intentionPlaceholder: "May this day be steady...",
    ctas: ["Save Charm", "Save High-Resolution Charm - $1.99", "Unlock Deeper Protection Rite - $2.99"],
  },
  cleansing: {
    name: "Cleansing the Bad Air",
    promise: "Clear a heavy room, tense mood, or difficult day through symbolic light and sound.",
    entry: "A room can carry what was left unfinished. Begin by finding the corners.",
    startLabel: "Begin Cleansing",
    recipients: ["Myself", "My room", "My home", "My family", "Someone's home far away"],
    situationQuestion: "What feels heavy?",
    situations: {
      "The room feels dense": "heavy",
      "There was conflict": "noisy",
      "The day felt unlucky": "blocked",
      "The home feels cold": "cold",
      "I want a clean beginning": "scattered",
    },
    guardians: ["Bell", "Hearth fire", "Water well", "Home circle"],
    guardianCopy: "Choose what will clear the air.",
    actionType: "sweep",
    actionCopy: "Sweep the light through each corner. Ring once to close what has been cleared.",
    intentionPrompt: "What should leave this space?",
    intentionPlaceholder: "Let this room release...",
    ctas: ["Save Cleansing Record", "Unlock Full Home Rite - $2.99", "Join Waitlist"],
  },
};

const blessingByRite = {
  "night-fire": {
    default: "May this fire keep a quiet place for your heart.",
    child: "May your child sleep under a quiet fire.",
    parent: "May your parent rest beneath a steady night lamp.",
    partner: "May the night hold your partner gently until morning.",
  },
  "mountain-charm": {
    default: "May the road be steady and the boundary hold.",
    child: "May your child move through the day with a steady gate around them.",
    parent: "May your parent's road be steady and well-lit.",
    partner: "May the way open cleanly, and may the boundary hold.",
  },
  cleansing: {
    default: "May the heavy air pass, and may this home remember warmth.",
    family: "May the noise pass without entering the center of this family.",
    home: "May this home remember warmth at every corner.",
  },
};

const practicalSteps = {
  "night-fire": "Put the phone down for ten minutes after this rite.",
  "mountain-charm": "Before leaving, pause at the door and take one slow breath.",
  cleansing: "Open a window if you can, even for a moment.",
};

const modal = document.querySelector("#ritual-modal");
const stage = document.querySelector("#ritual-stage");
const progressBar = document.querySelector("#progress-bar");
const waitlistForm = document.querySelector("#waitlist-form");
const formStatus = document.querySelector("#form-status");
const feedbackForm = document.querySelector("#feedback-form");
const feedbackStatus = document.querySelector("#feedback-status");
const refreshReviewButton = document.querySelector("#refresh-review");
const copyReviewButton = document.querySelector("#copy-review");
const reviewStats = document.querySelector("#review-stats");
const reviewSummary = document.querySelector("#review-summary");
const photoAnchorInput = document.querySelector("#photo-anchor-input");
const photoPreview = document.querySelector("#photo-preview");
const photoAnchorStatus = document.querySelector("#photo-anchor-status");
const usePhotoRiteButton = document.querySelector("#use-photo-rite");
const clearPhotoAnchorButton = document.querySelector("#clear-photo-anchor");
const photoFileName = document.querySelector("#photo-file-name");
const eventKey = "nuorite_test_events";
const stateKey = "nuorite_saved_state";

let ritualState = null;

function track(event, properties = {}) {
  const events = JSON.parse(localStorage.getItem(eventKey) || "[]");
  events.push({
    event,
    properties,
    at: new Date().toISOString(),
  });
  localStorage.setItem(eventKey, JSON.stringify(events.slice(-100)));
  renderReview();
}

function saveState(payload) {
  const saved = JSON.parse(localStorage.getItem(stateKey) || "[]");
  saved.unshift({
    ...payload,
    at: new Date().toISOString(),
  });
  localStorage.setItem(stateKey, JSON.stringify(saved.slice(0, 12)));
}

function scrollToTarget(id) {
  document.querySelector(`#${id}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

document.querySelectorAll("[data-scroll-target]").forEach((button) => {
  button.addEventListener("click", () => scrollToTarget(button.dataset.scrollTarget));
});

document.querySelectorAll("[data-start-rite]").forEach((button) => {
  button.addEventListener("click", () => startRite(button.dataset.startRite));
});

document.querySelectorAll("[data-close-modal]").forEach((button) => {
  button.addEventListener("click", closeModal);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && modal.classList.contains("is-open")) {
    closeModal();
  }
});

waitlistForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const data = new FormData(waitlistForm);
  const email = data.get("email");
  const interest = data.get("interest");
  track("waitlist_submitted", { email, interest });
  formStatus.textContent = "Submitting...";
  const ok = await submitNetlifyForm(waitlistForm);
  if (ok) {
    formStatus.textContent = "You're on the early access list.";
    waitlistForm.reset();
  } else {
    formStatus.textContent = "Submission failed. Please try again or contact us directly.";
  }
});

feedbackForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const data = new FormData(feedbackForm);
  const rite = data.get("rite");
  const recipient = data.get("recipient");
  const note = data.get("note");
  track("feedback_submitted", { rite, recipient, note });
  feedbackStatus.textContent = "Submitting...";
  const ok = await submitNetlifyForm(feedbackForm);
  if (ok) {
    feedbackStatus.textContent = "Feedback received. Thank you.";
    feedbackForm.reset();
  } else {
    feedbackStatus.textContent = "Submission failed. Please try again or contact us directly.";
  }
});

async function submitNetlifyForm(form) {
  const formData = new FormData(form);
  const body = new URLSearchParams(formData).toString();
  try {
    const response = await fetch("/", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body,
    });
    return response.ok;
  } catch {
    return false;
  }
}

refreshReviewButton.addEventListener("click", renderReview);
copyReviewButton.addEventListener("click", async () => {
  const summary = buildReviewSummary();
  try {
    await navigator.clipboard.writeText(summary);
    copyReviewButton.textContent = "Copied";
  } catch {
    copyReviewButton.textContent = "Copy unavailable";
  }
});

photoAnchorInput.addEventListener("change", () => {
  const file = photoAnchorInput.files?.[0];
  if (!file) return;

  if (!file.type.startsWith("image/")) {
    photoAnchorStatus.textContent = "Choose an image file only.";
    return;
  }

  const imageUrl = URL.createObjectURL(file);
  photoPreview.innerHTML = `<img src="${imageUrl}" alt="Private local ritual anchor preview" />`;
  photoFileName.textContent = file.name;
  usePhotoRiteButton.disabled = false;
  clearPhotoAnchorButton.disabled = false;
  photoAnchorStatus.textContent =
    "Local photo ready. It stays in this browser session and is not uploaded.";
  track("photo_anchor_selected", {
    file_type: file.type,
    file_size_kb: Math.round(file.size / 1024),
  });
});

usePhotoRiteButton.addEventListener("click", () => {
  if (usePhotoRiteButton.disabled) return;
  track("photo_rite_started", { rite_type: "photo-cleansing" });
  startRite("cleansing");
});

clearPhotoAnchorButton.addEventListener("click", () => {
  photoAnchorInput.value = "";
  photoFileName.textContent = "No file selected";
  photoPreview.innerHTML = `
    <div class="photo-preview-empty">
      <span class="photo-symbol" aria-hidden="true"></span>
      <p>Your photo will appear here as a private ritual field.</p>
    </div>
  `;
  usePhotoRiteButton.disabled = true;
  clearPhotoAnchorButton.disabled = true;
  photoAnchorStatus.textContent = "Photo cleared from the prototype view.";
  track("photo_anchor_cleared");
});

document.querySelector("#view-events").addEventListener("click", () => {
  openModal();
  progressBar.style.width = "100%";
  const events = JSON.parse(localStorage.getItem(eventKey) || "[]");
  stage.innerHTML = `
    <h2 id="ritual-title">Local test events</h2>
    <p>These are stored in this browser only, for early validation before analytics is connected.</p>
    <pre class="local-events">${escapeHtml(JSON.stringify(events, null, 2)) || "[]"}</pre>
    <div class="stage-actions">
      <button class="button primary" type="button" data-copy-events>Copy Events</button>
      <button class="button secondary" type="button" data-clear-events>Clear Events</button>
      <button class="button primary" type="button" data-close-modal>Close</button>
    </div>
  `;
  stage.querySelector("[data-copy-events]").addEventListener("click", async (event) => {
    const json = JSON.stringify(JSON.parse(localStorage.getItem(eventKey) || "[]"), null, 2);
    try {
      await navigator.clipboard.writeText(json);
      event.currentTarget.textContent = "Copied";
    } catch {
      event.currentTarget.textContent = "Copy unavailable";
    }
  });
  stage.querySelector("[data-clear-events]").addEventListener("click", () => {
    localStorage.removeItem(eventKey);
    stage.querySelector(".local-events").textContent = "[]";
  });
  stage.querySelector("[data-close-modal]").addEventListener("click", closeModal);
});

function startRite(riteId) {
  ritualState = {
    riteId,
    step: 0,
    recipient: "",
    situation: "",
    disturbance: "",
    guardian: "",
    actionComplete: false,
    intention: "",
  };
  track("rite_started", { rite_type: riteId });
  openModal();
  renderEntry();
}

function openModal() {
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

function setProgress(step) {
  const percent = Math.max(8, Math.round((step / 7) * 100));
  progressBar.style.width = `${percent}%`;
}

function rite() {
  return rites[ritualState.riteId];
}

function renderEntry() {
  setProgress(1);
  const current = rite();
  stage.innerHTML = `
    <p class="eyebrow">Begin the rite</p>
    <h2 id="ritual-title">${current.name}</h2>
    <p>${current.promise}</p>
    <div class="ritual-field">
      <button class="ember-button" type="button" data-next>${current.startLabel}</button>
    </div>
    <p class="disclaimer">${current.entry}</p>
    <div class="stage-actions">
      <button class="button secondary" type="button" data-close-modal>Leave</button>
    </div>
  `;
  stage.querySelector("[data-next]").addEventListener("click", renderRecipient);
  stage.querySelector("[data-close-modal]").addEventListener("click", closeModal);
}

function renderRecipient() {
  setProgress(2);
  const current = rite();
  renderOptions({
    eyebrow: "Recipient",
    title: "Who is this rite for?",
    body: "A rite can be made for yourself, your family, your home, or someone you love.",
    options: current.recipients,
    onSelect: (value) => {
      ritualState.recipient = value;
      track("recipient_selected", { rite_type: ritualState.riteId, recipient: value });
      renderSituation();
    },
  });
}

function renderSituation() {
  setProgress(3);
  const current = rite();
  renderOptions({
    eyebrow: "Situation",
    title: current.situationQuestion,
    body: "Choose the closest doorway. The rite will shape itself from there.",
    options: Object.keys(current.situations),
    onSelect: (value) => {
      ritualState.situation = value;
      ritualState.disturbance = current.situations[value];
      track("situation_selected", {
        rite_type: ritualState.riteId,
        recipient: ritualState.recipient,
        situation: value,
        disturbance: ritualState.disturbance,
      });
      renderDisturbance();
    },
  });
}

function renderDisturbance() {
  setProgress(4);
  stage.innerHTML = `
    <p class="eyebrow">Sense the disturbance</p>
    <h2 id="ritual-title">The air feels ${ritualState.disturbance}</h2>
    <p>${disturbanceCopy(ritualState.disturbance)}</p>
    <div class="stage-actions">
      <button class="button primary" type="button" data-next>Call a Guardian</button>
      <button class="button secondary" type="button" data-back>Back</button>
    </div>
  `;
  stage.querySelector("[data-next]").addEventListener("click", renderGuardian);
  stage.querySelector("[data-back]").addEventListener("click", renderSituation);
}

function renderGuardian() {
  setProgress(5);
  const current = rite();
  renderOptions({
    eyebrow: "Call a guardian",
    title: current.guardianCopy,
    body: "Guardians are symbolic forces of boundary, warmth, sound, memory, or stillness.",
    options: current.guardians,
    onSelect: (value) => {
      ritualState.guardian = value;
      track("guardian_selected", {
        rite_type: ritualState.riteId,
        guardian: value,
        disturbance: ritualState.disturbance,
      });
      renderAction();
    },
  });
}

function renderAction() {
  setProgress(6);
  const current = rite();
  const actionMarkup = {
    ember: `
      <div class="ritual-field">
        <button class="ember-button" type="button" data-complete-action>Hold the Ember</button>
      </div>
    `,
    seal: `
      <div class="ritual-field">
        <div class="seal-grid" aria-label="Charm seal">
          <button class="seal-corner" type="button" aria-label="Seal first corner"></button>
          <button class="seal-corner" type="button" aria-label="Seal second corner"></button>
          <button class="seal-corner" type="button" aria-label="Seal third corner"></button>
          <button class="seal-corner" type="button" aria-label="Seal fourth corner"></button>
        </div>
      </div>
    `,
    sweep: `
      <div class="ritual-field">
        <div class="sweep-field">
          <button class="sweep-light" type="button" data-complete-action aria-label="Sweep light"></button>
        </div>
      </div>
    `,
  }[current.actionType];

  stage.innerHTML = `
    <p class="eyebrow">Perform the action</p>
    <h2 id="ritual-title">${current.actionCopy}</h2>
    ${actionMarkup}
    <div class="stage-actions">
      <button class="button primary" type="button" data-next disabled>Continue</button>
      <button class="button secondary" type="button" data-back>Back</button>
    </div>
  `;

  const next = stage.querySelector("[data-next]");
  stage.querySelector("[data-back]").addEventListener("click", renderGuardian);

  if (current.actionType === "seal") {
    const corners = Array.from(stage.querySelectorAll(".seal-corner"));
    corners.forEach((corner) => {
      corner.addEventListener("click", () => {
        corner.classList.add("done");
        if (corners.every((item) => item.classList.contains("done"))) {
          completeAction(next);
        }
      });
    });
  } else if (current.actionType === "sweep") {
    stage.querySelector("[data-complete-action]").addEventListener("click", () => {
      stage.querySelector(".sweep-field").classList.add("is-cleared");
      completeAction(next);
    });
  } else {
    const ember = stage.querySelector("[data-complete-action]");
    let timer;
    ember.addEventListener("pointerdown", () => {
      timer = window.setTimeout(() => {
        ember.classList.add("is-lit");
        ember.textContent = "Fire Wakes";
        completeAction(next);
      }, 900);
    });
    ["pointerup", "pointerleave", "pointercancel"].forEach((eventName) => {
      ember.addEventListener(eventName, () => window.clearTimeout(timer));
    });
  }

  next.addEventListener("click", renderIntention);
}

function completeAction(nextButton) {
  ritualState.actionComplete = true;
  nextButton.disabled = false;
  track("action_completed", {
    rite_type: ritualState.riteId,
    guardian: ritualState.guardian,
    disturbance: ritualState.disturbance,
  });
}

function renderIntention() {
  setProgress(7);
  const current = rite();
  stage.innerHTML = `
    <p class="eyebrow">Set an intention</p>
    <h2 id="ritual-title">${current.intentionPrompt}</h2>
    <p>This line stays in your browser for the MVP. Do not enter sensitive private details.</p>
    <textarea class="intention-input" maxlength="180" placeholder="${current.intentionPlaceholder}"></textarea>
    <div class="stage-actions">
      <button class="button primary" type="button" data-next>Close with Peace</button>
      <button class="button secondary" type="button" data-skip>Skip</button>
    </div>
  `;
  stage.querySelector("[data-next]").addEventListener("click", () => {
    ritualState.intention = stage.querySelector(".intention-input").value.trim();
    track("intention_submitted", {
      rite_type: ritualState.riteId,
      has_intention: Boolean(ritualState.intention),
    });
    renderClosing();
  });
  stage.querySelector("[data-skip]").addEventListener("click", renderClosing);
}

function renderClosing() {
  setProgress(7);
  const current = rite();
  const blessing = getBlessing();
  const charmText = getCharmText();
  const savedPayload = {
    rite_type: ritualState.riteId,
    recipient: ritualState.recipient,
    situation: ritualState.situation,
    disturbance: ritualState.disturbance,
    guardian: ritualState.guardian,
    intention: ritualState.intention,
    blessing,
  };

  track("rite_completed", {
    rite_type: ritualState.riteId,
    recipient: ritualState.recipient,
    situation: ritualState.situation,
    disturbance: ritualState.disturbance,
    guardian: ritualState.guardian,
  });

  stage.innerHTML = `
    <p class="eyebrow">Close with peace</p>
    <h2 id="ritual-title">${blessing}</h2>
    <div class="result-layout">
      <div class="generated-charm" aria-label="Generated symbolic charm"></div>
      <div>
        <p><strong>${escapeHtml(charmText)}</strong></p>
        <p>${practicalSteps[ritualState.riteId]}</p>
        <p>Return when the moment has passed, and close the rite with thanks.</p>
      </div>
    </div>
    <div class="stage-actions">
      ${current.ctas.map((cta, index) => `<button class="button ${index === 0 ? "primary" : "secondary"}" type="button" data-result-cta="${escapeHtml(cta)}">${escapeHtml(cta)}</button>`).join("")}
      <button class="button secondary" type="button" data-result-cta="Copy Blessing">Copy Blessing</button>
      <button class="button secondary" type="button" data-result-cta="Leave Feedback">Leave Feedback</button>
      <button class="button secondary" type="button" data-close-modal>Close</button>
    </div>
  `;

  stage.querySelectorAll("[data-result-cta]").forEach((button) => {
    button.addEventListener("click", () => {
      const label = button.dataset.resultCta;
      if (isFakePaymentLabel(label)) {
        track("fake_payment_clicked", {
          rite_type: ritualState.riteId,
          fake_payment_product: label,
        });
        button.textContent = "Interest recorded";
      } else if (label.toLowerCase().includes("save")) {
        saveState(savedPayload);
        track("charm_saved", savedPayload);
        button.textContent = "Saved in this browser";
      } else if (label.toLowerCase().includes("copy")) {
        copyBlessing(savedPayload, button);
      } else if (label.toLowerCase().includes("feedback")) {
        closeModal();
        scrollToTarget("feedback");
      } else if (label.toLowerCase().includes("waitlist")) {
        closeModal();
        scrollToTarget("waitlist");
      } else {
        button.textContent = "Recorded";
      }
    });
  });

  stage.querySelector("[data-close-modal]").addEventListener("click", closeModal);
}

async function copyBlessing(payload, button) {
  const text = [
    "NuoRite",
    payload.blessing,
    `Rite: ${rites[payload.rite_type].name}`,
    `For: ${payload.recipient}`,
    `Guardian: ${payload.guardian}`,
    `Disturbance: ${payload.disturbance}`,
    practicalSteps[payload.rite_type],
  ].join("\n");

  try {
    await navigator.clipboard.writeText(text);
    track("blessing_copied", {
      rite_type: payload.rite_type,
      recipient: payload.recipient,
      guardian: payload.guardian,
    });
    button.textContent = "Copied";
  } catch {
    button.textContent = "Copy unavailable";
  }
}

function isFakePaymentLabel(label) {
  const normalized = label.toLowerCase();
  return normalized.includes("$") || normalized.includes("unlock") || normalized.includes("monthly");
}

function renderOptions({ eyebrow, title, body, options, onSelect }) {
  stage.innerHTML = `
    <p class="eyebrow">${eyebrow}</p>
    <h2 id="ritual-title">${title}</h2>
    <p>${body}</p>
    <div class="option-grid">
      ${options.map((option) => `<button class="option-button" type="button" data-option="${escapeHtml(option)}">${escapeHtml(option)}</button>`).join("")}
    </div>
  `;
  stage.querySelectorAll("[data-option]").forEach((button) => {
    button.addEventListener("click", () => onSelect(button.dataset.option));
  });
}

function disturbanceCopy(disturbance) {
  return {
    cold: "Cold is the feeling of warmth withdrawing. The rite begins by calling a center back.",
    heavy: "Heavy air carries what has not been released. The rite gives it a form and an exit.",
    scattered: "Scattered thoughts move in too many directions. The rite gathers them around one mark.",
    blocked: "Blocked air is a road that has paused. The rite makes a small opening.",
    fearful: "Fearful air watches the dark too closely. The rite places a warm boundary around it.",
    noisy: "Noisy air is conflict and static. The rite lowers the sound until the center can hear itself.",
    thin: "Thin air means the boundary feels weak. The rite marks the edge again.",
  }[disturbance];
}

function getBlessing() {
  const familyWord = ritualState.recipient.toLowerCase();
  const pool = blessingByRite[ritualState.riteId];
  if (familyWord.includes("child") && pool.child) return pool.child;
  if (familyWord.includes("parent") && pool.parent) return pool.parent;
  if (familyWord.includes("partner") && pool.partner) return pool.partner;
  if (familyWord.includes("family") && pool.family) return pool.family;
  if (familyWord.includes("home") && pool.home) return pool.home;
  return pool.default;
}

function getCharmText() {
  const guardian = ritualState.guardian.toLowerCase();
  if (guardian.includes("gate")) return "The gate holds.";
  if (guardian.includes("thread")) return "A thread remains.";
  if (guardian.includes("mountain")) return "The mountain keeps its place.";
  if (guardian.includes("bell")) return "Let the heavy air pass.";
  if (guardian.includes("fire") || guardian.includes("lamp")) return "Rest within the fire.";
  if (guardian.includes("drum")) return "The drum calls the center back.";
  return "Return with peace.";
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

track("page_view", { path: window.location.pathname || "index.html" });
renderReview();

function getEvents() {
  return JSON.parse(localStorage.getItem(eventKey) || "[]");
}

function countEvents(events, eventName) {
  return events.filter((item) => item.event === eventName).length;
}

function buildReviewSummary() {
  const events = getEvents();
  const byRite = events
    .filter((item) => item.properties?.rite_type)
    .reduce((acc, item) => {
      const riteType = item.properties.rite_type;
      acc[riteType] = acc[riteType] || { started: 0, completed: 0, fakePayment: 0, saved: 0 };
      if (item.event === "rite_started") acc[riteType].started += 1;
      if (item.event === "rite_completed") acc[riteType].completed += 1;
      if (item.event === "fake_payment_clicked") acc[riteType].fakePayment += 1;
      if (item.event === "charm_saved") acc[riteType].saved += 1;
      return acc;
    }, {});

  const feedback = events.filter((item) => item.event === "feedback_submitted");
  const lines = [
    "NuoRite Prototype Review",
    `Events: ${events.length}`,
    `Rites started: ${countEvents(events, "rite_started")}`,
    `Rites completed: ${countEvents(events, "rite_completed")}`,
    `Fake payment clicks: ${countEvents(events, "fake_payment_clicked")}`,
    `Waitlist submissions: ${countEvents(events, "waitlist_submitted")}`,
    `Feedback submissions: ${feedback.length}`,
    "",
    "By rite:",
    JSON.stringify(byRite, null, 2),
  ];

  if (feedback.length) {
    lines.push("", "Feedback notes:");
    feedback.slice(-8).forEach((item, index) => {
      lines.push(`${index + 1}. ${item.properties.rite} / ${item.properties.recipient}: ${item.properties.note}`);
    });
  }

  return lines.join("\n");
}

function renderReview() {
  if (!reviewStats || !reviewSummary) return;
  const events = getEvents();
  const stats = [
    ["Started", countEvents(events, "rite_started")],
    ["Completed", countEvents(events, "rite_completed")],
    ["Paid clicks", countEvents(events, "fake_payment_clicked")],
    ["Feedback", countEvents(events, "feedback_submitted")],
  ];
  reviewStats.innerHTML = stats
    .map(([label, value]) => `<div class="review-stat"><strong>${value}</strong><span>${label}</span></div>`)
    .join("");
  reviewSummary.textContent = buildReviewSummary();
}
