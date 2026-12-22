'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { episodes, categories } from '../lib/episodes';

export default function EpisodesCatalog() {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [query, setQuery] = useState<string>('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return episodes.filter((ep) => {
      const matchesCategory = activeCategory === 'all' || ep.category === activeCategory;
      const matchesQuery = !q || ep.searchText.toLowerCase().includes(q) || ep.title.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [activeCategory, query]);

  const resetFilters = () => {
    setActiveCategory('all');
    setQuery('');
  };

  return (
    <>
      <section className="editorial-header">
        <div className="container editorial-header-inner reveal">
          <div className="eyebrow">
            <span className="eyebrow-rule" aria-hidden="true" />
            <span className="label-sm">MARGAA SHOW · ARCHIVE</span>
          </div>
          <h1 className="display-lg">Sagantaalee Guutuu</h1>
          <p className="body-lg">
            Marii fi qophiiwwan Imala Gootaa hunda maqaa keessummaa ykn gosa sagantaatiin barbaadii daaw&apos;adhu.
          </p>

          <div className="filter-controls">
            <div className="filter-top-row">
              <div className="search-wrap">
                <span className="material-symbols-outlined search-icon" aria-hidden="true">
                  search
                </span>
                <input
                  id="episode-search"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Keessummaa barbaadi..."
                  aria-label="Search episodes"
                  className="search-input"
                />
              </div>

              <div className="filter-chips" role="group" aria-label="Filter episodes by category">
                {categories.map((cat) => {
                  const isSelected = activeCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setActiveCategory(cat)}
                      className={`filter-chip${isSelected ? ' filter-chip-active' : ''}`}
                    >
                      {cat === 'all' ? 'All' : cat}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="results-bar">
              <span className="mono-sm" style={{ color: 'var(--muted)', textTransform: 'uppercase' }}>
                Results
              </span>
              <span className="mono-sm" style={{ color: 'var(--primary)' }}>
                {filtered.length} {filtered.length === 1 ? 'Episode' : 'Episodes'}
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="section-block">
        <div className="container">
          {filtered.length > 0 ? (
            <div className="episodes-grid">
              {filtered.map((ep) => (
                <article key={ep.slug} className="episode-card">
                  <Link href={`/episodes/${ep.slug}`} style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                    <div className={`episode-thumb ${ep.aspect === 'video' ? 'aspect-video' : 'aspect-4-3'}`}>
                      <img src={ep.image} alt={ep.alt} />
                      <span className="duration-badge mono-sm">{ep.time}</span>
                    </div>
                    <div className="episode-body">
                      <span className="label-sm">{ep.kind}</span>
                      <h2 className="title-lg episode-title-link">{ep.title}</h2>
                      <span className="episode-meta-footer">
                        <span>Watch Episode</span>
                        <span className="material-symbols-outlined" style={{ fontSize: 16 }} aria-hidden="true">
                          arrow_forward
                        </span>
                      </span>
                    </div>
                  </Link>
                </article>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <span className="material-symbols-outlined" style={{ fontSize: 36, color: 'var(--muted)' }} aria-hidden="true">
                search_off
              </span>
              <h3 className="headline-md">Sagantaan hin argamne</h3>
              <button type="button" onClick={resetFilters} className="btn-primary">
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
