import { Link } from 'react-router-dom';
// The mark and the name, everywhere: same logo on the landing page, login, certificate and profile pages.
export default function Logo({ to = '/', size = 21 }) {
  return (
    <Link to={to} className="logo" style={{ fontSize: size }} aria-label="JobReadyU home">
      <img className="logo-mark" src="/favicon.svg" alt="" width="32" height="32" />
      <span>JobReadyU</span>
    </Link>
  );
}
