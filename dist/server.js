"use strict";
// Punto de entrada del servidor.
// Importa la app configurada y la pone a escuchar en el puerto definido en .env.
Object.defineProperty(exports, "__esModule", { value: true });
const app_1 = require("./app");
const config_1 = require("./config");
const PORT = parseInt(config_1.config.PORT, 10);
app_1.app.listen(PORT, () => {
    console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
    console.log(`📄 Swagger UI en http://localhost:${PORT}/api/docs`);
});
