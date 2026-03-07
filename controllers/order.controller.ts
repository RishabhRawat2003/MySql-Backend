import type { Request, Response } from "express";
import { sequelize } from "../config/db.ts";
import Order from "../models/order.model.ts";
import OrderItem from "../models/orderItems.model.ts";
import Product from "../models/product.model.ts";
import { ORDER_STATUS, type OrderStatus } from "../utils/enum.ts";


export const createOrder = async (req: Request, res: Response) => {
    const transaction = await sequelize.transaction();

    try {
        const { userId, totalAmount, items } = req.body;

        // Basic validation
        if (!userId || !totalAmount || !Array.isArray(items) || items.length === 0) {
            await transaction.rollback();
            return res.status(400).json({
                success: false,
                message: "Invalid order data"
            });
        }

        // Get last order for order number
        const lastOrder = await Order.findOne({
            order: [["id", "DESC"]],
            transaction
        });

        const ordNum = lastOrder ? lastOrder.ordNum + 1 : 100;

        // Create Order
        const order = await Order.create(
            {
                ordNum,
                userId,
                totalAmount
            },
            { transaction }
        );

        // Process Order Items
        for (const item of items) {

            const product = await Product.findByPk(item.productId, { transaction });

            if (!product) {
                throw new Error(`Product not found: ${item.productId}`);
            }

            if (product.quantity < item.quantity) {
                throw new Error(`Insufficient stock for product ${item.productId}`);
            }

            await OrderItem.create(
                {
                    orderId: order.id,
                    productId: item.productId,
                    quantity: item.quantity
                },
                { transaction }
            );

            await Product.decrement("quantity", {
                by: item.quantity,
                where: { id: item.productId },
                transaction
            });
        }

        await transaction.commit();

        return res.status(201).json({
            success: true,
            message: "Order Created Successfully",
            order: order
        });

    } catch (error: any) {

        await transaction.rollback();

        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


export const getAllOrders = async (req: Request, res: Response) => {
    try {
        const { page = 1, limit = 20 } = req.query;

        const { rows: orders, count } = await Order.findAndCountAll({
            limit: Number(limit),
            offset: (Number(page) - 1) * Number(limit),
            distinct: true,
            include: [
                {
                    model: OrderItem,
                    as: 'items',
                    attributes: ["id", "orderId", "productId", "quantity", "createdAt", "updatedAt"],
                    include: [
                        {
                            model: Product,
                            as: "product",
                            attributes: ["id", "name", "images", "price", "quantity", "description"]
                        }
                    ]
                }
            ]
        });

        return res.status(200).json({
            success: true,
            data: orders || [],
            pagination: {
                total: count,
                page: Number(page),
                limit: Number(limit),
                totalPages: Math.ceil(count / Number(limit))
            }
        });
    } catch (error: any) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

export const getSingleOrder = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;

        const order = await Order.findByPk(Number(id), {
            attributes: ["id", "ordNum", "status", "userId", "totalAmount", "createdAt", "updatedAt"],
            include: [
                {
                    model: OrderItem,
                    as: 'items',
                    attributes: ["id", "orderId", "productId", "quantity", "createdAt", "updatedAt"],
                    include: [
                        {
                            model: Product,
                            as: "product",
                            attributes: ["id", "name", "images", "price", "quantity", "description"]
                        }
                    ]
                }
            ]
        });

        if (!order) {
            return res.status(404).json({
                success: false,
                message: "Order Not Found"
            })
        }


        return res.status(200).json({
            success: true,
            data: order
        })

    } catch (error: any) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

export const updateOrderStatus = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        if (!status) {
            return res.status(400).json({
                success: false,
                message: "Status is Required"
            })
        }

        if (!Object.values(ORDER_STATUS).includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid Order Status"
            });
        }

        const order = await Order.findByPk(Number(id));

        if (!order) {
            return res.status(404).json({
                success: false,
                message: "Order Not Found"
            })
        }

        const updateOrder = await Order.update(
            {
                status
            },
            {
                where: { id }
            },
        )

        return res.status(200).json({
            success: true,
            message: "Order Status Updated Successfully"
        })

    } catch (error: any) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}
