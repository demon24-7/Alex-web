/* ==========================================================================
   THE FOOL — Portfolio Configuration & Interactions
   Edit SITE_CONFIG below to add projects or social profiles anytime.
   ========================================================================== */

const SITE_CONFIG = {
  email: 'silent.blossom34099@gmail.com',
  timeZone: 'Asia/Kolkata',
  projects: [
    {
      id: 'arch-bspwm',
      index: '01',
      category: 'Desktop Environment',
      title: 'Arch Linux & BSPWM Desktop',
      image: 'assets/project-bspwm.jpg',
      alt: 'Minimal dark monitor depicting tiled frosted glass window panes',
      summary:
        'A customized Arch Linux desktop environment featuring BSPWM, Polybar, Rofi, Picom, and a personalized terminal setup.',
      highlights: [
        'Binary space partitioning window management configured for keyboard-first navigation.',
        'Minimal Polybar status bar, custom Rofi launcher, and tuned Picom compositor effects.',
        'Tailored terminal workflow built around speed, clarity, and low resource overhead.'
      ],
      tools: ['Arch Linux', 'BSPWM', 'X11', 'Polybar', 'Rofi', 'Picom'],
      links: []
    },
    {
      id: 'zero-linux',
      index: '02',
      category: 'System Setup',
      title: 'ZERO – Personal Linux Environment',
      image: 'assets/project-zero.jpg',
      alt: 'Smoked glass prisms beside brushed dark anodized titanium',
      summary:
        'A personalized Linux installation focused on performance, minimalism, workflow customization, and open-source tools.',
      highlights: [
        'Stripped-down environment keeping only essential open-source utilities and services.',
        'Focused on understanding underlying Linux configuration, boot flow, and diagnostics.',
        'Refined iteratively through hands-on experimentation and troubleshooting.'
      ],
      tools: ['Linux', 'Shell', 'System Config', 'Open Source', 'Minimalism'],
      links: []
    },
    {
      id: 'alex-web',
      index: '03',
      category: 'Web Development',
      title: 'Alex-web',
      image: 'assets/project-alex-web.jpg',
      alt: 'Layered translucent smoked frosted glass slabs over brushed titanium',
      summary:
        'Personal web development project hosted on GitHub — designed with an obsidian and ice-silver liquid-glass interface using zero build tools.',
      highlights: [
        'Pure semantic HTML5, Vanilla CSS design tokens, and modular JavaScript.',
        'Pointer-reactive liquid-glass specular lighting and responsive layout across viewports.',
        'Zero-build static setup ready for instant hosting through GitHub Pages.'
      ],
      tools: ['HTML', 'CSS', 'JavaScript', 'Git', 'GitHub'],
      links: [
        {
          label: 'View Repository on GitHub',
          url: 'https://github.com/demon24-7/Alex-web',
          primary: true
        }
      ]
    }
  ],
  socials: [
    // Add future profiles here (e.g., LinkedIn, X, Discord) using the same shape.
    // { name: 'LinkedIn', handle: 'your-handle', url: 'https://linkedin.com/in/your-handle' }
  ]
};

(function initPortfolio() {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------------
     Pointer-Reactive Liquid Glass Specular Glint
     ------------------------------------------------------------------------ */
  if (!prefersReducedMotion) {
    const glassElements = document.querySelectorAll('.liquid-glass');
    glassElements.forEach((el) => {
      el.addEventListener('pointermove', (e) => {
        const rect = el.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        el.style.setProperty('--mx', `${x.toFixed(1)}px`);
        el.style.setProperty('--my', `${y.toFixed(1)}px`);
      }, { passive: true });
    });
  }

  /* ------------------------------------------------------------------------
     Header Scroll State & Gliding Active Navigation Indicator
     ------------------------------------------------------------------------ */
  const header = document.getElementById('site-header');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const navIndicator = document.getElementById('nav-indicator');
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  function moveIndicator(activeLink) {
    if (!navIndicator || !activeLink) {
      if (navIndicator) navIndicator.style.opacity = '0';
      return;
    }
    const parentRect = activeLink.parentElement.getBoundingClientRect();
    const linkRect = activeLink.getBoundingClientRect();
    navIndicator.style.width = `${linkRect.width}px`;
    navIndicator.style.transform = `translateX(${linkRect.left - parentRect.left}px)`;
    navIndicator.style.opacity = '1';
  }

  function updateHeaderAndNav() {
    if (header) {
      header.classList.toggle('is-scrolled', window.scrollY > 36);
    }

    const scrollMid = window.scrollY + window.innerHeight * 0.34;
    let currentId = '';

    for (const section of sections) {
      if (section.offsetTop <= scrollMid) {
        currentId = `#${section.id}`;
      }
    }

    let activeLink = null;
    navLinks.forEach((link) => {
      const isMatch = link.getAttribute('href') === currentId;
      link.classList.toggle('is-active', isMatch);
      if (isMatch) activeLink = link;
    });

    if (window.innerWidth > 720) {
      moveIndicator(activeLink);
    }
  }

  window.addEventListener('scroll', updateHeaderAndNav, { passive: true });
  window.addEventListener('resize', updateHeaderAndNav, { passive: true });
  updateHeaderAndNav();

  /* ------------------------------------------------------------------------
     Mobile Navigation Menu
     ------------------------------------------------------------------------ */
  const navToggle = document.getElementById('nav-toggle');
  const mobileMenu = document.getElementById('mobile-menu');

  function closeMobileMenu() {
    if (!navToggle || !mobileMenu) return;
    navToggle.setAttribute('aria-expanded', 'false');
    mobileMenu.hidden = true;
  }

  if (navToggle && mobileMenu) {
    navToggle.addEventListener('click', () => {
      const expanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!expanded));
      mobileMenu.hidden = expanded;
    });

    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMobileMenu);
    });

    document.addEventListener('click', (e) => {
      if (!mobileMenu.hidden && !header.contains(e.target)) {
        closeMobileMenu();
      }
    });
  }

  /* ------------------------------------------------------------------------
     Scroll Reveal Animations
     ------------------------------------------------------------------------ */
  const revealItems = document.querySelectorAll('.reveal');
  if (!prefersReducedMotion && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -36px 0px' }
    );
    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  }

  /* ------------------------------------------------------------------------
     Live Local Time (Delhi, India — IST) & Footer Year
     ------------------------------------------------------------------------ */
  const localTimeEl = document.getElementById('local-time');
  function updateClock() {
    if (!localTimeEl) return;
    try {
      const formatted = new Intl.DateTimeFormat('en-IN', {
        timeZone: SITE_CONFIG.timeZone,
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
      }).format(new Date());
      localTimeEl.textContent = `${formatted} IST`;
    } catch {
      localTimeEl.textContent = 'IST';
    }
  }
  updateClock();
  window.setInterval(updateClock, 30000);

  const footerYear = document.getElementById('footer-year');
  if (footerYear) {
    footerYear.textContent = String(new Date().getFullYear());
  }

  /* ------------------------------------------------------------------------
     Render Any Extra Social Profiles Added to SITE_CONFIG.socials
     ------------------------------------------------------------------------ */
  const socialsList = document.getElementById('socials-list');
  if (socialsList && SITE_CONFIG.socials.length > 0) {
    SITE_CONFIG.socials.forEach((profile) => {
      const link = document.createElement('a');
      link.href = profile.url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.className = 'social-link liquid-glass';
      const nameSpan = document.createElement('span');
      nameSpan.textContent = profile.name;
      link.appendChild(nameSpan);
      if (profile.handle) {
        const handleSpan = document.createElement('span');
        handleSpan.className = 'social-handle';
        handleSpan.textContent = profile.handle;
        link.appendChild(handleSpan);
      }
      socialsList.appendChild(link);
    });
  }

  /* ------------------------------------------------------------------------
     Toast Notification Helper
     ------------------------------------------------------------------------ */
  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toastEl.hidden = true;
    }, 2600);
  }

  /* ------------------------------------------------------------------------
     Copy Email Button
     ------------------------------------------------------------------------ */
  const copyBtn = document.getElementById('copy-email-btn');
  const copyLabel = document.getElementById('copy-email-label');
  let copyTimer = null;

  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return;
    }
    const helper = document.createElement('textarea');
    helper.value = text;
    helper.setAttribute('readonly', '');
    helper.style.position = 'fixed';
    helper.style.opacity = '0';
    document.body.appendChild(helper);
    helper.select();
    document.execCommand('copy');
    document.body.removeChild(helper);
  }

  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      try {
        await copyText(SITE_CONFIG.email);
        copyBtn.classList.add('is-copied');
        if (copyLabel) copyLabel.textContent = 'Copied';
        showToast(`Copied ${SITE_CONFIG.email}`);
        window.clearTimeout(copyTimer);
        copyTimer = window.setTimeout(() => {
          copyBtn.classList.remove('is-copied');
          if (copyLabel) copyLabel.textContent = 'Copy';
        }, 2200);
      } catch {
        showToast('Copy failed — please copy manually.');
      }
    });
  }

  /* ------------------------------------------------------------------------
     Project Detail Liquid-Glass Modal
     ------------------------------------------------------------------------ */
  const modal = document.getElementById('project-modal');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const modalImage = document.getElementById('modal-image');
  const modalIndex = document.getElementById('modal-index');
  const modalCategory = document.getElementById('modal-category');
  const modalTitle = document.getElementById('modal-title');
  const modalDescription = document.getElementById('modal-description');
  const modalHighlights = document.getElementById('modal-highlights');
  const modalTools = document.getElementById('modal-tools');
  const modalActions = document.getElementById('modal-actions');

  let lastFocusedEl = null;

  function openProjectModal(projectId) {
    const project = SITE_CONFIG.projects.find((item) => item.id === projectId);
    if (!project || !modal) return;

    lastFocusedEl = document.activeElement;
    modalImage.src = project.image;
    modalImage.alt = project.alt;
    modalIndex.textContent = project.index;
    modalCategory.textContent = project.category;
    modalTitle.textContent = project.title;
    modalDescription.textContent = project.summary;

    modalHighlights.innerHTML = '';
    project.highlights.forEach((point) => {
      const li = document.createElement('li');
      li.textContent = point;
      modalHighlights.appendChild(li);
    });

    modalTools.innerHTML = '';
    project.tools.forEach((tool) => {
      const span = document.createElement('span');
      span.className = 'tool-tag';
      span.textContent = tool;
      modalTools.appendChild(span);
    });

    modalActions.innerHTML = '';
    project.links.forEach((linkInfo) => {
      const a = document.createElement('a');
      a.href = linkInfo.url;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.className = linkInfo.primary ? 'btn btn-primary' : 'btn btn-glass liquid-glass';
      a.textContent = linkInfo.label;
      modalActions.appendChild(a);
    });

    const closeAction = document.createElement('button');
    closeAction.type = 'button';
    closeAction.className = 'btn btn-glass liquid-glass';
    closeAction.textContent = 'Close';
    closeAction.addEventListener('click', closeProjectModal);
    modalActions.appendChild(closeAction);

    modal.hidden = false;
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    modalCloseBtn.focus();
  }

  function closeProjectModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
    }
  }

  document.querySelectorAll('.project-card[data-project-id]').forEach((card) => {
    const projectId = card.getAttribute('data-project-id');
    card.addEventListener('click', () => openProjectModal(projectId));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openProjectModal(projectId);
      }
    });
  });

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', closeProjectModal);
  }

  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeProjectModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeProjectModal();
      closeMobileMenu();
    }
  });

  /* ------------------------------------------------------------------------
     mailto: Contact Form with Validation & Direct Fallback Link
     ------------------------------------------------------------------------ */
  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');

  const fields = {
    name: {
      input: document.getElementById('contact-name'),
      error: document.getElementById('error-name'),
      validate: (v) => (v.trim().length >= 2 ? '' : 'Please enter your name.')
    },
    email: {
      input: document.getElementById('contact-email'),
      error: document.getElementById('error-email'),
      validate: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? '' : 'Please enter a valid email address.')
    },
    subject: {
      input: document.getElementById('contact-subject'),
      error: document.getElementById('error-subject'),
      validate: (v) => (v.trim().length >= 3 ? '' : 'Please add a short subject.')
    },
    message: {
      input: document.getElementById('contact-message'),
      error: document.getElementById('error-message'),
      validate: (v) => (v.trim().length >= 8 ? '' : 'Please write at least a brief message.')
    }
  };

  function validateField(key) {
    const field = fields[key];
    const message = field.validate(field.input.value);
    const wrapper = field.input.closest('.form-field');
    field.error.textContent = message;
    if (wrapper) wrapper.classList.toggle('has-error', Boolean(message));
    return !message;
  }

  if (contactForm) {
    Object.keys(fields).forEach((key) => {
      fields[key].input.addEventListener('blur', () => validateField(key));
      fields[key].input.addEventListener('input', () => {
        if (fields[key].error.textContent) validateField(key);
      });
    });

    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const results = Object.keys(fields).map((key) => validateField(key));
      if (results.includes(false)) {
        const firstInvalid = Object.keys(fields).find((key) => fields[key].error.textContent);
        if (firstInvalid) fields[firstInvalid].input.focus();
        return;
      }

      const name = fields.name.input.value.trim();
      const email = fields.email.input.value.trim();
      const subject = fields.subject.input.value.trim();
      const message = fields.message.input.value.trim();

      const bodyText = `Hi THE FOOL,\n\n${message}\n\n—\nFrom: ${name}\nReply-to: ${email}`;
      const mailtoUrl =
        `mailto:${encodeURIComponent(SITE_CONFIG.email)}` +
        `?subject=${encodeURIComponent(subject)}` +
        `&body=${encodeURIComponent(bodyText)}`;

      window.location.href = mailtoUrl;

      if (formStatus) {
        formStatus.innerHTML = '';
        const text = document.createTextNode(
          `Draft prepared for ${SITE_CONFIG.email}. If your email app did not open automatically, `
        );
        const fallback = document.createElement('a');
        fallback.href = mailtoUrl;
        fallback.textContent = 'launch it directly here';
        const period = document.createTextNode('.');
        formStatus.append(text, fallback, period);
        formStatus.hidden = false;
      }

      showToast('Opening your email application...');
    });
  }
})();
