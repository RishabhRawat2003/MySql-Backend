import express from 'express'
import { connectDB, sequelize } from './config/db.ts';
import compression from 'compression';
import morgan from 'morgan';
import cors from 'cors';
import cookieParser from 'cookie-parser'

import userRoutes from './routes/user.routes.ts';

const app = express();
app.use(cors(
  {
    origin: 'http://localhost:3000',
    credentials: true
  }
));
app.use(express.json());
app.use(compression());
app.use(morgan('dev'));
app.use(cookieParser());


app.use("/api/v1/users", userRoutes);

(async () => {
  await connectDB();
  await sequelize.sync({ alter: true }); // auto create tables // remove when in prod and use migrations
  console.log("✅ Models Synced");
})();

app.listen(5000, () => {
  console.log("🚀 Server running on port 5000");
});
