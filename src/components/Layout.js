import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';

function Layout() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const activeLayer = location.pathname.match(/^\/layers\/(\d+)/)?.[1] || '1';

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/login', { replace: true });
    } catch (error) {
      window.location.assign('/login');
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 md:flex">
      <aside className="w-full shrink-0 border-b border-gray-200 bg-white md:min-h-screen md:w-56 md:border-b-0 md:border-r">
        <div className="border-b border-gray-200 px-5 py-5 text-lg font-semibold text-slate-900">
          Space & Context
        </div>
        <nav aria-label="CRM layers" className="grid grid-cols-5 gap-2 p-3 md:block md:space-y-1 md:p-4">
          {[1, 2, 3, 4, 5].map((layer) => {
            const active = activeLayer === String(layer);
            return (
              <Link
                key={layer}
                to={`/layers/${layer}`}
                aria-current={active ? 'page' : undefined}
                className={`flex min-h-12 items-center justify-center rounded px-2 text-sm font-medium md:justify-start md:px-4 ${
                  active
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-600 hover:bg-gray-100 hover:text-slate-900'
                }`}
              >
                Layer {layer}
              </Link>
            );
          })}
          {user?.role === 'ADMIN' && (
            <Link
              to="/team"
              className={`mt-4 flex min-h-12 items-center justify-center rounded px-2 text-sm font-medium md:justify-start md:px-4 ${
                location.pathname === '/team' ? 'bg-gray-100 text-slate-900' : 'text-slate-600 hover:bg-gray-100 hover:text-slate-900'
              }`}
            >
              Team accounts
            </Link>
          )}
        </nav>
        <div className="hidden border-t border-gray-200 p-4 text-xs text-slate-400 md:block">
          <p className="truncate text-slate-600">{user?.email}</p>
          <button type="button" onClick={handleLogout} className="mt-2 text-slate-500 hover:text-slate-900">
            Sign out
          </button>
        </div>
      </aside>

      <main className="min-w-0 flex-1 overflow-auto p-4 md:p-8">
        <Outlet />
      </main>
    </div>
  );
}

export default Layout;