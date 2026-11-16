'use strict';

(function () {
  const projects = window.PORTFOLIO_PROJECTS || [];
  const categories = window.PORTFOLIO_CATEGORIES || [];

  const categoryLabel = (id) => {
    const found = categories.find((c) => c.id === id);
    return found ? found.label : id;
  };

  /* Header + mobile nav */
  const header = document.querySelector('[data-header]');
  const navToggle = document.querySelector('[data-nav-toggle]');
  const mobileNav = document.querySelector('[data-mobile-nav]');

  const onScroll = () => {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 8);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  if (navToggle && mobileNav) {
    navToggle.addEventListener('click', () => {
      const open = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!open));
      mobileNav.hidden = open;
    });

    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navToggle.setAttribute('aria-expanded', 'false');
        mobileNav.hidden = true;
      });
    });
  }

  /* Year */
  const yearEl = document.querySelector('[data-year]');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* Drawer */
  const drawer = document.querySelector('[data-drawer]');
  const drawerBody = document.querySelector('[data-drawer-body]');
  const drawerClosers = document.querySelectorAll('[data-drawer-close]');

  const closeDrawer = () => {
    if (!drawer) return;
    drawer.hidden = true;
    document.body.classList.remove('drawer-open');
  };

  const openProject = (id) => {
    const project = projects.find((p) => p.id === id);
    if (!project || !drawer || !drawerBody) return;

    const specs = (project.specs || [])
      .map((s) => `<li>${s}</li>`)
      .join('');
    const images = (project.images || [])
      .map((src) => `<img src="${src}" alt="${project.title}" loading="lazy">`)
      .join('');

    drawerBody.innerHTML = `
      <p class="case-meta">${categoryLabel(project.category)}</p>
      <h2 id="drawer-title">${project.title}</h2>
      <p>${project.summary}</p>
      <div class="drawer-section">
        <h3>Problem</h3>
        <p>${project.problem}</p>
      </div>
      <div class="drawer-section">
        <h3>Approach</h3>
        <p>${project.approach}</p>
      </div>
      <div class="drawer-section">
        <h3>Outcome</h3>
        <p>${project.outcome}</p>
      </div>
      <div class="drawer-section">
        <h3>Specs</h3>
        <ul>${specs}</ul>
      </div>
      <div class="drawer-gallery">${images}</div>
    `;

    drawer.hidden = false;
    document.body.classList.add('drawer-open');
  };

  drawerClosers.forEach((el) => el.addEventListener('click', closeDrawer));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeDrawer();
  });

  /* Featured */
  const featuredList = document.querySelector('[data-featured-list]');
  if (featuredList) {
    const featured = projects.filter((p) => p.featured);
    featuredList.innerHTML = featured
      .map(
        (p, i) => `
      <article class="case reveal" style="transition-delay:${i * 60}ms">
        <button class="case-media" type="button" data-open-project="${p.id}" aria-label="Open ${p.title}">
          <img src="${p.thumb}" alt="${p.title}" loading="${i < 2 ? 'eager' : 'lazy'}">
        </button>
        <div class="case-body">
          <p class="case-meta">${categoryLabel(p.category)}</p>
          <h3>${p.title}</h3>
          <p>${p.summary}</p>
          <button class="case-link" type="button" data-open-project="${p.id}">View case study</button>
        </div>
      </article>`
      )
      .join('');
  }

  /* Filters + grid */
  const filterBar = document.querySelector('[data-filter-bar]');
  const projectGrid = document.querySelector('[data-project-grid]');
  let activeFilter = 'all';

  const renderFilters = () => {
    if (!filterBar) return;
    filterBar.innerHTML = categories
      .map(
        (c) => `
      <button
        class="filter-btn${c.id === activeFilter ? ' is-active' : ''}"
        type="button"
        data-filter="${c.id}"
        role="tab"
        aria-selected="${c.id === activeFilter}">
        ${c.label}
      </button>`
      )
      .join('');
  };

  const renderGrid = () => {
    if (!projectGrid) return;
    projectGrid.innerHTML = projects
      .map(
        (p) => `
      <li class="project-card" data-category="${p.category}">
        <button type="button" data-open-project="${p.id}" aria-label="Open ${p.title}">
          <div class="project-card-media">
            <img src="${p.thumb}" alt="${p.title}" loading="lazy">
          </div>
          <h3>${p.title}</h3>
          <span>${categoryLabel(p.category)}</span>
        </button>
      </li>`
      )
      .join('');
    applyFilter(activeFilter);
  };

  const applyFilter = (id) => {
    activeFilter = id;
    if (!projectGrid) return;
    projectGrid.querySelectorAll('.project-card').forEach((card) => {
      const match = id === 'all' || card.getAttribute('data-category') === id;
      card.classList.toggle('is-hidden', !match);
    });
    renderFilters();
  };

  renderFilters();
  renderGrid();

  document.addEventListener('click', (e) => {
    const filterBtn = e.target.closest('[data-filter]');
    if (filterBtn) {
      applyFilter(filterBtn.getAttribute('data-filter'));
      return;
    }

    const openBtn = e.target.closest('[data-open-project]');
    if (openBtn) {
      openProject(openBtn.getAttribute('data-open-project'));
    }
  });

  /* Reveal on scroll */
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-visible'));
  }
})();
