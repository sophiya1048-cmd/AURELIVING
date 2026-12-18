const Product = require('../models/Product');
const Category = require('../models/Category');
const Review = require('../models/Review');

exports.getCategories = async (req, res) => {
  const categories = await Category.find().sort('name');
  res.json(categories);
};

exports.getProducts = async (req, res) => {
  try {
    const { search, category, minPrice, maxPrice, sort, featured, newArrival, bestseller, roomType, style } = req.query;
    const filter = {};

    if (search) filter.name = { $regex: search, $options: 'i' };
    if (category) {
      const cat = await Category.findOne({ slug: category });
      if (cat) filter.category = cat._id;
    }
    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = Number(minPrice);
      if (maxPrice) filter.price.$lte = Number(maxPrice);
    }
    if (featured === 'true') filter.isFeatured = true;
    if (newArrival === 'true') filter.isNewArrival = true;
    if (bestseller === 'true') filter.isBestseller = true;
    if (roomType) filter.roomType = roomType;
    if (style) filter.style = style;

    let query = Product.find(filter).populate('category', 'name slug');
    if (sort === 'price_asc') query = query.sort({ price: 1 });
    else if (sort === 'price_desc') query = query.sort({ price: -1 });
    else if (sort === 'rating') query = query.sort({ rating: -1 });
    else query = query.sort({ createdAt: -1 });

    const products = await query;
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id).populate('category', 'name slug');
    if (!product) return res.status(404).json({ message: 'Product not found.' });
    const reviews = await Review.find({ product: product._id }).populate('user', 'name').sort('-createdAt');
    const related = await Product.find({ category: product.category._id, _id: { $ne: product._id } }).limit(4);
    res.json({ product, reviews, related });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.addReview = async (req, res) => {
  try {
    const { rating, comment } = req.body;
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: 'Product not found.' });

    const review = await Review.create({ user: req.user._id, product: product._id, rating: Number(rating), comment });
    const allReviews = await Review.find({ product: product._id });
    product.numReviews = allReviews.length;
    product.rating = allReviews.reduce((acc, r) => acc + r.rating, 0) / allReviews.length;
    await product.save();
    res.status(201).json(review);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
