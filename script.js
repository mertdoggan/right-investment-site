/ Mobil menü aç/kapa
const menuBtn = document.querySelector('.menu-toggle');
const menu = document.querySelector('#menu');

menuBtn?.addEventListener('click', () => {
  const isOpen = menu.style.display === 'flex';
  menu.style.display = isOpen ? 'none' : 'flex';
});

// Sayfa altındaki yılı otomatik yaz
document.getElementById('year').textContent = new Date().getFullYear();

// Basit telefon numarası kontrolü
const form = document.getElementById('contactForm');
form?.addEventListener('submit', (e) => {
  const tel = form.querySelector('input[name="telefon"]').value.trim();
  if (!/^0?5\d{9}$/.test(tel.replaceAll(/[\s-()]/g, ''))) {
    e.preventDefault();
    alert('Lütfen geçerli bir telefon numarası girin (05xx xxx xx xx).');
  }
});