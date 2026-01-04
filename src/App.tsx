import React from 'react';
import './App.scss';
import L from 'leaflet';
import { Map } from './components/Map/Map';
import { Edit } from './components/Edit/Edit';

const position = new L.LatLng(48.123241119049474, -1.8601046809681876);


export function App() {
  return (
    <Map position={position}>
      <Edit />
    </Map>
  );
}

