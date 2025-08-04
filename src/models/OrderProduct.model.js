import { DataTypes } from "sequelize";
import { sequelize } from "../config/db.js";
import { Order } from "./Order.model.js";
import { Product } from "./Product.model.js";

export const OrderProduct = sequelize.define("OrderProduct", {
  cantidad: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
});

// Relación muchos a muchos
Order.belongsToMany(Product, { through: OrderProduct });
Product.belongsToMany(Order, { through: OrderProduct });
