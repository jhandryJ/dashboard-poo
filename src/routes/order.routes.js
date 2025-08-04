import { Router } from "express";
import { crearPedido, listarPedidos } from "../controllers/order.controller.js";
import { verificarToken } from "../middlewares/auth.middleware.js";

const router = Router();

// Crear un pedido (requiere token)
router.post("/", verificarToken, crearPedido);

// Listar pedidos (requiere token)
router.get("/", verificarToken, listarPedidos);

export default router;
/**
 * @swagger
 * tags:
 *   name: Pedidos
 *   description: API para gestión de pedidos
 */

/**
 * @swagger
 * /api/orders:
 *   post:
 *     summary: Crear un nuevo pedido
 *     tags: [Pedidos]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       description: Lista de productos con cantidades
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               productos:
 *                 type: array
 *                 items:
 *                   type: object
 *                   properties:
 *                     id:
 *                       type: integer
 *                     cantidad:
 *                       type: integer
 *     responses:
 *       201:
 *         description: Pedido creado exitosamente
 *   get:
 *     summary: Listar todos los pedidos
 *     tags: [Pedidos]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de pedidos con productos
 */
