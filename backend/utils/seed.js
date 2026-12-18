require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const User = require('../models/User');
const Category = require('../models/Category');
const Product = require('../models/Product');
const Coupon = require('../models/Coupon');

const categoriesData = [
  { name: 'Living Room', slug: 'living-room', description: 'Sculptural sofas, coffee tables, and serene seating.', image: '/images/cat-living.jpg' },
  { name: 'Bedroom', slug: 'bedroom', description: 'Solid walnut bed frames and tranquil nightstands.', image: '/images/cat-bedroom.jpg' },
  { name: 'Dining Room', slug: 'dining-room', description: 'Gather around handcrafted timber dining tables.', image: '/images/cat-dining.jpg' },
  { name: 'Home Office', slug: 'home-office', description: 'Minimalist desks designed for calm focus.', image: '/images/cat-office.jpg' },
  { name: 'Lighting', slug: 'lighting', description: 'Warm linen pendants and sculptural brass lamps.', image: '/images/cat-lighting.jpg' },
  { name: 'Home Decor', slug: 'home-decor', description: 'Travertine vases, ceramic vessels, and woven rugs.', image: '/images/cat-decor.jpg' },
  { name: 'Storage & Shelving', slug: 'storage-shelving', description: 'Fluted sideboards and modular oak shelving.', image: '/images/cat-storage.jpg' },
  { name: 'Outdoor Living', slug: 'outdoor-living', description: 'Weather-ready teak lounge chairs and patio tables.', image: '/images/cat-outdoor.jpg' }
];

const seed = async () => {
  await connectDB();
  await User.deleteMany({});
  await Category.deleteMany({});
  await Product.deleteMany({});
  await Coupon.deleteMany({});

  await User.create({ name: 'Aureliving Admin', email: 'admin@aureliving.com', password: 'AdminPassword123!', role: 'admin' });
  await User.create({ name: 'Elena Vance', email: 'elena@example.com', password: 'Password123!', role: 'customer' });

  const cats = await Category.insertMany(categoriesData);
  const bySlug = Object.fromEntries(cats.map((c) => [c.slug, c._id]));

  await Product.insertMany([
    {
      name: 'Sora Bouclé 3-Seater Sofa',
      slug: 'sora-boucle-3-seater-sofa',
      description: 'Low-profile silhouette upholstered in warm ivory Belgian bouclé with solid walnut feet.',
      price: 84999,
      discount: 10,
      images: ['/images/prod-sofa.jpg'],
      dimensions: '235 × 96 × 74 cm',
      material: 'Belgian Bouclé & Kiln-Dried Walnut',
      colors: ['Warm Ivory', 'Sand Beige', 'Sage Green'],
      stock: 8,
      category: bySlug['living-room'],
      roomType: 'Living Room',
      style: 'Warm Modern',
      features: ['Removable cushion covers', 'Solid hardwood frame', '5-year warranty'],
      isFeatured: true,
      isBestseller: true,
      rating: 4.9,
      numReviews: 14
    },
    {
      name: 'Kanso Solid Walnut Platform Bed',
      slug: 'kanso-walnut-platform-bed',
      description: 'Architectural queen bed frame crafted from FSC-certified American walnut with recessed legs.',
      price: 68500,
      discount: 5,
      images: ['/images/prod-bed.jpg'],
      dimensions: '210 × 168 × 92 cm',
      material: 'Solid American Walnut',
      colors: ['Walnut Brown', 'Deep Espresso'],
      stock: 4,
      category: bySlug['bedroom'],
      roomType: 'Bedroom',
      style: 'Minimalist',
      features: ['Noise-free slatted base', 'Hand-rubbed matte oil finish'],
      isFeatured: true,
      isNewArrival: true,
      rating: 4.8,
      numReviews: 9
    },
    {
      name: 'Travertine Halo Dining Table',
      slug: 'travertine-halo-dining-table',
      description: '6-seater oval dining table featuring fluted oak pedestals and a honed travertine surface.',
      price: 92000,
      discount: 0,
      images: ['/images/prod-dining.jpg'],
      dimensions: '220 × 105 × 76 cm',
      material: 'Honed Travertine & White Oak',
      colors: ['Sand Beige', 'Warm Ivory'],
      stock: 6,
      category: bySlug['dining-room'],
      roomType: 'Dining Room',
      style: 'Organic Luxury',
      features: ['Stain-sealed stone top', 'Seats 6–8 comfortably'],
      isFeatured: true,
      isNewArrival: true,
      rating: 5.0,
      numReviews: 6
    },
    {
      name: 'Atelier Fluted Oak Writing Desk',
      slug: 'atelier-fluted-oak-desk',
      description: 'Streamlined workspace featuring hidden cable routing and two soft-close walnut drawers.',
      price: 38900,
      discount: 12,
      images: ['/images/prod-desk.jpg'],
      dimensions: '140 × 65 × 75 cm',
      material: 'White Oak & Brushed Brass',
      colors: ['Walnut Brown', 'Sand Beige'],
      stock: 11,
      category: bySlug['home-office'],
      roomType: 'Home Office',
      style: 'Scandinavian',
      features: ['Built-in cable tray', 'Soft-close runners'],
      isBestseller: true,
      rating: 4.7,
      numReviews: 11
    }
  ]);

  await Coupon.create({ code: 'AURE10', discountPercent: 10, minOrderValue: 20000, isActive: true });
  console.log('Seed completed! Admin: admin@aureliving.com / AdminPassword123!');
  mongoose.connection.close();
};

seed();
