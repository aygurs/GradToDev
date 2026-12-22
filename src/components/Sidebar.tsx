import { LibraryBig, Menu, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Brand } from './Brand';
import { categories, type CategoryId } from '../data/library';

export function Sidebar({
  activeCategory,
  isLibrary,
  routeKey,
}: {
  activeCategory?: CategoryId;
  isLibrary: boolean;
  routeKey: string;
}) {
  const [expanded, setExpanded] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  useEffect(() => setExpanded(false), [routeKey]);

  return (
    <aside className="sidebar">
      <div className="sidebar-top">
        <Brand />
        <button
          ref={toggleRef}
          className="mobile-menu button button-secondary"
          type="button"
          aria-label={expanded ? 'Close navigation' : 'Open navigation'}
          aria-expanded={expanded}
          aria-controls="library-navigation"
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>
      <nav
        id="library-navigation"
        className={`sidebar-nav ${expanded ? 'is-open' : ''}`}
        aria-label="Study library"
        data-lenis-prevent
        onKeyDown={(event) => {
          if (event.key === 'Escape' && expanded) {
            setExpanded(false);
            toggleRef.current?.focus();
          }
        }}
      >
        <a
          href="#/"
          className={`nav-link ${isLibrary && !activeCategory ? 'active' : ''}`}
          aria-current={isLibrary && !activeCategory ? 'page' : undefined}
          onClick={() => setExpanded(false)}
        >
          <LibraryBig aria-hidden="true" />
          <span>Topic library</span>
        </a>
        {categories.map(({ id, navTitle, icon: Icon }) => (
          <a
            href={`#/category/${id}`}
            key={id}
            className={`nav-link ${activeCategory === id ? 'active' : ''}`}
            aria-current={activeCategory === id ? (isLibrary ? 'page' : 'location') : undefined}
            onClick={() => setExpanded(false)}
          >
            <Icon aria-hidden="true" />
            <span>{navTitle}</span>
          </a>
        ))}
      </nav>
      <footer className="site-footer">
        <a href="https://aydev.site" target="_blank" rel="noreferrer">
          Made by aydev
        </a>
        <span>© {new Date().getFullYear()}</span>
      </footer>
    </aside>
  );
}
