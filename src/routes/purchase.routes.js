const { Router } = require('express');
const PurchaseController = require('../controllers/purchase.controller');

const router = Router();

router.get('/', PurchaseController.getAll);
router.get('/:id', PurchaseController.getById);
router.post('/', PurchaseController.create);
router.put('/:id', PurchaseController.update);
router.patch('/:id', PurchaseController.update);
router.delete('/:id', PurchaseController.delete);

module.exports = router;