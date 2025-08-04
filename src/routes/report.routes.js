import { Router } from "express";
import {
  ventasTotalesPorUsuario,
  productosMasVendidos,
} from "../controllers/report.controller.js";

const router = Router();

router.get("/ventas-usuarios", ventasTotalesPorUsuario);
router.get("/productos-mas-vendidos", productosMasVendidos);

export default router;
/**
 * @swagger
 * tags:
 *   name: Reportes
 *   description: API para reportes del sistema
 */

/**
 * @swagger
 * /api/reports/ventas-por-dia:
 *   get:
 *     summary: Reporte de ventas totales por día
 *     tags: [Reportes]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de ventas por fecha
 *
 * /api/reports/productos-mas-vendidos:
 *   get:
 *     summary: Reporte de los 10 productos más vendidos
 *     tags: [Reportes]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de productos y cantidades vendidas
 */
