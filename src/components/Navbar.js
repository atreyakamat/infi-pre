import { Link } from 'react-router-dom';
import './Navbar.css';

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="logo">
          <Link to="/" className="logo-text">
            <span className="logo-infi">Infi</span>
            <span className="logo-pre">Pre</span>
          </Link>
        </div>
        <div className="nav-links">
          <Link to="/" className="nav-item">Home</Link>
          <Link to="/about" className="nav-item">About Us</Link>
          <Link to="/services" className="nav-item">Services</Link>
          <Link to="/products" className="nav-item">Products</Link>
          <Link to="/insights" className="nav-item">Insights</Link>
          <Link to="/contact" className="nav-item">Contact</Link>
          <Link to="/careers" className="nav-item">Careers</Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
