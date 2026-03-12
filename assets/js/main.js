// Initialize AOS
AOS.init({
  duration: 900,
  once: true,
  offset: 80,
});

// Navbar scroll effect
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// Smooth scroll for nav links
document.querySelectorAll('a.nav-link, .back-to-top, .enroll-btn, .cta-btn').forEach(link => {
  link.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href && href.startsWith('#')) {
      e.preventDefault();
      document.querySelector(href).scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// Back to top button show/hide
const backToTop = document.querySelector('.back-to-top');
window.addEventListener('scroll', () => {
  if (window.scrollY > 400) {
    backToTop.style.display = 'flex';
    backToTop.classList.add('show');
  } else {
    backToTop.classList.remove('show');
    setTimeout(() => {
      if (window.scrollY <= 400) {
        backToTop.style.display = 'none';
      }
    }, 300);
  }
});

// Animated Counters
function animateCounter(el, target) {
  let count = 0;
  const speed = 30;
  const increment = Math.ceil(target / speed);
  function update() {
    count += increment;
    if (count > target) count = target;
    el.textContent = count + (target > 100 ? '+' : '');
    if (count < target) setTimeout(update, 20);
  }
  update();
}
let countersStarted = false;
window.addEventListener('scroll', () => {
  const counters = document.querySelectorAll('.counter');
  const achievements = document.getElementById('achievements');
  if (!countersStarted && achievements.getBoundingClientRect().top < window.innerHeight) {
    counters.forEach(counter => {
      animateCounter(counter, parseInt(counter.getAttribute('data-count')));
    });
    countersStarted = true;
  }
});

// Contact Form Validation
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', function (e) {
    e.preventDefault();
    let valid = true;
    this.querySelectorAll('input, textarea').forEach(input => {
      if (!input.checkValidity()) {
        input.classList.add('is-invalid');
        valid = false;
      } else {
        input.classList.remove('is-invalid');
      }
    });
    if (valid) {
      document.getElementById('formMsg').innerHTML = '<span class="text-success">Thank you! Your message has been sent.</span>';
      this.reset();
    } else {
      document.getElementById('formMsg').innerHTML = '<span class="text-danger">Please fill all required fields correctly.</span>';
    }
  });
}

// Highlight active nav link on scroll
window.addEventListener('scroll', () => {
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.nav-link');
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === '#' + current) {
      link.classList.add('active');
    }
  });
});

// Add particle effect to hero section
function createParticles() {
  const heroSection = document.querySelector('.hero-section');
  if (!heroSection) return;

  const particlesContainer = document.createElement('div');
  particlesContainer.className = 'hero-particles';

  for (let i = 0; i < 20; i++) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.style.left = Math.random() * 100 + '%';
    particle.style.width = Math.random() * 10 + 5 + 'px';
    particle.style.height = particle.style.width;
    particle.style.animationDelay = Math.random() * 5 + 's';
    particle.style.animationDuration = Math.random() * 10 + 10 + 's';
    particlesContainer.appendChild(particle);
  }

  heroSection.insertBefore(particlesContainer, heroSection.firstChild);
}

createParticles();

// Add tilt effect to cards
function initTiltEffect() {
  const cards = document.querySelectorAll('.course-card, .why-card, .counter-card');

  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = (y - centerY) / 10;
      const rotateY = (centerX - x) / 10;

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
    });
  });
}

initTiltEffect();

// Parallax effect for sections
function initParallax() {
  const parallaxElements = document.querySelectorAll('.floating-shape, .particle');

  window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;

    parallaxElements.forEach((el, index) => {
      const speed = 0.05 + (index * 0.02);
      el.style.transform = `translateY(${scrolled * speed}px)`;
    });
  });
}

initParallax();

// Intersection Observer for reveal on scroll
function initScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, {
    threshold: 0.1
  });

  document.querySelectorAll('.course-card, .why-card, .counter-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'all 0.6s ease-out';
    observer.observe(el);
  });
}

initScrollReveal();

// Enhanced smooth scroll with offset
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href && href.startsWith('#') && href !== '#') {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        const offsetTop = target.offsetTop - 80;
        window.scrollTo({
          top: offsetTop,
          behavior: 'smooth'
        });
      }
    }
  });
});

// Add loading animation
window.addEventListener('load', () => {
  document.body.classList.add('loaded');

  // Trigger initial animations
  setTimeout(() => {
    const heroContent = document.querySelector('#hero .container');
    if (heroContent) {
      heroContent.style.opacity = '1';
      heroContent.style.transform = 'translateY(0)';
    }
  }, 100);
});

// Initialize hero content with hidden state for fade-in
document.addEventListener('DOMContentLoaded', () => {
  const heroContent = document.querySelector('#hero .container');
  if (heroContent) {
    heroContent.style.opacity = '0';
    heroContent.style.transform = 'translateY(30px)';
    heroContent.style.transition = 'all 0.8s ease-out';
  }
});

// Ripple effect for buttons
document.querySelectorAll('.btn, .enroll-btn').forEach(button => {
  button.addEventListener('click', function (e) {
    const ripple = document.createElement('span');
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;

    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    ripple.classList.add('ripple');

    button.appendChild(ripple);

    setTimeout(() => ripple.remove(), 600);
  });
});

// Add CSS for ripple effect dynamically
const style = document.createElement('style');
style.textContent = `
  .btn, .enroll-btn {
    position: relative;
    overflow: hidden;
  }
  
  .ripple {
    position: absolute;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.6);
    transform: scale(0);
    animation: ripple-effect 0.6s ease-out;
    pointer-events: none;
  }
  
  @keyframes ripple-effect {
    to {
      transform: scale(4);
      opacity: 0;
    }
  }
`;
document.head.appendChild(style);