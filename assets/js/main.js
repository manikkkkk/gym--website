// Mobile navbar
const hamburger = document.querySelector('.hamburger');
const nav = document.querySelector('.main-nav');

if (hamburger && nav) {
  hamburger.addEventListener('click', () => {
    const expanded = hamburger.getAttribute('aria-expanded') === 'true';
    hamburger.setAttribute('aria-expanded', String(!expanded));
    nav.classList.toggle('show');
  });
  // close on link click (mobile)
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    nav.classList.remove('show');
    hamburger.setAttribute('aria-expanded', 'false');
  }));
}

// Class filters
const chips = document.querySelectorAll('.chip');
const classCards = document.querySelectorAll('.class-card');

chips.forEach(chip => chip.addEventListener('click', () => {
  chips.forEach(c => c.classList.remove('active'));
  chip.classList.add('active');
  const cat = chip.dataset.filter;
  classCards.forEach(card => {
    const show = cat === 'all' || card.dataset.cat === cat;
    card.style.display = show ? '' : 'none';
  });
}));

// Contact form validation (front-end demo only)
const form = document.getElementById('contact-form');
const status = document.getElementById('form-status');

if (form) {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());
    if (!data.name || !data.email || !data.phone || !data.plan) {
      status.textContent = 'Please fill all required fields.';
      status.style.color = '#ffb4b4';
      return;
    }
    status.textContent = 'Submitting...';
    status.style.color = '#90ee90';
    // Simulate request
    await new Promise(r => setTimeout(r, 800));
    status.textContent = 'Thanks! We will contact you within 24 hours.';
    form.reset();
  });
}
