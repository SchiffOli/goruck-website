/* ============================================================
   GORUCK NAV — Desktop mega-menu + Mobile sliding drawer
   ============================================================ */
(function () {
  'use strict';

  /* ---- Desktop mega-menu ---- */
  const navItems = document.querySelectorAll('.nav-item[data-menu]');
  let activeItem = null;

  function openMenu(item) {
    if (activeItem && activeItem !== item) closeMenu(activeItem);
    item.classList.add('active');
    var btn = item.querySelector('button[aria-haspopup]');
    if (btn) btn.setAttribute('aria-expanded', 'true');
    activeItem = item;
  }

  function closeMenu(item) {
    if (!item) return;
    item.classList.remove('active');
    var btn = item.querySelector('button[aria-haspopup]');
    if (btn) btn.setAttribute('aria-expanded', 'false');
    if (activeItem === item) activeItem = null;
  }

  navItems.forEach(function (item) {
    // Hover on the trigger
    item.addEventListener('mouseenter', function () { openMenu(item); });
    item.addEventListener('mouseleave', function (e) {
      // Stay open if cursor moves into the mega menu
      const related = e.relatedTarget;
      if (related && item.contains(related)) return;
      closeMenu(item);
    });

    // Focus/keyboard
    const trigger = item.querySelector('button, a');
    if (trigger) {
      trigger.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          item.classList.contains('active') ? closeMenu(item) : openMenu(item);
        }
        if (e.key === 'Escape') closeMenu(item);
      });
    }
  });

  // Close if click outside
  document.addEventListener('click', function (e) {
    if (!e.target.closest('.nav-menu-row')) {
      if (activeItem) closeMenu(activeItem);
    }
  });

  /* ---- Mobile drawer ---- */
  const hamburger = document.querySelector('.hamburger-btn');
  const overlay   = document.querySelector('.mobile-overlay');
  const drawer    = document.querySelector('.mobile-drawer');
  const panels    = document.querySelector('.drawer-panels');
  const closeBtn  = document.querySelector('.drawer-close-btn');
  const backBtn   = document.querySelector('.drawer-back-btn');
  const subTitle  = document.querySelector('.drawer-sub-title');
  const subList   = document.querySelector('.drawer-sub-list');

  const subMenuData = {
    'rucks-gear': {
      title: 'Rucks & Gear',
      groups: [
        { label: 'Training Rucks & Vests', links: ['Rucker', 'Spy Ruck', 'Basic Rucker', 'Rucking Weight Vest', 'Ruck Plate Carrier'] },
        { label: 'Travel Rucksacks', links: ['GR1', 'GR2', 'GR3', 'Packable Bullet Ruck'] },
        { label: 'Shop', links: ['Ruck Plates', 'Sand Training', 'Accessories', 'Bestsellers', 'USA Built'] },
      ]
    },
    'men': {
      title: 'Men',
      groups: [
        { label: 'Apparel', links: ['Tops', 'Bottoms', 'Outerwear', 'Headwear'] },
        { label: '★ Bestsellers', links: ['New Arrivals', 'Training Shorts', 'Tac Hat', 'Performance Tee'] },
        { label: '🇺🇸 USA Built', links: ['USA Performance Tee', 'USA Training Shorts', 'USA Tac Hat'] },
      ]
    },
    'women': {
      title: 'Women',
      groups: [
        { label: 'Apparel', links: ['Tops', 'Bottoms', 'Outerwear', 'Headwear'] },
        { label: '★ Bestsellers', links: ['New Arrivals', 'Spy Ruck', 'Training Shorts', 'Performance Tee'] },
        { label: '🇺🇸 USA Built', links: ['USA Performance Tee', 'USA Training Shorts'] },
      ]
    },
    'footwear': {
      title: 'Footwear',
      groups: [
        { label: 'Boots', links: ['Rucking Boots', 'Safety Boots'] },
        { label: 'Shoes', links: ['Rucking Shoes', 'Trainers', 'Runners'] },
        { label: 'Accessories', links: ['Wool Socks'] },
        { label: '★ Bestsellers', links: ['New Arrivals', 'Mackall Shoe', 'MACV-1 Boots'] },
        { label: '🇺🇸 USA Built', links: ['MACV-1 USA', 'Ballistic Trainers'] },
      ]
    },
    'events': {
      title: 'Events',
      groups: [
        { label: 'Find', links: ['Find an Event', 'About GORUCK Events', 'Anti-Virtual Challenges'] },
      ]
    },
  };

  function openDrawer() {
    overlay.classList.add('open');
    drawer.classList.add('open');
    document.body.style.overflow = 'hidden';
    panels.classList.remove('show-sub');
    if (hamburger) hamburger.setAttribute('aria-expanded', 'true');
    if (drawer)    drawer.setAttribute('aria-hidden', 'false');
    if (overlay)   overlay.setAttribute('aria-hidden', 'false');
  }

  function closeDrawer() {
    overlay.classList.remove('open');
    drawer.classList.remove('open');
    document.body.style.overflow = '';
    if (hamburger) hamburger.setAttribute('aria-expanded', 'false');
    if (drawer)    drawer.setAttribute('aria-hidden', 'true');
    if (overlay)   overlay.setAttribute('aria-hidden', 'true');
    setTimeout(function () { panels.classList.remove('show-sub'); }, 300);
  }

  function openSubPanel(key) {
    const data = subMenuData[key];
    if (!data) return;
    subTitle.textContent = data.title;

    // Build sub-list HTML
    let html = '';
    data.groups.forEach(function (g) {
      html += '<li><span class="drawer-sub-group-label">' + g.label + '</span></li>';
      g.links.forEach(function (l) {
        html += '<li><a href="#">' + l + '</a></li>';
      });
    });
    subList.innerHTML = html;
    panels.classList.add('show-sub');
  }

  if (hamburger) hamburger.addEventListener('click', openDrawer);
  if (overlay)   overlay.addEventListener('click', closeDrawer);
  if (closeBtn)  closeBtn.addEventListener('click', closeDrawer);
  if (backBtn)   backBtn.addEventListener('click', function () { panels.classList.remove('show-sub'); });

  // Wire up drawer category buttons
  document.querySelectorAll('.drawer-nav-list [data-submenu]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      openSubPanel(btn.dataset.submenu);
    });
  });

  // Escape key
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      if (drawer && drawer.classList.contains('open')) closeDrawer();
    }
  });

  /* ---- Sticky header shadow ---- */
  const header = document.querySelector('.site-header');
  if (header) {
    window.addEventListener('scroll', function () {
      header.style.boxShadow = window.scrollY > 10 ? '0 2px 20px rgba(0,0,0,0.6)' : 'none';
    }, { passive: true });
  }
})();
