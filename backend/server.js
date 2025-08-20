import app from "./app.js";
import db from "./config/db.js";

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await db.getConnection();
    console.log("Connected to MySQL");

    app.locals.db = db;

    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  } catch (error) {
    console.error("Database connection failed:", error);
    process.exit(1); // Arrête le processus si la DB est inaccessible
  }
};

startServer();