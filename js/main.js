/* ===== BOTÓN IR ARRIBA ===== */
const goTopBtn = document.getElementById("goTop");
if(goTopBtn){
  window.addEventListener("scroll", () => {
    goTopBtn.classList.toggle("show", window.scrollY > 300);
  });
  goTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

/* ===== MODO OSCURO PERSISTENTE ===== */
const darkToggle = document.querySelector(".dark-toggle");
if(darkToggle){
  if (localStorage.getItem("darkMode") === "true") {
    document.body.classList.add("dark-mode");
  }

  darkToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
    localStorage.setItem("darkMode", document.body.classList.contains("dark-mode"));
  });
}

/* ===== MENÚ RESPONSIVO ===== */
const hamburger = document.querySelector(".hamburger");
const mobileMenu = document.querySelector(".menu-mobile");
if(hamburger && mobileMenu){
  hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("open");
    mobileMenu.classList.toggle("active");
  });

  document.querySelectorAll(".menu-mobile a").forEach(link => {
    link.addEventListener("click", () => {
      hamburger.classList.remove("open");
      mobileMenu.classList.remove("active");
    });
  });
}

/* ===== EFECTO SCROLL (REVEAL) ===== */
const sections = document.querySelectorAll("section");
const revealOnScroll = () => {
  sections.forEach(sec => {
    const secTop = sec.getBoundingClientRect().top;
    if(secTop < window.innerHeight - 100) sec.classList.add("visible");
    else sec.classList.remove("visible");
  });
};
window.addEventListener("scroll", revealOnScroll);
revealOnScroll();

/* ===== SLIDESHOW HERO ===== */
const slides = document.querySelectorAll(".hero-slideshow img");
let current = 0;
if(slides.length > 0){
  function nextSlide() {
    slides[current].classList.remove("active");
    current = (current + 1) % slides.length;
    slides[current].classList.add("active");
  }
  setInterval(nextSlide, 3000);
}

/* ===== MODALES HISTORIA ===== */
function abrirModal(id){
  const modal = document.getElementById(id);
  if(modal) modal.style.display = 'flex';
}

function cerrarModal(id){
  const modal = document.getElementById(id);
  if(modal) modal.style.display = 'none';
}

// Abrir botones
['btnHistoria1','btnHistoria2','btnHistoria3'].forEach((id, i) => {
  const btn = document.getElementById(id);
  if(btn){
    btn.addEventListener('click', () => abrirModal(`modal${i+1}`));
  }
});

// Cerrar botones
document.querySelectorAll('.cerrar').forEach(btn => {
  const targetId = btn.dataset.close;
  if(targetId){
    btn.addEventListener('click', () => cerrarModal(targetId));
  }
});

// Cerrar al hacer clic fuera (solo historia)
window.addEventListener('click', e => {
  if(e.target.classList.contains('modal') && e.target.dataset.type === 'historia'){
    e.target.style.display = 'none';
  }
});


