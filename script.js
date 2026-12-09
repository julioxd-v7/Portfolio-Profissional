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
