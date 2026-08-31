const authModel = require("../model/authModel");
const bcrypt = require("bcrypt");

const forgetController = async (req, res) => {
  try {
    const { email, password } = req.body;
    
    if (!email || !email.trim()) {
      return res.status(400).json({
        success: false,
        error: "Email is required",
        message: "Email field must not be empty",
      });
    }
    if (!password) {
      return res.status(400).json({
        success: false,
        error: "Password is required",
        message: "Password field must not be empty",
      });
    }

    const cleanEmail = email.toLowerCase().trim();
    const user = await authModel.findOne({ email: cleanEmail });
    if (!user) {
      return res.status(404).json({
        success: false,
        error: "User Not Found",
        message: "No user found with the provided email address",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    user.password = hashedPassword;
    await user.save();

    return res.status(200).json({
      success: true,
      message: "Password updated successfully! Please login with your new password.",
    });
  } catch (err) {
    console.error("Forgot Password Error:", err);
    return res.status(500).json({ success: false, error: err.message || "Internal Server Error" });
  }
};

module.exports = { forgetController };

