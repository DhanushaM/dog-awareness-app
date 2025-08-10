import React from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

// Fix default icon issue in Leaflet + React
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

export default function MapView({ reports }) {
  // Filter out reports missing valid lat/lng
  const validReports = reports.filter(report => {
    const lat = Number(report.lat);
    const lng = Number(report.lng);
    return (
      lat !== undefined &&
      lng !== undefined &&
      !isNaN(lat) &&
      !isNaN(lng) &&
      lat >= -90 && lat <= 90 &&
      lng >= -180 && lng <= 180
    );
  });

  // Default center — India approx
  const defaultCenter = [20.5937, 78.9629];

  // Center on first valid report, or default
  const center = validReports.length
    ? [Number(validReports[0].lat), Number(validReports[0].lng)]
    : defaultCenter;

  return (
    <div style={{ height: "400px", marginTop: 20 }}>
      <MapContainer
        center={center}
        zoom={7}
        scrollWheelZoom={true}
        style={{ height: "100%", width: "100%" }}
      >
        <TileLayer
          attribution='&copy; <a href="https://osm.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {validReports.map(({ id, location, description, lat, lng }) => (
          <Marker key={id} position={[Number(lat), Number(lng)]}>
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
