// script.js

document.addEventListener('DOMContentLoaded', () => {
  // Popup alert saat tombol Send diklik
  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault(); // cegah reload halaman
      const successModal = new bootstrap.Modal(document.getElementById('successModal'));
      successModal.show();
      form.reset(); // kosongkan form setelah submit
    });
  }
});
