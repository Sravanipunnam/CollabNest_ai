import User from "../models/User.js";

export async function updateProfile(req, res) {
  const { name, bio, avatar, password } = req.body;
  const user = await User.findById(req.user._id).select("+password");
  if (!user) return res.status(404).json({ message: "User not found" });
  if (name) user.name = name;
  if (bio !== undefined) user.bio = bio;
  if (avatar !== undefined) user.avatar = avatar;
  if (password) user.password = password;
  await user.save();
  res.json({ id: user._id, name: user.name, email: user.email, bio: user.bio, avatar: user.avatar });
}
