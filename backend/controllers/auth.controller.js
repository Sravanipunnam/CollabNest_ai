import User from "../models/User.js";
import generateToken from "../utils/generateToken.js";

export async function signup(req, res) {
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    return res.status(400).json({ message: "All fields are required" });
  }
  const exists = await User.findOne({ email });
  if (exists) return res.status(409).json({ message: "Email already registered" });

  const user = await User.create({ name, email, password });
  res.status(201).json({
    token: generateToken(user._id),
    user: { id: user._id, name: user.name, email: user.email, avatar: user.avatar },
  });
}

export async function login(req, res) {
  const { email, password } = req.body;
  const user = await User.findOne({ email }).select("+password");
  if (!user) return res.status(401).json({ message: "Invalid credentials" });
  const ok = await user.comparePassword(password);
  if (!ok) return res.status(401).json({ message: "Invalid credentials" });
  res.json({
    token: generateToken(user._id),
    user: { id: user._id, name: user.name, email: user.email, avatar: user.avatar },
  });
}

export async function me(req, res) {
  const u = req.user;
  res.json({ id: u._id, name: u.name, email: u.email, avatar: u.avatar, bio: u.bio });
}
