# Portfolio Dashboard

Desarrollo autónomo de un dashboard completo para la gestión de un portafolio web personal, implementado con Node.js, Express y PostgreSQL bajo una arquitectura basada en Programación Orientada a Objetos (POO). Incluye gestión de productos, usuarios, pedidos y reportes, con pruebas automatizadas, documentación técnica y despliegue en línea.

---

## 🚀 Características Principales

- Arquitectura POO avanzada (MVC + diseño modular)
- API RESTful documentada con Swagger
- CRUD completo para:
  - 🧑‍💼 Usuarios
  - 📦 Productos
  - 🛒 Pedidos
  - 📈 Reportes
- Autenticación con JWT y Bcrypt
- Conexión robusta con base de datos PostgreSQL vía Sequelize
- Pruebas unitarias y de integración con Jest + Supertest
- Despliegue en servidor externo (ver demo abajo)

---

## 📁 Estructura del Proyecto

```

portfolio-dashboard/
├── index.js
├── .env
├── package.json
├── src/
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── middlewares/
│   └── utils/
├── tests/
│   └── \*.test.js
├── docs/
│   └── swagger.json
└── README.md

````

---

## ⚙️ Instalación

1. Clona el repositorio
   ```bash
   git clone https://github.com/tu-usuario/portfolio-dashboard.git
   cd portfolio-dashboard
````

2. Instala las dependencias

   ```bash
   npm install
   ```
3. Configura el archivo `.env`

   ```env
   PORT=3000
   DB_HOST=localhost
   DB_PORT=5432
   DB_USER=postgres
   DB_PASS=root
   DB_NAME=portfolio
   JWT_SECRET=secretoseguro
   ```
4. Inicializa la base de datos

   ```bash
   npx sequelize-cli db:migrate
   ```

---

## ▶️ Scripts

| Comando       | Descripción                       |
| ------------- | --------------------------------- |
| `npm run dev` | Ejecuta el servidor con nodemon   |
| `npm start`   | Ejecuta el servidor en producción |
| `npm test`    | Ejecuta los tests con Jest        |

---

## 🔐 Autenticación

Utiliza JWT para asegurar las rutas protegidas. Las rutas como `/api/users/login` y `/api/users/register` permiten iniciar sesión y registrarse. El token debe enviarse en el header:

```
Authorization: Bearer <token>
```

---

## 🧪 Testing

* Usa Jest y Supertest
* Pruebas ubicadas en `/tests`
* Ejemplo básico:

```js
const request = require("supertest");
const app = require("../index.js");

describe("API Productos", () => {
  test("Debería listar productos", async () => {
    const res = await request(app).get("/api/products");
    expect(res.statusCode).toBe(200);
  });
});
```

---

## 📄 Documentación de la API

La documentación se genera automáticamente con `swagger-jsdoc` y está disponible en:

📍 `http://localhost:3000/api-docs`

---

## 🔧 Tecnologías Utilizadas

* Node.js + Express
* PostgreSQL + Sequelize
* JWT + BcryptJS
* Swagger para documentación
* Jest + Supertest para pruebas
* Nodemon para desarrollo
* Docker (opcional)

---

## 📌 Autor

👨‍💻 Jhandry jaramillo - Estudiante de Ingeniería en Sistemas
📍 Loja, Ecuador
🔗 [@ingenierojp](https://instagram.com/ingenierojp) | [GitHub](https://github.com/tu-usuario)

---
