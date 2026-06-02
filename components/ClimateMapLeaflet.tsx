"use client";

import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
} from "react-leaflet";

import L from "leaflet";
import "leaflet/dist/leaflet.css";

/* ===========================
   Icônes colorées
=========================== */

const blueIcon = new L.Icon({
  iconUrl:
    "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-blue.png",
  shadowUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

const greenIcon = new L.Icon({
  iconUrl:
    "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-green.png",
  shadowUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

const yellowIcon = new L.Icon({
  iconUrl:
    "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-gold.png",
  shadowUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

const redIcon = new L.Icon({
  iconUrl:
    "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-red.png",
  shadowUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

export default function ClimateMapLeaflet() {
  return (
    <MapContainer
      center={[4.0511, 9.7679]}
      zoom={5}
      scrollWheelZoom={true}
      style={{
        height: "100%",
        width: "100%",
      }}
    >
      <TileLayer
        attribution="&copy; OpenStreetMap contributors"
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {/* Yaoundé */}
      <Marker
        position={[3.848, 11.502]}
        icon={greenIcon}
      >
        <Popup>
          <strong>Yaoundé</strong>
          <br />
          Conditions normales
        </Popup>
      </Marker>

      {/* Douala */}
      <Marker
        position={[4.0511, 9.7679]}
        icon={blueIcon}
      >
        <Popup>
          <strong>Douala</strong>
          <br />
          Forte pluviométrie
        </Popup>
      </Marker>

      {/* Libreville */}
      <Marker
        position={[0.4162, 9.4673]}
        icon={yellowIcon}
      >
        <Popup>
          <strong>Libreville</strong>
          <br />
          Vigilance
        </Popup>
      </Marker>

      {/* Bangui */}
      <Marker
        position={[4.3947, 18.5582]}
        icon={redIcon}
      >
        <Popup>
          <strong>Bangui</strong>
          <br />
          Sécheresse sévère
        </Popup>
      </Marker>
    </MapContainer>
  );
}