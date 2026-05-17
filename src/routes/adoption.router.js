import { Router } from 'express';
import adoptionController from '../controllers/adoption.controller.js';

const router = Router();

/**
 * @openapi
 * /api/adoptions:
 *   get:
 *     summary: Obtiene todas las adopciones
 *     responses:
 *       200:
 *         description: Lista de adopciones obtenida con éxito.
 */
router.get('/', adoptionController.getAllAdoptions);

/**
 * @openapi
 * /api/adoptions/{aid}:
 *   get:
 *     summary: Obtiene una adopción por su ID
 *     parameters:
 *       - in: path
 *         name: aid
 *         required: true
 *         schema:
 *           type: string
 *         description: ID de la adopción
 *     responses:
 *       200:
 *         description: Adopción encontrada.
 *       400:
 *         description: Formato de ID inválido.
 *       404:
 *         description: Adopción no encontrada.
 */
router.get('/:aid', adoptionController.getAdoptionById);

/**
 * @openapi
 * /api/adoptions/{uid}/{pid}:
 *   post:
 *     summary: Crea una nueva adopción vinculando un usuario y una mascota
 *     parameters:
 *       - in: path
 *         name: uid
 *         required: true
 *         schema:
 *           type: string
 *         description: ID del usuario
 *       - in: path
 *         name: pid
 *         required: true
 *         schema:
 *           type: string
 *         description: ID de la mascota
 *     responses:
 *       201:
 *         description: Adopción creada exitosamente.
 *       400:
 *         description: La mascota ya se encuentra adoptada.
 *       404:
 *         description: Usuario o mascota no encontrados.
 */
router.post('/:uid/:pid', adoptionController.createAdoption);

export default router;