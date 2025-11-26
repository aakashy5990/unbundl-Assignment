// ===== NAVBAR TOGGLE (Mobile Menu) =====
const navbarToggle = document.getElementById("navbarToggle");
const navMenu = document.getElementById("navMenu");

if (navbarToggle && navMenu) {
  navbarToggle.addEventListener("click", function () {
    navMenu.classList.toggle("active");
    const isExpanded = navMenu.classList.contains("active");
    navbarToggle.setAttribute("aria-expanded", isExpanded);
    navbarToggle.classList.toggle("active");
  });

  // Close menu when clicking outside
  document.addEventListener("click", function (e) {
    if (!e.target.closest(".navbar")) {
      navMenu.classList.remove("active");
      navbarToggle.classList.remove("active");
      navbarToggle.setAttribute("aria-expanded", "false");
    }
  });

  // Close menu when a button is clicked
  document.querySelectorAll(".header-buttons .btn").forEach((btn) => {
    btn.addEventListener("click", function () {
      navMenu.classList.remove("active");
      navbarToggle.classList.remove("active");
      navbarToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// ===== SMOOTH SCROLL EFFECT =====
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});

// ===== SCROLL REVEAL EFFECT =====
const revealElements = document.querySelectorAll(
  "section, article, .treatment-card, .smile-card, .choose-item"
);
const revealOptions = {
  threshold: 0.15,
  rootMargin: "0px 0px -100px 0px",
};

const revealOnScroll = new IntersectionObserver(function (entries, observer) {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
      observer.unobserve(entry.target);
    }
  });
}, revealOptions);

revealElements.forEach((element) => {
  element.style.opacity = "0";
  element.style.transform = "translateY(20px)";
  element.style.transition = "opacity 0.6s ease-out, transform 0.6s ease-out";
  revealOnScroll.observe(element);
});

// FAQ toggle functionality
document.querySelectorAll(".faq-question").forEach(function (question) {
  question.addEventListener("click", function (e) {
    e.stopPropagation();
    const faqItem = this.closest(".faq-item");
    const isActive = faqItem.classList.contains("active");

    // Close all other FAQ items
    document.querySelectorAll(".faq-item.active").forEach(function (item) {
      if (item !== faqItem) {
        item.classList.remove("active");
      }
    });

    // Toggle current item
    faqItem.classList.toggle("active");
  });
});

// Close FAQ when clicking anywhere else
document.addEventListener("click", function (e) {
  if (!e.target.closest(".faq-item")) {
    document.querySelectorAll(".faq-item.active").forEach(function (item) {
      item.classList.remove("active");
    });
  }
});

// Generate random captcha for a given display element id
function generateCaptcha(displayId) {
  const num = Math.floor(1000 + Math.random() * 9000);
  const el = document.getElementById(displayId);
  if (el) el.textContent = num;
  return num;
}

// Hero consultation form handling
const consultationForm = document.getElementById("consultationForm");
if (consultationForm) {
  consultationForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const entered = (this.querySelector(".captcha-input") || {}).value;
    const expected = document.getElementById("captchaDisplay")?.textContent;
    if (expected && String(entered).trim() !== String(expected).trim()) {
      alert("Invalid captcha. Please enter the correct number.");
      return;
    }
    alert("Thank you for your interest! We will contact you shortly.");
    this.reset();
    if (document.getElementById("captchaDisplay"))
      generateCaptcha("captchaDisplay");
  });
}

// Appointment form handling
const appointmentForm = document.getElementById("appointmentForm");
if (appointmentForm) {
  appointmentForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const entered = (this.querySelector(".appt-captcha-input") || {}).value;
    const display =
      this.querySelector(".appt-captcha-display") ||
      document.getElementById("apptCaptchaDisplay");
    const expected = display?.textContent;
    if (expected && String(entered).trim() !== String(expected).trim()) {
      alert("Invalid captcha. Please enter the correct number.");
      return;
    }
    alert(
      "Thank you! Your appointment request has been received. We will call you soon."
    );
    this.reset();
    if (display && display.id) generateCaptcha(display.id);
  });
}

// Initialize captcha displays
if (document.getElementById("captchaDisplay"))
  generateCaptcha("captchaDisplay");
const apptDisplay = document.getElementById("apptCaptchaDisplay");
if (apptDisplay) generateCaptcha("apptCaptchaDisplay");

// Why Choose Clove Dental - Toggle expand/collapse (only one open at a time)
document.querySelectorAll(".choose-item .plus").forEach(function (plusBtn) {
  plusBtn.addEventListener("click", function (e) {
    e.stopPropagation();
    const item = this.closest(".choose-item");

    // Close all other items
    document
      .querySelectorAll(".choose-item.active")
      .forEach(function (activeItem) {
        if (activeItem !== item) {
          activeItem.classList.remove("active");
          activeItem.querySelector(".plus").textContent = "+";
        }
      });

    // Toggle current item
    item.classList.toggle("active");
    this.textContent = item.classList.contains("active") ? "−" : "+";
  });
});

// Close expanded item when clicking anywhere else
document.addEventListener("click", function (e) {
  if (!e.target.closest(".choose-item")) {
    document
      .querySelectorAll(".choose-item.active")
      .forEach(function (activeItem) {
        activeItem.classList.remove("active");
        activeItem.querySelector(".plus").textContent = "+";
      });
  }
});
