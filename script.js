// ================= MENU MOBILE =================
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

// Fermer le menu après clic sur un lien
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
  });
});

// ================= LIEN ACTIF SELON LE SCROLL =================
const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav-links a');
const navbar = document.querySelector('.navbar');

function updateActiveLink() {
  // Hauteur réelle de la navbar (74px sur desktop, identique sur mobile)
  const navHeight = navbar ? navbar.offsetHeight : 74;

  // Marge de détection : navbar + un petit buffer.
  // Doit être >= au scroll-margin-top (90px) pour que le lien s'active
  // exactement quand la section arrive en haut après un clic sur une ancre.
  const probe = navHeight + 30; // ≈ 104px

  let current = sections.length ? sections[0].id : 'accueil';

  sections.forEach(section => {
    const rect = section.getBoundingClientRect();
    // La section est considérée "atteinte" quand son haut passe au-dessus de la sonde
    if (rect.top <= probe) {
      current = section.id;
    }
  });

  // Cas spécial : arrivé tout en bas de la page → activer la dernière section (Contact)
  const atBottom =
    window.innerHeight + window.scrollY >=
    document.documentElement.scrollHeight - 4;

  if (atBottom && sections.length) {
    current = sections[sections.length - 1].id;
  }

  navItems.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
  });
}

window.addEventListener('scroll', updateActiveLink, { passive: true });
window.addEventListener('load', updateActiveLink);
window.addEventListener('resize', updateActiveLink);

// ================= ANIMATION D'APPARITION AU SCROLL =================
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(
  '.project-card, .about-card, .about-point, .skill-card, .contact-card'
).forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(18px)';
  el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  observer.observe(el);
});