const express = require('express');
const path = require('path');
const fs = require('fs');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Serve from BOTH places - so it works if files are in /public OR at root
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.static(__dirname));

// When someone opens / -> try to find login.html anywhere
app.get('/', (req, res) => {
  const inPublic = path.join(__dirname, 'public', 'login.html');
  const atRoot = path.join(__dirname, 'login.html');
  
  if (fs.existsSync(inPublic)) {
    return res.sendFile(inPublic);
  }
  if (fs.existsSync(atRoot)) {
    return res.sendFile(atRoot);
  }
  res.send('login.html not found. Check GitHub - is login.html inside public/ folder or at root?');
});

let users = [
  { id: 1, name: 'John', city: 'Douala' },
  { id: 2, name: 'Mary', city: 'Yaounde' }
];

app.get('/api/users', (req, res) => {
  res.json(users);
});

app.get('/api/users/:id', (req, res) => {
  const id = Number(req.params.id);
  const user = users.find(u => u.id === id);
  if (!user) return res.status(404).json({ message: 'User not found' });
  res.json(user);
});

app.post('/api/users', (req, res) => {
  const { name, city } = req.body;
  if (!name) return res.status(400).json({ message: 'Name is required' });
  const newUser = { id: users.length + 1, name: name, city: city || 'Douala' };
  users.push(newUser);
  res.status(201).json({ message: 'User created', user: newUser });
});

app.delete('/api/users/:id', (req, res) => {
  const id = Number(req.params.id);
  users = users.filter(u => u.id !== id);
  res.json({ message: 'User deleted' });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
