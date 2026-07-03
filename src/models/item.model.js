const pool = require('../config/db');

const ItemModel = {
    findAll: async () => {
        const [rows] = await pool.query('SELECT * FROM items');
        return rows; 
    },

    findById: async (id) => {
        const [rows] = await pool.query('SELECT * FROM items WHERE id = ?', [id]);
        return rows[0] || null;
    },

    create: async ({ name, quantity, cost_price, retail_price }) => {
        const [result] = await pool.query(
            'INSERT INTO items (name, quantity, cost_price, retail_price) VALUES (?, ?, ?, ?)',
            [name, quantity, cost_price, retail_price]
        );
        return await ItemModel.findById(result.insertId);
    },

    update: async (id, data) => {
        const allowed = ['name', 'quantity', 'cost_price', 'retail_price'];
        const filtered = Object.fromEntries(
            Object.entries(data).filter(([key]) => allowed.includes(key))
        );

        if (Object.keys(filtered).length === 0) {
            throw { status: 400, message: 'No valid fields provided' };
        }

        const fields = Object.keys(data);
        const values = Object.values(data);
        const setClause = fields.map(field => `${field} = ?`).join(', ');

        await pool.query(
            `UPDATE items SET ${setClause} WHERE id = ?`,
            [...values, id]
        );
        return await ItemModel.findById(id);
    },

    delete: async (id) => {
        const [result] = await pool.query('DELETE FROM items WHERE id = ?', [id]);
        return result.affectedRows > 0;
    }
}

module.exports = ItemModel;