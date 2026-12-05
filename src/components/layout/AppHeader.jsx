import { useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router';
import Icon from '../ui/Icon';
import IconButton from '../ui/IconButton';
import MobileNavigation from './MobileNavigation';
import { NAV_LINKS } from './navLinks';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';

export default function AppHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const { user, isLocalSession, logout } = useAuth();
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const openSearch = () => {
  if (pathname === '/discover') document.getElementById('discover-search')?.focus();
  else navigate('/discover');
};

  const signOut = () => {
    logout();
    setMenuOpen(false);
    navigate('/');
  };

  return (
    <header className="sticky top-0 z-40 border-b border-line/60 bg-bg/85 backdrop-blur">
      <div className="mx-auto grid h-16 max-w-page grid-cols-[auto_1fr_auto] items-center gap-4 px-4 sm:px-6 lg:h-20 lg:px-10">
        <Link
          to="/"
          aria-label="MASREFLIX home"
          onClick={() => setMenuOpen(false)}
          className="font-display text-3xl leading-none tracking-display text-primary transition-colors hover:text-primary-hover sm:text-4xl"
        >
          MASREFLIX
        </Link>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center justify-center gap-6 lg:gap-9">
            {NAV_LINKS.map(({ to, label }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  end
                  className={({ isActive }) =>
                    `relative block py-2 text-[11px] font-semibold uppercase tracking-[0.18em] transition-colors after:absolute after:-bottom-0.5 after:left-0 after:right-0 after:h-px after:transition-colors ${
                      isActive
                        ? 'text-ink after:bg-ink'
                        : 'text-muted after:bg-transparent hover:text-ink hover:after:bg-line'
                    }`
                  }
                >
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center justify-end gap-1">
          <span className="mx-2 hidden h-5 w-px bg-line md:block" aria-hidden="true" />
          <IconButton label="Search movies" onClick={openSearch}><Icon name="search" /></IconButton>
          <IconButton label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'} onClick={toggleTheme}>
            <Icon name={theme === 'dark' ? 'sun' : 'moon'} />
          </IconButton>
          {user ? (
            <>
              <span className="hidden items-center gap-2 rounded-md border border-line bg-surface px-2.5 py-1.5 sm:inline-flex" title={user.email}>
                <span aria-hidden="true" className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-[11px] font-bold text-on-primary">
                  {user.name.charAt(0).toUpperCase()}
                </span>
                <span className="max-w-[7rem] truncate text-xs font-semibold">{user.name}</span>
                {isLocalSession && (
                  <span
                    title="Saved on this device only"
                    className="rounded bg-primary/15 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-primary"
                  >
                    Local
                  </span>
                )}
              </span>
              <IconButton label="Sign out" onClick={signOut}><Icon name="logOut" /></IconButton>
            </>
          ) : (
            <Link
              to="/login"
              aria-label="Sign in"
              title="Sign in"
              onClick={() => setMenuOpen(false)}
              className="hidden h-10 w-10 items-center justify-center rounded-md text-muted transition-colors hover:bg-raised hover:text-ink sm:inline-flex"
            >
              <Icon name="user" />
            </Link>
          )}
          <IconButton
            label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            className="md:hidden"
            onClick={() => setMenuOpen((o) => !o)}
          >
            <Icon name={menuOpen ? 'close' : 'menu'} />
          </IconButton>
        </div>
      </div>
      <MobileNavigation open={menuOpen} onNavigate={() => setMenuOpen(false)} />
    </header>
  );
}
