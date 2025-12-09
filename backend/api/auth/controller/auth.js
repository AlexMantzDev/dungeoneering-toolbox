import User from "../models/User.js";
import generateToken from "../../../utils/generateToken.js";
import dotenv from "dotenv";
import jwt from "jsonwebtoken";

dotenv.config();

const JWT_SECRET = process.env.JWT_SECRET;

/**
 * Creates a new admin user.
 * @param {*} req Request object
 * @param {*} res Response object
 * @returns Response with success or error message
 */
export const registerAdmin = async (req, res) => {
  try {
    const { username, email, password } = req.body;
    const existingUser = await User.findOne({ username });
    if (existingUser) {
      return res.status(400).json({ message: "Username already exists" });
    }
    const newAdmin = new User({ username, email, password, role: "admin" });
    const savedAdmin = await newAdmin.save();
    res.status(201).json({
      message: "Admin registered successfully",
      userId: savedAdmin._id,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

/**
 * Creates a new regular user.
 * @param {*} req Request object
 * @param {*} res Response object
 * @returns Response with success or error message
 */
export const registerUser = async (req, res) => {
  try {
    const { username, email, password } = req.body;
    const existingUser = await User.findOne({ username });
    if (existingUser) {
      return res.status(400).json({ message: "Username already exists" });
    }
    const newUser = new User({ username, email, password, role: "user" });
    const savedUser = await newUser.save();
    res
      .status(201)
      .json({ message: "User registered successfully", userId: savedUser._id });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

/**
 * Logs in a user and sets a JWT token in cookies.
 * @param {*} req Request object
 * @param {*} res Response object
 * @returns Response with success or error message
 */
export const loginUser = async (req, res) => {
  try {
    const { username, password } = req.body;
    const user = await User.findOne({ username });
    if (!user) {
      return res.status(400).json({ message: "Invalid login credentials" });
    }
    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid login credentials" });
    }
    const token = generateToken(
      { userId: user._id, role: user.role },
      JWT_SECRET
    );
    res.cookie("token", token, {
      httpOnly: true,
      secure: true,
      sameSite: "Strict",
    });
    res.status(200).json({ message: "Login successful", userId: user._id });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

/**
 * Logs out a user by clearing the JWT token cookie.
 * @param {*} req Request object
 * @param {*} res Response object
 * @returns Response with success or error message
 */
export const logoutUser = (req, res) => {
  try {
    const token = req.cookies.token;
    if (!token) {
      return res.status(400).json({ message: "No token found" });
    }
    res.clearCookie("token");
    res.status(200).json({ message: "Logout successful" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

/**
 * Retrieves information about the currently authenticated user.
 * @param {*} req Request object
 * @param {*} res Response object
 * @returns Response with user information or error message
 */
export const whoAmI = async (req, res) => {
  try {
    const token = req.cookies.token;
    if (!token) {
      return res.status(401).json({ message: "Unauthorized" });
    }
    const { userId } = jwt.verify(token, JWT_SECRET);
    const user = await User.findById(userId).select("-password");
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    res.status(200).json({ user });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
