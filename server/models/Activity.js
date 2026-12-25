
const mongoose = require("mongoose");

const activitySchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    task: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Task",
      default: null
    },
    action: {
      type: String,
      enum: [
        "created",
        "assigned",
        "reassigned",
        "completed",
        "updated",
        "deleted"
      ],
      required: true
    },
    message: {
      type: String,
      required: true
    },
    memberName: {
      type: String,
      default: ""
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Activity", activitySchema);
