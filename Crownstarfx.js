document.addEventListener('DOMContentLoaded', () => {
  const menuToggle = document.getElementById('menuToggle');
  const navPanel = document.getElementById('navPanel');
  if (menuToggle && navPanel) {
    menuToggle.addEventListener('click', () => {
      const open = navPanel.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(open));
      menuToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
      menuToggle.innerHTML = open ? '<i class="fa-solid fa-xmark"></i>' : '<i class="fa-solid fa-bars"></i>';
    });
    navPanel.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      navPanel.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'Open navigation');
      menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
    }));
  }

  // Highlight the navigation item for the section currently in view.
  const sections = [...document.querySelectorAll('main section[id]')];
  const navLinks = [...document.querySelectorAll('.nav-links a')];
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) navLinks.forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`));
    }), { rootMargin: '-35% 0px -55% 0px' });
    sections.forEach(section => observer.observe(section));
  }

  // Reveal sections gently as they enter the viewport.
  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('visible'); revealObserver.unobserve(entry.target); }
    }), { threshold: 0.12 });
    revealItems.forEach(item => revealObserver.observe(item));
  } else revealItems.forEach(item => item.classList.add('visible'));

  // FAQ accordion: keep one answer open at a time.
  document.querySelectorAll('.faq-question').forEach(button => button.addEventListener('click', () => {
    const item = button.closest('.faq-item');
    const shouldOpen = !item.classList.contains('open');
    document.querySelectorAll('.faq-item').forEach(other => {
      other.classList.remove('open');
      other.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
    });
    if (shouldOpen) { item.classList.add('open'); button.setAttribute('aria-expanded', 'true'); }
  }));

  // Accessible testimonial carousel. On wider screens all three cards are visible.
  const cards = [...document.querySelectorAll('.testimonial-card')];
  const status = document.getElementById('sliderStatus');
  let current = 0;
  function showStory(index) {
    if (!cards.length) return;
    current = (index + cards.length) % cards.length;
    cards.forEach((card, i) => card.classList.toggle('current', i === current));
    if (status) status.innerHTML = `${String(current + 1).padStart(2, '0')} <span>/ ${String(cards.length).padStart(2, '0')}</span>`;
  }
  document.getElementById('prevStory')?.addEventListener('click', () => showStory(current - 1));
  document.getElementById('nextStory')?.addEventListener('click', () => showStory(current + 1));
  showStory(0);
});
