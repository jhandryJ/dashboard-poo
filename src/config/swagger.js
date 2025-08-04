import swaggerJSDoc from "swagger-jsdoc";

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Portfolio Dashboard API",
      version: "1.0.0",
      description: "Documentación API para el backend del dashboard personal",
    },
    servers: [
      {
        url: "http://localhost:3000",
        description: "Servidor local",
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
        },
      },
      schemas: {
        User: {
          type: "object",
          properties: {
            id: { type: "integer", example: 1 },
            nombre: { type: "string", example: "Juan Pérez" },
            email: { type: "string", example: "juan@example.com" },
            rol: { type: "string", example: "admin" },
          },
        },
        Product: {
          type: "object",
          properties: {
            id: { type: "integer", example: 1 },
            nombre: { type: "string", example: "Vino Tinto" },
            descripcion: { type: "string", example: "Botella de 750ml" },
            precio: { type: "number", example: 20.5 },
          },
        },
        ProductInput: {
          type: "object",
          required: ["nombre", "descripcion", "precio"],
          properties: {
            nombre: { type: "string", example: "Vino Tinto" },
            descripcion: { type: "string", example: "Botella de 750ml" },
            precio: { type: "number", example: 20.5 },
          },
        },
        Order: {
          type: "object",
          properties: {
            id: { type: "integer", example: 1 },
            UserId: { type: "integer", example: 1 },
            total: { type: "number", example: 150.0 },
            estado: { type: "string", example: "pendiente" },
          },
        },
      },
    },
    security: [{ bearerAuth: [] }],
  },
  apis: ["./src/routes/*.js"],
};

const swaggerSpec = swaggerJSDoc(options);

export default swaggerSpec;
