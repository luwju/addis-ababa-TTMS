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

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/incidents/")
      .then((res) => res.json())
      .then((data) => setIncidents(data))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading analytics...</p>;

  // Count incidents by type
  const incidentTypeCounts = incidents.reduce<Record<string, number>>((acc, inc) => {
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
    <div>
      <h1 className="text-2xl font-bold mb-6">City Admin Analytics</h1>
      <div className="max-w-3xl">
        <Bar data={data} options={{ responsive: true, plugins: { legend: { position: "top" } } }} />
      </div>
    </div>
  );
}
