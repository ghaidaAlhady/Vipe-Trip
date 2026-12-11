import { Link } from 'react-router-dom';

/** Shown for any URL that does not match a route. */
function NotFoundPage() {
  return (
    <section className="card" style={{ textAlign: 'center' }}>
      <h1>Page not found</h1>
      <p>The page you are looking for does not exist.</p>
      <Link to="/" className="btn btn--primary">
        Back to home
      </Link>
    </section>
  );
}

export default NotFoundPage;
