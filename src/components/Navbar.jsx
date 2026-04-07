'use client';

export default function Navbar() {
  return (
    <nav className="nav-container">
      <div className="nav-content">
        <div className="nav-brand">Vision Pro</div>
        <ul className="nav-links">
          <li className="nav-link">Overview</li>
          <li className="nav-link">Technology</li>
          <li className="nav-link">Spatial Experience</li>
          <li className="nav-link">Specs</li>
          <li className="nav-link">Buy</li>
        </ul>
        <div className="nav-cta">Experience Vision Pro</div>
      </div>
    </nav>
  );
}
