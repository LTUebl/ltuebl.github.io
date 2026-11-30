// LTU Experimental Biomechanics Laboratory (EBL) Overview Website App Script
// Interactive rendering, filtering and searching

document.addEventListener('DOMContentLoaded', () => {
  const data = window.EBL_DATA || {};
  
  // Theme Toggle
  initTheme();
  
  // Render Dynamic Sections
  renderSimulations(data.simulations || []);
  renderKeenCards(data.keenCards || []);
  renderPosters(data.posters || []);
  renderPublications(data.publications || {});
  
  // Initialize Filter & Search Listeners
  initFiltersAndSearch();
  
  // Initialize Smooth Scrolling & Tab Navigation
  initNavigation();
});

// Theme Management - Default Light Mode
function initTheme() {
  document.documentElement.setAttribute('data-theme', 'light');
  localStorage.setItem('ebl_theme', 'light');
}

// Render Interactive Simulations
function renderSimulations(sims) {
  const container = document.getElementById('simulationsGrid');
  if (!container) return;
  
  container.innerHTML = sims.map(sim => `
    <article class="sim-card" data-id="${sim.id}" data-category="${sim.category || 'all'}">
      <div class="sim-card-image" style="background:#FFFFFF;">
        <img src="${sim.image}" alt="${sim.title}" loading="lazy" style="background:#FFFFFF; object-fit:contain;" onerror="this.src='EBL_Home.png'">
        <span class="sim-card-badge">${sim.badge}</span>
      </div>
      <div class="sim-card-content">
        <h3 class="sim-title">${sim.title}</h3>
        <h4 class="sim-subtitle">${sim.subtitle}</h4>
        <p class="sim-desc">${sim.description}</p>
        ${(sim.courseLinks && sim.courseLinks.length) ? `
          <div class="sim-course-links">
            ${sim.courseLinks.map(cl => `<a href="${cl.href}" class="course-link-pill"><i class="bi bi-journal-code"></i> ${cl.label}</a>`).join('')}
          </div>
        ` : ''}
        <div class="sim-actions">
          <a href="${sim.url}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">
            <i class="bi bi-box-arrow-up-right"></i> ${sim.actionLabel || 'Launch Simulation'}
          </a>
          ${sim.secondaryUrl ? `
            <a href="${sim.secondaryUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">
              <i class="bi bi-file-earmark-slides"></i> ${sim.secondaryLabel || 'Slides (PDF)'}
            </a>
          ` : ''}
          ${sim.repo ? `
            <a href="${sim.repo}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm" title="View Source on GitHub">
              <i class="bi bi-github"></i>
            </a>
          ` : ''}
        </div>
      </div>
    </article>
  `).join('');
}

// Render KEEN Cards
function renderKeenCards(cards) {
  const container = document.getElementById('keenCardsGrid');
  if (!container) return;
  
  container.innerHTML = cards.map(c => `
    <article class="keen-card ${c.featured ? 'featured-card' : ''}" data-category="${c.category}" data-id="${c.id}">
      <div class="keen-card-image" style="background:#FFFFFF;">
        <img src="${c.image || 'KEEN_SkillsetMindset.png'}" alt="${c.title}" loading="lazy" style="background:#FFFFFF; object-fit:contain;" onerror="this.src='KEEN_SkillsetMindset.png'">
        <span class="keen-card-badge">${c.category}</span>
      </div>
      <div class="keen-card-content">
        <div class="keen-card-header">
          <span class="keen-card-num"><i class="bi bi-card-heading"></i> Card #${c.id}</span>
          ${c.featured ? '<span class="featured-tag"><i class="bi bi-star-fill"></i> Featured</span>' : ''}
        </div>
        <h3 class="keen-card-title">${c.title}</h3>
        <div class="keen-card-course"><i class="bi bi-journal-bookmark"></i> ${c.courses}</div>
        <p class="keen-card-desc">${c.description}</p>
        <div class="keen-card-footer">
          <span class="keen-engagement" title="${c.engagements} peer educator engagements">
            <i class="bi bi-heart-fill"></i> ${c.engagements} Engagements
          </span>
          <a href="${c.url}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">
            <span>View on KEEN</span> <i class="bi bi-arrow-up-right"></i>
          </a>
        </div>
      </div>
    </article>
  `).join('');
}

// Render Posters
function renderPosters(posters) {
  const container = document.getElementById('postersGrid');
  if (!container) return;
  
  container.innerHTML = posters.map(p => `
    <article class="poster-card" data-category="${p.category}" data-id="${p.id}">
      <a href="${p.pdf}" target="_blank" rel="noopener noreferrer" class="poster-thumbnail-wrap" style="background:#FFFFFF; display:block;">
        <img src="${p.thumbnail}" alt="${p.title}" loading="lazy" style="background:#FFFFFF; object-fit:contain;" onerror="this.src='EBL_Research.png'">
      </a>
      <div class="poster-content">
        <h3 class="poster-title">${p.title}</h3>
        <p class="poster-authors"><i class="bi bi-people"></i> ${p.authors}</p>
        <p class="poster-venue"><i class="bi bi-geo-alt"></i> ${p.venue}${p.year ? ` &middot; ${p.year}` : ''}</p>
        <p class="poster-desc">${p.description}</p>
        
        <div class="poster-footer">
          <a href="${p.pdf}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">
            <i class="bi bi-file-earmark-pdf"></i> View PDF
          </a>
          <a href="${p.pdf}" download class="btn btn-primary btn-sm" title="Download Poster PDF">
            <i class="bi bi-download"></i> Download PDF
          </a>
        </div>
      </div>
    </article>
  `).join('');
}

// Render Publications with Verified CV Links
function renderPublications(pubsObj) {
  const container = document.getElementById('publicationsList');
  if (!container) return;
  
  const pubs = pubsObj.publications || [];
  const books = pubsObj.books || [];
  const recentAbstracts = pubsObj.recentAbstracts || [];
  const invitedTalks = pubsObj.invitedTalks || [];
  const outreach = pubsObj.outreach || [];
  
  let html = '';
  
  // 1. Books & Research Monographs
  if (books.length > 0) {
    html += `
      <div style="margin-bottom: 28px;">
        <h4 style="font-size: 1.15rem; margin-bottom: 14px; color: var(--primary);">
          <i class="bi bi-book-half"></i> Books &amp; Research Monographs
        </h4>
        <div style="display: flex; flex-direction: column; gap: 12px;">
          ${books.map(b => `
            <div class="pub-item">
              <span class="pub-number" style="color: var(--primary);"><i class="bi bi-bookmark-star-fill"></i></span>
              <div style="flex-grow: 1;">
                <p class="pub-citation-text">${b.citation}</p>
                <div class="pub-badge-row">
                  <span class="pub-chip">${b.type}</span>
                  <span class="pub-chip"><i class="bi bi-calendar3"></i> ${b.year}</span>
                  ${b.link ? `<a href="${b.link}" target="_blank" rel="noopener noreferrer" class="link-chip" style="font-size:0.78rem; font-weight:700; color:var(--primary);"><i class="bi bi-box-arrow-up-right"></i> Publisher &amp; DOI Link</a>` : ''}
                </div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  // 2. Recent Conference Proceedings & Abstracts in Preparation (2025-2027)
  if (recentAbstracts.length > 0) {
    html += `
      <div style="margin-bottom: 28px;">
        <h4 style="font-size: 1.15rem; margin-bottom: 14px; color: var(--primary);">
          <i class="bi bi-journal-plus"></i> Recent Conference Proceedings &amp; Abstracts in Preparation (2025&ndash;2027)
        </h4>
        <div style="display: flex; flex-direction: column; gap: 12px;">
          ${recentAbstracts.map((a, idx) => {
            const isPrep = (a.status || '').toLowerCase().includes('prep');
            const isPub = (a.status || '').toLowerCase().includes('published');
            const statusStyle = isPrep
              ? 'background:rgba(0, 121, 194, 0.12); color:var(--accent); border-color:rgba(0, 121, 194, 0.35);'
              : (isPub ? 'background:rgba(0, 45, 98, 0.1); color:var(--primary); border-color:rgba(0, 45, 98, 0.3);' : '');
            return `
              <div class="pub-item" data-year="${a.year || ''}">
                <span class="pub-number">${a.number || idx + 1}.</span>
                <div style="flex-grow: 1;">
                  <p class="pub-citation-text">${a.citation || a.title || ''}</p>
                  <div class="pub-badge-row">
                    ${a.year ? `<span class="pub-chip"><i class="bi bi-calendar3"></i> ${a.year}</span>` : ''}
                    ${a.venue ? `<span class="pub-chip"><i class="bi bi-building"></i> ${a.venue}</span>` : ''}
                    ${a.status ? `<span class="pub-chip" style="${statusStyle}"><i class="bi bi-check2-square"></i> ${a.status}</span>` : ''}
                    ${a.link ? `<a href="${a.link}" ${a.link.startsWith('#') ? '' : 'target="_blank" rel="noopener noreferrer"'} class="link-chip" style="font-size:0.78rem; font-weight:700; color:var(--primary);"><i class="bi bi-box-arrow-up-right"></i> ${a.linkLabel || 'View Paper'}</a>` : ''}
                  </div>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;
  }

  // 3. Selected Invited Seminars & Formal Presentations (2023-2026)
  if (invitedTalks.length > 0) {
    html += `
      <div style="margin-bottom: 28px;">
        <h4 style="font-size: 1.15rem; margin-bottom: 14px; color: var(--primary);">
          <i class="bi bi-mic-fill"></i> Selected Invited Seminars &amp; Formal Presentations (2023&ndash;2026)
        </h4>
        <div style="display: flex; flex-direction: column; gap: 12px;">
          ${invitedTalks.map(t => {
            const itemLinks = Array.isArray(t.links) && t.links.length
              ? t.links
              : (t.link ? [{ label: t.linkLabel || 'View Resource', url: t.link, icon: (t.link || '').startsWith('#') ? 'bi-arrow-up-right-circle' : 'bi-box-arrow-up-right' }] : []);
            return `
              <div class="pub-item">
                <span class="pub-number" style="color: var(--accent);"><i class="bi bi-easel2-fill"></i></span>
                <div style="flex-grow: 1;">
                  <p class="pub-citation-text">${t.citation || t.title || ''}</p>
                  <div class="pub-badge-row">
                    ${t.date ? `<span class="pub-chip"><i class="bi bi-calendar-event"></i> ${t.date}</span>` : ''}
                    ${t.venue ? `<span class="pub-chip"><i class="bi bi-geo-alt"></i> ${t.venue}</span>` : ''}
                    ${t.badge ? `<span class="pub-chip" style="color:var(--primary); border-color:rgba(0, 45, 98, 0.25);"><i class="bi bi-award"></i> ${t.badge}</span>` : ''}
                    ${itemLinks.map(lnk => {
                      const href = lnk.url || lnk.link || '#';
                      const isInternal = href.startsWith('#');
                      const label = lnk.label || lnk.linkLabel || lnk.title || 'View Resource';
                      const icon = lnk.icon || (isInternal ? 'bi-arrow-up-right-circle' : 'bi-box-arrow-up-right');
                      return `<a href="${href}" ${isInternal ? '' : 'target="_blank" rel="noopener noreferrer"'} class="link-chip" style="font-size:0.78rem; font-weight:700; color:var(--primary); background:#FFFFFF; border-color:var(--primary);"><i class="bi ${icon}"></i> ${label}</a>`;
                    }).join('')}
                  </div>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;
  }

  // 4. Outreach & Public Scholarship
  if (outreach.length > 0) {
    html += `
      <div style="margin-bottom: 28px;">
        <h4 style="font-size: 1.15rem; margin-bottom: 14px; color: var(--primary);">
          <i class="bi bi-broadcast-pin"></i> Outreach &amp; Public Scholarship
        </h4>
        <div style="display: flex; flex-direction: column; gap: 12px;">
          ${outreach.map(o => {
            const itemLinks = Array.isArray(o.links)
              ? o.links
              : (o.link ? [{ label: o.linkLabel || 'Open Resource', url: o.link, icon: 'bi-box-arrow-up-right' }] : []);
            const bodyText = o.title && o.citation && !o.citation.includes(o.title)
              ? `<strong>${o.title}</strong> &mdash; ${o.citation}`
              : (o.citation || o.title || '');
            return `
              <div class="pub-item">
                <span class="pub-number" style="color: var(--primary);"><i class="bi bi-globe-americas"></i></span>
                <div style="flex-grow: 1;">
                  <p class="pub-citation-text">${bodyText}</p>
                  <div class="pub-badge-row">
                    ${o.year ? `<span class="pub-chip">${o.year}</span>` : ''}
                    ${itemLinks.map(lnk => {
                      const href = lnk.url || lnk.link || '#';
                      const label = lnk.label || lnk.linkLabel || lnk.title || 'View Link';
                      const icon = lnk.icon || 'bi-box-arrow-up-right';
                      return `<a href="${href}" target="_blank" rel="noopener noreferrer" class="link-chip" style="font-size:0.78rem; font-weight:700; color:var(--primary); background:#FFFFFF; border-color:var(--primary);"><i class="bi ${icon}"></i> ${label}</a>`;
                    }).join('')}
                  </div>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;
  }
  
  // 5. Peer-Reviewed Journal Articles & Conference Proceedings (44)
  html += `
    <div>
      <h4 style="font-size: 1.15rem; margin-bottom: 14px; color: var(--primary);">
        <i class="bi bi-file-earmark-text"></i> Peer-Reviewed Journal Articles &amp; Conference Proceedings (${pubs.length || 44})
      </h4>
      <div style="display: flex; flex-direction: column; gap: 12px;">
        ${pubs.map(p => `
          <div class="pub-item" data-year="${p.year}">
            <span class="pub-number">${p.number}.</span>
            <div style="flex-grow: 1;">
              <p class="pub-citation-text">${p.citation}</p>
              <div class="pub-badge-row">
                ${p.year ? `<span class="pub-chip"><i class="bi bi-calendar3"></i> ${p.year}</span>` : ''}
                ${p.citations ? `<span class="pub-chip" style="color:var(--primary); font-weight:700;"><i class="bi bi-quote"></i> ${p.citations} Citations</span>` : ''}
                ${p.link ? `
                  <a href="${p.link}" target="_blank" rel="noopener noreferrer" class="link-chip" style="font-size:0.78rem; font-weight:700; color:var(--primary); background:#FFFFFF; border-color:var(--primary);">
                    <i class="bi bi-box-arrow-up-right"></i> View Article / DOI
                  </a>
                ` : ''}
              </div>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
  
  container.innerHTML = html;
}

// Filtering & Searching Logic
function initFiltersAndSearch() {
  // Simulations Filtering
  const simFilterBtns = document.querySelectorAll('#simFilterPills .filter-btn');
  simFilterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      simFilterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      filterSimulations();
    });
  });

  // KEEN Filtering
  const keenFilterBtns = document.querySelectorAll('#keenFilterPills .filter-btn');
  const keenSearch = document.getElementById('keenSearch');
  
  keenFilterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      keenFilterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      filterKeenCards();
    });
  });
  
  if (keenSearch) {
    keenSearch.addEventListener('input', filterKeenCards);
  }
  
  // Posters Filtering
  const posterFilterBtns = document.querySelectorAll('#posterFilterPills .filter-btn');
  const posterSearch = document.getElementById('posterSearch');
  
  posterFilterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      posterFilterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      filterPosters();
    });
  });
  
  if (posterSearch) {
    posterSearch.addEventListener('input', filterPosters);
  }
}

function filterSimulations() {
  const activeBtn = document.querySelector('#simFilterPills .filter-btn.active');
  const category = activeBtn ? activeBtn.getAttribute('data-filter') : 'all';
  const cards = document.querySelectorAll('.sim-card');
  let visibleCount = 0;
  
  cards.forEach(card => {
    const cardCat = card.getAttribute('data-category') || '';
    const matchCategory = (category === 'all') || (cardCat.toLowerCase().includes(category.toLowerCase()));
    
    if (matchCategory) {
      card.style.display = 'flex';
      visibleCount++;
    } else {
      card.style.display = 'none';
    }
  });
  
  const countBadge = document.getElementById('simCountBadge');
  if (countBadge) countBadge.textContent = `${visibleCount} modules shown`;
}

function filterKeenCards() {
  const activeBtn = document.querySelector('#keenFilterPills .filter-btn.active');
  const category = activeBtn ? activeBtn.getAttribute('data-filter') : 'all';
  const query = (document.getElementById('keenSearch')?.value || '').toLowerCase().trim();
  
  const cards = document.querySelectorAll('.keen-card');
  let visibleCount = 0;
  
  cards.forEach(card => {
    const cardCategory = card.getAttribute('data-category') || '';
    const text = card.textContent.toLowerCase();
    const isFeatured = card.classList.contains('featured-card');
    
    let matchCategory = false;
    if (category === 'all') {
      matchCategory = true;
    } else if (category === 'featured') {
      matchCategory = isFeatured;
    } else if (cardCategory.toLowerCase().includes(category.toLowerCase())) {
      matchCategory = true;
    }
    
    const matchQuery = !query || text.includes(query);
    
    if (matchCategory && matchQuery) {
      card.style.display = 'flex';
      visibleCount++;
    } else {
      card.style.display = 'none';
    }
  });
  
  const countEl = document.getElementById('keenCountBadge');
  if (countEl) countEl.textContent = `${visibleCount} cards found`;
}

function filterPosters() {
  const activeBtn = document.querySelector('#posterFilterPills .filter-btn.active');
  const category = activeBtn ? activeBtn.getAttribute('data-filter') : 'all';
  const query = (document.getElementById('posterSearch')?.value || '').toLowerCase().trim();
  
  const posters = document.querySelectorAll('.poster-card');
  let visibleCount = 0;
  
  posters.forEach(poster => {
    const pCategory = poster.getAttribute('data-category') || '';
    const text = poster.textContent.toLowerCase();
    
    const matchCategory = (category === 'all') || (pCategory.toLowerCase().includes(category.toLowerCase()));
    const matchQuery = !query || text.includes(query);
    
    if (matchCategory && matchQuery) {
      poster.style.display = 'flex';
      visibleCount++;
    } else {
      poster.style.display = 'none';
    }
  });
  
  const countEl = document.getElementById('posterCountBadge');
  if (countEl) countEl.textContent = `${visibleCount} posters shown`;
}

// Navigation & Smooth Scroll
function initNavigation() {
  const navLinksList = document.querySelectorAll('.nav-links .nav-item a');
  const sections = document.querySelectorAll('section[id]');
  const sectionToNavMap = {
    courses: 'pillars',
    publications: 'facilities'
  };
  
  window.addEventListener('scroll', () => {
    let current = '';
    const scrollY = window.pageYOffset;
    
    sections.forEach(section => {
      const sectionHeight = section.offsetHeight;
      const sectionTop = section.offsetTop - 120;
      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        current = section.getAttribute('id');
      }
    });
    
    const activeNavId = sectionToNavMap[current] || current;
    
    navLinksList.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${activeNavId}`) {
        link.classList.add('active');
      }
    });
  });
  
  // Mobile drawer toggle
  const mobileBtn = document.getElementById('mobileMenuBtn');
  const headerNavBar = document.querySelector('.header-nav-bar');
  if (mobileBtn && headerNavBar) {
    mobileBtn.addEventListener('click', () => {
      headerNavBar.classList.toggle('mobile-open');
    });
    // Close mobile menu when a nav link is clicked
    document.querySelectorAll('.header-nav-bar .nav-item a').forEach(link => {
      link.addEventListener('click', () => {
        headerNavBar.classList.remove('mobile-open');
      });
    });
  }
}
