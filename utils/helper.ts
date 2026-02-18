import jwt from 'jsonwebtoken'
import dotenv from "dotenv";
import { v2 as cloudinary } from "cloudinary";

dotenv.config();

const {
    JWT_SECRET,
    CLOUDINARY_CLOUD_NAME,
    CLOUDINARY_API_KEY,
    CLOUDINARY_API_SECRET
} = process.env;

export function generateToken(data: any) {
    return jwt.sign(data, JWT_SECRET as string)
}

cloudinary.config({
    cloud_name: CLOUDINARY_CLOUD_NAME as string,
    api_key: CLOUDINARY_API_KEY as string,
    api_secret: CLOUDINARY_API_SECRET as string,
});

const uploadOnCloudinary = (buffer: Buffer) => {
    return new Promise((resolve, reject) => {
        if (!buffer) return resolve(null);

        const uploadStream = cloudinary.uploader.upload_stream(
            {
                resource_type: "auto",
            },
            (error, result) => {
                if (error) return reject(error);
                resolve(result);
            }
        );

        uploadStream.end(buffer);
    });
};

export { uploadOnCloudinary };
