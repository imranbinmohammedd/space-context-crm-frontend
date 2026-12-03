import { useState } from 'react';
import { createContact } from '../services/api';

const initialForm = {
  name: '',
  phone: '',
  email: '',
  source: '',
  location: '',
  status: 'New',
  followUpDate: '',
  assignedTo: '',
  createdBy: '',
  notes: '',
};

function AddContact() {
  const [form, setForm] = useState(initialForm);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setError('');
    setSubmitted(false);

    try {
      await createContact({
        ...form,
        followUpDate: form.followUpDate || null,
      });
      setForm(initialForm);
      setSubmitted(true);
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Could not save the contact. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass = 'mt-1 block w-full rounded border border-gray-300 bg-white px-3 py-2 text-sm text-slate-800 focus:border-slate-500 focus:outline-none focus:ring-1 focus:ring-slate-500';
  const labelClass = 'block text-sm font-medium text-slate-700';

  return (
    <main className="min-h-screen bg-gray-100 px-4 py-10">
      <div className="mx-auto max-w-4xl">
        <header className="mb-6">
          <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">Space &amp; Context</p>
          <h1 className="mt-2 text-2xl font-semibold text-slate-800">Contact Entry</h1>
          <p className="mt-1 text-sm text-slate-500">Submit a contact to the team database.</p>
        </header>

        {submitted && (
          <div role="status" className="mb-5 rounded border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800">
            Contact added to the CRM contact database.
          </div>
        )}

        <form onSubmit={handleSubmit} className="rounded border border-gray-200 bg-white p-6">
          {error && (
            <div role="alert" className="mb-5 rounded border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <label className={labelClass}>
              Name <span className="text-red-600">*</span>
              <input className={inputClass} name="name" value={form.name} onChange={handleChange} required />
            </label>
            <label className={labelClass}>
              Phone <span className="text-red-600">*</span>
              <input className={inputClass} name="phone" type="tel" value={form.phone} onChange={handleChange} required />
            </label>
            <label className={labelClass}>
              Email
              <input className={inputClass} name="email" type="email" value={form.email} onChange={handleChange} />
            </label>
            <label className={labelClass}>
              Source
              <input className={inputClass} name="source" value={form.source} onChange={handleChange} placeholder="Referral, Instagram, walk-in..." />
            </label>
            <label className={labelClass}>
              Location
              <input className={inputClass} name="location" value={form.location} onChange={handleChange} />
            </label>
            <label className={labelClass}>
              Status
              <select className={inputClass} name="status" value={form.status} onChange={handleChange}>
                <option>New</option>
                <option>Follow-up</option>
                <option>Interested</option>
                <option>Not Interested</option>
                <option>Converted</option>
              </select>
            </label>
            <label className={labelClass}>
              Follow-up date
              <input className={inputClass} name="followUpDate" type="date" value={form.followUpDate} onChange={handleChange} />
            </label>
            <label className={labelClass}>
              Assigned to
              <input className={inputClass} name="assignedTo" value={form.assignedTo} onChange={handleChange} />
            </label>
            <label className={labelClass}>
              Created by
              <input className={inputClass} name="createdBy" value={form.createdBy} onChange={handleChange} />
            </label>
            <label className={`${labelClass} md:col-span-2`}>
              Notes
              <textarea className={inputClass} name="notes" rows="4" value={form.notes} onChange={handleChange} />
            </label>
          </div>

          <div className="mt-6 flex justify-end border-t border-gray-100 pt-5">
            <button
              type="submit"
              disabled={submitting}
              className="rounded bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting ? 'Saving...' : 'Save Contact'}
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}

export default AddContact;