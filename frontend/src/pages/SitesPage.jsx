import { useEffect, useState } from 'react';
import AdminLayout from '../components/layout/AdminLayout';
import siteService from '../services/siteService';

const SitesPage = () => {
  const [sites, setSites] = useState([]);
  const [name, setName] = useState('');
  const [code, setCode] = useState('');
  const [city, setCity] = useState('');
  const [country, setCountry] = useState('');
  const [status, setStatus] = useState('active');
  const [message, setMessage] = useState('');

  const load = async () => {
    const data = await siteService.getSites({ page: 1, limit: 50 });
    setSites(data.sites);
  };

  useEffect(() => { load(); }, []);

  const handleCreate = async (event) => {
    event.preventDefault();
    try {
      await siteService.createSite({ name, code, city, country, status, timezone: 'UTC' });
      setMessage('Site created');
      setName(''); setCode(''); setCity(''); setCountry(''); setStatus('active');
      load();
    } catch (err) {
      setMessage(err.message);
    }
  };

  return (
    <AdminLayout>
      <div className="page-header"><h2>Sites</h2></div>
      <div className="list-card">
        <table>
          <thead><tr><th>Name</th><th>Code</th><th>Location</th><th>Status</th></tr></thead>
          <tbody>{sites.map((site) => (<tr key={site._id}><td>{site.name}</td><td>{site.code}</td><td>{site.city}, {site.country}</td><td>{site.status}</td></tr>))}</tbody>
        </table>
      </div>
      <div className="form-card">
        <h3>Create Site</h3>
        <form onSubmit={handleCreate}>
          <input placeholder="Site Name" value={name} onChange={(e) => setName(e.target.value)} required />
          <input placeholder="Code" value={code} onChange={(e) => setCode(e.target.value)} required />
          <input placeholder="City" value={city} onChange={(e) => setCity(e.target.value)} />
          <input placeholder="Country" value={country} onChange={(e) => setCountry(e.target.value)} />
          <select value={status} onChange={(e) => setStatus(e.target.value)}><option value="active">Active</option><option value="inactive">Inactive</option></select>
          <button type="submit">Create</button>
        </form>
        {message && <div className="form-message">{message}</div>}
      </div>
    </AdminLayout>
  );
};

export default SitesPage;
