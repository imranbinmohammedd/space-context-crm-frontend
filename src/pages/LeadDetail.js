import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  getLead,
  getLeadActivities,
  updateLeadStage,
  addActivity,
  getStages,
  convertToProject,
} from '../services/api';

function LeadDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [lead, setLead] = useState(null);
  const [activities, setActivities] = useState([]);
  const [stages, setStages] = useState([]);
  const [loading, setLoading] = useState(true);

  // Form states
  const [newStage, setNewStage] = useState('');
  const [stageNotes, setStageNotes] = useState('');
  const [activityType, setActivityType] = useState('CALL');
  const [activityTitle, setActivityTitle] = useState('');
  const [activityDesc, setActivityDesc] = useState('');
  const [performedBy, setPerformedBy] = useState('');

  const loadData = async () => {
    try {
      const [leadRes, actRes, stagesRes] = await Promise.all([
        getLead(id),
        getLeadActivities(id),
        getStages(),
      ]);
      setLead(leadRes.data);
      setActivities(actRes.data);
      setStages(stagesRes.data);
      setNewStage(leadRes.data.currentStage);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [id]);

  const handleStageChange = async (e) => {
    e.preventDefault();
    try {
      await updateLeadStage(id, {
        newStage,
        performedBy: performedBy || 'User',
        notes: stageNotes,
      });
      setStageNotes('');
      loadData();
      alert('Stage updated successfully!');
    } catch (err) {
      alert('Failed to update stage');
    }
  };

  const handleAddActivity = async (e) => {
    e.preventDefault();
    try {
      await addActivity(id, {
        type: activityType,
        title: activityTitle,
        description: activityDesc,
        performedBy: performedBy || 'User',
      });
      setActivityTitle('');
      setActivityDesc('');
      loadData();
      alert('Activity added!');
    } catch (err) {
      alert('Failed to add activity');
    }
  };

  const handleConvert = async () => {
    const pm = prompt('Enter Project Manager name:');
    const arch = prompt('Enter Architect name:');
    if (!pm || !arch) return;

    try {
      await convertToProject(id, {
        projectManager: pm,
        architect: arch,
      });
      alert('Lead converted to Project successfully!');
      loadData();
    } catch (err) {
      alert(err.response?.data?.message || 'Conversion failed');
    }
  };

  if (loading) return <div>Loading...</div>;
  if (!lead) return <div>Lead not found</div>;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-2xl font-bold">{lead.name}</h1>
          <p className="text-gray-500">{lead.leadId} • {lead.currentStage}</p>
        </div>
        <button
          onClick={() => navigate('/leads')}
          className="text-sm text-blue-600 hover:underline"
        >
          ← Back to Leads
        </button>
      </div>

      {/* Lead Info */}
      <div className="bg-white rounded-lg shadow p-5 grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
        <div>
          <div className="text-gray-500">Phone</div>
          <div className="font-medium">{lead.phone}</div>
        </div>
        <div>
          <div className="text-gray-500">Email</div>
          <div className="font-medium">{lead.email || '-'}</div>
        </div>
        <div>
          <div className="text-gray-500">Source</div>
          <div className="font-medium">{lead.source}</div>
        </div>
        <div>
          <div className="text-gray-500">Project Type</div>
          <div className="font-medium">{lead.projectType}</div>
        </div>
        <div>
          <div className="text-gray-500">Budget</div>
          <div className="font-medium">{lead.budgetRange}</div>
        </div>
        <div>
          <div className="text-gray-500">Location</div>
          <div className="font-medium">{lead.location}</div>
        </div>
        <div>
          <div className="text-gray-500">Timeline</div>
          <div className="font-medium">{lead.preferredTimeline}</div>
        </div>
        <div>
          <div className="text-gray-500">Status</div>
          <div className="font-medium">{lead.status}</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Actions */}
        <div className="space-y-6">
          {/* Change Stage */}
          <div className="bg-white rounded-lg shadow p-5">
            <h2 className="font-semibold mb-3">Change Stage</h2>
            <form onSubmit={handleStageChange} className="space-y-3">
              <select
                value={newStage}
                onChange={(e) => setNewStage(e.target.value)}
                className="w-full border rounded px-3 py-2"
              >
                {stages.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
              <input
                type="text"
                placeholder="Performed by"
                value={performedBy}
                onChange={(e) => setPerformedBy(e.target.value)}
                className="w-full border rounded px-3 py-2"
              />
              <textarea
                placeholder="Notes (optional)"
                value={stageNotes}
                onChange={(e) => setStageNotes(e.target.value)}
                className="w-full border rounded px-3 py-2"
                rows="2"
              />
              <button type="submit" className="w-full bg-slate-700 text-white py-2 rounded">
                Update Stage
              </button>
            </form>
          </div>

          {/* Add Activity */}
          <div className="bg-white rounded-lg shadow p-5">
            <h2 className="font-semibold mb-3">Add Call / Note</h2>
            <form onSubmit={handleAddActivity} className="space-y-3">
              <select
                value={activityType}
                onChange={(e) => setActivityType(e.target.value)}
                className="w-full border rounded px-3 py-2"
              >
                <option value="CALL">Call</option>
                <option value="NOTE">Note</option>
                <option value="MEETING">Meeting</option>
                <option value="EMAIL">Email</option>
              </select>
              <input
                type="text"
                placeholder="Title"
                value={activityTitle}
                onChange={(e) => setActivityTitle(e.target.value)}
                className="w-full border rounded px-3 py-2"
                required
              />
              <textarea
                placeholder="Description"
                value={activityDesc}
                onChange={(e) => setActivityDesc(e.target.value)}
                className="w-full border rounded px-3 py-2"
                rows="3"
                required
              />
              <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded">
                Add Activity
              </button>
            </form>
          </div>

          {/* Convert to Project */}
          {lead.status !== 'Won' && (
            <button
              onClick={handleConvert}
              className="w-full bg-green-600 text-white py-3 rounded font-medium"
            >
              Convert to Project
            </button>
          )}
        </div>

        {/* Right Column - Activity Timeline */}
        <div className="lg:col-span-2 bg-white rounded-lg shadow p-5">
          <h2 className="font-semibold mb-4">Activity Timeline</h2>
          {activities.length === 0 ? (
            <p className="text-gray-500">No activities yet</p>
          ) : (
            <div className="space-y-4">
              {activities.map((act) => (
                <div key={act.id} className="border-l-4 border-slate-300 pl-4 py-2">
                  <div className="flex justify-between">
                    <span className="font-medium">{act.title}</span>
                    <span className="text-xs text-gray-500">
                      {new Date(act.createdAt).toLocaleString()}
                    </span>
                  </div>
                  <div className="text-sm text-gray-600 mt-1">{act.description}</div>
                  <div className="text-xs text-gray-400 mt-1">
                    {act.type} • by {act.performedBy}
                    {act.oldStage && (
                      <span> • {act.oldStage} → {act.newStage}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default LeadDetail;