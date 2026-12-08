import React, { Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import Footer from './components/Footer';
import NavBar from './components/NavBar';
import ProtectedRoute from './components/ProtectedRoute';
import { useAuth } from './context/AuthContext';
import BookParcelPage from './pages/BookParcelPage';
import LoginPage from './pages/LoginPage';
import MyParcelsPage from './pages/MyParcelsPage';

const AgentPanel = React.lazy(() => import('./pages/AgentPanel'));

function App() {
  const { token } = useAuth();

  return (
    <div className="app-shell">
      <NavBar />
      <main className={token ? 'main-content' : 'main-content main-content-auth'}>
        <Routes>
          <Route path="/" element={<LoginPage />} />
          <Route
            path="/book"
            element={
              <ProtectedRoute>
                <BookParcelPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/my-parcels"
            element={
              <ProtectedRoute>
                <MyParcelsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/agent"
            element={
              <ProtectedRoute requiredRole="agent">
                <Suspense fallback={<p className="loading-state">Loading agent tools…</p>}>
                  <AgentPanel />
                </Suspense>
              </ProtectedRoute>
            }
          />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
