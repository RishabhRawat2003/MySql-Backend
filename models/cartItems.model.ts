import { DataTypes, Model, type Optional } from "sequelize";
import { sequelize } from "../config/db.ts";


interface CartItemsAttributes {
    id: number,
    cartId: number,
    productId: number,
    quantity: number
}

interface CartItemsCreationAttributes extends Optional<CartItemsAttributes, "id"> { }


export class CartItems extends Model<CartItemsAttributes, CartItemsCreationAttributes> implements CartItemsAttributes {

    public id!: number
    public cartId!: number
    public productId!: number
    public quantity!: number
}

CartItems.init(
    {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true
        },
        cartId: {
            type: DataTypes.INTEGER,
            allowNull: false
        },
        productId: {
            type: DataTypes.INTEGER,
            allowNull: false
        },
        quantity: {
            type: DataTypes.INTEGER,
            allowNull: false
        }
    },
    {
        sequelize,
        tableName: "cart_items"
    }
)


export default CartItems