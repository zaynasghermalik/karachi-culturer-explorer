import { useI18n } from '@/lib/i18n';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Globe, Trash2, Info } from 'lucide-react';
import { clearAllBookmarks } from '@/lib/bookmarks';
import { useToast } from '@/hooks/use-toast';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';

export default function Settings() {
  const { t, language, setLanguage } = useI18n();
  const { toast } = useToast();
  
  const handleClearData = () => {
    clearAllBookmarks();
    localStorage.clear();
    toast({
      description: language === 'en' ? 'All local data cleared' : 'تمام مقامی ڈیٹا صاف کر دیا گیا',
    });
    // Dispatch event to update bookmarks page
    window.dispatchEvent(new Event('bookmarkChanged'));
  };
  
  return (
    <div className="min-h-screen pb-20 px-4 pt-6 space-y-6">
      <h1 className={`text-2xl font-bold ${language === 'ur' ? 'font-urdu' : ''}`}>
        {t('settings')}
      </h1>
      
      <div className="space-y-4">
        {/* Language Settings */}
        <Card className="p-4 space-y-4">
          <div className="flex items-center gap-3">
            <Globe className="w-5 h-5 text-muted-foreground" />
            <h2 className={`font-semibold ${language === 'ur' ? 'font-urdu' : ''}`}>
              {t('language')}
            </h2>
          </div>
          
          <div className="flex gap-3">
            <Button
              variant={language === 'en' ? 'default' : 'outline'}
              className="flex-1"
              onClick={() => setLanguage('en')}
              data-testid="button-language-english"
            >
              {t('english')}
            </Button>
            <Button
              variant={language === 'ur' ? 'default' : 'outline'}
              className="flex-1 font-urdu"
              onClick={() => setLanguage('ur')}
              data-testid="button-language-urdu"
            >
              {t('urdu')}
            </Button>
          </div>
        </Card>
        
        {/* Data Management */}
        <Card className="p-4 space-y-4">
          <div className="flex items-center gap-3">
            <Trash2 className="w-5 h-5 text-muted-foreground" />
            <h2 className={`font-semibold ${language === 'ur' ? 'font-urdu' : ''}`}>
              {language === 'en' ? 'Data Management' : 'ڈیٹا کا انتظام'}
            </h2>
          </div>
          
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="outline" className="w-full" data-testid="button-clear-data">
                {t('clearData')}
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle className={language === 'ur' ? 'font-urdu' : ''}>
                  {t('clearData')}
                </AlertDialogTitle>
                <AlertDialogDescription className={language === 'ur' ? 'font-urdu' : ''}>
                  {t('clearDataConfirm')}
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel data-testid="button-cancel-clear">
                  {t('cancel')}
                </AlertDialogCancel>
                <AlertDialogAction
                  onClick={handleClearData}
                  data-testid="button-confirm-clear"
                >
                  {t('confirm')}
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </Card>
        
        {/* About */}
        <Card className="p-4 space-y-4">
          <div className="flex items-center gap-3">
            <Info className="w-5 h-5 text-muted-foreground" />
            <h2 className={`font-semibold ${language === 'ur' ? 'font-urdu' : ''}`}>
              {t('about')}
            </h2>
          </div>
          
          <div className="space-y-2 text-sm text-muted-foreground">
            <p>
              <span className="font-medium">{t('version')}:</span> 1.0.0
            </p>
            <p className={language === 'ur' ? 'font-urdu' : ''}>
              {language === 'en' 
                ? 'A Progressive Web App showcasing Karachi\'s vibrant culture, food, and events.'
                : 'ایک پروگریسو ویب ایپ جو کراچی کی متحرک ثقافت، کھانے اور تقریبات کی نمائش کرتی ہے۔'
              }
            </p>
          </div>
        </Card>
        
        {/* PWA Install Status */}
        <Card className="p-4">
          <div className="text-sm text-muted-foreground">
            <p className={language === 'ur' ? 'font-urdu' : ''}>
              {language === 'en'
                ? 'This app can be installed on your device for offline access.'
                : 'یہ ایپ آف لائن رسائی کے لیے آپ کے آلے پر انسٹال کی جا سکتی ہے۔'
              }
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}
