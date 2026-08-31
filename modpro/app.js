/* Memora Events - Main Application JS */

const API_BASE = 'http://localhost:4000';

// Global Toast Notification Function
function showToast(message, type = 'success') {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const icons = {
    success: 'fa-check-circle',
    error: 'fa-exclamation-circle',
    info: 'fa-info-circle'
  };

  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<i class="fas ${icons[type] || icons.info}"></i><span>${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(120%)';
    setTimeout(() => toast.remove(), 300);
  }, 4000);
}

// Navigation & Theme Toggler
document.addEventListener('DOMContentLoaded', () => {
  const menu = document.querySelector("#menu-bars");
  const navbar = document.querySelector(".navbar");

  if (menu && navbar) {
    menu.onclick = () => {
      menu.classList.toggle("fa-times");
      navbar.classList.toggle("active");
    };
  }

  const themeToggler = document.querySelector(".theme-toggler");
  const toggleBtn = document.querySelector(".toggle-btn");

  if (toggleBtn && themeToggler) {
    toggleBtn.onclick = () => {
      themeToggler.classList.toggle("active");
    };
  }

  window.addEventListener('scroll', () => {
    if (menu) menu.classList.remove("fa-times");
    if (navbar) navbar.classList.remove("active");
    if (themeToggler) themeToggler.classList.remove("active");
  });

  document.querySelectorAll(".theme-toggler .theme-btn").forEach((btn) => {
    btn.onclick = () => {
      let color = btn.style.background;
      document.querySelector(":root").style.setProperty("--theme-color", color);
      localStorage.setItem('memora_theme_color', color);
    };
  });

  // Restore saved theme color
  const savedColor = localStorage.getItem('memora_theme_color');
  if (savedColor) {
    document.querySelector(":root").style.setProperty("--theme-color", savedColor);
  }

  // Initialize Swipers safely
  if (document.querySelector(".home-slider") && typeof Swiper !== 'undefined') {
    new Swiper(".home-slider", {
      effect: "coverflow",
      grabCursor: true,
      centeredSlides: true,
      slidesPerView: "auto",
      coverflowEffect: {
        rotate: 0,
        stretch: 0,
        depth: 100,
        modifier: 2,
        slideShadows: true,
      },
      loop: true,
      autoplay: {
        delay: 3000,
        disableOnInteraction: false,
      },
    });
  }

  if (document.querySelector(".review-slider") && typeof Swiper !== 'undefined') {
    new Swiper(".review-slider", {
      slidesPerView: 1,
      grabCursor: true,
      loop: true,
      spaceBetween: 10,
      breakpoints: {
        0: { slidesPerView: 1 },
        700: { slidesPerView: 2 },
        1050: { slidesPerView: 3 },
      },
      autoplay: {
        delay: 5000,
        disableOnInteraction: false,
      },
    });
  }
});



