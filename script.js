/* ==========================================================================
   Seguridad Vigilaga - Funcionalidad Interactiva (Pure Javascript)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  setupHeaderScroll();
  setupMobileNav();
  setupFAQAccordion();
  setupFloatingWhatsApp();
  setupCurrentYear();
});

/**
 * Agrega estilos premium al header fijo al hacer scroll
 */
function setupHeaderScroll() {
  const header = document.getElementById('main-header');
  if (!header) return;

  const handleScroll = () => {
    if (window.scrollY > 15) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };

  // Ejecución inicial por si la página carga con scroll activo
  handleScroll();
  window.addEventListener('scroll', handleScroll, { passive: true });
}

/**
 * Controla el menú hamburguesa responsivo de celulares
 */
function setupMobileNav() {
  const toggleBtn = document.getElementById('mobile-menu-toggle');
  const drawer = document.getElementById('mobile-menu-drawer');
  if (!toggleBtn || !drawer) return;

  // Acciones al hacer click en el botón de hamburguesa
  toggleBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const isActive = drawer.classList.toggle('active');
    
    // Cambiar icono de menú por X usando SVG interno
    if (isActive) {
      toggleBtn.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <line x1="18" y1="6" x2="6" y2="18"></line>
          <line x1="6" y1="6" x2="18" y2="18"></line>
        </svg>
      `;
    } else {
      toggleBtn.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <line x1="3" y1="12" x2="21" y2="12"></line>
          <line x1="3" y1="6" x2="21" y2="6"></line>
          <line x1="3" y1="18" x2="21" y2="18"></line>
        </svg>
      `;
    }
  });

  // Cerrar el drawer al presionar cualquier link
  const links = drawer.querySelectorAll('.mobile-nav-link');
  links.forEach(link => {
    link.addEventListener('click', () => {
      drawer.classList.remove('active');
      toggleBtn.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <line x1="3" y1="12" x2="21" y2="12"></line>
          <line x1="3" y1="6" x2="21" y2="6"></line>
          <line x1="3" y1="18" x2="21" y2="18"></line>
        </svg>
      `;
    });
  });

  // Cerrar el drawer al presionar fuera del mismo
  document.addEventListener('click', (e) => {
    if (drawer.classList.contains('active') && !drawer.contains(e.target) && !toggleBtn.contains(e.target)) {
      drawer.classList.remove('active');
      toggleBtn.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <line x1="3" y1="12" x2="21" y2="12"></line>
          <line x1="3" y1="6" x2="21" y2="6"></line>
          <line x1="3" y1="18" x2="21" y2="18"></line>
        </svg>
      `;
    }
  });
}

/**
 * Controla el acordeón deslizable de preguntas frecuentes de manera suavizada
 */
function setupFAQAccordion() {
  const faqCards = document.querySelectorAll('.faq-card');
  if (faqCards.length === 0) return;

  faqCards.forEach(card => {
    const button = card.querySelector('.faq-header');
    const body = card.querySelector('.faq-body');
    
    if (!button || !body) return;

    // Configurar el estado por defecto si la tarjeta incluye la clase active inicialmente
    if (card.classList.contains('active')) {
      body.style.maxHeight = body.scrollHeight + "px";
    }

    button.addEventListener('click', () => {
      const isCurrentlyActive = card.classList.contains('active');

      // Cerrar las demás preguntas frecuentes para mantenerlo limpio (comportamiento de acordeón clásico)
      faqCards.forEach(otherCard => {
        if (otherCard !== card) {
          otherCard.classList.remove('active');
          const otherBody = otherCard.querySelector('.faq-body');
          if (otherBody) otherBody.style.maxHeight = null;
        }
      });

      // Alternar el estado de la tarjeta clickeada
      if (isCurrentlyActive) {
        card.classList.remove('active');
        body.style.maxHeight = null;
      } else {
        card.classList.add('active');
        body.style.maxHeight = body.scrollHeight + "px";
      }
    });
  });

  // Evento resize para asegurar que el maxHeight siga coincidiendo con el contenido dinámico del viewport
  window.addEventListener('resize', () => {
    const activeCards = document.querySelectorAll('.faq-card.active');
    activeCards.forEach(card => {
      const body = card.querySelector('.faq-body');
      if (body) {
        body.style.maxHeight = body.scrollHeight + "px";
      }
    });
  });
}

/**
 * Muestra u oculta el botón flotante de WhatsApp tras un umbral de scrolling
 */
function setupFloatingWhatsApp() {
  const floatBtn = document.getElementById('floating-wa-btn');
  if (!floatBtn) return;

  const handleScroll = () => {
    if (window.scrollY > 350) {
      floatBtn.classList.add('visible');
    } else {
      floatBtn.classList.remove('visible');
    }
  };

  handleScroll();
  window.addEventListener('scroll', handleScroll, { passive: true });
}

/**
 * Agrega el año actual de forma dinámica en el copyright footer
 */
function setupCurrentYear() {
  const yearElement = document.getElementById('current-year');
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear().toString();
  }
}
