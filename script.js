/* =============================================================
   Global Medical Dietetics Care — script.js
   Handles: loading screen, smooth scroll, navbar, dark/light toggle,
   fade-in on scroll, parallax, mobile menu, form handling
   ============================================================= */

document.addEventListener("DOMContentLoaded", () => {
  /* ----- ELEMENT REFERENCES ----- */
  const loader = document.getElementById("loader");
  const navbar = document.getElementById("navbar");
  const navMenu = document.getElementById("nav-menu");
  const menuToggle = document.getElementById("menu-toggle");
  const themeToggle = document.getElementById("theme-toggle");
  const navLinks = document.querySelectorAll(".nav-link");
  const fadeEls = document.querySelectorAll(".fade-in");
  const parallaxBg = document.querySelector(".hero-bg-parallax");
  const form = document.getElementById("appointment-form");
  const formFeedback = document.getElementById("form-feedback");
  const sections = document.querySelectorAll(".section, .footer");

  /* =============================
     1. LOADING SCREEN
     ============================= */
  window.addEventListener("load", () => {
    setTimeout(() => {
      loader.classList.add("hidden");
    }, 1200);
  });

  /* =============================
     2. NAVBAR — SCROLL STATE
     ============================= */
  const handleNavScroll = () => {
    if (window.scrollY > 60) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  };

  window.addEventListener("scroll", handleNavScroll, { passive: true });

  /* =============================
     3. ACTIVE NAV LINK ON SCROLL
     ============================= */
  const observerOptions = {
    root: null,
    rootMargin: "-50% 0px -50% 0px",
    threshold: 0,
  };

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach((link) => {
          link.classList.toggle(
            "active",
            link.getAttribute("href") === `#${id}`
          );
        });
      }
    });
  }, observerOptions);

  sections.forEach((sec) => {
    if (sec.id) sectionObserver.observe(sec);
  });

  /* =============================
     4. FADE-IN ON SCROLL
     ============================= */
  const fadeObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          fadeObserver.unobserve(entry.target); // animate only once
        }
      });
    },
    {
      root: null,
      rootMargin: "0px 0px -60px 0px",
      threshold: 0.15,
    }
  );

  fadeEls.forEach((el) => fadeObserver.observe(el));

  /* =============================
     5. PARALLAX ON HERO
     ============================= */
  if (parallaxBg) {
    window.addEventListener(
      "scroll",
      () => {
        const speed = parseFloat(parallaxBg.dataset.parallax) || 0.3;
        const offset = window.scrollY * speed;
        parallaxBg.style.transform = `translateY(${offset}px)`;
      },
      { passive: true }
    );
  }

  /* =============================
     6. DARK / LIGHT TOGGLE
     ============================= */
  const savedTheme = localStorage.getItem("gmdc-theme");
  if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
    themeToggle.innerHTML = '<i class="fa-solid fa-sun"></i>';
  }

  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
    const isDark = document.body.classList.contains("dark-mode");
    themeToggle.innerHTML = isDark
      ? '<i class="fa-solid fa-sun"></i>'
      : '<i class="fa-solid fa-moon"></i>';
    localStorage.setItem("gmdc-theme", isDark ? "dark" : "light");
  });

  /* =============================
     7. MOBILE MENU
     ============================= */
  menuToggle.addEventListener("click", () => {
    menuToggle.classList.toggle("open");
    navMenu.classList.toggle("open");
  });

  // Close menu when a link is clicked
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      menuToggle.classList.remove("open");
      navMenu.classList.remove("open");
    });
  });

  /* =============================
     8. SMOOTH SCROLL (fallback)
     ============================= */
  navLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      const href = link.getAttribute("href");
      if (href && href.startsWith("#")) {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          const offset = 70; // navbar height
          const top =
            target.getBoundingClientRect().top + window.scrollY - offset;
          window.scrollTo({ top, behavior: "smooth" });
        }
      }
    });
  });

  /* =============================
     9. APPOINTMENT FORM
     ============================= */
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();

      // Simple validation
      const name = form.querySelector("#form-name").value.trim();
      const email = form.querySelector("#form-email").value.trim();
      const location = form.querySelector("#form-location").value;
      const condition = form.querySelector("#form-condition").value.trim();

      if (!name || !email || !location || !condition) {
        formFeedback.textContent = "Please fill in all required fields.";
        formFeedback.className = "form-feedback error";
        return;
      }

      // Email pattern check
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(email)) {
        formFeedback.textContent = "Please enter a valid email address.";
        formFeedback.className = "form-feedback error";
        return;
      }

      // Simulate submission
      formFeedback.textContent =
        "Thank you! Your appointment request has been submitted. We will contact you shortly.";
      formFeedback.className = "form-feedback success";
      form.reset();

      // Clear message after a delay
      setTimeout(() => {
        formFeedback.textContent = "";
        formFeedback.className = "form-feedback";
      }, 6000);
    });
  }
});
