import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Users, Briefcase, Calendar, Settings, PieChart } from 'lucide-react';
import './Sidebar.css';

const Sidebar = () => {
    const navItems = [
        { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
        { icon: Users, label: 'Contacts', path: '/contacts' },
        { icon: Briefcase, label: 'Deals', path: '/deals' },
        { icon: Calendar, label: 'Tasks', path: '/tasks' },
        { icon: PieChart, label: 'Reports', path: '/reports' },
        { icon: Settings, label: 'Settings', path: '/settings' },
    ];

    return (
        <aside className="sidebar">
            <div className="sidebar-header">
                <div className="logo-icon">
                    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <rect width="24" height="24" rx="12" fill="currentColor" />
                        <path d="M12 6L12 18M6 12L18 12" stroke="white" strokeWidth="3" strokeLinecap="round" />
                    </svg>
                </div>
                <span className="brand-name">Nexus CRM</span>
            </div>

            <nav className="nav-links">
                {navItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                    >
                        <item.icon />
                        <span>{item.label}</span>
                    </NavLink>
                ))}
            </nav>

            <div className="sidebar-footer">
                <div className="user-profile">
                    <div className="avatar">JD</div>
                    <div className="user-info">
                        <div className="font-bold text-sm">John Doe</div>
                        <div className="text-muted text-sm">Admin</div>
                    </div>
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;
