const cards = Array.from(document.querySelectorAll('.trainer-card'));
const pills = document.querySelectorAll('.pill');
const noResults = document.getElementById('noResults');
let activeFilter = 'all';

// Filter cards by specialization
function applyFilter() {
  cards.forEach(card => {
    const match = activeFilter === 'all' || card.dataset.spec === activeFilter;
    card.classList.toggle('hidden', !match);
  });
  const visible = cards.filter(c => !c.classList.contains('hidden'));
  noResults.style.display = visible.length ? 'none' : 'block';
}

// Pill click → update filter
pills.forEach(pill => {
  pill.addEventListener('click', () => {
    pills.forEach(p => p.classList.remove('active'));
    pill.classList.add('active');
    activeFilter = pill.dataset.filter;
    applyFilter();
  });
});

// Card click → toggle overlay
cards.forEach(card => {
  card.addEventListener('click', e => {
    if (e.target.closest('.btn-book')) return;
    cards.forEach(c => { if (c !== card) c.classList.remove('active'); });
    card.classList.toggle('active');
  });
});

// Smooth scroll for nav links
document.querySelectorAll('nav a.a_style').forEach(link => {
  link.addEventListener('click', e => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});
