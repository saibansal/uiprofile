'use client';
import { useState, useMemo } from 'react';

export default function Work({ projects = [], projectLinks }) {
  const [viewMode, setViewMode] = useState('list'); // 'list' by default, or 'grid'
  const [featuredQuery, setFeaturedQuery] = useState('');
  const [previewProject, setPreviewProject] = useState(null);
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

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

  const bootstrapLinks = useMemo(
    () => (projectLinks?.bootstrap || []).map(item => ({ ...item, category: 'bootstrap', categoryLabel: 'Bootstrap' })),
    [projectLinks]
  );
  const htmlLinks = useMemo(
    () => (projectLinks?.html || []).map(item => ({ ...item, category: 'html', categoryLabel: 'HTML' })),
    [projectLinks]
  );

  const allLinks = useMemo(() => [...bootstrapLinks, ...htmlLinks], [bootstrapLinks, htmlLinks]);

  const filteredLinks = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return allLinks.filter(item => {
      const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
      const matchesQuery =
        !query ||
        item.title.toLowerCase().includes(query) ||
        item.url.toLowerCase().includes(query);
      return matchesCategory && matchesQuery;
    });
  }, [allLinks, activeCategory, searchQuery]);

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
                    onChange={(e) => setFeaturedQuery(e.target.value)}
                    aria-label="Filter featured projects"
                  />
                </div>
                <div className="view-toggle" role="group" aria-label="Featured projects layout">
                    <button
                      type="button"
                      className={`view-toggle-btn ${viewMode === 'list' ? 'active' : ''}`}
                      onClick={() => setViewMode('list')}
                      aria-pressed={viewMode === 'list'}
                    >
                      <i className="fas fa-list"></i> List
                    </button>
                    <button
                      type="button"
                      className={`view-toggle-btn ${viewMode === 'grid' ? 'active' : ''}`}
                      onClick={() => setViewMode('grid')}
                      aria-pressed={viewMode === 'grid'}
                    >
                      <i className="fas fa-th-large"></i> Grid
                    </button>
                </div>
            </div>

            {filteredProjects.length > 0 ? (
              viewMode === 'list' ? (
                <div className="projects-list-compact">
                    {filteredProjects.map(project => (
                      <div key={project.id} className="project-row-compact glass-card">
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
                    {filteredProjects.map(project => (
                      <div key={project.id} className="project-card-compact glass-card">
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
              )
            ) : (
              <p style={{color: 'var(--text-secondary)', textAlign: 'center', padding: '2rem 0'}}>
                No matching featured projects found.
              </p>
            )}

            {allLinks.length > 0 && (
              <div className="projects-directory glass-card reveal">
                  <div className="directory-header">
                      <div>
                          <h3>Projects <span className="text-gradient">Undergone</span></h3>
                          <p>
                            {bootstrapLinks.length} Twitter Bootstrap &amp; Responsive links and {htmlLinks.length} HTML links from resume.
                          </p>
                      </div>
                  </div>

                  <div className="directory-controls">
                      <div className="filter-tabs">
                          <button
                            type="button"
                            className={`filter-tab ${activeCategory === 'all' ? 'active' : ''}`}
                            onClick={() => setActiveCategory('all')}
                          >
                            All ({allLinks.length})
                          </button>
                          <button
                            type="button"
                            className={`filter-tab ${activeCategory === 'bootstrap' ? 'active' : ''}`}
                            onClick={() => setActiveCategory('bootstrap')}
                          >
                            Bootstrap &amp; Responsive ({bootstrapLinks.length})
                          </button>
                          <button
                            type="button"
                            className={`filter-tab ${activeCategory === 'html' ? 'active' : ''}`}
                            onClick={() => setActiveCategory('html')}
                          >
                            HTML Links ({htmlLinks.length})
                          </button>
                      </div>

                      <input
                        type="text"
                        className="directory-search"
                        placeholder="Search projects..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        aria-label="Search project links"
                      />
                  </div>

                  <div className="links-grid">
                      {filteredLinks.map((item, idx) => (
                        <a
                          key={`${item.category}-${item.url}-${idx}`}
                          href={item.url}
                          target="_blank"
                          rel="noreferrer"
                          className="project-link-pill"
                          title={item.url}
                        >
                          <span className="project-link-title">{item.title}</span>
                          <span className="project-link-badges">
                            {item.latest && <span className="badge-latest">Latest</span>}
                            <span className="badge-cat">{item.categoryLabel}</span>
                            <i className="fas fa-external-link-alt" style={{fontSize: '0.75rem', opacity: 0.6}}></i>
                          </span>
                        </a>
                      ))}
                  </div>
              </div>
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
