import { Outlet, ScrollRestoration } from 'react-router';
import AppHeader from './AppHeader';
import AppFooter from './AppFooter';
import AuthSessionBanner from './AuthSessionBanner';
import DemoDataBanner from './DemoDataBanner';

export default function Layout() {
  return (
    <div className="flex min-h-screen flex-col">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-on-primary">
        Skip to content
      </a>
      <DemoDataBanner />
      <AuthSessionBanner />
      <AppHeader />
      <main id="main" className="flex-1">
        <Outlet />
      </main>
      <AppFooter />
      <ScrollRestoration getKey={(location) => location.pathname} />
    </div>
  );
}
