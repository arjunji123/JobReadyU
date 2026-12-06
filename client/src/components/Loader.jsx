// Same markup as the first-paint loader in index.html, so there is no jump when React takes over.
export default function Loader({ small, label = 'Loading' }) {
  return (
    <div className={`loader ${small ? 'sm' : ''}`} role="status" aria-label={label}>
      {!small && <div className="ld-word">JobReadyU</div>}
      <div className="ld-track"><i /></div>
    </div>
  );
}
