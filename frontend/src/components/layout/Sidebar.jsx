import { NavLink } from 'react-router-dom';

const links = [
  { label: 'Dashboard', to: '/' },
  { label: 'Organizations', to: '/organizations' },
  { label: 'Users', to: '/users' },
  { label: 'Roles', to: '/roles' },
  { label: 'Sites', to: '/sites' },
  { label: 'Departments', to: '/departments' },
  { label: 'Activity Logs', to: '/activity-logs' },
];

const Sidebar = () => (
  <aside className="sidebar">
    <nav>
      {links.map((link) => (
        <NavLink key={link.to} to={link.to} className={({ isActive }) => (isActive ? 'active' : '')}>
          {link.label}
        </NavLink>
      ))}
    </nav>
  </aside>
);

export default Sidebar;
