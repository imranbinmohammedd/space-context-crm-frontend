import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getLeads, searchLeads } from '../services/api';

const inboxChannels = ['All channels', 'WhatsApp', 'Instagram', 'Email'];

const getInboxChannel = (source = '') => {
  const normalizedSource = source.toLowerCase();
  if (normalizedSource.includes('whatsapp') || normalizedSource.includes('whats app')) return 'WhatsApp';
  if (normalizedSource.includes('instagram') || normalizedSource.includes('insta') || normalizedSource === 'ig') return 'Instagram';
  if (normalizedSource.includes('email') || normalizedSource.includes('e-mail')) return 'Email';
  return null;
};

function Leads() {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [channel, setChannel] = useState('All channels');
  const [error, setError] = useState('');

  const loadLeads = () => {
    setLoading(true);
    setError('');
    getLeads()
      .then((res) => {
        setLeads(res.data || []);
        setLoading(false);
      })
      .catch(() => {
        setError('Could not load inbox enquiries. Please try again.');
        setLoading(false);
      });
  };

  useEffect(() => {
    loadLeads();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (!search.trim()) {
      loadLeads();
      return;
    }
    setLoading(true);
    setError('');
    searchLeads(search)
      .then((res) => setLeads(res.data || []))
      .catch(() => setError('Could not search inbox enquiries. Please try again.'))
      .finally(() => setLoading(false));
  };

  const inboxLeads = leads.filter((lead) => {
    const sourceChannel = getInboxChannel(lead.source);
    return sourceChannel && (channel === 'All channels' || sourceChannel === channel);
  });

  return (
    <div>
      <div className="mb-5">
        <h2 className="text-lg font-semibold text-slate-900">Inbox</h2>
        <p className="mt-1 text-sm text-slate-500">WhatsApp, Instagram, and email enquiries.</p>
      </div>

      <form onSubmit={handleSearch} className="mb-4 flex gap-2">
        <input
          type="text"
          placeholder="Search by name or phone..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border px-3 py-2 rounded w-64"
        />
        <button type="submit" className="bg-slate-700 text-white px-4 py-2 rounded">
          Search
        </button>
      </form>

      <nav aria-label="Inbox source filter" className="mb-5 flex gap-1 overflow-x-auto border-b border-gray-200">
        {inboxChannels.map((inboxChannel) => {
          const selected = channel === inboxChannel;
          return (
            <button
              key={inboxChannel}
              type="button"
              aria-pressed={selected}
              onClick={() => setChannel(inboxChannel)}
              className={`shrink-0 border-b-2 px-3 py-2.5 text-sm font-medium ${
                selected
                  ? 'border-slate-900 text-slate-900'
                  : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              {inboxChannel}
            </button>
          );
        })}
      </nav>

      {loading ? (
        <div className="py-8 text-center text-sm text-slate-500">Loading inbox...</div>
      ) : error ? (
        <div role="alert" className="border-y border-red-200 py-4 text-sm text-red-700">{error}</div>
      ) : inboxLeads.length === 0 ? (
        <div className="border-y border-gray-200 py-10 text-center text-sm text-slate-500">
          No {channel === 'All channels' ? 'WhatsApp, Instagram, or email' : channel} enquiries found.
          <span className="mt-1 block">Only leads with a matching source appear in Inbox. Enquiry-form leads remain in Layer 2.</span>
        </div>
      ) : (
        <div className="overflow-x-auto border-y border-gray-200">
          <table className="w-full min-w-[700px] text-left text-sm">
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
              {inboxLeads.map((lead) => (
                <tr key={lead.id} className="border-t border-gray-100">
                  <td className="px-3 py-3 text-slate-600">{lead.leadId || '-'}</td>
                  <td className="px-3 py-3 font-medium text-slate-800">{lead.name || 'Unnamed lead'}</td>
                  <td className="px-3 py-3 text-slate-600">{lead.phone || '-'}</td>
                  <td className="px-3 py-3 text-slate-600">{lead.source || '-'}</td>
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
    </div>
  );
}

export default Leads;