import { useEffect, useState } from 'react';
import AdminLayout from '../components/layout/AdminLayout';
import organizationService from '../services/organizationService';

const OrganizationsPage = () => {
  const [organizations, setOrganizations] = useState([]);
  const [query, setQuery] = useState('');
  const [name, setName] = useState('');
  const [industry, setIndustry] = useState('');
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('active');
  const [timezone, setTimezone] = useState('UTC');
  const [message, setMessage] = useState('');

  const load = async () => {
    const data = await organizationService.getOrganizations({ q: query, page: 1, limit: 50 });
    setOrganizations(data.organizations);
  };

  useEffect(() => { load(); }, []);

  const handleCreate = async (event) => {
    event.preventDefault();
    try {
      await organizationService.createOrganization({ name, industry, email, status, timezone });
      setMessage('Organization created');
      setName(''); setIndustry(''); setEmail(''); setStatus('active'); setTimezone('UTC');
      load();
    } catch (err) {
      setMessage(err.message);
    }
  };

  return (
    <AdminLayout>
      <div className="page-header"><h2>Organizations</h2></div>
      <div className="list-card">
        <div className="list-actions">
          <input placeholder="Search organizations" value={query} onChange={(e) => setQuery(e.target.value)} onBlur={load} />
        </div>
        <table>
          <thead><tr><th>Name</th><th>Industry</th><th>Email</th><th>Status</th><th>Timezone</th></tr></thead>
          <tbody>{organizations.map((org) => (<tr key={org._id}><td>{org.name}</td><td>{org.industry}</td><td>{org.email}</td><td>{org.status}</td><td>{org.timezone}</td></tr>))}</tbody>
        </table>
      </div>
      <div className="form-card">
        <h3>Create Organization</h3>
        <form onSubmit={handleCreate}>
          <input placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} required />
          <input placeholder="Industry" value={industry} onChange={(e) => setIndustry(e.target.value)} />
          <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
          <select value={status} onChange={(e) => setStatus(e.target.value)}><option value="active">Active</option><option value="inactive">Inactive</option></select>
          <input placeholder="Timezone" value={timezone} onChange={(e) => setTimezone(e.target.value)} />
          <button type="submit">Create</button>
        </form>
        {message && <div className="form-message">{message}</div>}
      </div>
    </AdminLayout>
  );
};

export default OrganizationsPage;
