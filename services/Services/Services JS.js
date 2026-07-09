// Services Filter Logic

const cards = Array.from(document.querySelectorAll('.class-card'));

const dayButtons   = document.querySelectorAll('.days-filter .btn');
const levelButtons = document.querySelectorAll('.levels-filter .btn');

let activeDay   = 'all';
let activeLevel = 'all';

function applyFilters() {
    cards.forEach(card => {
        const cardDays  = card.dataset.days.split(',');   // e.g. ["Mon","Wed","Fri"]
        const cardLevel = card.dataset.level;             // e.g. "Advanced"

        const dayMatch   = activeDay   === 'all' || cardDays.includes(activeDay);
        const levelMatch = activeLevel === 'all' || cardLevel === activeLevel;

        card.style.display = (dayMatch && levelMatch) ? '' : 'none';
    });
}

// Day filter buttons
dayButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        dayButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        activeDay = btn.textContent.trim();
        if (activeDay === 'All Days') activeDay = 'all';
        applyFilters();
    });
});

// Level filter buttons
levelButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        levelButtons.forEach(b => b.classList.remove('active-level'));
        btn.classList.add('active-level');
        activeLevel = btn.textContent.trim();
        if (activeLevel === 'All Levels') activeLevel = 'all';
        applyFilters();
    });
});