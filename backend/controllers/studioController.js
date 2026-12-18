const Moodboard = require('../models/Moodboard');
const Consultation = require('../models/Consultation');
const Product = require('../models/Product');

exports.getStudioRecommendations = async (req, res) => {
  const { roomType, style, color } = req.query;
  const query = {};
  if (roomType && roomType !== 'All') query.roomType = { $in: [roomType, 'Any'] };
  if (style && style !== 'All') query.style = style;
  if (color && color !== 'All') query.colors = { $regex: color, $options: 'i' };

  const products = await Product.find(query).populate('category', 'name slug').limit(12);
  res.json(products);
};

exports.getMoodboards = async (req, res) => {
  const boards = await Moodboard.find({ user: req.user._id }).populate('products').sort('-createdAt');
  res.json(boards);
};

exports.createMoodboard = async (req, res) => {
  const board = await Moodboard.create({ ...req.body, user: req.user._id });
  res.status(201).json(await board.populate('products'));
};

exports.updateMoodboard = async (req, res) => {
  const board = await Moodboard.findOneAndUpdate(
    { _id: req.params.id, user: req.user._id },
    req.body,
    { new: true }
  ).populate('products');
  if (!board) return res.status(404).json({ message: 'Moodboard not found.' });
  res.json(board);
};

exports.deleteMoodboard = async (req, res) => {
  await Moodboard.findOneAndDelete({ _id: req.params.id, user: req.user._id });
  res.json({ message: 'Moodboard deleted.' });
};

exports.submitConsultation = async (req, res) => {
  const consultation = await Consultation.create({
    ...req.body,
    user: req.user ? req.user._id : null
  });
  res.status(201).json(consultation);
};
