const Activity = require("../models/Activity");
const mongoose = require("mongoose");
const Task = require("../models/Task");
const Member = require("../models/Member");
const Notification = require("../models/Notification");
const sendEmail = require("../utils/sendEmail");

const validateAssignee = async (assignedTo, userId) => {
  if (!assignedTo) return true;

  if (!mongoose.Types.ObjectId.isValid(assignedTo)) {
    return false;
  }

  const member = await Member.findOne({
    _id: assignedTo,
    user: userId
  });

  return Boolean(member);
};
const logActivity = async (user, task, action, message, memberName = "") => {
  try {
    await Activity.create({
      user,
      task: task?._id || null,
      action,
      message,
      memberName
    });
  } catch (error) {
    console.error("Activity log error:", error.message);
  }
};

// Create assignment notification and send email once
const notifyAssignee = async (task, member) => {
  if (!member) return;

  const reminderKey =
    `assignment-${task._id}-${member._id}-${task.updatedAt.getTime()}`;

  const result = await Notification.updateOne(
    {
      user: task.user,
      reminderKey
    },
    {
      $setOnInsert: {
        user: task.user,
        title: "New Task Assigned",
        message: `Task "${task.title}" has been assigned to ${member.name}.`,
        type: "assignment",
        task: task._id,
        reminderKey,
        isRead: false
      }
    },
    { upsert: true }
  );

  if (result.upsertedCount === 1) {
    try {
      await sendEmail({
        email: member.email,
        subject: `New Task Assigned: ${task.title}`,
        message: `Hi ${member.name},\n\nYou have been assigned a new task: ${task.title}.\n\nDescription: ${task.description || "No description"}\nPriority: ${task.priority}\n\nPlease check with your TaskForge team.`
      });

      await Notification.updateOne(
        { user: task.user, reminderKey },
        { $set: { emailSent: true, emailSentAt: new Date() } }
      );
    } catch (error) {
      console.error("Assignment email failed:", error.message);
    }
  }
};

const getTasks = async (req, res) => {
  try {
    const tasks = await Task.find({
      user: req.user.id
    }).sort({ createdAt: -1 });

    res.status(200).json({ success: true, tasks });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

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

    if (assignedTo) {
      const member = await Member.findOne({
        _id: assignedTo,
        user: req.user.id
      });

      await notifyAssignee(task, member);
    }
    await logActivity(
  req.user.id,
  task,
  "created",
  `Created task "${task.title}"`
);

    res.status(201).json({ success: true, task });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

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

    const existingTask = await Task.findOne({
      _id: req.params.id,
      user: req.user.id
    });

    if (!existingTask) {
      return res.status(404).json({
        success: false,
        message: "Task not found"
      });
    }
    const wasDone = existingTask.done;
const oldAssignee = existingTask.assignedTo;

    const assignmentChanged =
      Object.prototype.hasOwnProperty.call(updates, "assignedTo") &&
      updates.assignedTo !== existingTask.assignedTo;

    Object.assign(existingTask, updates);
    await existingTask.save();
    if (assignmentChanged && existingTask.assignedTo) {
  const member = await Member.findOne({
    _id: existingTask.assignedTo,
    user: req.user.id
  });

  await logActivity(
    req.user.id,
    existingTask,
    oldAssignee ? "reassigned" : "assigned",
    `${oldAssignee ? "Reassigned" : "Assigned"} task "${existingTask.title}" to ${member?.name || "a team member"}`,
    member?.name || ""
  );
}

if (!wasDone && existingTask.done) {
  await logActivity(
    req.user.id,
    existingTask,
    "completed",
    `Completed task "${existingTask.title}"`
  );
}

if (!assignmentChanged && wasDone === existingTask.done) {
  await logActivity(
    req.user.id,
    existingTask,
    "updated",
    `Updated task "${existingTask.title}"`
  );
}

    if (assignmentChanged && existingTask.assignedTo) {
      const member = await Member.findOne({
        _id: existingTask.assignedTo,
        user: req.user.id
      });

      await notifyAssignee(existingTask, member);
    }

    res.status(200).json({
      success: true,
      task: existingTask
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};


const deleteTask = async (req, res) => {
  try {
    const task = await Task.findOne({
      _id: req.params.id,
      user: req.user.id
    });

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found"
      });
    }

    await logActivity(
      req.user.id,
      task,
      "deleted",
      `Deleted task "${task.title}"`
    );

    await Task.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id
    });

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

