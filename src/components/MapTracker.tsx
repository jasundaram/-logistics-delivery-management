import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { X } from 'lucide-react';

// Fix for default Leaflet marker icons in React
const customIcon = new L.Icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

const destIcon = new L.Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-red.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

interface MapTrackerProps {
  orderId: string;
  dropLatitude: number;
  dropLongitude: number;
  agentLatitude?: number;
  agentLongitude?: number;
  agentName?: string;
  onClose: () => void;
}

export default function MapTracker({ orderId, dropLatitude, dropLongitude, agentLatitude, agentLongitude, agentName, onClose }: MapTrackerProps) {
  const [mapReady, setMapReady] = useState(false);

  // We wait a tick before showing the map to prevent Leaflet sizing bugs in modals
  useEffect(() => {
    const timer = setTimeout(() => setMapReady(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const dropPos: [number, number] = [dropLatitude, dropLongitude];
  const agentPos: [number, number] | null = (agentLatitude && agentLongitude) 
    ? [agentLatitude, agentLongitude] 
    : null;
    
  const centerPos = agentPos || dropPos;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-4xl overflow-hidden flex flex-col h-[80vh]">
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-white">
          <div>
            <h3 className="font-bold text-slate-900">Live Map Tracking</h3>
            <p className="text-xs text-slate-500 mt-0.5">Order ID: <span className="font-mono">{orderId}</span></p>
          </div>
          <button 
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-red-500 bg-slate-50 hover:bg-red-50 rounded-full transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Map Area */}
        <div className="flex-1 w-full relative bg-slate-100">
          {!mapReady && (
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-sm font-semibold text-slate-500 animate-pulse">Loading Map Engine...</span>
            </div>
          )}
          
          {mapReady && (
            <MapContainer 
              center={centerPos} 
              zoom={13} 
              style={{ height: '100%', width: '100%', zIndex: 10 }}
            >
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              
              {/* Destination Marker */}
              <Marker position={dropPos} icon={destIcon}>
                <Popup>
                  <strong className="text-xs">Destination</strong><br/>
                  Delivery Drop-off
                </Popup>
              </Marker>

              {/* Agent Marker */}
              {agentPos && (
                <>
                  <Marker position={agentPos} icon={customIcon}>
                    <Popup>
                      <strong className="text-xs">Courier: {agentName || 'Agent'}</strong><br/>
                      Current Location
                    </Popup>
                  </Marker>
                  
                  {/* Route Line */}
                  <Polyline 
                    positions={[agentPos, dropPos]} 
                    color="#3b82f6" 
                    weight={4}
                    dashArray="10, 10"
                    opacity={0.7}
                  />
                </>
              )}
            </MapContainer>
          )}
        </div>
        
        {/* Footer Info */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 text-xs text-slate-600 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-blue-500 inline-block border-2 border-white shadow-sm"></span>
              <span>Courier Location</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-red-500 inline-block border-2 border-white shadow-sm"></span>
              <span>Destination</span>
            </div>
          </div>
          <div className="font-medium text-slate-400">
            {agentPos ? 'Live GPS Tracking Active' : 'Waiting for Courier GPS'}
          </div>
        </div>

      </div>
    </div>
  );
}
