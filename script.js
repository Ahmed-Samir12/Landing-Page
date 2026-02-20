lucide.createIcons();

/* Image Slider - Changes every 2 seconds */
let currentSlide = 0;
const slides = document.querySelectorAll('.slider-image');
const dots = document.querySelectorAll('.dot');
const totalSlides = slides.length;

function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.classList.remove('active');
    if (i === index) {
      slide.classList.add('active');
    }
  });
  dots.forEach((dot) => dot.classList.remove('active'));

  // Add active class to current slide and dot
  slides[index].classList.add('active');
  dots[index].classList.add('active');
}

function nextSlide() {
  currentSlide = (currentSlide + 1) % totalSlides;
  showSlide(currentSlide);
}

// Auto-play slider every 4 seconds
setInterval(nextSlide, 4000);

// Manual dot navigation
dots.forEach((dot) => {
  dot.addEventListener('click', function () {
    currentSlide = parseInt(this.getAttribute('data-slide'));
    showSlide(currentSlide);
  });
});

/* mobile menu toggle */
const menuBtn = document.getElementById('menuBtn');
const mobileMenu = document.getElementById('mobileMenu');

menuBtn.onclick = () => {
  mobileMenu.classList.toggle('show');
};

// Close mobile menu when clicking on a link
const mobileLinks = mobileMenu.querySelectorAll('a');
mobileLinks.forEach((link) => {
  link.onclick = () => {
    mobileMenu.classList.remove('show');
  };
});

/* dark mode smooth toggle */
const darkToggle = document.getElementById('darkToggle');
const html = document.documentElement;

// Check for saved theme preference or default to light mode
const currentTheme = localStorage.getItem('theme') || 'light';
if (currentTheme === 'dark') {
  html.classList.add('dark');
}

darkToggle.onclick = () => {
  html.classList.toggle('dark');
  const theme = html.classList.contains('dark') ? 'dark' : 'light';
  localStorage.setItem('theme', theme);
};

/* reveal on scroll */
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
      }
    });
  },
  {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px',
  },
);

document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

/* Update lucide icons when theme changes */
const themeObserver = new MutationObserver(() => {
  lucide.createIcons();
});

themeObserver.observe(html, {
  attributes: true,
  attributeFilter: ['class'],
});

/* ========== LOADING SCREEN ========== */
window.addEventListener('load', function () {
  const loadingScreen = document.getElementById('loadingScreen');
  const loadingProgress = document.getElementById('loadingProgress');

  if (loadingScreen && loadingProgress) {
    // Simulate loading progress
    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.random() * 30;
      if (progress > 100) progress = 100;
      loadingProgress.style.width = progress + '%';

      if (progress === 100) {
        clearInterval(interval);
        setTimeout(() => {
          loadingScreen.style.opacity = '0';
          loadingScreen.style.transition = 'opacity 0.5s ease';
          setTimeout(() => {
            loadingScreen.style.display = 'none';
          }, 500);
        }, 300);
      }
    }, 100);
  }
});

/* ========== SCROLL TO TOP BUTTON ========== */
const scrollToTopBtn = document.getElementById('scrollToTop');

if (scrollToTopBtn) {
  window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
      scrollToTopBtn.classList.remove('opacity-0', 'pointer-events-none');
      scrollToTopBtn.classList.add('opacity-100');
    } else {
      scrollToTopBtn.classList.add('opacity-0', 'pointer-events-none');
      scrollToTopBtn.classList.remove('opacity-100');
    }
  });

  scrollToTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  });
}

/* ========== FAQ ACCORDION ========== */
const faqQuestions = document.querySelectorAll('.faq-question');

faqQuestions.forEach((question) => {
  question.addEventListener('click', () => {
    const faqItem = question.parentElement;
    const answer = faqItem.querySelector('.faq-answer');
    const icon = question.querySelector('[data-lucide="chevron-down"]');

    // Close all other FAQs
    document.querySelectorAll('.faq-item').forEach((item) => {
      if (item !== faqItem) {
        item.querySelector('.faq-answer').style.maxHeight = '0';
        item.querySelector('[data-lucide="chevron-down"]').style.transform =
          'rotate(0deg)';
      }
    });

    // Toggle current FAQ
    if (answer.style.maxHeight && answer.style.maxHeight !== '0px') {
      answer.style.maxHeight = '0';
      icon.style.transform = 'rotate(0deg)';
    } else {
      answer.style.maxHeight = answer.scrollHeight + 'px';
      icon.style.transform = 'rotate(180deg)';
    }
  });
});

/* ========== COUNTER ANIMATION ========== */
const counters = document.querySelectorAll('.counter');
let counterAnimated = false;

const animateCounters = () => {
  counters.forEach((counter) => {
    const target = parseInt(counter.getAttribute('data-target'));
    const duration = 2000;
    const increment = target / (duration / 16);
    let current = 0;

    const updateCounter = () => {
      current += increment;
      if (current < target) {
        counter.textContent = Math.floor(current);
        requestAnimationFrame(updateCounter);
      } else {
        counter.textContent = target + (target === 100 ? '%' : '+');
      }
    };

    updateCounter();
  });
};

// Add counter animation to reveal observer
const originalObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');

        // Trigger counter animation when stats section is visible
        if (entry.target.querySelector('.counter') && !counterAnimated) {
          counterAnimated = true;
          animateCounters();
        }
      }
    });
  },
  {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px',
  },
);

document
  .querySelectorAll('.reveal')
  .forEach((el) => originalObserver.observe(el));

// Reinitialize icons for FAQ
setTimeout(() => lucide.createIcons(), 100);
