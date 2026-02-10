import express from 'express'
import { connectDB, sequelize } from './config/db.ts';


const app = express();
app.use(express.json());

(async () => {
  await connectDB();
  await sequelize.sync({ alter: true }); // auto create tables // remove when in prod and use migrations
  console.log("✅ Models Synced");
})();

app.listen(5000, () => {
  console.log("🚀 Server running on port 5000");
});
