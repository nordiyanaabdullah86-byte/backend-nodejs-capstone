const express = require('express');
const multer = require('multer');
const { ObjectId } = require('mongodb');
const connectToDatabase = require('../db');

const router = express.Router();
const upload = multer({ dest: 'uploads/' });

// GET all items (/api/secondchance/items)
router.get('/api/secondchance/items', async (req, res) => {
  try {
    const db = await connectToDatabase();
    const items = await db.collection('items').find({}).toArray();
    res.status(200).json(items);
  } catch (err) {
    console.error('Error fetching items:', err);
    res.status(500).json({ error: 'Failed to retrieve items' });
  }
});

// GET single item by ID (/api/secondchance/items/:id)
router.get('/api/secondchance/items/:id', async (req, res) => {
  try {
    const db = await connectToDatabase();
    const { id } = req.params;

    if (!ObjectId.isValid(id)) {
      return res.status(400).json({ error: 'Invalid item ID format' });
    }

    const item = await db.collection('items').findOne({ _id: new ObjectId(id) });
    if (!item) {
      return res.status(404).json({ error: 'Item not found' });
    }

    res.status(200).json(item);
  } catch (err) {
    console.error('Error fetching item by ID:', err);
    res.status(500).json({ error: 'Failed to retrieve item' });
  }
});

// POST new item with single file upload (/api/secondchance/items)
router.post('/api/secondchance/items', upload.single('file'), async (req, res) => {
  try {
    const db = await connectToDatabase();

    const newItem = {
      name: req.body.name,
      category: req.body.category,
      condition: req.body.condition,
      description: req.body.description,
      image: req.file ? req.file.filename : null,
      createdAt: new Date(),
    };

    const result = await db.collection('items').insertOne(newItem);
    res.status(201).json({
      _id: result.insertedId,
      ...newItem,
    });
  } catch (err) {
    console.error('Error creating item:', err);
    res.status(500).json({ error: 'Failed to create item' });
  }
});

// PUT/PATCH update item by ID (/api/secondchance/items/:id)
router.put('/api/secondchance/items/:id', async (req, res) => {
  try {
    const db = await connectToDatabase();
    const { id } = req.params;

    if (!ObjectId.isValid(id)) {
      return res.status(400).json({ error: 'Invalid item ID format' });
    }

    const updateResult = await db.collection('items').updateOne(
      { _id: new ObjectId(id) },
      { $set: { ...req.body, updatedAt: new Date() } }
    );

    if (updateResult.matchedCount === 0) {
      return res.status(404).json({ error: 'Item not found' });
    }

    res.status(200).json({ message: 'Item updated successfully' });
  } catch (err) {
    console.error('Error updating item:', err);
    res.status(500).json({ error: 'Failed to update item' });
  }
});

// DELETE item by ID (/api/secondchance/items/:id)
router.delete('/api/secondchance/items/:id', async (req, res) => {
  try {
    const db = await connectToDatabase();
    const { id } = req.params;

    if (!ObjectId.isValid(id)) {
      return res.status(400).json({ error: 'Invalid item ID format' });
    }

    const deleteResult = await db.collection('items').deleteOne({ _id: new ObjectId(id) });
    if (deleteResult.deletedCount === 0) {
      return res.status(404).json({ error: 'Item not found' });
    }

    res.status(200).json({ message: 'Item deleted successfully', deletedId: id });
  } catch (err) {
    console.error('Error deleting item:', err);
    res.status(500).json({ error: 'Failed to delete item' });
  }
});

module.exports = router;
