import { useEffect, useState } from 'react';
import AdminLayout from '../components/layout/AdminLayout';
import dashboardService from '../services/dashboardService';

const DashboardPage = () => {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    dashboardService.getDashboard().then(setStats).catch((err) => setError(err.message));
  }, []);

  return (
    <AdminLayout>
      <div className="page-header"><h2>Dashboard</h2></div>
      {error && <div className="error-message">{error}</div>}
      {!stats ? (
        <div className="loading">Loading analytics...</div>
      ) : (
        <>
          <div className="dashboard-grid">
            <div className="card">
              <div className="card-label">Total Organizations</div>
              <div className="card-value">{stats.totalOrganizations}</div>
            </div>
            <div className="card">
              <div className="card-label">Total Users</div>
              <div className="card-value">{stats.totalUsers}</div>
            </div>
            <div className="card">
              <div className="card-label">Active Users</div>
              <div className="card-value">{stats.activeUsers}</div>
            </div>
            <div className="card">
              <div className="card-label">Total Roles</div>
              <div className="card-value">{stats.totalRoles}</div>
            </div>
            <div className="card">
              <div className="card-label">Total Sites</div>
              <div className="card-value">{stats.totalSites}</div>
            </div>
            <div className="card">
              <div className="card-label">Total Departments</div>
              <div className="card-value">{stats.totalDepartments}</div>
            </div>
          </div>
          <div className="dashboard-panels">
            <div className="activity-panel">
              <h3>Recent Users</h3>
              <div className="panel-content">
                {stats.recentUsers.length ? (
                  <ul>{stats.recentUsers.map((user) => <li key={user._id}><strong>{user.name}</strong><br/>{user.email}</li>)}</ul>
                ) : (
                  <p className="empty-state">No recent users</p>
                )}
              </div>
            </div>
            <div className="activity-panel">
              <h3>Recent Activity</h3>
              <div className="panel-content">
                {stats.recentActivities.length ? (
                  <ul>{stats.recentActivities.map((log) => <li key={log._id}><strong>{log.action}</strong><br/><small>{new Date(log.createdAt).toLocaleString()}</small></li>)}</ul>
                ) : (
                  <p className="empty-state">No recent activities</p>
                )}
              </div>
            </div>
          </div>
        </>
      )}
    </AdminLayout>
  );
};

export default DashboardPage;
