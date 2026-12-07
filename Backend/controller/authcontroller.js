require("dotenv").config();

const db = require("../config/DB");
const jwt = require("jsonwebtoken");

const JWT_SECRET = process.env.JWT_SECRET;

const logIn = async (req, res) => {
  const { user_name, password } = req.body;

  if (!user_name || !password) {
    return res.status(400).json({
      message: "Fill all fields",
    });
  }

  try {
    const [rows] = await db.execute(
      "SELECT * FROM user_table WHERE user_name = ?",
      [user_name],
    );

    if (rows.length === 0) {
      return res.status(401).json({
        message: "Invalid username",
      });
    }

    const user = rows[0];

    console.log(user);

    if (user.password !== password) {
      return res.status(401).json({
        message: "Invalid password",
      });
    }

    const token = jwt.sign(
      {
        id: user.id,
        role: user.role,
        userName: user.user_name,
      },
      JWT_SECRET,
      {
        expiresIn: "1h",
      },
    );

    res.cookie("token", token, {
      httpOnly: true,
      sameSite: "lax",
      secure: false,
      maxAge: 60 * 60 * 1000,
    });

    return res.status(200).json({
      success: true,
      user: {
        id: user.id,
        user_name: user.user_name,
        role: user.role,
      },
    });
  } catch (err) {
    console.error("Login error:", err);

    return res.status(500).json({
      error: err.message,
    });
  }
};

const logOut = async (req, res) => {
  res.clearCookie("token", {
    httpOnly: true,
    sameSite: "lax",
    secure: false,
  });

  return res.json({
    success: true,
    message: "Logged out successfully",
  });
};
const checkAuth = (req, res) => {
  return res.status(200).json({
    isAuthenticated: true,
    user: req.user,
  });
};
module.exports = {
  logIn,
  logOut,
  checkAuth,
};
