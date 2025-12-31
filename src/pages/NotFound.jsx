
import '../styles/NotFound.css';
import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <>
      <div className="not-found-page">
        <div className="not-found-content">
          <h1 className="error-code">404</h1>
          <p className="error-message">SORRY, PAGE NOT FOUND</p>
          <Link to="/" className="home-button">
            Home Page
          </Link>
        </div>
      </div>
    </>
  );
};

export default NotFound;
