import { Order } from "../models/Order.model.js";
import { OrderProduct } from "../models/OrderProduct.model.js";
import { Product } from "../models/Product.model.js";
import { sequelize } from "../config/db.js";
import { QueryTypes } from "sequelize";

export const ventasTotalesPorUsuario = async (req, res) => {
  try {
    const resultados = await Order.findAll({
      attributes: [
        "UserId",
        [sequelize.fn("SUM", sequelize.col("total")), "totalVentas"],
      ],
      group: ["UserId"],
    });
    res.json(resultados);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const productosMasVendidos = async (req, res) => {
  try {
    const resultados = await OrderProduct.findAll({
      attributes: [
        "ProductId",
        [sequelize.fn("SUM", sequelize.col("cantidad")), "totalCantidad"],
      ],
      group: ["ProductId"],
      order: [[sequelize.fn("SUM", sequelize.col("cantidad")), "DESC"]],
      limit: 5,
      include: [{ model: Product, attributes: ["nombre"] }],
    });
    res.json(resultados);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
