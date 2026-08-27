// Comportamiento compartido: menú móvil y animaciones de entrada al hacer scroll.
(function () {
  const toggle = document.querySelector('.nav-toggle');
  const group = document.querySelector('.nav-group');

  if (toggle && group) {
    toggle.addEventListener('click', () => {
      const isOpen = group.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(isOpen));
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    group.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        group.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });
  }

  const revealTargets = document.querySelectorAll('.reveal');
  if (revealTargets.length && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -60px 0px' }
    );
    revealTargets.forEach((el, index) => {
      el.style.setProperty('--stagger-index', index % 6);
      observer.observe(el);
    });
  } else {
    revealTargets.forEach((el) => el.classList.add('is-visible'));
  }
})();
