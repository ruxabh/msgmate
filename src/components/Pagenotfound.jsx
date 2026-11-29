import React from 'react';
import { Link } from 'react-router-dom';

function Pagenotfound() {
  return (
    <main className="dashboard-page">
      <section className="panel-card" style={{ maxWidth: 520, margin: '70px auto', textAlign: 'center' }}>
        <p className="eyebrow">404 ERROR</p>
        <h1 style={{ fontSize: 28, fontWeight: 800, marginBottom: 8 }}>Page not found</h1>
        <p style={{ color: '#718096', marginBottom: 22 }}>The page you're looking for doesn't exist or may have moved.</p>
        <Link to="/" className="nav-link active" style={{ display: 'inline-flex' }}>Back to dashboard</Link>
      </section>
    </main>
  );
}

export default Pagenotfound;
