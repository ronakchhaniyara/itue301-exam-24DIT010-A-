import { useEffect, useState } from 'react';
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
  const estimatedCharge =
    weightKg !== '' && !Number.isNaN(parsedWeight) && parsedWeight > 0
      ? Math.round((50 + 20 * parsedWeight) * (serviceType === 'express' ? 1.5 : 1))
      : 0;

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
        <p className="page-subtitle">Enter shipment details to calculate charges and create a booking.</p>
      </div>

      <div className="card form-card">
        {hubsLoading && <p className="info-text">Loading operational origin hubs...</p>}
        {hubsError && <p className="alert alert-error">{hubsError}</p>}

        <form onSubmit={handleSubmit} className="form-stack">
          <div className="form-group">
            <label htmlFor="origin-hub">Origin Hub</label>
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
            <label htmlFor="destination-city">Destination City</label>
            <input
              id="destination-city"
              type="text"
              value={destinationCity}
              onChange={(e) => setDestinationCity(e.target.value)}
              placeholder="e.g. Mumbai"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="weight-kg">Weight (kg)</label>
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
            <label htmlFor="service-type">Service Type</label>
            <select
              id="service-type"
              value={serviceType}
              onChange={(e) => setServiceType(e.target.value)}
            >
              <option value="standard">Standard</option>
              <option value="express">Express</option>
            </select>
          </div>

          <div className="charge-estimate">
            Estimated charge: ₹{estimatedCharge}
          </div>

          {error && <p className="alert alert-error">{error}</p>}
          {bookedTrackingId && (
            <p className="alert alert-success">
              Parcel booked successfully! Tracking ID: <strong>{bookedTrackingId}</strong>
            </p>
          )}

          <button type="submit" className="btn btn-primary" disabled={submitting || hubsLoading}>
            {submitting ? 'Booking Parcel...' : 'Book Parcel'}
          </button>
        </form>
      </div>
    </section>
  );
}

export default BookParcelPage;
