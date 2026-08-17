const jwt = require("jsonwebtoken");
const User = require("../models/User");

/**
 * Middleware to authenticate requests using Bearer JWT
 */
const protect = async (req, res, next) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
    try {
      token = req.headers.authorization.split(" ")[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET || "soovarna_super_secure_jwt_secret_key_2026_luxury_atelier");

      // Attach user object or fallback admin if user collection is running in memory fallback
      if (decoded.id === "admin_mock_id" || decoded.email === process.env.ADMIN_EMAIL) {
        req.user = {
          _id: "admin_mock_id",
          name: "Soovarna Atelier Director",
          email: decoded.email || process.env.ADMIN_EMAIL || "admin@soovarnajewels.com",
          role: "admin",
        };
        return next();
      }

      req.user = await User.findById(decoded.id).select("-password");
      if (!req.user) {
        return res.status(401).json({ success: false, message: "User account no longer exists." });
      }

      next();
    } catch (error) {
      console.error("Auth Middleware Error:", error.message);
      return res.status(401).json({ success: false, message: "Not authorized, token failed." });
    }
  }

  if (!token) {
    return res.status(401).json({ success: false, message: "Not authorized, no bearer token provided." });
  }
};

/**
 * Middleware to restrict access to Admin role only
 */
const requireAdmin = (req, res, next) => {
  if (req.user && (req.user.role === "admin" || req.user.email === process.env.ADMIN_EMAIL)) {
    next();
  } else {
    res.status(403).json({ success: false, message: "Forbidden: Atelier Admin privileges required." });
  }
};

module.exports = {
  protect,
  requireAdmin,
};
