import { Router } from 'express';
import auth from '../middleware/authMiddleware.js';
import upload from '../middleware/uploadMiddleware.js';
import Post from '../models/Post.js';
import User from '../models/User.js';

const router = Router();

// 📰 Get all posts (public)
router.get('/', async (req, res) => {
  try {
    const posts = await Post.find().sort({ createdAt: -1 });
    res.json(posts);
  } catch (err) {
    console.error('Get posts error:', err.message);
    res.status(500).send('Server Error');
  }
});

// 📝 Create Post (with or without image)
router.post('/', auth, upload.single('image'), async (req, res) => {
  try {
    const { text } = req.body;
    const user = await User.findById(req.user.id);

    // ✅ Add this line here to check which user is posting
    console.log("Creating post by:", user?.name, "User ID:", req.user.id);

    if (!user) return res.status(404).json({ msg: 'User not found' });
    if (!text?.trim()) return res.status(400).json({ msg: 'Text is required' });

    const post = new Post({
      author: user._id,
      authorName: user.name,
      text,
      image: req.file ? `/uploads/${req.file.filename}` : "",
    });

    await post.save();
    res.json(post);
  } catch (err) {
    console.error("Create post error:", err.message);
    res.status(500).send("Server Error");
  }
});

// // 🗑️ Delete a Post
router.delete('/:id', auth, async (req, res) => {
  try {
    console.log("🗑️ Delete request for ID:", req.params.id);

    const post = await Post.findById(req.params.id);
    if (!post) {
      console.log("❌ Post not found in DB");
      return res.status(404).json({ msg: 'Post not found' });
    }

    if (post.author.toString() !== req.user.id) {
      console.log("⚠️ Not authorized to delete this post");
      return res.status(401).json({ msg: 'Not authorized' });
    }

    await post.deleteOne();
    console.log("✅ Post deleted:", post._id);
    res.json({ msg: 'Post deleted successfully' });
  } catch (err) {
    console.error('Delete post error:', err.message);
    res.status(500).send('Server Error');
  }
});

// 👍 Like / Unlike a Post
router.put("/like/:id", auth, async (req, res) => {
  try {
    console.log("👍 Like request for post ID:", req.params.id);

    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ msg: "Post not found" });

    const userId = req.user.id;

    // If already liked → unlike
    if (post.likes.includes(userId)) {
      post.likes = post.likes.filter((id) => id.toString() !== userId);
      console.log(`👎 User ${userId} unliked post ${req.params.id}`);
    } else {
      post.likes.push(userId);
      console.log(`❤️ User ${userId} liked post ${req.params.id}`);
    }

    await post.save();
    res.json(post.likes); // return updated likes
  } catch (err) {
    console.error("Like error:", err.message);
    res.status(500).send("Server Error");
  }
});

router.post("/:id/comment", auth, async (req, res) => {
  try {
    const { text } = req.body;
    if (!text?.trim()) return res.status(400).json({ msg: "Comment cannot be empty" });

    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ msg: "Post not found" });

    post.comments.push(text);
    await post.save();

    res.json(post);
  } catch (err) {
    console.error("Add comment error:", err.message);
    res.status(500).send("Server Error");
  }
});

// ✏️ Edit Post
router.put("/:id", auth, async (req, res) => {
  try {
    const { text } = req.body;
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ msg: "Post not found" });

    if (post.author.toString() !== req.user.id) {
      return res.status(403).json({ msg: "Not authorized" });
    }

    post.text = text || post.text;
    await post.save();

    res.json(post);
  } catch (err) {
    console.error("Edit post error:", err.message);
    res.status(500).send("Server Error");
  }
});


export default router;
