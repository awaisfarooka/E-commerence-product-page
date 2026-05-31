

(function () {
  'use strict';

  /* ─── Navbar scroll effect ─── */
  const navbar = document.getElementById('navbar');

  function handleNavbarScroll() {
    if (window.scrollY > 20) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleNavbarScroll, { passive: true });
  handleNavbarScroll(); // Run on load

  /* ─── Mobile menu toggle ─── */
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const menuIconOpen = document.getElementById('menu-icon-open');
  const menuIconClose = document.getElementById('menu-icon-close');
  let menuOpen = false;

  function toggleMobileMenu() {
    menuOpen = !menuOpen;

    if (menuOpen) {
      mobileMenu.classList.remove('hidden');
      // Force reflow so the transition fires
      void mobileMenu.offsetHeight;
      mobileMenu.classList.add('open');
      menuIconOpen.classList.add('hidden');
      menuIconClose.classList.remove('hidden');
    } else {
      mobileMenu.classList.remove('open');
      menuIconOpen.classList.remove('hidden');
      menuIconClose.classList.add('hidden');
      // Wait for animation to finish, then hide
      setTimeout(() => {
        if (!menuOpen) mobileMenu.classList.add('hidden');
      }, 300);
    }
  }

  mobileMenuBtn.addEventListener('click', toggleMobileMenu);

  // Close mobile menu when a link is clicked
  document.querySelectorAll('.mobile-nav-link').forEach((link) => {
    link.addEventListener('click', () => {
      if (menuOpen) toggleMobileMenu();
    });
  });

  /* ─── Product Image Gallery ─── */
  const galleryMain = document.getElementById('gallery-main');
  const galleryThumbs = document.querySelectorAll('.gallery-thumb');

  galleryThumbs.forEach((thumb) => {
    thumb.addEventListener('click', () => {
      const src = thumb.dataset.src;
      const alt = thumb.dataset.alt;

      if (!src || !alt) return;

      // Crossfade the main image
      galleryMain.style.opacity = '0';

      setTimeout(() => {
        galleryMain.src = src;
        galleryMain.alt = alt;
        galleryMain.style.opacity = '1';
      }, 300);

      // Update active thumbnail styles
      galleryThumbs.forEach((t) => {
        t.classList.remove('active');
        t.classList.add('opacity-70');
        t.classList.remove('scale-[1.02]');
        t.style.borderColor = 'transparent';
      });

      thumb.classList.add('active');
      thumb.classList.remove('opacity-70');
    });
  });

  /* ─── Quantity Selector & Add to Cart ─── */
  const qtyDecrease = document.getElementById('qty-decrease');
  const qtyIncrease = document.getElementById('qty-increase');
  const qtyDisplay = document.getElementById('qty-display');
  const cartTotal = document.getElementById('cart-total');
  const addToCartBtn = document.getElementById('add-to-cart-btn');

  let quantity = 1;
  const UNIT_PRICE = 299;

  function updateQuantity(newQty) {
    quantity = Math.max(1, newQty);
    qtyDisplay.textContent = quantity;
    cartTotal.textContent = (quantity * UNIT_PRICE).toLocaleString();
  }

  qtyDecrease.addEventListener('click', () => updateQuantity(quantity - 1));
  qtyIncrease.addEventListener('click', () => updateQuantity(quantity + 1));

  // Add to Cart — show toast
  addToCartBtn.addEventListener('click', () => {
    showToast(
      'Added to Cart!',
      `${quantity} × AURA X1 has been added to your cart. Total: $${(quantity * UNIT_PRICE).toLocaleString()}.`
    );

    // Button feedback animation
    addToCartBtn.classList.add('scale-95');
    setTimeout(() => addToCartBtn.classList.remove('scale-95'), 150);
  });

  /* ─── Toast Notification System ─── */
  const toastContainer = document.getElementById('toast-container');

  function showToast(title, message, duration = 3500) {
    const toast = document.createElement('div');
    toast.className =
      'toast pointer-events-auto max-w-sm w-full bg-white rounded-xl shadow-2xl border border-stone-200 p-4 flex items-start gap-3';

    toast.innerHTML = `
      <div class="flex-shrink-0 w-8 h-8 rounded-full bg-amber-500/10 flex items-center justify-center">
        <svg class="w-4 h-4 text-amber-500" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
      </div>
      <div class="flex-1 min-w-0">
        <p class="text-sm font-semibold text-stone-900">${title}</p>
        <p class="text-xs text-stone-500 mt-0.5 leading-relaxed">${message}</p>
      </div>
      <button class="flex-shrink-0 p-1 rounded-md text-stone-400 hover:text-stone-600 hover:bg-stone-100 transition-colors" aria-label="Dismiss notification">
        <svg class="w-4 h-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" x2="6" y1="6" y2="18"/><line x1="6" x2="18" y1="6" y2="18"/></svg>
      </button>
    `;

    toastContainer.appendChild(toast);

    // Close button
    const closeBtn = toast.querySelector('button');
    closeBtn.addEventListener('click', () => dismissToast(toast));

    // Auto-dismiss
    const timer = setTimeout(() => dismissToast(toast), duration);

    // Pause timer on hover
    toast.addEventListener('mouseenter', () => clearTimeout(timer));
    toast.addEventListener('mouseleave', () =>
      setTimeout(() => dismissToast(toast), 1500)
    );
  }

  function dismissToast(toast) {
    if (!toast || !toast.parentNode) return;
    toast.classList.add('toast-exit');
    toast.addEventListener('animationend', () => {
      if (toast.parentNode) toast.parentNode.removeChild(toast);
    });
  }

  /* ─── Scroll-Reveal (IntersectionObserver) ─── */
  const revealSections = document.querySelectorAll('.reveal-section');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealSections.forEach((section) => observer.observe(section));
  } else {
    // Fallback: show all sections immediately
    revealSections.forEach((section) => section.classList.add('revealed'));
  }

  /* ─── Feature card mouse-tracking glow ─── */
  document.querySelectorAll('.feature-card').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty(
        '--mouse-x',
        `${e.clientX - rect.left}px`
      );
      card.style.setProperty(
        '--mouse-y',
        `${e.clientY - rect.top}px`
      );
    });
  });
})();
