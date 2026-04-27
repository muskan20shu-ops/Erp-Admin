import { useEffect, useState } from 'react';
import AdminLayout from '../components/layout/AdminLayout';
import roleService from '../services/roleService';

const RolesPage = () => {
  const [roles, setRoles] = useState([]);
  const [name, setName] = useState('');
  const [permissions, setPermissions] = useState('');
  const [message, setMessage] = useState('');

  const load = async () => {
    const data = await roleService.getRoles({ page: 1, limit: 50 });
    setRoles(data.roles);
  };

  useEffect(() => { load(); }, []);

  const handleCreate = async (event) => {
    event.preventDefault();
    try {
      await roleService.createRole({ name, permissions: permissions.split(',').map((p) => p.trim()).filter(Boolean) });
      setMessage('Role created');
      setName(''); setPermissions('');
      load();
    } catch (err) {
      setMessage(err.message);
    }
  };

  return (
    <AdminLayout>
      <div className="page-header"><h2>Roles</h2></div>
      <div className="list-card">
        <table>
          <thead><tr><th>Name</th><th>Permissions</th></tr></thead>
          <tbody>{roles.map((role) => (<tr key={role._id}><td>{role.name}</td><td>{role.permissions.join(', ')}</td></tr>))}</tbody>
        </table>
      </div>
      <div className="form-card">
        <h3>Create Role</h3>
        <form onSubmit={handleCreate}>
          <input placeholder="Role Name" value={name} onChange={(e) => setName(e.target.value)} required />
          <input placeholder="Permissions (comma separated)" value={permissions} onChange={(e) => setPermissions(e.target.value)} />
          <button type="submit">Create</button>
        </form>
        {message && <div className="form-message">{message}</div>}
      </div>
    </AdminLayout>
  );
};

export default RolesPage;
