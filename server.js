
const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const cors = require('cors');
const path = require('path');

const app = express();
const port = 3000;

// MongoDB connect
mongoose.connect('mongodb://127.0.0.1:27017/miniPaintDB', {
  useNewUrlParser: true,
  useUnifiedTopology: true
});

// Middleware
app.use(cors());
app.use(bodyParser.json({ limit: '10mb' }));

// Serve static frontend files
app.use(express.static(path.join(__dirname)));

// Mongo model
const Paint = mongoose.model('Paint', new mongoose.Schema({
  name: String,
  image: String,
  createdAt: { type: Date, default: Date.now }
}));

// Save drawing
app.post('/save', async (req, res) => {
  const { name, imageData } = req.body;
  if (!name || !imageData) {
    return res.status(400).json({ success: false, message: 'Missing data' });
  }
  const paint = new Paint({ name, image: imageData });
  await paint.save();
  res.json({ success: true, message: 'Drawing saved successfully!' });
});

// Fetch saved drawings (optional)
app.get('/drawings', async (req, res) => {
  const data = await Paint.find().sort({ createdAt: -1 });
  res.json(data);
});

// Start server
app.listen(port, () => {
  console.log(`✔ Server running on http://localhost:${port}`);
});


//  Local:    http://localhost:3000        │
// - Network:  http://192.168.77.167:3000 