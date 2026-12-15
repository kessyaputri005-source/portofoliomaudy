// Toggle Navigation Menu di Layar Mobile
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });
}

// Filter Kategori (Berlaku untuk Halaman Proyek & Halaman Artikel)
const filterButtons = document.querySelectorAll('.filter-btn');
const filterItems = document.querySelectorAll('[data-category]');

if (filterButtons.length > 0 && filterItems.length > 0) {
  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const selectedCategory = btn.getAttribute('data-filter');

      filterItems.forEach((item) => {
        const itemCategory = item.getAttribute('data-category');
        if (selectedCategory === 'all' || itemCategory === selectedCategory) {
          item.style.display = '';
        } else {
          item.style.display = 'none';
        }
      });
    });
  });
}

// Simulasi Pengiriman Formulir Kontak
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

if (contactForm && formStatus) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const senderName = document.getElementById('nama').value.trim();
    formStatus.textContent = `Terima kasih, ${senderName}! Pesan Anda telah berhasil dicatat.`;
    formStatus.style.display = 'block';
    contactForm.reset();
  });
}