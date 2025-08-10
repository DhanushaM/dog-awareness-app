import React, { useState } from "react";

export default function ReportList({ reports, setFilteredReports }) {
  const [filter, setFilter] = useState("");

  const handleFilterChange = (e) => {
    const val = e.target.value;
    setFilter(val);

    if (!val.trim()) {
      setFilteredReports(reports);
      return;
    }

    const filtered = reports.filter(({ location, description }) =>
      location.toLowerCase().includes(val.toLowerCase()) ||
      description.toLowerCase().includes(val.toLowerCase())
    );
    setFilteredReports(filtered);
  };

  return (
    <div style={{ maxWidth: 600, margin: "20px auto" }}>
      <h2 style={{ color: "#0077b6" }}>Reported Sightings</h2>
      <input
        type="text"
        placeholder="Search by location or description"
        value={filter}
        onChange={handleFilterChange}
        style={{
          width: "100%",
          padding: 10,
          marginBottom: 20,
          borderRadius: 6,
          border: "1px solid #ccc",
          fontSize: 16,
          boxSizing: "border-box"
        }}
      />

      {reports.length === 0 ? (
        <p>No reports found.</p>
      ) : (
        <ul style={{ listStyle: "none", paddingLeft: 0 }}>
          {reports.map(({ id, location, description, lat, lng }) => (
            <li
              key={id}
              style={{
                marginBottom: 15,
                padding: 15,
                borderRadius: 8,
                border: "1px solid #ccc",
                boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
                backgroundColor: "white"
              }}
            >
              <strong style={{ color: "#023e8a" }}>{location}</strong> — {description}
              <br />
              📍 Lat: {lat.toFixed(5)}, Lng: {lng.toFixed(5)}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
