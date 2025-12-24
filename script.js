/**
 * BeFit Gym - Vanilla JavaScript
 * All animations, interactions, and functionality
 */

// ========================================
// DOM Ready
// ========================================
document.addEventListener('DOMContentLoaded', function() {
  initMobileMenu();
  initParticles();
  initScrollAnimations();
  initReviewsSlider();
  initPricingToggle();
  initContactForm();
  initSmoothScroll();
  initHeaderScroll();
});

// ========================================
// Mobile Menu
// ========================================
function initMobileMenu() {
  const menuBtn = document.getElementById('mobile-menu-btn');
  const navMobile = document.getElementById('nav-mobile');
  
  if (!menuBtn || !navMobile) return;
  
  menuBtn.addEventListener('click', function() {
    this.classList.toggle('active');
    navMobile.classList.toggle('active');
  });
  
  // Close menu when clicking a link
  navMobile.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      menuBtn.classList.remove('active');
      navMobile.classList.remove('active');
    });
  });
}

// ========================================
// Particles
// ========================================
function initParticles() {
  const container = document.getElementById('particles');
  if (!container) return;
  
  const particleCount = 30;
  
  for (let i = 0; i < particleCount; i++) {
    createParticle(container);
  }
}

function createParticle(container) {
  const particle = document.createElement('div');
  particle.className = 'particle';
  
  const size = 2 + Math.random() * 4;
  const left = Math.random() * 100;
  const delay = Math.random() * 3;
  const duration = 4 + Math.random() * 3;
  
  particle.style.cssText = `
    width: ${size}px;
    height: ${size}px;
    left: ${left}%;
    bottom: 0;
    animation-delay: ${delay}s;
    animation-duration: ${duration}s;
  `;
  
  container.appendChild(particle);
  
  // Recreate particle after animation
  particle.addEventListener('animationend', () => {
    particle.remove();
    createParticle(container);
  });
}

// ========================================
// Scroll Animations (Intersection Observer)
// ========================================
function initScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('fade-in');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);
  
  // Observe elements
  const animatedElements = document.querySelectorAll(
    '.section-header, .service-card, .product-card, .stat-card, ' +
    '.pricing-card, .schedule-day, .info-card'
  );
  
  animatedElements.forEach((el, index) => {
    el.style.opacity = '0';
    el.style.animationDelay = `${index * 0.1}s`;
    observer.observe(el);
  });
}

// ========================================
// Reviews Slider
// ========================================
let currentReview = 0;
let reviewInterval;
const reviews = document.querySelectorAll('.review-card');
const totalReviews = reviews.length;

function initReviewsSlider() {
  if (totalReviews === 0) return;
  
  // Create dots
  const dotsContainer = document.getElementById('reviews-dots');
  if (dotsContainer) {
    for (let i = 0; i < totalReviews; i++) {
      const dot = document.createElement('button');
      dot.className = `review-dot${i === 0 ? ' active' : ''}`;
      dot.addEventListener('click', () => goToReview(i));
      dotsContainer.appendChild(dot);
    }
  }
  
  // Auto-slide
  startReviewAutoSlide();
  
  // Pause on hover
  const slider = document.getElementById('reviews-slider');
  if (slider) {
    slider.addEventListener('mouseenter', stopReviewAutoSlide);
    slider.addEventListener('mouseleave', startReviewAutoSlide);
  }
}

function startReviewAutoSlide() {
  reviewInterval = setInterval(nextReview, 5000);
}

function stopReviewAutoSlide() {
  clearInterval(reviewInterval);
}

function updateReviewSlider() {
  reviews.forEach((review, index) => {
    review.classList.toggle('active', index === currentReview);
  });
  
  // Update dots
  const dots = document.querySelectorAll('.review-dot');
  dots.forEach((dot, index) => {
    dot.classList.toggle('active', index === currentReview);
  });
  
  // Scroll to current review
  const slider = document.getElementById('reviews-slider');
  if (slider && reviews[currentReview]) {
    const scrollLeft = reviews[currentReview].offsetLeft - 
      (slider.clientWidth - reviews[currentReview].offsetWidth) / 2;
    slider.scrollTo({ left: scrollLeft, behavior: 'smooth' });
  }
}

function nextReview() {
  currentReview = (currentReview + 1) % totalReviews;
  updateReviewSlider();
}

function prevReview() {
  currentReview = (currentReview - 1 + totalReviews) % totalReviews;
  updateReviewSlider();
}

function goToReview(index) {
  currentReview = index;
  updateReviewSlider();
}

// ========================================
// Pricing Toggle
// ========================================
let isYearly = false;

function initPricingToggle() {
  // Set initial state
  updatePricing();
}

function togglePricing(period) {
  isYearly = period === 'yearly';
  
  // Update buttons
  document.getElementById('monthly-btn').classList.toggle('active', !isYearly);
  document.getElementById('yearly-btn').classList.toggle('active', isYearly);
  
  updatePricing();
}

function updatePricing() {
  const prices = document.querySelectorAll('.price');
  const periodTexts = document.querySelectorAll('.period-text');
  
  prices.forEach(price => {
    const monthlyPrice = price.dataset.monthly;
    const yearlyPrice = price.dataset.yearly;
    
    // Animate price change
    price.style.opacity = '0';
    price.style.transform = 'translateY(-20px)';
    
    setTimeout(() => {
      price.textContent = isYearly ? yearlyPrice : monthlyPrice;
      price.style.opacity = '1';
      price.style.transform = 'translateY(0)';
    }, 200);
  });
  
  periodTexts.forEach(text => {
    text.textContent = isYearly ? 'yr' : 'mo';
  });
}

// ========================================
// BMI Calculator
// ========================================
function calculateBMI() {
  const weight = parseFloat(document.getElementById('weight').value);
  const height = parseFloat(document.getElementById('height').value);
  const resultContainer = document.getElementById('bmi-result');
  
  if (isNaN(weight) || isNaN(height) || weight <= 0 || height <= 0) {
    resultContainer.innerHTML = `
      <p class="bmi-result-placeholder">Please enter valid weight and height</p>
    `;
    return;
  }
  
  const heightM = height / 100;
  const bmi = weight / (heightM * heightM);
  const rounded = bmi.toFixed(1);
  
  let category = '';
  let color = '';
  
  if (bmi < 18.5) {
    category = 'Underweight';
    color = 'hsl(217, 91%, 60%)';
  } else if (bmi < 25) {
    category = 'Normal weight';
    color = 'hsl(142, 71%, 45%)';
  } else if (bmi < 30) {
    category = 'Overweight';
    color = 'hsl(25, 95%, 53%)';
  } else {
    category = 'Obesity';
    color = 'hsl(0, 84.2%, 60.2%)';
  }
  
  // Calculate gauge position (15-40 range)
  let position = ((bmi - 15) / 25) * 100;
  position = Math.max(0, Math.min(100, position));
  
  resultContainer.innerHTML = `
    <p style="color: var(--muted-foreground); margin-bottom: 0.5rem;">Your BMI is</p>
    <p class="bmi-result-value" style="color: ${color};">${rounded}</p>
    <p class="bmi-result-category" style="color: ${color};">${category}</p>
    <div class="bmi-gauge">
      <div class="bmi-gauge-indicator" style="left: ${position}%;"></div>
    </div>
    <div class="bmi-gauge-labels">
      <span>15</span>
      <span>18.5</span>
      <span>25</span>
      <span>30</span>
      <span>40</span>
    </div>
  `;
}

// ========================================
// Contact Form
// ========================================
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;
  
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const formData = new FormData(this);
    const name = formData.get('name');
    const email = formData.get('email');
    const message = formData.get('message');
    
    if (!name || !email || !message) {
      showToast('Please fill in all required fields', 'error');
      return;
    }
    
    // Simulate form submission
    const submitBtn = this.querySelector('.contact-submit-btn');
    const originalText = submitBtn.innerHTML;
    
    submitBtn.innerHTML = `
      <div style="width: 1.25rem; height: 1.25rem; border: 2px solid currentColor; border-top-color: transparent; border-radius: 50%; animation: spin 1s linear infinite;"></div>
      Sending...
    `;
    submitBtn.disabled = true;
    
    // Add spin animation
    const style = document.createElement('style');
    style.textContent = '@keyframes spin { to { transform: rotate(360deg); } }';
    document.head.appendChild(style);
    
    setTimeout(() => {
      showToast('Message sent successfully!', 'success');
      this.reset();
      submitBtn.innerHTML = originalText;
      submitBtn.disabled = false;
    }, 2000);
  });
}

// ========================================
// Toast Notifications
// ========================================
function showToast(message, type = 'info') {
  // Remove existing toasts
  const existingToast = document.querySelector('.toast');
  if (existingToast) existingToast.remove();
  
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.style.cssText = `
    position: fixed;
    bottom: 2rem;
    right: 2rem;
    padding: 1rem 1.5rem;
    border-radius: 0.5rem;
    font-weight: 600;
    z-index: 9999;
    animation: slideInRight 0.3s ease-out;
    ${type === 'success' ? 'background: hsl(142, 71%, 45%); color: white;' : ''}
    ${type === 'error' ? 'background: hsl(0, 84.2%, 60.2%); color: white;' : ''}
    ${type === 'info' ? 'background: hsl(72, 100%, 50%); color: hsl(222, 30%, 14%);' : ''}
  `;
  toast.textContent = message;
  
  document.body.appendChild(toast);
  
  setTimeout(() => {
    toast.style.animation = 'slideOutRight 0.3s ease-out forwards';
    setTimeout(() => toast.remove(), 300);
  }, 3000);
  
  // Add slideOut animation
  const style = document.createElement('style');
  style.textContent = `
    @keyframes slideOutRight {
      to { transform: translateX(100%); opacity: 0; }
    }
  `;
  document.head.appendChild(style);
}

// ========================================
// Smooth Scroll
// ========================================
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href === '#') return;
      
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
}

// ========================================
// Header Scroll Effect
// ========================================
function initHeaderScroll() {
  const header = document.getElementById('header');
  if (!header) return;
  
  let lastScroll = 0;
  
  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
      header.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.5)';
    } else {
      header.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.3)';
    }
    
    lastScroll = currentScroll;
  });
}

// ========================================
// Newsletter Subscription
// ========================================
document.addEventListener('DOMContentLoaded', function() {
  const newsletterBtn = document.querySelector('.newsletter-btn');
  const newsletterInput = document.querySelector('.newsletter-input');
  
  if (newsletterBtn && newsletterInput) {
    newsletterBtn.addEventListener('click', function() {
      const email = newsletterInput.value.trim();
      
      if (!email) {
        showToast('Please enter your email', 'error');
        return;
      }
      
      if (!isValidEmail(email)) {
        showToast('Please enter a valid email', 'error');
        return;
      }
      
      // Simulate subscription
      showToast('Subscribed successfully!', 'success');
      newsletterInput.value = '';
    });
  }
});

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// ========================================
// Add to Cart (Demo)
// ========================================
document.addEventListener('DOMContentLoaded', function() {
  document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      const productName = this.closest('.product-card').querySelector('h3').textContent;
      showToast(`${productName} added to cart!`, 'success');
      
      // Button animation
      this.style.transform = 'scale(0.95)';
      setTimeout(() => {
        this.style.transform = 'scale(1)';
      }, 150);
    });
  });
});

// ========================================
// Hover Effects Enhancement
// ========================================
document.addEventListener('DOMContentLoaded', function() {
  // Service cards hover
  document.querySelectorAll('.service-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
      this.style.transform = 'translateY(-10px) scale(1.02)';
    });
    card.addEventListener('mouseleave', function() {
      this.style.transform = '';
    });
  });
  
  // Product cards hover
  document.querySelectorAll('.product-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
      const img = this.querySelector('.product-image img');
      if (img) {
        img.style.transform = 'scale(1.15) rotate(5deg)';
      }
    });
    card.addEventListener('mouseleave', function() {
      const img = this.querySelector('.product-image img');
      if (img) {
        img.style.transform = '';
      }
    });
  });
  
  // Stat cards hover
  document.querySelectorAll('.stat-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
      this.style.transform = 'scale(1.05) translateY(-5px)';
      this.style.boxShadow = '0 0 25px hsla(72, 100%, 50%, 0.3)';
    });
    card.addEventListener('mouseleave', function() {
      this.style.transform = '';
      this.style.boxShadow = '';
    });
  });
});

// ========================================
// Schedule Hover Effects
// ========================================
document.addEventListener('DOMContentLoaded', function() {
  document.querySelectorAll('.schedule-workouts p').forEach(workout => {
    workout.addEventListener('mouseenter', function() {
      this.style.background = 'var(--primary)';
      this.style.color = 'var(--primary-foreground)';
    });
    workout.addEventListener('mouseleave', function() {
      this.style.background = '';
      this.style.color = '';
    });
  });
});