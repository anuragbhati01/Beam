import express from "express";
import {login, logout, register} from "../controllers/auth.controller.js";
import {protectedRoute} from "../middleware/auth.middleware.js";

const router = express.Router();

router.post('/login', login);
router.post('/register', register);
router.post('logout', logout);
// router.post('/add_to_activity', protectedRoute);
// router.get('/get_all_activity', protectedRoute);

export default router;