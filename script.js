// بيانات القصائد الرومانسية في ديوان محمد
const POEMS = [
  {
    id: "eyes-painting",
    title: "لوحةُ عينيكِ",
    category: "ghazal",
    categoryLabel: "غزل",
    date: "قصيدة مختارة",
    excerpt: [
      "يا لوحةً رسمتْ جمالَ الكونِ في",
      "عينيّ، فارتاحتْ بها أشجاني"
    ],
    couplets: [
      ["يا لوحةً رسمتْ جمالَ الكونِ في", "عينيّ، فارتاحتْ بها أشجاني"],
      ["إن مرّ طيفُكِ في خيالي لحظةً", "أزهرتْ صحاري القلبِ بالريحانِ"],
      ["تغدو القصائدُ حين أذكرُ اسمكُم", "نغماً رقيقاً يسكنُ الوجدانِ"],
      ["يا من إذا ابتسمتْ أضاءَ لضحكها", "ليلٌ طويلٌ كانَ في كتمانِ"],
      ["علّمتِني أنَّ المحبّةَ جنّةٌ", "ومدارُها قلبانِ لا يتعبانِ"]
    ]
  },
  {
    id: "shore-of-longing",
    title: "على شاطئِ الشوق",
    category: "shawq",
    categoryLabel: "شوق",
    date: "قصيدة مختارة",
    excerpt: [
      "يمضي النهارُ وأنتِ أولُ فكرتي",
      "ويجيءُ ليلٌ لا يملُّ نداكِ"
    ],
    couplets: [
      ["يمضي النهارُ وأنتِ أولُ فكرتي", "ويجيءُ ليلٌ لا يملُّ نداكِ"],
      ["أرنو إلى نجمِ السماءِ لعلّه", "يروي لحزني بعضَ سرِّ سناكِ"],
      ["الشوقُ بحرٌ ما لهُ من ساحلٍ", "وموانئي عيناكِ حين أراكِ"],
      ["كلُّ الدروبِ وإن تباعدَ دربُها", "تأبى المسيرَ لغيرِ نبضِ هواكِ"],
      ["فارجعي كما عهدتْكِ روحي نجمةً", "تهدي الفؤادَ إذا أضاعَ خُطاكِ"]
    ]
  },
  {
    id: "evening-scent",
    title: "أنتِ المساءُ والعطر",
    category: "ghazal",
    categoryLabel: "غزل",
    date: "قصيدة مختارة",
    excerpt: [
      "في كلِّ أمسيةٍ يلوحُ ضياؤكِ",
      "كالياسمينِ إذا أطلَّ نديّا"
    ],
    couplets: [
      ["في كلِّ أمسيةٍ يلوحُ ضياؤكِ", "كالياسمينِ إذا أطلَّ نديّا"],
      ["يستأذنُ القمرُ المنيرُ ليحتمي", "بهدوءِ صوتِكِ حين يُصغي إليّا"],
      ["وتقولُ لي نبضاتُ قلبي همسةً:", "يكفيكِ قرباً كي تطيبَ يديّا"],
      ["لا وقتَ للشكوى وأنتِ حكايةٌ", "كُتبتْ بماءِ الوردِ فوقَ ثريّا"],
      ["يا عطرَ عمري، كيف أوصفُ نعمةً", "جعلتْ فؤادي في الهوى ملكيّا"]
    ]
  },
  {
    id: "ageless-promise",
    title: "وعدٌ لا يشيخ",
    category: "wafaa",
    categoryLabel: "وفاء",
    date: "قصيدة مختارة",
    excerpt: [
      "وعدتُكِ أنّ العمرَ إن طالَ بيننا",
      "سيبقى هواكِ الأوَّلَ المتجدّدا"
    ],
    couplets: [
      ["وعدتُكِ أنّ العمرَ إن طالَ بيننا", "سيبقى هواكِ الأوَّلَ المتجدّدا"],
      ["يمرُّ الزمانُ على الملامحِ هادئاً", "لكنّ حبّي في الضلوعِ تخلّدا"],
      ["إن شابَ فودُ الليلِ يوماً وانطفى", "بدرُ السماءِ، وجدتِ قلبي موقدا"],
      ["سأظلُّ أكتبُ فيكِ أصدقَ أحرفي", "وأصونُ عهداً في الفؤادِ مؤكَّدا"],
      ["فمحمدٌ إن قالَ يوماً «أحبّكِ»", "جعلَ الوفاءَ قصيدةً وموعدا"]
    ]
  },
  {
    id: "whisper-of-absence",
    title: "همسُ الغياب",
    category: "shawq",
    categoryLabel: "شوق",
    date: "قصيدة مختارة",
    excerpt: [
      "غابتْ ملامحُكِ البهيّةُ برهةً",
      "فغدا المكانُ على اتّساعِه ضيّقا"
    ],
    couplets: [
      ["غابتْ ملامحُكِ البهيّةُ برهةً", "فغدا المكانُ على اتّساعِه ضيّقا"],
      ["والقهوةُ السمراءُ أبردَها النوى", "والوردُ في الشبّاكِ ظلَّ مطرّقا"],
      ["لا تحسبي أنّ البُعادَ سيُطفئُ", "شوقاً بقلبي منذ كانَ تعلّقا"],
      ["يكفي رسالتُكِ القصيرةُ كي أرى", "فجراً جديداً في الضلوعِ قد أشرقا"],
      ["فالقلبُ لا يُنسيهِ طولُ غيابِكِ", "ما دامَ باسمكِ في الحنينِ موثَّقا"]
    ]
  },
  {
    id: "one-rhyme",
    title: "قافيةٌ واحدة",
    category: "wafaa",
    categoryLabel: "وفاء",
    date: "قصيدة مختارة",
    excerpt: [
      "أهديكِ ديواناً يضجُّ بحبّنا",
      "ويقولُ اسمكِ حين يبدأُ مطلعه"
    ],
    couplets: [
      ["أهديكِ ديواناً يضجُّ بحبّنا", "ويقولُ اسمكِ حين يبدأُ مطلعه"],
      ["لو خيّروني بينَ ألفِ مدينةٍ", "لاخترتُ قلباً أنتِ وحدكِ موضعه"],
      ["في كلِّ سطرٍ أنتِ قافيةُ الهوى", "وبكلِّ لحنٍ أنتِ أصدقُ مقطعه"],
      ["يا بهجةَ الأيامِ حين تعسّرتْ", "ودواءَ روحٍ ضاقَ فيها مدمعه"],
      ["ستظلُّ نبضاتُ المحبّةِ شاهداً", "أنّي أحبُّكِ حبَّ مَن لا يمنعه"]
    ]
  }
];

const WHISPERS = [
  {
    text: "بعضُ القلوبِ تشبهُ المطرَ الأوّل؛ تأتي هادئةً، ثمّ تغسلُ تعبَ العمرِ كلَّه.",
    meta: "محمد — همسة في الغزل"
  },
  {
    text: "ليسَ الحبُّ أن تنظرَ إلى القمرِ وحدك، بل أن ترى فيه ملامحَ من تحب.",
    meta: "محمد — همسة في الشوق"
  },
  {
    text: "أجملُ القصائدِ هي تلك التي لا تُكتبُ بالحبر، بل بالوفاءِ حين يغيبُ الكلام.",
    meta: "محمد — همسة في الوفاء"
  },
  {
    text: "حين يسكنُ شخصٌ واحدٌ تفكيرك كلّ مساء، فقد صارَ بيتَك لا ضيفاً عابراً.",
    meta: "محمد — همسة في الحنين"
  }
];

// مفاتيح التخزين المحلي
const STORAGE_FAVS = "mohammed_diwan_favs";
const STORAGE_NOTES = "mohammed_diwan_notes";

let activeFilter = "all";
let currentPoemId = null;
let currentWhisperIndex = 0;

function loadJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveJson(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // تجاهل في حال عدم توفر التخزين
  }
}

let favorites = loadJson(STORAGE_FAVS, []);
let savedNotes = loadJson(STORAGE_NOTES, [
  "أنتِ أجملُ ما كُتبَ في دفترِ أيّامي."
]);

// عناصر DOM
const headerEl = document.getElementById("site-header");
const poemsGrid = document.getElementById("poems-grid");
const emptyFavorites = document.getElementById("empty-favorites");
const favCountEl = document.getElementById("fav-count");
const filterBtns = document.querySelectorAll(".filter-btn");

const modalEl = document.getElementById("poem-modal");
const modalBackdrop = document.getElementById("modal-backdrop");
const modalClose = document.getElementById("modal-close");
const modalCategory = document.getElementById("modal-category");
const modalTitle = document.getElementById("modal-title");
const modalVerses = document.getElementById("modal-verses");
const modalCopyBtn = document.getElementById("modal-copy-btn");
const modalFavBtn = document.getElementById("modal-fav-btn");
const randomPoemBtn = document.getElementById("random-poem-btn");

const whisperText = document.getElementById("whisper-text");
const whisperMeta = document.getElementById("whisper-meta");
const whisperDots = document.getElementById("whisper-dots");
const prevWhisperBtn = document.getElementById("prev-whisper");
const nextWhisperBtn = document.getElementById("next-whisper");

const noteForm = document.getElementById("note-form");
const noteInput = document.getElementById("note-input");
const savedNotesList = document.getElementById("saved-notes");
const toastEl = document.getElementById("toast");

let toastTimer = null;
function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.classList.remove("show");
  }, 2400);
}

function updateFavCount() {
  favCountEl.textContent = favorites.length;
}

function toggleFavorite(poemId) {
  if (favorites.includes(poemId)) {
    favorites = favorites.filter((id) => id !== poemId);
    showToast("أُزيلت القصيدة من المفضلة");
  } else {
    favorites.push(poemId);
    showToast("أُضيفت القصيدة إلى المفضلة");
  }
  saveJson(STORAGE_FAVS, favorites);
  updateFavCount();
  renderPoems();
  if (currentPoemId === poemId) {
    syncModalFavButton();
  }
}

function syncModalFavButton() {
  const isFav = favorites.includes(currentPoemId);
  modalFavBtn.textContent = isFav ? "إزالة من المفضلة ♥" : "أضف للمفضلة";
}

function renderPoems() {
  const filtered = POEMS.filter((poem) => {
    if (activeFilter === "all") return true;
    if (activeFilter === "favorites") return favorites.includes(poem.id);
    return poem.category === activeFilter;
  });

  poemsGrid.innerHTML = "";

  if (filtered.length === 0) {
    emptyFavorites.classList.remove("hidden");
    return;
  }
  emptyFavorites.classList.add("hidden");

  filtered.forEach((poem) => {
    const isFav = favorites.includes(poem.id);
    const card = document.createElement("article");
    card.className = "poem-card";
    card.setAttribute("tabindex", "0");
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", `قراءة قصيدة ${poem.title}`);

    card.innerHTML = `
      <div class="poem-card-header">
        <span class="poem-tag">${poem.categoryLabel}</span>
        <button
          type="button"
          class="fav-toggle ${isFav ? "is-fav" : ""}"
          aria-label="${isFav ? "إزالة من المفضلة" : "إضافة إلى المفضلة"}"
          data-fav-id="${poem.id}"
        >
          ${isFav ? "♥" : "♡"}
        </button>
      </div>
      <h3 class="poem-card-title">${poem.title}</h3>
      <p class="poem-excerpt">${poem.excerpt[0]}<br />${poem.excerpt[1]}</p>
      <div class="poem-card-footer">
        <span>محمد</span>
        <span class="read-more">اقرأ القصيدة ←</span>
      </div>
    `;

    card.addEventListener("click", (e) => {
      if (e.target.closest("[data-fav-id]")) {
        e.stopPropagation();
        toggleFavorite(poem.id);
        return;
      }
      openPoemModal(poem.id);
    });

    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openPoemModal(poem.id);
      }
    });

    poemsGrid.appendChild(card);
  });
}

function openPoemModal(poemId) {
  const poem = POEMS.find((p) => p.id === poemId);
  if (!poem) return;

  currentPoemId = poem.id;
  modalCategory.textContent = poem.categoryLabel;
  modalTitle.textContent = poem.title;
  modalVerses.innerHTML = poem.couplets
    .map(
      ([first, second]) =>
        `<div class="couplet"><span class="verse-line">${first}</span><span class="verse-line">${second}</span></div>`
    )
    .join("");
  syncModalFavButton();
  modalEl.classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function closePoemModal() {
  modalEl.classList.add("hidden");
  document.body.style.overflow = "";
}

function copyCurrentPoem() {
  const poem = POEMS.find((p) => p.id === currentPoemId);
  if (!poem) return;
  const text = `${poem.title}\n\n${poem.couplets
    .map(([a, b]) => `${a}\n${b}`)
    .join("\n\n")}\n\n— محمد`;

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard
      .writeText(text)
      .then(() => showToast("تم نسخ القصيدة بنجاح"))
      .catch(() => showToast("تعذّر النسخ التلقائي"));
  } else {
    showToast("تم تجهيز القصيدة للنسخ");
  }
}

// الخواطر القصيرة
function renderWhisperDots() {
  whisperDots.innerHTML = WHISPERS.map(
    (_, idx) =>
      `<span class="whisper-dot ${idx === currentWhisperIndex ? "active" : ""}"></span>`
  ).join("");
}

function showWhisper(index) {
  currentWhisperIndex = (index + WHISPERS.length) % WHISPERS.length;
  whisperText.style.opacity = "0";
  setTimeout(() => {
    whisperText.textContent = WHISPERS[currentWhisperIndex].text;
    whisperMeta.textContent = WHISPERS[currentWhisperIndex].meta;
    whisperText.style.opacity = "1";
    renderWhisperDots();
  }, 150);
}

// دفتر الخواطر المحلية
function renderNotes() {
  savedNotesList.innerHTML = "";
  savedNotes.forEach((note, idx) => {
    const li = document.createElement("li");
    li.className = "saved-note-item";

    const span = document.createElement("span");
    span.textContent = note;

    const delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.className = "saved-note-delete";
    delBtn.setAttribute("aria-label", "حذف الخاطرة");
    delBtn.textContent = "×";
    delBtn.addEventListener("click", () => {
      savedNotes.splice(idx, 1);
      saveJson(STORAGE_NOTES, savedNotes);
      renderNotes();
      showToast("تم حذف الخاطرة");
    });

    li.appendChild(span);
    li.appendChild(delBtn);
    savedNotesList.appendChild(li);
  });
}

// ربط الأحداث
window.addEventListener("scroll", () => {
  headerEl.classList.toggle("scrolled", window.scrollY > 36);
});

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    activeFilter = btn.dataset.filter;
    filterBtns.forEach((b) => {
      const isActive = b === btn;
      b.classList.toggle("active", isActive);
      b.setAttribute("aria-selected", String(isActive));
    });
    renderPoems();
  });
});

randomPoemBtn.addEventListener("click", () => {
  const random = POEMS[Math.floor(Math.random() * POEMS.length)];
  openPoemModal(random.id);
});

modalClose.addEventListener("click", closePoemModal);
modalBackdrop.addEventListener("click", closePoemModal);
modalCopyBtn.addEventListener("click", copyCurrentPoem);
modalFavBtn.addEventListener("click", () => {
  if (currentPoemId) toggleFavorite(currentPoemId);
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !modalEl.classList.contains("hidden")) {
    closePoemModal();
  }
});

prevWhisperBtn.addEventListener("click", () => showWhisper(currentWhisperIndex - 1));
nextWhisperBtn.addEventListener("click", () => showWhisper(currentWhisperIndex + 1));

noteForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const value = noteInput.value.trim();
  if (!value) return;
  savedNotes.unshift(value);
  saveJson(STORAGE_NOTES, savedNotes);
  noteInput.value = "";
  renderNotes();
  showToast("حُفظت خاطرتك في دفتر الديوان");
});

// التشغيل الأولي
updateFavCount();
renderPoems();
whisperText.textContent = WHISPERS[0].text;
whisperMeta.textContent = WHISPERS[0].meta;
renderWhisperDots();
renderNotes();
