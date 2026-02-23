import { useEffect, useState } from 'react';
import { MapContainer, TileLayer, CircleMarker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { locationData } from '../data/sampleData';

export function LocationMap() {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return (
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
        <h3 className="text-lg font-semibold text-slate-900 mb-4">Photo Locations</h3>
        <div className="h-80 bg-slate-100 rounded-xl animate-pulse" />
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
      <h3 className="text-lg font-semibold text-slate-900 mb-4">Photo Locations</h3>
      <div className="h-80 rounded-xl overflow-hidden">
        <MapContainer
          center={[36.7783, -119.4179]}
          zoom={6}
          scrollWheelZoom={false}
          className="h-full w-full"
        >
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          {locationData.map((location) => (
            <CircleMarker
              key={location.id}
              center={[location.lat, location.lng]}
              radius={Math.sqrt(location.photoCount) * 0.8}
              color="#8B5CF6"
              fillColor="#8B5CF6"
              fillOpacity={0.6}
              weight={2}
            >
              <Popup>
                <div className="p-1">
                  <p className="font-semibold text-slate-900">{location.name}</p>
                  <p className="text-sm text-slate-600">{location.photoCount} photos</p>
                </div>
              </Popup>
            </CircleMarker>
          ))}
        </MapContainer>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-2">
        {locationData.slice(0, 4).map((location) => (
          <div key={location.id} className="flex items-center justify-between p-2 bg-slate-50 rounded-lg">
            <span className="text-sm text-slate-600 truncate">{location.name}</span>
            <span className="text-sm font-semibold text-violet-600">{location.photoCount}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
