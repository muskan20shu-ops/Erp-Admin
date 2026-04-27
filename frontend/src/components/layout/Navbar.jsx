import { useContext } from 'react';
import AuthContext from '../../contexts/AuthContext';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  return (
    <header className="navbar">
      <div className="navbar-brand">ERP Admin</div>
      <div className="navbar-actions">
        <div className="user-info">
          <div className="user-name">{user?.name || 'Admin'}</div>
          <div className="user-email">{user?.email || 'user@example.com'}</div>
        </div>
        <button type="button" onClick={logout} className="logout-btn">Logout</button>
      </div>
    </header>
  );
};

export default Navbar;
