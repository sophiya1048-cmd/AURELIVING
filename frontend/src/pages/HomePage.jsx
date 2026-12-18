import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api, { resolveImage } from '../services/api';
import ProductCard from '../components/ProductCard';

export default function HomePage() {
  const [categories, setCategories] = useState([]);
  const [featured, setFeatured] = useState([]);
  const [arrivals, setArrivals] = useState([]);

  useEffect(() => {
    api.get('/products/categories').then((r) => setCategories(r.data));
    api.get('/products?featured=true').then((r) => setFeatured(r.data));
    api.get('/products?newArrival=true').then((r) => setArrivals(r.data));
  }, []);

  return (
    <div>
      <section className="relative h-[82vh] bg-espresso flex items-center justify-center text-center text-ivory px-6">
        <img src="/images/hero-interior.jpg" alt="AURELIVING Living Room" className="absolute inset-0 w-full h-full object-cover opacity-65" />
        <div className="relative z-10 max-w-3xl">
          <p className="text-xs uppercase tracking-[0.35em] mb-4 text-sand">Make Room for Beautiful Living</p>
          <h1 className="text-5xl md:text-7xl font-serif font-light leading-tight">
            Elevate Your Everyday Living.
          </h1>
          <Link to="/shop" className="inline-block mt-8 bg-ivory text-espresso px-9 py-3.5 text-xs uppercase tracking-[0.2em] hover:bg-sand transition">
            Explore Collection
          </Link>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-20">
        <h2 className="text-4xl font-serif text-center mb-12">Shop by Category</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {categories.map((cat) => (
            <Link key={cat._id} to={`/shop?category=${cat.slug}`} className="group relative aspect-square bg-sand overflow-hidden">
              <img src={resolveImage(cat.image)} alt={cat.name} className="w-full h-full object-cover group-hover:scale-105 transition duration-700" />
              <div className="absolute inset-0 bg-espresso/30 flex items-end p-5">
                <span className="font-serif text-2xl text-ivory">{cat.name}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-pure py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-serif text-center mb-12">Featured Pieces</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featured.map((p) => <ProductCard key={p._id} product={p} />)}
          </div>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-6 py-24 text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-walnut mb-3">Our Philosophy</p>
        <h2 className="text-4xl md:text-5xl font-serif mb-6">Crafted for Quiet Luxury</h2>
        <p className="text-espresso/80 leading-relaxed max-w-2xl mx-auto">
          Every AURELIVING piece pairs sustainably sourced solid timber, honed natural stone, and tactile Belgian weaves with enduring architectural proportions.
        </p>
      </section>

      <section className="max-w-7xl mx-auto px-6 pb-20">
        <h2 className="text-4xl font-serif text-center mb-12">New Arrivals</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {arrivals.map((p) => <ProductCard key={p._id} product={p} />)}
        </div>
      </section>
    </div>
  );
}
