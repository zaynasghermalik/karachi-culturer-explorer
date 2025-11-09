import { useQuery } from '@tanstack/react-query';
import type { Place } from '@shared/schema';
import { PlaceCard } from '@/components/PlaceCard';
import { useI18n } from '@/lib/i18n';
import { Button } from '@/components/ui/button';
import { Link } from 'wouter';
import { Bookmark } from 'lucide-react';
import { getBookmarkedPlaceIds } from '@/lib/bookmarks';
import { useState, useEffect } from 'react';

export default function Bookmarks() {
  const { t, language } = useI18n();
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>([]);
  
  const { data: places, isLoading } = useQuery<Place[]>({
    queryKey: ['/api/places'],
  });
  
  useEffect(() => {
    // Update bookmarked IDs when component mounts or when coming back to this page
    setBookmarkedIds(getBookmarkedPlaceIds());
    
    // Listen for storage changes from other tabs/windows
    const handleStorageChange = () => {
      setBookmarkedIds(getBookmarkedPlaceIds());
    };
    
    window.addEventListener('storage', handleStorageChange);
    
    // Also listen for custom event when bookmarks change in same tab
    const handleBookmarkChange = () => {
      setBookmarkedIds(getBookmarkedPlaceIds());
    };
    
    window.addEventListener('bookmarkChanged', handleBookmarkChange);
    
    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('bookmarkChanged', handleBookmarkChange);
    };
  }, []);
  
  const bookmarkedPlaces = places?.filter(place => bookmarkedIds.includes(place.id));
  
  if (isLoading) {
    return (
      <div className="min-h-screen pb-20 px-4 pt-6">
        <h1 className={`text-2xl font-bold mb-6 ${language === 'ur' ? 'font-urdu' : ''}`}>
          {t('myBookmarks')}
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2, 3].map(i => (
            <div key={i} className="h-64 bg-muted animate-pulse rounded-lg"></div>
          ))}
        </div>
      </div>
    );
  }
  
  return (
    <div className="min-h-screen pb-20 px-4 pt-6">
      <h1 className={`text-2xl font-bold mb-6 ${language === 'ur' ? 'font-urdu' : ''}`}>
        {t('myBookmarks')}
      </h1>
      
      {bookmarkedPlaces && bookmarkedPlaces.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4" data-testid="bookmarks-grid">
          {bookmarkedPlaces.map(place => (
            <PlaceCard key={place.id} place={place} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center mb-4">
            <Bookmark className="w-10 h-10 text-muted-foreground" />
          </div>
          <h2 className={`text-xl font-semibold mb-2 ${language === 'ur' ? 'font-urdu' : ''}`}>
            {t('noBookmarks')}
          </h2>
          <p className={`text-muted-foreground mb-6 max-w-sm ${language === 'ur' ? 'font-urdu' : ''}`}>
            {t('noBookmarksDescription')}
          </p>
          <Link href="/">
            <Button data-testid="button-explore-from-bookmarks">
              {t('exploreNow')}
            </Button>
          </Link>
        </div>
      )}
    </div>
  );
}
