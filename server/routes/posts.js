import  express from 'express';
import jwt from 'jsonwebtoken';
import db from '../models/database.js';

const router = express.Router();

const auth = (req, res, next) => {
  const token = req.header('Authorization')?.replace('Bearer ', '');
  if (!token) return res.status(401).json({ error: 'Access denied' });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = decoded.userId;
    next();
  } catch (error) {
    res.status(400).json({ error: 'Invalid token' });
  }
};

router.get('/', async (req, res) => {
  try {
    const posts = await db.all(`
      SELECT p.*, u.username as author,
             COUNT(DISTINCT l.id) as likes,
             COUNT(DISTINCT c.id) as comments
      FROM posts p
      JOIN users u ON p.author_id = u.id
      LEFT JOIN likes l ON p.id = l.post_id
      LEFT JOIN comments c ON p.id = c.post_id
      GROUP BY p.id
      ORDER BY p.created_at DESC
    `);
    res.json(posts);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const post = await db.get(`
      SELECT p.*, u.username as author,
             COUNT(DISTINCT l.id) as likes,
             COUNT(DISTINCT c.id) as comments
      FROM posts p
      JOIN users u ON p.author_id = u.id
      LEFT JOIN likes l ON p.id = l.post_id
      LEFT JOIN comments c ON p.id = c.post_id
      WHERE p.id = ?
      GROUP BY p.id
    `, [req.params.id]);
    
    if (!post) {
      return res.status(404).json({ error: 'Post not found' });
    }
    
    res.json(post);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/', auth, async (req, res) => {
  try {
    const { title, content, excerpt, image, category, tags } = req.body;
    const result = await db.run(
      'INSERT INTO posts (title, content, excerpt, image, category, tags, author_id) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [title, content, excerpt, image, category, tags, req.userId]
    );
    res.json({ id: result.lastID });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/:id/comments', async (req, res) => {
  try {
    const comments = await db.all(`
      SELECT c.*, u.username as author
      FROM comments c
      JOIN users u ON c.author_id = u.id
      WHERE c.post_id = ?
      ORDER BY c.created_at ASC
    `, [req.params.id]);
    res.json(comments);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/:id/comments', auth, async (req, res) => {
  try {
    const { content } = req.body;
    await db.run(
      'INSERT INTO comments (post_id, author_id, content) VALUES (?, ?, ?)',
      [req.params.id, req.userId, content]
    );
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default 

I'll update the packages now.
<doodleArtifact id="updating-packages" title="Updating packages">
<doodleAction type="shell">
update packages
 