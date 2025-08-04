import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { sequelize } from "./src/config/db.js";
import "./src/models/User.model.js";
import "./src/models/Product.model.js";
import "./src/models/Order.model.js";
import "./src/models/OrderProduct.model.js";

import userRoutes from "./src/routes/user.routes.js";
import productRoutes from "./src/routes/product.routes.js";
import orderRoutes from "./src/routes/order.routes.js";
import reportRoutes from "./src/routes/report.routes.js";
import swaggerUi from "swagger-ui-express";
import swaggerSpec from "./src/config/swagger.js";
dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// Rutas
app.use("/api/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.use("/api/users", userRoutes);
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/reports", reportRoutes);

const PORT = process.env.PORT || 3000;

if (process.env.NODE_ENV !== "test") {
  (async () => {
    try {
      await sequelize.authenticate();
      await sequelize.sync({ alter: true });
      app.listen(PORT, () => {
        console.log(`Servidor corriendo en puerto ${PORT}`);
        console.log("Conexión y sincronización exitosa");
      });
    } catch (error) {
      console.error("Error al conectar la base de datos:", error);
    }
  })();
}

export default app;
