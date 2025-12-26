// app/dashboard/traffic-manager/page.tsx
'use client';

import { useEffect, useState } from 'react';
import { TrafficIncident } from '@/types/traffic';

export default function TrafficManagerPage() {
  const [incidents, setIncidents] = useState<TrafficIncident[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchIncidents();
  }, []);

  const fetchIncidents = async () => {
    try {
      const response = await fetch('http://localhost:8000/api/incidents/', {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('access_token')}`
        }
      });
      const data = await response.json();
      setIncidents(data);
    } catch (error) {
      console.error('Error fetching incidents:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Traffic Manager Dashboard</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {incidents.map((incident) => (
          <div key={incident.id} className="bg-white rounded-lg shadow p-4">
            <h3 className="font-bold">{incident.incidentType}</h3>
            <p className="text-sm text-gray-600">{incident.locationName}</p>
            <p className="text-sm">Status: {incident.status}</p>
            <button className="mt-2 px-3 py-1 bg-blue-500 text-white rounded">
              View Details
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}