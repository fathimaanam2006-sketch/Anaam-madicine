const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.desktop-nav');
menuButton.addEventListener('click', () => {
  const isOpen = navigation.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
  menuButton.textContent = isOpen ? '×' : '☰';
});
navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  navigation.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Open navigation');
  menuButton.textContent = '☰';
}));

let bagCount = 0;
let toastTimer;
const toast = document.querySelector('.toast');
function announce(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2400);
}
document.querySelectorAll('.add-button').forEach(button => button.addEventListener('click', () => {
  bagCount += 1;
  document.querySelector('.bag-count').textContent = bagCount;
  document.querySelector('.bag-button').setAttribute('aria-label', `Shopping bag, ${bagCount} items`);
  announce(`${button.dataset.product} added to your bag`);
}));
document.querySelector('.bag-button').addEventListener('click', () => announce(bagCount ? `${bagCount} ${bagCount === 1 ? 'item' : 'items'} in your bag` : 'Your bag is currently empty'));
document.querySelector('.account-button').addEventListener('click', () => announce('Account services are coming soon'));

document.querySelector('.newsletter-form').addEventListener('submit', event => {
  event.preventDefault();
  const input = event.currentTarget.querySelector('input');
  if (!input.reportValidity()) return;
  announce('Thank you. You’re on the list.');
  event.currentTarget.reset();
});

const items = [...document.querySelectorAll('.product-card')];
let productOffset = 0;
document.querySelector('.next').addEventListener('click', () => {
  productOffset = (productOffset + 1) % items.length;
  items.forEach((item, index) => item.style.order = (index - productOffset + items.length) % items.length);
});
document.querySelector('.prev').addEventListener('click', () => {
  productOffset = (productOffset - 1 + items.length) % items.length;
  items.forEach((item, index) => item.style.order = (index - productOffset + items.length) % items.length);
});

if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  }), { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(item => observer.observe(item));
} else {
  document.querySelectorAll('.reveal').forEach(item => item.classList.add('visible'));
}
