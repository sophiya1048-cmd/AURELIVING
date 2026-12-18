const Order = require('../models/Order');
const Cart = require('../models/Cart');
const Product = require('../models/Product');
const Coupon = require('../models/Coupon');

exports.placeOrder = async (req, res) => {
  try {
    const { shippingAddress, couponCode } = req.body;
    if (!shippingAddress?.fullName || !shippingAddress?.street || !shippingAddress?.city || !shippingAddress?.phone) {
      return res.status(400).json({ message: 'Complete delivery address is required.' });
    }

    const cart = await Cart.findOne({ user: req.user._id }).populate('items.product');
    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ message: 'Your cart is empty.' });
    }

    let subtotal = 0;
    let discountTotal = 0;
    const orderItems = [];

    for (const item of cart.items) {
      const dbProduct = await Product.findById(item.product._id);
      if (!dbProduct || dbProduct.stock < item.quantity) {
        return res.status(400).json({ message: `Insufficient stock for ${item.product.name}.` });
      }
      const rawLine = dbProduct.price * item.quantity;
      const itemDiscount = Math.round((rawLine * dbProduct.discount) / 100);
      const unitFinal = Math.round(dbProduct.price * (1 - dbProduct.discount / 100));

      subtotal += rawLine;
      discountTotal += itemDiscount;
      orderItems.push({
        product: dbProduct._id,
        name: dbProduct.name,
        image: dbProduct.images[0] || '',
        price: unitFinal,
        quantity: item.quantity,
        selectedColor: item.selectedColor
      });
    }

    if (couponCode) {
      const coupon = await Coupon.findOne({ code: couponCode.toUpperCase(), isActive: true });
      if (coupon && subtotal - discountTotal >= coupon.minOrderValue) {
        discountTotal += Math.round(((subtotal - discountTotal) * coupon.discountPercent) / 100);
      }
    }

    const netAfterDiscount = subtotal - discountTotal;
    const deliveryCharge = netAfterDiscount >= 25000 ? 0 : 1200;
    const totalAmount = netAfterDiscount + deliveryCharge;

    const order = await Order.create({
      user: req.user._id,
      orderItems,
      shippingAddress,
      paymentMethod: 'Cash on Delivery',
      subtotal,
      discountTotal,
      deliveryCharge,
      totalAmount,
      status: 'Confirmed'
    });

    for (const item of orderItems) {
      await Product.findByIdAndUpdate(item.product, { $inc: { stock: -item.quantity } });
    }

    cart.items = [];
    await cart.save();

    res.status(201).json(order);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getMyOrders = async (req, res) => {
  const orders = await Order.find({ user: req.user._id }).sort('-createdAt');
  res.json(orders);
};

exports.getOrderById = async (req, res) => {
  const order = await Order.findById(req.params.id);
  if (!order) return res.status(404).json({ message: 'Order not found.' });
  if (order.user.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Not authorized to view this order.' });
  }
  res.json(order);
};
