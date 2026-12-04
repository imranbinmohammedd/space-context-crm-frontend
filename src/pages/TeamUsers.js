import { useEffect, useState } from 'react';
import { createTeamUser, getTeamUsers } from '../services/api';

function TeamUsers() {
  const [users, setUsers] = useState([]);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const loadUsers = async () => {
    try {
      const response = await getTeamUsers();
      setUsers(response.data || []);
    } catch (requestError) {
      setError('Could not load team accounts.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setMessage('');
    setError('');
    try {
      await createTeamUser({ email: email.trim(), password });
      setEmail('');
      setPassword('');
      setMessage('Team account created. Share its initial password through a secure channel.');
      await loadUsers();
    } catch (requestError) {
      const status = requestError.response?.status;
      if (status === 409) {
        setError('An account already exists for that email.');
      } else if (status === 400) {
        setError('Enter a valid email and a password with at least 12 characters.');
      } else if (status === 401 || status === 403) {
        setError('Your session expired or its security token is stale. Sign out and sign in again.');
      } else {
        setError('Could not create the account. Check the backend service status and try again.');
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="mx-auto max-w-4xl">
      <header className="mb-6">
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Administration</p>
        <h1 className="mt-2 text-2xl font-semibold text-slate-900">Team accounts</h1>
      </header>

      <form onSubmit={handleSubmit} className="mb-8 grid gap-4 border-y border-gray-200 py-5 md:grid-cols-[1fr_1fr_auto] md:items-end">
        <label className="block text-sm font-medium text-slate-700">
          Team member email
          <input
            className="mt-1 block w-full rounded border border-gray-300 px-3 py-2 text-sm"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />
        </label>
        <label className="block text-sm font-medium text-slate-700">
          Initial password
          <input
            className="mt-1 block w-full rounded border border-gray-300 px-3 py-2 text-sm"
            type="password"
            minLength="12"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />
        </label>
        <button
          type="submit"
          disabled={submitting}
          className="rounded bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800 disabled:opacity-60"
        >
          {submitting ? 'Creating...' : 'Create account'}
        </button>
      </form>

      {message && <p role="status" className="mb-4 text-sm text-green-700">{message}</p>}
      {error && <p role="alert" className="mb-4 text-sm text-red-700">{error}</p>}

      {loading ? (
        <p className="py-6 text-sm text-slate-500">Loading accounts...</p>
      ) : (
        <div className="overflow-x-auto border-y border-gray-200">
          <table className="w-full text-left text-sm">
            <thead className="text-xs uppercase text-slate-500">
              <tr>
                <th className="px-3 py-3 font-medium">Email</th>
                <th className="px-3 py-3 font-medium">Role</th>
                <th className="px-3 py-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id} className="border-t border-gray-100">
                  <td className="px-3 py-3 text-slate-800">{user.email}</td>
                  <td className="px-3 py-3 text-slate-600">{user.role}</td>
                  <td className="px-3 py-3 text-slate-600">{user.enabled ? 'Active' : 'Disabled'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default TeamUsers;