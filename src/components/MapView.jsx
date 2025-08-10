import React from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";

// Fix icon issues with Leaflet in React
import L from "leaflet";
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

export default function MapView({ reports }) {
  // If no reports, center map to some default location (e.g., India center)
  const center = reports.length
    ? [reports[0].lat || 12.9716, reports[0].lng || 77.5946]
    : [20.5937, 78.9629];

  return (
    <div style={{ height: "400px", marginTop: 20 }}>
      <MapContainer center={center} zoom={6} scrollWheelZoom={true} style={{ height: "100%", width: "100%" }}>
        <TileLayer
          attribution='&copy; <a href="https://osm.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {reports.map(({ id, location, description, lat, lng }) => (
          <Marker key={id} position={[lat, lng]}>
            <Popup>
              <strong>{location}</strong>
              <br />
              {description}
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
