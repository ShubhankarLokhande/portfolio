// Scroll-triggered card animations
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, i * 80);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.animate-card').forEach(el => observer.observe(el));

// Active nav link highlight
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 120) {
      current = section.getAttribute('id');
    }
  });
  navLinks.forEach(link => {
    link.style.color = link.getAttribute('href') === `#${current}` ? 'var(--accent)' : '';
  });
});

// Resume embed fallback — if PDF can't load, show fallback message
window.addEventListener('load', () => {
  const embed = document.getElementById('resumeEmbed');
  const fallback = document.getElementById('resumeFallback');
  if (embed && fallback) {
    // Show fallback after 3s if embed has no height (failed to load)
    setTimeout(() => {
      if (embed.offsetHeight < 10) {
        embed.style.display = 'none';
        fallback.style.display = 'flex';
      }
    }, 3000);
  }
});

console.log("Portfolio by Shubhankar Lokhande ✨");