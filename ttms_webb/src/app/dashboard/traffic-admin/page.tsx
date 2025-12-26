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

export default function TrafficIncidents() {
  const [incidents, setIncidents] = useState<Incident[]>([]);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/incidents/")
      .then((res) => res.json())
      .then((data) => setIncidents(data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Traffic Incidents</h2>
      <ul>
        {incidents.map((incident) => (
          <li key={incident.id} className="mb-4 border p-3 rounded-md">
            <strong>Type:</strong> {incident.incident_type} <br />
            <strong>Location:</strong> {incident.location.name} <br />
            <strong>Status:</strong> {incident.status} <br />
            <strong>Reported:</strong>{" "}
            {new Date(incident.reported_time).toLocaleString()} <br />
            {incident.image && (
              <img
                src={incident.image}
                alt={incident.incident_type}
                className="mt-2 w-64 rounded-md"
              />
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
