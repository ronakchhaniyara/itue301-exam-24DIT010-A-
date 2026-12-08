const dotenv = require('dotenv');
const express = require('express');
const cors = require('cors');

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// Temporary health-check endpoint for Phase 1 setup verification
app.get('/api/v1/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'SwiftParcel API is running',
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`SwiftParcel API server running on port ${PORT}`);
});
