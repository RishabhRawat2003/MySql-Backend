import { DataTypes, Model, type Optional } from "sequelize";
import { sequelize } from "../config/db.ts";

interface ProductAttributes {
    id: number;
    name: string;
    description: string;
    price: number;
    images: string[];
    videos: string[];
    quantity: number;
    features: string[];
    specifications: any;
}

interface ProductCreationAttributes extends Optional<ProductAttributes, "id"> { }


class Product extends Model<ProductAttributes, ProductCreationAttributes>
    implements ProductAttributes {
    public id!: number;
    public name!: string;
    public description!: string;
    public price!: number;
    public images!: string[];
    public videos!: string[];
    public quantity!: number;
    public features!: string[];
    public specifications!: any;
}

Product.init(
    {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true
        },

        name: {
            type: DataTypes.STRING,
            allowNull: false,
        },

        description: {
            type: DataTypes.TEXT,
            allowNull: false
        },

        price: {
            type: DataTypes.FLOAT,
            allowNull: false
        },

        images: {
            type: DataTypes.JSON, // array of strings
            allowNull: false
        },

        videos: {
            type: DataTypes.JSON, // array of strings
            allowNull: true
        },

        quantity: {
            type: DataTypes.INTEGER,
            allowNull: false
        },

        features: {
            type: DataTypes.JSON, // array of strings
            allowNull: false
        },

        specifications: {
            type: DataTypes.JSON, // object
            allowNull: false
        }
    },
    {
        sequelize,
        tableName: "products",
        timestamps: true
    }
);

export default Product