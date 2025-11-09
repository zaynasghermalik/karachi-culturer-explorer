import { useQuery } from '@tanstack/react-query';
import type { Place } from '@shared/schema';
import { MapView } from '@/components/MapView';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';
import { useI18n } from '@/lib/i18n';
import { useState } from 'react';
import { Badge } from '@/components/ui/badge';

export default function MapPage() {
  const { t } = useI18n();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  
  const { data: places, isLoading } = useQuery<Place[]>({
    queryKey: ['/api/places'],
  });
  
  const categories = [
    { id: 'all', labelKey: 'all' },
    { id: 'food', labelKey: 'food' },
    { id: 'art', labelKey: 'art' },
    { id: 'events', labelKey: 'events' },
  ];
  
  const filteredPlaces = places?.filter(place => {
    const matchesCategory = selectedCategory === 'all' || place.category === selectedCategory;
    const matchesSearch = !searchQuery || 
      place.nameEn.toLowerCase().includes(searchQuery.toLowerCase()) ||
      place.nameUr.includes(searchQuery);
    return matchesCategory && matchesSearch;
  });
  
  if (isLoading) {
    return (
      <div className="h-[calc(100vh-56px-64px)] flex items-center justify-center">
        <div className="text-muted-foreground">{t('loading')}</div>
      </div>
    );
  }
  
  return (
    <div className="h-[calc(100vh-56px-64px)] relative">
      {/* Floating Search Bar */}
      <div className="absolute top-4 left-4 right-4 z-[1000] space-y-2">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder={t('searchPlaces')}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-background/95 backdrop-blur-md border-border shadow-lg"
            data-testid="input-map-search"
          />
        </div>
        
        <div className="flex gap-2 overflow-x-auto pb-2">
          {categories.map(cat => (
            <Badge
              key={cat.id}
              variant={selectedCategory === cat.id ? 'default' : 'secondary'}
              className="cursor-pointer hover-elevate whitespace-nowrap bg-background/95 backdrop-blur-md"
              onClick={() => setSelectedCategory(cat.id)}
              data-testid={`map-filter-${cat.id}`}
            >
              {t(cat.labelKey as any)}
            </Badge>
          ))}
        </div>
      </div>
      
      <MapView places={filteredPlaces || []} />
    </div>
  );
}
