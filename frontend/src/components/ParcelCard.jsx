const STATUS_COLORS = {
  booked: 'blue',
  'in-transit': 'orange',
  'out-for-delivery': 'purple',
  delivered: 'green',
  cancelled: 'grey',
};

const PROGRESS_STAGES = [
  { key: 'booked', label: 'Booked' },
  { key: 'in-transit', label: 'In Transit' },
  { key: 'out-for-delivery', label: 'Out for Delivery' },
  { key: 'delivered', label: 'Delivered' },
];

function ParcelCard({
  trackingId,
  destinationCity,
  weightKg,
  serviceType,
  status,
  charge,
  onCancel,
}) {
  const badgeColor = STATUS_COLORS[status] || 'grey';
  const currentStageIndex = PROGRESS_STAGES.findIndex((stage) => stage.key === status);

  return (
    <article className="parcel-card">
      <div className="parcel-card-header">
        <div className="parcel-title-group">
          <div className="parcel-icon-box" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
              <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
              <line x1="12" y1="22.08" x2="12" y2="12" />
            </svg>
          </div>
          <div>
            <span className="parcel-label">Tracking ID</span>
            <h3 className="parcel-tracking-id">{trackingId}</h3>
          </div>
        </div>

        <div className="parcel-badges">
          {serviceType === 'express' && <span className="express-tag">EXPRESS</span>}
          <span className={`status-pill status-${badgeColor}`}>{status}</span>
        </div>
      </div>

      {status === 'cancelled' ? (
        <div className="parcel-cancelled-banner">
          Shipment cancelled
        </div>
      ) : (
        <div className="shipment-progress" aria-label="Shipment progress">
          {PROGRESS_STAGES.map((stage, index) => {
            const isCompleted = currentStageIndex > index;
            const isCurrent = currentStageIndex === index;
            const stepClass = isCompleted
              ? 'progress-step progress-completed'
              : isCurrent
                ? 'progress-step progress-current'
                : 'progress-step';

            return (
              <div key={stage.key} className={stepClass}>
                <span className="progress-dot" />
                <span className="progress-label">{stage.label}</span>
              </div>
            );
          })}
        </div>
      )}

      <dl className="parcel-details">
        <div className="parcel-detail-row">
          <dt>Destination City</dt>
          <dd>{destinationCity}</dd>
        </div>
        <div className="parcel-detail-row">
          <dt>Parcel Weight</dt>
          <dd>{weightKg} kg</dd>
        </div>
        <div className="parcel-detail-row">
          <dt>Service Type</dt>
          <dd className="capitalize">{serviceType}</dd>
        </div>
        <div className="parcel-detail-row">
          <dt>Total Charge</dt>
          <dd className="parcel-charge">₹{charge}</dd>
        </div>
      </dl>

      {status === 'booked' && (
        <div className="parcel-card-actions">
          <button
            type="button"
            className="btn btn-danger-outline btn-sm"
            onClick={() => onCancel(trackingId)}
          >
            Cancel Shipment
          </button>
        </div>
      )}
    </article>
  );
}

export default ParcelCard;
