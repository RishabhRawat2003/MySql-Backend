import { Router } from "express";
import { createOrder, getAllOrders, getSingleOrder, updateOrderStatus } from "../controllers/order.controller.ts";


const router = Router()


router.post('/createOrder', createOrder)
router.get('/getAllOrder', getAllOrders)
router.get('/getSingleOrder/:id', getSingleOrder)
router.post('/updateOrder/:id', updateOrderStatus)

export default router