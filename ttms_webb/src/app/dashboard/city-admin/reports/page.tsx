"use client";

import { useEffect, useState } from "react";

type Location = {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
};

type Incident = {
  id: number;
  location: Location;
  incident_type: string;
  image: string | null;
  reported_time: string;
  status: string;
};

export default function CityReportsPage() {
  const [incidents, setIncidents] = useState<Incident[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/incidents/")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch incidents");
        return res.json();
      })
      .then((data) => setIncidents(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading reports...</p>;
  if (error) return <p className="text-red-600">Error: {error}</p>;

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">City Admin Reports</h1>
      <table className="min-w-full bg-white border border-gray-200">
        <thead>
          <tr className="bg-gray-100">
            <th className="px-4 py-2 border">ID</th>
            <th className="px-4 py-2 border">Location</th>
            <th className="px-4 py-2 border">Type</th>
            <th className="px-4 py-2 border">Image</th>
            <th className="px-4 py-2 border">Reported Time</th>
            <th className="px-4 py-2 border">Status</th>
          </tr>
        </thead>
        <tbody>
          {incidents.map((incident) => (
            <tr key={incident.id}>
              <td className="px-4 py-2 border">{incident.id}</td>
              <td className="px-4 py-2 border">{incident.location.name}</td>
              <td className="px-4 py-2 border">{incident.incident_type}</td>
              <td className="px-4 py-2 border">
                {incident.image ? (
                  <img src={incident.image} alt="Incident" className="w-20 h-20 object-cover" />
                ) : (
                  "No image"
                )}
              </td>
              <td className="px-4 py-2 border">{new Date(incident.reported_time).toLocaleString()}</td>
              <td className="px-4 py-2 border">{incident.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
