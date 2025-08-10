import React, { useEffect, useState } from "react";
import { db } from "./firebase";
import { collection, query, orderBy, onSnapshot } from "firebase/firestore";

import Header from "./components/Header";
import ReportForm from "./components/ReportForm";
import ReportList from "./components/ReportList";
import MapView from "./components/MapView";

export default function App() {
  const [reports, setReports] = useState([]);
  const [filteredReports, setFilteredReports] = useState([]);

  useEffect(() => {
    const q = query(collection(db, "reports"), orderBy("createdAt", "desc"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const allReports = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      setReports(allReports);
      setFilteredReports(allReports);
    });
    return () => unsubscribe();
  }, []);

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #f7f9fc 0%, #e4f0f6 100%)",
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      padding: 20,
      color: "#333"
    }}>
      <Header />
      <ReportForm />
      <ReportList reports={reports} setFilteredReports={setFilteredReports} />
      <MapView reports={filteredReports} />
    </div>
  );
}
