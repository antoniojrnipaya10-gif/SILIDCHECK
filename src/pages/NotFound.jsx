import React from 'react';
import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="container" style={{ textAlign: 'center', paddingTop: '3rem' }}>
      <h1>404 — Page Not Found</h1>
      <p style={{ color: 'var(--muted)', margin: '0.75rem 0 1.25rem' }}>
        The page you requested does not exist.
      </p>
      <Link to="/" className="btn btn-primary">Back to Dashboard</Link>
    </div>
  );
}