const Product = require('../models/Product');
const Order = require('../models/Order');
const User = require('../models/User');
const Consultation = require('../models/Consultation');

exports.getDashboardStats = async (req, res) => {
  const [totalProducts, totalOrders, totalCustomers, orders, lowStockProducts] = await Promise.all([
    Product.countDocuments(),
    Order.countDocuments(),
    User.countDocuments({ role: 'customer' }),
    Order.find({ status: { $ne: 'Cancelled' } }).sort('-createdAt'),
    Product.find({ stock: { $lte: 5 } }).populate('category', 'name')
  ]);

  const totalSales = orders.reduce((sum, o) => sum + o.totalAmount, 0);
  const recentOrders = await Order.find().populate('user', 'name email').sort('-createdAt').limit(8);

  const monthlyMap = {};
  orders.forEach((o) => {
    const key = new Date(o.createdAt).toLocaleString('en-US', { month: 'short', year: '2-digit' });
    monthlyMap[key] = (monthlyMap[key] || 0) + o.totalAmount;
  });
  const monthlySales = Object.entries(monthlyMap).map(([month, sales]) => ({ month, sales }));

  res.json({ totalProducts, totalOrders, totalCustomers, totalSales, lowStockProducts, recentOrders, monthlySales });
};

exports.createProduct = async (req, res) => {
  const imagePaths = req.files ? req.files.map((f) => `/uploads/${f.filename}`) : [];
  const product = await Product.create({
    ...req.body,
    slug: `${req.body.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${Date.now()}`,
    images: imagePaths.length ? imagePaths : ['/images/placeholder-furniture.jpg'],
    colors: typeof req.body.colors === 'string' ? req.body.colors.split(',').map((c) => c.trim()) : req.body.colors,
    features: typeof req.body.features === 'string' ? req.body.features.split(',').map((f) => f.trim()) : req.body.features
  });
  res.status(201).json(product);
};

exports.updateProduct = async (req, res) => {
  const updates = { ...req.body };
  if (req.files && req.files.length > 0) {
    updates.images = req.files.map((f) => `/uploads/${f.filename}`);
  }
  const product = await Product.findByIdAndUpdate(req.params.id, updates, { new: true });
  if (!product) return res.status(404).json({ message: 'Product not found.' });
  res.json(product);
};

exports.deleteProduct = async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.json({ message: 'Product deleted.' });
};

exports.getAllOrders = async (req, res) => {
  const orders = await Order.find().populate('user', 'name email').sort('-createdAt');
  res.json(orders);
};

exports.updateOrderStatus = async (req, res) => {
  const order = await Order.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true });
  if (!order) return res.status(404).json({ message: 'Order not found.' });
  res.json(order);
};

exports.getCustomers = async (req, res) => {
  const customers = await User.find({ role: 'customer' }).select('-password').sort('-createdAt');
  res.json(customers);
};

exports.getConsultations = async (req, res) => {
  const list = await Consultation.find().sort('-createdAt');
  res.json(list);
};
