const SECRET_PIN = "aden";
const lockScreen = document.getElementById("lock-screen");
const bucketApp = document.getElementById("bucket-app");
const pinForm = document.getElementById("pin-form");
const pinInput = document.getElementById("pin-input");
const lockFeedback = document.getElementById("lock-feedback");
const clueBtn = document.getElementById("clue-btn");

let attemptCount = 0;

pinForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const entered = pinInput.value.trim().toLowerCase();

  if (entered === SECRET_PIN) {
    lockScreen.classList.add("hidden");
    bucketApp.classList.remove("hidden");
    renderBucket();
  } else {
    attemptCount++;
    pinInput.value = "";
    pinInput.classList.remove("shake");
    void pinInput.offsetWidth;
    pinInput.classList.add("shake");

    if (attemptCount === 1) {
      lockFeedback.textContent = "Ups, password belum tepat! Coba tebak lagi 🍓";
    } else if (attemptCount === 2) {
      lockFeedback.textContent = "Masih salah nih, coba ingat nama panggilan spesial 😉";
    } else {
      lockFeedback.textContent = "Clue: 4 huruf, diawali huruf 'a' dan diakhiri 'n' ✨";
    }
  }
});

clueBtn.addEventListener("click", () => {
  lockFeedback.textContent = "Clue: Nama panggilan (4 huruf: a _ _ n) 🌸";
  pinInput.focus();
});

const flowersArea = document.getElementById("flowers-area");
const flowerLog = document.getElementById("flower-log");
const clearBtn = document.getElementById("clear-btn");
const addButtons = document.querySelectorAll("button[data-item]");
const cardNoteInput = document.getElementById("card-note");
const notePreview = document.getElementById("note-preview");

let bouquetItems = [
  { icon: "🌸", name: "Bunga Sakura" },
  { icon: "🍓", name: "Stroberi Segar" },
  { icon: "🌷", name: "Tulip Pink" }
];

function renderBucket() {
  flowersArea.innerHTML = "";
  flowerLog.innerHTML = "";

  if (bouquetItems.length === 0) {
    const hint = document.createElement("span");
    hint.className = "empty-hint";
    hint.textContent = "Klik tombol di atas untuk mulai merangkai 🌸🍓";
    flowersArea.appendChild(hint);
    return;
  }

  bouquetItems.forEach((item, index) => {
    const stem = document.createElement("span");
    stem.className = "stem-item";
    stem.textContent = item.icon;
    stem.title = `${item.name} (klik untuk hapus)`;
    stem.addEventListener("click", () => {
      bouquetItems.splice(index, 1);
      renderBucket();
    });
    flowersArea.appendChild(stem);
  });

  const counts = {};
  bouquetItems.forEach((item) => {
    const key = `${item.icon} ${item.name}`;
    counts[key] = (counts[key] || 0) + 1;
  });

  Object.entries(counts).forEach(([label, total]) => {
    const tag = document.createElement("li");
    tag.textContent = `${label} ×${total}`;
    flowerLog.appendChild(tag);
  });
}

addButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    bouquetItems.push({
      icon: btn.dataset.item,
      name: btn.dataset.name
    });
    renderBucket();
  });
});

clearBtn.addEventListener("click", () => {
  bouquetItems = [];
  renderBucket();
});

cardNoteInput.addEventListener("input", (e) => {
  const text = e.target.value.trim();
  notePreview.textContent = text
    ? `"${text}"`
    : `"Untuk hari yang manis seperti stroberi 🍓"`;
});
