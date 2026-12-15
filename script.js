document.addEventListener("DOMContentLoaded", () => {
  // 1. Dynamic Typing Effect for Hero Roles
  const roles = [
    "Cloud & DevOps Engineer",
    "Kubernetes & CI/CD Practitioner",
    "Python & Linux Automation Enthusiast"
  ];
  const typedRoleEl = document.getElementById("typed-role");
  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function typeEffect() {
    const currentRole = roles[roleIndex];
    if (isDeleting) {
      typedRoleEl.textContent = currentRole.substring(0, charIndex - 1);
      charIndex--;
    } else {
      typedRoleEl.textContent = currentRole.substring(0, charIndex + 1);
      charIndex++;
    }

    let delay = isDeleting ? 45 : 85;

    if (!isDeleting && charIndex === currentRole.length) {
      delay = 1800;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      delay = 400;
    }

    setTimeout(typeEffect, delay);
  }

  typeEffect();

  // 2. Mobile Navigation Toggle
  const menuToggle = document.getElementById("menu-toggle");
  const navLinks = document.querySelector(".nav-links");

  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("show");
  });

  document.querySelectorAll(".nav-links a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("show");
    });
  });

  // 3. Active Navigation Highlight on Scroll
  const sections = document.querySelectorAll("section");
  const navItems = document.querySelectorAll(".nav-links a");

  window.addEventListener("scroll", () => {
    let current = "";
    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 120;
      if (window.scrollY >= sectionTop) {
        current = section.getAttribute("id");
      }
    });

    navItems.forEach((a) => {
      a.classList.remove("active");
      if (a.getAttribute("href") === `#${current}`) {
        a.classList.add("active");
      }
    });
  });

  // 4. Copy Email to Clipboard
  const copyBtn = document.getElementById("copy-email-btn");
  const copyFeedback = document.getElementById("copy-feedback");
  const email = "rincemohammedpm@gmail.com";

  copyBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(email);
      copyFeedback.textContent = "Copied rincemohammedpm@gmail.com to clipboard!";
    } catch {
      copyFeedback.textContent = `Email: ${email}`;
    }
    setTimeout(() => {
      copyFeedback.textContent = "";
    }, 3000);
  });

  // 5. Dynamic Footer Year
  document.getElementById("year").textContent = new Date().getFullYear();
});
