import React from "react";
import "./index.css";

function App() {
  return (
    <div className="container">
      <header>
        <div className="logo">
          RARE<span style={{ color: "var(--primary-gold)" }}>YELLOW</span>
        </div>
        <nav>
          <a
            href="https://locus.rareyellow.com"
            className="secondary-button"
            target="_blank"
            rel="noopener noreferrer"
          >
            Try Locus →
          </a>
        </nav>
      </header>

      <main className="hero">
        <div className="badge">Emerging Tech Engineering</div>
        <h1>
          Building the <span className="accent-text">Future</span> of
          Intelligence.
        </h1>
        <p>
          We partner with ambitious teams to architect, build, and scale the
          next generation of intelligent systems. From niche abstractions to
          global clusters.
        </p>
        <div className="actions">
          <a href="https://locus.rareyellow.com" className="cta-button">
            Launch Locus
          </a>
          <a href="mailto:hello@rareyellow.com" className="secondary-button">
            Contact Us
          </a>
        </div>
      </main>

      <footer>
        <div>© 2026 Rare Yellow. Proprietary & Confidential.</div>
        <div>
          <a href="#" style={{ marginRight: "1rem" }}>
            Twitter
          </a>
          <a href="#">LinkedIn</a>
        </div>
      </footer>
    </div>
  );
}

export default App;
