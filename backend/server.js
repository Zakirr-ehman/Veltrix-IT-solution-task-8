// server.js
const express = require('express');
const app = express();

// Define a route
app.get('/', (req, res) => {
  res.send('Hello, World! My first Node.js backend server.');
});

// Start server
app.listen(3000, () => {
  console.log('Server running at http://localhost:3000/');
});