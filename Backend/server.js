require("dotenv").config();

const app = require("./app");
const pool = require("./config/DB");

const PORT = process.env.PORT || 8075;

const startServer = async () => {
  try {
    const connection = await pool.getConnection();

    console.log("MySQL DB Connected Successfully");

    connection.release();

    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  } catch (error) {
    console.error("MySQL Connection Failed:", error.message);
  }
};

startServer();
