"use strict";
// Configura la instancia de Express: middlewares, rutas y Swagger.
// No levanta el servidor — eso lo hace server.ts.
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.app = void 0;
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const swagger_ui_express_1 = __importDefault(require("swagger-ui-express"));
const swagger_jsdoc_1 = __importDefault(require("swagger-jsdoc"));
const config_1 = require("./config");
const user_router_1 = require("./users/user.router");
exports.app = (0, express_1.default)();
// Middlewares globales
exports.app.use((0, cors_1.default)());
exports.app.use(express_1.default.json());
// Swagger
const swaggerSpec = (0, swagger_jsdoc_1.default)({
    definition: {
        openapi: '3.0.0',
        info: {
            title: config_1.config.APP_NAME,
            description: config_1.config.APP_DESCRIPTION,
            version: config_1.config.APP_VERSION,
        },
        components: {
            securitySchemes: {
                bearerAuth: {
                    type: 'http',
                    scheme: 'bearer',
                    bearerFormat: 'JWT',
                },
            },
        },
    },
    apis: ['./src/**/*.router.ts'], // Lee los comentarios JSDoc de todos los routers
});
exports.app.use('/api/docs', swagger_ui_express_1.default.serve, swagger_ui_express_1.default.setup(swaggerSpec));
// Routers versionados
exports.app.use('/api/v1/users', user_router_1.userRouter);
