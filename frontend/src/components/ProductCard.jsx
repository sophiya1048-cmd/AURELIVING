import { Link } from 'react-router-dom';
import { Heart, Scale } from 'lucide-react';
import { resolveImage } from '../services/api';
import { useCompare } from '../context/CompareContext';

export default function ProductCard({ product, onWishlist }) {
  const { toggleCompare, compareItems } = useCompare();
  const inCompare = compareItems.some((p) => p._id === product._id);
  const finalPrice = Math.round(product.price * (1 - (product.discount || 0) / 100));

  return (
    <div className="group bg-pure border border-sand/60 overflow-hidden flex flex-col">
      <div className="relative aspect-[4/5] bg-ivory overflow-hidden">
        <Link to={`/product/${product._id}`}>
          <img
            src={resolveImage(product.images?.[0])}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
          />
        </Link>
        {product.discount > 0 && (
          <span className="absolute top-3 left-3 bg-espresso text-ivory text-[11px] uppercase tracking-wider px-2.5 py-1">
            -{product.discount}%
          </span>
        )}
        <div className="absolute top-3 right-3 flex flex-col gap-2">
          {onWishlist && (
            <button onClick={() => onWishlist(product._id)} className="bg-pure/90 p-2 rounded-full hover:bg-sand transition">
              <Heart size={16} />
            </button>
          )}
          <button
            onClick={() => toggleCompare(product)}
            className={`p-2 rounded-full transition ${inCompare ? 'bg-walnut text-pure' : 'bg-pure/90 hover:bg-sand'}`}
            title="Compare product"
          >
            <Scale size={16} />
          </button>
        </div>
      </div>
      <div className="p-4 flex flex-col flex-1 justify-between">
        <div>
          <p className="text-[11px] uppercase tracking-widest text-walnut">{product.category?.name}</p>
          <Link to={`/product/${product._id}`} className="font-serif text-xl mt-1 block hover:text-walnut">
            {product.name}
          </Link>
        </div>
        <div className="mt-3 flex items-baseline gap-2">
          <span className="font-medium text-espresso">₹{finalPrice.toLocaleString()}</span>
          {product.discount > 0 && (
            <span className="text-xs line-through text-espresso/50">₹{product.price.toLocaleString()}</span>
          )}
        </div>
      </div>
    </div>
  );
}
