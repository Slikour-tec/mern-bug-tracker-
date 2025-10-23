const Bug = require('../models/Bug');
const { validateBug } = require('../utils/validation');

// INTENTIONAL BUG: updateBug returns old document because { new: false } (should be true).
// This is included so you can practice debugging (use Node inspector or console logs).

exports.createBug = async (req, res, next) => {
  try {
    const { error } = validateBug(req.body);
    if (error) return res.status(400).json({ message: error });

    const bug = new Bug(req.body);
    await bug.save();
    res.status(201).json(bug);
  } catch (err) { next(err); }
};

exports.getBugs = async (req, res, next) => {
  try {
    const bugs = await Bug.find().sort({ createdAt: -1 });
    res.json(bugs);
  } catch (err) { next(err); }
};

exports.updateBug = async (req, res, next) => {
  try {
    const { id } = req.params;
    // INTENTIONAL BUG: missing { new: true } will return the old document.
    const updated = await Bug.findByIdAndUpdate(id, req.body, { new: false, runValidators: true });
    if (!updated) return res.status(404).json({ message: 'Bug not found' });
    res.json(updated);
  } catch (err) { next(err); }
};

exports.deleteBug = async (req, res, next) => {
  try {
    const { id } = req.params;
    const removed = await Bug.findByIdAndDelete(id);
    if (!removed) return res.status(404).json({ message: 'Bug not found' });
    res.json({ message: 'Deleted' });
  } catch (err) { next(err); }
};
