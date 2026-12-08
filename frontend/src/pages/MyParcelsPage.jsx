import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import ParcelCard from '../components/ParcelCard';
import { useAuth } from '../context/AuthContext';
import { cancelParcel, getMyParcels } from '../services/api';

const STATUS_OPTIONS = [
  'All',
  'booked',
  'in-transit',
  'out-for-delivery',
  'delivered',
  'cancelled',
];

function MyParcelsPage() {
  const { token, logout } = useAuth();
  const navigate = useNavigate();

  const [parcels, setParcels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [actionError, setActionError] = useState('');

  useEffect(() => {
    let active = true;

    async function fetchParcels() {
      setLoading(true);
      setError('');
      try {
        const res = await getMyParcels(token);
        if (active) {
          setParcels(res.data || []);
        }
      } catch (err) {
        if (!active) return;
        if (err.status === 401) {
          logout();
          navigate('/', { replace: true });
          return;
        }
        setError('Unable to load your parcels. Please try again.');
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    fetchParcels();

    return () => {
      active = false;
    };
  }, [token, logout, navigate]);

  const handleCancel = async (trackingId) => {
    setActionError('');
    const targetParcel = parcels.find((parcel) => parcel.trackingId === trackingId);
    if (!targetParcel) return;

    try {
      const res = await cancelParcel(targetParcel._id, token);
      const updatedParcel = res.data;
      setParcels((prevParcels) =>
        prevParcels.map((parcel) =>
          parcel._id === targetParcel._id ? updatedParcel : parcel
        )
      );
    } catch (err) {
      if (err.status === 401) {
        logout();
        navigate('/', { replace: true });
        return;
      }
      setActionError(err.message || 'Unable to cancel parcel. Please try again.');
    }
  };

  const filteredParcels =
    statusFilter === 'All'
      ? parcels
      : parcels.filter((parcel) => parcel.status === statusFilter);

  return (
    <section className="page-container">
      <div className="dashboard-header">
        <div className="page-header">
          <h1>My Parcels</h1>
          <p className="page-subtitle">Manage and track your shipments.</p>
        </div>

        <div className="dashboard-actions">
          <div className="filter-group">
            <label htmlFor="status-filter">Status Filter</label>
            <select
              id="status-filter"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              {STATUS_OPTIONS.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </div>

          <Link to="/book" className="btn btn-primary">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
            <span>Book New Parcel</span>
          </Link>
        </div>
      </div>

      {loading && (
        <div className="card loading-card" role="status">
          <span className="spinner" aria-hidden="true" />
          <p>Loading your shipments...</p>
        </div>
      )}

      {error && <p className="alert alert-error">{error}</p>}
      {actionError && <p className="alert alert-error">{actionError}</p>}

      {!loading && !error && filteredParcels.length === 0 && (
        <div className="empty-state card">
          <svg
            width="64"
            height="64"
            viewBox="0 0 64 64"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="empty-state-svg"
            aria-hidden="true"
          >
            <rect x="8" y="8" width="48" height="48" rx="12" fill="#EFF6FF" />
            <path
              d="M18 24L32 17L46 24V40L32 47L18 40V24Z"
              fill="#DBEAFE"
              stroke="#2563EB"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <path d="M18 24L32 31L46 24" stroke="#2563EB" strokeWidth="2" strokeLinejoin="round" />
            <path d="M32 31V47" stroke="#2563EB" strokeWidth="2" strokeLinecap="round" />
          </svg>
          <h3>
            {parcels.length === 0
              ? 'No shipments booked yet'
              : `No "${statusFilter}" parcels found`}
          </h3>
          <p>
            {parcels.length === 0
              ? 'Create your first parcel booking to receive a tracking ID and follow delivery updates.'
              : 'Try selecting another status filter or book a new parcel.'}
          </p>
          <Link to="/book" className="btn btn-primary">
            Book a Parcel
          </Link>
        </div>
      )}

      {!loading && !error && filteredParcels.length > 0 && (
        <div className="parcels-grid">
          {filteredParcels.map((parcel) => (
            <ParcelCard
              key={parcel._id || parcel.trackingId}
              trackingId={parcel.trackingId}
              destinationCity={parcel.destinationCity}
              weightKg={parcel.weightKg}
              serviceType={parcel.serviceType}
              status={parcel.status}
              charge={parcel.charge}
              onCancel={handleCancel}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default MyParcelsPage;
