import express from 'express'
import { connectDB, sequelize } from './config/db.ts';
import compression from 'compression';
import morgan from 'morgan';
import cors from 'cors';
import cookieParser from 'cookie-parser'
import "./models/index.ts"

import userRoutes from './routes/user.routes.ts';
import productRoutes from './routes/product.routes.ts'
import orderRoutes from './routes/order.routes.ts'
import cartRoutes from './routes/cart.routes.ts';

const app = express();
app.use(cors(
  {
    origin: '*',
    credentials: true
  }
));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(compression());
app.use(morgan('dev'));
app.use(cookieParser());


app.use("/api/v1/users", userRoutes);
app.use("/api/v1/products", productRoutes);
app.use("/api/v1/orders", orderRoutes);
app.use("/api/v1/cart", cartRoutes);


(async () => {
  await connectDB();
  await sequelize.sync(); // auto create tables // remove when in prod and use migrations
  console.log("✅ Models Synced");
})();

app.listen(5000, () => {
  console.log("🚀 Server running on port 5000");
});
