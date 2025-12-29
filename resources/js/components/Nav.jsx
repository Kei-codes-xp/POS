import { Link } from 'react-router-dom';

export default function Nav() {
    return (
        <nav>
            <Link to="/menu">Menu</Link> |{' '}
            <Link to="/dashboard">Dashboard</Link> |{' '}
            <Link to="/settings">Settings</Link>
            
        </nav>
    );
}
