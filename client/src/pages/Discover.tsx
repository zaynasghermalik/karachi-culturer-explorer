import { useQuery } from '@tanstack/react-query';
import type { Place } from '@shared/schema';
import { PlaceCard } from '@/components/PlaceCard';
import { useI18n } from '@/lib/i18n';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Navigation, Sparkles } from 'lucide-react';
import { useState, useEffect } from 'react';
import { getCurrentPosition, calculateDistance, type Coordinates } from '@/lib/geolocation';

export default function Discover() {
  const { t, language } = useI18n();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [userLocation, setUserLocation] = useState<Coordinates | null>(null);
  const [sortByDistance, setSortByDistance] = useState(false);
  
  const { data: places, isLoading } = useQuery<Place[]>({
    queryKey: ['/api/places'],
  });
  
  useEffect(() => {
    if (sortByDistance && !userLocation) {
      getCurrentPosition().then(setUserLocation);
    }
  }, [sortByDistance, userLocation]);
  
  const categories = [
    { id: 'all', labelKey: 'all', color: 'bg-muted' },
    { id: 'food', labelKey: 'food', color: 'bg-orange-500/10 text-orange-700 dark:text-orange-400' },
    { id: 'art', labelKey: 'art', color: 'bg-purple-500/10 text-purple-700 dark:text-purple-400' },
    { id: 'events', labelKey: 'events', color: 'bg-blue-500/10 text-blue-700 dark:text-blue-400' },
  ];
  
  const filteredPlaces = places?.filter(place => 
    selectedCategory === 'all' || place.category === selectedCategory
  );
  
  const sortedPlaces = sortByDistance && userLocation
    ? filteredPlaces?.map(place => ({
        place,
        distance: calculateDistance(userLocation, {
          latitude: place.latitude,
          longitude: place.longitude,
        }),
      })).sort((a, b) => a.distance - b.distance)
    : filteredPlaces?.map(place => ({ place, distance: undefined }));
  
  const featuredPlaces = places?.filter(place => place.featured === 'true').slice(0, 3);
  
  return (
    <div className="min-h-screen pb-20">
      {/* Hero Section */}
      <div className="relative h-64 bg-gradient-to-br from-primary/20 via-primary/10 to-background overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=1200&h=600&fit=crop')] bg-cover bg-center opacity-20"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent"></div>
        <div className="relative h-full flex flex-col items-center justify-center text-center px-4 space-y-4">
          <h1 className={`text-3xl md:text-4xl font-bold ${language === 'ur' ? 'font-urdu' : ''}`}>
            {t('exploreKarachi')}
          </h1>
          <p className={`text-muted-foreground max-w-md ${language === 'ur' ? 'font-urdu' : ''}`}>
            {t('exploreDescription')}
          </p>
        </div>
      </div>
      
      <div className="px-4 py-6 space-y-6">
        {/* Category Filters */}
        <div className="flex gap-2 overflow-x-auto pb-2">
          {categories.map(cat => (
            <Badge
              key={cat.id}
              variant={selectedCategory === cat.id ? 'default' : 'outline'}
              className={`cursor-pointer hover-elevate whitespace-nowrap ${
                selectedCategory === cat.id ? '' : cat.color
              }`}
              onClick={() => setSelectedCategory(cat.id)}
              data-testid={`filter-category-${cat.id}`}
            >
              {t(cat.labelKey as any)}
            </Badge>
          ))}
        </div>
        
        {/* Sort Options */}
        <div className="flex gap-2">
          <Button
            variant={sortByDistance ? 'default' : 'outline'}
            size="sm"
            onClick={() => setSortByDistance(!sortByDistance)}
            data-testid="button-sort-nearby"
            className="gap-2"
          >
            <Navigation className="w-4 h-4" />
            {t('nearMe')}
          </Button>
        </div>
        
        {/* Featured Section */}
        {featuredPlaces && featuredPlaces.length > 0 && selectedCategory === 'all' && (
          <div className="space-y-4">
            <h2 className={`text-xl font-semibold flex items-center gap-2 ${language === 'ur' ? 'font-urdu' : ''}`}>
              <Sparkles className="w-5 h-5 text-primary" />
              {t('featured')}
            </h2>
            <div className="grid grid-cols-1 gap-4">
              {featuredPlaces.map(place => (
                <PlaceCard
                  key={place.id}
                  place={place}
                  userLocation={userLocation}
                  distance={
                    userLocation
                      ? calculateDistance(userLocation, {
                          latitude: place.latitude,
                          longitude: place.longitude,
                        })
                      : undefined
                  }
                />
              ))}
            </div>
          </div>
        )}
        
        {/* All Places */}
        <div className="space-y-4">
          <h2 className={`text-xl font-semibold ${language === 'ur' ? 'font-urdu' : ''}`}>
            {selectedCategory === 'all' ? t('allPlaces') : t(selectedCategory as any)}
          </h2>
          
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[1, 2, 3, 4, 5, 6].map(i => (
                <div key={i} className="h-64 bg-muted animate-pulse rounded-lg"></div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4" data-testid="places-grid">
              {sortedPlaces?.map(({ place, distance }) => (
                <PlaceCard
                  key={place.id}
                  place={place}
                  distance={distance}
                  userLocation={userLocation}
                />
              ))}
            </div>
          )}
          
          {!isLoading && sortedPlaces?.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground">{t('error')}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
