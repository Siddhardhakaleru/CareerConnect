// backend/models/Post.js
import mongoose from 'mongoose';

const postSchema = new mongoose.Schema({
  author: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  authorName: { type: String, required: true },
  text: { type: String, required: true, trim: true },
  image: { type: String, default: "" }, // <-- new line
  likes: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
  comments: { type: [String], default: [] },
  createdAt: { type: Date, default: Date.now },
});


const Post = mongoose.model('Post', postSchema);
export default Post;
