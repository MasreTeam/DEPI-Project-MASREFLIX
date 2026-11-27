import { Link } from 'react-router-dom';
import SocialIcon from '../ui/SocialIcon';
import PageContainer from './PageContainer';

// Link groups follow the design reference. Targets are local routes until Discover supports URL filters.
const GROUPS = [
  { title: 'Home', links: [{ label: 'Categories', to: '/discover' }] },
  { title: 'Movies', links: [{ label: 'Genres', to: '/discover' }, { label: 'Trending', to: '/' }, { label: 'New Release', to: '/discover' }, { label: 'Popular', to: '/discover' }] },
  { title: 'Game', links: [{ label: 'Guess the Movie', to: '/game' }] },
  { title: 'Tier List', links: [{ label: 'Rank Movies', to: '/tier-list' }] },
  { title: 'Support', links: [{ label: 'Contact Us', to: '/support' }] },
];
const SOCIAL = [
  { name: 'Facebook', icon: 'facebook' },
  { name: 'X', icon: 'x' },
  { name: 'LinkedIn', icon: 'linkedin' },
];

export default function AppFooter() {
  return (
    <footer className="mt-24 border-t border-line/60 bg-bg">
      <PageContainer className="py-14">
        <div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3 lg:grid-cols-6">
          {GROUPS.map(({ title, links }) => (
            <div key={title}>
              <h2 className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-ink">{title}</h2>
              <ul className="space-y-3 text-sm text-muted">
                {links.map(({ label, to }) => (
                  <li key={label}><Link to={to} className="transition-colors hover:text-primary">{label}</Link></li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <h2 className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-ink">Connect With Us</h2>
            <ul className="flex gap-2">
              {SOCIAL.map(({ name, icon }) => (
                <li key={name}>
                  <button
                    type="button"
                    aria-label={`${name} (not configured in this demo)`}
                    title={`${name} (not configured in this demo)`}
                    disabled
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line bg-surface text-ink transition-colors hover:border-primary hover:text-primary disabled:cursor-not-allowed"
                  >
                    <SocialIcon name={icon} />
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-3 border-t border-line/60 pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} MASREFLIX, All Rights Reserved</p>
          <nav aria-label="Legal">
            <ul className="flex flex-wrap gap-6">
              <li><Link to="/terms" className="transition-colors hover:text-primary">Terms of Use</Link></li>
              <li><Link to="/privacy" className="transition-colors hover:text-primary">Privacy Policy</Link></li>
              <li><Link to="/privacy" className="transition-colors hover:text-primary">Cookie Policy</Link></li>
            </ul>
          </nav>
        </div>
      </PageContainer>
    </footer>
  );
}
