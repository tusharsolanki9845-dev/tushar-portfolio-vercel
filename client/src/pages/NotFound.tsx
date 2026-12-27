import { ArrowLeft, Compass } from "lucide-react";
import { useLocation } from "wouter";

export default function NotFound() {
  const [, setLocation] = useLocation();

  return (
    <main className="detail-shell not-found-shell" aria-labelledby="not-found-title">
      <nav className="detail-nav" aria-label="404 navigation">
        <div className="wrap detail-nav-inner">
          <a className="brand" href="/">
            tushar<span className="brand-accent">.dev</span>
          </a>
          <a className="detail-back" href="/#projects">
            <ArrowLeft size={15} /> Back to build log
          </a>
        </div>
      </nav>

      <section className="not-found-section">
        <div className="wrap">
          <div className="not-found-card">
            <span className="not-found-badge" aria-hidden="true">
              <Compass size={16} /> Error 404
            </span>
            <p className="not-found-code" aria-hidden="true">404</p>
            <h1 className="detail-title not-found-title" id="not-found-title">
              Page not found.
            </h1>
            <p className="detail-tagline not-found-copy">
              The route you tried to open does not exist or may have been moved. Head back to the portfolio home page or explore the build log.
            </p>
            <div className="not-found-actions">
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => setLocation("/")}
              >
                <ArrowLeft size={15} /> Return home
              </button>
              <a className="btn" href="/#projects">
                View projects
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
