'use client';
import { useState, useMemo } from 'react';

const ITEMS_PER_PAGE = 9;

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
  const [viewMode, setViewMode] = useState('grid'); // 'grid' by default, or 'list'
  const [featuredQuery, setFeaturedQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [previewProject, setPreviewProject] = useState(null);

  const filteredProjects = useMemo(() => {
    const q = featuredQuery.trim().toLowerCase();
    if (!q) return projects;
    return projects.filter(p =>
      (p.title || '').toLowerCase().includes(q) ||
      (p.description || '').toLowerCase().includes(q) ||
      (p.url || '').toLowerCase().includes(q) ||
      (p.tags || []).some(t => t.toLowerCase().includes(q))
    );
  }, [projects, featuredQuery]);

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
    <section id="work" className="work section">
        <div className="container">
            <div className="section-parallax-head" data-parallax="-0.035">
              <div className="section-header reveal" style={{marginBottom: '2.5rem'}}>
                  <span className="section-eyebrow">03 / Selected Work</span>
                  <h2 className="section-title">Featured <span className="text-gradient">Projects</span></h2>
                  <p className="section-subtitle">Key projects spanning WordPress e-commerce, ReactJS, and responsive web development.</p>
              </div>
            </div>

            <div className="featured-toolbar reveal">
                <div className="featured-toolbar-left">
                  <span className="featured-count">{filteredProjects.length} of {projects.length} Projects</span>
                  <input
                    type="text"
                    className="directory-search featured-search"
                    placeholder="Filter featured projects..."
                    value={featuredQuery}
                    onChange={(e) => {
                      setFeaturedQuery(e.target.value);
                      setCurrentPage(1);
                    }}
                    aria-label="Filter featured projects"
                  />
                </div>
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

            {filteredProjects.length > 0 ? (
              <>
                {viewMode === 'list' ? (
                  <div className="projects-list-compact">
                      {paginatedProjects.map(project => (
                        <div key={`${safePage}-${project.id}`} className="project-row-compact glass-card">
                            <div
                              className={`project-thumb-compact ${project.image ? 'is-clickable' : ''}`}
                              onClick={() => project.image && setPreviewProject(project)}
                              title={project.image ? 'Click to preview screenshot' : undefined}
                            >
                                {project.image ? (
                                  <>
                                    <img src={project.image} alt={project.title} loading="lazy" />
                                    <span className="thumb-zoom-hint"><i className="fas fa-expand-alt"></i></span>
                                  </>
                                ) : (
                                  <div className="project-thumb-icon">
                                    <i className="fas fa-laptop-code"></i>
                                  </div>
                                )}
                            </div>

                            <div className="project-row-body">
                                <div className="project-row-head">
                                    <h3>{project.title}</h3>
                                    {project.duration && (
                                      <span className="project-duration-compact">{project.duration}</span>
                                    )}
                                </div>
                                <p className="project-desc-compact">{project.description}</p>
                                {project.responsibilities && project.responsibilities.length > 0 && (
                                  <ul className="project-resp-compact">
                                    {project.responsibilities.map((item, idx) => (
                                      <li key={idx}>{item}</li>
                                    ))}
                                  </ul>
                                )}
                                <div className="project-tags-compact">
                                    {(project.tags || []).map(tag => (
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
                                    className="btn-compact"
                                  >
                                    Visit <i className="fas fa-external-link-alt"></i>
                                  </a>
                              </div>
                            )}
                        </div>
                      ))}
                  </div>
                ) : (
                  <div className="projects-grid-compact">
                      {paginatedProjects.map(project => (
                        <div key={`${safePage}-${project.id}`} className="project-card-compact glass-card">
                            <div
                              className={`project-img-compact ${project.image ? 'is-clickable' : ''}`}
                              onClick={() => project.image && setPreviewProject(project)}
                              title={project.image ? 'Click to preview screenshot' : undefined}
                            >
                                {project.image ? (
                                  <img src={project.image} alt={project.title} loading="lazy" />
                                ) : (
                                  <div className="project-placeholder-compact">
                                    <i className="fas fa-laptop-code"></i>
                                    <span>{project.title}</span>
                                  </div>
                                )}
                                {project.url && (
                                  <a
                                    href={project.url}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="project-grid-link"
                                    title="Open project"
                                    onClick={(e) => e.stopPropagation()}
                                  >
                                    <i className="fas fa-external-link-alt"></i>
                                  </a>
                                )}
                            </div>
                            <div className="project-info-compact">
                                {project.duration && (
                                  <span className="project-duration-compact">{project.duration}</span>
                                )}
                                <h3>{project.title}</h3>
                                <p className="project-desc-compact">{project.description}</p>
                                {project.responsibilities && project.responsibilities.length > 0 && (
                                  <ul className="project-resp-compact">
                                    {project.responsibilities.map((item, idx) => (
                                      <li key={idx}>{item}</li>
                                    ))}
                                  </ul>
                                )}
                                <div className="project-tags-compact">
                                    {(project.tags || []).map(tag => (
                                      <span key={tag}>{tag}</span>
                                    ))}
                                </div>
                                {project.url && (
                                  <div className="project-grid-action">
                                      <a
                                        href={project.url}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="btn-compact"
                                      >
                                        Visit <i className="fas fa-external-link-alt"></i>
                                      </a>
                                  </div>
                                )}
                            </div>
                        </div>
                      ))}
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
                            className="pagination-btn pagination-nav"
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
                              <span key={item} className="pagination-ellipsis" aria-hidden="true">…</span>
                            )
                          )}

                          <button
                            type="button"
                            className="pagination-btn pagination-nav"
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
              <p style={{color: 'var(--text-secondary)', textAlign: 'center', padding: '2rem 0'}}>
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
                        className="project-modal-close"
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
                          className="btn btn-primary"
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
