const User = require("../models/User");
const bcrypt = require("bcryptjs");

// Add this register function to your existing authController.js
exports.register = async (req, res) => {
  try {
    const { username, password, role } = req.body;
    
    // Validation
    if (!username || !password) {
      return res.status(400).json({ message: "Username and password are required" });
    }
    
    // Check if user already exists
    const existingUser = await User.findOne({ username });
    if (existingUser) {
      return res.status(400).json({ message: "Username already exists" });
    }
    
    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    
    // Create new user
    const newUser = new User({
      username,
      password: hashedPassword,
      role: role || "staff" // default to staff if not provided
    });
    
    await newUser.save();
    
    // Return success (don't return the password)
    return res.status(201).json({ 
      message: "User registered successfully", 
      user: { 
        username: newUser.username, 
        role: newUser.role 
      } 
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};


exports.login = async (req, res) => {
  try {
    const { username, password } = req.body;
    if (!username || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }
    const user = await User.findOne({ username });
    if (!user) {
      return res.status(401).json({ message: "Invalid credentials" });
    }
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid credentials" });
    }
    req.session.userId = user._id;
    req.session.role = user.role;
    return res.status(200).json({ message: "Login successful", user: { username: user.username, role: user.role } });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};


exports.logout = (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      return res.status(500).json({ message: "Logout failed" });
    }
    res.clearCookie("connect.sid");
    return res.status(200).json({ message: "Logged out successfully" });
  } );
};
