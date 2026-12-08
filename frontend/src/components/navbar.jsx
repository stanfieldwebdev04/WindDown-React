import { NavLink, Outlet } from 'react-router-dom';
import './navbar.css';

export default function Navbar() {
    const tabs = [
        { to: '/', label: 'Home', end: true, icon: '/home-icon.svg' },
        { to: '/settings', label: 'Settings', icon: '/settings-icon.svg' },
        { to: '/braindump', label: 'Brain Dump', icon: '/braindump-icon.svg' }
    ]

    return (
        <>
        <main className="main-content">
            <Outlet />
        </main>

        <div className="navbar">
            <nav className="nav-links">
                {tabs.map((tab) => (
                    <NavLink key={tab.to} to={tab.to} end={tab.end} className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
                        <img src={tab.icon} alt={`${tab.label} icon`} className="nav-icon" />
                    </NavLink>
                ))}
            </nav>
        </div>
       </>
    );
}