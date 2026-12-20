const defaultSections = {
  overview: {
    kind: "overview",
    title: "Загальна інформація",
    subtitle: "Команда стрімерів Poryad0chni",
    bio: `Poryad0chni — це команда стрімерів з нестандартним мисленням, яка виросла з українського коріння та щирої, трохи хаотичної дружби. Їхній дім — Рівне, місто з власним характером і локальною іронією, яке завжди відчувається в інтонаціях, жартах і подачі. Навіть попри те, що зараз хлопці перебувають в Іспанії — і в цьому є своя легка нотка суму для глядачів, які чекають на їхнє повернення додому, — вони не втрачають темпу й тримають зв’язок зі своєю аудиторією через ефіри.

Формат Poryad0chni не затискається в жорсткі рамки одного жанру: сьогодні це живі розмови та інтерактиви, завтра — несподівані експерименти, меми й моменти, які чат миттєво розтягує на кліпи. Окрема фішка їхніх трансляцій — завози: та сама атмосфера очікування чогось свіжого, непередбачуваного й по-справжньому «свого», коли ніхто до кінця не знає, куди заведе ефір через п’ять хвилин, але всі залишаються до самого кінця.`,
    twitchUrl: "https://www.twitch.tv/poryad0chni",
    scheduleUrl: "https://www.twitch.tv/poryad0chni/schedule",
    photos: [
      "img/por1.png",
      "img/por2.png",
      "img/por3.png",
      "img/por4.png",
      "img/por5.png"
    ]
  },
  myroslav: {
    kind: "member",
    title: "Мирослав",
    subtitle: "Окремий відділ біографії • @_m_sobchuk_",
    instagramUrl: "https://www.instagram.com/_m_sobchuk_?hvrq=MWZ3YTM1ZHptcHFvag==",
    bio: `Мирослав (@_m_sobchuk_) — це людина-комфорт і головний дипломат команди Poryad0chni. Саме він завжди вислухає будь-яке ниття kom1x_9 у Telegram і без зайвих вагань по-дружньому обкладе матом Іллю за нього — просто тому, що за своїх треба стояти горою.

Хоч Мирослав і з’являється на стрімах не так часто, як хотілося б, але кожен його вихід в ефір миттєво змінює все: саме тоді з’являється та сама справжня, душевна атмосфера, за яку його так люблять глядачі й особливо kom1x_9.`,
    photos: [
      "img/image-myroslav1.png",
      "img/image-myroslav2.png",
      "img/imimage-myroslav3.png",
      "img/imimage-myroslav4.png"
    ]
  },
  illia: {
    kind: "member",
    title: "Ілля",
    subtitle: "Окремий відділ біографії • @ilushichh1",
    instagramUrl: "https://www.instagram.com/ilushichh1?bqrl=MWF3NWl1NnNiazJmNA==",
    bio: `Ілля (@ilushichh1) — це той самий хлопець, без якого важко уявити ефіри Poryad0chni: він завжди на місці, тримає темп і вкладає в стріми справжню енергію.

У нього є свій постійний глядач і фанат у чаті — kom1x_9, який завжди поруч і підтримує вайб трансляцій. Попри всі жарти й хаос ефірів, Ілля залишається дуже крутим чуваком, який реально старається — і це відчувається в кожній деталі його присутності в кадрі.`,
    photos: [
      "img/illia-1.jpg",
      "img/illia-2.jpg",
      "img/image-3.png",
      "img/image-4.png",
      "img/image-5.png"
    ]
  },
  "coming-soon": {
    kind: "member",
    title: "Coming soon",
    subtitle: "Новий учасник / відділ",
    bio: "Ще один слот готується. Скоро тут з’явиться новий профіль.",
    photos: []
  }
};

function escapeHtml(str) {
  return String(str ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

let currentKey = "overview";

const burgerBtn = document.getElementById("burgerBtn");
const drawer = document.getElementById("drawer");
const sectionContent = document.getElementById("sectionContent");
const searchInput = document.getElementById("searchInput");
const menuItems = document.querySelectorAll(".menu-item");

function toggleMenu(forceState) {
  if (!drawer || !burgerBtn) return;
  const isOpen =
    typeof forceState === "boolean" ? forceState : !drawer.classList.contains("open");
  drawer.classList.toggle("open", isOpen);
  burgerBtn.classList.toggle("open", isOpen);
  burgerBtn.setAttribute("aria-expanded", String(isOpen));
  drawer.setAttribute("aria-hidden", String(!isOpen));
}

function renderSearchResults(query) {
  const q = query.trim().toLowerCase();
  if (!q) return "";

  const matches = Object.entries(defaultSections).filter(([, item]) =>
    `${item.title} ${item.subtitle} ${item.bio}`.toLowerCase().includes(q)
  );

  if (!matches.length) {
    return `<div class="search-results"><div class="result-card">Нічого не знайдено за запитом «${escapeHtml(query)}».</div></div>`;
  }

  return `
    <div class="search-results">
      ${matches
        .map(
          ([key, item]) => `
        <button class="result-card" type="button" data-jump="${key}">
          <strong>${escapeHtml(item.title)}</strong> — <span>${escapeHtml(item.subtitle)}</span>
        </button>
      `
        )
        .join("")}
    </div>
  `;
}

function renderGallery(photos, title) {
  if (!photos || !photos.length) return "";
  return `
    <div class="photo-grid">
      ${photos
        .map(
          (src, i) => `
        <figure class="photo-card">
          <img src="${escapeHtml(src)}" alt="${escapeHtml(title)} фото ${i + 1}" loading="lazy" />
        </figure>
      `
        )
        .join("")}
    </div>
  `;
}

function renderSection(key) {
  if (!defaultSections[key]) return;
  currentKey = key;
  const data = defaultSections[key];

  menuItems.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.section === key);
  });

  const linksBlock =
    data.kind === "overview"
      ? `
      <div class="links-row">
        <a class="link-btn" href="${escapeHtml(data.twitchUrl)}" target="_blank" rel="noopener noreferrer">Twitch</a>
        <a class="link-btn" href="${escapeHtml(data.scheduleUrl)}" target="_blank" rel="noopener noreferrer">Розклад</a>
      </div>
    `
      : data.instagramUrl
      ? `
      <div class="links-row">
        <a class="link-btn" href="${escapeHtml(data.instagramUrl)}" target="_blank" rel="noopener noreferrer">Instagram</a>
      </div>
    `
      : "";

  sectionContent.innerHTML = `
    ${renderSearchResults(searchInput?.value || "")}
    <h2>${escapeHtml(data.title)}</h2>
    <div class="section-subtitle">${escapeHtml(data.subtitle)}</div>
    ${linksBlock}
    <div class="bio-display">${escapeHtml(data.bio)}</div>
    ${renderGallery(data.photos, data.title)}
  `;

  sectionContent.querySelectorAll("[data-jump]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (searchInput) searchInput.value = "";
      renderSection(btn.dataset.jump);
    });
  });
}

burgerBtn?.addEventListener("click", () => toggleMenu());

menuItems.forEach((btn) => {
  btn.addEventListener("click", () => {
    renderSection(btn.dataset.section);
    if (window.innerWidth <= 720) toggleMenu(false);
  });
});

searchInput?.addEventListener("input", () => renderSection(currentKey));

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && drawer?.classList.contains("open")) {
    toggleMenu(false);
  }
});

renderSection(currentKey);