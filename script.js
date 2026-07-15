/* ========================================
   CARDOSO STUDIO — JavaScript
   ======================================== */

(() => {
  'use strict';

  /* ---------- Tema (dark/light) ---------- */
  const themeToggle = document.querySelector('.theme-toggle');
  const savedTheme = localStorage.getItem('cardoso-theme');
  if (savedTheme) document.documentElement.setAttribute('data-theme', savedTheme);

  themeToggle?.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('cardoso-theme', next);
  });

  /* ---------- Navbar scroll ---------- */
  const navbar = document.querySelector('.navbar');
  const backTop = document.querySelector('.back-top');
  const onScroll = () => {
    const y = window.scrollY;
    navbar?.classList.toggle('scrolled', y > 40);
    backTop?.classList.toggle('visible', y > 500);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Back to top ---------- */
  backTop?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ---------- Mobile menu ---------- */
  const menuToggle = document.querySelector('.menu-toggle');
  const mobileMenu = document.querySelector('.mobile-menu');
  const mobileOverlay = document.querySelector('.mobile-overlay');
  const mobileClose = document.querySelector('.mobile-close');

  const openMenu = () => {
    mobileMenu?.classList.add('open');
    mobileOverlay?.classList.add('open');
    document.body.style.overflow = 'hidden';
  };
  const closeMenu = () => {
    mobileMenu?.classList.remove('open');
    mobileOverlay?.classList.remove('open');
    document.body.style.overflow = '';
  };

  menuToggle?.addEventListener('click', openMenu);
  mobileClose?.addEventListener('click', closeMenu);
  mobileOverlay?.addEventListener('click', closeMenu);
  document.querySelectorAll('.mobile-menu a').forEach(a => a.addEventListener('click', closeMenu));

  /* ---------- Reveal on scroll ---------- */
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.reveal').forEach(el => io.observe(el));

  /* ---------- Galeria filter ---------- */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      galleryItems.forEach(item => {
        const match = filter === 'all' || item.dataset.cat === filter;
        item.classList.toggle('hide', !match);
      });
    });
  });

  /* ---------- Formulário → WhatsApp ---------- */
  const form = document.querySelector('.contact-form form');
  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const nome = data.get('nome') || '';
    const telefone = data.get('telefone') || '';
    const servico = data.get('servico') || '';
    const mensagem = data.get('mensagem') || '';

    const text = `Olá! Meu nome é *${nome}*.%0A` +
      (telefone ? `📞 Telefone: ${telefone}%0A` : '') +
      (servico ? `💫 Serviço: ${servico}%0A` : '') +
      (mensagem ? `%0A${mensagem}` : '') +
      `%0A%0AGostaria de agendar um atendimento no Cardoso Studio.`;

    window.open(`https://wa.me/5561981482169?text=${text}`, '_blank');
  });

  /* ---------- Ano do rodapé ---------- */
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

})();
