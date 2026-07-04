import User from "../models/user.model.js";
export const getCurrentUser = async (req, res) => {
    try {

        res.status(200).json({
            success: true,
            user: req.user
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};

export const updateProfile = async (req, res) => {
  try {
    const { role, experience } = req.body;

    // Validation
    if (!["Technical", "HR"].includes(role)) {
      return res.status(400).json({
        success: false,
        message: "Invalid Role",
      });
    }

    if (experience < 0) {
      return res.status(400).json({
        success: false,
        message: "Experience cannot be negative",
      });
    }

    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    user.role = role;
    user.experience = experience;

    await user.save();

    return res.status(200).json({
      success: true,
      message: "Profile Updated Successfully",
      user,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};