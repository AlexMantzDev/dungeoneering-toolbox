import express from "express";
import {
  registerAdmin,
  registerUser,
  loginUser,
  logoutUser,
  whoAmI,
} from "../controller/auth.js";
import authorizeAdmin from "../../../middleware/authorizeAdmin.js";
import authenticateUser from "../../../middleware/authenticateUser.js";

const router = express.Router();

router.post("/admin/register", authenticateUser, authorizeAdmin, registerAdmin);
router.post("/register", registerUser);
router.post("/login", loginUser);
router.post("/logout", logoutUser);
router.post("/whoami", whoAmI);

export default router;
