
require("dotenv").config();

const mongoose = require("mongoose");
const Task = require("./models/Task");
const User = require("./models/User");

const USER_ID = "6b27807c7e6c6f1a8307e170";

async function migrateOldTasks() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected");

    const user = await User.findById(USER_ID);

    if (!user) {
      throw new Error("User not found. Migration stopped.");
    }

    const filter = {
      $or: [
        { user: { $exists: false } },
        { user: null }
      ]
    };

    const oldTasksCount = await Task.countDocuments(filter);

    console.log("Old tasks found:", oldTasksCount);

    if (oldTasksCount === 0) {
      console.log("No old tasks to migrate.");
      return;
    }

    const result = await Task.updateMany(filter, {
      $set: { user: user._id }
    });

    console.log("Migration completed!");
    console.log("Tasks updated:", result.modifiedCount);

    const remaining = await Task.countDocuments(filter);
    console.log("Tasks still without user:", remaining);

  } catch (error) {
    console.error("Migration error:", error.message);
  } finally {
    await mongoose.disconnect();
    console.log("MongoDB disconnected");
  }
}

migrateOldTasks();
