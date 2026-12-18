const Cart = require('../models/Cart');

const getOrCreateCart = async (userId) => {
  let cart = await Cart.findOne({ user: userId }).populate('items.product');
  if (!cart) {
    cart = await Cart.create({ user: userId, items: [] });
  }
  return cart;
};

exports.getCart = async (req, res) => {
  const cart = await getOrCreateCart(req.user._id);
  res.json(cart);
};

exports.addToCart = async (req, res) => {
  const { productId, quantity = 1, selectedColor = '' } = req.body;
  let cart = await Cart.findOne({ user: req.user._id });
  if (!cart) cart = new Cart({ user: req.user._id, items: [] });

  const idx = cart.items.findIndex(
    (i) => i.product.toString() === productId && i.selectedColor === selectedColor
  );
  if (idx > -1) cart.items[idx].quantity += Number(quantity);
  else cart.items.push({ product: productId, quantity: Number(quantity), selectedColor });

  await cart.save();
  const populated = await cart.populate('items.product');
  res.json(populated);
};

exports.updateCartItem = async (req, res) => {
  const { quantity } = req.body;
  const cart = await Cart.findOne({ user: req.user._id });
  if (!cart) return res.status(404).json({ message: 'Cart not found.' });

  const item = cart.items.id(req.params.itemId);
  if (!item) return res.status(404).json({ message: 'Item not found.' });
  item.quantity = Math.max(1, Number(quantity));
  await cart.save();
  res.json(await cart.populate('items.product'));
};

exports.removeCartItem = async (req, res) => {
  const cart = await Cart.findOne({ user: req.user._id });
  if (!cart) return res.status(404).json({ message: 'Cart not found.' });

  cart.items = cart.items.filter((i) => i._id.toString() !== req.params.itemId);
  await cart.save();
  res.json(await cart.populate('items.product'));
};
