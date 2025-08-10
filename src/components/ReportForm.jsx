import React, { useState } from "react";
import { db } from "../firebase";
import { collection, addDoc, Timestamp } from "firebase/firestore";

export default function ReportForm() {
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");
  const [lat, setLat] = useState("");
  const [lng, setLng] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!location || !description || !lat || !lng) return alert("Please fill all fields");

    setSubmitting(true);

    try {
      await addDoc(collection(db, "reports"), {
        location,
        description,
        lat: parseFloat(lat),
        lng: parseFloat(lng),
        createdAt: Timestamp.now()
      });
      alert("Report submitted!");
      setLocation("");
      setDescription("");
      setLat("");
      setLng("");
    } catch (err) {
      console.error(err);
      alert("Error submitting report");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        maxWidth: 600,
        margin: "20px auto",
        padding: 20,
        backgroundColor: "white",
        borderRadius: 10,
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)"
      }}
    >
      <h2 style={{ marginBottom: 15, color: "#0077b6" }}>Report a Sighting</h2>
      <input
        type="text"
        placeholder="Enter location (e.g. Hoskote)"
        value={location}
        onChange={(e) => setLocation(e.target.value)}
        style={inputStyle}
        disabled={submitting}
      />
      <textarea
        placeholder="Description of the sighting"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        style={{ ...inputStyle, height: 80 }}
        disabled={submitting}
      />
      <div style={{ display: "flex", gap: "10px", marginBottom: 15 }}>
        <input
          type="number"
          step="any"
          placeholder="Latitude"
          value={lat}
          onChange={(e) => setLat(e.target.value)}
          style={{ ...inputStyle, flex: 1 }}
          disabled={submitting}
        />
        <input
          type="number"
          step="any"
          placeholder="Longitude"
          value={lng}
          onChange={(e) => setLng(e.target.value)}
          style={{ ...inputStyle, flex: 1 }}
          disabled={submitting}
        />
      </div>
      <button
        type="submit"
        disabled={submitting}
        style={{
          backgroundColor: "#0077b6",
          color: "white",
          border: "none",
          padding: "10px 20px",
          borderRadius: 6,
          cursor: submitting ? "not-allowed" : "pointer",
          fontWeight: "bold",
          fontSize: 16,
          width: "100%"
        }}
      >
        {submitting ? "Submitting..." : "Submit Report"}
      </button>
    </form>
  );
}

const inputStyle = {
  width: "100%",
  padding: "10px",
  marginBottom: 15,
  borderRadius: 5,
  border: "1px solid #ccc",
  fontSize: 16,
  boxSizing: "border-box"
};
