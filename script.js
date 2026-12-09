const menu = document.querySelector('.menu');
const nav = document.querySelector('nav');

menu.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menu.setAttribute('aria-expanded', open);
});

nav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menu.setAttribute('aria-expanded', 'false');
  });
});

document.querySelectorAll('.filter').forEach((button) => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.filter').forEach((filter) => {
      filter.classList.toggle('on', filter === button);
      filter.setAttribute('aria-pressed', filter === button);
    });

    document.querySelectorAll('.project').forEach((project) => {
      project.hidden =
        button.dataset.filter !== 'all' &&
        project.dataset.cat !== button.dataset.filter;
    });
  });
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      nav.querySelectorAll('a').forEach((link) => {
        link.classList.toggle('active', link.hash === '#' + entry.target.id);
      });
    }
  });
}, {
  rootMargin: '-20% 0px -60% 0px'
});

document.querySelectorAll('main section[id]').forEach((section) => {
  observer.observe(section);
});

const heroParallax = document.querySelector('.hero');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
let parallaxFrame = 0;

function renderParallax() {
  parallaxFrame = 0;

  if (reducedMotion.matches) {
    ['--parallax-bg', '--parallax-logo', '--parallax-inner'].forEach((key) => {
      heroParallax.style.removeProperty(key);
    });
    return;
  }

  const bounds = heroParallax.getBoundingClientRect();
  const distance = Math.max(0, Math.min(500, -bounds.top + 80));
  const factor = innerWidth < 850 ? 0.45 : 1;

  heroParallax.style.setProperty('--parallax-bg', distance * 0.12 * factor + 'px');
  heroParallax.style.setProperty('--parallax-logo', distance * 0.07 * factor + 'px');
  heroParallax.style.setProperty('--parallax-inner', -distance * 0.025 * factor + 'px');
}

function scheduleParallax() {
  if (!parallaxFrame) {
    parallaxFrame = requestAnimationFrame(renderParallax);
  }
}

addEventListener('scroll', scheduleParallax, { passive: true });
addEventListener('resize', scheduleParallax, { passive: true });
reducedMotion.addEventListener('change', scheduleParallax);
scheduleParallax();
