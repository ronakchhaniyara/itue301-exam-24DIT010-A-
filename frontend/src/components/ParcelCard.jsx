const STATUS_COLORS = {
  booked: 'blue',
  'in-transit': 'orange',
  'out-for-delivery': 'purple',
  delivered: 'green',
  cancelled: 'grey',
};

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

  return (
    <article className="parcel-card">
      <div className="parcel-card-header">
        <div>
          <span className="parcel-label">Tracking ID</span>
          <h3 className="parcel-tracking-id">{trackingId}</h3>
        </div>
        <div className="parcel-badges">
          {serviceType === 'express' && <span className="express-tag">EXPRESS</span>}
          <span className={`status-pill status-${badgeColor}`}>{status}</span>
        </div>
      </div>

      <dl className="parcel-details">
        <div className="parcel-detail-row">
          <dt>Destination</dt>
          <dd>{destinationCity}</dd>
        </div>
        <div className="parcel-detail-row">
          <dt>Weight</dt>
          <dd>{weightKg} kg</dd>
        </div>
        <div className="parcel-detail-row">
          <dt>Service</dt>
          <dd>{serviceType}</dd>
        </div>
        <div className="parcel-detail-row">
          <dt>Charge</dt>
          <dd>₹{charge}</dd>
        </div>
      </dl>

      {status === 'booked' && (
        <div className="parcel-card-actions">
          <button
            type="button"
            className="btn btn-danger"
            onClick={() => onCancel(trackingId)}
          >
            Cancel
          </button>
        </div>
      )}
    </article>
  );
}

export default ParcelCard;
