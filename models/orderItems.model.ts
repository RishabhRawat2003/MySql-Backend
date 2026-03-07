import { DataTypes, Model, type Optional } from "sequelize";
import { sequelize } from "../config/db.ts";

interface OrderItemAttributes {
    id: number
    orderId: number
    productId: number
    quantity: number
}

interface OrderItemCreationAttributes
    extends Optional<OrderItemAttributes, "id"> { }

export class OrderItem
    extends Model<OrderItemAttributes, OrderItemCreationAttributes>
    implements OrderItemAttributes {

    public id!: number
    public orderId!: number
    public productId!: number
    public quantity!: number
}

OrderItem.init(
    {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true
        },
        orderId: {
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
        tableName: "order_items"
    }
)

export default OrderItem