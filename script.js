/* =========================================================
   1. THEME TOGGLE (persisted in localStorage)
   ========================================================= */
(function initTheme() {
  const stored = localStorage.getItem('theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const theme = stored || (prefersDark ? 'dark' : 'light');
  document.documentElement.classList.toggle('dark', theme === 'dark');
})();

const themeToggle = document.getElementById('themeToggle');
themeToggle.addEventListener('click', () => {
  const isDark = document.documentElement.classList.toggle('dark');
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
});

/* =========================================================
   2. MOBILE NAV
   ========================================================= */
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

navLinks.querySelectorAll('.nav__link').forEach((link) => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

/* =========================================================
   3. ACTIVE NAV LINK ON SCROLL
   ========================================================= */
const sections = document.querySelectorAll('main section[id]');
const navLinkEls = document.querySelectorAll('.nav__link');

function setActiveLink() {
  let currentId = sections[0]?.id;
  const scrollPos = window.scrollY + 120;

  sections.forEach((section) => {
    if (section.offsetTop <= scrollPos) {
      currentId = section.id;
    }
  });

  navLinkEls.forEach((link) => {
    link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
  });
}

window.addEventListener('scroll', setActiveLink, { passive: true });
setActiveLink();

/* =========================================================
   4. SCROLL REVEAL (IntersectionObserver)
   ========================================================= */
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15, rootMargin: '0px 0px -60px 0px' }
);

document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

/* =========================================================
   5. SERVICES FILTER (All / Plumbing / Painting / Extra)
   ========================================================= */
const filterButtons = document.querySelectorAll('.filter-btn');
const serviceCards = document.querySelectorAll('.service-card');
const noResults = document.getElementById('noResults');

filterButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    filterButtons.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;
    let visibleCount = 0;

    serviceCards.forEach((card) => {
      const match = filter === 'all' || card.dataset.category === filter;
      card.classList.toggle('is-hidden', !match);
      if (match) visibleCount++;
    });

    noResults.hidden = visibleCount !== 0;
  });
});

/* =========================================================
   6. QUOTE REQUEST FORM VALIDATION + SUBMIT
   ========================================================= */
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');
const resetBtn = document.getElementById('resetFormBtn');

// Only fields the business actually needs to act on a request are required;
// email is optional since a phone number is usually enough to follow up in Kenya.
const fieldRules = {
  name: (val) => val.trim().length > 1,
  phone: (val) => val.replace(/[\s-]/g, '').length >= 9,
  email: (val) => val.trim() === '' || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim()),
  serviceType: (val) => val.trim() !== '',
  message: (val) => val.trim().length > 9,
};

const errorMessages = {
  name: 'Please enter your name.',
  phone: 'Please enter a valid phone number.',
  email: 'Please enter a valid email address.',
  serviceType: 'Please select a service.',
  message: 'Please add a few more details about the job.',
};

function validateField(field) {
  const value = field.value;
  const isValid = fieldRules[field.name](value);
  const group = field.closest('.form-group');
  const errorEl = group.querySelector('.form-error');

  group.classList.toggle('invalid', !isValid);
  if (errorEl) errorEl.textContent = isValid ? '' : errorMessages[field.name];

  return isValid;
}

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  formSuccess.hidden = true;

  const fields = [...contactForm.querySelectorAll('input[name], select[name], textarea[name]')];
  const allValid = fields.map(validateField).every(Boolean);

  if (!allValid) {
    fields.find((f) => f.closest('.form-group').classList.contains('invalid'))?.focus();
    return;
  }

  // No backend is wired up in this static version — simulate a successful send.
  formSuccess.hidden = false;
  contactForm.reset();
  fields.forEach((f) => f.closest('.form-group').classList.remove('invalid'));

  formSuccess.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
});

resetBtn.addEventListener('click', () => {
  formSuccess.hidden = true;
  contactForm.querySelectorAll('.form-group').forEach((g) => g.classList.remove('invalid'));
});

/* =========================================================
   7. BACK TO TOP
   ========================================================= */
const backToTop = document.getElementById('backToTop');

window.addEventListener(
  'scroll',
  () => {
    backToTop.hidden = window.scrollY < 500;
  },
  { passive: true }
);

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* =========================================================
   8. SCROLL INDICATOR (hero -> mission)
   ========================================================= */
document.getElementById('scrollIndicator').addEventListener('click', () => {
  document.getElementById('about').scrollIntoView({ behavior: 'smooth' });
});

/* =========================================================
   9. FOOTER YEAR
   ========================================================= */
document.getElementById('year').textContent = new Date().getFullYear();
