(function () {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)');

  // Mobile menu
  const btn = document.getElementById('mobile-menu-btn');
  const menu = document.getElementById('mobile-menu');
  if (btn && menu) {
    const setOpen = (open) => {
      btn.setAttribute('aria-expanded', String(open));
      btn.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
      menu.hidden = false;
      menu.classList.toggle('is-open', open);
      if (!open) {
        // keep element available for transition then hide
        if (prefersReduced.matches) { menu.hidden = true; }
        else { setTimeout(() => { if (btn.getAttribute('aria-expanded') !== 'true') menu.hidden = true; }, 310); }
      }
    };
    // initial
    btn.setAttribute('aria-expanded', 'false');
    menu.classList.remove('is-open');
    menu.hidden = true;

    btn.addEventListener('click', () => setOpen(btn.getAttribute('aria-expanded') !== 'true'));
    menu.querySelectorAll('a[href^="#"]').forEach((link) => {
      link.addEventListener('click', () => setOpen(false));
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') {
        setOpen(false);
        btn.focus();
      }
    });
    window.addEventListener('resize', () => {
      if (window.innerWidth >= 1024) {
        btn.setAttribute('aria-expanded', 'false');
        menu.classList.remove('is-open');
        menu.hidden = true;
      }
    });
  }

  // Scroll reveal
  const revealEls = document.querySelectorAll('.reveal-on-scroll');
  if (prefersReduced.matches) {
    revealEls.forEach((el) => el.classList.add('is-revealed'));
  } else if ('IntersectionObserver' in window && revealEls.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -24px 0px' });
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-revealed'));
  }

  // Active nav link on scroll
  const navLinks = Array.from(document.querySelectorAll('.nav-link[data-nav]'));
  const sections = navLinks.map((l) => document.getElementById(l.dataset.nav)).filter(Boolean);
  const setCurrent = (id) => {
    navLinks.forEach((l) => {
      const on = l.dataset.nav === id;
      if (on) l.setAttribute('aria-current', 'true'); else l.removeAttribute('aria-current');
    });
  };
  if (sections.length && 'IntersectionObserver' in window) {
    const navObs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => { if (entry.isIntersecting) setCurrent(entry.target.id); });
    }, { rootMargin: '-25% 0px -55% 0px', threshold: 0 });
    sections.forEach((s) => navObs.observe(s));
  }

  // Contact form (Web3Forms)
  const form = document.getElementById('contact-form');
  if (!form) return;
  const statusEl = document.getElementById('form-status');
  const submitBtn = document.getElementById('contact-submit');
  const submitLabel = document.getElementById('contact-submit-label');
  const endpoint = 'https://api.web3forms.com/submit';
  // Deployment-time injection: replace this placeholder via hosting platform
  // build/deploy replacement for WEB3FORMS_ACCESS_KEY. Never commit a real key.
  const accessKey = (form.dataset.web3formsKey || '').trim();

  const setStatus = (state, msg) => {
    statusEl.dataset.state = state || '';
    statusEl.textContent = msg;
    statusEl.hidden = !msg;
  };
  const fieldError = (name) => form.querySelector('[data-error-for="' + name + '"]');
  const setError = (name, msg) => {
    const el = fieldError(name);
    const input = form.querySelector('[name="' + name + '"]');
    if (el) el.textContent = msg || '';
    if (input) {
      if (msg) input.setAttribute('aria-invalid', 'true'); else input.removeAttribute('aria-invalid');
    }
  };
  const validators = {
    name: (v) => v.trim() ? '' : 'Please enter your full name.',
    email: (v) => {
      if (!v.trim()) return 'Please enter your email address.';
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? '' : 'Please enter a valid email address.';
    },
    message: (v) => v.trim() ? '' : 'Please write a short message.'
  };
  const validate = () => {
    let ok = true;
    for (const [name, fn] of Object.entries(validators)) {
      const input = form.querySelector('[name="' + name + '"]');
      const msg = fn(input ? input.value : '');
      setError(name, msg);
      if (msg && ok) { input.focus(); ok = false; }
      else if (msg) ok = false;
    }
    return ok;
  };

  form.querySelectorAll('input, textarea, select').forEach((el) => {
    el.addEventListener('input', () => {
      if (validators[el.name]) setError(el.name, validators[el.name](el.value));
    });
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    setStatus('', '');
    if (!validate()) return;

    // Honeypot: silently accept.
    const bot = form.querySelector('[name="botcheck"]');
    if (bot && bot.checked) {
      form.reset();
      setStatus('success', 'Thank you. Your message has been received.');
      return;
    }

    if (!accessKey || accessKey === '__WEB3FORMS_ACCESS_KEY__') {
      setStatus('error', 'This form is not configured yet. Please email Amanat directly at amanat.kashmir.official@gmail.com.');
      return;
    }

    submitBtn.disabled = true;
    submitBtn.setAttribute('aria-busy', 'true');
    submitLabel.textContent = 'Sending…';
    setStatus('loading', 'Sending your message…');

    try {
      const fd = new FormData(form);
      fd.set('access_key', accessKey);
      const reason = (fd.get('reason') || '').toString().trim();
      const baseSubject = 'New inquiry from the Amanat website';
      fd.set('subject', reason ? baseSubject + ' — ' + reason : baseSubject);
      fd.set('from_name', 'Amanat Website');
      const res = await fetch(endpoint, { method: 'POST', body: fd, headers: { 'Accept': 'application/json' } });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.success) {
        form.reset();
        Object.keys(validators).forEach((n) => setError(n, ''));
        setStatus('success', 'Thank you for reaching out. Your message was sent to Amanat, and we will get back to you soon.');
      } else {
        setStatus('error', 'Sorry, your message could not be sent right now. Please try again or email amanat.kashmir.official@gmail.com.');
      }
    } catch (_) {
      setStatus('error', 'Sorry, there was a network problem and your message was not sent. Please try again or email amanat.kashmir.official@gmail.com.');
    } finally {
      submitBtn.disabled = false;
      submitBtn.removeAttribute('aria-busy');
      submitLabel.textContent = 'Send message';
    }
  });
})();
