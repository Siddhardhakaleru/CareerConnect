import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  passwordHash: {
    type: String,
    required: true,
  },
  about: {
    type: String,
    default: "",
  },
  skills: {
    type: [String],
    default: [],
  },
  profileImage: {
    type: String,
    default: "",
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

// ✅ Create & export the Mongoose model
const User = mongoose.model("User", userSchema);
export default User;
