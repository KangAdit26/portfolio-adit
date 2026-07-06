const body = document.body;
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelectorAll('.nav-links a');
const revealElements = document.querySelectorAll('.reveal');
const cursorGlow = document.querySelector('.cursor-glow');
const copyEmailButton = document.querySelector('#copyEmail');

navToggle?.addEventListener('click', () => {
  const isOpen = body.classList.toggle('nav-open');
  navToggle.setAttribute('aria-expanded', String(isOpen));
});

navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    body.classList.remove('nav-open');
    navToggle?.setAttribute('aria-expanded', 'false');
  });
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.14 });

revealElements.forEach((el) => revealObserver.observe(el));

const sections = [...document.querySelectorAll('main section[id]')];
const navObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      navLinks.forEach((link) => {
        link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
      });
    }
  });
}, { rootMargin: '-42% 0px -52% 0px', threshold: 0 });

sections.forEach((section) => navObserver.observe(section));

window.addEventListener('pointermove', (event) => {
  if (!cursorGlow) return;
  cursorGlow.style.opacity = '1';
  cursorGlow.style.left = `${event.clientX}px`;
  cursorGlow.style.top = `${event.clientY}px`;
});

copyEmailButton?.addEventListener('click', async () => {
  const email = 'adithyaekapramudita@gmail.com';
  try {
    await navigator.clipboard.writeText(email);
    copyEmailButton.textContent = 'Email Copied';
    setTimeout(() => {
      copyEmailButton.textContent = 'Copy Email';
    }, 1600);
  } catch (error) {
    window.location.href = `mailto:${email}`;
  }
});

const contactForm = document.querySelector('#contactForm');

contactForm?.addEventListener('submit', (event) => {
  event.preventDefault();

  const formData = new FormData(contactForm);
  const name = formData.get('name')?.toString().trim() || '';
  const email = formData.get('email')?.toString().trim() || '';
  const subject = formData.get('subject')?.toString().trim() || 'Portfolio Inquiry';
  const message = formData.get('message')?.toString().trim() || '';

  const body = [
    `Name: ${name}`,
    `Email: ${email}`,
    '',
    message
  ].join('\n');

  const mailtoUrl = `mailto:adithyaekapramudita@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  window.location.href = mailtoUrl;
});


// Project detail modal + swipeable image carousels
const projectModal = document.querySelector('#projectModal');
const projectOpenButtons = document.querySelectorAll('[data-project-open]');
const projectCloseButtons = document.querySelectorAll('[data-project-close]');
const projectPanels = document.querySelectorAll('[data-project-detail]');

function openProject(projectId) {
  if (!projectModal) return;
  projectPanels.forEach((panel) => {
    panel.classList.toggle('active', panel.dataset.projectDetail === projectId);
  });
  projectModal.classList.add('active');
  projectModal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
  const activePanel = document.querySelector(`[data-project-detail="${projectId}"]`);
  const viewport = activePanel?.querySelector('.carousel-viewport');
  if (viewport) viewport.scrollTo({ left: 0, behavior: 'instant' });
}

function closeProject() {
  if (!projectModal) return;
  projectModal.classList.remove('active');
  projectModal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('modal-open');
  projectPanels.forEach((panel) => panel.classList.remove('active'));
}

projectOpenButtons.forEach((button) => {
  button.addEventListener('click', () => openProject(button.dataset.projectOpen));
});

projectCloseButtons.forEach((button) => {
  button.addEventListener('click', closeProject);
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && projectModal?.classList.contains('active')) {
    closeProject();
  }
});

document.querySelectorAll('[data-carousel]').forEach((carousel) => {
  const viewport = carousel.querySelector('.carousel-viewport');
  const prev = carousel.querySelector('[data-carousel-prev]');
  const next = carousel.querySelector('[data-carousel-next]');

  function scrollBySlide(direction) {
    if (!viewport) return;
    viewport.scrollBy({ left: direction * viewport.clientWidth, behavior: 'smooth' });
  }

  prev?.addEventListener('click', () => scrollBySlide(-1));
  next?.addEventListener('click', () => scrollBySlide(1));
});
