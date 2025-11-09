import { Link } from 'wouter';
import { Heart, MapPin, Clock } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import type { Place } from '@shared/schema';
import { useI18n } from '@/lib/i18n';
import { useState, useEffect } from 'react';
import { toggleBookmark, isBookmarked } from '@/lib/bookmarks';
import { formatDistance, type Coordinates } from '@/lib/geolocation';

interface PlaceCardProps {
  place: Place;
  distance?: number;
  userLocation?: Coordinates | null;
}

export function PlaceCard({ place, distance }: PlaceCardProps) {
  const { language, t } = useI18n();
  const [bookmarked, setBookmarked] = useState(isBookmarked(place.id));
  
  // Listen for bookmark changes from other components
  useEffect(() => {
    const handleBookmarkChange = () => {
      setBookmarked(isBookmarked(place.id));
    };
    
    window.addEventListener('bookmarkChanged', handleBookmarkChange);
    return () => window.removeEventListener('bookmarkChanged', handleBookmarkChange);
  }, [place.id]);
  
  const name = language === 'ur' ? place.nameUr : place.nameEn;
  const description = language === 'ur' ? place.descriptionUr : place.descriptionEn;
  
  const handleBookmarkClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const newState = toggleBookmark(place.id);
    setBookmarked(newState);
  };
  
  const getCategoryLabel = () => {
    if (place.category === 'food') return t('food');
    if (place.category === 'art') return t('art');
    if (place.category === 'events') return t('events');
    return place.category;
  };
  
  const getCategoryColor = () => {
    if (place.category === 'food') return 'bg-orange-500/10 text-orange-700 dark:text-orange-400';
    if (place.category === 'art') return 'bg-purple-500/10 text-purple-700 dark:text-purple-400';
    if (place.category === 'events') return 'bg-blue-500/10 text-blue-700 dark:text-blue-400';
    return 'bg-muted text-muted-foreground';
  };
  
  const imageUrl = place.images && place.images.length > 0 
    ? place.images[0] 
    : `https://images.unsplash.com/photo-1577717903315-1691ae25ab3f?w=800&h=600&fit=crop`;
  
  return (
    <Link href={`/place/${place.id}`}>
      <a data-testid={`card-place-${place.id}`}>
        <Card className="overflow-hidden hover-elevate active-elevate-2 transition-transform">
          <div className="relative aspect-[4/3] overflow-hidden">
            <img
              src={imageUrl}
              alt={name}
              className="w-full h-full object-cover"
              loading="lazy"
            />
            <Button
              variant="ghost"
              size="icon"
              className={`absolute top-2 ${language === 'ur' ? 'left-2' : 'right-2'} bg-background/80 backdrop-blur-sm hover:bg-background/90`}
              onClick={handleBookmarkClick}
              data-testid={`button-bookmark-${place.id}`}
            >
              <Heart className={`w-5 h-5 ${bookmarked ? 'fill-red-500 text-red-500' : ''}`} />
            </Button>
          </div>
          <div className="p-4 space-y-2">
            <div className="flex items-start justify-between gap-2">
              <Badge className={`${getCategoryColor()} no-default-hover-elevate no-default-active-elevate`}>
                {getCategoryLabel()}
              </Badge>
              {distance !== undefined && (
                <span className="text-sm text-muted-foreground flex items-center gap-1">
                  <MapPin className="w-3 h-3" />
                  {formatDistance(distance)}
                </span>
              )}
            </div>
            <h3 className={`font-semibold text-lg line-clamp-2 ${language === 'ur' ? 'font-urdu' : ''}`}>
              {name}
            </h3>
            <p className={`text-sm text-muted-foreground line-clamp-2 ${language === 'ur' ? 'font-urdu' : ''}`}>
              {description}
            </p>
            {place.hours && (
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Clock className="w-4 h-4" />
                <span>{place.hours}</span>
              </div>
            )}
          </div>
        </Card>
      </a>
    </Link>
  );
}
