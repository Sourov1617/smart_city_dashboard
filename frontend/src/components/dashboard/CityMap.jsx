import { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Circle } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for default marker icon
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const CityMap = () => {
  // Default center (New York City coordinates)
  const center = [40.7128, -74.0060];

  // Sample zones
  const zones = [
    { id: 1, name: 'Downtown', position: [40.7128, -74.0060], status: 'normal' },
    { id: 2, name: 'Riverside', position: [40.7105, -74.0075], status: 'warning' },
    { id: 3, name: 'Industrial Park', position: [40.7155, -74.0095], status: 'critical' },
    { id: 4, name: 'Tech Hub', position: [40.7145, -74.0035], status: 'normal' },
  ];

  const getZoneColor = (status) => {
    switch (status) {
      case 'critical':
        return '#f44336';
      case 'warning':
        return '#ff9800';
      default:
        return '#4caf50';
    }
  };

  return (
    <MapContainer
      center={center}
      zoom={13}
      style={{ height: '100%', width: '100%', borderRadius: '8px' }}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {zones.map((zone) => (
        <Circle
          key={zone.id}
          center={zone.position}
          radius={500}
          pathOptions={{
            fillColor: getZoneColor(zone.status),
            fillOpacity: 0.3,
            color: getZoneColor(zone.status),
            weight: 2,
          }}
        >
          <Popup>
            <strong>{zone.name}</strong>
            <br />
            Status: {zone.status}
          </Popup>
        </Circle>
      ))}
    </MapContainer>
  );
};

export default CityMap;
