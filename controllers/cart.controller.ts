import type { Request, Response } from "express";
import Cart from "../models/cart.model.ts";
import CartItems from "../models/cartItems.model.ts";
import Product from "../models/product.model.ts";
import User from "../models/user.model.ts";

export const createOrUpdateCart = async (req: Request, res: Response) => {
    try {
        const { userId, item } = req.body;

        let cart = await Cart.findOne({ where: { userId } });

        if (!cart) {
            cart = await Cart.create({ userId });
        }

        const product = await Product.findByPk(item.productId);

        if (!product) {
            return res.status(404).json({ success: false, message: "Product Not Found" });
        }

        if (product.quantity < item.quantity) {
            return res.status(400).json({ success: false, message: "Insufficient Stock" });
        }

        const existingItem = await CartItems.findOne({
            where: {
                cartId: cart.id || cart.dataValues.id,
                productId: item.productId
            }
        });

        if (existingItem) {
            await CartItems.increment("quantity", {
                by: Number(item.quantity),
                where: {
                    cartId: cart.id || cart.dataValues.id,
                    productId: item.productId
                }
            })
        } else {
            await CartItems.create({
                cartId: cart.id || cart.dataValues.id,
                productId: item.productId,
                quantity: item.quantity
            });
        }

        return res.status(200).json({
            success: true,
            message: "Cart Updated Successfully"
        });

    } catch (error: any) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

export const getCartByUser = async (req: Request, res: Response) => {
    try {
        const { id } = req.params

        const cart = await Cart.findOne(
            {
                where: { userId: id },
                include: [
                    {
                        model: CartItems,
                        as: "items",
                        attributes: ["id", "cartId", "productId", "quantity"],
                        include: [
                            {
                                model: Product,
                                as: "product",
                                attributes: ["id", "name", "images", "price", "quantity"]
                            }
                        ]
                    },
                    {
                        model: User,
                        as: "user",
                        attributes: ["id", "name"]
                    }
                ]
            }
        )

        if (!cart) {
            return res.status(404).json({ success: false, message: "Cart Not Found" })
        }

        return res.status(200).json({
            success: true,
            data: cart,
            message: "Cart Fetched Successfully"
        })

    } catch (error: any) {
        return res.status(500).json({ success: false, message: error.message })
    }
}

export const clearCart = async (req: Request, res: Response) => {
    try {
        const { id } = req.params

        await CartItems.destroy({ where: { cartId: id } })

        return res.status(200).json({
            success: true,
            message: "Cart Cleared Successfully"
        })

    } catch (error: any) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

export const removeItemFromCart = async (req: Request, res: Response) => {
    try {
        const { itemId } = req.params

        await CartItems.destroy({ where: { id: itemId } })

        return res.status(200).json({
            success: true,
            message: "Item Removed From Cart Successfully"
        })

    } catch (error: any) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

export const updateCartItemQuantity = async (req: Request, res: Response) => {
    try {
        const { itemId } = req.params
        const { quantity } = req.body

        if (quantity <= 0) {
            await CartItems.destroy({ where: { id: itemId } })
        } else {
            await CartItems.update({ quantity }, { where: { id: itemId } })
        }

        return res.status(200).json({
            success: true,
            message: "Cart Item Quantity Updated Successfully"
        })

    } catch (error: any) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}