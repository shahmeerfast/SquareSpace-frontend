import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Home.css';

export default function Home() {
  const { isAuthenticated } = useAuth();

  return (
    <div className="home-page">
      <div className="home-hero">
        <h1>Where Culture Meets Creativity</h1>
        <p>Explore the latest magazines, exclusive interviews, and community highlights.</p>
        <Link
          to={isAuthenticated ? '/admin' : '/login'}
          className="home-admin-link"
        >
          {isAuthenticated ? 'Open Admin Dashboard' : 'Admin Login'}
        </Link>
      </div>
      <div className="home-cards">
        <Link to="/magazines" className="home-card">
          <h3>Magazine Store</h3>
          <p>Browse our digital magazine collection</p>
        </Link>
        <Link to="/photos" className="home-card">
          <h3>Send Pics</h3>
          <p>Upload photos for prints and photo books</p>
        </Link>
      </div>
    </div>
  );
}
