import * as db from "../db.js";

// Get all todos
export const getAllTodos = (req, res) => {
  try {
    const todos = db.getAllTodos();
    res.status(200).json({
      success: true,
      data: todos,
      message: "Todos retrieved successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error retrieving todos",
      error: error.message,
    });
  }
};

// Get todo by id
export const getTodoById = (req, res) => {
  try {
    const { id } = req.params;
    const todo = db.getTodoById(id);

    if (!todo) {
      return res.status(404).json({
        success: false,
        message: "Todo not found",
      });
    }

    res.status(200).json({
      success: true,
      data: todo,
      message: "Todo retrieved successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error retrieving todo",
      error: error.message,
    });
  }
};

// Create a new todo
export const createTodo = (req, res) => {
  try {
    const { title, description } = req.body;

    if (!title || typeof title !== "string" || title.trim() === "") {
      return res.status(400).json({
        success: false,
        message: "Title is required and must be a non-empty string",
      });
    }

    const newTodo = db.createTodo(title, description || "");

    res.status(201).json({
      success: true,
      data: newTodo,
      message: "Todo created successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error creating todo",
      error: error.message,
    });
  }
};

// Update todo
export const updateTodo = (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const updatedTodo = db.updateTodo(id, updates);

    if (!updatedTodo) {
      return res.status(404).json({
        success: false,
        message: "Todo not found",
      });
    }

    res.status(200).json({
      success: true,
      data: updatedTodo,
      message: "Todo updated successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error updating todo",
      error: error.message,
    });
  }
};

// Delete todo
export const deleteTodo = (req, res) => {
  try {
    const { id } = req.params;

    const deletedTodo = db.deleteTodo(id);

    if (!deletedTodo) {
      return res.status(404).json({
        success: false,
        message: "Todo not found",
      });
    }

    res.status(200).json({
      success: true,
      data: deletedTodo,
      message: "Todo deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error deleting todo",
      error: error.message,
    });
  }
};

// Toggle todo completion
export const toggleTodo = (req, res) => {
  try {
    const { id } = req.params;

    const toggledTodo = db.toggleTodo(id);

    if (!toggledTodo) {
      return res.status(404).json({
        success: false,
        message: "Todo not found",
      });
    }

    res.status(200).json({
      success: true,
      data: toggledTodo,
      message: "Todo toggled successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error toggling todo",
      error: error.message,
    });
  }
};
