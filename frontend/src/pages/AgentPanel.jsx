import { useAuth } from '../context/AuthContext';

function AgentPanel() {
  const { customer, role } = useAuth();

  return (
    <section className="page-container">
      <div className="dashboard-header">
        <div className="page-header">
          <div className="agent-heading-row">
            <h1>Agent Panel</h1>
            <span className="agent-role-badge">Role: {role || 'agent'}</span>
          </div>
          <p className="page-subtitle">
            Courier hub operations console{customer?.name ? ` — Signed in as ${customer.name}` : ''}.
          </p>
        </div>
      </div>

      <div className="card agent-dashboard-card">
        <div className="agent-card-icon" aria-hidden="true">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
            <rect x="1" y="3" width="15" height="13" rx="1.5" />
            <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
            <circle cx="5.5" cy="18.5" r="2.5" />
            <circle cx="18.5" cy="18.5" r="2.5" />
          </svg>
        </div>

        <div className="agent-card-body">
          <h2>Parcel Status Updates</h2>
          <p className="info-text">
            Placeholder for courier agent parcel status updates along the delivery workflow (Booked → In Transit → Out for Delivery → Delivered).
          </p>
          <div className="agent-workflow-pills" aria-label="Supported parcel workflow stages">
            <span className="status-pill status-blue">booked</span>
            <span className="workflow-arrow" aria-hidden="true">→</span>
            <span className="status-pill status-orange">in-transit</span>
            <span className="workflow-arrow" aria-hidden="true">→</span>
            <span className="status-pill status-purple">out-for-delivery</span>
            <span className="workflow-arrow" aria-hidden="true">→</span>
            <span className="status-pill status-green">delivered</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AgentPanel;
