const jwt = require("jsonwebtoken");
const authMiddleware = (req, res, next) => {
  try {
    const token = req.cookies.token;
    if (!token) {
      return res.status(401).json({
        Message: "Authentication Require",
      });
    }
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    console.log("Decoded:", decoded);
    req.user = decoded;
    next();
  } catch (error) {
    console.log("Auth Error", error);
    return res.status(401).json({
      massage: "invalid or token Expaire",
    });
  }
};
module.exports = authMiddleware;
