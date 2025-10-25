const express = require('express');
const router = express.Router();
const { validatePropiedad } = require('../middleware/validator'); 
const propiedadesController = require('../controllers/propiedadesController');


router.get('/', propiedadesController.getAllPropiedades);
router.post('/', validatePropiedad, propiedadesController.createPropiedad);
router.get('/:id', propiedadesController.getPropiedadById);
router.patch('/:id', propiedadesController.updatePropiedad);
router.delete('/:id', propiedadesController.deletePropiedad);

module.exports = router;