import { useQuery } from '@tanstack/react-query';
import { useRoute, Link } from 'wouter';
import type { Place } from '@shared/schema';
import { useI18n } from '@/lib/i18n';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Heart, Share2, MapPin, Clock, Phone, Mail, Navigation } from 'lucide-react';
import { useState, useEffect } from 'react';
import { toggleBookmark, isBookmarked } from '@/lib/bookmarks';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';

export default function PlaceDetail() {
  const [, params] = useRoute('/place/:id');
  const { t, language } = useI18n();
  const { toast } = useToast();
  const placeId = params?.id;
  
  const { data: places } = useQuery<Place[]>({
    queryKey: ['/api/places'],
  });
  
  const place = places?.find(p => p.id === placeId);
  const [bookmarked, setBookmarked] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  
  // Sync bookmark state when place data loads
  useEffect(() => {
    if (place) {
      setBookmarked(isBookmarked(place.id));
    }
    
    // Listen for bookmark changes from other components
    const handleBookmarkChange = () => {
      if (place) {
        setBookmarked(isBookmarked(place.id));
      }
    };
    
    window.addEventListener('bookmarkChanged', handleBookmarkChange);
    return () => window.removeEventListener('bookmarkChanged', handleBookmarkChange);
  }, [place]);
  
  if (!place) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-muted-foreground mb-4">{t('error')}</p>
          <Link href="/">
            <Button>{t('discover')}</Button>
          </Link>
        </div>
      </div>
    );
  }
  
  const name = language === 'ur' ? place.nameUr : place.nameEn;
  const description = language === 'ur' ? place.descriptionUr : place.descriptionEn;
  
  const handleBookmark = () => {
    const newState = toggleBookmark(place.id);
    setBookmarked(newState);
    toast({
      description: newState ? t('bookmark') : t('removeBookmark'),
    });
  };
  
  const handleShare = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({
          title: name,
          text: description,
          url: url,
        });
      } catch (err) {
        // User cancelled share
      }
    } else {
      await navigator.clipboard.writeText(url);
      toast({
        description: 'Link copied to clipboard',
      });
    }
  };
  
  const handleDirections = () => {
    const url = `https://www.google.com/maps/dir/?api=1&destination=${place.latitude},${place.longitude}`;
    window.open(url, '_blank');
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
    return 'bg-muted';
  };
  
  const images = place.images && place.images.length > 0
    ? place.images
    : [`https://images.unsplash.com/photo-1577717903315-1691ae25ab3f?w=1200&h=800&fit=crop`];
  
  return (
    <div className="min-h-screen pb-20">
      {/* Image Gallery */}
      <div className="relative h-80 bg-muted">
        <img
          src={images[currentImageIndex]}
          alt={name}
          className="w-full h-full object-cover"
        />
        
        {/* Back Button */}
        <Link href="/">
          <Button
            size="icon"
            variant="ghost"
            className={`absolute top-4 ${language === 'ur' ? 'right-4' : 'left-4'} bg-background/80 backdrop-blur-sm`}
            data-testid="button-back"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
        </Link>
        
        {/* Action Buttons */}
        <div className={`absolute top-4 ${language === 'ur' ? 'left-4' : 'right-4'} flex gap-2`}>
          <Button
            size="icon"
            variant="ghost"
            className="bg-background/80 backdrop-blur-sm"
            onClick={handleShare}
            data-testid="button-share"
          >
            <Share2 className="w-5 h-5" />
          </Button>
          <Button
            size="icon"
            variant="ghost"
            className="bg-background/80 backdrop-blur-sm"
            onClick={handleBookmark}
            data-testid="button-bookmark-detail"
          >
            <Heart className={`w-5 h-5 ${bookmarked ? 'fill-red-500 text-red-500' : ''}`} />
          </Button>
        </div>
        
        {/* Image Indicators */}
        {images.length > 1 && (
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
            {images.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentImageIndex(index)}
                className={`w-2 h-2 rounded-full transition-all ${
                  index === currentImageIndex ? 'bg-white w-6' : 'bg-white/60'
                }`}
                data-testid={`image-indicator-${index}`}
              />
            ))}
          </div>
        )}
      </div>
      
      {/* Content */}
      <div className="px-4 py-6 space-y-6">
        {/* Title and Category */}
        <div className="space-y-3">
          <Badge className={`${getCategoryColor()} no-default-hover-elevate no-default-active-elevate`}>
            {getCategoryLabel()}
          </Badge>
          <h1 className={`text-3xl font-bold ${language === 'ur' ? 'font-urdu' : ''}`}>
            {name}
          </h1>
        </div>
        
        {/* Description */}
        <p className={`text-muted-foreground leading-relaxed ${language === 'ur' ? 'font-urdu text-lg' : ''}`}>
          {description}
        </p>
        
        {/* Info Cards */}
        <div className="space-y-4">
          {place.hours && (
            <div className="flex items-start gap-3 p-4 rounded-lg bg-card border border-card-border">
              <Clock className="w-5 h-5 text-muted-foreground mt-0.5" />
              <div>
                <h3 className="font-medium mb-1">{t('hours')}</h3>
                <p className="text-sm text-muted-foreground">{place.hours}</p>
              </div>
            </div>
          )}
          
          {place.address && (
            <div className="flex items-start gap-3 p-4 rounded-lg bg-card border border-card-border">
              <MapPin className="w-5 h-5 text-muted-foreground mt-0.5" />
              <div className="flex-1">
                <h3 className="font-medium mb-1">{t('address')}</h3>
                <p className="text-sm text-muted-foreground">{place.address}</p>
              </div>
            </div>
          )}
          
          {place.contact && (
            <div className="flex items-start gap-3 p-4 rounded-lg bg-card border border-card-border">
              <Phone className="w-5 h-5 text-muted-foreground mt-0.5" />
              <div>
                <h3 className="font-medium mb-1">{t('contact')}</h3>
                <p className="text-sm text-muted-foreground">{place.contact}</p>
              </div>
            </div>
          )}
        </div>
        
        {/* Actions */}
        <div className="flex gap-3">
          <Button
            onClick={handleDirections}
            className="flex-1 gap-2"
            data-testid="button-directions"
          >
            <Navigation className="w-4 h-4" />
            {t('getDirections')}
          </Button>
          <Link href={`/map?place=${place.id}`}>
            <Button variant="outline" className="gap-2" data-testid="button-view-map">
              <MapPin className="w-4 h-4" />
              {t('viewOnMap')}
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
