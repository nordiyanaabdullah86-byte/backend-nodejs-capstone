const express = require('express');
const cors = require('cors');
require('dotenv').config();

const connectToDatabase = require('./db');
const secondChanceItemsRoutes = require('./routes/secondChanceItemsRoutes');
const searchRoutes = require('./routes/searchRoutes');

const app = express();
const PORT = process.env.PORT || 3060;

app.use(cors());
app.use(express.json());

// Mount SecondChance item and search routes
app.use('/', secondChanceItemsRoutes);
app.use('/', searchRoutes);

connectToDatabase()
  .then(() => {
    console.log('Connected successfully to MongoDB');
    app.listen(PORT, () => {
      console.log(`SecondChance server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Failed to connect to MongoDB:', err);
  });

module.exports = app;
