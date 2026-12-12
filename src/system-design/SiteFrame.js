import { useEffect } from 'react';
import { InternalLink } from '../router';

export default function SiteFrame({ title, children, board = false }) {
  useEffect(() => {
    document.body.dataset.page = 'doc';
    const previous = document.title;
    document.title = title ? `${title} | Sharon Grossman` : 'Sharon Grossman';
    return () => {
      delete document.body.dataset.page;
      document.title = previous;
    };
  }, [title]);

  return (
    <div className={board ? 'doc doc--board' : 'doc'}>
      <div className="doc-orb doc-orb--a" aria-hidden="true" />
      <div className="doc-orb doc-orb--b" aria-hidden="true" />
      <div className="doc-orb doc-orb--c" aria-hidden="true" />
      <div className="doc-grain" aria-hidden="true" />
      <div className="doc__wrap">
        <header className="topnav">
          <InternalLink to="/" className="topnav__brand">Sharon Grossman</InternalLink>
          <nav className="topnav__links" aria-label="Portfolio">
            <InternalLink to="/system-design-interviews">System design interviews</InternalLink>
          </nav>
        </header>
        {children}
        {board ? null : (
          <footer className="doc-foot">
            <p>
              Sharon Grossman, Senior Software Engineer and Team Lead, Tel Aviv. Architecture, platform engineering, and AI-era engineering. Views his own.
            </p>
            <p>
              Every scenario on these pages is invented practice material. None of it is a real system, a real incident, or an employer interview.
            </p>
          </footer>
        )}
      </div>
    </div>
  );
}
