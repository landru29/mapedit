import React from 'react';
import './Edit.scss';
import { FeatureGroup, Circle } from 'react-leaflet';
import { EditControl } from "react-leaflet-draw"
import L from 'leaflet';
import  marker from './marker-icon-2x-red.png';
import  markerShadow from 'leaflet/dist/images/marker-shadow.png';


const customIcon = L.icon({
      iconUrl: marker,
      shadowUrl: markerShadow,
      iconSize: [25, 41],
      iconAnchor: [12, 41],
      popupAnchor: [1, -34],
      shadowSize: [41, 41]
    });

export function Edit() {
    const _onEditPath = (edited: L.DrawEvents.Edited) => {
        edited.layers.eachLayer((layer) => {
            if (layer instanceof L.Marker) {
                const markerCoords = layer.getLatLng() as L.LatLng;
                console.log('Edited Marker at: ', markerCoords);
            } else if (layer instanceof L.Polyline) {
                const polylineCoords = layer.getLatLngs() as L.LatLng[];
                console.log('Edited Polyline with coords: ', polylineCoords);
            } else if (layer instanceof L.Polygon) {
                const polygonCoords = layer.getLatLngs() as L.LatLng[][];
                console.log('Edited Polygon with coords: ', polygonCoords);
            }
        });
    };

    const _onCreate = (created: L.DrawEvents.Created) => {
        switch (created.layerType) {
            case 'marker': {
                const markerCoords = (created.layer as L.Marker).getLatLng() as L.LatLng;
                console.log('Marker at: ', markerCoords);
                break;
            }
            case 'polyline': {
                const polylineCoords = (created.layer as L.Polyline).getLatLngs() as L.LatLng[];
                console.log('Polyline with coords: ', polylineCoords);
                break;
            }
            case 'polygon': {
                const polygonCoords = (created.layer as L.Polygon).getLatLngs() as L.LatLng[][];
                console.log('Polygon with coords: ', polygonCoords);
                break;
            }
            default:
                break;
        }
    };

    return (
        <FeatureGroup>
        <EditControl
            position='topright'
            onEdited={_onEditPath}
            onCreated={_onCreate}
            draw={{
                rectangle: false,
                marker: { icon: customIcon},
                circle: false,
                circlemarker: false
            }}
        />
        </FeatureGroup>
    );
}