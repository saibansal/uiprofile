'use client';

import { useState, useMemo } from 'react';

const ITEMS_PER_PAGE = 9;

const CATEGORY_FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'wordpress', label: 'WordPress' },
  { id: 'react', label: 'React & JS' },
  { id: 'uiux', label: 'UI / UX' },
  { id: 'html', label: 'HTML5 / CSS3' },
];

const GRADIENT_CLASSES = ['g1', 'g2', 'g3', 'g4'];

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
  if (category === 'react') return haystack.includes('react') || haystack.includes('javascript');
  if (category === 'uiux') return haystack.includes('ui') || haystack.includes('ux');
  if (category === 'html') return haystack.includes('html') || haystack.includes('bootstrap');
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
  const [viewMode, setViewMode] = useState('grid');
  const [activeCategory, setActiveCategory] = useState('all');
  const [featuredQuery, setFeaturedQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [previewProject, setPreviewProject] = useState(null);

  const filteredProjects = useMemo(() => {
    const q = featuredQuery.trim().toLowerCase();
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
  }, [projects, activeCategory, featuredQuery]);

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

  const handlePageChange = (page) => {
    if (page < 1 || page > totalPages || page === safePage) return;
    setCurrentPage(page);
    const workSection = document.getElementById('work');
    if (workSection && workSection.getBoundingClientRect().top < 0) {
      workSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="work">
      <div className="container">
        <div className="sec-head">
          <span className="eyebrow reveal">02 — Selected work</span>
          <h2 className="sec-title reveal" style={{ '--d': '0.1s' }}>
            Projects I&apos;m <span className="grad">proud of</span>
          </h2>
          <p className="sec-sub reveal" style={{ '--d': '0.2s' }}>
            Real-world WordPress e-commerce portals, ReactJS interfaces, and responsive front-end builds.
          </p>
        </div>

        <div className="work-toolbar reveal">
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

          <div className="work-toolbar-right">
            <span className="featured-count">
              {filteredProjects.length} of {projects.length}
            </span>
            <input
              type="text"
              className="directory-search"
              placeholder="Search projects..."
              value={featuredQuery}
              onChange={(e) => {
                setFeaturedQuery(e.target.value);
                setCurrentPage(1);
              }}
              aria-label="Filter featured projects"
            />
            <div className="view-toggle" role="group" aria-label="Featured projects layout">
              <button
                type="button"
                className={`view-toggle-btn ${viewMode === 'grid' ? 'active' : ''}`}
                onClick={() => setViewMode('grid')}
                aria-pressed={viewMode === 'grid'}
              >
                <i className="fas fa-th-large"></i> Grid
              </button>
              <button
                type="button"
                className={`view-toggle-btn ${viewMode === 'list' ? 'active' : ''}`}
                onClick={() => setViewMode('list')}
                aria-pressed={viewMode === 'list'}
              >
                <i className="fas fa-list"></i> List
              </button>
            </div>
          </div>
        </div>

        {filteredProjects.length > 0 ? (
          <>
            {viewMode === 'list' ? (
              <div className="projects-list-compact">
                {paginatedProjects.map((project) => (
                  <article key={`${safePage}-${project.id}`} className="spot project-row-compact">
                    <div
                      className={`project-thumb-compact ${project.image ? 'is-clickable' : ''}`}
                      onClick={() => project.image && setPreviewProject(project)}
                      title={project.image ? 'Click to preview screenshot' : undefined}
                    >
                      {project.image ? (
                        <img src={project.image} alt={project.title} loading="lazy" />
                      ) : (
                        <div className="project-thumb-icon">
                          <i className="fas fa-laptop-code"></i>
                        </div>
                      )}
                    </div>

                    <div>
                      <div className="project-row-head">
                        <h3>{project.title}</h3>
                        {project.duration && (
                          <span className="project-duration-badge">{project.duration}</span>
                        )}
                      </div>
                      <p className="project-desc-compact">{project.description}</p>
                      <div className="tags" style={{ marginTop: 0 }}>
                        {(project.tags || []).map((tag) => (
                          <span key={tag}>{tag}</span>
                        ))}
                      </div>
                    </div>

                    {project.url && (
                      <div className="project-row-action">
                        <a
                          href={project.url}
                          target="_blank"
                          rel="noreferrer"
                          className="btn-visit"
                        >
                          Visit <i className="fas fa-external-link-alt"></i>
                        </a>
                      </div>
                    )}
                  </article>
                ))}
              </div>
            ) : (
              <div className="work-grid">
                {paginatedProjects.map((project, idx) => {
                  const gradClass = GRADIENT_CLASSES[idx % GRADIENT_CLASSES.length];
                  return (
                    <article key={`${safePage}-${project.id}`} className="spot work">
                      <div
                        className={`shot ${!project.image ? gradClass : ''} ${project.image ? 'is-clickable' : ''}`}
                        onClick={() => project.image && setPreviewProject(project)}
                        title={project.image ? 'Click to preview screenshot' : undefined}
                      >
                        <div className="bar">
                          <i></i>
                          <i></i>
                          <i></i>
                        </div>
                        {project.image ? (
                          <img src={project.image} alt={project.title} loading="lazy" />
                        ) : (
                          <div className="art">
                            <i className="fas fa-laptop-code"></i>
                          </div>
                        )}
                        {project.image && (
                          <span className="shot-hover-pill">Preview screenshot ↗</span>
                        )}
                      </div>

                      <div className="work-info">
                        <div className="work-info-top">
                          <h3>{project.title}</h3>
                          {project.duration && (
                            <span className="project-duration-badge">{project.duration}</span>
                          )}
                        </div>
                        <p>{project.description}</p>

                        {project.responsibilities && project.responsibilities.length > 0 && (
                          <ul className="work-resp">
                            {project.responsibilities.slice(0, 3).map((item, rIdx) => (
                              <li key={rIdx}>{item}</li>
                            ))}
                          </ul>
                        )}

                        <div className="work-footer">
                          <div className="tags">
                            {(project.tags || []).slice(0, 3).map((tag) => (
                              <span key={tag}>{tag}</span>
                            ))}
                          </div>
                          {project.url && (
                            <a
                              href={project.url}
                              target="_blank"
                              rel="noreferrer"
                              className="btn-visit"
                            >
                              Live <i className="fas fa-external-link-alt"></i>
                            </a>
                          )}
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}

            {totalPages > 1 && (
              <nav className="projects-pagination" aria-label="Projects pagination">
                <span className="pagination-summary">
                  Showing {startIndex + 1}–{Math.min(startIndex + ITEMS_PER_PAGE, filteredProjects.length)} of {filteredProjects.length} projects
                </span>
                <div className="pagination-controls">
                  <button
                    type="button"
                    className="pagination-btn"
                    onClick={() => handlePageChange(safePage - 1)}
                    disabled={safePage === 1}
                    aria-label="Previous page"
                  >
                    <i className="fas fa-chevron-left"></i> Prev
                  </button>

                  {pageNumbers.map((item) =>
                    typeof item === 'number' ? (
                      <button
                        key={item}
                        type="button"
                        className={`pagination-btn ${item === safePage ? 'active' : ''}`}
                        onClick={() => handlePageChange(item)}
                        aria-label={`Page ${item}`}
                        aria-current={item === safePage ? 'page' : undefined}
                      >
                        {item}
                      </button>
                    ) : (
                      <span key={item} className="pagination-ellipsis" aria-hidden="true">
                        …
                      </span>
                    )
                  )}

                  <button
                    type="button"
                    className="pagination-btn"
                    onClick={() => handlePageChange(safePage + 1)}
                    disabled={safePage === totalPages}
                    aria-label="Next page"
                  >
                    Next <i className="fas fa-chevron-right"></i>
                  </button>
                </div>
              </nav>
            )}
          </>
        ) : (
          <p style={{ color: 'var(--muted)', textAlign: 'center', padding: '2.5rem 0' }}>
            No matching featured projects found.
          </p>
        )}
      </div>

      {previewProject && (
        <div className="project-modal-backdrop" onClick={() => setPreviewProject(null)}>
          <div className="project-modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="project-modal-header">
              <div>
                <h4>{previewProject.title}</h4>
                {previewProject.url && <p>{previewProject.url}</p>}
              </div>
              <button
                type="button"
                className="icon-btn"
                onClick={() => setPreviewProject(null)}
                aria-label="Close preview"
              >
                <i className="fas fa-times"></i>
              </button>
            </div>
            <div className="project-modal-body">
              <img src={previewProject.image} alt={previewProject.title} />
            </div>
            {previewProject.url && (
              <div className="project-modal-footer">
                <a
                  href={previewProject.url}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-primary btn-sm"
                >
                  Visit Live Site <i className="fas fa-external-link-alt"></i>
                </a>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
