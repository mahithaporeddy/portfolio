// scripts.js
document.addEventListener('DOMContentLoaded', () => {
  // Year in footer
  document.getElementById('year').textContent = new Date().getFullYear();

  // Smooth scrolling for internal links
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      const target = document.querySelector(link.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        // close mobile nav if open
        document.getElementById('primary-nav')?.classList.remove('show');
        document.querySelector('.nav-toggle')?.setAttribute('aria-expanded','false');
      }
    });
  });

  // Mobile nav toggle
  const navToggle = document.querySelector('.nav-toggle');
  const navList = document.getElementById('primary-nav');
  if(navToggle && navList){
    navToggle.addEventListener('click', () => {
      const isOpen = navList.classList.toggle('show');
      navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
  }

  // Project modal logic
  const modal = document.getElementById('project-modal');
  const modalTitle = document.getElementById('modal-title');
  const modalDesc = document.getElementById('modal-desc');
  const modalLinks = document.getElementById('modal-links');
  const closeBtn = modal.querySelector('.modal-close');

  function openModal(title, desc, linksObj){
    modalTitle.textContent = title;
    modalDesc.textContent = desc;
    modalLinks.innerHTML = '';
    if(linksObj){
      if(linksObj.live) modalLinks.innerHTML += `<a class="btn btn-sm" href="${linksObj.live}" target="_blank" rel="noopener">Live</a> `;
      if(linksObj.repo) modalLinks.innerHTML += `<a class="btn btn-sm btn-ghost" href="${linksObj.repo}" target="_blank" rel="noopener">Repo</a>`;
    }
    modal.setAttribute('aria-hidden','false');
    document.body.style.overflow = 'hidden';
    modal.querySelector('.modal-close').focus();
  }

  function closeModal(){
    modal.setAttribute('aria-hidden','true');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.js-open-project').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const card = e.target.closest('.project-card');
      if(!card) return;
      const title = card.dataset.title || card.querySelector('.project-title')?.textContent;
      const desc = card.dataset.desc || card.querySelector('.project-summary')?.textContent;
      let links = {};
      try { links = JSON.parse(card.dataset.links); } catch(e){}
      openModal(title, desc, links);
    });
  });

  closeBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if(e.target === modal) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if(e.key === 'Escape' && modal.getAttribute('aria-hidden') === 'false') closeModal();
  });

  // Simple reveal on scroll
  const revealItems = document.querySelectorAll('.project-card, .card, .section h2');
  const revealOnScroll = () => {
    const trigger = window.innerHeight * 0.85;
    revealItems.forEach(el => {
      const rect = el.getBoundingClientRect();
      if(rect.top < trigger){
        el.style.opacity = 1;
        el.style.transform = 'none';
      } else {
        el.style.opacity = 0.0;
        el.style.transform = 'translateY(10px)';
      }
    });
  };
  // set initial styles
  revealItems.forEach(el => { el.style.transition = 'opacity .7s ease, transform .7s ease'; el.style.opacity = 0; el.style.transform = 'translateY(10px)'; });
  window.addEventListener('scroll', revealOnScroll);
  window.addEventListener('resize', revealOnScroll);
  revealOnScroll();
});
