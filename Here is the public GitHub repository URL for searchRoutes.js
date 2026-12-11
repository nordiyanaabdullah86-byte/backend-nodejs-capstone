const express = require('express');
const connectToDatabase = require('../db');

const router = express.Router();

// GET search items with optional category filter (/api/secondchance/search)
router.get('/api/secondchance/search', async (req, res) => {
  try {
    const db = await connectToDatabase();
    const { category, q } = req.query;

    const query = {};

    if (category && category.trim() !== '') {
      query.category = { $regex: new RegExp(`^${category.trim()}$`, 'i') };
    }

    if (q && q.trim() !== '') {
      query.$or = [
        { name: { $regex: q.trim(), $options: 'i' } },
        { description: { $regex: q.trim(), $options: 'i' } },
      ];
    }

    const items = await db.collection('items').find(query).toArray();
    res.status(200).json(items);
  } catch (err) {
    console.error('Error searching items:', err);
    res.status(500).json({ error: 'Failed to search items' });
  }
});

module.exports = router;
