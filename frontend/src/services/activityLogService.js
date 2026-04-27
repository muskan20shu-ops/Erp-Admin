import request from '../api';

const getActivityLogs = (params) => request(`/activity-logs?${new URLSearchParams(params)}`);

export default { getActivityLogs };
