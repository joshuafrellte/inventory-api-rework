const ItemService = require('../services/item.service');
const ItemValidator = require('../validators/item.validator');

const ItemController = {
    getAll: async (req, res, next) => {
        try {
            const items = await ItemService.getAll();
            res.json({ success: true, data: items });
        } catch (err) {
            next(err);
        }
    },

    getById: async (req, res, next) => {
        try {
            const item = await ItemService.getById(Number(req.params.id));
            res.json({ success: true, data: item });
        } catch (err) {
            next(err);
        }
    },

    create: async (req, res, next) => {
        try {
            const item = await ItemService.create(req.body);
            res.status(201).json({ success: true, data: item });
        } catch (err) {
            next(err);
        }
    },  

    update: async (req, res, next) => {
        try {
            const item = await ItemService.update(Number(req.params.id), req.body);
            res.json({ success: true, data: item });
        } catch (err) {
            next(err);
        }
    },

    delete: async (req, res, next) => {
        try {
            const result = await ItemService.delete(Number(req.params.id));
            res.json({ success: true, ...result });
        } catch (err) {
            next(err);
        }
    },
}

module.exports = ItemController;