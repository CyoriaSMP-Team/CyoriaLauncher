(() => {
  'use strict';

  const toggle = document.getElementById('nav-toggle');
  const menuLabel = document.querySelector('.mobile-menu-btn');
  const nav = document.getElementById('primary-navigation');
  const navLinks = [...document.querySelectorAll('#primary-navigation a')];

  const syncMenuState = () => {
    const open = Boolean(toggle?.checked);
    menuLabel?.setAttribute('aria-expanded', String(open));
    menuLabel?.setAttribute('aria-label', open ? 'ปิดเมนู' : 'เปิดเมนู');
  };

  toggle?.addEventListener('change', syncMenuState);

  menuLabel?.addEventListener('keydown', event => {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    event.preventDefault();
    if (toggle) toggle.checked = !toggle.checked;
    syncMenuState();
  });

  const closeMenu = () => {
    if (toggle) toggle.checked = false;
    syncMenuState();
  };

  navLinks.forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') closeMenu();
  });
  document.addEventListener('click', event => {
    if (!toggle?.checked) return;
    if (nav?.contains(event.target) || menuLabel?.contains(event.target)) return;
    closeMenu();
  });

  document.querySelectorAll('[data-copy-value]').forEach(button => {
    button.addEventListener('click', async () => {
      const value = button.getAttribute('data-copy-value') || '';
      const label = button.querySelector('[data-copy-label]');
      if (!value || button.dataset.copying === 'true') return;
      button.dataset.copying = 'true';

      let copied = false;
      try {
        if (navigator.clipboard?.writeText) {
          await navigator.clipboard.writeText(value);
          copied = true;
        }
      } catch (_) {}

      if (!copied) {
        const field = document.createElement('textarea');
        field.value = value;
        field.setAttribute('readonly', '');
        field.style.position = 'fixed';
        field.style.left = '-9999px';
        document.body.appendChild(field);
        field.select();
        try { copied = document.execCommand('copy'); } catch (_) {}
        field.remove();
      }

      if (label) label.textContent = copied ? 'คัดลอกแล้ว' : 'คัดลอกไม่สำเร็จ';
      window.setTimeout(() => {
        if (label) label.textContent = 'คัดลอก';
        delete button.dataset.copying;
      }, 1800);
    });
  });

  if ('IntersectionObserver' in window) {
    const sections = [...document.querySelectorAll('main section[id]')];
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        navLinks.forEach(link => {
          const active = link.getAttribute('href') === '#' + entry.target.id;
          link.classList.toggle('active', active);
          if (active) link.setAttribute('aria-current', 'page');
          else link.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-35% 0px -55% 0px', threshold: 0 });
    sections.forEach(section => observer.observe(section));
  }

  syncMenuState();
})();
