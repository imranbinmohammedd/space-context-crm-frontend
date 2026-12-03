import { Link, Outlet, useLocation } from 'react-router-dom';

function Layout() {
  const location = useLocation();
  const activeLayer = location.pathname.match(/^\/layers\/(\d+)/)?.[1] || '1';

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
        </nav>
        <div className="hidden border-t border-gray-200 p-4 text-xs text-slate-400 md:block">
          CRM v1.0
        </div>
      </aside>

      <main className="min-w-0 flex-1 overflow-auto p-4 md:p-8">
        <Outlet />
      </main>
    </div>
  );
}

export default Layout;