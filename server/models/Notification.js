
const mongoose = require("mongoose");

const notificationSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    title: {
      type: String,
      required: true
    },

    message: {
      type: String,
      required: true
    },

    type: {
      type: String,
      enum: ["deadline", "assignment", "general"],
      default: "general"
    },

    task: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Task",
      default: null
    },

    reminderKey: {
      type: String,
      default: null
    },

    isRead: {
      type: Boolean,
      default: false
    },

    emailSent: {
      type: Boolean,
      default: false
    },

    emailSentAt: {
      type: Date,
      default: null
    }
  },
  { timestamps: true }
);

notificationSchema.index(
  { user: 1, reminderKey: 1 },
  {
    unique: true,
    partialFilterExpression: {
      reminderKey: { $type: "string" }
    }
  }
);

module.exports = mongoose.model("Notification", notificationSchema);
