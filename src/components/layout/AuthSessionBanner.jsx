import { Link } from 'react-router';
import { useAuth } from '../../context/AuthContext';

/**
 * Always-visible notice that the current profile exists only in this browser
 * (legacy demo session). Unlike the demo-data banner, this is not DEV-only.
 */
export default function AuthSessionBanner() {
  const { user, isLocalSession, serverReachable } = useAuth();
  if (!user || !isLocalSession) return null;

  const message =
    serverReachable === true
      ? 'Local session — this profile is saved on this device only. Sign in or create an account to connect it.'
      : serverReachable === false
        ? "Local session (offline) — saved on this device only. We can't reach the server right now."
        : 'Local session — saved on this device only.';

  const state = { name: user.name, email: user.email };

  return (
    <div role="status" className="border-b border-primary/20 bg-primary/10 px-4 py-2 text-xs text-ink/80">
      <div className="mx-auto flex max-w-page flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center">
        <span>{message}</span>
        <span className="flex items-center gap-3">
          <Link to="/login" state={state} className="rounded font-semibold text-primary hover:underline">
            Sign in
          </Link>
          <Link to="/signup" state={state} className="rounded font-semibold text-primary hover:underline">
            Create account
          </Link>
        </span>
      </div>
    </div>
  );
}
