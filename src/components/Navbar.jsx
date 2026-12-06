import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const deanLinks = [
    { to: '/dean', label: 'Dashboard', end: true },
    { to: '/dean/schedules', label: 'Schedules' },
    { to: '/dean/room-checks', label: 'Room Checks' },
    { to: '/dean/explanations', label: 'Explanations' },
    { to: '/dean/summary', label: 'Monthly Summary' },
  ];

  const facultyLinks = [
    { to: '/faculty', label: 'Dashboard', end: true },
    { to: '/faculty/schedules', label: 'My Schedules' },
    { to: '/faculty/room-checks', label: 'My Room Checks' },
    { to: '/faculty/explanations', label: 'My Explanations' },
    { to: '/faculty/summary', label: 'My Summary' },
  ];

  const links = user?.role === 'dean' ? deanLinks : facultyLinks;

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <NavLink to="/" className="brand" onClick={() => setOpen(false)}>
          SilidCheck
        </NavLink>

        <button className="nav-toggle" onClick={() => setOpen(!open)} aria-label="Toggle Menu">
          {open ? 'Close' : 'Menu'}
        </button>

        <nav className={`nav-links ${open ? 'open' : ''}`}>
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </NavLink>
          ))}

          <div className="nav-user">
            <span>{user?.full_name} ({user?.role})</span>
            <button className="btn btn-secondary btn-sm" onClick={handleLogout}>
              Logout
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
}