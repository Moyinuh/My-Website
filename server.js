const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

// Let Express read JSON from frontend
app.use(express.json());

// Serve front-end files from /public folder
// So http://localhost:3000/ shows index.html
app.use(express.static(path.join(__dirname, 'public/Login.html')));

// Fake database - in memory
let users = [
  { id: 1, name: 'John', city: 'Douala' },
  { id: 2, name: 'Mary', city: 'Yaounde' }
];

// ========== API ROUTES ==========

// GET /api/users -> Get all users
app.get('/api/users', (req, res) => {
  res.json(users);
});

// GET /api/users/:id -> Get one user
app.get('/api/users/:id', (req, res) => {
  const id = Number(req.params.id);
  const user = users.find(u => u.id === id);
  if (!user) return res.status(404).json({ message: 'User not found' });
  res.json(user);
});

// POST /api/users -> Create user
app.post('/api/users', (req, res) => {
  const { name, city } = req.body;
  if (!name) return res.status(400).json({ message: 'Name is required' });

  const newUser = {
    id: users.length + 1,
    name: name,
    city: city || 'Douala'
  };
  users.push(newUser);
  res.status(201).json({ message: 'User created', user: newUser });
});

// DELETE /api/users/:id -> Delete user
app.delete('/api/users/:id', (req, res) => {
  const id = Number(req.params.id);
  users = users.filter(u => u.id !== id);
  res.json({ message: 'User deleted' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log(`Front-end: http://localhost:${PORT}/`);
  console.log(`API: http://localhost:${PORT}/api/users`);
});
