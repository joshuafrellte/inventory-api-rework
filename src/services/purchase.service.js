const PurchaseModel = require('../models/purchase.model');

const PurchaseService = {
    getAll: async () => {
        return await PurchaseModel.findAll();
    },

    getById: async (id) => {
        return await PurchaseModel.findById(id);
    },

    create: async (data) => {
        const { order_date, supplier_name } = data;
        if (!order_date || !supplier_name) {
            throw { status: 400, message: 'order_date and supplier_name are required'};
        }
        return await PurchaseModel.create(data);
    },

    update: async (id, data) => {
        const updated = await PurchaseModel.update(id, data);
        if (!updated) throw { status: 404, message: 'Item not found'};
        return updated;
    },

    delete: async (id) => {
        const deleted = await ItemModel.delete(id);
        if (!deleted) throw { status: 404, message: 'Item not found'};
        return { message: 'Item deleted successfully'};
    },
}

module.exports = PurchaseService;