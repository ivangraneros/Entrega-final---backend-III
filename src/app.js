import express from 'express';
import swaggerJSDoc from 'swagger-jsdoc';
import swaggerUiExpress from 'swagger-ui-express';
import adoptionRouter from './routes/adoption.router.js';

const app = express();
const PORT = process.env.PORT || 8080;

app.use(express.json());

// === CONFIGURACIÓN DE SWAGGER ===
const swaggerOptions = {
    definition: {
        openapi: '3.0.1',
        info: {
            title: 'Documentación de la API AdoptMe',
            description: 'API modularizada y testeada para la gestión de adopciones de mascotas.',
            version: '1.0.0'
        }
    },
    apis: ['./src/routes/*.js'] 
};

const specs = swaggerJSDoc(swaggerOptions);
app.use('/api-docs', swaggerUiExpress.serve, swaggerUiExpress.setup(specs));

// === RUTAS ===

app.use('/api/adoptions', adoptionRouter);

app.listen(PORT, () => {
    console.log(`Server successfully started on port ${PORT}`);
    console.log(`Swagger documentation available at http://localhost:${PORT}/api-docs`);
});

export default app;