import jwt from 'jsonwebtoken'

const {
    JWT_SECRET
} = process.env;

export function generateToken(data: any) {
    return jwt.sign(data, JWT_SECRET as string)
}
