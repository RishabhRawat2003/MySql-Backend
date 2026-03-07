import Order from "./order.model.ts";
import OrderItem from "./orderItems.model.ts";
import Product from "./product.model.ts";
import User from "./user.model.ts";


User.hasMany(Order,
    {
        foreignKey: "userId",
        as: "orders"
    }
)

Order.belongsTo(User,
    {
        as: "user",
        foreignKey: "userId"
    }
)

Order.hasMany(OrderItem,
    {
        foreignKey: "orderId",
        as: "items"
    }
)

OrderItem.belongsTo(Order,
    {
        foreignKey: "orderId"
    }
)

Product.hasMany(OrderItem,
    {
        foreignKey: "productId"
    }
)

OrderItem.belongsTo(Product,
    {
        foreignKey: "productId",
        as: "product"
    }
)