import { useEffect, useState } from 'react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import ProductCard from '../components/ProductCard';

export default function InspirationPage() {
  const { user } = useAuth();
  const [roomType, setRoomType] = useState('Living Room');
  const [style, setStyle] = useState('Warm Modern');
  const [color, setColor] = useState('All');
  const [matches, setMatches] = useState([]);
  const [boards, setBoards] = useState([]);
  const [boardTitle, setBoardTitle] = useState('');

  useEffect(() => {
    api.get(`/studio/recommendations?roomType=${roomType}&style=${style}&color=${color}`).then((r) => setMatches(r.data));
  }, [roomType, style, color]);

  useEffect(() => {
    if (user) api.get('/studio/moodboards').then((r) => setBoards(r.data));
  }, [user]);

  const saveMoodboard = async () => {
    if (!boardTitle.trim()) return;
    const res = await api.post('/studio/moodboards', {
      title: boardTitle,
      roomType,
      style,
      favoriteColors: color === 'All' ? ['Warm Ivory', 'Walnut Brown'] : [color],
      products: matches.map((m) => m._id)
    });
    setBoards([res.data, ...boards]);
    setBoardTitle('');
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-16">
      <h1 className="text-5xl font-serif mb-3">Design Your Space</h1>
      <p className="text-espresso/75 mb-10">Rule-based Room Styling Studio — select your room, mood, and palette to curate matching furniture.</p>

      <div className="grid md:grid-cols-3 gap-4 bg-pure p-6 border border-sand mb-12">
        <select value={roomType} onChange={(e) => setRoomType(e.target.value)} className="border border-sand p-3 bg-ivory">
          {['All', 'Living Room', 'Bedroom', 'Dining Room', 'Home Office', 'Outdoor'].map((r) => <option key={r}>{r}</option>)}
        </select>
        <select value={style} onChange={(e) => setStyle(e.target.value)} className="border border-sand p-3 bg-ivory">
          {['All', 'Warm Modern', 'Minimalist', 'Scandinavian', 'Organic Luxury'].map((s) => <option key={s}>{s}</option>)}
        </select>
        <select value={color} onChange={(e) => setColor(e.target.value)} className="border border-sand p-3 bg-ivory">
          {['All', 'Warm Ivory', 'Sand Beige', 'Walnut Brown', 'Deep Espresso', 'Sage Green'].map((c) => <option key={c}>{c}</option>)}
        </select>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-14">
        {matches.map((p) => <ProductCard key={p._id} product={p} />)}
      </div>

      {user && (
        <div className="bg-pure border border-sand p-8">
          <h2 className="text-3xl font-serif mb-4">Moodboard Creator</h2>
          <div className="flex flex-col sm:flex-row gap-3 mb-6">
            <input
              value={boardTitle}
              onChange={(e) => setBoardTitle(e.target.value)}
              placeholder="e.g., Calm Living Room Autumn"
              className="border border-sand p-3 flex-1 bg-ivory"
            />
            <button onClick={saveMoodboard} className="bg-espresso text-ivory px-6 py-3 text-xs uppercase tracking-widest">
              Save Current Curations
            </button>
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            {boards.map((b) => (
              <div key={b._id} className="border border-sand p-4 bg-ivory">
                <h3 className="font-serif text-2xl">{b.title}</h3>
                <p className="text-xs text-walnut uppercase tracking-wider mt-1">{b.roomType} · {b.style}</p>
                <p className="text-sm mt-2">{b.products.length} saved items</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
