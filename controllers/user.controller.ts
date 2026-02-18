import type { Request, Response } from "express";
import User from "../models/user.model.ts";
import { generateToken, uploadOnCloudinary } from "../utils/helper.ts";
import bcrypt from "bcryptjs";

export const signupUser = async (req: Request, res: Response) => {
    try {
        const { name, email, password } = req.body

        const ifExists = await User.findOne({
            where: { email }
        })

        if (ifExists) {
            return res.status(400).json({
                success: false,
                message: "Email Already Exists"
            })
        }

        if (!name || !email || !password) {
            return res.status(400).json({
                success: false,
                message: "All fields are required",
            });
        }

        let hashedPassword = await bcrypt.hash(password, 10);

        const user = await User.create({
            name,
            email,
            password: hashedPassword
        });

        const token = await generateToken({ id: user.id, name, email })

        const options = {
            httpOnly: true
        }

        return res
            .status(201)
            .cookie("token", token, options)
            .json({
                success: true,
                data: {
                    user: {
                        id: user.id,
                        name: user.dataValues.name,
                        email: user.dataValues.email
                    },
                    token
                },
                message: "User Created Successfully",
            });
    } catch (error: any) {
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};


export const signinUser = async (req: Request, res: Response) => {
    try {
        const { email, password } = req.body

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Email and Password is Required"
            })
        }

        const ifExists = await User.findOne({
            where: { email },
        })

        if (!ifExists) {
            return res.status(404).json({
                success: false,
                message: "Email Does not Exists."
            })
        }

        const isPasswordCorrect = await bcrypt.compare(password, ifExists.dataValues.password)

        if (!isPasswordCorrect) {
            return res.status(401).json({
                success: false,
                message: "Incorrect Password"
            })
        }

        const token = await generateToken({ id: ifExists.dataValues.id, name: ifExists.dataValues.name, email: ifExists.dataValues.email })

        const options = {
            httpOnly: true
        }

        return res
            .status(200)
            .cookie("token", token, options)
            .json({
                success: true,
                data: {
                    user: {
                        id: ifExists.dataValues.id,
                        name: ifExists.dataValues.name,
                        email: ifExists.dataValues.email
                    },
                    token
                },
                message: "Signed In Successfully"
            })

    } catch (error: any) {
        return res.status(500).json({
            success: false,
            messgae: error.message
        })
    }
}


export const getAllUsers = async (req: Request, res: Response) => {
    try {
        const users = await User.findAll({
            attributes: ["id", "name", "email", "image", "createdAt", "updatedAt"]
        })

        return res.status(200).json({
            success: true,
            data: users || [],
            message: "Users Fetched Successfully"
        })

    } catch (error: any) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}


export const getSingleUser = async (req: Request, res: Response) => {
    try {
        const { id } = req.params

        if (!id) {
            return res.status(400).json({
                success: false,
                message: "Id is Required"
            })
        }

        const user = await User.findOne({
            where: { id },
            attributes: ["id", "name", "email", "image", "createdAt", "updatedAt"]
        })

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User Not Found"
            })
        }

        return res.status(200).json({
            success: true,
            data: user,
            message: "User Fetched Successfully"
        })

    } catch (error: any) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

export const updateUser = async (req: Request, res: Response) => {
    try {
        const { id } = req.params
        const { name, email } = req.body
        const file = req.file

        if (!id) {
            return res.status(400).json({
                success: false,
                message: "Id is Required"
            })
        }

        let imageUrl = null

        if (file) {
            const url: any = await uploadOnCloudinary(file.buffer)
            imageUrl = url?.secure_url
        }

        await User.update({
            name,
            email,
            image: imageUrl
        }, {
            where: { id }
        })

        const updatedUser = await User.findOne({
            where: { id },
            attributes: ["id", "name", "email", "image", "createdAt", "updatedAt"]
        })

        return res.status(200).json({
            success: true,
            data: updatedUser,
            message: "User Updated Successfully"
        })

    } catch (error: any) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}