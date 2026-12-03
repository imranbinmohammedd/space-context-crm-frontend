import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getContacts, getLeadActivities, getLeads } from '../services/api';

function Responded() {
  const [interactions, setInteractions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;

    const loadInteractions = async () => {
      try {
        const [contactsResponse, leadsResponse] = await Promise.all([
          getContacts(),
          getLeads(),
        ]);
        const contactInteractions = (contactsResponse.data || [])
          .filter((contact) => contact.lastCalledAt)
          .map((contact) => ({
            id: `contact-${contact.id}`,
            name: contact.name || 'Unnamed contact',
            phone: contact.phone,
            source: contact.source,
            kind: 'Contact',
            interaction: contact.status || 'Contacted',
            date: contact.lastCalledAt,
          }));

        const leadActivityResults = await Promise.allSettled(
          (leadsResponse.data || []).map(async (lead) => {
            const response = await getLeadActivities(lead.id);
            return (response.data || [])
              .filter((activity) => ['CALL', 'EMAIL', 'MEETING'].includes((activity.type || '').toUpperCase()))
              .map((activity) => ({
                id: `lead-${lead.id}-activity-${activity.id}`,
                name: lead.name || 'Unnamed lead',
                phone: lead.phone,
                source: lead.source,
                kind: 'Lead',
                interaction: activity.title || activity.type,
                date: activity.createdAt,
                href: `/leads/${lead.id}`,
              }));
          }),
        );

        const leadInteractions = leadActivityResults
          .filter((result) => result.status === 'fulfilled')
          .flatMap((result) => result.value);
        const sortedInteractions = [...contactInteractions, ...leadInteractions]
          .sort((left, right) => new Date(right.date || 0) - new Date(left.date || 0));

        if (active) setInteractions(sortedInteractions);
      } catch (requestError) {
        if (active) setError('Could not load responded records. Please try again.');
      } finally {
        if (active) setLoading(false);
      }
    };

    loadInteractions();
    return () => { active = false; };
  }, []);

  return (
    <div>
      <div className="mb-5">
        <h2 className="text-lg font-semibold text-slate-900">Responded</h2>
        <p className="mt-1 text-sm text-slate-500">Leads and contacts with a recorded call, email, or meeting.</p>
      </div>

      {loading ? (
        <div className="py-10 text-center text-sm text-slate-500">Loading interactions...</div>
      ) : error ? (
        <div role="alert" className="border-y border-red-200 py-4 text-sm text-red-700">{error}</div>
      ) : interactions.length === 0 ? (
        <div className="border-y border-gray-200 py-10 text-center text-sm text-slate-500">
          No recorded interactions yet.
        </div>
      ) : (
        <div className="overflow-x-auto border-y border-gray-200">
          <table className="w-full min-w-[700px] text-left text-sm">
            <thead className="text-xs uppercase text-slate-500">
              <tr>
                <th className="px-3 py-3 font-medium">Name</th>
                <th className="px-3 py-3 font-medium">Record</th>
                <th className="px-3 py-3 font-medium">Source</th>
                <th className="px-3 py-3 font-medium">Interaction</th>
                <th className="px-3 py-3 font-medium">Date</th>
                <th className="px-3 py-3 font-medium">Details</th>
              </tr>
            </thead>
            <tbody>
              {interactions.map((interaction) => (
                <tr key={interaction.id} className="border-t border-gray-100">
                  <td className="px-3 py-3 font-medium text-slate-800">{interaction.name}</td>
                  <td className="px-3 py-3 text-slate-600">{interaction.kind}</td>
                  <td className="px-3 py-3 text-slate-600">{interaction.source || '-'}</td>
                  <td className="px-3 py-3 text-slate-600">{interaction.interaction}</td>
                  <td className="px-3 py-3 text-slate-600">
                    {interaction.date ? new Date(interaction.date).toLocaleString() : '-'}
                  </td>
                  <td className="px-3 py-3">
                    {interaction.href ? (
                      <Link to={interaction.href} className="font-medium text-slate-800 underline underline-offset-2">
                        View lead
                      </Link>
                    ) : (
                      <span className="text-slate-500">{interaction.phone || '-'}</span>
                    )}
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

export default Responded;