import { useEffect, useState } from 'react';
import AdminLayout from '../components/layout/AdminLayout';
import activityLogService from '../services/activityLogService';

const ActivityLogsPage = () => {
  const [logs, setLogs] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    activityLogService.getActivityLogs({ page: 1, limit: 50 }).then((data) => setLogs(data.logs)).catch((err) => setError(err.message));
  }, []);

  return (
    <AdminLayout>
      <div className="page-header"><h2>Activity Logs</h2></div>
      {error && <div className="error-message">{error}</div>}
      <div className="list-card">
        <table>
          <thead><tr><th>Date</th><th>Action</th><th>Entity</th><th>User</th></tr></thead>
          <tbody>{logs.map((log) => (<tr key={log._id}><td>{new Date(log.createdAt).toLocaleString()}</td><td>{log.action}</td><td>{log.entity}</td><td>{log.user?.name || 'Unknown'}</td></tr>))}</tbody>
        </table>
      </div>
    </AdminLayout>
  );
};

export default ActivityLogsPage;
