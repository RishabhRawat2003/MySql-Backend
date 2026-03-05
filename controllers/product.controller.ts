import type { Request, Response } from "express";
import { uploadOnCloudinary } from "../utils/helper.ts";
import Product from "../models/product.model.ts";
import { Op } from "sequelize";



export const createProduct = async (req: Request, res: Response) => {
    try {
        const { name, description, price, features, specifications, quantity } = req.body
        const files: any = req.files

        if (files.images.length === 0 || files.videos.length === 0) {
            return res.status(400).json({
                success: false,
                message: "Images and Videos is Required"
            })
        }

        let images: string[] = [];
        let videos: string[] = []

        if (files?.images?.length) {
            images = await Promise.all(
                files.images.map(async (file: any) => {
                    const result = await uploadOnCloudinary(file.buffer) as { secure_url: string };
                    return result?.secure_url;
                })
            );
        }

        if (files?.videos?.length) {
            videos = await Promise.all(
                files.videos.map(async (file: any) => {
                    const result = await uploadOnCloudinary(file.buffer) as { secure_url: string };
                    return result?.secure_url;
                })
            );
        }

        const data = {
            name,
            description,
            price,
            images,
            videos,
            quantity,
            features: JSON.parse(features),
            specifications: JSON.parse(specifications)
        }

        const product = await Product.create(data)

        return res.status(201).json({
            success: true,
            data: product,
            message: "Product Created Successfully"
        })

    } catch (error: any) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

export const getAllProducts = async (req: Request, res: Response) => {
    try {

        const page = Number(req.query.page) || 1;
        const limit = Number(req.query.limit) || 10;
        const search = req.query.search as string;

        const offset = (page - 1) * limit;

        const whereCondition: any = {};

        if (search) {
            whereCondition.name = {
                [Op.like]: `%${search}%`
            };
        }

        const { rows: products, count } = await Product.findAndCountAll({
            where: whereCondition,
            limit,
            offset
        });

        return res.status(200).json({
            success: true,
            data: products,
            pagination: {
                total: count,
                page,
                limit,
                totalPages: Math.ceil(count / limit)
            },
            message: "Products Fetched Successfully"
        });

    } catch (error: any) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


export const getSingleProduct = async (req: Request, res: Response) => {
    try {
        const { id } = req.params

        if (!id) {
            return res.status(400).json({
                success: false,
                message: "Id is Required"
            })
        }

        const product = await Product.findOne({
            where: { id },
            attributes: ["id", "name", "description", "price", "quantity", "images", "videos", "features", "specifications", "createdAt", "updatedAt"]
        })

        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product Not Found"
            })
        }

        return res.status(200).json({
            success: true,
            data: product,
            message: "Product Fetched Successfully"
        })

    } catch (error: any) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}


export const removeProduct = async (req: Request, res: Response) => {
    try {
        const { id } = req.params

        if (!id) {
            return res.status(400).json({
                success: false,
                message: "Id is Required"
            })
        }

        await Product.destroy({
            where: { id }
        })

        return res.status(200).json({
            success: true,
            message: "Product Deleted Successfully"
        })
    } catch (error: any) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}


export const updateProduct = async (req: Request, res: Response) => {
    try {
        const { id } = req.params
        const { name, description, price, features, specifications, quantity, existingImages, existingVideos } = req.body
        const files: any = req.files

        let images: string[] = [];
        let videos: string[] = []

        if (files?.images?.length) {
            images = await Promise.all(
                files.images.map(async (file: any) => {
                    const result = await uploadOnCloudinary(file.buffer) as { secure_url: string };
                    return result?.secure_url;
                })
            );
        }

        if (files?.videos?.length) {
            videos = await Promise.all(
                files.videos.map(async (file: any) => {
                    const result = await uploadOnCloudinary(file.buffer) as { secure_url: string };
                    return result?.secure_url;
                })
            );
        }

        let parsedImages = JSON.parse(existingImages)
        let parsedVideos = JSON.parse(existingVideos)

        const data = {
            name,
            description,
            price,
            images: [...parsedImages, ...images],
            videos: [...parsedVideos, ...videos],
            quantity,
            features: JSON.parse(features),
            specifications: JSON.parse(specifications)
        }

        const productExist = await Product.findByPk(Number(id))

        if (!productExist) {
            return res.status(404).json({
                success: false,
                message: "Product Not Found"
            })
        }

        await Product.update(data, {
            where: { id }
        })

        return res.status(200).json({
            success: true,
            message: "Product Updated Successfully"
        })

    } catch (error: any) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}