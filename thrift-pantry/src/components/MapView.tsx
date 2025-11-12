import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import { Icon } from 'leaflet';
import { Store } from '../types';
import 'leaflet/dist/leaflet.css';

// Custom RED marker icon
const redMarkerIcon = new Icon({
  iconUrl: 'data:image/svg+xml;base64,' + btoa(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 36" width="32" height="48">
      <path fill="#DC2626" stroke="#991B1B" stroke-width="1.5" d="M12 0C7.802 0 4 3.403 4 7.602C4 11.8 7.469 16.812 12 24C16.531 16.812 20 11.8 20 7.602C20 3.403 16.199 0 12 0Z"/>
      <circle cx="12" cy="8" r="3" fill="white"/>
    </svg>
  `),
  iconSize: [32, 48],
  iconAnchor: [16, 48],
  popupAnchor: [0, -48],
});

interface MapViewProps {
  stores: Store[];
  center?: [number, number];
  zoom?: number;
  height?: string;
  onStoreClick?: (storeId: string) => void;
}

// Component to update map view
const MapUpdater: React.FC<{ center: [number, number]; zoom: number }> = ({ center, zoom }) => {
  const map = useMap();
  useEffect(() => {
    map.setView(center, zoom);
  }, [center, zoom, map]);
  return null;
};

const MapView: React.FC<MapViewProps> = ({
  stores,
  center = [13.0827, 80.2707], // Chennai, India coordinates
  zoom = 12,
  height = '400px',
  onStoreClick,
}) => {
  console.log(`🗺️ MapView rendering with ${stores.length} stores`);
  console.log('Store locations:', stores.map(s => ({ name: s.name, lat: s.location.lat, lng: s.location.lng })));
  
  return (
    <div style={{ height, width: '100%' }} className="rounded-lg overflow-hidden shadow-md">
      <MapContainer
        center={center}
        zoom={zoom}
        style={{ height: '100%', width: '100%' }}
        scrollWheelZoom={false}
      >
        <MapUpdater center={center} zoom={zoom} />
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {stores.map((store) => (
          <Marker
            key={store.id}
            position={[store.location.lat, store.location.lng]}
            icon={redMarkerIcon}
            eventHandlers={{
              click: () => onStoreClick?.(store.id),
            }}
          >
            <Popup>
              <div className="p-2">
                <h3 className="font-semibold text-gray-900">{store.name}</h3>
                <p className="text-sm text-gray-600 mt-1">{store.address}</p>
                {store.activeBags > 0 && (
                  <p className="text-sm text-primary-600 font-medium mt-2">
                    {store.activeBags} bags available
                  </p>
                )}
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
};

export default MapView;

