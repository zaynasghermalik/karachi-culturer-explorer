import { WifiOff } from 'lucide-react';
import { useI18n } from '@/lib/i18n';
import { Button } from '@/components/ui/button';

export default function Offline() {
  const { t, language } = useI18n();
  
  const handleRetry = () => {
    window.location.reload();
  };
  
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="text-center space-y-6 max-w-md">
        <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center mx-auto">
          <WifiOff className="w-10 h-10 text-muted-foreground" />
        </div>
        
        <div className="space-y-2">
          <h1 className={`text-2xl font-bold ${language === 'ur' ? 'font-urdu' : ''}`}>
            {t('offline')}
          </h1>
          <p className={`text-muted-foreground ${language === 'ur' ? 'font-urdu' : ''}`}>
            {t('offlineDescription')}
          </p>
        </div>
        
        <div className="space-y-4">
          <div className={`text-sm text-muted-foreground ${language === 'ur' ? 'font-urdu' : ''}`}>
            <p className="font-medium mb-2">{t('cachedPages')}:</p>
            <ul className="space-y-1">
              <li>• {t('discover')}</li>
              <li>• {t('bookmarks')}</li>
              <li>• {t('settings')}</li>
            </ul>
          </div>
          
          <Button onClick={handleRetry} className="w-full" data-testid="button-retry">
            {t('tryAgain')}
          </Button>
        </div>
      </div>
    </div>
  );
}
