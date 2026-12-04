import axios from 'axios';

const API = axios.create({
  baseURL: `${process.env.REACT_APP_API_URL || 'https://space-context-api.onrender.com'}/api`,
  withCredentials: true,
});

// Leads
export const getLeads = () => API.get('/leads');
export const getLead = (id) => API.get(`/leads/${id}`);
export const createLead = (data) => API.post('/leads', data);
export const updateLeadStage = (id, data) => API.put(`/leads/${id}/stage`, data);
export const getLeadActivities = (id) => API.get(`/leads/${id}/activities`);
export const addActivity = (id, data) => API.post(`/leads/${id}/activities`, data);
export const searchLeads = (keyword) => API.get(`/leads/search?keyword=${keyword}`);
export const filterLeads = (params) => API.get('/leads/filter', { params });
export const getDashboard = () => API.get('/leads/dashboard');
export const getStages = () => API.get('/leads/stages');
export const convertToProject = (id, data) => API.post(`/leads/${id}/convert-to-project`, data);

// Projects
export const getProjects = () => API.get('/projects');
export const getProject = (id) => API.get(`/projects/${id}`);
export const updateProjectStage = (id, data) => API.put(`/projects/${id}/stage`, data);

export default API;


// ================= CONTACTS =================

export const getContacts = () => API.get('/contacts');
export const getContactsByStatus = (status) => API.get(`/contacts/status/${status}`);
export const getFollowUpsDue = () => API.get('/contacts/follow-ups/due');
export const createContact = (data) => API.post('/contacts', data);
export const updateContact = (id, data) => API.put(`/contacts/${id}`, data);
export const markFollowUp = (id, data) => API.put(`/contacts/${id}/follow-up`, data);
export const markInterested = (id, data) => API.put(`/contacts/${id}/interested`, data);
export const markNotInterested = (id, data) => API.put(`/contacts/${id}/not-interested`, data);

// Authentication and team accounts
export const getCsrfToken = () => API.get('/auth/csrf');
export const getCurrentUser = () => API.get('/auth/me');
export const loginRequest = (email, password, csrfToken) => API.post(
  '/auth/login',
  new URLSearchParams({ username: email, password }),
  { headers: { 'X-CSRF-TOKEN': csrfToken } },
);
export const logoutRequest = (csrfToken) => API.post(
  '/auth/logout',
  null,
  { headers: { 'X-CSRF-TOKEN': csrfToken } },
);
export const getTeamUsers = () => API.get('/admin/users');
export const createTeamUser = (data) => API.post('/admin/users', data);

export const setCsrfToken = (token) => {
  if (token) {
    API.defaults.headers.common['X-CSRF-TOKEN'] = token;
  } else {
    delete API.defaults.headers.common['X-CSRF-TOKEN'];
  }
};