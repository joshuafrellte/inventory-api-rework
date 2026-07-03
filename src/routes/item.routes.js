const { Router } = require('express');
const ItemController = require('../controllers/item.controller');

const router = Router();

router.get('/', ItemController.getAll);
router.get('/:id', ItemController.getById);
router.post('/', ItemController.create);
router.put('/:id', ItemController.update);
router.patch('/:id', ItemController.update);
router.delete('/:id', ItemController.delete);
    
module.exports = router;
