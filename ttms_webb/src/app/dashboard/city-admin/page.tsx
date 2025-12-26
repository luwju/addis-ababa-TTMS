"use client";

import { useEffect, useState } from "react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

type Location = {
  id: number;
  name: string;
};

type Incident = {
  id: number;
  location: Location;
  incident_type: string;
  status: string;
};

export default function CityAnalyticsPage() {
  const [incidents, setIncidents] = useState<Incident[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedLocation, setSelectedLocation] = useState<number | "all">("all");
  const [selectedStatus, setSelectedStatus] = useState<string>("all");

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/incidents/")
      .then((res) => res.json())
      .then((data) => setIncidents(data))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading analytics...</p>;

  const locations = Array.from(
    new Set(incidents.map((inc) => inc.location.name))
  );

  const statuses = Array.from(new Set(incidents.map((inc) => inc.status)));

  // Filter incidents
  const filteredIncidents = incidents.filter((inc) => {
    const locationMatch = selectedLocation === "all" || inc.location.id === selectedLocation;
    const statusMatch = selectedStatus === "all" || inc.status === selectedStatus;
    return locationMatch && statusMatch;
  });

  // Count incidents by type
  const incidentTypeCounts = filteredIncidents.reduce<Record<string, number>>((acc, inc) => {
    acc[inc.incident_type] = (acc[inc.incident_type] || 0) + 1;
    return acc;
  }, {});

  const data = {
    labels: Object.keys(incidentTypeCounts),
    datasets: [
      {
        label: "Number of Incidents",
        data: Object.values(incidentTypeCounts),
        backgroundColor: ["#FF6384", "#36A2EB", "#FFCE56", "#4BC0C0"],
      },
    ],
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">City Admin Analytics</h1>

      {/* Filters */}
      <div className="flex gap-4 mb-6">
        <select
          className="border px-3 py-2 rounded"
          value={selectedLocation}
          onChange={(e) => setSelectedLocation(e.target.value === "all" ? "all" : Number(e.target.value))}
        >
          <option value="all">All Locations</option>
          {locations.map((name, idx) => (
            <option key={idx} value={incidents.find((i) => i.location.name === name)?.location.id}>
              {name}
            </option>
          ))}
        </select>

        <select
          className="border px-3 py-2 rounded"
          value={selectedStatus}
          onChange={(e) => setSelectedStatus(e.target.value)}
        >
          <option value="all">All Statuses</option>
          {statuses.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>
      </div>

      {/* Chart */}
      <div className="max-w-4xl">
        <Bar data={data} options={{ responsive: true, plugins: { legend: { position: "top" } } }} />
      </div>
    </div>
  );
}
