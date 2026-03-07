import { DataTypes, Model, type Optional } from "sequelize";
import { sequelize } from "../config/db.ts";
import { ORDER_STATUS, type OrderStatus } from "../utils/enum.ts";

interface OrderAttributes {
    id: number
    ordNum: number
    status: OrderStatus
    userId: number
    totalAmount: number
}

interface OrderCreationAttributes extends Optional<OrderAttributes, "id" | "status"> { }

export class Order extends Model<OrderAttributes, OrderCreationAttributes>
    implements OrderAttributes {

    public id!: number
    public ordNum!: number
    public status!: OrderStatus
    public userId!: number
    public totalAmount!: number
}

Order.init(
    {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true
        },
        ordNum: {
            type: DataTypes.INTEGER,
            allowNull: false
        },
        status: {
            type: DataTypes.ENUM(...Object.values(ORDER_STATUS)),
            defaultValue: ORDER_STATUS.PENDING
        },
        userId: {
            type: DataTypes.INTEGER,
            allowNull: false
        },
        totalAmount: {
            type: DataTypes.FLOAT,
            allowNull: false
        }
    },
    {
        sequelize,
        tableName: "orders",
        timestamps: true
    }
)

export default Order