import { Router } from "express";
import { AuthController } from "./auth.controller";

const router = Router();
router.use("/register",AuthController.registerPatient)
router.use("/login",AuthController.loginUser)
export const AuthRoutes = router;
