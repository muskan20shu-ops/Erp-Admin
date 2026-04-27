import request from '../api';

const getSites = (params) => request(`/sites?${new URLSearchParams(params)}`);
const createSite = (payload) => request('/sites', { method: 'POST', body: JSON.stringify(payload) });

export default { getSites, createSite };
