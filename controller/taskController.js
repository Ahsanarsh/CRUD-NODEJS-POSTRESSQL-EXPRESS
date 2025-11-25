import pool from "../database/setup.js";

const createTask = async (req, res) => {
  const { title, description, createdBy } = req.body;
  if (!title || !description || !createdBy) {
    res.status(400).send("Please provide title, description, and createdBy");
    return;
  }
  try {
    const newItem = await pool.query(
      "INSERT INTO tasks (title, description, createdBy) VALUES ($1, $2, $3) RETURNING *",
      [title, description, createdBy]
    );
    res.json(newItem.rows[0]);
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server Error");
  }
};
const getAllTasks = async (req, res) => {
  try {
    const allItems = await pool.query("SELECT * FROM tasks");
    res.status(200).json(allItems.rows);
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server Error");
  }
};
const getTaskById = async (req, res) => {
  const { id } = req.params;
  try {
    const item = await pool.query("SELECT * FROM tasks WHERE id = $1", [id]);
    if (item.rows.length === 0) {
      return res.status(404).send("Task not found");
    }
    res.status(200).json(item.rows[0]);
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server Error");
  }
};
const updateTask = async (req, res) => {
  const { id } = req.params;
  const { title, description, createdBy } = req.body;
  try {
    const updatedItem = await pool.query(
      "UPDATE tasks SET title = $1, description = $2, createdBy = $3 WHERE id = $4 RETURNING *",
      [title, description, createdBy, id]
    );
    if (updatedItem.rows.length === 0) {
      return res.status(404).send("Task not found");
    }
    res.status(200).json(updatedItem.rows[0]);
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server Error");
  }
};
const deleteTask = async (req, res) => {
  const { id } = req.params;
  try {
    const deletedItem = await pool.query(
      "DELETE FROM tasks WHERE id = $1 RETURNING *",
      [id]
    );
    if (deletedItem.rows.length === 0) {
      return res.status(404).send("Task not found");
    }
    res.status(200).send("Task deleted successfully");
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server Error");
  }
};
export { createTask, getAllTasks, getTaskById, updateTask, deleteTask };
