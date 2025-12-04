import express from "express";

import { deleteUser, forgotPassword, getUserById, getUsers, loginUser, registerUser, resetPassword, updateUser } from "../controller/userController.js";
import { validateRequest } from "../Middleware/validateRequest.js";
import { 
  registerValidation,
  loginValidation,
  updateValidation,
  forgotValidation,
  resetValidation
} from "../Middleware/authMiddleware.js";





const router = express.Router();

router.post("/register", validateRequest(registerValidation), registerUser);
router.post("/login", validateRequest(loginValidation), loginUser);

router.get("/users", getUsers);
router.get("/users/:id", getUserById);

router.put("/users/update/:id", validateRequest(updateValidation), updateUser);
router.delete("/users/delete/:id", deleteUser);

router.post("/forgot-password", validateRequest(forgotValidation), forgotPassword);
router.post("/reset-password/:token",  validateRequest(resetValidation),   resetPassword);

export default router;