import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import MarkerClusterGroup from 'react-leaflet-cluster';
import type { Place } from '@shared/schema';
import { useI18n } from '@/lib/i18n';
import { Button } from '@/components/ui/button';
import { Link } from 'wouter';
import { Heart, Navigation } from 'lucide-react';
import { useEffect } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import 'leaflet.markercluster/dist/MarkerCluster.css';
import 'leaflet.markercluster/dist/MarkerCluster.Default.css';
import { toggleBookmark, isBookmarked } from '@/lib/bookmarks';
import { useState } from 'react';

// Fix for default marker icons in Leaflet
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

const DefaultIcon = L.icon({
  iconUrl: icon,
  shadowUrl: iconShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

L.Marker.prototype.options.icon = DefaultIcon;

interface MapViewProps {
  places: Place[];
  center?: [number, number];
  zoom?: number;
  selectedPlaceId?: string;
}

function MapController({ center, zoom }: { center: [number, number]; zoom: number }) {
  const map = useMap();
  
  useEffect(() => {
    map.setView(center, zoom);
  }, [center, zoom, map]);
  
  return null;
}

export function MapView({ places, center = [24.8607, 67.0011], zoom = 12, selectedPlaceId }: MapViewProps) {
  const { language, t } = useI18n();
  
  return (
    <div className="h-full w-full" data-testid="map-container">
      <MapContainer
        center={center}
        zoom={zoom}
        className="h-full w-full"
        zoomControl={true}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <MapController center={center} zoom={zoom} />
        <MarkerClusterGroup>
          {places.map((place) => {
            const name = language === 'ur' ? place.nameUr : place.nameEn;
            return (
              <Marker
                key={place.id}
                position={[place.latitude, place.longitude]}
                data-testid={`marker-${place.id}`}
              >
                <Popup>
                  <PlacePopup place={place} name={name} />
                </Popup>
              </Marker>
            );
          })}
        </MarkerClusterGroup>
      </MapContainer>
    </div>
  );
}

function PlacePopup({ place, name }: { place: Place; name: string }) {
  const { t, language } = useI18n();
  const [bookmarked, setBookmarked] = useState(isBookmarked(place.id));
  
  const handleBookmark = (e: React.MouseEvent) => {
    e.preventDefault();
    const newState = toggleBookmark(place.id);
    setBookmarked(newState);
  };
  
  const imageUrl = place.images && place.images.length > 0 
    ? place.images[0] 
    : `https://images.unsplash.com/photo-1577717903315-1691ae25ab3f?w=400&h=300&fit=crop`;
  
  return (
    <div className="min-w-[200px] max-w-[300px]">
      <img
        src={imageUrl}
        alt={name}
        className="w-full h-32 object-cover rounded-md mb-2"
      />
      <h3 className={`font-semibold mb-1 ${language === 'ur' ? 'font-urdu' : ''}`}>
        {name}
      </h3>
      <div className="flex gap-2 mt-2">
        <Link href={`/place/${place.id}`}>
          <Button size="sm" variant="default" className="flex-1" data-testid={`button-view-details-${place.id}`}>
            {t('viewDetails')}
          </Button>
        </Link>
        <Button
          size="sm"
          variant="outline"
          onClick={handleBookmark}
          data-testid={`button-bookmark-popup-${place.id}`}
        >
          <Heart className={`w-4 h-4 ${bookmarked ? 'fill-red-500 text-red-500' : ''}`} />
        </Button>
      </div>
    </div>
  );
}
