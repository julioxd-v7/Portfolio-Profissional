const menu=document.querySelector('.menu'),nav=document.getElementById('nav');const drawer=document.getElementById('drawer');
menu.addEventListener('click',()=>{drawer.showModal();menu.setAttribute('aria-expanded','true')});
drawer.querySelector('.dismiss').onclick=()=>drawer.close();
drawer.addEventListener('click',event=>{if(event.target===drawer){const b=drawer.getBoundingClientRect();if(event.clientX<b.left||event.clientY<b.top||event.clientY>b.bottom||event.clientX>b.right)drawer.close()}});
drawer.addEventListener('close',()=>{menu.setAttribute('aria-expanded','false');menu.focus({preventScroll:true})});
nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>drawer.close()));
document.querySelectorAll('.filter').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.filter').forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',x===b)});document.querySelectorAll('.project').forEach(p=>p.hidden=b.dataset.filter!=='all'&&p.dataset.cat!==b.dataset.filter)}));const observer=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting){nav.querySelectorAll('a').forEach(a=>a.classList.toggle('active',a.hash==='#'+e.target.id))}})},{rootMargin:'-20% 0px -60% 0px'});document.querySelectorAll('main section[id]').forEach(s=>observer.observe(s));

const heroParallax=document.querySelector('.hero');
const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
const parallaxSections = [...document.querySelectorAll('section.block, footer.footer')];
let parallaxFrame=0;
function renderParallax(){
  parallaxFrame=0;
  if (reducedMotion.matches) {
    ['--parallax-bg','--parallax-logo','--parallax-inner'].forEach(key => heroParallax.style.removeProperty(key));
    parallaxSections.forEach(section => {
      ['--section-bg','--section-title','--section-content'].forEach(key => section.style.removeProperty(key));
    });
    return;
  }
  const bounds=heroParallax.getBoundingClientRect();
  const distance=Math.max(0,Math.min(500,-bounds.top+80));
  const factor=innerWidth<850?.45:1;
  heroParallax.style.setProperty('--parallax-bg',distance*.12*factor+'px');
  heroParallax.style.setProperty('--parallax-logo',distance*.07*factor+'px');
  heroParallax.style.setProperty('--parallax-inner',-distance*.025*factor+'px');
  const viewport = innerHeight;
  const layers = parallaxSections.map(section => {
    const rect = section.getBoundingClientRect();
    return { section, offset: Math.max(-1, Math.min(1, (viewport / 2 - rect.top - rect.height / 2) / (viewport / 2 + rect.height / 2))) };
  });
  layers.forEach(({ section, offset }) => {
    section.style.setProperty('--section-bg', (offset * 32 * factor).toFixed(2) + 'px');
    section.style.setProperty('--section-title', (offset * 10 * factor).toFixed(2) + 'px');
    section.style.setProperty('--section-content', (offset * -6 * factor).toFixed(2) + 'px');
  });
}
function scheduleParallax(){if(!parallaxFrame)parallaxFrame=requestAnimationFrame(renderParallax)}
addEventListener('scroll',scheduleParallax,{passive:true});
addEventListener('resize',scheduleParallax,{passive:true});
reducedMotion.addEventListener('change',scheduleParallax);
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

// Mantém a navegação inferior sincronizada com a rolagem.
const mobileLinks = [...document.querySelectorAll('.mobile-nav a')];
const mobileSections = mobileLinks.map(link => document.querySelector(link.hash));
let navFrame = 0;
function updateMobileNav() {
  navFrame = 0;
  const threshold = Math.max(110, innerHeight * .28);
  let active = 0;
  mobileSections.forEach((section, index) => {
    if (section.getBoundingClientRect().top <= threshold) active = index;
  });
  if (scrollY + innerHeight >= document.documentElement.scrollHeight - 8) active = mobileSections.length - 1;
  mobileLinks.forEach((link, index) => {
    if (index === active) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
function scheduleMobileNav() {
  if (!navFrame) navFrame = requestAnimationFrame(updateMobileNav);
}
addEventListener('scroll', scheduleMobileNav, { passive: true });
addEventListener('resize', scheduleMobileNav, { passive: true });
scheduleMobileNav();

const marquee = document.querySelector('.marquee');
const marqueeWindow = marquee.querySelector('.marquee-window');
function sizeMarquee() {
  marquee.style.setProperty('--marquee-width', marqueeWindow.clientWidth + 'px');
}
sizeMarquee();
addEventListener('resize', sizeMarquee, { passive: true });
