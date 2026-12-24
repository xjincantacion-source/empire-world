let cash = 100000;
let companies = [];
const cashEl = document.getElementById('cashBalance');
const worthEl = document.getElementById('netWorth');
const countEl = document.getElementById('companyCount');
const toast = document.getElementById('toast');

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
}
function updateDashboard() {
  cashEl.textContent = '$' + cash.toLocaleString('en-US');
  worthEl.textContent = '$' + (cash + companies.reduce((sum, c) => sum + c.cost, 0)).toLocaleString('en-US');
  countEl.textContent = companies.length;
}
function buyBusiness(name, cost) {
  if (companies.some(c => c.name === name)) {
    showToast('You already own this starter business.');
    return;
  }
  if (cash < cost) {
    showToast('Not enough cash for this business.');
    return;
  }
  cash -= cost;
  companies.push({name, cost});
  updateDashboard();
  showToast(name + ' acquired! Your empire has begun.');
}
document.querySelectorAll('.industry-card').forEach(card => {
  card.addEventListener('click', () => buyBusiness(card.dataset.industry, Number(card.dataset.cost)));
});
document.getElementById('startBtn').addEventListener('click', () => {
  document.getElementById('business').scrollIntoView({behavior:'smooth'});
  showToast('Choose an industry to launch your first company.');
});
['exploreBtn','mapBtn'].forEach(id => document.getElementById(id).addEventListener('click', () => showToast('World map module is coming in the next development stage.')));
document.getElementById('menuBtn').addEventListener('click', () => document.getElementById('sidebar').classList.toggle('open'));
document.querySelectorAll('.nav-item').forEach(link => link.addEventListener('click', () => {
  document.getElementById('sidebar').classList.remove('open');
  if (!document.querySelector(link.getAttribute('href'))) {
    showToast('This module will be unlocked in a future update.');
  }
}));
updateDashboard();
