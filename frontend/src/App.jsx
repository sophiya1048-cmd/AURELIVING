import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { CompareProvider } from './context/CompareContext';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import HomePage from './pages/HomePage';
import InspirationPage from './pages/InspirationPage';
import AdminDashboard from './pages/AdminDashboard';

const SimplePage = ({ title }) => (
  <div className="max-w-5xl mx-auto px-6 py-24 text-center">
    <h1 className="text-5xl font-serif mb-4">{title}</h1>
    <p className="text-espresso/75">Connected to AURELIVING local Express + MongoDB backend.</p>
  </div>
);

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <CompareProvider>
          <BrowserRouter>
            <div className="min-h-screen flex flex-col">
              <Navbar />
              <main className="flex-1">
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/shop" element={<SimplePage title="Shop Collection" />} />
                  <Route path="/product/:id" element={<SimplePage title="Product Details" />} />
                  <Route path="/collections" element={<SimplePage title="Curated Collections" />} />
                  <Route path="/about" element={<SimplePage title="About AURELIVING" />} />
                  <Route path="/inspiration" element={<InspirationPage />} />
                  <Route path="/wishlist" element={<ProtectedRoute><SimplePage title="My Wishlist" /></ProtectedRoute>} />
                  <Route path="/cart" element={<ProtectedRoute><SimplePage title="Shopping Cart" /></ProtectedRoute>} />
                  <Route path="/checkout" element={<ProtectedRoute><SimplePage title="Cash on Delivery Checkout" /></ProtectedRoute>} />
                  <Route path="/login" element={<SimplePage title="Sign In" />} />
                  <Route path="/register" element={<SimplePage title="Create Account" />} />
                  <Route path="/account" element={<ProtectedRoute><SimplePage title="My Account" /></ProtectedRoute>} />
                  <Route path="/orders" element={<ProtectedRoute><SimplePage title="Order History" /></ProtectedRoute>} />
                  <Route path="/contact" element={<SimplePage title="Design Consultation" />} />
                  <Route path="/admin" element={<ProtectedRoute adminOnly><AdminDashboard /></ProtectedRoute>} />
                </Routes>
              </main>
              <footer className="bg-espresso text-sand text-center py-8 text-xs tracking-widest uppercase">
                © {new Date().getFullYear()} AURELIVING · Make Room for Beautiful Living
              </footer>
            </div>
          </BrowserRouter>
        </CompareProvider>
      </CartProvider>
    </AuthProvider>
  );
}
