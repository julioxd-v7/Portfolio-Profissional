const menu = document.querySelector('.menu');
const nav = document.querySelector('nav');
const drawer = document.getElementById('drawer');

menu.addEventListener('click', () => {
  drawer.showModal();
  menu.setAttribute('aria-expanded', 'true');
});

drawer.querySelector('.dismiss').onclick = () => drawer.close();

drawer.addEventListener('click', (event) => {
  if (event.target === drawer) {
    const bounds = drawer.getBoundingClientRect();
    if (
      event.clientX < bounds.left ||
      event.clientY < bounds.top ||
      event.clientY > bounds.bottom ||
      event.clientX > bounds.right
    ) {
      drawer.close();
    }
  }
});

drawer.addEventListener('close', () => {
  menu.setAttribute('aria-expanded', 'false');
  menu.focus({ preventScroll: true });
});

nav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => drawer.close());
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

// Os cards compactos abrem os detalhes completos dos projetos.
const projectDetail = document.getElementById('project-detail');
const projectDetailContent = projectDetail.querySelector('.detail-content');
let lastProjectButton;

document.querySelectorAll('.projects .project').forEach((project) => {
  const tags = Array.from(project.children).find((element) =>
    element.querySelector('.tag')
  );
  if (tags) tags.classList.add('project-tags');

  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'project-details-button';
  button.textContent = 'Ver detalhes';
  button.setAttribute('aria-label', 'Ver detalhes de ' + project.querySelector('h3').textContent);
  button.addEventListener('click', () => {
    lastProjectButton = button;
    projectDetailContent.replaceChildren();
    for (const element of project.children) {
      if (element !== button && !element.classList.contains('preview')) {
        const copy = element.cloneNode(true);
        copy.removeAttribute('hidden');
        projectDetailContent.append(copy);
      }
    }
    projectDetail.showModal();
  });
  project.append(button);
});

projectDetail.querySelector('.detail-close').addEventListener('click', () => projectDetail.close());
projectDetail.addEventListener('close', () => lastProjectButton?.focus());
