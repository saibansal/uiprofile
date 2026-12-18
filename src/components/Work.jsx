'use client';

import { useState, useMemo, useEffect } from 'react';

const ITEMS_PER_PAGE = 9;

const CATEGORY_FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'wordpress', label: 'WordPress' },
  { id: 'react', label: 'React & JS' },
  { id: 'uiux', label: 'UI / UX' },
  { id: 'html', label: 'HTML5 / CSS3' },
];

const CARD_BG = ['var(--lilac)', 'var(--green)', 'var(--yellow)'];
const VISUAL_BG = ['var(--blue)', 'var(--pink)', 'var(--green)'];

function matchesCategory(project, category) {
  if (category === 'all') return true;
  const haystack = [
    ...(project.tags || []),
    project.title || '',
    project.description || '',
  ]
    .join(' ')
    .toLowerCase();

  if (category === 'wordpress') return haystack.includes('wordpress');
  if (category === 'react')
    return haystack.includes('react') || haystack.includes('javascript');
  if (category === 'uiux') return haystack.includes('ui') || haystack.includes('ux');
  if (category === 'html')
    return haystack.includes('html') || haystack.includes('bootstrap');
  return true;
}

function getPageNumbers(currentPage, totalPages) {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }
  const pages = [1];
  const start = Math.max(2, currentPage - 1);
  const end = Math.min(totalPages - 1, currentPage + 1);

  if (start > 2) pages.push('ellipsis-left');
  for (let i = start; i <= end; i += 1) pages.push(i);
  if (end < totalPages - 1) pages.push('ellipsis-right');
  pages.push(totalPages);
  return pages;
}

export default function Work({ projects = [] }) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [previewProject, setPreviewProject] = useState(null);

  const featuredProjects = useMemo(() => projects.slice(0, 3), [projects]);

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return projects.filter((p) => {
      if (!matchesCategory(p, activeCategory)) return false;
      if (!q) return true;
      return (
        (p.title || '').toLowerCase().includes(q) ||
        (p.description || '').toLowerCase().includes(q) ||
        (p.url || '').toLowerCase().includes(q) ||
        (p.tags || []).some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [projects, activeCategory, searchQuery]);

  const totalPages = Math.max(1, Math.ceil(filteredProjects.length / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * ITEMS_PER_PAGE;
  const paginatedProjects = useMemo(
    () => filteredProjects.slice(startIndex, startIndex + ITEMS_PER_PAGE),
    [filteredProjects, startIndex]
  );

  const pageNumbers = useMemo(
    () => getPageNumbers(safePage, totalPages),
    [safePage, totalPages]
  );

  useEffect(() => {
    if (!previewProject) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setPreviewProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [previewProject]);

  const handlePageChange = (page) => {
    if (page < 1 || page > totalPages || page === safePage) return;
    setCurrentPage(page);
    const archiveEl = document.getElementById('project-archive');
    if (archiveEl) {
      archiveEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="work">
      <div className="wrap">
        <div className="sec-head rv">
          <h2>
            Selected <mark>work</mark>
          </h2>
          <span className="mono">03 / Featured &amp; Archive ({projects.length})</span>
        </div>

        {featuredProjects.length > 0 && (
          <div className="pwrap">
            {featuredProjects.map((project, idx) => (
              <article
                key={project.id}
                className="box pcard"
                style={{ '--i': idx, background: CARD_BG[idx % CARD_BG.length] }}
              >
                <div className="t">
                  <div>
                    <span className="mono">{project.duration || 'Featured Work'}</span>
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                  </div>
                  <div>
                    <div className="tags" style={{ marginBottom: '18px' }}>
                      {(project.tags || []).slice(0, 4).map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>
                    <div className="pcard-actions">
                      {project.url && (
                        <a
                          href={project.url}
                          target="_blank"
                          rel="noreferrer"
                          className="btn dark sm"
                        >
                          Visit site ↗
                        </a>
                      )}
                      {project.image && (
                        <button
                          type="button"
                          className="btn sm"
                          onClick={() => setPreviewProject(project)}
                        >
                          Preview shot
                        </button>
                      )}
                    </div>
                  </div>
                </div>

                <div
                  className={`v ${project.image ? 'is-clickable' : ''}`}
                  style={{ '--vb': VISUAL_BG[idx % VISUAL_BG.length] }}
                  onClick={() => project.image && setPreviewProject(project)}
                  role={project.image ? 'button' : undefined}
                  tabIndex={project.image ? 0 : undefined}
                  onKeyDown={(e) => {
                    if (project.image && (e.key === 'Enter' || e.key === ' ')) {
                      e.preventDefault();
                      setPreviewProject(project);
                    }
                  }}
                  aria-label={project.image ? `Preview ${project.title}` : undefined}
                >
                  <span className="pnum">{String(idx + 1).padStart(2, '0')}</span>
                  <div className="scr">
                    <div className="dots" aria-hidden="true">
                      <i></i>
                      <i></i>
                      <i></i>
                    </div>
                    {project.image ? (
                      <div className="scr-shot">
                        <img src={project.image} alt={project.title} loading="lazy" />
                      </div>
                    ) : (
                      <>
                        <div className="h"></div>
                        <div className="ln" style={{ width: '88%' }}></div>
                        <div className="ln" style={{ width: '60%' }}></div>
                        <div className="rw">
                          <b></b>
                          <b></b>
                          <b></b>
                        </div>
                      </>
                    )}
                  </div>
                  {project.image && (
                    <span className="shot-pill">Preview screenshot ↗</span>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}

        <div className="archive-block" id="project-archive">
          <div className="box archive-bar rv">
            <div className="filters" role="group" aria-label="Filter projects by category">
              {CATEGORY_FILTERS.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  className={`filter ${activeCategory === cat.id ? 'active' : ''}`}
                  onClick={() => {
                    setActiveCategory(cat.id);
                    setCurrentPage(1);
                  }}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <div className="archive-controls">
              <span className="mono">
                {filteredProjects.length} of {projects.length}
              </span>
              <input
                type="text"
                className="archive-search"
                placeholder="Search projects..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentPage(1);
                }}
                aria-label="Search projects"
              />
            </div>
          </div>

          {filteredProjects.length > 0 ? (
            <>
              <div className="archive-grid">
                {paginatedProjects.map((project) => (
                  <article
                    key={`${safePage}-${project.id}`}
                    className="box arch-card"
                  >
                    <div
                      className={`arch-shot ${project.image ? 'is-clickable' : ''}`}
                      onClick={() => project.image && setPreviewProject(project)}
                      title={project.image ? 'Click to preview screenshot' : undefined}
                    >
                      {project.image ? (
                        <img src={project.image} alt={project.title} loading="lazy" />
                      ) : (
                        <div className="arch-fallback" aria-hidden="true">
                          <i className="fas fa-laptop-code"></i>
                        </div>
                      )}
                      {project.image && (
                        <span className="shot-pill">Preview ↗</span>
                      )}
                    </div>

                    <div className="arch-body">
                      <h3>{project.title}</h3>
                      <p>{project.description}</p>
                      <div className="arch-foot">
                        <div className="tags">
                          {(project.tags || []).slice(0, 2).map((tag) => (
                            <span key={tag}>{tag}</span>
                          ))}
                        </div>
                        {project.url && (
                          <a
                            href={project.url}
                            target="_blank"
                            rel="noreferrer"
                            className="arch-link"
                          >
                            Live ↗
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                ))}
              </div>

              {totalPages > 1 && (
                <nav className="pagination" aria-label="Projects pagination">
                  <span className="mono">
                    Showing {startIndex + 1}–
                    {Math.min(startIndex + ITEMS_PER_PAGE, filteredProjects.length)} of{' '}
                    {filteredProjects.length}
                  </span>
                  <div className="pagination-controls">
                    <button
                      type="button"
                      className="page-btn"
                      onClick={() => handlePageChange(safePage - 1)}
                      disabled={safePage === 1}
                      aria-label="Previous page"
                    >
                      ← Prev
                    </button>

                    {pageNumbers.map((item) =>
                      typeof item === 'number' ? (
                        <button
                          key={item}
                          type="button"
                          className={`page-btn ${item === safePage ? 'active' : ''}`}
                          onClick={() => handlePageChange(item)}
                          aria-label={`Page ${item}`}
                          aria-current={item === safePage ? 'page' : undefined}
                        >
                          {item}
                        </button>
                      ) : (
                        <span key={item} className="mono" aria-hidden="true">
                          …
                        </span>
                      )
                    )}

                    <button
                      type="button"
                      className="page-btn"
                      onClick={() => handlePageChange(safePage + 1)}
                      disabled={safePage === totalPages}
                      aria-label="Next page"
                    >
                      Next →
                    </button>
                  </div>
                </nav>
              )}
            </>
          ) : (
            <div className="box" style={{ background: '#fff', padding: '36px', textAlign: 'center' }}>
              <p className="mono">No matching projects found.</p>
            </div>
          )}
        </div>
      </div>

      {previewProject && (
        <div
          className="modal-backdrop"
          onClick={() => setPreviewProject(null)}
          role="dialog"
          aria-modal="true"
          aria-label={previewProject.title}
        >
          <div className="box modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-head">
              <div>
                <h4>{previewProject.title}</h4>
                {previewProject.url && <span className="mono">{previewProject.url}</span>}
              </div>
              <button
                type="button"
                className="modal-close"
                onClick={() => setPreviewProject(null)}
                aria-label="Close preview"
              >
                ✕
              </button>
            </div>
            <div className="modal-body">
              <img src={previewProject.image} alt={previewProject.title} />
            </div>
            <div className="modal-foot">
              <div className="tags">
                {(previewProject.tags || []).slice(0, 4).map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
              {previewProject.url && (
                <a
                  href={previewProject.url}
                  target="_blank"
                  rel="noreferrer"
                  className="btn dark sm"
                >
                  Visit Live Site ↗
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
