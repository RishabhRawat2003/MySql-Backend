import Cart from "./cart.model.ts";
import CartItems from "./cartItems.model.ts";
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
        as: "items",
        onDelete: "CASCADE"
    }
)

OrderItem.belongsTo(Order,
    {
        foreignKey: "orderId",
        onDelete: "CASCADE"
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


Cart.hasMany(CartItems, {
    as: "items",
    foreignKey: "cartId",
    onDelete: "CASCADE"
})

CartItems.belongsTo(Cart, {
    foreignKey: "cartId",
    onDelete: "CASCADE"
})

CartItems.belongsTo(Product, {
    foreignKey: "productId",
    as: "product"
});

Product.hasMany(CartItems, {
    foreignKey: "productId"
});

Cart.belongsTo(User, {
    foreignKey: "userId",
    as: "user",
    onDelete: "CASCADE"
})

User.hasOne(Cart, {
    foreignKey: "userId",
    as: "cart",
    onDelete: "CASCADE"
})
