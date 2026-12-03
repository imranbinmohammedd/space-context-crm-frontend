import { useEffect, useState } from 'react';
import { getDashboard } from '../services/api';

function Dashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getDashboard()
      .then((res) => {
        setStats(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  if (loading) return <div>Loading dashboard...</div>;
  if (!stats) return <div>Failed to load dashboard</div>;

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-white p-5 rounded-lg shadow">
          <div className="text-sm text-gray-500">Total Leads</div>
          <div className="text-3xl font-bold mt-1">{stats.totalLeads}</div>
        </div>
        <div className="bg-white p-5 rounded-lg shadow">
          <div className="text-sm text-gray-500">Open Leads</div>
          <div className="text-3xl font-bold mt-1 text-blue-600">{stats.openLeads}</div>
        </div>
        <div className="bg-white p-5 rounded-lg shadow">
          <div className="text-sm text-gray-500">Won Leads</div>
          <div className="text-3xl font-bold mt-1 text-green-600">{stats.wonLeads}</div>
        </div>
        <div className="bg-white p-5 rounded-lg shadow">
          <div className="text-sm text-gray-500">Conversion Rate</div>
          <div className="text-3xl font-bold mt-1">{stats.conversionRate}%</div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-5 rounded-lg shadow">
          <h2 className="font-semibold mb-3">Leads by Stage</h2>
          <ul className="space-y-2">
            {Object.entries(stats.stageCount || {}).map(([stage, count]) => (
              <li key={stage} className="flex justify-between text-sm">
                <span>{stage}</span>
                <span className="font-medium">{count}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-white p-5 rounded-lg shadow">
          <h2 className="font-semibold mb-3">Leads by Source</h2>
          <ul className="space-y-2">
            {Object.entries(stats.sourceCount || {}).map(([source, count]) => (
              <li key={source} className="flex justify-between text-sm">
                <span>{source}</span>
                <span className="font-medium">{count}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;