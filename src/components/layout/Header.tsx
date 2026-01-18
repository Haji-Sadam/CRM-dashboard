import { Search, Bell, HelpCircle } from 'lucide-react';
import './Header.css';

const Header = () => {
    return (
        <header className="header">
            <div className="search-bar">
                <Search size={20} className="text-muted" />
                <input type="text" placeholder="Search for contacts, deals..." className="search-input" />
            </div>

            <div className="header-actions">
                <button className="icon-btn">
                    <HelpCircle size={24} />
                </button>
                <button className="icon-btn">
                    <Bell size={24} />
                    <span className="notification-badge"></span>
                </button>
            </div>
        </header>
    );
};

export default Header;
