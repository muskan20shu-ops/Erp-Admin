import request from '../api';

const getRoles = (params) => request(`/roles?${new URLSearchParams(params)}`);
const createRole = (payload) => request('/roles', { method: 'POST', body: JSON.stringify(payload) });

export default { getRoles, createRole };
