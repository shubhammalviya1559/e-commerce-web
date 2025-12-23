const User = require("../models/user");

// Get all users
const getAllUsers = async (req, res) => {
    try {
        // Use lean() to get plain JavaScript objects
        const users = await User.find({}).select("-password").sort({ createdAt: -1 }).lean();

        // Ensure isActive is consistent with status if isActive is missing in DB
        const formattedUsers = users.map(user => ({
            ...user,
            isActive: user.isActive !== undefined ? user.isActive : (user.status === 'active')
        }));

        res.status(200).json(formattedUsers);
    } catch (error) {
        console.error("Error fetching users:", error);
        res.status(500).json({ message: "Server Error fetching users" });
    }
};

// Update user status
  const updateUserStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const userId = req.params.id;

    console.log("Frontend status:", status);

    if (!["active", "inactive"].includes(status)) {
      return res.status(400).json({ success: false, message: "Invalid status value" });
    }

    const user = await User.findByIdAndUpdate(
      userId,
      { status },
      { new: true, runValidators: true }
    );

    console.log("Updated user:", user);

    if (!user) return res.status(404).json({ success: false, message: "User not found" });

    res.status(200).json({ success: true, message: "User status updated", user });
  } catch (err) {
    console.error("Error updating status:", err);
    res.status(500).json({ success: false, message: "Failed to update status" });
  }
};


const deleteUser = async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);

    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    res.status(200).json({
      success: true,
      message: "User deleted successfully",
    });
  } catch (error) {
    res.status(500).json({ success: false, message: "Failed to delete user" });
  }
};

module.exports = {
    getAllUsers,
    updateUserStatus,
    deleteUser
};
