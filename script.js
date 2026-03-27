const siteConfig = {
  businessName: 'Solar Solutions Co.',
  heroHeading: 'Power Your Future with Solar Energy',
  heroSubheading: 'Switch to smarter, sustainable solar solutions that save money and preserve the planet.',
  ctaText: 'Get a Free Consultation',
  services: [
    {
      title: 'Solar Installation',
      description: 'Custom panels, rapid installation, and reliable performance for homes and businesses.',
      icon: 'assets/icon-install.svg',
      alt: 'Solar installation icon',
    },
    {
      title: 'Maintenance',
      description: 'Ongoing service plans that keep your solar system efficient year after year.',
      icon: 'assets/icon-maintenance.svg',
      alt: 'Maintenance icon',
    },
    {
      title: 'Consultation',
      description: 'Expert energy audits and planning to maximize savings and reduce waste.',
      icon: 'assets/icon-consult.svg',
      alt: 'Consultation icon',
    },
    {
      title: 'Cost Optimization',
      description: 'Smart financing and ROI analysis to help you invest in the right solar solution.',
      icon: 'assets/icon-optimization.svg',
      alt: 'Cost optimization icon',
    },
  ],
  features: [
    {
      title: 'Affordable Pricing',
      description: 'Flexible packages and transparent quotes with no hidden fees.',
      icon: 'A',
    },
    {
      title: 'Expert Engineers',
      description: 'Certified professionals designing every system with precision.',
      icon: 'E',
    },
    {
      title: 'Eco-Friendly Solutions',
      description: 'Sustainable products and efficient installations for long-term impact.',
      icon: '🌱',
    },
    {
      title: 'Fast Installation',
      description: 'Quick turnarounds that minimize disruption and deliver energy sooner.',
      icon: '⚡',
    },
  ],
  portfolio: [
    {
      title: 'Residential Project',
      src: 'assets/project-residential.svg',
      alt: 'Residential solar panels',
    },
    {
      title: 'Commercial Setup',
      src: 'assets/project-commercial.svg',
      alt: 'Commercial solar installation',
    },
    {
      title: 'Rooftop Upgrade',
      src: 'assets/project-rooftop.svg',
      alt: 'Rooftop solar panels',
    },
    {
      title: 'Energy Storage',
      src: 'assets/project-storage.svg',
      alt: 'Solar battery storage',
    },
  ],
  testimonials: [
    {
      quote: 'The installation process was smooth and the team answered every question with care.',
      name: 'Ananya Sharma',
      role: 'Homeowner',
    },
    {
      quote: 'Our commercial rooftop system is performing better than expected — excellent support.',
      name: 'Ravi Desai',
      role: 'Operations Manager',
    },
    {
      quote: 'Fast, friendly, and transparent. We highly recommend Solar Solutions Co. for any solar project.',
      name: 'Priya Singh',
      role: 'Small Business Owner',
    },
  ],
  contact: {
    name: 'Chetan Arvind Patil',
    email: 'pchetan908@gmail.com',
    phone: '9922288760',
  },
  quickLinks: [
    { label: 'Home', href: '#hero' },
    { label: 'Services', href: '#services' },
    { label: 'Portfolio', href: '#portfolio' },
    { label: 'Contact', href: '#contact' },
  ],
  socialLinks: [
    { label: 'LinkedIn', href: '#', icon: 'in' },
    { label: 'Instagram', href: '#', icon: 'ig' },
    { label: 'Twitter', href: '#', icon: 'tw' },
  ],
};

const state = {
  testimonialIndex: 0,
};

emailjs.init('_bY3pAXm19UaWIwkM');

function renderSite() {
  document.getElementById('brandName').textContent = siteConfig.businessName;
  document.getElementById('footerBrand').textContent = siteConfig.businessName;
  document.getElementById('footerBusiness').textContent = siteConfig.businessName;
  document.getElementById('footerYear').textContent = new Date().getFullYear();
  document.getElementById('heroHeading').textContent = siteConfig.heroHeading;
  document.getElementById('heroSubheading').textContent = siteConfig.heroSubheading;
  document.getElementById('heroCta').textContent = siteConfig.ctaText;

  renderServices();
  renderFeatures();
  renderPortfolio();
  renderTestimonials();
  renderFooterLinks();
  renderContactDetails();
}

function renderServices() {
  const grid = document.getElementById('servicesGrid');
  grid.innerHTML = siteConfig.services
    .map(
      (service, index) => `
      <article class="service-card reveal" data-delay="${150 + index * 90}">
        <span class="service-card-number">${index + 1}</span>
        <div class="service-icon">
          <img src="${service.icon}" alt="${service.alt}" width="36" height="36" />
        </div>
        <div>
          <h3>${service.title}</h3>
          <p>${service.description}</p>
          <a href="#contact" class="service-learn-more">Learn more</a>
        </div>
      </article>`
    )
    .join('');
}

function renderFeatures() {
  const list = document.getElementById('featureList');
  list.innerHTML = siteConfig.features
    .map(
      (feature) => `
      <article class="feature-item reveal" data-delay="170">
        <span>${feature.icon}</span>
        <div>
          <h3>${feature.title}</h3>
          <p>${feature.description}</p>
        </div>
      </article>`
    )
    .join('');
}

function renderPortfolio() {
  const grid = document.getElementById('portfolioGrid');
  grid.innerHTML = siteConfig.portfolio
    .map(
      (item, index) => `
      <div class="portfolio-card reveal" data-delay="${190 + index * 80}" data-title="${item.title}" data-src="${item.src}">
        <img src="${item.src}" alt="${item.alt}" />
        <div class="portfolio-overlay">
          <p>${item.title}</p>
        </div>
      </div>`
    )
    .join('');
}

function renderTestimonials() {
  const slider = document.getElementById('testimonialSlider');
  slider.innerHTML = siteConfig.testimonials
    .map(
      (testimonial) => `
      <article class="testimonial-card">
        <p>“${testimonial.quote}”</p>
        <div class="testimonial-author">
          <span class="author-avatar">${testimonial.name.charAt(0)}</span>
          <div class="author-meta">
            <h3>${testimonial.name}</h3>
            <span>${testimonial.role}</span>
          </div>
        </div>
      </article>`
    )
    .join('');
  updateTestimonialVisibility();
}

function renderFooterLinks() {
  const links = document.getElementById('footerLinks');
  links.innerHTML = siteConfig.quickLinks
    .map((item) => `<a href="${item.href}">${item.label}</a>`)
    .join('');

  const socials = document.getElementById('footerSocial');
  socials.innerHTML = siteConfig.socialLinks
    .map(
      (item) => `<a href="${item.href}" aria-label="${item.label}">${item.icon}</a>`
    )
    .join('');
}

function renderContactDetails() {
  document.getElementById('contactName').textContent = siteConfig.contact.name;
  const emailLink = document.getElementById('contactEmail');
  emailLink.textContent = siteConfig.contact.email;
  emailLink.href = `mailto:${siteConfig.contact.email}`;
  const phoneLink = document.getElementById('contactPhone');
  phoneLink.textContent = siteConfig.contact.phone;
  phoneLink.href = `tel:${siteConfig.contact.phone}`;
}

function updateTestimonialVisibility() {
  const cards = document.querySelectorAll('.testimonial-card');
  cards.forEach((card, index) => {
    card.style.display = index === state.testimonialIndex ? 'grid' : 'none';
  });
}

function initNavToggle() {
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('open');
  });
  document.querySelectorAll('.nav-menu a').forEach((link) => {
    link.addEventListener('click', () => navMenu.classList.remove('open'));
  });
  document.addEventListener('click', (e) => {
    if (!navToggle.contains(e.target) && !navMenu.contains(e.target)) {
      navMenu.classList.remove('open');
    }
  });
}

function initThemeToggle() {
  const themeToggle = document.getElementById('themeToggle');
  const currentTheme = localStorage.getItem('siteTheme') || 'light';
  setTheme(currentTheme);
  themeToggle.addEventListener('click', () => {
    const nextTheme = document.body.classList.contains('dark') ? 'light' : 'dark';
    setTheme(nextTheme);
  });
}

function setTheme(theme) {
  const themeToggle = document.getElementById('themeToggle');
  if (theme === 'light') {
    document.body.classList.remove('dark');
    themeToggle.textContent = '☀️';
  } else {
    document.body.classList.add('dark');
    themeToggle.textContent = '🌙';
  }
  localStorage.setItem('siteTheme', theme);
}

function initRevealAnimations() {
  const reveals = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const delay = Number(entry.target.dataset.delay) || 0;
        setTimeout(() => entry.target.classList.add('visible'), delay);
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.15 }
  );
  reveals.forEach((element) => observer.observe(element));
}

function initLightbox() {
  const lightbox = document.getElementById('lightbox');
  const lightboxImage = document.getElementById('lightboxImage');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const closeButton = document.getElementById('lightboxClose');

  document.getElementById('portfolioGrid').addEventListener('click', (event) => {
    const card = event.target.closest('.portfolio-card');
    if (!card) return;
    const src = card.dataset.src;
    const title = card.dataset.title;
    lightboxImage.src = src;
    lightboxImage.alt = title;
    lightboxCaption.textContent = title;
    lightbox.classList.add('active');
    lightbox.setAttribute('aria-hidden', 'false');
  });

  closeButton.addEventListener('click', () => {
    lightbox.classList.remove('active');
    lightbox.setAttribute('aria-hidden', 'true');
  });

  lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) {
      lightbox.classList.remove('active');
      lightbox.setAttribute('aria-hidden', 'true');
    }
  });
}

function initTestimonialSlider() {
  document.getElementById('prevTestimonial').addEventListener('click', () => {
    state.testimonialIndex = (state.testimonialIndex - 1 + siteConfig.testimonials.length) % siteConfig.testimonials.length;
    updateTestimonialVisibility();
  });

  document.getElementById('nextTestimonial').addEventListener('click', () => {
    state.testimonialIndex = (state.testimonialIndex + 1) % siteConfig.testimonials.length;
    updateTestimonialVisibility();
  });

  setInterval(() => {
    state.testimonialIndex = (state.testimonialIndex + 1) % siteConfig.testimonials.length;
    updateTestimonialVisibility();
  }, 7000);
}

function initStickyNavbar() {
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
    const hero = document.getElementById('hero');
    const offset = Math.min(window.scrollY / 3, 60);
    hero.style.backgroundPosition = `center ${offset}px`;
  });
}

function initForm() {
  const form = document.getElementById('contactForm');
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    const name = document.getElementById('formName').value.trim();
    const email = document.getElementById('formEmail').value.trim();
    const phone = document.getElementById('formPhone').value.trim();
    const message = document.getElementById('formMessage').value.trim();

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phonePattern = /^[0-9+\-() ]{7,20}$/;

    if (!name || !email || !phone || !message) {
      showFormStatus('Please fill in all fields.', 'error');
      return;
    }
    if (!emailPattern.test(email)) {
      showFormStatus('Please enter a valid email address.', 'error');
      return;
    }
    if (!phonePattern.test(phone)) {
      showFormStatus('Please enter a valid phone number.', 'error');
      return;
    }

    btn.textContent = 'Sending...';
    btn.disabled = true;

    try {
      await emailjs.send('service_iavtukn', 'template_6x81pos', {
        from_name: name,
        from_email: email,
        from_phone: phone,
        message: message,
        to_email: siteConfig.contact.email,
      });
      showFormStatus('Message sent! We will get back to you soon.', 'success');
      form.reset();
    } catch (err) {
      console.error('EmailJS send error:', err);
      showFormStatus('Failed to send. Please email us directly.', 'error');
    } finally {
      btn.textContent = 'Send Message';
      btn.disabled = false;
    }
  });
}

function showFormStatus(msg, type) {
  let el = document.getElementById('formStatus');
  if (!el) {
    el = document.createElement('p');
    el.id = 'formStatus';
    document.getElementById('contactForm').appendChild(el);
  }
  el.textContent = msg;
  el.style.cssText = `margin-top:0.75rem;font-size:0.9rem;color:${type === 'success' ? '#3a7d1e' : '#dc2626'};`;
  setTimeout(() => el.remove(), 5000);
}

function initActiveNavHighlight() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-menu a');
  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach((s) => {
      if (window.scrollY >= s.offsetTop - 120) current = s.id;
    });
    navLinks.forEach((a) => {
      a.classList.toggle('active', a.getAttribute('href') === '#' + current);
    });
  }, { passive: true });
}

window.addEventListener('DOMContentLoaded', () => {
  renderSite();
  initNavToggle();
  initThemeToggle();
  initRevealAnimations();
  initLightbox();
  initTestimonialSlider();
  initStickyNavbar();
  initActiveNavHighlight();
  initForm();
});
