/* =============================================
   script.js — Portfolio Interactivity
   ============================================= */

// Wait until the DOM is fully loaded before running any script
document.addEventListener('DOMContentLoaded', () => {

  /* -----------------------------------------
     1. NAVBAR — scroll styling & active link
     ----------------------------------------- */
  const navbar   = document.getElementById('navbar');
  const sections = document.querySelectorAll('.section, .hero');
  const navLinks = document.querySelectorAll('.nav-link');

  // Add/remove "scrolled" class to navbar based on scroll position
  function handleNavScroll() {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  // Highlight the nav link corresponding to the visible section
  function highlightActiveLink() {
    let current = '';

    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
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
  }

  // Combine both scroll handlers into one event
  window.addEventListener('scroll', () => {
    handleNavScroll();
    highlightActiveLink();
    handleBackToTop();
    revealOnScroll();
    animateSkillBars();
    animateCounters();
  });

  /* -----------------------------------------
     2. MOBILE MENU TOGGLE
     ----------------------------------------- */
  const navToggle = document.getElementById('navToggle');
  const navMenu   = document.getElementById('navLinks');

  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navMenu.classList.toggle('open');
  });

  // Close mobile menu when a link is clicked
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navToggle.classList.remove('active');
      navMenu.classList.remove('open');
    });
  });

  /* -----------------------------------------
     3. SMOOTH SCROLLING (fallback for older browsers)
     ----------------------------------------- */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  /* -----------------------------------------
     4. BACK-TO-TOP BUTTON
     ----------------------------------------- */
  const backToTop = document.getElementById('backToTop');

  function handleBackToTop() {
    if (window.scrollY > 500) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }
  }

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* -----------------------------------------
     5. SCROLL-REVEAL ANIMATIONS
     ----------------------------------------- */
  // Add the "reveal" class to elements we want to animate in
  const revealTargets = document.querySelectorAll(
    '.project-card, .skill-card, .about-text, .about-stats, .contact-card, .contact-form, .info-card'
  );
  revealTargets.forEach(el => el.classList.add('reveal'));

  function revealOnScroll() {
    const trigger = window.innerHeight * 0.88;

    document.querySelectorAll('.reveal').forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.top < trigger) {
        el.classList.add('revealed');
      }
    });
  }

  /* -----------------------------------------
     6. SKILL BAR FILL ANIMATION
     ----------------------------------------- */
  let skillsAnimated = false;

  function animateSkillBars() {
    if (skillsAnimated) return;

    const skillsSection = document.getElementById('skills');
    if (!skillsSection) return;

    const rect = skillsSection.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.8) {
      document.querySelectorAll('.skill-fill').forEach(bar => {
        const level = bar.getAttribute('data-level');
        bar.style.width = level + '%';
      });
      skillsAnimated = true;
    }
  }

  /* -----------------------------------------
     7. ANIMATED COUNTERS (About section stats)
     ----------------------------------------- */
  let countersAnimated = false;

  function animateCounters() {
    if (countersAnimated) return;

    const aboutSection = document.getElementById('about');
    if (!aboutSection) return;

    const rect = aboutSection.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.7) {
      countersAnimated = true;

      document.querySelectorAll('.stat-number').forEach(counter => {
        const target = +counter.getAttribute('data-target');
        const duration = 1500;      // ms
        const stepTime = 20;        // ms per frame
        const totalSteps = duration / stepTime;
        const increment = target / totalSteps;
        let current = 0;

        const timer = setInterval(() => {
          current += increment;
          if (current >= target) {
            counter.textContent = target;
            clearInterval(timer);
          } else {
            counter.textContent = Math.floor(current);
          }
        }, stepTime);
      });
    }
  }

  /* -----------------------------------------
     8. HERO PARTICLES (decorative floating dots)
     ----------------------------------------- */
  function createParticles() {
    const container = document.getElementById('particles');
    if (!container) return;

    const count = 40; // number of particles

    for (let i = 0; i < count; i++) {
      const dot = document.createElement('span');
      dot.classList.add('particle');

      // Randomize size, position, and speed
      const size    = Math.random() * 4 + 2;            // 2–6 px
      const left    = Math.random() * 100;               // 0–100 %
      const delay   = Math.random() * 10;                // 0–10 s
      const speed   = Math.random() * 10 + 8;            // 8–18 s

      dot.style.width           = size + 'px';
      dot.style.height          = size + 'px';
      dot.style.left            = left + '%';
      dot.style.bottom          = '-10px';
      dot.style.animationDelay  = delay + 's';
      dot.style.animationDuration = speed + 's';

      container.appendChild(dot);
    }
  }

  createParticles();

  /* -----------------------------------------
     9. CONTACT FORM HANDLER (demo)
     ----------------------------------------- */
  const contactForm = document.getElementById('contactForm');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const submitBtn = document.getElementById('formSubmit');
      const originalHTML = submitBtn.innerHTML;

      // Show "sent" feedback
      submitBtn.innerHTML = '<i class="fas fa-check"></i>&nbsp; Message Sent!';
      submitBtn.style.pointerEvents = 'none';
      submitBtn.style.opacity = '0.7';

      // Reset after 3 seconds
      setTimeout(() => {
        submitBtn.innerHTML = originalHTML;
        submitBtn.style.pointerEvents = '';
        submitBtn.style.opacity = '';
        contactForm.reset();
      }, 3000);
    });
  }

  /* -----------------------------------------
     10. RUN ONCE ON PAGE LOAD
     ----------------------------------------- */
  handleNavScroll();
  highlightActiveLink();
  revealOnScroll();
  animateSkillBars();
  animateCounters();
});
