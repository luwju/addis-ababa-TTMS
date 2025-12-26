export default function TransportAdminDashboard() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">
        Transport Authority Dashboard
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="rounded-xl bg-white p-6 shadow">
          <h3 className="font-semibold">Total Vehicles</h3>
          <p className="text-2xl mt-2">120</p>
        </div>

        <div className="rounded-xl bg-white p-6 shadow">
          <h3 className="font-semibold">Active Routes</h3>
          <p className="text-2xl mt-2">45</p>
        </div>

        <div className="rounded-xl bg-white p-6 shadow">
          <h3 className="font-semibold">Incidents Reported</h3>
          <p className="text-2xl mt-2">7</p>
        </div>
      </div>
    </div>
  );
}
