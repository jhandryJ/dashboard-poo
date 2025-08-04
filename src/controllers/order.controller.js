import { Order } from "../models/Order.model.js";
import { Product } from "../models/Product.model.js";
import { OrderProduct } from "../models/OrderProduct.model.js";

export const crearPedido = async (req, res) => {
  try {
    const userId = req.usuario.id; // obtenido del token
    const { productos } = req.body;

    const nuevoPedido = await Order.create({ UserId: userId });
    let total = 0;

    for (const item of productos) {
      const producto = await Product.findByPk(item.id);
      if (!producto) continue;

      await OrderProduct.create({
        OrderId: nuevoPedido.id,
        ProductId: producto.id,
        cantidad: item.cantidad,
      });

      total += parseFloat(producto.precio) * item.cantidad;
    }

    nuevoPedido.total = total.toFixed(2);
    await nuevoPedido.save();

    res.status(201).json(nuevoPedido);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


export const listarPedidos = async (req, res) => {
  try {
    const pedidos = await Order.findAll({
      include: {
        model: Product,
        through: { attributes: ["cantidad"] },
      },
    });
    res.json(pedidos);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
