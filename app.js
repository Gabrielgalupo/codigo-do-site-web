const menuToggle = document.querySelector('#menuToggle');
const body = document.body;
const siteNav = document.querySelector('#siteNav');

menuToggle?.addEventListener('click', () => {
  const isOpen = body.classList.toggle('menu-open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Fechar menu' : 'Abrir menu');
});

siteNav?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    body.classList.remove('menu-open');
    menuToggle?.setAttribute('aria-expanded', 'false');
    menuToggle?.setAttribute('aria-label', 'Abrir menu');
  });
});

const revealItems = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
revealItems.forEach((item) => revealObserver.observe(item));

const sections = document.querySelectorAll('main section[id]');
const navLinks = document.querySelectorAll('.nav-link');
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      navLinks.forEach((link) => link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`));
    }
  });
}, { rootMargin: '-35% 0px -55% 0px' });
sections.forEach((section) => sectionObserver.observe(section));

const trackingForm = document.querySelector('#trackingForm');
const trackingResult = document.querySelector('#trackingResult');
trackingForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  const input = document.querySelector('#trackingCode');
  const code = input.value.trim().toUpperCase();
  if (!code) return;
  trackingResult.className = 'tracking-result tracking-success';
  trackingResult.innerHTML = `<div class="empty-track-icon">✓</div><strong>Demonstração encontrada para ${code}</strong><div class="tracking-status">Em trânsito para o destino</div><p>Este resultado é ilustrativo. A consulta oficial será conectada ao sistema de rastreamento da Plimor na publicação.</p>`;
});

const quoteForm = document.querySelector('#quoteForm');
const formMessage = document.querySelector('#formMessage');
quoteForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!quoteForm.checkValidity()) {
    quoteForm.reportValidity();
    return;
  }
  formMessage.textContent = 'Solicitação registrada na demonstração. A integração com o atendimento oficial será ativada na publicação.';
  formMessage.classList.add('success');
  quoteForm.reset();
});

document.querySelector('#year').textContent = new Date().getFullYear();
