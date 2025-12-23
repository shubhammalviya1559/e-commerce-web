const User = require("../models/user");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");


const signup = async (req, res) => {
    try {
        const { name, email, password, address } = req.body;
        
        if (!name || !email || !password) {
            return res.status(400)
                .send("please fill all data");
                
        }

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: "User with this email already exists." });
        }
        const user = new User({
            name,
            email,
            password,
        //    address: address || "",
        });

        await user.save();

        res.status(201).json({
            success: true,
            message: "User added successfully",
            user: { name: user.name, email: user.email,},

        });
        console.log("User added successfully : ", newUser.email);

    } catch (error) {
        res.status(500).json({ message: "Error creating user.", error: error.message });
    }
};


//-----------------login page------------------
 
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    
    if (!email || !password) {
      return res.status(400).json({ success: false, message: "Please enter email and password." });
    }

   
    const user = await User.findOne({ email }).select("+password");
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found." });
    }

    // Check if user is inactive
    if (user.status === "inactive") {
      return res.status(403).json({ success: false, message: "Your account is inactive. Please contact admin." });
    }

    // Compare passwords
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: "Incorrect password." });
    }

    // Generate JWT token
    const SECRET = process.env.JWT_SECRET || "userSignup";
    const token = jwt.sign(
      { id: user._id, email: user.email, role: user.role },
      SECRET,
      { expiresIn: "1h" }
    );

    // Send success response
    res.status(200).json({
      success: true,
      message: "Login successful.",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        status: user.status
      },
      token,
    });

    console.log("User logged in:", user.email);

  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ success: false, message: "Server error during login." });
  }
};

module.exports = { signup, login };