/*
  EDITA SOLAMENTE ESTE ARRAY PARA PERSONALIZAR TU LIBRO.
  Imágenes: coloca archivos en assets/images/ y escribe su ruta en "src".
  Videos: coloca archivos en assets/videos/ y escribe su ruta en "src".
  mediaType puede ser: "image", "video" o "none".
*/
const pagesData = [
  {
    chapter: "EL COMIENZO",
    title: "A ti, que alguna vez fuiste mi futuro…",
    text: "Escribe aquí tu introducción. Puedes dejar este espacio vacío hasta que estés listo.",
    mediaType: "image",
    src: "assets/images/portada.jpg",
    mediaAlt: "Una imagen que represente el comienzo de esta historia."
  },
  {
    chapter: "CAPÍTULO 01",
    title: "Cuando todo comenzó",
    text: "Escribe aquí tus recuerdos, cómo se conocieron y qué sentiste.",
    mediaType: "image",
    src: "assets/images/pagina-02.jpg",
    mediaAlt: "Añade aquí una fotografía."
  },
  {
    chapter: "CAPÍTULO 02",
    title: "Lo que imaginé contigo",
    text: "Escribe aquí los sueños, planes y momentos que imaginaste compartir.",
    mediaType: "image",
    src: "assets/images/pagina-03.jpg",
    mediaAlt: "Añade aquí una fotografía."
  },
  {
    chapter: "CAPÍTULO 03",
    title: "Un recuerdo que permanece",
    text: "Esta página admite video. Cambia el archivo de ejemplo por uno tuyo.",
    mediaType: "video",
    src: "assets/videos/recuerdo-04.mp4",
    poster: "assets/images/video-poster.jpg"
  },
  {
    chapter: "CAPÍTULO 04",
    title: "Aprender a continuar",
    text: "Escribe aquí cómo te has sentido y cómo imaginas que será seguir adelante.",
    mediaType: "image",
    src: "assets/images/pagina-05.jpg",
    mediaAlt: "Añade aquí una fotografía."
  },
  {
    chapter: "EL FINAL DE ESTAS PÁGINAS",
    title: "Gracias por haber sido parte de mi vida",
    text: "Escribe aquí tus últimas palabras. No necesitas tener todas las respuestas hoy.",
    mediaType: "image",
    src: "assets/images/final.jpg",
    mediaAlt: "Añade aquí una fotografía."
  }
];

const pagesRoot = document.getElementById("pages");
const dotsRoot = document.getElementById("dots");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const pageNumber = document.getElementById("pageNumber");
const pageTotal = document.getElementById("pageTotal");
let currentPage = 0;
let touchStartX = 0;

const pad = number => String(number).padStart(2, "0");

function createMedia(item) {
  const panel = document.createElement("div");
  panel.className = "media-panel";

  if (item.mediaType === "image" && item.src) {
    const img = document.createElement("img");
    img.src = item.src;
    img.alt = item.mediaAlt || "";
    img.loading = "lazy";
    img.onerror = () => showPlaceholder(panel, "No se encontró la imagen", "Revisa la ruta del archivo en pagesData");
    panel.appendChild(img);
  } else if (item.mediaType === "video" && item.src) {
    const video = document.createElement("video");
    video.src = item.src;
    video.controls = true;
    video.playsInline = true;
    video.preload = "metadata";
    if (item.poster) video.poster = item.poster;
    video.setAttribute("aria-label", item.title || "Video personal");
    video.onerror = () => showPlaceholder(panel, "No se encontró el video", "Revisa la ruta del archivo en pagesData");
    panel.appendChild(video);
  } else {
    showPlaceholder(panel, "Tu espacio visual", "Añade una imagen o un video desde script.js");
  }
  return panel;
}

function showPlaceholder(panel, title, subtitle) {
  panel.replaceChildren();
  const holder = document.createElement("div");
  holder.className = "media-placeholder";
  const mark = document.createElement("span");
  mark.className = "placeholder-mark";
  mark.textContent = "✳";
  const caption = document.createElement("span");
  caption.className = "placeholder-caption";
  caption.textContent = title + " · " + subtitle;
  holder.append(mark, caption);
  panel.appendChild(holder);
}

function renderPages() {
  pageTotal.textContent = pad(pagesData.length);
  pagesData.forEach((item, index) => {
    const page = document.createElement("article");
    page.className = "page" + (index === 0 ? " active" : "");
    page.setAttribute("aria-label", `Página ${index + 1} de ${pagesData.length}`);

    const media = createMedia(item);
    const content = document.createElement("div");
    content.className = "content-panel";

    const chapter = document.createElement("p");
    chapter.className = "chapter";
    chapter.textContent = item.chapter || "UN RECUERDO";

    const title = document.createElement("h1");
    title.className = "page-title";
    title.textContent = item.title || "Escribe un título";

    const text = document.createElement("p");
    text.className = "page-text";
    text.textContent = item.text || "";

    const ornament = document.createElement("div");
    ornament.className = "page-ornament";
    ornament.setAttribute("aria-hidden", "true");

    const number = document.createElement("span");
    number.className = "page-index";
    number.textContent = pad(index + 1);

    content.append(chapter, title, text, ornament, number);
    page.append(media, content);
    pagesRoot.appendChild(page);

    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "dot" + (index === 0 ? " active" : "");
    dot.setAttribute("aria-label", `Ir a la página ${index + 1}`);
    dot.addEventListener("click", () => goToPage(index));
    dotsRoot.appendChild(dot);
  });
}

function goToPage(index) {
  if (index < 0 || index >= pagesData.length || index === currentPage) return;
  const pageElements = [...pagesRoot.children];
  const dots = [...dotsRoot.children];
  const oldPage = pageElements[currentPage];
  const newPage = pageElements[index];

  oldPage.classList.remove("active");
  oldPage.classList.add("leaving");
  oldPage.querySelectorAll("video").forEach(video => video.pause());
  newPage.classList.remove("leaving");
  newPage.classList.add("active");

  dots[currentPage].classList.remove("active");
  dots[index].classList.add("active");
  currentPage = index;

  pageNumber.textContent = pad(currentPage + 1);
  prevBtn.disabled = currentPage === 0;
  nextBtn.disabled = currentPage === pagesData.length - 1;
}

prevBtn.addEventListener("click", () => goToPage(currentPage - 1));
nextBtn.addEventListener("click", () => goToPage(currentPage + 1));

document.addEventListener("keydown", event => {
  if (event.key === "ArrowRight") goToPage(currentPage + 1);
  if (event.key === "ArrowLeft") goToPage(currentPage - 1);
});

pagesRoot.addEventListener("touchstart", event => {
  touchStartX = event.changedTouches[0].screenX;
}, { passive: true });

pagesRoot.addEventListener("touchend", event => {
  const distance = event.changedTouches[0].screenX - touchStartX;
  if (Math.abs(distance) < 65) return;
  if (distance < 0) goToPage(currentPage + 1);
  else goToPage(currentPage - 1);
}, { passive: true });

renderPages();
prevBtn.disabled = true;
nextBtn.disabled = pagesData.length <= 1;


// La guía aparece antes de entrar al libro en cada visita.
const welcomeScreen = document.getElementById("welcomeScreen");
const bookShell = document.getElementById("bookShell");
const enterBookBtn = document.getElementById("enterBookBtn");

enterBookBtn.addEventListener("click", () => {
  welcomeScreen.classList.add("welcome-leaving");
  welcomeScreen.style.opacity = "0";
  welcomeScreen.style.transition = "opacity .45s ease";
  window.setTimeout(() => {
    welcomeScreen.hidden = true;
    bookShell.hidden = false;
    bookShell.focus?.();
  }, 460);
});
