import Navbar from './Navbar';
import Sidebar from './Sidebar';

const AdminLayout = ({ children }) => (
  <div className="app-shell">
    <Sidebar />
    <div className="main-panel">
      <Navbar />
      <main className="content">{children}</main>
    </div>
  </div>
);

export default AdminLayout;
