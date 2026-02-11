import { Router } from "express";
import {
    signupUser,
    signinUser,
    //   getAllUsers,
    //   getUserById,
    //   updateUser,
    //   deleteUser,
} from "../controllers/user.controller.ts";

const router = Router();

router.post("/signup", signupUser);
router.post("/signin", signinUser);
// router.get("/", getAllUsers);
// router.get("/:id", getUserById);
// router.put("/:id", updateUser);
// router.delete("/:id", deleteUser);

export default router;
