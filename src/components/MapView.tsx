import { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import { useApp } from '../contexts/AppContext';

const position: [number, number] = [19.4326, -99.1332]; // Mexico City

function FixMarkerIcon() {
  useEffect(() => {
    delete (L.Icon.Default.prototype as any)._getIconUrl;
    L.Icon.Default.mergeOptions({
      iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
      iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
      shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
    });
  }, []);
  return null;
}

export default function MapView() {
  const { t } = useApp();

  return (
    <div className="map-container">
      <MapContainer center={position} zoom={13} scrollWheelZoom={false} className="map-leaflet">
        <FixMarkerIcon />
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <Marker position={position}>
          <Popup>
            <strong>TechCorp</strong><br />
            {t('map.address')}
          </Popup>
        </Marker>
      </MapContainer>
    </div>
  );
}
