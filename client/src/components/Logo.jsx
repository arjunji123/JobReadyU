import { Link } from 'react-router-dom';
export default function Logo({ to = '/', size = 21 }) {
  return <Link to={to} className="logo" style={{ fontSize: size }} aria-label="JobReadyU home">JobReadyU</Link>;
}
