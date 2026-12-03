import { useSearchParams, useParams } from 'react-router-dom';
import Contacts from './Contacts';
import Leads from './Leads';
import LeadPipeline from './LeadPipeline';
import Responded from './Responded';

const sections = [
  { id: 'inbox', label: 'Inbox' },
  { id: 'contacts', label: 'Contacts' },
  { id: 'responded', label: 'Responded' },
];

function LayerWorkspace() {
  const { layerNumber = '1' } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const requestedSection = searchParams.get('section');
  const activeSection = sections.some((section) => section.id === requestedSection)
    ? requestedSection
    : 'inbox';

  if (layerNumber !== '1') {
    if (layerNumber === '2') return <LeadPipeline />;

    return (
      <section className="mx-auto max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Workspace</p>
        <h1 className="mt-2 text-2xl font-semibold text-slate-900">Layer {layerNumber}</h1>
        <div className="mt-6 border-y border-gray-200 py-8">
          <p className="text-sm text-slate-600">This layer is ready for a future workflow.</p>
        </div>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-7xl">
      <header className="mb-6">
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Workspace / Layer 1</p>
        <h1 className="mt-2 text-2xl font-semibold text-slate-900">Lead management</h1>
      </header>

      <nav aria-label="Layer 1 views" className="mb-6 flex gap-1 border-b border-gray-200">
        {sections.map((section) => {
          const active = activeSection === section.id;
          return (
            <button
              key={section.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSearchParams({ section: section.id })}
              className={`border-b-2 px-4 py-3 text-sm font-medium ${
                active
                  ? 'border-slate-900 text-slate-900'
                  : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              {section.label}
            </button>
          );
        })}
      </nav>

      {activeSection === 'inbox' && <Leads />}
      {activeSection === 'contacts' && <Contacts />}
      {activeSection === 'responded' && <Responded />}
    </section>
  );
}

export default LayerWorkspace;