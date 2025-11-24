import users from "../models/userModels.js";

// Get all users
export const getUsers = (req, res) => {
  try {
    if (users.length === 0) {
      return res.status(404).json({ message: "No user found" });
    }
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};

// Get user by ID
export const getUsersByid = (req, res) => {
  try {
    const { id } = req.params;
    const user = users.find((b) => b.id === parseInt(id));

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};

// Get user by name
export const getUsersByname = (req, res) => {
  try {
    const { name } = req.params;

    const filteredUsers = users.filter(
      (b) => b.name.toLowerCase() === name.toLowerCase()
    );

    if (filteredUsers.length === 0) {
      return res.status(404).json({ message: "No user found" });
    }

    res.status(200).json(filteredUsers);
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};