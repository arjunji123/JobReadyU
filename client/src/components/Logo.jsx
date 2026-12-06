import { Link } from 'react-router-dom';
export default function Logo({ to = '/', size = 22 }) {
  return (
    <Link to={to} className="logo" style={{ fontSize: size }} aria-label="JobReadyU home">
      <span className="logo-mark">U</span>
      <span className="logo-word">Job<b>Ready</b><i>U</i></span>
    </Link>
  );
}
