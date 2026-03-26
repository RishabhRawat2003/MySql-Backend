import { Router } from "express";
import { clearCart, createOrUpdateCart, getCartByUser, removeItemFromCart, updateCartItemQuantity } from "../controllers/cart.controller.ts";

const router = Router();

router.post("/createOrUpdateCart", createOrUpdateCart)
router.get("/getCartByUser/:id", getCartByUser)
router.delete("/clearCart/:id", clearCart)
router.delete("/removeItemFromCart/:itemId", removeItemFromCart)
router.put("/updateCartItem/:itemId", updateCartItemQuantity)

export default router