import { Globe } from 'lucide-react';
import { useI18n } from '@/lib/i18n';
import { Button } from '@/components/ui/button';

export function TopBar() {
  const { language, setLanguage, t } = useI18n();
  
  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'ur' : 'en');
  };
  
  return (
    <header className="fixed top-0 left-0 right-0 z-40 h-14 bg-card/95 backdrop-blur-md border-b border-card-border">
      <div className="flex items-center justify-between h-full px-4">
        <h1 className="text-lg font-bold text-foreground">
          {language === 'en' ? 'Karachi Explorer' : 'کراچی ایکسپلورر'}
        </h1>
        <Button
          variant="ghost"
          size="sm"
          onClick={toggleLanguage}
          data-testid="button-language-toggle"
          className="gap-2"
        >
          <Globe className="w-4 h-4" />
          <span className="font-medium">{language === 'en' ? 'اردو' : 'EN'}</span>
        </Button>
      </div>
    </header>
  );
}
