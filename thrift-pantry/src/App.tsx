import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import { AuthProvider } from './contexts/AuthContext';
import { FavoritesProvider } from './contexts/FavoritesContext';
import Header from './components/Header';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';
import CustomerRoute from './components/CustomerRoute';
import ErrorBoundary from './components/ErrorBoundary';

// Pages
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import BagDetails from './pages/BagDetails';
import Profile from './pages/Profile';
import Reservations from './pages/Reservations';
import BusinessDashboard from './pages/BusinessDashboard';
import About from './pages/About';
import HowItWorks from './pages/HowItWorks';
import FAQ from './pages/FAQ';
import StoreDetails from './pages/StoreDetails';
import Stores from './pages/StoresNew';
import SeedData from './pages/SeedData';

function App() {
  return (
    <Router>
      <AuthProvider>
        <FavoritesProvider>
          <div className="flex flex-col min-h-screen bg-gray-50">
          <Header />
          <main className="flex-grow">
            <Routes>
              {/* Initial Landing - Login Page */}
              <Route path="/" element={<Login />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              
              {/* Seed Data Route - For initial setup */}
              <Route path="/seed-data" element={<SeedData />} />
              
              {/* Customer-Only Routes - Business users redirected to dashboard */}
              <Route path="/home" element={<CustomerRoute><Home /></CustomerRoute>} />
              <Route path="/stores" element={<CustomerRoute><Stores /></CustomerRoute>} />
              <Route path="/about" element={<CustomerRoute><About /></CustomerRoute>} />
              <Route path="/how-it-works" element={<CustomerRoute><HowItWorks /></CustomerRoute>} />
              <Route path="/faq" element={<CustomerRoute><FAQ /></CustomerRoute>} />
              <Route path="/bag/:id" element={<CustomerRoute><ErrorBoundary><BagDetails /></ErrorBoundary></CustomerRoute>} />
              <Route path="/store/:id" element={<CustomerRoute><StoreDetails /></CustomerRoute>} />

              {/* Protected Routes - User */}
              <Route
                path="/profile"
                element={
                  <ProtectedRoute requireRole="user">
                    <Profile />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/reservations"
                element={
                  <ProtectedRoute requireRole="user">
                    <Reservations />
                  </ProtectedRoute>
                }
              />

              {/* Protected Routes - Business */}
              <Route
                path="/dashboard"
                element={
                  <ProtectedRoute requireRole="business">
                    <BusinessDashboard />
                  </ProtectedRoute>
                }
              />

              {/* Fallback */}
              <Route path="*" element={<Navigate to="/login" replace />} />
            </Routes>
          </main>
          <Footer />

          {/* Toast Notifications */}
          <ToastContainer
            position="top-right"
            autoClose={3000}
            hideProgressBar={false}
            newestOnTop={false}
            closeOnClick
            rtl={false}
            pauseOnFocusLoss
            draggable
            pauseOnHover
            theme="light"
          />
          </div>
        </FavoritesProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;

