import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, User, ShieldCheck } from 'lucide-react';
import { BrandLogo } from '../assets/BrandLogo';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const { user } = useAuth();
  const { cart } = useCart();
  const itemCount = cart.items.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <header className="sticky top-0 z-40">
      <div className="bg-espresso text-ivory text-center text-xs tracking-widest uppercase py-2 px-4">
        Complimentary White-Glove Delivery on Orders Over ₹25,000 · Use Code AURE10
      </div>
      <nav className="bg-pure/95 backdrop-blur border-b border-sand px-6 md:px-12 py-4 flex items-center justify-between">
        <Link to="/"><BrandLogo /></Link>
        <div className="hidden lg:flex items-center gap-8 text-sm tracking-wide text-espresso/90">
          <Link to="/shop" className="hover:text-walnut transition">Shop</Link>
          <Link to="/collections" className="hover:text-walnut transition">Collections</Link>
          <Link to="/inspiration" className="hover:text-walnut transition">Design Your Space</Link>
          <Link to="/about" className="hover:text-walnut transition">About</Link>
          <Link to="/contact" className="hover:text-walnut transition">Consultation</Link>
        </div>
        <div className="flex items-center gap-5 text-espresso">
          {user?.role === 'admin' && (
            <Link to="/admin" title="Admin Dashboard" className="text-walnut hover:opacity-80">
              <ShieldCheck size={20} />
            </Link>
          )}
          <Link to="/wishlist" aria-label="Wishlist"><Heart size={20} /></Link>
          <Link to="/cart" className="relative" aria-label="Cart">
            <ShoppingBag size={20} />
            {itemCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-walnut text-pure text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                {itemCount}
              </span>
            )}
          </Link>
          <Link to={user ? '/account' : '/login'} aria-label="Account"><User size={20} /></Link>
        </div>
      </nav>
    </header>
  );
}
