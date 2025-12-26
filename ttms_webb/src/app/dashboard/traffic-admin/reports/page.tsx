"use client";

import { useEffect, useState } from "react";

interface Location {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
}

interface Incident {
  id: number;
  location: Location;
  incident_type: string;
  image: string | null;
  reported_time: string;
  status: string;
}

export default function TrafficAdminReports() {
  const [incidents, setIncidents] = useState<Incident[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState<string>("ALL");

  useEffect(() => {
    fetchIncidents();
  }, []);

  const fetchIncidents = () => {
    fetch("http://127.0.0.1:8000/api/incidents/")
      .then((res) => res.json())
      .then((data) => {
        setIncidents(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to fetch incidents:", err);
        setLoading(false);
      });
  };

  const updateStatus = (id: number, newStatus: string) => {
    fetch(`http://127.0.0.1:8000/api/incidents/${id}/`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: newStatus }),
    })
      .then((res) => res.json())
      .then(() => fetchIncidents()) // Refresh after update
      .catch((err) => console.error("Failed to update status:", err));
  };

  const filteredIncidents =
    filterStatus === "ALL"
      ? incidents
      : incidents.filter((i) => i.status === filterStatus);

  if (loading) return <div>Loading incidents...</div>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Traffic Reports</h1>

      {/* Filter Buttons */}
      <div className="flex gap-2 mb-6">
        {["ALL", "NEW", "IN_PROGRESS", "RESOLVED"].map((status) => (
          <button
            key={status}
            className={`px-4 py-2 rounded ${
              filterStatus === status
                ? "bg-blue-600 text-white"
                : "bg-gray-200 dark:bg-gray-700"
            }`}
            onClick={() => setFilterStatus(status)}
          >
            {status}
          </button>
        ))}
      </div>

      {/* Incident Cards */}
      <div className="space-y-4">
        {filteredIncidents.map((incident) => (
          <div
            key={incident.id}
            className="border p-4 rounded shadow-sm bg-white dark:bg-gray-800"
          >
            <h2 className="font-semibold">
              {incident.incident_type} - {incident.status}
            </h2>
            <p>
              Location: {incident.location.name} (Lat: {incident.location.latitude}, Lng:{" "}
              {incident.location.longitude})
            </p>
            <p>Reported: {new Date(incident.reported_time).toLocaleString()}</p>
            {incident.image && (
              <img
                src={incident.image}
                alt="Incident"
                className="mt-2 w-full max-w-xs rounded"
              />
            )}

            {/* Status Update Buttons */}
            <div className="mt-2 flex gap-2">
              {incident.status !== "IN_PROGRESS" && (
                <button
                  className="px-2 py-1 bg-yellow-500 text-white rounded"
                  onClick={() => updateStatus(incident.id, "IN_PROGRESS")}
                >
                  Mark In Progress
                </button>
              )}
              {incident.status !== "RESOLVED" && (
                <button
                  className="px-2 py-1 bg-green-600 text-white rounded"
                  onClick={() => updateStatus(incident.id, "RESOLVED")}
                >
                  Mark Resolved
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
