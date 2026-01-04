import React, { ReactNode } from 'react';
import './Map.scss';
import { MapContainer, TileLayer } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import 'leaflet-draw/dist/leaflet.draw.css';


interface MapProps {
  position: L.LatLng;
  children?: ReactNode;
}


export function Map({ position, children }: MapProps) {
  return (
    <MapContainer center={position} zoom={18} scrollWheelZoom={false} id="map">
    <TileLayer
      attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
    />
    { children }
  </MapContainer>
  );
}
