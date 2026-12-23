
const Notification = require("../models/Notification");
const Task = require("../models/Task");

// Get notifications and generate upcoming deadline reminders
const getNotifications = async (req, res) => {
  try {
    const now = new Date();
    const threeDaysLater = new Date();
    threeDaysLater.setDate(threeDaysLater.getDate() + 3);

    const tasks = await Task.find({
      user: req.user.id,
      done: false,
      dueDate: {
        $gte: now,
        $lte: threeDaysLater
      }
    });

    for (const task of tasks) {
      const due = new Date(task.dueDate);
      const reminderKey = `deadline-${task._id}-${due.toISOString()}`;

      await Notification.updateOne(
        {
          user: req.user.id,
          reminderKey
        },
        {
          $setOnInsert: {
            user: req.user.id,
            title: "Upcoming Task Deadline",
            message: `"${task.title}" is due on ${due.toLocaleDateString()}.`,
            type: "deadline",
            task: task._id,
            reminderKey
          }
        },
        { upsert: true }
      );
    }

    const notifications = await Notification.find({
      user: req.user.id
    })
      .populate("task", "title")
      .sort({ createdAt: -1 });

    const unreadCount = await Notification.countDocuments({
      user: req.user.id,
      isRead: false
    });

    res.status(200).json({
      success: true,
      notifications,
      unreadCount
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Mark one notification as read
const markAsRead = async (req, res) => {
  try {
    const notification = await Notification.findOneAndUpdate(
      {
        _id: req.params.id,
        user: req.user.id
      },
      { isRead: true },
      { new: true }
    );

    if (!notification) {
      return res.status(404).json({
        success: false,
        message: "Notification not found"
      });
    }

    res.json({
      success: true,
      notification
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Mark all as read
const markAllAsRead = async (req, res) => {
  try {
    await Notification.updateMany(
      {
        user: req.user.id,
        isRead: false
      },
      { isRead: true }
    );

    res.json({
      success: true,
      message: "All notifications marked as read"
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Delete one notification
const deleteNotification = async (req, res) => {
  try {
    const notification = await Notification.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id
    });

    if (!notification) {
      return res.status(404).json({
        success: false,
        message: "Notification not found"
      });
    }

    res.json({
      success: true,
      message: "Notification deleted"
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  getNotifications,
  markAsRead,
  markAllAsRead,
  deleteNotification
};
