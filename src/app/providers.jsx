import { AuthProvider } from '../context/AuthContext';
import { ThemeProvider } from '../context/ThemeContext';
import { TierListProvider } from '../context/TierListContext';
import { WatchlistProvider } from '../context/WatchlistContext';

export default function Providers({ children }) {
  return (
    <ThemeProvider>
      <AuthProvider>
        <WatchlistProvider>
          <TierListProvider>{children}</TierListProvider>
        </WatchlistProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}
