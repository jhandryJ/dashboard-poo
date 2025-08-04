import { DataTypes } from "sequelize";
import { sequelize } from "../config/db.js";
import { User } from "./User.model.js";

export const Order = sequelize.define("Order", {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  estado: {
    type: DataTypes.STRING,
    defaultValue: "pendiente", // confirmado, enviado, cancelado, etc.
  },
  total: {
    type: DataTypes.DECIMAL(10, 2),
    defaultValue: 0.0,
  },
});

// Relación: un pedido pertenece a un usuario
Order.belongsTo(User);
User.hasMany(Order);
