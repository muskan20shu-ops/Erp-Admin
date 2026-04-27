import request from '../api';

const getDashboard = () => request('/dashboard');

export default { getDashboard };
