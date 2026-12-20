
const mongoose = require("mongoose");
const Task = require("../models/Task");
const Member = require("../models/Member");

// Validate that the member belongs to the logged-in user
const validateAssignee = async (assignedTo, userId) => {
  // Empty value means task is unassigned
  if (!assignedTo) {
    return true;
  }

  if (!mongoose.Types.ObjectId.isValid(assignedTo)) {
    return false;
  }

  const member = await Member.findOne({
    _id: assignedTo,
    user: userId
  });

  return Boolean(member);
};

// Get only logged-in user's tasks
const getTasks = async (req, res) => {
  try {
    const tasks = await Task.find({
      user: req.user.id
    }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      tasks
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Create task
const createTask = async (req, res) => {
  try {
    const {
      title,
      description,
      category,
      priority,
      dueDate,
      done,
      assignedTo
    } = req.body;

    const isValidAssignee = await validateAssignee(
      assignedTo,
      req.user.id
    );

    if (!isValidAssignee) {
      return res.status(400).json({
        success: false,
        message: "Invalid team member. Please select your own team member."
      });
    }

    const task = await Task.create({
      title,
      description,
      category,
      priority,
      dueDate,
      done,
      assignedTo: assignedTo || "",
      user: req.user.id
    });

    res.status(201).json({
      success: true,
      task
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// Update task
const updateTask = async (req, res) => {
  try {
    const allowedFields = [
      "title",
      "description",
      "category",
      "priority",
      "dueDate",
      "done",
      "assignedTo"
    ];

    const updates = {};

    allowedFields.forEach((field) => {
      if (Object.prototype.hasOwnProperty.call(req.body, field)) {
        updates[field] = req.body[field];
      }
    });

    // Validate assignee only when assignedTo is being updated
    if (Object.prototype.hasOwnProperty.call(updates, "assignedTo")) {
      const isValidAssignee = await validateAssignee(
        updates.assignedTo,
        req.user.id
      );

      if (!isValidAssignee) {
        return res.status(400).json({
          success: false,
          message: "Invalid team member. Please select your own team member."
        });
      }

      updates.assignedTo = updates.assignedTo || "";
    }

    const task = await Task.findOneAndUpdate(
      {
        _id: req.params.id,
        user: req.user.id
      },
      { $set: updates },
      {
        new: true,
        runValidators: true
      }
    );

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found"
      });
    }

    res.status(200).json({
      success: true,
      task
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// Delete task
const deleteTask = async (req, res) => {
  try {
    const task = await Task.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id
    });

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Task deleted successfully"
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  getTasks,
  createTask,
  updateTask,
  deleteTask
};
