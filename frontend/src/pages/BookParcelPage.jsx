import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { bookParcel, getHubs } from '../services/api';

function BookParcelPage() {
  const { token } = useAuth();

  const [hubs, setHubs] = useState([]);
  const [hubsLoading, setHubsLoading] = useState(true);
  const [hubsError, setHubsError] = useState('');

  const [originHubId, setOriginHubId] = useState('');
  const [destinationCity, setDestinationCity] = useState('');
  const [weightKg, setWeightKg] = useState('');
  const [serviceType, setServiceType] = useState('standard');

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [bookedTrackingId, setBookedTrackingId] = useState('');

  useEffect(() => {
    let active = true;

    async function loadHubs() {
      setHubsLoading(true);
      setHubsError('');
      try {
        const res = await getHubs(token);
        const operationalHubs = (res.data || []).filter((hub) => hub.isOperational);
        if (active) {
          setHubs(operationalHubs);
          if (operationalHubs.length > 0) {
            setOriginHubId(operationalHubs[0]._id);
          }
        }
      } catch (err) {
        if (active) {
          setHubsError(err.message || 'Unable to load operational hubs.');
        }
      } finally {
        if (active) {
          setHubsLoading(false);
        }
      }
    }

    loadHubs();

    return () => {
      active = false;
    };
  }, [token]);

  const parsedWeight = Number(weightKg);
  const hasValidWeight =
    weightKg !== '' && !Number.isNaN(parsedWeight) && parsedWeight > 0;

  const baseCharge = hasValidWeight ? 50 : 0;
  const weightCharge = hasValidWeight ? Math.round(20 * parsedWeight) : 0;
  const estimatedCharge = hasValidWeight
    ? Math.round((50 + 20 * parsedWeight) * (serviceType === 'express' ? 1.5 : 1))
    : 0;

  const selectedHub = hubs.find((hub) => hub._id === originHubId);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setBookedTrackingId('');

    if (!originHubId) {
      setError('Please select an operational origin hub.');
      return;
    }

    if (!destinationCity.trim()) {
      setError('Please enter a destination city.');
      return;
    }

    if (Number.isNaN(parsedWeight) || parsedWeight < 0.1 || parsedWeight > 30) {
      setError('Weight must be between 0.1 and 30 kg.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await bookParcel(
        {
          originHubId,
          destinationCity: destinationCity.trim(),
          weightKg: parsedWeight,
          serviceType,
        },
        token
      );

      setBookedTrackingId(res.data?.trackingId || '');
      setDestinationCity('');
      setWeightKg('');
      setServiceType('standard');
    } catch (err) {
      setError(err.message || 'Failed to book parcel. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="page-container">
      <div className="page-header">
        <h1>Book a Parcel</h1>
        <p className="page-subtitle">Send your parcel with SwiftParcel.</p>
      </div>

      {bookedTrackingId && (
        <div className="booking-success-panel" role="status">
          <div className="success-panel-content">
            <span className="success-icon-circle" aria-hidden="true">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </span>
            <div>
              <h3>Shipment Booked Successfully</h3>
              <p>
                Your tracking ID is <strong className="tracking-code">{bookedTrackingId}</strong>.
              </p>
            </div>
          </div>
          <Link to="/my-parcels" className="btn btn-primary btn-sm">
            View My Parcels
          </Link>
        </div>
      )}

      <div className="booking-layout">
        <div className="card booking-form-card">
          <div className="card-section-title">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
              <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
              <line x1="12" y1="22.08" x2="12" y2="12" />
            </svg>
            <h2>Shipment Details</h2>
          </div>

          {hubsLoading && <p className="info-text">Loading operational origin hubs...</p>}
          {hubsError && <p className="alert alert-error">{hubsError}</p>}

          <form onSubmit={handleSubmit} className="form-stack">
            <div className="form-group">
              <label htmlFor="origin-hub">
                <span className="label-with-icon">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  Origin Hub
                </span>
              </label>
              <select
                id="origin-hub"
                value={originHubId}
                onChange={(e) => setOriginHubId(e.target.value)}
                disabled={hubsLoading || hubs.length === 0}
                required
              >
                {hubs.length === 0 ? (
                  <option value="">No operational hubs available</option>
                ) : (
                  hubs.map((hub) => (
                    <option key={hub._id} value={hub._id}>
                      {hub.name} — {hub.city} ({hub.pincode})
                    </option>
                  ))
                )}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="destination-city">
                <span className="label-with-icon">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <polygon points="3 11 22 2 13 21 11 13 3 11" />
                  </svg>
                  Destination City
                </span>
              </label>
              <input
                id="destination-city"
                type="text"
                value={destinationCity}
                onChange={(e) => setDestinationCity(e.target.value)}
                placeholder="e.g. Mumbai"
                required
              />
            </div>

            <div className="form-row-2">
              <div className="form-group">
                <label htmlFor="weight-kg">
                  <span className="label-with-icon">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                      <path d="M6 7h12l2 13H4L6 7z" />
                      <path d="M9 7a3 3 0 0 1 6 0" />
                    </svg>
                    Weight (kg)
                  </span>
                </label>
                <input
                  id="weight-kg"
                  type="number"
                  min="0.1"
                  max="30"
                  step="0.1"
                  value={weightKg}
                  onChange={(e) => setWeightKg(e.target.value)}
                  placeholder="0.1 to 30"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="service-type">
                  <span className="label-with-icon">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                    </svg>
                    Service Type
                  </span>
                </label>
                <select
                  id="service-type"
                  value={serviceType}
                  onChange={(e) => setServiceType(e.target.value)}
                >
                  <option value="standard">Standard</option>
                  <option value="express">Express</option>
                </select>
              </div>
            </div>

            {error && <p className="alert alert-error">{error}</p>}

            <button
              type="submit"
              className="btn btn-primary btn-block"
              disabled={submitting || hubsLoading}
            >
              {submitting ? 'Booking Parcel...' : 'Confirm & Book Parcel'}
            </button>
          </form>
        </div>

        <aside className="card summary-card">
          <div className="card-section-title">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
              <line x1="16" y1="13" x2="8" y2="13" />
              <line x1="16" y1="17" x2="8" y2="17" />
            </svg>
            <h2>Shipment Summary</h2>
          </div>

          <dl className="summary-list">
            <div className="summary-row">
              <dt>Origin Hub</dt>
              <dd>{selectedHub ? `${selectedHub.name} (${selectedHub.city})` : '—'}</dd>
            </div>
            <div className="summary-row">
              <dt>Destination City</dt>
              <dd>{destinationCity.trim() || '—'}</dd>
            </div>
            <div className="summary-row">
              <dt>Service Type</dt>
              <dd className="capitalize">
                {serviceType}
                {serviceType === 'express' && <span className="express-tag summary-tag">EXPRESS</span>}
              </dd>
            </div>
            <div className="summary-row">
              <dt>Parcel Weight</dt>
              <dd>{hasValidWeight ? `${parsedWeight} kg` : '—'}</dd>
            </div>
          </dl>

          <div className="pricing-breakdown">
            <h3>Pricing Breakdown</h3>
            <div className="breakdown-row">
              <span>Base shipping charge</span>
              <span>₹{baseCharge}</span>
            </div>
            <div className="breakdown-row">
              <span>
                Weight charge {hasValidWeight ? `(${parsedWeight} kg × ₹20)` : ''}
              </span>
              <span>₹{weightCharge}</span>
            </div>
            <div className="breakdown-row">
              <span>Service multiplier</span>
              <span>{serviceType === 'express' ? '1.5× (Express)' : '1.0× (Standard)'}</span>
            </div>
          </div>

          <div className="charge-estimate">
            <span>Estimated charge: ₹{estimatedCharge}</span>
          </div>
        </aside>
      </div>
    </section>
  );
}

export default BookParcelPage;
