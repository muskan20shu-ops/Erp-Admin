import request from '../api';

const getUsers = (params) => request(`/users?${new URLSearchParams(params)}`);
const createUser = (payload) => request('/users', { method: 'POST', body: JSON.stringify(payload) });
const deactivateUser = (id) => request(`/users/${id}/deactivate`, { method: 'PATCH' });

export default { getUsers, createUser, deactivateUser };
