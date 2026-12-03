import { Link, Outlet, useLocation } from 'react-router-dom';

function Layout() {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <div className="min-h-screen flex bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-800 text-white flex flex-col">
        <div className="p-5 text-xl font-bold border-b border-slate-700">
          Space & Context
        </div>
        <nav className="flex-1 p-4 space-y-2">
          <Link
            to="/"
            className={`block px-4 py-2 rounded ${isActive('/') ? 'bg-slate-600' : 'hover:bg-slate-700'}`}
          >
            Dashboard
          </Link>
          <Link
            to="/leads"
            className={`block px-4 py-2 rounded ${isActive('/leads') ? 'bg-slate-600' : 'hover:bg-slate-700'}`}
          >
            Leads
          </Link>
          <Link
            to="/contacts"
            className={`block px-4 py-2 rounded ${location.pathname.startsWith('/contacts') ? 'bg-slate-600' : 'hover:bg-slate-700'}`}
          >
            Contacts
          </Link>
        </nav>
        <div className="p-4 text-xs text-slate-400 border-t border-slate-700">
          CRM v1.0
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 overflow-auto">
        <Outlet />
      </main>
    </div>
  );
}

export default Layout;