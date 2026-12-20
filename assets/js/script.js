'use strict';

(function () {
  const projects = window.PORTFOLIO_PROJECTS || [];
  const categories = window.PORTFOLIO_CATEGORIES || [];
  const CONTACT_EMAIL = 'homanhtinhcto@gmail.com';

  const categoryLabel = (id) => {
    const found = categories.find((c) => c.id === id);
    return found ? found.label : id;
  };

  const statusClass = (status) => {
    const s = (status || '').toLowerCase();
    if (s.includes('mass') || s.includes('production')) return '';
    if (s.includes('design')) return ' is-design';
    if (s.includes('dvt') || s.includes('evt') || s.includes('pilot')) return ' is-dvt';
    if (s.includes('proto') || s.includes('poc')) return ' is-proto';
    if (s.includes('cá nhân')) return ' is-personal';
    return ' is-lab';
  };

  const STATUS_VI = {};
  const statusTag = (status) =>
    status ? `<span class="tag tag-status${statusClass(status)}">${STATUS_VI[status] || status}</span>` : '';

  const tagList = (tags) => (tags || []).map((t) => `<span class="tag">${t}</span>`).join('');

  const listHtml = (items) => (items || []).map((s) => `<li>${s}</li>`).join('');

  const imgSrc = (img) => (typeof img === 'string' ? img : img.src);

  const thumbHtml = (p) => {
    const src = p.thumb || (p.images && p.images[0] ? imgSrc(p.images[0]) : '');
    if (!src) return '';
    return `<img src="${src}" alt="${p.title}" loading="lazy">`;
  };

  /* Header + mobile nav */
  const header = document.querySelector('[data-header]');
  const navToggle = document.querySelector('[data-nav-toggle]');
  const mobileNav = document.querySelector('[data-mobile-nav]');

  const onScroll = () => {
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 8);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  const setNav = (open) => {
    if (!navToggle || !mobileNav) return;
    navToggle.setAttribute('aria-expanded', String(open));
    mobileNav.hidden = !open;
  };
  if (navToggle && mobileNav) {
    navToggle.addEventListener('click', () => {
      setNav(navToggle.getAttribute('aria-expanded') !== 'true');
    });
    mobileNav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setNav(false)));
  }

  const yearEl = document.querySelector('[data-year]');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  document.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const prev = btn.textContent;
      try {
        await navigator.clipboard.writeText(btn.getAttribute('data-copy') || '');
        btn.textContent = 'Đã copy';
      } catch (_) {
        btn.textContent = 'Không copy được';
      }
      setTimeout(() => {
        btn.textContent = prev;
      }, 1400);
    });
  });

  const revealPhone = document.querySelector('[data-reveal-phone]');
  const phoneLink = document.querySelector('[data-phone-link]');
  if (revealPhone && phoneLink) {
    revealPhone.addEventListener('click', () => {
      phoneLink.hidden = false;
      revealPhone.hidden = true;
      phoneLink.focus();
    });
  }

  /* Contact form: POST to endpoint if configured, otherwise open the mail client */
  const form = document.querySelector('[data-form]');
  if (form) {
    const endpoint = (form.getAttribute('data-endpoint') || '').trim();
    const status = form.querySelector('[data-form-status]');
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const data = new FormData(form);
      if (!endpoint) {
        const subject = encodeURIComponent(`[Portfolio] ${data.get('name') || ''}`);
        const body = encodeURIComponent(`${data.get('message') || ''}\n\n— ${data.get('name') || ''} <${data.get('email') || ''}>`);
        window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
        return;
      }
      if (status) status.textContent = 'Đang gửi…';
      try {
        const res = await fetch(endpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
        if (!res.ok) throw new Error(String(res.status));
        form.reset();
        if (status) status.textContent = 'Đã gửi.';
      } catch (_) {
        if (status) status.textContent = `Gửi không thành công — vui lòng email trực tiếp ${CONTACT_EMAIL}.`;
      }
    });
  }

  /* Case study drawer */
  const drawer = document.querySelector('[data-drawer]');
  const drawerPanel = drawer ? drawer.querySelector('.drawer-panel') : null;
  const drawerBody = document.querySelector('[data-drawer-body]');
  let lastFocus = null;

  const renderCase = (project) => {
    const specsRows = (project.specs || [])
      .map((row) => `<tr><th>${row[0]}</th><td>${row[1]}</td></tr>`)
      .join('');
    const specsTable = specsRows ? `<table class="specs-table"><tbody>${specsRows}</tbody></table>` : '';

    const deltaRows = (project.delta || [])
      .map((row) => `<tr><th>${row[0]}</th><td>${row[1]}</td><td>${row[2]}</td></tr>`)
      .join('');
    const deltaTable = deltaRows
      ? `<table class="specs-table" style="margin-top:0.85rem"><thead><tr><th>Hạng mục</th><th>${
          project.deltaHead ? project.deltaHead[0] : 'Gốc'
        }</th><th>${project.deltaHead ? project.deltaHead[1] : 'Thiết kế mới'}</th></tr></thead><tbody>${deltaRows}</tbody></table>`
      : '';

    const dataTables = (list) => (list || [])
      .map(
        (tb) =>
          `${tb.title ? `<p style="margin-top:0.85rem"><strong>${tb.title}</strong></p>` : ''}<div style="overflow-x:auto"><table class="specs-table"><thead><tr>${tb.head
            .map((h) => `<th>${h}</th>`)
            .join('')}</tr></thead><tbody>${tb.rows
            .map((r) => `<tr>${r.map((c, i) => (i === 0 ? `<th>${c}</th>` : i >= 2 ? `<td style="white-space:nowrap">${c}</td>` : `<td>${c}</td>`)).join('')}</tr>`)
            .join('')}</tbody></table></div>`
      )
      .join('');
    const siTables = dataTables(project.si && project.si.tables);
    const siBlock = project.si ? `${project.si.intro ? `<p>${project.si.intro}</p>` : ''}${siTables}${project.si.note ? `<p style="margin-top:0.6rem;opacity:0.8">${project.si.note}</p>` : ''}` : '';

    const credit = project.credit ? `<div class="credit-box"><strong>Phạm vi công việc</strong>${project.credit}</div>` : '';

    const section = (title, inner) => (inner ? `<div class="drawer-section"><h3>${title}</h3>${inner}</div>` : '');

    const isDeep = Boolean(project.overview || project.challenges);
    const parts = isDeep
      ? [
          ['Tổng quan &amp; thông số', `<p>${project.overview || ''}</p>${specsTable ? `<div style="margin-top:0.85rem">${specsTable}</div>` : ''}${credit}`],
          ['So sánh với thiết kế gốc', project.delta ? deltaTable : ''],
          ['Bài toán kỹ thuật', project.challenges ? `<ul>${listHtml(project.challenges)}</ul>` : ''],
          ['Matching length &amp; trở kháng', siBlock],
          ['Kiến trúc &amp; quyết định thiết kế', project.decisions ? `<ul>${listHtml(project.decisions)}</ul>` : ''],
          [project.firmwareTitle || 'Firmware', project.firmware ? `<ul>${listHtml(project.firmware)}</ul>` : ''],
          [project.validationTitle || 'Bring-up &amp; kiểm thử', project.validation ? (Array.isArray(project.validation) ? `<ul>${listHtml(project.validation)}</ul>` : `<p>${project.validation}</p>`) : ''],
          ['Kết quả', project.outcome ? (Array.isArray(project.outcome) ? `<ul>${listHtml(project.outcome)}</ul>` : `<p>${project.outcome}</p>`) + dataTables(project.outcomeTables) : '']
        ].filter((p) => p[1])
      : [['Tổng quan', `<p>${project.summary || project.card || ''}</p>${specsTable}`]];
    if (project.category === 'software') {
      const fi = parts.findIndex((x) => x[0] === (project.firmwareTitle || 'Firmware'));
      if (fi > 1) parts.splice(1, 0, parts.splice(fi, 1)[0]);
    }
    const body = parts.map((p, i) => section(parts.length > 1 ? `${i + 1} · ${p[0]}` : p[0], p[1])).join('');

    const gallery = (project.images || [])
      .map((img) => {
        const cap = typeof img === 'string' ? '' : img.cap || '';
        return `<figure><img src="${imgSrc(img)}" alt="${project.title}${cap ? ' — ' + cap : ''}" loading="lazy">${
          cap ? `<figcaption>${cap}</figcaption>` : ''
        }</figure>`;
      })
      .join('');

    return `
      <p class="case-meta">${categoryLabel(project.category)}</p>
      <h2 id="drawer-title">${project.title}</h2>
      <div class="case-tags">${statusTag(project.status)}${tagList(project.tags)}</div>
      ${body}
      ${gallery ? section('Hình ảnh', `<div class="drawer-gallery">${gallery}</div>`) : ''}
    `;
  };

  const focusables = () =>
    drawerPanel
      ? [...drawerPanel.querySelectorAll('button, a[href], [tabindex]:not([tabindex="-1"])')].filter((el) => !el.hidden)
      : [];

  const openProject = (id, { push = true } = {}) => {
    const project = projects.find((p) => p.id === id);
    if (!project || !drawer || !drawerBody) return;
    if (drawer.hidden) lastFocus = document.activeElement;
    drawerBody.innerHTML = renderCase(project);
    drawer.hidden = false;
    document.body.classList.add('drawer-open');
    if (drawerPanel) drawerPanel.scrollTop = 0;
    const closeBtn = drawer.querySelector('.drawer-close');
    if (closeBtn) closeBtn.focus();
    if (push && location.hash !== `#case-${id}`) history.pushState(null, '', `#case-${id}`);
  };

  const closeDrawer = ({ push = true } = {}) => {
    if (!drawer || drawer.hidden) return;
    drawer.hidden = true;
    document.body.classList.remove('drawer-open');
    if (push && location.hash.startsWith('#case-')) history.pushState(null, '', location.pathname + location.search);
    if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
  };

  document.querySelectorAll('[data-drawer-close]').forEach((el) => el.addEventListener('click', () => closeDrawer()));

  window.addEventListener('keydown', (e) => {
    if (!drawer || drawer.hidden || document.querySelector('.lightbox:not([hidden])')) return;
    if (e.key === 'Escape') {
      closeDrawer();
      return;
    }
    if (e.key === 'Tab') {
      const items = focusables();
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  const syncFromHash = () => {
    const m = location.hash.match(/^#case-([\w-]+)$/);
    if (m) openProject(m[1], { push: false });
    else closeDrawer({ push: false });
  };
  window.addEventListener('popstate', syncFromHash);

  /* Featured */
  const featuredRoot = document.querySelector('[data-featured-list]');
  if (featuredRoot) {
    featuredRoot.innerHTML = projects
      .filter((p) => p.featured && p.category !== 'software')
      .map(
        (p) => `
      <button type="button" class="case-card" data-open="${p.id}">
        <div class="case-card-media">${thumbHtml(p)}</div>
        <div class="case-card-body">
          <div class="case-tags">${statusTag(p.status)}${tagList(p.tags)}</div>
          <h3>${p.title}</h3>
          <p>${p.card || p.summary || ''}</p>
          <span class="case-link">Xem chi tiết →</span>
        </div>
      </button>`
      )
      .join('');
  }

  /* Software, Tool */
  const softRoot = document.querySelector('[data-software-list]');
  if (softRoot) {
    softRoot.innerHTML = projects
      .filter((p) => p.category === 'software')
      .map(
        (p) => `
      <button type="button" class="soft-card" data-open="${p.id}">
        <div class="soft-media">${thumbHtml(p)}</div>
        <div class="soft-body">
          <div class="case-tags">${statusTag(p.status)}${tagList(p.tags)}</div>
          <h3>${p.title}</h3>
          <p>${p.card || ''}</p>
          ${p.points ? `<ul class="soft-points">${listHtml(p.points)}</ul>` : ''}
          ${p.stack ? `<p class="soft-stack">${p.stack.join(' · ')}</p>` : ''}
          <span class="case-link">Xem chi tiết →</span>
        </div>
      </button>`
      )
      .join('');
  }

  /* Hero slideshow — AI thumbnails */
  const heroRoot = document.querySelector('[data-hero-slides]');
  if (heroRoot) {
    const slides = projects.filter((p) => p.thumb && p.thumbAI);
    heroRoot.innerHTML =
      slides
        .map(
          (p, i) => `<button type="button" class="hero-slide${i === 0 ? ' is-active' : ''}" data-open="${p.id}" aria-label="${p.title}" tabindex="${i === 0 ? 0 : -1}">
            <img src="${p.thumb}" alt="" ${i === 0 ? 'fetchpriority="high"' : 'loading="lazy"'}>
            <span class="hero-slide-cap">${p.title}</span></button>`
        )
        .join('') +
      `<div class="hero-dots">${slides.map((_, i) => `<button type="button" aria-label="Ảnh ${i + 1}" data-dot="${i}"${i === 0 ? ' class="is-active"' : ''}></button>`).join('')}</div>`;
    const els = [...heroRoot.querySelectorAll('.hero-slide')];
    const dots = [...heroRoot.querySelectorAll('[data-dot]')];
    let cur = 0;
    let timer = null;
    const show = (n) => {
      els[cur].classList.remove('is-active');
      els[cur].tabIndex = -1;
      dots[cur].classList.remove('is-active');
      cur = (n + els.length) % els.length;
      els[cur].classList.add('is-active');
      els[cur].tabIndex = 0;
      dots[cur].classList.add('is-active');
    };
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const start = () => {
      if (!reduce && !timer) timer = setInterval(() => show(cur + 1), 3500);
    };
    const stop = () => {
      clearInterval(timer);
      timer = null;
    };
    heroRoot.addEventListener('mouseenter', stop);
    heroRoot.addEventListener('mouseleave', start);
    heroRoot.addEventListener('focusin', stop);
    heroRoot.addEventListener('focusout', start);
    heroRoot.addEventListener('click', (e) => {
      const d = e.target.closest('[data-dot]');
      if (d) {
        e.stopPropagation();
        show(Number(d.dataset.dot));
      }
    });
    start();
  }

  /* Archive list + filters */
  const filterBar = document.querySelector('[data-filter-bar]');
  const list = document.querySelector('[data-project-grid]');
  let activeFilter = 'all';
  const archive = projects.filter((p) => !p.featured && p.category !== 'software');

  const renderArchive = () => {
    if (!list) return;
    const items = archive.filter((p) => activeFilter === 'all' || p.category === activeFilter);
    list.innerHTML = items.length
      ? items
          .map(
            (p) => `
        <li>
          <button type="button" class="archive-card" data-open="${p.id}">
            <div class="archive-media">${thumbHtml(p)}</div>
            <div class="archive-body">
              <div class="case-tags">${statusTag(p.status)}${tagList(p.tags)}</div>
              <span class="archive-title">${p.title}</span>
              <span class="archive-desc">${p.card || p.summary || ''}</span>
            </div>
          </button>
        </li>`
          )
          .join('')
      : `<li class="archive-empty">Không có dự án nào khác trong nhóm này.</li>`;
  };

  if (filterBar) {
    const used = new Set(archive.map((p) => p.category));
    filterBar.innerHTML = categories
      .filter((c) => c.id === 'all' || used.has(c.id))
      .map(
        (c) =>
          `<button type="button" data-filter="${c.id}" aria-pressed="${c.id === 'all'}" class="${
            c.id === 'all' ? 'is-active' : ''
          }">${c.label}</button>`
      )
      .join('');
    filterBar.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-filter]');
      if (!btn) return;
      activeFilter = btn.getAttribute('data-filter');
      filterBar.querySelectorAll('button').forEach((b) => {
        const on = b === btn;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', String(on));
      });
      renderArchive();
    });
  }

  renderArchive();

  document.addEventListener('click', (e) => {
    const openBtn = e.target.closest('[data-open]');
    if (openBtn) openProject(openBtn.getAttribute('data-open'));
  });

  /* Lightbox — click a drawer image to view it full screen */
  const lb = document.createElement('div');
  lb.className = 'lightbox';
  lb.hidden = true;
  lb.setAttribute('role', 'dialog');
  lb.setAttribute('aria-modal', 'true');
  lb.innerHTML = `<button type="button" class="lightbox-close" aria-label="Đóng">×</button>
    <button type="button" class="lightbox-prev" aria-label="Ảnh trước">‹</button>
    <img alt="">
    <p class="lightbox-cap"></p>
    <button type="button" class="lightbox-next" aria-label="Ảnh sau">›</button>`;
  document.body.appendChild(lb);
  const lbImg = lb.querySelector('img');
  const lbCap = lb.querySelector('.lightbox-cap');
  let lbItems = [];
  let lbIdx = 0;
  const lbShow = (i) => {
    lbIdx = (i + lbItems.length) % lbItems.length;
    const fig = lbItems[lbIdx];
    const im = fig.querySelector('img');
    const cap = fig.querySelector('figcaption');
    lbImg.src = im.currentSrc || im.src;
    lbImg.alt = im.alt;
    lbCap.innerHTML = `${cap ? cap.textContent : ''}<span class="lightbox-count">${lbIdx + 1} / ${lbItems.length}</span>`;
    const multi = lbItems.length > 1;
    lb.querySelector('.lightbox-prev').hidden = !multi;
    lb.querySelector('.lightbox-next').hidden = !multi;
  };
  const lbClose = () => {
    lb.hidden = true;
    lbImg.removeAttribute('src');
  };
  if (drawerBody) {
    drawerBody.addEventListener('click', (e) => {
      const im = e.target.closest('.drawer-gallery img');
      if (!im) return;
      lbItems = [...drawerBody.querySelectorAll('.drawer-gallery figure')];
      lb.hidden = false;
      lbShow(lbItems.indexOf(im.closest('figure')));
      lb.querySelector('.lightbox-close').focus();
    });
  }
  lb.addEventListener('click', (e) => {
    if (e.target.closest('.lightbox-prev')) lbShow(lbIdx - 1);
    else if (e.target.closest('.lightbox-next')) lbShow(lbIdx + 1);
    else if (e.target.closest('.lightbox-close') || e.target === lb) lbClose();
  });
  window.addEventListener(
    'keydown',
    (e) => {
      if (lb.hidden) return;
      if (e.key === 'Escape') lbClose();
      else if (e.key === 'ArrowLeft') lbShow(lbIdx - 1);
      else if (e.key === 'ArrowRight') lbShow(lbIdx + 1);
      else if (e.key !== 'Tab') return;
      if (e.key === 'Tab') {
        e.preventDefault();
        return;
      }
      e.preventDefault();
      e.stopImmediatePropagation();
    },
    true
  );

  syncFromHash();
})();
