import { useEffect, useState } from 'react';
import {
  getContacts,
  getContactsByStatus,
  getFollowUpsDue,
  markFollowUp,
  markInterested,
  markNotInterested,
} from '../services/api';

function Contacts() {
  const [contacts, setContacts] = useState([]);
  const [filter, setFilter] = useState('All');
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  const loadContacts = async () => {
    setLoading(true);
    try {
      let res;
      if (filter === 'All') {
        res = await getContacts();
      } else if (filter === 'Follow-up Due') {
        res = await getFollowUpsDue();
      } else {
        res = await getContactsByStatus(filter);
      }
      setContacts(res.data || []);
    } catch (err) {
      console.error(err);
      setMessage('Failed to load contacts');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadContacts();
  }, [filter]);

  const handleFollowUp = async (id) => {
    const date = window.prompt('Enter follow-up date (YYYY-MM-DD)');
    if (!date) return;
    const notes = window.prompt('Notes (optional)') || '';
    try {
      await markFollowUp(id, { followUpDate: date, notes });
      setMessage('Marked as Follow-up');
      loadContacts();
    } catch (err) {
      setMessage('Failed to update');
    }
  };

  const handleInterested = async (id) => {
    const notes = window.prompt('Notes (optional)') || '';
    try {
      await markInterested(id, { notes });
      setMessage('Marked as Interested');
      loadContacts();
    } catch (err) {
      setMessage('Failed to update');
    }
  };

  const handleNotInterested = async (id) => {
    const notes = window.prompt('Notes (optional)') || '';
    try {
      await markNotInterested(id, { notes });
      setMessage('Marked as Not Interested');
      loadContacts();
    } catch (err) {
      setMessage('Failed to update');
    }
  };

  const statusColor = (status) => {
    switch (status) {
      case 'New': return 'bg-blue-100 text-blue-800';
      case 'Follow-up': return 'bg-yellow-100 text-yellow-800';
      case 'Interested': return 'bg-green-100 text-green-800';
      case 'Not Interested': return 'bg-gray-100 text-gray-600';
      case 'Converted': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="p-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-slate-800">Calling Database</h1>
          <p className="text-sm text-slate-500">Manage contacts before they become leads</p>
        </div>
      </div>

      {message && (
        <div className="mb-4 p-3 bg-slate-100 text-slate-700 text-sm rounded">
          {message}
        </div>
      )}

      {/* Filters */}
      <div className="flex flex-wrap gap-2 mb-5">
        {['All', 'New', 'Follow-up', 'Follow-up Due', 'Interested', 'Not Interested'].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-3 py-1.5 text-sm rounded border ${
              filter === f
                ? 'bg-slate-900 text-white border-slate-900'
                : 'bg-white text-slate-700 border-gray-300 hover:border-slate-400'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="bg-white border border-gray-200 rounded overflow-hidden">
        {loading ? (
          <div className="p-8 text-center text-slate-500">Loading...</div>
        ) : contacts.length === 0 ? (
          <div className="p-8 text-center text-slate-500">No contacts found</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 text-slate-600">
                <tr>
                  <th className="text-left px-4 py-3">ID</th>
                  <th className="text-left px-4 py-3">Name</th>
                  <th className="text-left px-4 py-3">Phone</th>
                  <th className="text-left px-4 py-3">Source</th>
                  <th className="text-left px-4 py-3">Status</th>
                  <th className="text-left px-4 py-3">Follow-up</th>
                  <th className="text-left px-4 py-3">Assigned</th>
                  <th className="text-left px-4 py-3">Actions</th>
                </tr>
              </thead>
              <tbody>
                {contacts.map((c) => (
                  <tr key={c.id} className="border-t border-gray-100 hover:bg-slate-50">
                    <td className="px-4 py-3 font-medium">{c.contactId}</td>
                    <td className="px-4 py-3">{c.name || '-'}</td>
                    <td className="px-4 py-3">{c.phone}</td>
                    <td className="px-4 py-3">{c.source || '-'}</td>
                    <td className="px-4 py-3">
                      <span className={`px-2 py-1 rounded text-xs ${statusColor(c.status)}`}>
                        {c.status}
                      </span>
                    </td>
                    <td className="px-4 py-3">{c.followUpDate || '-'}</td>
                    <td className="px-4 py-3">{c.assignedTo || '-'}</td>
                    <td className="px-4 py-3">
                      <div className="flex flex-wrap gap-1">
                        <button
                          onClick={() => handleFollowUp(c.id)}
                          className="px-2 py-1 text-xs border border-yellow-400 text-yellow-700 rounded hover:bg-yellow-50"
                        >
                          Follow-up
                        </button>
                        <button
                          onClick={() => handleInterested(c.id)}
                          className="px-2 py-1 text-xs border border-green-400 text-green-700 rounded hover:bg-green-50"
                        >
                          Interested
                        </button>
                        <button
                          onClick={() => handleNotInterested(c.id)}
                          className="px-2 py-1 text-xs border border-gray-300 text-gray-600 rounded hover:bg-gray-50"
                        >
                          Not Interested
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default Contacts;