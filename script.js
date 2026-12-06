
/* TECH PRO LUXE — lightweight navigation and contact-form behaviour. */
(() => {
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('primary-nav');

  if (toggle && nav) {
    const label = toggle.querySelector('.nav-toggle__label');
    const setOpen = (open) => {
      nav.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
      if (label) label.textContent = open ? 'Close' : 'Menu';
    };

    toggle.addEventListener('click', () => {
      setOpen(toggle.getAttribute('aria-expanded') !== 'true');
    });
    nav.addEventListener('click', (event) => {
      if (event.target.closest('a')) setOpen(false);
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && nav.classList.contains('is-open')) {
        setOpen(false);
        toggle.focus();
      }
    });
    document.addEventListener('click', (event) => {
      if (nav.classList.contains('is-open') && !nav.contains(event.target) && !toggle.contains(event.target)) {
        setOpen(false);
      }
    });
    window.addEventListener('resize', () => {
      if (window.innerWidth > 900) setOpen(false);
    });
  }

  // Highlight the section currently nearest the top reading area.
  const navLinks = [...document.querySelectorAll('.nav ul a[href^="#"]')];
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => {
          const active = link.getAttribute('href') === `#${entry.target.id}`;
          link.classList.toggle('is-active', active);
          if (active) link.setAttribute('aria-current', 'location');
          else link.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-35% 0px -55% 0px' });
    sections.forEach((section) => observer.observe(section));
  }

  // The form prepares an email; it does not claim to submit to a server.
  const form = document.getElementById('contact-form');
  const status = document.getElementById('form-status');
  if (form && status) {
    const contactEmail = 'techproluxe@gmail.com';
    const requiredFields = ['name', 'email', 'message'];

    requiredFields.forEach((name) => {
      const field = form.elements[name];
      field.addEventListener('input', () => field.removeAttribute('aria-invalid'));
    });

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      let firstInvalid = null;

      requiredFields.forEach((name) => {
        const field = form.elements[name];
        const value = field.value.trim();
        const validEmail = field.type !== 'email' || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
        const valid = value.length > 0 && validEmail;
        field.setAttribute('aria-invalid', String(!valid));
        if (!valid && !firstInvalid) firstInvalid = field;
      });

      if (firstInvalid) {
        status.textContent = 'Please enter your name, a valid email address, and your message.';
        firstInvalid.focus();
        return;
      }

      const data = new FormData(form);
      const service = String(data.get('service') || 'General enquiry');
      const subject = encodeURIComponent(`TECH PRO LUXE enquiry — ${service}`);
      const body = encodeURIComponent(
        `Name: ${String(data.get('name')).trim()}\nEmail: ${String(data.get('email')).trim()}\nService: ${service}\n\n${String(data.get('message')).trim()}`
      );
      status.textContent = 'Your email application should open with the message prepared. Review it and press Send there.';
      window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`;
    });
  }

  const year = document.getElementById('current-year');
  if (year) year.textContent = String(new Date().getFullYear());
})();
      
