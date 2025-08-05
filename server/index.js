const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const { PrismaClient } = require('@prisma/client');
const dotenv = require('dotenv');

dotenv.config();
const prisma = new PrismaClient();
const app = express();

app.use(cors());
app.use(bodyParser.json());

// Get all todos
app.get('/api/todos', async (req, res) => {
  const todos = await prisma.todo.findMany({ orderBy: { id: 'desc' } });
  res.json(todos);
});

// Create new todo
app.post('/api/todos', async (req, res) => {
  const { text } = req.body;
  const todo = await prisma.todo.create({ data: { text } });
  res.json(todo);
});

// Update todo
app.put('/api/todos/:id', async (req, res) => {
  const { id } = req.params;
  const { text, completed } = req.body;
  const updated = await prisma.todo.update({
    where: { id: parseInt(id) },
    data: { text, completed },
  });
  res.json(updated);
});

// Delete todo
app.delete('/api/todos/:id', async (req, res) => {
  console.log("hello")
  const { id } = req.params;
  await prisma.todo.delete({ where: { id: parseInt(id) } });
  res.json({ success: true });
});

app.listen(6000, () => console.log('🚀 Server running at http://localhost:5000'));
