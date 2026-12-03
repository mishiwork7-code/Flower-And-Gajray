// Small enhancements for the Mehwish Malik floral website.
document.addEventListener('DOMContentLoaded', () => {
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  // Close the mobile navigation after a section link is selected.
  const nav = document.getElementById('mainNav');
  if (nav && window.bootstrap) {
    nav.querySelectorAll('a.nav-link').forEach((link) => {
      link.addEventListener('click', () => {
        if (window.innerWidth < 992) {
          const collapse = window.bootstrap.Collapse.getOrCreateInstance(nav, { toggle: false });
          collapse.hide();
        }
      });
    });
  }
});
