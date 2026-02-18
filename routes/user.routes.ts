import { Router } from "express";
import {
    signupUser,
    signinUser,
    getAllUsers,
    getSingleUser,
    updateUser,
} from "../controllers/user.controller.ts";
import { upload } from "../middlewares/multer.ts";

const router = Router();

router.post("/signup", signupUser);
router.post("/signin", signinUser);
router.get("/get-all", getAllUsers);
router.get("/get-single/:id", getSingleUser);
router.post("/update/:id", upload.single("image"), updateUser);


export default router;
