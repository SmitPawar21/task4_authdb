import express from "express";
import { getAllUsers, getMe, login, register } from "../controller/AuthController.js";

const router = express.Router();

router.get('/all', getAllUsers);
router.get('/me', getMe);
router.post('/login', login);
router.post('/register', register);

export default router;