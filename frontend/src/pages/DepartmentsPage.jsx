import { useEffect, useState } from 'react';
import AdminLayout from '../components/layout/AdminLayout';
import departmentService from '../services/departmentService';

const DepartmentsPage = () => {
  const [departments, setDepartments] = useState([]);
  const [name, setName] = useState('');
  const [status, setStatus] = useState('active');
  const [message, setMessage] = useState('');

  const load = async () => {
    const data = await departmentService.getDepartments({ page: 1, limit: 50 });
    setDepartments(data.departments);
  };

  useEffect(() => { load(); }, []);

  const handleCreate = async (event) => {
    event.preventDefault();
    try {
      await departmentService.createDepartment({ name, status });
      setMessage('Department created');
      setName(''); setStatus('active');
      load();
    } catch (err) {
      setMessage(err.message);
    }
  };

  return (
    <AdminLayout>
      <div className="page-header"><h2>Departments</h2></div>
      <div className="list-card">
        <table>
          <thead><tr><th>Name</th><th>Status</th></tr></thead>
          <tbody>{departments.map((dept) => (<tr key={dept._id}><td>{dept.name}</td><td>{dept.status}</td></tr>))}</tbody>
        </table>
      </div>
      <div className="form-card">
        <h3>Create Department</h3>
        <form onSubmit={handleCreate}>
          <input placeholder="Department Name" value={name} onChange={(e) => setName(e.target.value)} required />
          <select value={status} onChange={(e) => setStatus(e.target.value)}><option value="active">Active</option><option value="inactive">Inactive</option></select>
          <button type="submit">Create</button>
        </form>
        {message && <div className="form-message">{message}</div>}
      </div>
    </AdminLayout>
  );
};

export default DepartmentsPage;
