import { Link, useLocation } from 'wouter';
import { Home, Map, Bookmark, Search, Settings } from 'lucide-react';
import { useI18n } from '@/lib/i18n';

export function BottomNav() {
  const [location] = useLocation();
  const { t } = useI18n();
  
  const navItems = [
    { path: '/', icon: Home, label: t('discover'), testId: 'nav-discover' },
    { path: '/map', icon: Map, label: t('map'), testId: 'nav-map' },
    { path: '/bookmarks', icon: Bookmark, label: t('bookmarks'), testId: 'nav-bookmarks' },
    { path: '/search', icon: Search, label: t('search'), testId: 'nav-search' },
    { path: '/settings', icon: Settings, label: t('settings'), testId: 'nav-settings' },
  ];
  
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-card border-t border-card-border safe-area-inset-bottom">
      <div className="flex items-center justify-around h-16">
        {navItems.map(({ path, icon: Icon, label, testId }) => {
          const isActive = location === path;
          return (
            <Link key={path} href={path}>
              <a
                data-testid={testId}
                className={`flex flex-col items-center justify-center gap-1 min-w-[60px] h-full hover-elevate ${
                  isActive ? 'text-primary' : 'text-muted-foreground'
                }`}
              >
                <Icon className={`w-6 h-6 ${isActive ? 'fill-current' : ''}`} />
                <span className="text-xs font-medium">{label}</span>
              </a>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
