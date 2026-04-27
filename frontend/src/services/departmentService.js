import request from '../api';

const getDepartments = (params) => request(`/departments?${new URLSearchParams(params)}`);
const createDepartment = (payload) => request('/departments', { method: 'POST', body: JSON.stringify(payload) });

export default { getDepartments, createDepartment };
