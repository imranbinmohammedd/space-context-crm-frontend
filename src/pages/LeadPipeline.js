import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { getLeads } from '../services/api';

const views = [
  { id: 'total', label: 'Total Leads' },
  { id: 'qualified', label: 'Qualified Leads' },
  { id: 'nurture', label: 'Nurture Leads' },
];

function LeadPipeline() {
  const [searchParams, setSearchParams] = useSearchParams();
  const requestedView = searchParams.get('view');
  const activeView = views.some((view) => view.id === requestedView) ? requestedView : 'total';
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;

    getLeads()
      .then((response) => {
        if (active) setLeads(response.data || []);
      })
      .catch(() => {
        if (active) setError('Could not load leads. Please try again.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => { active = false; };
  }, []);

  const qualifiedLeads = leads.filter((lead) => (lead.status || '').toLowerCase() === 'qualified');
  const nurtureLeads = leads.filter((lead) => (lead.status || '').toLowerCase() === 'nurture');
  const visibleLeads = activeView === 'qualified'
    ? qualifiedLeads
    : activeView === 'nurture'
      ? nurtureLeads
      : leads;
  const counts = {
    total: leads.length,
    qualified: qualifiedLeads.length,
    nurture: nurtureLeads.length,
  };

  return (
    <section className="mx-auto max-w-7xl">
      <header className="mb-6">
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Workspace / Layer 2</p>
        <h1 className="mt-2 text-2xl font-semibold text-slate-900">Lead Pipeline</h1>
        <p className="mt-1 text-sm text-slate-500">Review incoming leads and their source.</p>
      </header>

      <div className="mb-6 border-y border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
        Leads are not auto-classified yet. The evaluation form and scoring rules are pending client confirmation.
      </div>

      <nav aria-label="Lead pipeline views" className="mb-6 flex gap-1 overflow-x-auto border-b border-gray-200">
        {views.map((view) => {
          const selected = activeView === view.id;
          return (
            <button
              key={view.id}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setSearchParams({ view: view.id })}
              className={`shrink-0 border-b-2 px-4 py-3 text-sm font-medium ${
                selected
                  ? 'border-slate-900 text-slate-900'
                  : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              {view.label} <span className="ml-1 text-xs text-slate-500">{counts[view.id]}</span>
            </button>
          );
        })}
      </nav>

      {loading ? (
        <div className="py-10 text-center text-sm text-slate-500">Loading leads...</div>
      ) : error ? (
        <div role="alert" className="border-y border-red-200 py-4 text-sm text-red-700">{error}</div>
      ) : visibleLeads.length === 0 ? (
        <div className="border-y border-gray-200 py-10 text-center text-sm text-slate-500">
          {activeView === 'total'
            ? 'No leads have been submitted yet.'
            : activeView === 'qualified'
              ? 'No leads are marked Qualified. Classification will be available after the evaluation rules are confirmed.'
              : 'No leads are marked Nurture. Classification will be available after the evaluation rules are confirmed.'}
        </div>
      ) : (
        <div className="overflow-x-auto border-y border-gray-200">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="text-xs uppercase text-slate-500">
              <tr>
                <th className="px-3 py-3 font-medium">Lead ID</th>
                <th className="px-3 py-3 font-medium">Name</th>
                <th className="px-3 py-3 font-medium">Phone</th>
                <th className="px-3 py-3 font-medium">Source</th>
                <th className="px-3 py-3 font-medium">Stage</th>
                <th className="px-3 py-3 font-medium">Status</th>
                <th className="px-3 py-3 font-medium">Details</th>
              </tr>
            </thead>
            <tbody>
              {visibleLeads.map((lead) => (
                <tr key={lead.id} className="border-t border-gray-100">
                  <td className="px-3 py-3 text-slate-600">{lead.leadId || '-'}</td>
                  <td className="px-3 py-3 font-medium text-slate-800">{lead.name || 'Unnamed lead'}</td>
                  <td className="px-3 py-3 text-slate-600">{lead.phone || '-'}</td>
                  <td className="px-3 py-3 text-slate-600">{lead.source || 'Unknown'}</td>
                  <td className="px-3 py-3 text-slate-600">{lead.currentStage || '-'}</td>
                  <td className="px-3 py-3 text-slate-600">{lead.status || '-'}</td>
                  <td className="px-3 py-3">
                    <Link to={`/leads/${lead.id}`} className="font-medium text-slate-800 underline underline-offset-2">
                      Open lead
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default LeadPipeline;