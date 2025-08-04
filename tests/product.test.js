import request from "supertest";
import app from "../index.js";

describe("API Productos", () => {
  test("Debería listar productos", async () => {
    const res = await request(app).get("/api/products");
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });
});
