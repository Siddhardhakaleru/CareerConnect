import express from 'express';
import User from '../models/User.js';
import Post from '../models/Post.js';

const router = express.Router();

// 📊 Get app statistics
router.get('/', async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalPosts = await Post.countDocuments();

    res.json({
      message: 'Statistics fetched successfully',
      totalUsers,
      totalPosts,
      updatedAt: new Date().toLocaleString()
    });
  } catch (err) {
    console.error('Stats fetch error:', err.message);
    res.status(500).json({ msg: 'Server Error' });
  }
});

export default router;
