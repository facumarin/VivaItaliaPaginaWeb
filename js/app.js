const WHATSAPP_NUMERO = "5493446580759";

const CURSOS = [
  {
    categoria: "adultos",
    etiqueta: "Todos los niveles",
    titulo: "Italiano para adultos",
    descripcion:
      "Clases dinámicas una vez por semana con PDF incluido, desde cero hasta niveles avanzados.",
    modalidad: "Presencial u online · Grupos reducidos o individual"
  },
    {
    categoria: "adolescentes",
    etiqueta: "Jóvenes",
    titulo: "Italiano para adolescentes",
    descripcion:
      "Encuentros participativos para incorporar el idioma desde la práctica oral, música y cultura actual.",
    modalidad: "Presencial en Gualeguaychú u online"
  },
  {
    categoria: "ninos",
    etiqueta: "Infancias",
    titulo: "Italiano para niños",
    descripcion:
      "Primer acercamiento al idioma y la cultura italiana con actividades lúdicas y cupos cuidados.",
    modalidad: "Consultar edades y horarios vigentes"
  },
   {
    categoria: "plida",
    etiqueta: "Certificación",
    titulo: "Preparación exámenes PLIDA",
    descripcion:
      "Acompañamiento enfocado en las cuatro habilidades evaluadas para que rindas luego en el ente certificador oficial más cercano.",
    modalidad: "Grupal o individual"
  }

];

function renderCursos(filtro = "todos") {
  const grid = document.getElementById("cursos-grid");
  const filtrados =
    filtro === "todos" ? CURSOS : CURSOS.filter((c) => c.categoria === filtro);

  grid.innerHTML = filtrados
    .map(
      (curso) => `
      <article class="course-card">
        <span class="course-tag">${curso.etiqueta}</span>
        <h3>${curso.titulo}</h3>
        <p>${curso.descripcion}</p>
        <span class="course-meta">${curso.modalidad}</span>
      </article>
    `
    )
    .join("");
}

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("anio").textContent = new Date().getFullYear();
  renderCursos();

  const waDirecto = document.querySelector("[data-wa-directo]");
  if (waDirecto) {
    waDirecto.href = `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(
      "¡Hola Viva Italia! Quiero consultar por las clases de italiano."
    )}`;
  }

  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document
        .querySelectorAll(".filter-btn")
        .forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderCursos(btn.dataset.filter);
    });
  });

  function hablarItaliano(texto) {
    if (!("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const aviso = new SpeechSynthesisUtterance(texto);
    aviso.lang = "it-IT";
    aviso.rate = 0.92;
    const vozItaliana = window.speechSynthesis
      .getVoices()
      .find((v) => v.lang.toLowerCase().startsWith("it"));
    if (vozItaliana) aviso.voice = vozItaliana;
    window.speechSynthesis.speak(aviso);
  }

  document.querySelectorAll(".expr-card").forEach((card) => {
    const hint = card.querySelector(".expr-hint");
    const original = hint.textContent;
    card.addEventListener("click", () => {
      const activa = card.classList.toggle("open");
      hint.textContent = activa ? card.dataset.uso : original;
    });
  });

  document.querySelectorAll(".audio-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      hablarItaliano(btn.dataset.say);
    });
  });


  document.querySelectorAll(".faq-q").forEach((btn) => {
    btn.addEventListener("click", () => {
      const panel = btn.nextElementSibling;
      const abierto = panel.classList.toggle("open");
      btn.setAttribute("aria-expanded", String(abierto));
    });
  });

  const menuBtn = document.getElementById("menu-btn");
  const navLinks = document.getElementById("nav-links");
  menuBtn.addEventListener("click", () => navLinks.classList.toggle("open"));

  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  document.querySelectorAll(".gallery-item img").forEach((img) => {
    img.addEventListener("click", () => {
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      lightbox.classList.add("open");
      lightbox.setAttribute("aria-hidden", "false");
    });
  });

  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox || e.target.classList.contains("lightbox-close")) {
      lightbox.classList.remove("open");
      lightbox.setAttribute("aria-hidden", "true");
    }
  });

  document.getElementById("consulta-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const nombre = document.getElementById("nombre").value.trim();
    const nivel = document.getElementById("nivel").value;
    const modalidad = document.getElementById("modalidad").value;

    const mensaje = `¡Hola Viva Italia! Soy ${nombre}. Quiero consultar por: ${nivel} (${modalidad}).`;
    const url = `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(mensaje)}`;
    window.open(url, "_blank", "noopener");
  });
});