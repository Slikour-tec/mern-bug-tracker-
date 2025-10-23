module.exports = (err, req, res, next) => {
  console.error('ErrorHandler:', err.message || err);
  res.status(500).json({ message: 'Internal Server Error' });
};
