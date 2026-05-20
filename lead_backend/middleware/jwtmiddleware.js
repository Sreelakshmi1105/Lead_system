const jwt = require("jsonwebtoken");

const verifyToken = (req, res, next) => {
  try {
    // FIX: use lowercase 'authorization'
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      return res.status(401).json({
        message: "Authorization error: jwt must be provided",
      });
    }

    // Format: Bearer token
    const token = authHeader.split(" ")[1];

    if (!token) {
      return res.status(401).json({
        message: "Authorization error: jwt must be provided",
      });
    }

    //  Make sure this matches login secret
    const decoded = jwt.verify(token, process.env.jwtKey);

    req.user = decoded;
    next();

  } catch (err) {
    console.error("JWT Error:", err.message);
    return res.status(403).json({
      message: "Invalid token",
    });
  }
};

module.exports = verifyToken;