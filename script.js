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
    comicOpinion: `Мирослав — це з тих типів, знайомство з якими з кінця 2025-го сприймається як один із найвдаліших апдейтів у житті. Він не з тих, хто висить на фоні без діла: завжди підхопить вайб, щиро угарає з моїх завозів і сам регулярно підкидає власні — так, що настрій миттєво вилітає в космос. Окремий респект за те, що він реально завжди бере трубку, незалежно від таймінгу й хаосу навколо. Чесно кажучи, дуже люблю цього чувака — рідкісний баланс приколу, надійності й свого людини.`,
    photos: [
      "img/image-myroslav1.png",
      "img/image-myroslav2.png",
      "img/imimage-myroslav3.png",
      "img/imimage-myroslav4.png",
      "img/myroslav-1.jpg",
      "img/myroslav-2.jpg",
      "img/myroslav-3.jpg",
      "img/myroslav-4.jpg"
    ]
  },
  illia: {
    kind: "member",
    title: "Ілля",
    subtitle: "Окремий відділ біографії • @ilushichh1",
    instagramUrl: "https://www.instagram.com/ilushichh1?bqrl=MWF3NWl1NnNiazJmNA==",
    bio: `Ілля (@ilushichh1) — це той самий хлопець, без якого важко уявити ефіри Poryad0chni: він завжди на місці, тримає темп і вкладає в стріми справжню енергію.

У нього є свій постійний глядач і фанат у чаті — kom1x_9, який завжди поруч і підтримує вайб трансляцій. Попри всі жарти й хаос ефірів, Ілля залишається дуже крутим чуваком, який реально старається — і це відчувається в кожній деталі його присутності в кадрі.`,
    comicOpinion: `Ілля — це вірний кент Мирослава і людина, з якою я познайомився трохи пізніше, ніж із самим Мирославом, але в орбіту Poryad0chni він вписався так, ніби був там завжди. У нього є рідкісна для стрімерів риса — він реально любить свою підписку, не ставиться до людей як до цифр, а до мене увага взагалі якась окрема, по-справжньому своя. Окремий респект і щира вдячність за справедливу оцінку мого сайту DeepChek: коли людина не просто кидає формальне «ну норм», а реально розбирає по суті й бачить сенс проєкту, це цінується в рази більше.`,
    photos: [
      "img/illia-1.jpg",
      "img/illia-2.jpg",
      "img/image-3.png",
      "img/image-4.png",
      "img/image-5.png",
      "img/illia-sky.jpg",
      "img/illia-beach.jpg",
      "img/illia-blonde.jpg",
      "img/illia-room.jpg",
      "img/illia-scream.png",
      "img/illia-fish.jpg",
      "img/illia-wheel.jpg"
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

const SUB_LABELS = {
  photos: "Фото",
  bio: "Біографія",
  "opinion-comic": "Думка комікса"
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
let currentSub = null;

const burgerBtn = document.getElementById("burgerBtn");
const drawer = document.getElementById("drawer");
const sectionContent = document.getElementById("sectionContent");
const searchInput = document.getElementById("searchInput");
const menuItems = document.querySelectorAll(".menu-item");
const submenuItems = document.querySelectorAll(".submenu-item");
const menuGroups = document.querySelectorAll(".menu-group");

function toggleMenu(forceState) {
  if (!drawer || !burgerBtn) return;
  const isOpen =
    typeof forceState === "boolean" ? forceState : !drawer.classList.contains("open");
  drawer.classList.toggle("open", isOpen);
  burgerBtn.classList.toggle("open", isOpen);
  burgerBtn.setAttribute("aria-expanded", String(isOpen));
  drawer.setAttribute("aria-hidden", String(!isOpen));
}

function toggleGroup(groupEl, forceState) {
  if (!groupEl) return;
  const arrow = groupEl.querySelector(".menu-arrow");
  const isOpen =
    typeof forceState === "boolean" ? forceState : !groupEl.classList.contains("open");
  groupEl.classList.toggle("open", isOpen);
  if (arrow) {
    arrow.setAttribute("aria-expanded", String(isOpen));
  }
}

function renderSearchResults(query) {
  const q = query.trim().toLowerCase();
  if (!q) return "";

  const matches = Object.entries(defaultSections).filter(([, item]) =>
    `${item.title} ${item.subtitle} ${item.bio} ${item.comicOpinion || ""}`
      .toLowerCase()
      .includes(q)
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

function renderGallery(photos, title, emptyText = "Поки що фото немає.") {
  if (!photos || !photos.length) {
    return `<div class="photo-empty">${escapeHtml(emptyText)}</div>`;
  }
  return `
    <div class="photo-grid">
      ${photos
        .map(
          (src, i) => `
        <figure class="photo-card">
          <img
            src="${escapeHtml(src)}"
            alt="${escapeHtml(title)} фото ${i + 1}"
            loading="lazy"
            data-lightbox-src="${escapeHtml(src)}"
            data-lightbox-alt="${escapeHtml(title)} фото ${i + 1}"
          />
        </figure>
      `
        )
        .join("")}
    </div>
  `;
}

function openLightbox(src, alt) {
  let backdrop = document.getElementById("photoLightbox");
  if (!backdrop) {
    backdrop = document.createElement("div");
    backdrop.id = "photoLightbox";
    backdrop.style.cssText =
      "position:fixed;inset:0;background:rgba(0,0,0,0.82);display:flex;align-items:center;justify-content:center;z-index:999;padding:20px;cursor:zoom-out;";
    backdrop.innerHTML =
      '<img style="max-width:92vw;max-height:90vh;border-radius:14px;box-shadow:0 18px 48px rgba(0,0,0,0.5);object-fit:contain;" />';
    backdrop.addEventListener("click", () => {
      backdrop.style.display = "none";
    });
    document.body.appendChild(backdrop);
  }
  const img = backdrop.querySelector("img");
  img.src = src;
  img.alt = alt || "";
  backdrop.style.display = "flex";
}

function renderSection(key, sub = null) {
  if (!defaultSections[key]) return;
  currentKey = key;
  currentSub = sub;
  const data = defaultSections[key];

  menuItems.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.section === key && !sub);
  });

  submenuItems.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.section === key && btn.dataset.sub === sub);
  });

  if (sub) {
    const activeGroup = document.querySelector(`.menu-group[data-group="${key}"]`);
    if (activeGroup) toggleGroup(activeGroup, true);
  }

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

  let bodyHtml = "";

  if (!sub) {
    bodyHtml = `
      <div class="bio-display">${escapeHtml(data.bio)}</div>
      ${data.photos && data.photos.length ? renderGallery(data.photos, data.title) : ""}
    `;
  } else if (sub === "photos") {
    bodyHtml = `
      <div class="photo-section">
        <h3>Фото</h3>
        ${renderGallery(data.photos, data.title, "Фото ще не додано.")}
      </div>
    `;
  } else if (sub === "bio") {
    bodyHtml = `
      <div class="bio-display">${escapeHtml(data.bio)}</div>
    `;
  } else if (sub === "opinion-comic") {
    bodyHtml = `
      <div class="bio-display">${escapeHtml(data.comicOpinion || "Думка комікса ще не додана.")}</div>
    `;
  }

  const subtitleText = sub ? `${data.subtitle} • ${SUB_LABELS[sub] || sub}` : data.subtitle;

  sectionContent.innerHTML = `
    ${renderSearchResults(searchInput?.value || "")}
    <h2>${escapeHtml(data.title)}</h2>
    <div class="section-subtitle">${escapeHtml(subtitleText)}</div>
    ${linksBlock}
    ${bodyHtml}
  `;

  sectionContent.querySelectorAll("[data-jump]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (searchInput) searchInput.value = "";
      renderSection(btn.dataset.jump, null);
    });
  });

  sectionContent.querySelectorAll("[data-lightbox-src]").forEach((img) => {
    img.style.cursor = "zoom-in";
    img.addEventListener("click", () => {
      openLightbox(img.dataset.lightboxSrc, img.dataset.lightboxAlt);
    });
  });
}

burgerBtn?.addEventListener("click", () => toggleMenu());

menuItems.forEach((btn) => {
  btn.addEventListener("click", () => {
    renderSection(btn.dataset.section, null);
    if (window.innerWidth <= 720) toggleMenu(false);
  });
});

submenuItems.forEach((btn) => {
  btn.addEventListener("click", () => {
    renderSection(btn.dataset.section, btn.dataset.sub);
    if (window.innerWidth <= 720) toggleMenu(false);
  });
});

menuGroups.forEach((group) => {
  const arrow = group.querySelector(".menu-arrow");
  arrow?.addEventListener("click", (e) => {
    e.stopPropagation();
    toggleGroup(group);
  });
});

searchInput?.addEventListener("input", () => renderSection(currentKey, currentSub));

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    const lightbox = document.getElementById("photoLightbox");
    if (lightbox && lightbox.style.display === "flex") {
      lightbox.style.display = "none";
      return;
    }
    if (drawer?.classList.contains("open")) {
      toggleMenu(false);
    }
  }
});

renderSection(currentKey, null);