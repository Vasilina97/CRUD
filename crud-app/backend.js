const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = 7070;

app.use(cors());
app.use(bodyParser.json());

let posts = [
  {
    id: 1,
    content: 'This is the first post!',
    created: new Date().toISOString()
  },
  {
    id: 2,
    content: 'Hello world!',
    created: new Date(Date.now() - 3600000).toISOString()
  }
];

let nextId = 3;

// GET /posts - получить все посты
app.get('/posts', (req, res) => {
  res.json(posts);
});

// GET /posts/:id - получить пост по ID
app.get('/posts/:id', (req, res) => {
  const post = posts.find(p => p.id === parseInt(req.params.id));
  if (!post) {
    return res.status(404).json({ error: 'Post not found' });
  }
  res.json(post);
});

// POST /posts - создать новый пост
app.post('/posts', (req, res) => {
  const { content } = req.body;
  
  if (!content) {
    return res.status(400).json({ error: 'Content is required' });
  }

  const newPost = {
    id: nextId++,
    content,
    created: new Date().toISOString()
  };

  posts.push(newPost);
  res.status(201).json(newPost);
});

// PUT /posts/:id - обновить пост
app.put('/posts/:id', (req, res) => {
  const post = posts.find(p => p.id === parseInt(req.params.id));
  if (!post) {
    return res.status(404).json({ error: 'Post not found' });
  }

  const { content } = req.body;
  if (!content) {
    return res.status(400).json({ error: 'Content is required' });
  }

  post.content = content;
  res.json(post);
});

// DELETE /posts/:id - удалить пост
app.delete('/posts/:id', (req, res) => {
  const index = posts.findIndex(p => p.id === parseInt(req.params.id));
  if (index === -1) {
    return res.status(404).json({ error: 'Post not found' });
  }

  posts.splice(index, 1);
  res.status(204).send();
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});