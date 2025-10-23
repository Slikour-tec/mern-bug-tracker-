const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const bugRoutes = require('./routes/bugRoutes');
const errorHandler = require('./middleware/errorHandler');

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/bugs', bugRoutes);

// error handler middleware
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

// Connect to MongoDB only if not in test environment
if (process.env.NODE_ENV !== 'test') {
  mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/mern-bug-tracker')
    .then(()=> {
      console.log('Connected to MongoDB');
      app.listen(PORT, ()=> console.log(`Server running on port ${PORT}`));
    })
    .catch(err => console.error(err));
}

module.exports = app; // for tests
