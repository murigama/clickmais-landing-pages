/* ==========================================================================
   Eletroluz — interações da landing page
   ========================================================================== */

/**
 * WhatsApp: número e mensagens centralizados.
 * Cada elemento com data-wa="<chave>" recebe o href correspondente.
 */
const WHATSAPP = {
  number: '5582988111314',
  messages: {
    geral: 'Olá! Gostaria de falar com a Eletroluz.',
    iluminacao: 'Olá! Gostaria de saber mais sobre iluminação e luminárias.',
    materiais: 'Olá! Gostaria de saber mais sobre materiais elétricos.',
    ferramentas: 'Olá! Gostaria de saber mais sobre ferramentas.',
    oferta: 'Olá! Quero aproveitar a oferta de lâmpadas LED e luminárias.',
    especialista: 'Olá! Gostaria de falar com um especialista da Eletroluz.',
  },
};

const buildWhatsAppUrl = (key) => {
  const message = WHATSAPP.messages[key] ?? WHATSAPP.messages.geral;
  return `https://wa.me/${WHATSAPP.number}?text=${encodeURIComponent(message)}`;
};

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

/* 1. Links de WhatsApp ---------------------------------------------------- */
function initWhatsAppLinks() {
  document.querySelectorAll('[data-wa]').forEach((el) => {
    el.setAttribute('href', buildWhatsAppUrl(el.dataset.wa));
    el.setAttribute('target', '_blank');
    el.setAttribute('rel', 'noopener');
  });
}

/* 2. Sombra no header ao rolar ------------------------------------------- */
function initHeaderShadow() {
  const header = document.querySelector('[data-header]');
  if (!header) return;

  const update = () => {
    header.dataset.scrolled = String(window.scrollY > 8);
  };

  update();
  window.addEventListener('scroll', update, { passive: true });
}

/* 3. Scroll suave para âncoras (offset do header via scroll-mt) ---------- */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (event) => {
      const id = link.getAttribute('href').slice(1);
      const target = id && document.getElementById(id);
      if (!target) return;

      event.preventDefault();
      target.scrollIntoView({
        behavior: prefersReducedMotion.matches ? 'auto' : 'smooth',
        block: 'start',
      });

      // Acessibilidade: leva o foco para a seção de destino
      if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
      history.pushState(null, '', `#${id}`);
    });
  });
}

/* 4. Animações de entrada ------------------------------------------------- */
function initReveal() {
  const items = document.querySelectorAll('[data-reveal]');
  if (!items.length) return;

  if (prefersReducedMotion.matches || !('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -40px 0px' },
  );

  items.forEach((el) => observer.observe(el));
}

/* 5. Ano atual no rodapé -------------------------------------------------- */
function initYear() {
  document.querySelectorAll('[data-year]').forEach((el) => {
    el.textContent = String(new Date().getFullYear());
  });
}

initWhatsAppLinks();
initHeaderShadow();
initSmoothScroll();
initReveal();
initYear();
