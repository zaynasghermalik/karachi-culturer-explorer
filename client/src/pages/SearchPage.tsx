import { useQuery } from '@tanstack/react-query';
import type { Place } from '@shared/schema';
import { PlaceCard } from '@/components/PlaceCard';
import { useI18n } from '@/lib/i18n';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Search, Filter } from 'lucide-react';
import { useState } from 'react';

export default function SearchPage() {
  const { t, language } = useI18n();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedNeighborhood, setSelectedNeighborhood] = useState<string>('all');
  
  const { data: places, isLoading } = useQuery<Place[]>({
    queryKey: ['/api/places'],
  });
  
  const categories = [
    { id: 'all', labelKey: 'all' },
    { id: 'food', labelKey: 'food' },
    { id: 'art', labelKey: 'art' },
    { id: 'events', labelKey: 'events' },
  ];
  
  const neighborhoods = [
    'all',
    ...(new Set(places?.map(p => p.neighborhood) || [])),
  ];
  
  const filteredPlaces = places?.filter(place => {
    const matchesSearch = !searchQuery || 
      place.nameEn.toLowerCase().includes(searchQuery.toLowerCase()) ||
      place.nameUr.includes(searchQuery) ||
      place.descriptionEn.toLowerCase().includes(searchQuery.toLowerCase()) ||
      place.descriptionUr.includes(searchQuery) ||
      place.neighborhood.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = selectedCategory === 'all' || place.category === selectedCategory;
    const matchesNeighborhood = selectedNeighborhood === 'all' || place.neighborhood === selectedNeighborhood;
    
    return matchesSearch && matchesCategory && matchesNeighborhood;
  });
  
  const hasActiveFilters = selectedCategory !== 'all' || selectedNeighborhood !== 'all';
  
  const clearFilters = () => {
    setSelectedCategory('all');
    setSelectedNeighborhood('all');
  };
  
  return (
    <div className="min-h-screen pb-20 px-4 pt-6 space-y-6">
      <div className="space-y-4">
        <h1 className={`text-2xl font-bold ${language === 'ur' ? 'font-urdu' : ''}`}>
          {t('search')}
        </h1>
        
        {/* Search Input */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            type="search"
            placeholder={t('searchPlaces')}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-11"
            data-testid="input-search"
          />
        </div>
        
        {/* Filters */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-medium flex items-center gap-2">
              <Filter className="w-4 h-4" />
              {t('filterByCategory')}
            </h2>
            {hasActiveFilters && (
              <button
                onClick={clearFilters}
                className="text-sm text-primary hover:underline"
                data-testid="button-clear-filters"
              >
                {t('clearFilters')}
              </button>
            )}
          </div>
          
          <div className="flex gap-2 overflow-x-auto pb-2">
            {categories.map(cat => (
              <Badge
                key={cat.id}
                variant={selectedCategory === cat.id ? 'default' : 'outline'}
                className="cursor-pointer hover-elevate whitespace-nowrap"
                onClick={() => setSelectedCategory(cat.id)}
                data-testid={`search-filter-category-${cat.id}`}
              >
                {t(cat.labelKey as any)}
              </Badge>
            ))}
          </div>
          
          <div>
            <h2 className="text-sm font-medium mb-2">{t('neighborhoods')}</h2>
            <div className="flex gap-2 overflow-x-auto pb-2">
              {neighborhoods.map(hood => (
                <Badge
                  key={hood}
                  variant={selectedNeighborhood === hood ? 'default' : 'outline'}
                  className="cursor-pointer hover-elevate whitespace-nowrap"
                  onClick={() => setSelectedNeighborhood(hood)}
                  data-testid={`search-filter-neighborhood-${hood}`}
                >
                  {hood === 'all' ? t('all') : hood}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </div>
      
      {/* Results */}
      <div className="space-y-4">
        {searchQuery || hasActiveFilters ? (
          <>
            <p className="text-sm text-muted-foreground">
              {filteredPlaces?.length || 0} {language === 'en' ? 'results' : 'نتائج'}
            </p>
            {isLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {[1, 2, 3].map(i => (
                  <div key={i} className="h-64 bg-muted animate-pulse rounded-lg"></div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4" data-testid="search-results">
                {filteredPlaces?.map(place => (
                  <PlaceCard key={place.id} place={place} />
                ))}
              </div>
            )}
            
            {!isLoading && filteredPlaces?.length === 0 && (
              <div className="text-center py-12">
                <p className="text-muted-foreground">
                  {language === 'en' ? 'No places found' : 'کوئی مقام نہیں ملا'}
                </p>
              </div>
            )}
          </>
        ) : (
          <div className="text-center py-12">
            <Search className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <p className={`text-muted-foreground ${language === 'ur' ? 'font-urdu' : ''}`}>
              {language === 'en' ? 'Start searching for places' : 'مقامات تلاش کرنا شروع کریں'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
