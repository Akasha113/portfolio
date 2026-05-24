// ── Typing Animation ────────────────────────────────
const titles = ["Full Stack Developer", "MERN Stack Developer", "Frontend Developer", "React Developer"];
let titleIdx = 0, charIdx = 0, isDeleting = false;

function typeEffect() {
  const el = document.getElementById("typed");
  if (!el) return;

  const current = titles[titleIdx];

  if (isDeleting) {
    charIdx--;
  } else {
    charIdx++;
  }

  el.textContent = current.substring(0, charIdx);

  let speed = isDeleting ? 60 : 110;

  if (!isDeleting && charIdx === current.length) {
    speed = 1800;
    isDeleting = true;
  } else if (isDeleting && charIdx === 0) {
    isDeleting = false;
    titleIdx = (titleIdx + 1) % titles.length;
    speed = 400;
  }

  setTimeout(typeEffect, speed);
}

document.addEventListener("DOMContentLoaded", typeEffect);

// ── Scroll Fade Animation ───────────────────────────
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      // stagger projects and badges for a polished entrance
      let delay = 0;
      const projectsGrid = entry.target.closest('.projects-grid');
      if (projectsGrid) {
        const cards = Array.from(projectsGrid.querySelectorAll('.proj-card'));
        const idx = cards.indexOf(entry.target);
        if (idx >= 0) delay = idx * 120;
      }
      if (entry.target.classList.contains('skill-badge')) {
        const badges = Array.from(document.querySelectorAll('.skill-badge'));
        const idx = badges.indexOf(entry.target);
        if (idx >= 0) delay = idx * 80;
      }
      entry.target.style.transitionDelay = delay + 'ms';
      entry.target.classList.add('visible');
    } else {
      // reset delay when element leaves viewport
      entry.target.style.transitionDelay = '';
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));

// ── Nav active link highlight on scroll ─────────────
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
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

// ── Navbar scroll shadow ────────────────────────────
window.addEventListener('scroll', () => {
  const nav = document.querySelector('nav');
  if (window.scrollY > 50) {
    nav.style.boxShadow = '0 4px 30px rgba(0,180,216,0.1)';
  } else {
    nav.style.boxShadow = 'none';
  }
});

// ── Toggle Mobile Menu ──────────────────────────────
function toggleMenu() {
  document.getElementById('navLinks').classList.toggle('open');
  document.getElementById('navBtn').classList.toggle('open');
}

// close mobile menu when a nav link is clicked (better UX)
document.querySelectorAll('.nav-links a').forEach(a => {
  a.addEventListener('click', () => {
    document.getElementById('navLinks').classList.remove('open');
    document.getElementById('navBtn').classList.remove('open');
  });
});

// ── Contact Form Submit ─────────────────────────────
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contact-form");
  if (!form) return;

  form.addEventListener("submit", async function (e) {
    e.preventDefault();

    const data = new FormData(form);
    const btn = form.querySelector("button[type='submit']");
    btn.textContent = "Sending...";
    btn.disabled = true;

    try {
      const response = await fetch("https://formspree.io/f/xykoeeel", {
        method: "POST",
        body: data,
        headers: { "Accept": "application/json" }
      });

      if (response.ok) {
        document.getElementById("successPopup").style.display = "block";
        form.reset();
      } else {
        alert("Something went wrong. Please try again!");
      }
    } catch (err) {
      alert("Network error. Please try again!");
    } finally {
      btn.innerHTML = 'Send Message <i class="fas fa-paper-plane"></i>';
      btn.disabled = false;
    }
  });
});