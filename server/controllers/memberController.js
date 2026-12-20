
const Member = require("../models/Member");

// Get members belonging to logged-in user
const getMembers = async (req, res) => {
  try {
    const members = await Member.find({
      user: req.user.id
    }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      members
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Create member
const createMember = async (req, res) => {
  try {
    const { name, email, role, department } = req.body;

    if (!name?.trim() || !email?.trim()) {
      return res.status(400).json({
        success: false,
        message: "Name and email are required"
      });
    }

    const existingMember = await Member.findOne({
      email: email.trim().toLowerCase()
    });

    if (existingMember) {
      return res.status(409).json({
        success: false,
        message: "This email is already registered"
      });
    }

    const member = await Member.create({
      user: req.user.id,
      name: name.trim(),
      email: email.trim().toLowerCase(),
      role,
      department
    });

    res.status(201).json({
      success: true,
      member
    });
  } catch (error) {
    const status = error.code === 11000 ? 409 : 400;

    res.status(status).json({
      success: false,
      message:
        status === 409
          ? "This email is already registered"
          : error.message
    });
  }
};

// Update member belonging to logged-in user
const updateMember = async (req, res) => {
  try {
    const { name, email, role, department } = req.body;

    const updates = {};

    if (name !== undefined) updates.name = name.trim();
    if (email !== undefined) {
      updates.email = email.trim().toLowerCase();
    }
    if (role !== undefined) updates.role = role;
    if (department !== undefined) updates.department = department;

    const member = await Member.findOneAndUpdate(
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

    if (!member) {
      return res.status(404).json({
        success: false,
        message: "Member not found"
      });
    }

    res.status(200).json({
      success: true,
      member
    });
  } catch (error) {
    const status = error.code === 11000 ? 409 : 400;

    res.status(status).json({
      success: false,
      message:
        status === 409
          ? "This email is already registered"
          : error.message
    });
  }
};

// Delete member belonging to logged-in user
const deleteMember = async (req, res) => {
  try {
    const member = await Member.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id
    });

    if (!member) {
      return res.status(404).json({
        success: false,
        message: "Member not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Member deleted successfully"
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  getMembers,
  createMember,
  updateMember,
  deleteMember
};
