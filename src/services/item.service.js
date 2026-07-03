const ItemModel = require('../models/item.model');

const ItemService = {
    getAll: async () => {
        return await ItemModel.findAll();
    },

    getById: async (id) => {
        return await ItemModel.findById(id);
    },

    create: async (data) => {
        const { name, quantity, cost_price, retail_price } = data; 
        if (!name || quantity == null || cost_price == null || retail_price == null) {
            throw { status: 400, message: 'name, quantity, cost, and retail price are required'};
        }
        return await ItemModel.create(data)
    },

    update: async (id, data) => {
        const updated = await ItemModel.update(id, data);
        if (!updated) throw { status: 404, message: 'Item not found' };
        return updated
    },

    delete: async (id) => {
        const deleted = await ItemModel.delete(id);
        if (!deleted) throw { status: 404, message: 'Item not found' }; 
        return { message: 'Item deleted successfully' }
    },
}

module.exports = ItemService;