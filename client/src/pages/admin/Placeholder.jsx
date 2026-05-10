export default function Placeholder({ title, subtitle }) {
  return (
    <div className="admin-main">
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 44, margin: 0 }}>{title}</h1>
        <p className="text-muted" style={{ margin: '8px 0 0' }}>{subtitle}</p>
      </div>
      <div className="panel" style={{ display: 'grid', placeItems: 'center', minHeight: 320, color: 'var(--text-muted)' }}>
        Coming soon — wire your data here.
      </div>
    </div>
  );
}
