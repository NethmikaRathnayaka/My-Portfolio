const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
menuToggle.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Open navigation');
}));

// Rotating hero role
const roles = ['Creative Video Editor', 'ICT Undergraduate', 'Aspiring Cybersecurity Professional', 'Digital Content Creator'];
const roleEl = document.getElementById('rotating-role');
let roleIndex = 0;
setInterval(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  roleEl.classList.add('fade-out');
  setTimeout(() => {
    roleIndex = (roleIndex + 1) % roles.length;
    roleEl.textContent = roles[roleIndex];
    roleEl.classList.remove('fade-out');
  }, 250);
}, 2600);

// Reveal sections as they enter the viewport
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// Project detail dialogs
const projectData = {
  lecture: {
    category: 'SMART TECHNOLOGY / PROJECT 01',
    title: 'Smart Lecture Room',
    image: 'assets/projects/energy-saving-system.webp',
    imageAlt: 'Concept illustration of a lecture hall energy-saving system with lights, a fan and motion sensing',
    imageCaption: 'Concept illustration',
    github: 'https://github.com/NethmikaRathnayaka/Energy_Saving_System',
    description: 'An intelligent classroom automation concept designed to explore how technology can improve classroom environments and lecture-room management.'
  },
  bin: {
    category: 'SMART ENVIRONMENT / PROJECT 02',
    title: 'Smart Bin',
    image: 'assets/projects/smart-bin.webp',
    imageAlt: 'Concept illustration of a touchless smart bin with a sensor and servo-controlled lid',
    imageCaption: 'Concept illustration',
    github: 'https://github.com/NethmikaRathnayaka/Smart-Bin',
    description: 'A smart waste-management concept focused on improving waste collection and management through technology.'
  },
  course: {
    category: 'SOFTWARE DEVELOPMENT / PROJECT 03',
    title: 'Course Management System',
    image: 'assets/projects/course-management-system.webp',
    imageAlt: 'Example course management interface showing course details and a course list',
    imageCaption: 'Interface concept',
    github: 'https://github.com/NethmikaRathnayaka/Course-Management-System',
    description: 'An academic software project designed to support university course management and related information.'
  }
};
const dialog = document.getElementById('project-dialog');
document.querySelectorAll('.project-details').forEach(button => {
  button.addEventListener('click', () => {
    const project = projectData[button.dataset.project];
    document.getElementById('dialog-category').textContent = project.category;
    document.getElementById('dialog-title').textContent = project.title;
    document.getElementById('dialog-description').textContent = project.description;
    const image = document.getElementById('dialog-image');
    image.src = project.image;
    image.alt = project.imageAlt;
    document.getElementById('dialog-image-caption').textContent = project.imageCaption;
    document.getElementById('dialog-github').href = project.github;
    dialog.showModal();
  });
});
document.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  if (event.target === dialog) dialog.close();
});

// Contact form: validates fields and opens a pre-addressed email draft.
// This is a static site, so it does not transmit or store form submissions.
document.getElementById('contact-form').addEventListener('submit', event => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;
  const data = new FormData(form);
  const subject = encodeURIComponent(data.get('subject'));
  const body = encodeURIComponent(`Hi Nethmika,\n\n${data.get('message')}\n\nFrom: ${data.get('name')}\nReply email: ${data.get('email')}`);
  document.getElementById('form-note').textContent = 'Opening your email app with the message prepared…';
  window.location.href = `mailto:hirusha.nethmika20041231@gmail.com?subject=${subject}&body=${body}`;
});
document.getElementById('year').textContent = new Date().getFullYear();

// Lightweight interaction effects — no external JS or WebGL required.
document.documentElement.classList.add('js');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const canTilt = window.matchMedia('(hover: hover) and (pointer: fine)');
document.querySelectorAll('.tilt-card').forEach(card => {
  card.addEventListener('pointermove', event => {
    if (reducedMotion.matches || !canTilt.matches) return;
    const r = card.getBoundingClientRect();
    const x = (event.clientX - r.left) / r.width - .5;
    const y = (event.clientY - r.top) / r.height - .5;
    card.style.setProperty('--rx', (-y * 9).toFixed(2) + 'deg');
    card.style.setProperty('--ry', (x * 11).toFixed(2) + 'deg');
  });
  card.addEventListener('pointerleave', () => {
    card.style.removeProperty('--rx');
    card.style.removeProperty('--ry');
  });
});

const progressBar = document.querySelector('.scroll-progress');
let ticking = false;
function updateProgress() {
  const total = document.documentElement.scrollHeight - innerHeight;
  progressBar.style.width = (total > 0 ? Math.min(100, scrollY / total * 100) : 0) + '%';
  ticking = false;
}
addEventListener('scroll', () => {
  if (!ticking) { requestAnimationFrame(updateProgress); ticking = true; }
}, { passive: true });
updateProgress();

const navLinks = [...document.querySelectorAll('.nav a[href^="#"]')];
const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(a => {
        if (a.hash === '#' + entry.target.id) a.setAttribute('aria-current', 'location');
        else a.removeAttribute('aria-current');
      });
    }
  });
}, { rootMargin: '-23% 0px -55% 0px' });
document.querySelectorAll('main section[id]').forEach(section => sectionObserver.observe(section));
