// ===== Stars Background =====
function createStars() {
  const container = document.getElementById('stars-container');
  const starSymbols = ['\u2726', '\u2727'];
  const count = 50;

  for (let i = 0; i < count; i++) {
    const star = document.createElement('span');
    star.className = 'bg-star';
    star.textContent = starSymbols[Math.floor(Math.random() * starSymbols.length)];

    star.style.left = Math.random() * 100 + '%';
    star.style.top = Math.random() * 100 + '%';
    star.style.setProperty('--size', (Math.random() * 14 + 8) + 'px');
    star.style.setProperty('--duration', (Math.random() * 4 + 3) + 's');
    star.style.animationDelay = (Math.random() * 5) + 's';

    container.appendChild(star);
  }
}

createStars();

// ===== Navbar Scroll Effect =====
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// ===== Mobile Menu =====
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navLinks.classList.toggle('open');
});

// Close mobile menu when a link is clicked
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navLinks.classList.remove('open');
  });
});

// ===== Active Nav Link on Scroll =====
const sections = document.querySelectorAll('section[id]');
const navLinksAll = navLinks.querySelectorAll('a');

function updateActiveLink() {
  const scrollY = window.scrollY + 120;

  sections.forEach(section => {
    const top = section.offsetTop;
    const height = section.offsetHeight;
    const id = section.getAttribute('id');

    if (scrollY >= top && scrollY < top + height) {
      navLinksAll.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + id) {
          link.classList.add('active');
        }
      });
    }
  });
}

window.addEventListener('scroll', updateActiveLink);
updateActiveLink();

// ===== Reviews Slider =====
const track = document.getElementById('reviewsTrack');
const cards = track.querySelectorAll('.review-card');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const dotsContainer = document.getElementById('sliderDots');

let currentIndex = 0;
const totalCards = cards.length;

// Create dots
for (let i = 0; i < totalCards; i++) {
  const dot = document.createElement('div');
  dot.className = 'dot' + (i === 0 ? ' active' : '');
  dot.addEventListener('click', () => goToSlide(i));
  dotsContainer.appendChild(dot);
}

const dots = dotsContainer.querySelectorAll('.dot');

function goToSlide(index) {
  currentIndex = index;
  track.style.transform = 'translateX(-' + (currentIndex * 100) + '%)';
  dots.forEach((d, i) => {
    d.classList.toggle('active', i === currentIndex);
  });
}

prevBtn.addEventListener('click', () => {
  currentIndex = (currentIndex - 1 + totalCards) % totalCards;
  goToSlide(currentIndex);
});

nextBtn.addEventListener('click', () => {
  currentIndex = (currentIndex + 1) % totalCards;
  goToSlide(currentIndex);
});

// Auto-slide every 5 seconds
let autoSlide = setInterval(() => {
  currentIndex = (currentIndex + 1) % totalCards;
  goToSlide(currentIndex);
}, 5000);

// Pause on hover
const sliderWrapper = document.querySelector('.reviews-slider');
sliderWrapper.addEventListener('mouseenter', () => clearInterval(autoSlide));
sliderWrapper.addEventListener('mouseleave', () => {
  autoSlide = setInterval(() => {
    currentIndex = (currentIndex + 1) % totalCards;
    goToSlide(currentIndex);
  }, 5000);
});

// ===== Scroll Animations =====
const fadeElements = document.querySelectorAll('.hero-content, .hero-image, .about-content, .skill-card, .project-card, .review-card, .contact-content');

fadeElements.forEach(el => el.classList.add('fade-in'));

const observerOptions = {
  threshold: 0.15,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

fadeElements.forEach(el => observer.observe(el));

// ===== Contact Form =====
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const emailInput = document.getElementById('emailInput');
  const emailError = document.getElementById('emailError');
  const formStatus = document.getElementById('formStatus');
  const email = emailInput.value.trim();

  // Validate email: must be from a real provider
  const allowedDomains = [
    'gmail.com', 'yahoo.com', 'yahoo.co.id', 'outlook.com', 'hotmail.com',
    'icloud.com', 'live.com', 'aol.com', 'mail.com', 'protonmail.com',
    'zoho.com', 'yandex.com', 'gmx.com', 'inbox.com',
    'student.', 'ac.id', 'edu', 'sch.id', 'co.id', 'or.id'
  ];

  const emailDomain = email.split('@')[1] ? email.split('@')[1].toLowerCase() : '';
  const isAllowed = allowedDomains.some(d => emailDomain.endsWith(d));

  if (!isAllowed) {
    emailError.style.display = 'block';
    emailInput.classList.add('input-error');
    return;
  } else {
    emailError.style.display = 'none';
    emailInput.classList.remove('input-error');
  }

  const btn = contactForm.querySelector('button[type="submit"]');
  const originalText = btn.innerHTML;

  btn.innerHTML = 'Sending... \u2726';
  btn.disabled = true;

  // Submit to Netlify via AJAX
  const formData = new FormData(contactForm);

  fetch('/', {
    method: 'POST',
    body: formData
  })
  .then(response => {
    if (response.ok) {
      formStatus.textContent = '\u2726 Pesan berhasil terkirim! Terima kasih.';
      formStatus.className = 'form-status form-success';
      contactForm.reset();
    } else {
      formStatus.textContent = '\u2726 Gagal mengirim. Coba lagi ya!';
      formStatus.className = 'form-status form-error';
    }
  })
  .catch(() => {
    formStatus.textContent = '\u2726 Gagal mengirim. Coba lagi ya!';
    formStatus.className = 'form-status form-error';
  })
  .finally(() => {
    btn.innerHTML = originalText;
    btn.disabled = false;
    setTimeout(() => {
      formStatus.textContent = '';
      formStatus.className = 'form-status';
    }, 5000);
  });
});

// ===== Smooth scroll for all anchor links =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});
