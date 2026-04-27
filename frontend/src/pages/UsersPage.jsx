import { useEffect, useState } from 'react';
import AdminLayout from '../components/layout/AdminLayout';
import userService from '../services/userService';

const UsersPage = () => {
  const [users, setUsers] = useState([]);
  const [query, setQuery] = useState('');
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [employeeCode, setEmployeeCode] = useState('');
  const [message, setMessage] = useState('');

  const load = async () => {
    const data = await userService.getUsers({ q: query, page: 1, limit: 50 });
    setUsers(data.users);
  };

  useEffect(() => { load(); }, []);

  const handleCreate = async (event) => {
    event.preventDefault();
    try {
      await userService.createUser({ name, email, phone, employeeCode, password: 'Welcome123!' });
      setMessage('User created');
      setName(''); setEmail(''); setPhone(''); setEmployeeCode('');
      load();
    } catch (err) {
      setMessage(err.message);
    }
  };

  const handleDeactivate = async (id) => {
    try {
      await userService.deactivateUser(id);
      load();
    } catch (err) {
      setMessage(err.message);
    }
  };

  return (
    <AdminLayout>
      <div className="page-header"><h2>Users</h2></div>
      <div className="list-card">
        <div className="list-actions">
          <input placeholder="Search users" value={query} onChange={(e) => setQuery(e.target.value)} onBlur={load} />
        </div>
        <table>
          <thead><tr><th>Name</th><th>Email</th><th>Phone</th><th>Status</th><th></th></tr></thead>
          <tbody>{users.map((u) => (<tr key={u._id}><td>{u.name}</td><td>{u.email}</td><td>{u.phone}</td><td>{u.status}</td><td><button onClick={() => handleDeactivate(u._id)} disabled={u.status !== 'active'}>Deactivate</button></td></tr>))}</tbody>
        </table>
      </div>
      <div className="form-card">
        <h3>Create User</h3>
        <form onSubmit={handleCreate}>
          <input placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} required />
          <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          <input placeholder="Phone" value={phone} onChange={(e) => setPhone(e.target.value)} />
          <input placeholder="Employee Code" value={employeeCode} onChange={(e) => setEmployeeCode(e.target.value)} />
          <button type="submit">Create</button>
        </form>
        {message && <div className="form-message">{message}</div>}
      </div>
    </AdminLayout>
  );
};

export default UsersPage;
