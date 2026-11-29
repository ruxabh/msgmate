
import React from 'react';
import { Link, NavLink } from 'react-router-dom';

const navLinks = [
  { name: 'Dashboard', path: '/' },
  { name: 'Add Message', path: '/add-message' },
  { name: 'Add Contact', path: '/add-contact' },
  { name: 'Add Group', path: '/add-group' },
  { name: 'Add Library', path: '/add-library' },
];

function Header() {
  return (
    <header className="w-full bg-[#123C3A] shadow-lg">
      <div className="max-w-[1600px] mx-auto px-5 sm:px-8 py-5 flex flex-col lg:flex-row items-center justify-between gap-5">

        <Link
          to="/"
          className="flex items-center no-underline"
          aria-label="MsgMate home"

        >
            <div className="bg-white rounded-xl px-3 py-1">
            <img
              src="/msgmate-logo.png"
              alt="MsgMate Logo"
              className="h-14 w-auto max-w-[200px] object-contain"
            />
          </div>
         
        </Link>

        <nav
          className="w-full lg:w-auto flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0"
          aria-label="Main navigation"
        >
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === '/'}
              className={({ isActive }) =>
                `whitespace-nowrap px-5 py-4 rounded-2xl text-sm font-semibold transition-all duration-300 ${
                  isActive
                    ? 'bg-[#1C6258] text-white shadow-inner border border-[#368777]'
                    : 'text-[#D0E5DE] hover:bg-[#20534C] hover:text-white'
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </nav>

      </div>
    </header>
  );
}

export default Header;

