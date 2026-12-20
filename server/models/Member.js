
const mongoose = require("mongoose");

const memberSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    name: {
      type: String,
      required: true,
      trim: true
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },
    role: {
      type: String,
      enum: ["Admin", "Developer", "Designer", "Manager"],
      default: "Developer"
    },
    department: {
      type: String,
      enum: [
        "Management",
        "Development",
        "Design",
        "Marketing",
        "Operations"
      ],
      default: "Development"
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Member", memberSchema);
