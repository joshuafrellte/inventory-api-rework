const PurchaseService = require('../services/purchase.service');

const PurchaseController = {
    getAll: async (req, res, next) => {
        try {
            const items = await PurchaseService.getAll();
            res.json({ success: true, data: items });
        } catch (err) {
            next(err);
        }
    },

    getById: async (req, res, next) => {
        try {
            const item = await PurchaseService.getById(Number(req.params.id));
            res.json({ success: true, data: item });
        } catch (err) {
            next(err);
        }
    },

    create: async (req, res, next) => {
        try {
            const item = await PurchaseService.create(req.body);
            res.status(201).json({ success: true, data: item });
        } catch (err) {
            next(err);
        }
    },

    update: async (req, res, next) => {
        try {
            const item = await PurchaseService.update(Number(req.params.id), req.body);
            res.json({ success: true, data: item });
        } catch (err) {
            next(err);
        }
    },

    delete: async (req, res, next) => {
        try {
            const result = await PurchaseService.delete(req.params.id);
            res.json({ success: true, ...result })
        } catch (err) {
            next(err);
        }
    },
}

module.exports = PurchaseController