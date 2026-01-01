import '../styles/NotFound.css';
import { Link, useLocation } from 'react-router-dom';

const NotFound = () => {
  const location = useLocation();
  const isAdminPath = location.pathname.startsWith('/admin');

  return (
    <>
      <div className="not-found-page">
        <div className="not-found-content">
          <h1 className="error-code">404</h1>
          <p className="error-message">SORRY, PAGE NOT FOUND</p>
          <Link
            to={isAdminPath ? '/admin' : '/'}
            className="home-button"
          >
            {isAdminPath ? 'Admin Page' : 'Home Page'}
          </Link>
        </div>
      </div>
    </>
  );
};

export default NotFound;
