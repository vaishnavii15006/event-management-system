const authModel = require("../model/authModel");
const bcrypt = require("bcrypt");

const registerController = async (req, res) => {
  try {
    const { username, email, password, confirm_password, role } = req.body;
    if (!username || !username.trim()) {
      return res.status(400).json({
        success: false,
        error: "username is Required",
        message: "Username field must not be empty",
      });
    }
    if (!email || !email.trim()) {
      return res.status(400).json({
        success: false,
        error: "email is Required",
        message: "Email field must not be empty",
      });
    }
    if (!password) {
      return res.status(400).json({
        success: false,
        error: "password is Required",
        message: "Password field must not be empty",
      });
    }
    if (!confirm_password) {
      return res.status(400).json({
        success: false,
        error: "confirm_password is Required",
        message: "Confirm password field must not be empty",
      });
    }
    if (password !== confirm_password) {
      return res.status(400).json({
        success: false,
        error: "password & confirm_password is not equal",
        message: "Password and Confirm Password do not match",
      });
    }

    const cleanEmail = email.toLowerCase().trim();
    const cleanUsername = username.trim();

    const isUserAlreadyExist = await authModel.findOne({
      $or: [
        { email: new RegExp(`^${cleanEmail.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`, 'i') },
        { username: new RegExp(`^${cleanUsername.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`, 'i') }
      ]
    });

    if (isUserAlreadyExist) {
      return res.status(409).json({
        success: false,
        error: "User Already Exists",
        message: isUserAlreadyExist.email.toLowerCase() === cleanEmail 
          ? "An account with this email already exists. Please login." 
          : "This username is already taken. Please choose another.",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const register = new authModel({
      username: cleanUsername,
      email: cleanEmail,
      password: hashedPassword,
      role: role === 'admin' ? 'admin' : 'user'
    });

    const savedUser = await register.save();
    const userResponse = {
      _id: savedUser._id,
      username: savedUser.username,
      email: savedUser.email,
      role: savedUser.role,
      createdAt: savedUser.createdAt
    };

    console.log(`✅ User registered in MongoDB Atlas: ${cleanUsername} (${cleanEmail})`);

    return res.status(201).json({
      success: true,
      message: "Registered Successfully! Please log in.",
      data: userResponse,
    });
  } catch (err) {
    console.error("Register Error:", err);
    return res.status(500).json({ success: false, error: err.message || "Internal Server Error" });
  }
};

const loginController = async (req, res) => {
  try {
    const { username, email, identifier, password } = req.body;
    const loginIdentifier = (identifier || email || username || '').trim();

    if (!loginIdentifier) {
      return res.status(400).json({
        success: false,
        error: "identifier is Required",
        message: "Please enter your email or username",
      });
    }
    if (!password) {
      return res.status(400).json({
        success: false,
        error: "password is Required",
        message: "Password field must not be empty",
      });
    }

    // Case-insensitive exact match
    const safeRegex = new RegExp(`^${loginIdentifier.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`, 'i');

    const user = await authModel.findOne({
      $or: [
        { email: safeRegex },
        { username: safeRegex }
      ]
    });

    if (!user) {
      // Admin fallback credentials
      if (loginIdentifier.toLowerCase() === 'vaishnavi@gmail.com' && password === '####') {
        return res.status(200).json({
          success: true,
          message: "Admin Login Successfully",
          data: {
            username: "Vaishnavi",
            email: "vaishnavi@gmail.com",
            role: "admin"
          }
        });
      }

      return res.status(404).json({
        success: false,
        error: "User Not Found",
        message: "No user found with this email or username. Please check your spelling or sign up.",
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        error: "Invalid Credentials",
        message: "Incorrect password. Please check your password and try again.",
      });
    }

    const userResponse = {
      _id: user._id,
      username: user.username,
      email: user.email,
      role: user.role || 'user'
    };

    console.log(`✅ User logged in: ${user.username} (${user.email})`);

    return res.status(200).json({
      success: true,
      message: "Login Successfully",
      data: userResponse,
    });
  } catch (err) {
    console.error("Login Error:", err);
    return res.status(500).json({ success: false, error: err.message || "Internal Server Error" });
  }
};

module.exports = { registerController, loginController };

