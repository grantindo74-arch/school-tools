import { useEffect, useState } from 'react';
import { HubPage } from './pages/HubPage';
import { Math9Page } from './tools/math9/Math9Page';

function normalizeRoute(hash: string): string {
  if (hash === '#/math-9' || hash.startsWith('#/math-9/')) {
    return '#/math-9';
  }
  return '#/';
}

export function App() {
  const [route, setRoute] = useState<string>(() =>
    normalizeRoute(window.location.hash),
  );

  useEffect(() => {
    const onHashChange = () => {
      setRoute(normalizeRoute(window.location.hash));
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = (target: string) => {
    window.location.hash = target;
    setRoute(normalizeRoute(target));
  };

  return (
    <div className="app-shell">
      <nav className="topbar no-print" aria-label="Primary navigation">
        <div className="topbar-inner">
          <a
            href="#/"
            className="brand"
            onClick={(e) => {
              e.preventDefault();
              navigate('#/');
            }}
          >
            <span className="brand-mark">ST</span>
            <span>School Tools</span>
          </a>

          <div className="nav-crumb">
            {route === '#/math-9' ? (
              <>
                <a
                  href="#/"
                  className="nav-link"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('#/');
                  }}
                >
                  All Courses
                </a>
                <span>/</span>
                <span>Grade 9 Honors Math</span>
              </>
            ) : (
              <span>Course Hub</span>
            )}
          </div>
        </div>
      </nav>

      {route === '#/math-9' ? (
        <Math9Page />
      ) : (
        <HubPage onNavigate={navigate} />
      )}

      <footer className="footer-note no-print">
        School Tools · Paper-first procedural fluency practice
      </footer>
    </div>
  );
}
