import { NavLink, useNavigate } from 'react-router';
import Icon from '../ui/Icon';
import { NAV_LINKS } from './navLinks';
import { useAuth } from '../../context/AuthContext';

export default function MobileNavigation({ open, onNavigate }) {
  const { user, isLocalSession, logout } = useAuth();
  const navigate = useNavigate();
  if (!open) return null;

  const signOut = () => {
    logout();
    onNavigate();
    navigate('/');
  };

  return (
    <nav id="mobile-nav" aria-label="Mobile" className="border-t border-line/60 bg-bg md:hidden">
      <ul className="mx-auto flex max-w-page flex-col px-4 py-3 sm:px-6">
        {NAV_LINKS.map(({ to, label }) => (
          <li key={to}>
            <NavLink
              to={to}
              end
              onClick={onNavigate}
              className={({ isActive }) =>
                `block rounded-md px-2 py-3 text-sm font-semibold uppercase tracking-[0.16em] transition-colors ${
                  isActive ? 'text-primary' : 'text-ink hover:bg-raised'
                }`
              }
            >
              {label}
            </NavLink>
          </li>
        ))}
        <li>
          {user ? (
            <button
              type="button"
              onClick={signOut}
              className="flex w-full items-center gap-2 rounded-md px-2 py-3 text-left text-sm font-semibold uppercase tracking-[0.16em] text-ink transition-colors hover:bg-raised"
            >
              <Icon name="logOut" className="h-4 w-4" />
              Sign out ({user.name}){isLocalSession ? ' · Local' : ''}
            </button>
          ) : (
            <NavLink
              to="/login"
              onClick={onNavigate}
              className="flex items-center gap-2 rounded-md px-2 py-3 text-sm font-semibold uppercase tracking-[0.16em] text-ink transition-colors hover:bg-raised"
            >
              <Icon name="user" className="h-4 w-4" />
              Sign in
            </NavLink>
          )}
        </li>
      </ul>
    </nav>
  );
}
