import pool from "../database/setup.js";

export const checkTasksTable = async (req, res, next) => {
  try {
    const query = `
      CREATE TABLE IF NOT EXISTS tasks (
        id SERIAL PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        description TEXT,
        createdBy VARCHAR(255),
        created_at TIMESTAMPTZ DEFAULT NOW()
      );
    `;

    await pool.query(query);

    console.log("✅ tasks table checked/created");
    next();
  } catch (error) {
    console.error("❌ Error creating tasks table:", error);
    return res.status(500).json({ message: "Database error", error });
  }
};
