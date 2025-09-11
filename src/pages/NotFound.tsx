import { useLocation } from 'react-router-dom';

export default function NotFound() {
  const loc = useLocation();
  return (
    <div style={{ padding: 24 }}>
      <h2>404</h2>
      <p>Página no encontrada.</p>
      <div style={{ marginTop: 12, fontSize: 14, color: '#999' }}>Intentaste: {loc.pathname}</div>
    </div>
  );
}
