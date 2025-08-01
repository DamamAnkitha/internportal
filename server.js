const express = require('express');
const app = express();
const cors = require('cors');

app.use(cors());

// Dummy API endpoint
app.get('/api/intern', (req, res) => {
  res.json({
    name: "Ankitha Damam",
    referralCode: "ankitha2025intern",
    totalRaised: 5300
  });
});

app.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});