document.addEventListener('DOMContentLoaded', () => {
  // Mobile Menu Toggle
  const menuToggle = document.getElementById('menuToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
      menuToggle.classList.toggle('active');
      navMenu.classList.toggle('active');
    });

    // Close menu when clicking a link
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        navMenu.classList.remove('active');
      });
    });
  }

  // Scroll Reveal Animations
  const revealElements = document.querySelectorAll('.reveal');
  
  const revealOnScroll = () => {
    const triggerBottom = window.innerHeight * 0.85;
    
    revealElements.forEach(el => {
      const boxTop = el.getBoundingClientRect().top;
      
      if (boxTop < triggerBottom) {
        el.classList.add('active');
      }
    });
  };

  // Run once on load to reveal above-the-fold items if any
  revealOnScroll();
  window.addEventListener('scroll', revealOnScroll);

  // WhatsApp Floating Widget Logic
  const whatsappBubble = document.getElementById('whatsappBubble');
  const whatsappWidget = document.getElementById('whatsappWidget');
  
  if (whatsappBubble) {
    // Show bubble after 3.5 seconds
    setTimeout(() => {
      whatsappBubble.classList.add('active');
    }, 3500);

    // Hide bubble after 10 seconds to not be intrusive
    setTimeout(() => {
      whatsappBubble.classList.remove('active');
    }, 13500);
    
    // Toggle bubble on widget button hover
    if (whatsappWidget) {
      whatsappWidget.addEventListener('mouseenter', () => {
        whatsappBubble.classList.add('active');
      });
    }
  }

  // Subtly animate hero bee mascot on scroll
  const heroMascot = document.getElementById('heroMascot');
  if (heroMascot) {
    window.addEventListener('scroll', () => {
      const scrollPos = window.scrollY;
      // Gently translate the bee based on scroll
      if (scrollPos < 800) {
        heroMascot.style.transform = `translateY(${scrollPos * 0.1}px) rotate(${12 + scrollPos * 0.02}deg)`;
      }
    });
  }
});
