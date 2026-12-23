import {
  LibraryBig,
  Menu,
  X,
  ChartNoAxesColumnIncreasing,
  UserRound,
  Award,
  ContactRound,
  ChevronDown,
  Settings,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useProfilePrefetch } from '../features/profile/profileQueries';
import { NavGroup } from './NavGroup';
import { Brand } from './Brand';
import { categories, type CategoryId } from '../data/library';

export function Sidebar({
  activeCategory,
  isLibrary,
  isProgress,
  isAchievements,
  isAccount,
  isProfile,
  signedIn,
  routeKey,
}: {
  activeCategory?: CategoryId;
  isLibrary: boolean;
  isProgress: boolean;
  isAchievements: boolean;
  isAccount: boolean;
  isProfile: boolean;
  signedIn: boolean;
  routeKey: string;
}) {
  const { prefetchProfile, prefetchAccount } = useProfilePrefetch();
  const [expanded, setExpanded] = useState(false);
  const [libraryOpen, setLibraryOpen] = useState(isLibrary || Boolean(activeCategory));
  const toggleRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    setExpanded(false);
    if (isLibrary || activeCategory) setLibraryOpen(true);
  }, [routeKey, isLibrary, activeCategory]);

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
        aria-label="Main navigation"
        data-lenis-prevent
        onKeyDown={(event) => {
          if (event.key === 'Escape' && expanded) {
            setExpanded(false);
            toggleRef.current?.focus();
          }
        }}
      >
        <NavGroup title="Study">
          <div className={`library-nav-row ${isLibrary && !activeCategory ? 'active' : ''}`}>
            <a
              href="#/"
              className="nav-link"
              aria-current={isLibrary && !activeCategory ? 'page' : undefined}
              onClick={() => {
                setLibraryOpen(true);
                setExpanded(false);
              }}
            >
              <LibraryBig aria-hidden="true" />
              <span>Topic library</span>
            </a>
            <button
              type="button"
              className="library-toggle"
              aria-label={libraryOpen ? 'Collapse topic categories' : 'Expand topic categories'}
              aria-expanded={libraryOpen}
              aria-controls="topic-categories"
              onClick={() => setLibraryOpen((open) => !open)}
            >
              <ChevronDown aria-hidden="true" />
            </button>
          </div>
          <div id="topic-categories" className="nav-categories" hidden={!libraryOpen}>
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
          </div>
        </NavGroup>
        <NavGroup title="My learning">
          <a
            href="#/progress"
            className={`nav-link ${isProgress ? 'active' : ''}`}
            aria-current={isProgress ? 'page' : undefined}
            onClick={() => setExpanded(false)}
          >
            <ChartNoAxesColumnIncreasing aria-hidden="true" />
            <span>My progress</span>
          </a>
          <a
            href="#/achievements"
            className={`nav-link ${isAchievements ? 'active' : ''}`}
            aria-current={isAchievements ? 'page' : undefined}
            onClick={() => setExpanded(false)}
          >
            <Award aria-hidden="true" />
            <span>Achievements</span>
          </a>
        </NavGroup>
        <NavGroup title="Account" className="nav-account">
          {signedIn && (
            <a
              href="#/profile"
              onPointerEnter={prefetchProfile}
              onFocus={prefetchProfile}
              className={`nav-link ${isProfile ? 'active' : ''}`}
              aria-current={isProfile ? 'page' : undefined}
              onClick={() => setExpanded(false)}
            >
              <ContactRound aria-hidden="true" />
              <span>My profile</span>
            </a>
          )}
          <a
            href="#/account"
            onPointerEnter={prefetchAccount}
            onFocus={prefetchAccount}
            className={`nav-link ${isAccount ? 'active' : ''}`}
            aria-current={isAccount ? 'page' : undefined}
            onClick={() => setExpanded(false)}
          >
            {signedIn ? <Settings aria-hidden="true" /> : <UserRound aria-hidden="true" />}
            <span>{signedIn ? 'My account' : 'Sign in'}</span>
          </a>
        </NavGroup>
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
