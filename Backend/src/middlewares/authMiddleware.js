const jwt = require("jsonwebtoken");

const requireSignIn = (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "No token provided. Unauthorized",
      });
    }

    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET || "userSignup"
    );

    req.user = decoded; // {_id, role, email...}
    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Invalid or expired token",
    });
  }
};


const isAdmin = (req, res, next) => {
  if (req.user?.role !== 1) {
    return res.status(403).json({
      success: false,
      message: "Admin access denied",
    });
  }
  next();
};

module.exports = { requireSignIn, isAdmin };
