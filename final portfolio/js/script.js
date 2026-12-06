/* ============================================================
   script.js - the ONLY JavaScript in this website.
   Job: while you scroll, highlight the menu link of the section on screen.
   (CSS alone cannot know which section you are looking at, so this is needed.)
============================================================ */

// Get every menu link and every section that has an id
const links = document.querySelectorAll('.nav a');
const sections = document.querySelectorAll('main section');

// An "observer" watches elements and tells us when they enter/leave a thin line across the middle of the screen
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return; // ignore sections that are leaving
    links.forEach((link) => {
      // turn "active" ON for the link whose href matches the section id, OFF for all others
      link.classList.toggle('active', link.getAttribute('href') === '#' + entry.target.id);
    });
  });
}, { rootMargin: '-45% 0px -50% 0px' }); // shrinks the watched area to a thin strip in the middle

// Start watching every section
sections.forEach((section) => observer.observe(section));
