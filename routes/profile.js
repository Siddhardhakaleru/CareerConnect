import express from 'express';
import auth from '../middleware/authMiddleware.js';
import User from '../models/User.js';

const router = express.Router();

// 🧠 Get logged-in user's profile
router.get('/me', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-passwordHash');
    if (!user) return res.status(404).json({ msg: 'User not found' });
    res.json(user);
  } catch (err) {
    console.error('Profile fetch error:', err.message);
    res.status(500).send('Server Error');
  }
});

// ✏️ Update profile info
router.put('/me', auth, async (req, res) => {
  try {
    const { name, about, skills, profileImage } = req.body;
    const updated = await User.findByIdAndUpdate(
      req.user.id,
      { name, about, skills, profileImage },
      { new: true }
    ).select('-passwordHash');
    res.json(updated);
  } catch (err) {
    console.error('Profile update error:', err.message);
    res.status(500).send('Server Error');
  }
});

// 🔍 Get any user's public profile by ID
router.get('/:id', async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select('-passwordHash');
    if (!user) return res.status(404).json({ msg: 'User not found' });
    res.json(user);
  } catch (err) {
    console.error('Public profile fetch error:', err.message);
    res.status(500).send('Server Error');
  }
});

export default router;
