import request from '../api';

const getOrganizations = (params) => request(`/organizations?${new URLSearchParams(params)}`);
const createOrganization = (payload) => request('/organizations', { method: 'POST', body: JSON.stringify(payload) });

export default { getOrganizations, createOrganization };
