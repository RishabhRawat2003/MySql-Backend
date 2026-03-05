import { Router } from "express";
import { createProduct, getAllProducts, getSingleProduct, removeProduct, updateProduct } from "../controllers/product.controller.ts";
import { upload } from "../middlewares/multer.ts";


const router = Router();

router.post("/createProduct", upload.fields([{ name: "images", maxCount: 5 }, { name: "videos", maxCount: 5 }]), createProduct);
router.get("/getAll", getAllProducts);
router.get("/getSingle/:id", getSingleProduct);
router.delete("/remove/:id", removeProduct);
router.post("/update/:id", upload.fields([{ name: "images", maxCount: 5 }, { name: "videos", maxCount: 5 }]), updateProduct);


export default router;