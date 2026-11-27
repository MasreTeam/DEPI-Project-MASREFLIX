import { Link, Outlet } from 'react-router-dom';
import AppFooter from './AppFooter';
import PageContainer from './PageContainer';

/** Slim chrome for sign-in and sign-up, matching the design: logo only, no navigation. */
export default function AuthLayout() {
  return (
    <div className="flex min-h-screen flex-col">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-on-primary">
        Skip to content
      </a>
      <header className="border-b border-line/60 bg-bg">
        <PageContainer className="flex h-16 items-center lg:h-20">
          <Link to="/" aria-label="MASREFLIX home" className="font-display text-3xl leading-none tracking-display text-primary transition-colors hover:text-primary-hover sm:text-4xl">
            MASREFLIX
          </Link>
        </PageContainer>
      </header>
      <main id="main" className="flex-1"><Outlet /></main>
      <AppFooter />
    </div>
  );
}
